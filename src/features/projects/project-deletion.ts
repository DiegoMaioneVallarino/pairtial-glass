import {useProjectsStore} from './projects.store';
import {assertNoNestedChildren} from './nested-projects';
import {useDevelopmentStore} from '../development/development.store';
import {forgetRoot} from '../development/workspace-binding';
import {deleteProjectChainDraft} from '../development/chain-draft';
import {boardKey} from '../development/idea-board';
// Delete only project-scoped keys, never an entire database or shared content.
function purgeDatabase(name:string,records:string,index:string,projectId:string,blobs?:'evidence'|'snapshots'):Promise<void>{return new Promise((resolve,reject)=>{
 const req=indexedDB.open(name);req.onupgradeneeded=()=>{req.transaction?.abort();};req.onerror=()=>{if(req.error?.name==='AbortError')resolve();else reject(req.error);};req.onblocked=()=>reject(Error('Almacenamiento bloqueado.'));
 req.onsuccess=()=>{const db=req.result;try{if(!db.objectStoreNames.contains(records)){db.close();resolve();return;}const tx=db.transaction(blobs?[records,'blobs']:[records],'readwrite');tx.oncomplete=()=>{db.close();resolve();};tx.onabort=()=>{db.close();reject(tx.error??Error('Limpieza cancelada.'));};tx.onerror=()=>{};
 const store=tx.objectStore(records);const cursor=store.index(index).openCursor(IDBKeyRange.only(projectId));cursor.onsuccess=()=>{const c=cursor.result;if(!c)return;if(blobs==='evidence')tx.objectStore('blobs').delete(c.primaryKey);c.delete();c.continue();};
 if(blobs==='snapshots'){const keys=tx.objectStore('blobs').openKeyCursor();keys.onsuccess=()=>{const c=keys.result;if(!c)return;const k=c.primaryKey;if(Array.isArray(k)&&k[0]===projectId)tx.objectStore('blobs').delete(k);c.continue();};}
 }catch(e){db.close();reject(e);}};
});}
export async function removeProjectData(projectId:string){const catalog=useProjectsStore.getState();assertNoNestedChildren(catalog.projects,catalog.nestedProjects,projectId);const w=useDevelopmentStore.getState().projects[projectId];const handle=w?.binding?.handleId;
 await deleteProjectChainDraft(projectId);await purgeDatabase('pairtial-evidence','records','projectId',projectId,'evidence');await purgeDatabase('pairtial-snapshot-storage','manifests','projectId',projectId,'snapshots');await purgeDatabase('pairtial-restore-history','plans','projectId',projectId);
 for(const key of Object.keys(localStorage)){if(!key.startsWith('pf-visual-annotations:'))continue;try{if(JSON.parse(key.slice('pf-visual-annotations:'.length))[0]===projectId)localStorage.removeItem(key);}catch{/* leave unrelated malformed keys */}}
 localStorage.removeItem(boardKey(projectId));if(handle&&!Object.entries(useDevelopmentStore.getState().projects).some(([id,other])=>id!==projectId&&other.binding?.handleId===handle))await forgetRoot(handle);
 useDevelopmentStore.setState(s=>{const projects={...s.projects};delete projects[projectId];return {projects};});
}
