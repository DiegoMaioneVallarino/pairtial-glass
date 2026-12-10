import {record,type FileRecord} from './archive';
import {analyzeDelivery,fromFiles} from './delivery-import';
import {captureCollector,verifiedBlob} from './snapshot-storage';
import {makeBinaryZip} from './context-export';
import {detectRootWrapper} from './build-chain';
import {inspectZipPaths} from './archive';
import {excludedPath,validateInventory} from './workspace-policy';
import {validateDeliveryPaths} from './path-mapping';
import {SOUL_ROOT,SOUL_LIMIT,type SoulModel} from './soul-engine';
import {UPDATE_ROOT,deltaNames,projectSoulDeltas,assertDeltaIdentity,materializeManifest,type SoulDeltas} from './precursor-package';
import {inventoryDigest,type DomainIssue} from './change-domain';
const decode=async(b:Blob)=>{if(b.size>SOUL_LIMIT)throw Error('Metadatos demasiado grandes.');return new TextDecoder('utf-8',{fatal:true}).decode(await b.arrayBuffer());};
export async function checkMaterializedDeltas(before:SoulModel,baseline:FileRecord[],files:readonly FileRecord[],read:(path:string)=>Promise<Blob>):Promise<DomainIssue[]>{
 const has=(p:string)=>files.some(f=>f.path===p),text=async(p:string)=>decode(await read(p)),deltas:SoulDeltas={};
 if(!deltaNames.some(n=>has(UPDATE_ROOT+n)))return [];
 try{
  for(const n of deltaNames)if(has(UPDATE_ROOT+n))deltas[n]=await text(UPDATE_ROOT+n);
  const commit=await text(UPDATE_ROOT+'commit.json');assertDeltaIdentity(before,commit,await text(UPDATE_ROOT+'change-manifest.json'),has(UPDATE_ROOT+'change-domain.json')?await text(UPDATE_ROOT+'change-domain.json'):undefined);
  const patch=projectSoulDeltas(before,deltas);const issues:DomainIssue[]=[];
  if(JSON.parse(commit).materializedBaseDigest!==await inventoryDigest(baseline))issues.push({code:'precursor-delta-base',message:'Los deltas no se materializaron para esta referencia. Prepara de nuevo el ZIP.'});
  for(const [n,value] of Object.entries(patch)){const path=SOUL_ROOT+n;if(has(path)?await text(path)!==value:before.documents[n as keyof typeof before.documents]!==value)issues.push({code:'precursor-delta-projection',path,message:'El documento acumulativo no coincide con el delta declarado.'});}
  return issues;
 }catch(e){return [{code:'precursor-delta-invalid',message:String(e)}];}
}
/** Prepare a new ZIP, never mutate an archived snapshot or touch the repository. */
export async function preparePrecursorZip(file:File,before:SoulModel,baseline:FileRecord[],rules:readonly string[],rootName?:string){
 const paths=await inspectZipPaths(file),strip=detectRootWrapper(paths.filter(p=>!excludedPath(p,rules)),rootName),collector=captureCollector();
 const preview=await analyzeDelivery(fromFiles([file]),baseline,'',false,rules,strip,collector.capture);if(preview.excluded.length)throw Error('El ZIP contiene archivos excluidos; retíralos antes de preparar la entrega.');
 if(preview.files.some(f=>f.path.toLowerCase()===UPDATE_ROOT+'verification.json'))throw Error('La verificación pertenece a Glass, no al paquete.');
 if(preview.files.some(f=>f.path.split('/').at(-1)?.toLowerCase()==='pairtial-delivery.json'))throw Error('Protocolo de entrega anterior no compatible.');
 const entries=new Map<string,Uint8Array>();let total=0;for(const f of preview.files){total+=f.size;if(total>32*1024*1024)throw Error('Paquete superior a 32 MiB.');entries.set(f.path,new Uint8Array(await (await verifiedBlob(f,collector.blobs.get(f.sha256))).arrayBuffer()));}
 const text=(p:string)=>{const b=entries.get(p);if(!b||b.byteLength>SOUL_LIMIT)throw Error('Metadato ausente o demasiado grande: '+p);return new TextDecoder('utf-8',{fatal:true}).decode(b);};
 if(entries.has(UPDATE_ROOT+'summary.md'))text(UPDATE_ROOT+'summary.md');
 const deltas:SoulDeltas={};for(const n of deltaNames)if(entries.has(UPDATE_ROOT+n))deltas[n]=text(UPDATE_ROOT+n);if(!Object.keys(deltas).length)throw Error('No hay deltas que materializar.');
 const commitPath=UPDATE_ROOT+'commit.json',manifestPath=UPDATE_ROOT+'change-manifest.json',domainPath=UPDATE_ROOT+'change-domain.json';const commitText=text(commitPath);const {commit,manifest}=assertDeltaIdentity(before,commitText,text(manifestPath),entries.has(domainPath)?text(domainPath):undefined);
 const patch=projectSoulDeltas(before,deltas),changed:string[]=[];const enc=new TextEncoder();for(const [name,value] of Object.entries(patch)){const p=SOUL_ROOT+name;if(entries.has(p)||excludedPath(p,rules))throw Error('Documento acumulativo ya incluido o excluido: '+p);if(before.documents[name as keyof typeof before.documents]===value)continue;entries.set(p,enc.encode(value));changed.push(p);}
 entries.set(manifestPath,enc.encode(materializeManifest(manifest,patch,baseline,changed)));entries.set(commitPath,enc.encode(JSON.stringify({...JSON.parse(commitText),materializedBaseDigest:await inventoryDigest(baseline)},null,2)+'\n'));
 const files=await Promise.all([...entries].map(async([path,data])=>record(path,data.slice().buffer)));validateInventory(files);validateDeliveryPaths(files,baseline);
 const issues=await checkMaterializedDeltas(before,baseline,files,async p=>new Blob([entries.get(p)!]));if(issues.length)throw Error(issues.map(i=>i.message).join('; '));
 return {bytes:makeBinaryZip([...entries].map(([path,data])=>({path,data})),32*1024*1024),version:commit.version,changed};
}
