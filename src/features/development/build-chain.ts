import {inspectPrecursor,type MetadataInspection} from './precursor-metadata';
import {validateCommitMessage} from './chain-commit-messages';
import {analyzeDelivery,fromFiles,inspectDeliveryPaths} from './delivery-import';
import {captureCollector,createSnapshot,saveSnapshot,type SnapshotManifest} from './snapshot-storage';
import {PROTOCOL_MANIFEST} from './delivery-protocol';
import {excludedPath} from './workspace-policy';
import {versionKey} from './version-history';
export const CHAIN_LIMIT=100;
export type ChainPolicy={testEach:boolean; onError:'ask'|'skip'};
export type ChainEntry={id:string;file:File;version:string;full:boolean;strip:number;state:'queued'|'archived'|'error'|'skipped';error?:string;snapshotId?:string;commitMessage?:string;metadata?:MetadataInspection};
export type ChainArchive={schema:1;chainId:string;position:number;archive:string;full:boolean;strip:number;policy:ChainPolicy;commitMessage?:string};
export function inferChainVersion(name:string){const match=name.replace(/\.zip$/i,'').match(/(?:^|[-_\s])v?(\d+(?:\.\d+){1,4})(?=$|[-_\s])/i);return match?`v${match[1]}`:'';}
function parts(v:string){const m=v.trim().match(/^v?(\d+(?:\.\d+){1,4})$/i);if(!m)return null;const p=m[1].split('.').map(Number);return p.every(Number.isSafeInteger)?p:null;}
export function chainVersionKey(v:string){const p=parts(v);return p?p.join('.'):versionKey(v);}
export function compareChainVersions(a:string,b:string){const x=parts(a),y=parts(b);if(!x||!y)return x?-1:y?1:0;for(let i=0;i<Math.max(x.length,y.length);i++){const d=(x[i]??-1)-(y[i]??-1);if(d)return d;}return 0;}
export function makeChainEntries(files:File[]):ChainEntry[]{if(!files.length||files.length>CHAIN_LIMIT)throw Error(`Selecciona entre 1 y ${CHAIN_LIMIT} ZIP.`);if(files.some(f=>! /\.zip$/i.test(f.name)))throw Error('Solo se admiten ZIP en la cadena.');return files.map(file=>({id:crypto.randomUUID(),file,version:inferChainVersion(file.name),full:false,strip:0,state:'queued' as const})).sort((a,b)=>compareChainVersions(a.version,b.version));}
export function chainIssues(rows:readonly ChainEntry[],existing:readonly string[]){const used=new Set(existing.map(chainVersionKey)),seen=new Set<string>(),issues:string[]=[];for(const r of rows){if(r.state==='skipped'||r.state==='archived')continue;const k=chainVersionKey(r.version);if(!k||r.version.length>100||/[\r\n\0]/.test(r.version))issues.push(`${r.file.name}: indica una versión válida.`);else if(used.has(k)||seen.has(k))issues.push(`${r.version}: versión duplicada o ya registrada.`);seen.add(k);if(r.commitMessage?.trim()){try{validateCommitMessage(r.commitMessage,r.version);}catch(e){issues.push(String(e));}}}return issues;}
export function chainGaps(rows:readonly ChainEntry[]){const gaps:string[]=[];for(let i=1;i<rows.length;i++){const a=parts(rows[i-1].version),b=parts(rows[i].version);if(a&&b&&a.length===b.length&&a.slice(0,-1).join('.')===b.slice(0,-1).join('.')&&(b[b.length-1]-a[a.length-1])>1)gaps.push(`${rows[i-1].version} → ${rows[i].version}`);}return gaps;}
export function moveChainEntry(rows:ChainEntry[],index:number,delta:number){const next=index+delta;if(index<0||next<0||index>=rows.length||next>=rows.length||rows.some(r=>r.state!=='queued'))return rows;const copy=[...rows];[copy[index],copy[next]]=[copy[next],copy[index]];return copy;}
export function nextChainEntry(rows:readonly ChainEntry[]){return rows.find(r=>r.state==='queued'||r.state==='error');}
export async function archiveChainEntry(projectId:string,chainId:string,position:number,row:ChainEntry,policy:ChainPolicy,rules:readonly string[],persist=saveSnapshot,rootName?:string):Promise<SnapshotManifest>{
 if(!chainVersionKey(row.version)||row.version.length>100||/[\r\n\0]/.test(row.version))throw Error('Versión inválida.');
 if(!/\.zip$/i.test(row.file.name))throw Error('Solo se admiten ZIP.');
 const source=fromFiles([row.file]),paths=await inspectDeliveryPaths(source);
 if(paths.some(p=>p.split('/').pop()?.toLowerCase()===PROTOCOL_MANIFEST))throw Error('El ZIP usa un protocolo de entrega con base obligatoria. Impórtalo individualmente hasta que el ejecutor secuencial pueda verificar esa base.');
 const strip=row.strip||detectRootWrapper(paths.filter(p=>!excludedPath(p,rules)),rootName);
 const collector=captureCollector();const preview=await analyzeDelivery(source,[],'',row.full,rules,strip,collector.capture);
 const m=createSnapshot(projectId,'delivery',`Cadena · ${row.version} · ${row.file.name}`,preview.files,rules,{version:row.version.trim()});
 m.chain={schema:1,chainId,position,archive:row.file.name,full:row.full,strip,policy:{...policy},...(row.commitMessage?.trim()?{commitMessage:validateCommitMessage(row.commitMessage,row.version)}:{})};
 await persist(m,{files:preview.files,blobs:collector.blobs});return m;
}

