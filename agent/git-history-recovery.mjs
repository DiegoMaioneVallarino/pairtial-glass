// Restore ordinary tracked blobs without checkout/reset or writes to the index.
import {createHash,randomUUID} from 'node:crypto';
import {lstat,readFile} from 'node:fs/promises';
import path from 'node:path';
import {inspectGit,run,plainRepository} from './git-integration.mjs';
import {applyDelivery,backupRoot,MAX_APPLY_BYTES} from './safe-apply.mjs';
const hash=b=>createHash('sha256').update(b).digest('hex');
const oid=/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/;
const digest=/^[a-f0-9]{64}$/;
export async function historyRecovery(ctx,body,execute){
 const {root,repository,policy,backup,executable,reject,protectedPath,resolveEntry,read,parts,repositoryResolve}=ctx;
 if(!body||!oid.test(body.target??'')||body.selected!==undefined&&(!Array.isArray(body.selected)||!body.selected.length||body.selected.length>2500||body.selected.some(p=>typeof p!=='string'))||execute&&(body.confirm!==true||!digest.test(body.fingerprint??'')))reject(400,'Solicitud de recuperación histórica inválida.');
 await policy.verify(root);await backupRoot(backup);
 try{await lstat(path.join(backup.root,`${repository.id}.lock`));reject(409,'Resuelve primero la transacción pendiente del repositorio.');}catch(e){if(e.code!=='ENOENT')throw e;}
 const git=(args,binary=false)=>run(executable,repository,args,reject,false,15000,binary);
 const config=await plainRepository(repository,repositoryResolve,reject);
 const indexPath=path.join(repository.root,'.git','index');const indexHash=async()=>{const stat=await lstat(indexPath);if(!stat.isFile()||stat.isSymbolicLink()||stat.nlink!==1||stat.size>32*1024*1024)reject(409,'Índice no ordinario o demasiado grande.');return hash(await readFile(indexPath));};const index=await indexHash();
 const state=await inspectGit({executable,root:repository,resolveEntry:repositoryResolve,reject,protectedPath});
 if(!state.head||!state.branch||state.changes.length||state.hidden)reject(409,'Se requiere una rama con HEAD y repositorio limpio, incluidos los demás módulos.');
 const flags=(await git(['ls-files','-v','-z'])).split('\0').filter(Boolean);if(flags.some(r=>!r.startsWith('H ')))reject(409,'Índice con entradas ocultas o conflictos no admitido.');
 for(const name of ['MERGE_HEAD','CHERRY_PICK_HEAD','REVERT_HEAD','rebase-merge','rebase-apply','sequencer','index.lock']){try{await lstat(path.join(repository.root,'.git',name));reject(409,'Hay una operación Git pendiente.');}catch(e){if(e.code!=='ENOENT')throw e;}}
 // Only a real ancestor commit (not a tag, tree, arbitrary revision expression or other branch).
 if((await git(['cat-file','-t',body.target])).trim()!=='commit')reject(400,'El objeto seleccionado no es un commit.');
 await git(['merge-base','--is-ancestor',body.target,state.head]);
 const raw=await git(['diff','--raw','--no-abbrev','--no-renames','--no-ext-diff','--no-textconv','-z',state.head,body.target,'--']);
 const fields=raw.split('\0');if(fields.pop()!==''||fields.length%2||fields.length>20000)reject(409,'Diff histórico incompatible o demasiado grande.');
 const changes=[],payload=[],excluded={outside:0,protected:0};let total=0;
 const prefix=root.repositoryRootId?root.relativePath+'/':'';const selected=body.selected?new Set(body.selected):null;
 if(selected&&selected.size!==body.selected.length)reject(400,'Rutas seleccionadas duplicadas.');
 const seen=new Set();
 for(let i=0;i<fields.length;i+=2){
  const match=/^:([0-7]{6}) ([0-7]{6}) ([a-f0-9]+) ([a-f0-9]+) ([ADM T])$/.exec(fields[i]);if(!match)reject(409,'Operación Git histórica no admitida.');
  const [,oldMode,newMode,oldOid,newOid,status]=match;const repoPath=fields[i+1];
  if(prefix&&!repoPath.startsWith(prefix)){excluded.outside++;continue;}
  const rel=repoPath.slice(prefix.length);if(protectedPath(repoPath)||policy.hidden(root,rel)){excluded.protected++;continue;}
  if(selected&&!selected.has(rel))continue;
  parts(rel);policy.guard(root,rel,true);
  if(seen.has(rel.toLowerCase()))reject(409,'Colisión de rutas históricas.');seen.add(rel.toLowerCase());
  // Mode changes, symlinks, gitlinks and new executable files require manual Git handling.
  if(!['A','D','M'].includes(status)||!['000000','100644','100755'].includes(oldMode)||!['000000','100644','100755'].includes(newMode)||status==='M'&&oldMode!==newMode||status==='A'&&newMode!=='100644'||status==='D'&&oldMode!=='100644')reject(409,`Tipo o permisos históricos no admitidos: ${rel}`);
  const blob=async(id)=>{if(!oid.test(id))reject(409,'Identificador de blob inválido.');return git(['cat-file','blob',id],true);};
  const before=status==='A'?null:await blob(oldOid),after=status==='D'?null:await blob(newOid);
  // Require exact committed bytes; CRLF conversion, smudge filters and local edits are not silently overwritten.
  if(before!==null){const actual=await read(root,rel);if(!actual.buffer.equals(before))reject(409,`Contenido local distinto del blob HEAD: ${rel}`);}
  else {try{await resolveEntry(root,rel);reject(409,`El destino ya existe: ${rel}`);}catch(e){if(e.code!=='ENOENT')throw e;}}
  total+=after?.length??0;if(total>MAX_APPLY_BYTES||changes.length>=2500)reject(413,'La recuperación supera los límites del motor de aplicación.');
  const row={path:rel,kind:status==='A'?'create':status==='D'?'remove':'replace',before:before===null?null:hash(before),after:after===null?null:hash(after),size:after?.length??0};
  changes.push(row);payload.push({path:rel,before:row.before,after:row.after,size:row.size,data:after?.toString('base64')??''});
 }
 if(selected&&changes.length!==selected.size)reject(409,'Una ruta seleccionada no es recuperable en este ámbito.');
 const final=await inspectGit({executable,root:repository,resolveEntry:repositoryResolve,reject,protectedPath});
 if(final.head!==state.head||final.branch!==state.branch||final.changes.length||final.hidden||await plainRepository(repository,repositoryResolve,reject)!==config||await indexHash()!==index)reject(409,'El repositorio cambió durante la inspección.');
 await policy.verify(root);
 const proposal={rootId:root.id,repositoryRootId:repository.id,head:state.head,branch:state.branch,target:body.target,index,changes,excluded};
 const fingerprint=hash(JSON.stringify(proposal));
 if(!execute)return {...proposal,fingerprint};
 if(body.fingerprint!==fingerprint||!changes.length)reject(409,'El plan cambió o no tiene diferencias; vuelve a comparar.');
 const receipt=await applyDelivery({...ctx,body:{deliveryId:`history:${randomUUID()}`,files:payload},allowRemoval:true});
 if((await git(['rev-parse','--verify','HEAD'])).trim()!==state.head||(await git(['symbolic-ref','--short','HEAD'])).trim()!==state.branch||await indexHash()!==index)reject(409,'Archivos recuperados, pero Git cambió externamente. Revisa el respaldo '+receipt.backupName+' y no repitas.');
 return {...proposal,fingerprint,receipt};
}
