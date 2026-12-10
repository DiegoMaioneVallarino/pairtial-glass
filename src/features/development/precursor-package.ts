import {parseSoul,parseSoulCsv,featureHeaders,roadmapHeaders,soulProgressProjection,SOUL_ROOT,type SoulDocuments,type SoulModel} from './soul-engine';
import {parsePrecursorCommit} from './precursor-metadata';
import {parseChangeManifest,type ChangeManifest} from './change-manifest';
import {parseChangeDomain,type ChangeDomain} from './change-domain';
import {validatePortableInventory} from './portable-path';
import type {FileRecord} from './archive';
export const UPDATE_ROOT='lucid-build/last-update/';
export const featureDeltaHeaders=['operation','previousStatus',...featureHeaders] as const;
export const roadmapDeltaHeaders=['operation','previousStatus',...roadmapHeaders] as const;
export const deltaNames=['n-features.csv','build-roadmap.csv'] as const;
export type DeltaName=typeof deltaNames[number];
export type SoulDeltas=Partial<Record<DeltaName,string>>;
const enc=new TextEncoder();
const version=(s:string)=>s.replace(/^v/i,'');
function csv(rows:readonly (readonly string[])[]){return rows.map(r=>r.map(s=>/[",\r\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s).join(',')).join('\n')+'\n';}
function merge(base:string|undefined,delta:string,headers:readonly string[],feature:boolean){
 const existing=base===undefined?[]:parseSoulCsv(base,headers), rows=new Map(existing.map(r=>[r[0],r])), seen=new Set<string>();const statusCol=headers.indexOf('status');
 for(const [op,previous,...row] of parseSoulCsv(delta,['operation','previousStatus',...headers])){
  const id=row[0],old=rows.get(id);if(seen.has(id))throw Error('Delta duplicado: '+id);seen.add(id);
  if(op==='add'){if(old||previous)throw Error('Alta incompatible: '+id);}
  else if(op==='update'){if(!old||old[statusCol]!==previous)throw Error('Estado base incompatible: '+id);}
  else throw Error('Operación de delta inválida: '+op);
  if(feature&&row[statusCol]==='verified'&&old?.[statusCol]!=='verified')throw Error('El agente no puede certificar '+id);
  rows.set(id,row);
 }
 return csv([headers,...rows.values()]);
}
/** Pure projection. No writes, no acceptance or test certification. Both inventories validated together. */
export function projectSoulDeltas(before:SoulModel,deltas:SoulDeltas):SoulDocuments{
 if(!deltaNames.some(n=>deltas[n]!==undefined))return {};
 if(before.kind==='invalid')throw Error('Soul de referencia inválido.');
 const patch:SoulDocuments={};for(const n of deltaNames){const d=deltas[n];if(d!==undefined)patch[n]=merge(before.documents[n],d,n==='n-features.csv'?featureHeaders:roadmapHeaders,n==='n-features.csv');}
 const next=parseSoul({...before.documents,...patch});if(next.issues.length)throw Error(next.issues.map(i=>i.file+': '+i.message).join('; '));
 patch['progress.json']=JSON.stringify(soulProgressProjection(next),null,2)+'\n';return patch;
}
export function assertDeltaIdentity(before:SoulModel,commitText:string,manifestText:string,domainText?:string){
 const commit=parsePrecursorCommit(commitText),manifest=parseChangeManifest(manifestText);
 if(!commit.projectId||commit.projectId!==manifest.projectId||version(commit.version)!==version(manifest.version)||commit.roadmapBuildId!==manifest.buildId||before.identity&&before.identity.projectId!==commit.projectId)throw Error('Identidad de entrega incompatible.');
 if(domainText!==undefined){const d=parseChangeDomain(domainText);if(d.projectId!==commit.projectId||d.buildId!==manifest.buildId||version(d.targetVersion)!==version(commit.version))throw Error('Dominio de entrega incompatible.');}
 return {commit,manifest};
}
/** The generated files are declared in the derived manifest, never auto-authorized in change-domain. */
export function materializeManifest(m:ChangeManifest,patch:SoulDocuments,baseline:readonly FileRecord[],changedPaths:readonly string[]){
 const generated=new Set(Object.keys(patch).map(n=>SOUL_ROOT+n));if(m.entries.some(e=>generated.has(e.path)||e.to&&generated.has(e.to)))throw Error('El manifiesto original ya declara un documento acumulativo.');
 const entries=[...m.entries,...changedPaths.map(path=>({path,operation:baseline.some(f=>f.path===path)?'modified' as const:'created' as const,reason:'Glass: proyección acumulativa de Last Update',features:[]}))];
 const files:Record<string,unknown[]>={created:[],modified:[],deleted:[],renamed:[]};for(const e of entries)files[e.operation].push(e.operation==='renamed'?{from:e.path,to:e.to,reason:e.reason,features:e.features}:{path:e.path,reason:e.reason,features:e.features});
 const text=JSON.stringify({schemaVersion:1,projectId:m.projectId,buildId:m.buildId,version:m.version,summary:m.summary,files,features:m.features,technicalChanges:m.technicalChanges},null,2)+'\n';parseChangeManifest(text);return text;
}
export function missionDomain(model:SoulModel,buildId:string):ChangeDomain{
 if(model.kind==='invalid'||!model.identity)throw Error('Se requiere identidad Soul válida.');const b=model.roadmap?.find(b=>b.id===buildId);if(!b||b.status==='deprecated')throw Error('Build de misión no disponible.');
 const deps=b.dependsOn.filter(id=>model.roadmap?.find(x=>x.id===id)?.status!=='completed');if(deps.length)throw Error('Dependencias pendientes: '+deps.join(', '));
 const paths=model.mapping?.domains.find(d=>d.id===b.domain)?.paths??[];
 return parseChangeDomain(JSON.stringify({schemaVersion:1,projectId:model.identity.projectId,buildId:b.id,targetVersion:b.version,objective:b.title,primaryDomain:b.domain,secondaryDomains:[],targetFeatures:b.featureIds,allowedPaths:[...new Set([...paths,...deltaNames.map(n=>SOUL_ROOT+n),SOUL_ROOT+'progress.json'])],protectedPaths:model.mapping?.protectedPaths??[],permissions:{createFiles:true,modifyFiles:true,deleteFiles:false,renameFiles:false,modifyArchitecture:false,modifyBranding:false,modifyDependencies:false,modifyNavigation:false}}));
}
export function missionCandidates(files:readonly FileRecord[],domain:ChangeDomain){return files.filter(f=>domain.allowedPaths.some(p=>p.endsWith('/**')?f.path.toLowerCase().startsWith(p.slice(0,-2).toLowerCase()):f.path.toLowerCase()===p.toLowerCase())&&!f.path.startsWith('lucid-build/')&&!/(^|\/)(\.git|node_modules|\.env(?:\..*)?|credentials(?:\..*)?|secrets?(?:\..*)?)(\/|$)|\.(pem|pfx|key|p12)$/i.test(f.path));}
export function missionEntries(model:SoulModel,domain:ChangeDomain,baseDigest:string,files:readonly FileRecord[],selected:readonly string[]){
 if(!/^[a-f0-9]{64}$/.test(baseDigest))throw Error('Huella base inválida.');validatePortableInventory(selected);const candidates=new Map(missionCandidates(files,domain).map(f=>[f.path,f]));if(selected.some(p=>!candidates.has(p)))throw Error('Archivo no seleccionable.');
 const source=selected.map(p=>candidates.get(p)!);const entries=[{path:'mission.json',data:enc.encode(JSON.stringify({format:'lucid-development-mission',schemaVersion:1,projectId:domain.projectId,buildId:domain.buildId,targetVersion:domain.targetVersion,baseDigest,domainStatus:'proposed',source,context:'Soul reference; declarations are not verification'},null,2))},{path:'change-domain.json',data:enc.encode(JSON.stringify(domain,null,2))},{path:'MISSION.md',data:enc.encode('# Development Mission\n\nRead context/soul and change-domain.json. The domain is a proposal, not a grant of permission. Return a root-relative ZIP with code and lucid-build/last-update descriptors. Do not include verification.json. CSV deltas use operation,previousStatus followed by the Soul CSV columns. Use add (empty previousStatus) or update (exact previous status). Do not claim verified. Do not include generated Soul inventories when supplying deltas. Glass materializes them for review.\n')}];
 for(const [name,text] of Object.entries(model.documents))entries.push({path:'context/soul/'+name,data:enc.encode(text)});return {entries,source};
}