/** Process in order, never advance on an unresolved error unless explicitly authorized. */
export async function processChain(rows:readonly ChainEntry[],policy:ChainPolicy,archive:(row:ChainEntry,position:number)=>Promise<string>,publish:(rows:ChainEntry[])=>void|Promise<void>,shouldStop:()=>boolean=()=>false){
 const queue=rows.map(r=>({...r}));for(let i=0;i<queue.length;i++){if(shouldStop())break;const row=queue[i];if(row.state==='archived'||row.state==='skipped')continue;try{const snapshotId=await archive(row,i+1);queue[i]={...row,state:'archived',snapshotId,error:undefined};}catch(e){queue[i]={...row,state:policy.onError==='skip'?'skipped':'error',error:e instanceof Error?e.message:String(e)};}await publish([...queue]);if(queue[i].state==='error')break;}return queue;
}

/** Only remove a common directory matching the linked project root, never src/ or engine/ by guess. */
export function detectRootWrapper(paths:readonly string[],rootName?:string):number {
 if(!rootName||!paths.length)return 0;const root=rootName.toLowerCase();let n=0;let current=[...paths];while(current.every(p=>p.includes('/')&&p.split('/')[0].toLowerCase()===root)&&n<16){current=current.map(p=>p.slice(p.indexOf('/')+1));n++;}return n;
}

/** Metadata is a suggestion, not authority; legacy ZIPs remain valid. */
export async function enrichChainEntry(row:ChainEntry,rules:readonly string[],rootName?:string,stripOverride?:number):Promise<ChainEntry>{
 let strip=stripOverride??row.strip;
 try{if(!strip){const paths=await inspectDeliveryPaths(fromFiles([row.file]));strip=detectRootWrapper(paths.filter(p=>!excludedPath(p,rules)),rootName);}}catch{/* inspection below reports the problem */}
 const metadata=await inspectPrecursor(row.file,rules,strip);const m=metadata.commit;
 return {...row,metadata,...(m?{version:m.version,full:m.buildType==='full',commitMessage:m.message}:{})};
}
export function metadataWarnings(row:ChainEntry):string[]{
 const m=row.metadata?.commit;const warnings=row.metadata?.warning?[row.metadata.warning]:[];if(!m)return warnings;
 const inferred=inferChainVersion(row.file.name);if(inferred&&chainVersionKey(inferred)!==chainVersionKey(m.version))warnings.push(`Nombre: ${inferred}; commit.json: ${m.version}.`);
 if(chainVersionKey(row.version)!==chainVersionKey(m.version))warnings.push('Versión editada: difiere de commit.json.');
 if(row.full!==(m.buildType==='full'))warnings.push('Tipo editado: difiere de commit.json.');return warnings;
}
