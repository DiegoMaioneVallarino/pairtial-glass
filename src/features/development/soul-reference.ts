import {checkMaterializedDeltas} from './precursor-package-reference';
import {deltaNames,UPDATE_ROOT} from './precursor-package';
import {readSoul,parseSoul,SOUL_ROOT,soulNames,SOUL_LIMIT,type SoulModel,type SoulDocuments} from './soul-engine';
import {soulPolicyIssues,soulTransitionIssues,type AncestorSoul} from './soul-policy';
import {useDevelopmentStore,type Workspace} from './development.store';
import {useProjectsStore} from '../projects/projects.store';
import {plannedProjectScope} from '../projects/nested-projects';
import {loadRoot,type DirectoryHandle} from './workspace-binding';
import {openScopedBuildWorkspace} from './local-agent';
import {readReferenceBlob,verifiedBlob,getSnapshot,readSnapshotFile} from './snapshot-storage';
import {record,type FileRecord} from './archive';
import type {DomainReport} from './change-domain';
async function referenceHandle(projectId:string,w:Workspace):Promise<DirectoryHandle|undefined>{
 const p=useProjectsStore.getState(),scope=plannedProjectScope(p.projects,p.nestedProjects,projectId),id=w.binding?.handleId;if(!id)return;
 if(!scope.buildRelativePath)return loadRoot(id);
 const root=useDevelopmentStore.getState().projects[scope.repositoryProjectId]?.binding?.handleId;if(!root)return;
 const paths=p.nestedProjects.map(n=>plannedProjectScope(p.projects,p.nestedProjects,n.id)).filter(s=>s.repositoryProjectId===scope.repositoryProjectId).map(s=>s.buildRelativePath);
 const session=await openScopedBuildWorkspace(root,scope.buildRelativePath,paths);if(session.id!==id)throw Error('Vinculación de módulo distinta.');return session.handle;
}
async function readFromHandle(h:DirectoryHandle,f:FileRecord):Promise<Blob>{let dir=h;const parts=f.path.split('/');for(let i=0;i<parts.length;i++){let found=false;for await(const entry of dir.values()){if(entry.name!==parts[i])continue;found=true;if(i===parts.length-1){if(entry.kind!=='file')throw Error('Se esperaba archivo Soul.');return verifiedBlob(f,await entry.getFile());}if(entry.kind!=='directory')throw Error('Se esperaba directorio Soul.');dir=entry;break;}if(!found)throw Error('Archivo Soul ausente de la referencia física.');}throw Error('Ruta Soul inválida.');}
export async function readWorkspaceSoul(projectId:string,w:Workspace):Promise<SoulModel>{let handle:Promise<DirectoryHandle|undefined>|undefined;return readSoul(w.baseline,async f=>{let cached:Blob|undefined;try{cached=await readReferenceBlob(projectId,f);}catch{/* A live hash-checked read may still recover the exact reference bytes. */}if(cached)return cached;handle??=referenceHandle(projectId,w);const h=await handle;if(!h)return;return readFromHandle(h,f);});}
export async function readWorkspaceReferenceFile(projectId:string,w:Workspace,f:FileRecord):Promise<Blob>{
 if(!w.baseline.some(x=>x.path===f.path&&x.sha256===f.sha256&&x.size===f.size))throw Error('Archivo fuera de referencia.');
 let cached:Blob|undefined;try{cached=await readReferenceBlob(projectId,f);}catch{/* Re-read exact bytes from bound handle. */}if(cached)return cached;const h=await referenceHandle(projectId,w);if(!h)throw Error('Referencia no disponible.');return readFromHandle(h,f);
}
const relevant=(w:Workspace)=>w.baseline.filter(f=>soulNames.some(n=>f.path===SOUL_ROOT+n)).map(f=>[f.path,f.sha256,f.size]).sort((a,b)=>String(a[0]).localeCompare(String(b[0])));
/** Inheritance is relative to each ancestor's registered reference; not a live global scan. */
export async function attachSoulPolicy(projectId:string,report:DomainReport):Promise<DomainReport>{
 const p=useProjectsStore.getState(),store=useDevelopmentStore.getState(),w=store.projects[projectId];if(!w)return report;
 const scope=plannedProjectScope(p.projects,p.nestedProjects,projectId);if(!scope.parentProjectId&&!relevant(w).length&&!report.files.some(f=>(f.kind==='added'||f.kind==='modified')&&(soulNames.some(n=>f.path===SOUL_ROOT+n)||deltaNames.some(n=>f.path===UPDATE_ROOT+n))))return report;
 const own=await readWorkspaceSoul(projectId,w),ancestors:AncestorSoul[]=[],versions:unknown[]=[[projectId,w.binding?.handleId,relevant(w),own.kind,own.issues]];
 let parent=scope.parentProjectId;
 while(parent){const a=plannedProjectScope(p.projects,p.nestedProjects,parent),aw=store.projects[parent],prefix=scope.buildRelativePath.slice(a.buildRelativePath?a.buildRelativePath.length+1:0);const node:AncestorSoul={id:parent,prefix};
  if(!aw?.binding||aw.referenceNeedsReview)node.unavailable='Referencia del ancestro sin revisar o no disponible.';else node.model=await readWorkspaceSoul(parent,aw);
  ancestors.push(node);versions.push([parent,aw?.binding?.handleId,aw?relevant(aw):null,node.unavailable,node.model?.kind,node.model?.issues]);parent=a.parentProjectId;
 }
 const ensureCurrent=()=>{if(useProjectsStore.getState().nestedProjects!==p.nestedProjects||[projectId,...ancestors.map(a=>a.id)].some(id=>{const old=store.projects[id],next=useDevelopmentStore.getState().projects[id];return old?.baseline!==next?.baseline||old?.binding!==next?.binding||old?.referenceNeedsReview!==next?.referenceNeedsReview;}))throw Error('La referencia de Soul cambió; vuelve a inspeccionar.');};ensureCurrent();
 const issues=soulPolicyIssues(report,own,ancestors);
 const deltaSnapshot=await getSnapshot(projectId,report.snapshotId);if(deltaSnapshot)issues.push(...await checkMaterializedDeltas(own,w.baseline,deltaSnapshot.files,p=>readSnapshotFile(deltaSnapshot,p)));
 else if(report.files.some(f=>deltaNames.some(n=>f.path===UPDATE_ROOT+n)&&f.kind!=='missing'&&f.kind!=='not-observed'))issues.push({code:'precursor-delta-unavailable',message:'Snapshot de deltas no disponible.'});
 const changed=report.files.filter(f=>(f.kind==='added'||f.kind==='modified')&&soulNames.some(n=>f.path===SOUL_ROOT+n));
 if(changed.length){const snapshot=await getSnapshot(projectId,report.snapshotId);const docs:SoulDocuments={...own.documents};const readIssues=own.issues.filter(i=>own.documents[i.file]===undefined&&!changed.some(f=>f.path===SOUL_ROOT+i.file));for(const f of changed){const n=soulNames.find(n=>f.path===SOUL_ROOT+n)!;try{const meta=snapshot?.files.find(x=>x.path===f.path);if(!snapshot||!meta||meta.size>SOUL_LIMIT)throw Error('Documento entrante no disponible o demasiado grande.');docs[n]=new TextDecoder('utf-8',{fatal:true}).decode(await (await readSnapshotFile(snapshot,f.path)).arrayBuffer());}catch(e){readIssues.push({file:n,message:String(e)});}}issues.push(...soulTransitionIssues(own,parseSoul(docs,readIssues)));}
 const bytes=new TextEncoder().encode(JSON.stringify([report.fingerprint,versions,issues]));const fingerprint=(await record('soul-policy',bytes.buffer)).sha256;ensureCurrent();return {...report,soulIssues:issues,fingerprint};
}
