import {compare,type FileRecord} from './archive';
import {deliveryPath} from './path-mapping';
import {validatePortableInventory} from './portable-path';
export const CHANGE_MANIFEST_PATH='lucid-build/last-update/change-manifest.json';
export const MANIFEST_LIMIT=512*1024;
const updateFiles=new Set(['commit.json','change-domain.json','change-manifest.json','n-features.csv','build-roadmap.csv','summary.md'].map(p=>'lucid-build/last-update/'+p));
type Operation='created'|'modified'|'deleted'|'renamed';
export type ManifestEntry={path:string;operation:Operation;reason:string;features:string[];to?:string};
export type ChangeManifest={projectId:string;buildId:string;version:string;summary:string;entries:ManifestEntry[];features:Record<string,string[]>;technicalChanges:string[]};
export type ManifestInspection={kind:'absent'|'invalid'|'present';manifest?:ChangeManifest;warning?:string};
function obj(v:unknown):Record<string,unknown>{if(!v||typeof v!=='object'||Array.isArray(v))throw Error('Objeto JSON esperado.');return v as Record<string,unknown>;}
function str(v:unknown,max=2048):string{if(typeof v!=='string'||!v.trim()||v.length>max||/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(v))throw Error('Texto de manifiesto inválido.');return v;}
function list(v:unknown,max=2500):unknown[]{if(!Array.isArray(v)||v.length>max)throw Error('Lista de manifiesto inválida.');return v;}
function strings(v:unknown,max=150):string[]{return list(v,2500).map(s=>str(s,max));}
function path(v:unknown){return deliveryPath(str(v,1024));}
export function parseChangeManifest(text:string):ChangeManifest{
 if(new TextEncoder().encode(text).length>MANIFEST_LIMIT)throw Error('Manifiesto supera 512 KiB.');
 const m=obj(JSON.parse(text.replace(/^\uFEFF/,'')));if(m.schemaVersion!==1)throw Error('Esquema de manifiesto no compatible.');
 const version=str(m.version,100);if(!/^v?\d+(?:\.\d+){1,4}$/i.test(version))throw Error('Versión de manifiesto inválida.');
 const files=obj(m.files),entries:ManifestEntry[]=[];const seen:string[]=[];
 for(const operation of ['created','modified','deleted','renamed'] as const){for(const raw of list(files[operation])){const e=obj(raw);const p=path(operation==='renamed'?e.from:e.path);const to=operation==='renamed'?path(e.to):undefined;seen.push(p);if(to)seen.push(to);entries.push({path:p,operation,reason:str(e.reason),features:strings(e.features),...(to?{to}:{})});}}
 validatePortableInventory(seen);
 const featureObject=obj(m.features),features:Record<string,string[]>={};for(const key of ['added','implemented','modified','deprecated'])features[key]=strings(featureObject[key]);
 return {projectId:str(m.projectId,150),buildId:str(m.buildId,150),version,summary:str(m.summary,4096),entries,features,technicalChanges:strings(m.technicalChanges,2048)};
}
/** Only the exact mapped root manifest is read. Corrupt snapshot reads are not swallowed. */
export async function inspectChangeManifest(files:readonly FileRecord[],read:(path:string)=>Promise<Blob>):Promise<ManifestInspection>{
 const f=files.find(f=>f.path===CHANGE_MANIFEST_PATH);if(!f)return {kind:'absent'};if(f.size>MANIFEST_LIMIT)return {kind:'invalid',warning:'Manifiesto supera 512 KiB.'};
 const blob=await read(f.path);
 try{return {kind:'present',manifest:parseChangeManifest(new TextDecoder('utf-8',{fatal:true}).decode(await blob.arrayBuffer()))};}catch(e){return {kind:'invalid',warning:e instanceof Error?e.message:String(e)};}
}
export type InspectorFile={path:string;kind:'added'|'modified'|'unchanged'|'missing'|'not-observed';status:'matched'|'undeclared'|'mismatch'|'unobserved'|'metadata'|'not-applicable';reason?:string;features?:string[];declared?:Operation};
export type ChangeReport={snapshotId:string;version:string;manifest:ManifestInspection;files:InspectorFile[];counts:{added:number;modified:number;unchanged:number;missing:number;metadataWrites:number;undeclared:number;mismatch:number;unobserved:number};warnings:string[]};
/** Full ZIP omissions are NOT deletions. Explicit deletions/renames are observed as unsupported declarations, never executed. */
export function inspectBuildChanges(snapshotId:string,version:string,before:FileRecord[],incoming:FileRecord[],full:boolean,manifest:ManifestInspection):ChangeReport{
 const counts={added:0,modified:0,unchanged:0,missing:0,metadataWrites:0,undeclared:0,mismatch:0,unobserved:0};const files:InspectorFile[]=[],warnings:string[]=[];
 const declared=new Map<string,ManifestEntry>();for(const e of manifest.manifest?.entries??[]){declared.set(e.path,e);if(e.to)declared.set(e.to,e);}
 const observed=new Set<string>();
 for(const c of compare(before,incoming,full)){counts[c.kind]++;observed.add(c.path);const e=declared.get(c.path);let status:InspectorFile['status']='not-applicable';
  if(updateFiles.has(c.path)){status='metadata';if(c.kind==='added'||c.kind==='modified')counts.metadataWrites++;}
  else if(manifest.kind==='present'){
   if(c.kind==='added'||c.kind==='modified'){status=!e?'undeclared':e.operation===(c.kind==='added'?'created':'modified')?'matched':'mismatch';}
   else if(e)status='unobserved';
  }
  if(status==='undeclared'||status==='mismatch'||status==='unobserved')counts[status]++;
  files.push({path:c.path,kind:c.kind,status,...(e?{reason:e.reason,features:e.features,declared:e.operation}:{})});
 }
 for(const [p,e] of declared){if(observed.has(p))continue;counts.unobserved++;files.push({path:p,kind:'not-observed',status:'unobserved',reason:e.reason,features:e.features,declared:e.operation});}
 if(manifest.warning)warnings.push(manifest.warning);
 if(manifest.manifest&&manifest.manifest.version.replace(/^v/i,'')!==version.replace(/^v/i,''))warnings.push('La versión del manifiesto difiere de la versión seleccionada.');
 if(manifest.manifest?.entries.some(e=>e.operation==='deleted'||e.operation==='renamed'))warnings.push('Se declaran eliminaciones o renombrados: el motor actual no ejecuta esas operaciones.');
 if(counts.missing)warnings.push('Las omisiones del ZIP completo no se eliminan.');
 return {snapshotId,version,manifest,files,counts,warnings};
}
