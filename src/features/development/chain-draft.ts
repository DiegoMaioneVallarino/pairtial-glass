import {CHAIN_LIMIT,makeChainEntries,type ChainEntry,type ChainPolicy} from './build-chain';
import type {SnapshotManifest} from './snapshot-storage';

// Append batches in numeric order, preserving the order and identities already chosen.
export function appendDraftRows(rows:readonly ChainEntry[],files:File[]):ChainEntry[]{
 if(rows.some(r=>r.state!=='queued'))throw Error('La cadena ya ha comenzado. Finalízala antes de añadir ZIP.');
 if(rows.length+files.length>CHAIN_LIMIT)throw Error(`La cadena admite hasta ${CHAIN_LIMIT} ZIP.`);
 return [...rows,...makeChainEntries(files)];
}
export function reorderDraftRows(rows:ChainEntry[],source:string,target:string,after=false):ChainEntry[]{
 if(source===target||rows.some(r=>r.state!=='queued'))return rows;
 const item=rows.find(r=>r.id===source);if(!item||!rows.some(r=>r.id===target))return rows;
 const rest=rows.filter(r=>r.id!==source);rest.splice(rest.findIndex(r=>r.id===target)+(after?1:0),0,item);return rest;
}
export type ChainDraft={projectId:string;rootId:string|null;chainId:string;rows:ChainEntry[];policy:ChainPolicy};
type StoredRow=Omit<ChainEntry,'file'>&{blob:Blob;name:string;lastModified:number};
type StoredDraft=Omit<ChainDraft,'rows'>&{schema:1;revision:string;rows:StoredRow[]};
export function encodeDraft(d:ChainDraft,revision:string):StoredDraft{
 if(!d.projectId||!d.chainId||!revision||d.rows.length>CHAIN_LIMIT||new Set(d.rows.map(r=>r.id)).size!==d.rows.length)throw Error('Borrador inválido.');
 return {...d,schema:1,revision,policy:{...d.policy},rows:d.rows.map(({file,...r})=>({...r,blob:file,name:file.name,lastModified:file.lastModified}))};
}
export function decodeDraft(d:StoredDraft):ChainDraft{
 if(d.schema!==1||!d.revision||!d.projectId||!d.chainId||!Array.isArray(d.rows)||d.rows.length>CHAIN_LIMIT||!(d.rootId===null||typeof d.rootId==='string')||typeof d.policy?.testEach!=='boolean'||!['ask','skip'].includes(d.policy?.onError))throw Error('Borrador no compatible.');
 const rows=d.rows.map(({blob,name,lastModified,...r})=>{
  if(!(blob instanceof Blob)||typeof name!=='string'||!/\.zip$/i.test(name)||!Number.isFinite(lastModified)||!r.id||(r.commitMessage!==undefined&&(typeof r.commitMessage!=='string'||r.commitMessage.length>1000))||typeof r.version!=='string'||typeof r.full!=='boolean'||!Number.isInteger(r.strip)||r.strip<0||r.strip>16||!['queued','archived','error','skipped'].includes(r.state))throw Error('ZIP o metadatos del borrador inválidos.');
  return {...r,file:new File([blob],name,{type:blob.type,lastModified})};
 });
 if(new Set(rows.map(r=>r.id)).size!==rows.length)throw Error('Identidades de ZIP repetidas.');
 return {projectId:d.projectId,rootId:d.rootId,chainId:d.chainId,rows,policy:{...d.policy}};
}
/** A snapshot is authoritative if the application closed after archive but before draft save. */
export function reconcileDraft(d:ChainDraft,snapshots:readonly SnapshotManifest[]):ChainDraft{
 const matches=snapshots.filter(m=>m.projectId===d.projectId&&m.chain?.chainId===d.chainId);
 const rows=d.rows.map((r,i)=>{
  const found=matches.filter(m=>m.chain?.position===i+1);
  if(found.length>1)throw Error('Más de un snapshot ocupa la misma posición. Revisa el historial.');
  const m=found[0];
  if(!m){if(r.state==='archived')throw Error('Falta un snapshot archivado del borrador. Revisa el historial.');return r;}
  if(m.version!==r.version.trim()||m.chain?.archive!==r.file.name||(m.chain?.commitMessage??'')!==(r.commitMessage?.trim()??'')||m.chain?.full!==r.full||r.strip!==0&&m.chain?.strip!==r.strip||m.chain?.policy.testEach!==d.policy.testEach||m.chain?.policy.onError!==d.policy.onError||r.state==='skipped'||r.snapshotId&&r.snapshotId!==m.id)throw Error('El snapshot no coincide con el borrador. Revisa el historial.');
  return {...r,state:'archived' as const,snapshotId:m.id,error:undefined};
 });
 if(matches.some(m=>!m.chain||m.chain.position<1||m.chain.position>rows.length))throw Error('El historial de la cadena no coincide con el borrador.');
 return {...d,rows};
}
const DB='pairtial-chain-drafts';
function open():Promise<IDBDatabase>{return new Promise((ok,no)=>{
 const req=indexedDB.open(DB,1);req.onupgradeneeded=()=>req.result.createObjectStore('drafts',{keyPath:'projectId'});req.onerror=()=>no(req.error);req.onblocked=()=>no(Error('Almacenamiento de borradores bloqueado.'));req.onsuccess=()=>{req.result.onversionchange=()=>req.result.close();ok(req.result);};
});}
export async function loadChainDraft(projectId:string):Promise<{draft:ChainDraft;revision:string}|undefined>{
 const db=await open();try{return await new Promise((ok,no)=>{const req=db.transaction('drafts').objectStore('drafts').get(projectId);req.onerror=()=>no(req.error);req.onsuccess=()=>{try{const d=req.result as StoredDraft|undefined;ok(d?{draft:decodeDraft(d),revision:d.revision}:undefined);}catch(e){no(e);}};});}finally{db.close();}
}
/** Atomic compare-and-swap prevents stale windows from replacing a newer draft. */
export async function saveChainDraft(projectId:string,draft:ChainDraft|null,expected:string|null):Promise<string|null>{
 if(draft&&draft.projectId!==projectId)throw Error('Proyecto de borrador incorrecto.');
 const revision=draft?crypto.randomUUID():null,record=draft?encodeDraft(draft,revision!):null;
 const db=await open();try{return await new Promise((ok,no)=>{
  const tx=db.transaction('drafts','readwrite'),store=tx.objectStore('drafts');let conflict=false;
  tx.oncomplete=()=>ok(revision);tx.onabort=()=>no(conflict?Error('El borrador cambió en otra ventana. Recarga Glass antes de continuar.'):tx.error??Error('No se pudo guardar el borrador.'));tx.onerror=()=>{};
  const read=store.get(projectId);read.onsuccess=()=>{if((read.result?.revision??null)!==expected){conflict=true;tx.abort();return;}if(record)store.put(record);else store.delete(projectId);};
 });}finally{db.close();}
}
export async function deleteProjectChainDraft(projectId:string):Promise<void>{
 const db=await open();try{await new Promise<void>((ok,no)=>{const tx=db.transaction('drafts','readwrite');tx.oncomplete=()=>ok();tx.onabort=()=>no(tx.error??Error('No se pudo eliminar el borrador.'));tx.objectStore('drafts').delete(projectId);});}finally{db.close();}
}
