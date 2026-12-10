import {compare,type FileRecord} from './archive';
import {validateDeliveryPaths} from './path-mapping';
import {validateInventory,excludedPath} from './workspace-policy';
import {applyLimit} from './safe-apply';
/** All paths are module-relative. A full ZIP marks omissions but never deletes. */
export function scopedBuildPlan(before:FileRecord[],incoming:FileRecord[],full:boolean,descendants:readonly string[]){
 const key=(s:string)=>s.normalize('NFC').toLowerCase();
 validateInventory(incoming);
 for(const f of incoming){if(excludedPath(f.path)||f.path.split('/').some(s=>s.includes('~')))throw Error('Ruta protegida o alias: '+f.path);const p=key(f.path);if(descendants.some(d=>{const q=key(d);return p===q||p.startsWith(q+'/')||q.startsWith(p+'/');}))throw Error('La entrega invade un subproyecto protegido: '+f.path);}
 validateDeliveryPaths(incoming,before);const changes=compare(before,incoming,full),writes=changes.filter(c=>c.kind==='added'||c.kind==='modified');
 const expected=new Map(before.map(f=>[f.path,f]));for(const f of incoming)expected.set(f.path,f);
 const files=[...expected.values()];validateInventory(files);if(writes.reduce((n,c)=>n+c.after!.size,0)>applyLimit)throw Error('La entrega supera 32 MiB de cambios.');
 return {changes,writes,expected:files};
}
