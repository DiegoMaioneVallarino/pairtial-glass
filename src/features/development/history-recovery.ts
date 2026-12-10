import type {FileRecord} from './archive';
import type {HistoryRecoveryPlan} from './local-agent';
import {excludedPath,validateInventory} from './workspace-policy';
import {validateDeliveryPaths} from './path-mapping';
/** Compute expected whole admitted inventory, not only the files restored. */
export function recoveryInventory(plan:HistoryRecoveryPlan,current:readonly FileRecord[],exclusions:readonly string[]){
 const result=new Map(current.map(f=>[f.path,f]));validateInventory(current);validateDeliveryPaths(current);
 for(const f of plan.changes){if(excludedPath(f.path,exclusions))throw Error('Ruta excluida de la referencia: '+f.path);const old=result.get(f.path);if((old?.sha256??null)!==f.before)throw Error('La referencia no coincide: '+f.path);if(f.after===null)result.delete(f.path);else result.set(f.path,{path:f.path,sha256:f.after,size:f.size});}
 const files=[...result.values()];validateInventory(files);validateDeliveryPaths(files);return files;
}
export function recoverySection(path:string){return path.startsWith('lucid-build/soul/')?'Soul':path.startsWith('lucid-build/last-update/')?'Last Update':'Código y archivos';}
