import {detectRootWrapper} from './build-chain';
import {mapDeliveryPath} from './path-mapping';
import {sameInventory,createSnapshot,validateManifest,type SnapshotManifest} from './snapshot-storage';
import type {Workspace} from './development.store';
import type {ChainRun} from './chain-runner';
import type {FileRecord} from './archive';
/** Only recover the first, uncommitted, fully nested application. No other files may have changed. */
export function nestedRecoveryPlan(w:Workspace,run:ChainRun,backup:SnapshotManifest,observed:FileRecord[]){
 const first=run.rows[0],d=w.deliveries.find(x=>x.id===first?.deliveryId),b=w.binding;
 if(!b||!d?.appliedAt||d.abandonedAt||d.chainGitReceipt||!d.applyReceipt||first.commitState!=='blocked'||run.rows.some((r,i)=>r.commitHash||i>0&&(r.deliveryId||r.state!=='queued'))||w.deliveries.some(x=>x!==d&&!x.abandonedAt&&x.appliedAt&&x.appliedAt>=d.appliedAt!))throw Error('Esta recuperación exige la primera build sin commit y las restantes en cola.');
 if(backup.id!==d.applyReceipt.backupSnapshotId||backup.kind!=='workspace'||backup.rootHandleId!==b.handleId||JSON.stringify(backup.exclusions)!==JSON.stringify(b.exclusions))throw Error('Respaldo original no disponible para esta raíz.');
 const added=d.changes.filter(c=>c.kind==='added');if(!added.length||d.changes.some(c=>c.kind==='modified')||!detectRootWrapper(added.map(c=>c.path),b.rootName)||added.some(c=>!c.after))throw Error('La entrega no es una carpeta duplicada íntegramente nueva.');
 const oldPaths=new Set(backup.files.map(f=>f.path.toLowerCase()));if(added.some(c=>oldPaths.has(c.path.toLowerCase())))throw Error('La carpeta duplicada ya existía antes de aplicar.');
 const extra=added.map(c=>c.after!);if(!sameInventory(w.baseline,[...backup.files,...extra]))throw Error('El inventario registrado no coincide con la aplicación duplicada.');
 if(sameInventory(observed,backup.files))return {delivery:d,remove:[] as FileRecord[]};
 if(!sameInventory(observed,w.baseline))throw Error('Hay cambios posteriores a la aplicación duplicada; no se retirará ningún archivo.');
 return {delivery:d,remove:extra};
}
export function correctedManifest(m:SnapshotManifest,rootName:string,chainId:string){
 if(!m.chain)throw Error('Snapshot de cadena ausente.');const strip=detectRootWrapper(m.files.map(f=>f.path),rootName);
 const files=m.files.map(f=>({...f,path:mapDeliveryPath(f.path,{prefix:'',strip})}));
 const next=createSnapshot(m.projectId,'delivery',m.label,files,m.exclusions,{version:m.version});next.chain={...m.chain,chainId,strip:m.chain.strip+strip};validateManifest(next);return next;
}
export function restartCorrectedChain(run:ChainRun,manifests:SnapshotManifest[]):ChainRun{
 if(manifests.length!==run.rows.length||!run.git)throw Error('Cadena de recuperación incompleta.');const messages:Record<string,string>={};const rows=run.rows.map((r,i)=>{const m=manifests[i];if(!m.chain||m.version!==r.version||m.chain.position!==r.position||m.chain.chainId!==manifests[0].chain?.chainId)throw Error('Orden de recuperación incompatible.');const message=run.git!.messages?.[r.snapshotId];if(message!==undefined)messages[m.id]=message;return {snapshotId:m.id,version:r.version,position:r.position,full:r.full,state:'queued' as const};});
 return {...run,chainId:manifests[0].chain!.chainId,rows,git:{...run.git,messages,publishedHead:undefined}};
}

/** Explicitly accept the current Git HEAD as base. Earlier rows are not replayed or falsely certified. */
export function resumeArchivedRun(run:ChainRun,manifests:SnapshotManifest[],startIndex:number,git:{branch:string;head:string;remoteUrl?:string}):ChainRun{
 if(!run.git||!Number.isInteger(startIndex)||startIndex<0||startIndex>=run.rows.length||!git.branch||!(/^[a-f0-9]{40,64}$/.test(git.head)))throw Error('Punto de continuación inválido.');
 if(run.rows.slice(startIndex).some(r=>r.deliveryId||r.commitHash||r.commitState||r.publishState||!['queued','error','blocked'].includes(r.state)))throw Error('El punto elegido incluye una build ya aplicada o un commit incierto. Selecciona una build posterior.');
 const next=restartCorrectedChain(run,manifests);
 return {...next,baseAdoptedFrom:next.rows[startIndex].snapshotId,rows:next.rows.map((r,i)=>i<startIndex?{...r,state:'adopted' as const}:r),git:{...next.git!,branch:git.branch,initialHead:git.head,publishedHead:undefined,remoteUrl:git.remoteUrl,publishEach:!!git.remoteUrl,pushRequested:run.git.pushRequested&&!git.remoteUrl,allowEmpty:true,intervalMs:25000}};
}
