// The module is a capability, never a Git working tree. All paths are translated server-side.
import {createHash} from 'node:crypto';
import {gitOperation} from './git-operations.mjs';
import {gitRemote} from './git-remote.mjs';
import {inspectRecovery} from './implementation-recovery.mjs';
export async function scopedGit({scope,repository,policy,parts,read,resolveEntry,backup,executable,reject,protectedPath},body,execute){
 await policy.verify(scope);
 const ctx={root:repository,executable,backup,parts,read,resolveEntry,reject,protectedPath,scopeId:scope.id};
 if(['remote-status','remote-fetch','remote-push'].includes(body.operation))return gitRemote(ctx,{...body,root:repository.id},execute);
 if(body.operation!=='build-commit'||Object.keys(body).some(k=>!['root','operation','paths','message','branch','fingerprint','confirm','resumePrepared','transactionId','deliveryId'].includes(k)))reject(403,'Solo commits de build y publicación compartida; no se permiten cambios de rama.');
 const guard=p=>{parts(p);policy.guard(scope,p,true);};
 const {transactionId,deliveryId,paths,...input}=body;
 if(!Array.isArray(paths)||!paths.length||new Set(paths).size!==paths.length||typeof transactionId!=='string'||typeof deliveryId!=='string')reject(400,'Se requiere una entrega aplicada con rutas únicas.');
 for(const p of paths)guard(p);
 const journal=await inspectRecovery({root:scope,backup,parts:p=>{guard(p);return parts(p);},read,resolveEntry,reject},transactionId);
 if(journal.deliveryId!==deliveryId||journal.state!=='complete'||journal.lock!=='none'||!journal.allAfter||journal.files.some(f=>!f.backupOk||!f.after)||paths.length!==journal.files.length||journal.files.some(f=>!paths.includes(f.path)))reject(409,'El journal de aplicación no coincide exactamente con el commit.');
 const prefix=scope.relativePath+'/';
 // Only translated paths can be read or staged. The generic engine also checks the whole index and worktree.
 const scopedParts=p=>{if(!p.startsWith(prefix))reject(403,'Ruta ajena al módulo.');guard(p.slice(prefix.length));return parts(p);};
 const hashes=new Map(journal.files.map(f=>[f.path,f.after]));
 const scopedRead=async(_root,p)=>{scopedParts(p);await policy.verify(scope);const rel=p.slice(prefix.length),file=await read(scope,rel);if(createHash('sha256').update(file.buffer).digest('hex')!==hashes.get(rel))reject(409,'El contenido cambió después de la aplicación.');return file;};
 return gitOperation({...ctx,parts:scopedParts,read:scopedRead,scopeId:scope.id+':'+transactionId,requiredBranch:body.branch},{...input,root:repository.id,paths:paths.map(p=>prefix+p)},execute);
}
