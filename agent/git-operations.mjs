// Local operations only; explicit preview, exact index and selected file fingerprints.
import {lstat,readFile,realpath} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {inspectGit,run,plainRepository,commitIdentity} from './git-integration.mjs';
import {backupRoot} from './safe-apply.mjs';
const digest=v=>createHash('sha256').update(v).digest('hex');
async function absent(p,reject){try{await lstat(p);reject(409,'Repositorio ocupado, operación Git en curso o recuperación pendiente.');}catch(e){if(e.code!=='ENOENT')throw e;}}
async function indexHash(root,reject){const p=path.join(root.root,'.git','index');try{const s=await lstat(p);if(!s.isFile()||s.isSymbolicLink()||s.nlink!==1||s.size>32*1024*1024||(process.platform==='win32'?(await realpath(p)).toLowerCase()!==p.toLowerCase():await realpath(p)!==p))reject(409,'Índice Git no admitido.');return digest(await readFile(p));}catch(e){if(e.code==='ENOENT')return null;throw e;}}
export async function gitOperation(ctx,body,execute=false){const {root,executable,reject,parts,read,backup}=ctx;
 if(!body||typeof body!=='object'||Array.isArray(body)||Object.keys(body).some(k=>!['root','operation','paths','message','branch','fingerprint','confirm','resumePrepared','allowEmpty'].includes(k)))reject(400,'Solicitud Git inválida.');
 const op=body.operation;if((body.resumePrepared!==undefined||body.allowEmpty!==undefined)&&(op!=='build-commit'||body.resumePrepared!==undefined&&typeof body.resumePrepared!=='boolean'||body.allowEmpty!==undefined&&typeof body.allowEmpty!=='boolean'))reject(400,'Opciones de recuperación inválidas.');if(!['stage','unstage','commit','branch','switch','build-commit'].includes(op))reject(400,'Operación Git no admitida.');
 if(execute&&(body.confirm!==true||typeof body.fingerprint!=='string'))reject(400,'Confirmación y propuesta requeridas.');
 await backupRoot(backup);await absent(path.join(backup.root,root.id+'.lock'),reject);
 const gitDir=path.join(root.root,'.git');await plainRepository(root,ctx.resolveEntry,reject);for(const marker of ['index.lock','HEAD.lock','MERGE_HEAD','CHERRY_PICK_HEAD','REVERT_HEAD','rebase-merge','rebase-apply','sequencer','BISECT_START'])await absent(path.join(gitDir,marker),reject);
 const git=(args)=>run(executable,root,args,reject);const index=await indexHash(root,reject);const state=await inspectGit(ctx);const flags=(await git(['ls-files','-v','-z'])).split('\0').filter(Boolean);if(flags.some(r=>!r.startsWith('H ')))reject(409,'Índice con archivos omitidos, ocultos o conflictos no admitido.');const indexed=(await git(['ls-files','--stage','-z'])).split('\0').filter(Boolean);if(indexed.some(r=>!/^100(?:644|755) [a-f0-9]+ 0\t/.test(r)))reject(409,'Índice con enlaces, submódulos o entradas no ordinarias no admitido.');if(!state.branch)reject(409,'HEAD separado: utiliza Git manualmente.');if(state.hidden)reject(409,'Hay cambios protegidos ocultos. Revisa Git manualmente.');if(state.changes.some(c=>c.index==='U'||c.worktree==='U'||['AA','DD'].includes(c.index+c.worktree)))reject(409,'Conflictos Git pendientes.');
 const paths=body.paths??[];let args=[],details=[],branch=null,message=null;
 if(op==='build-commit'){
  message=body.message;branch=body.branch??state.branch;
  if(ctx.scopeId&&(!state.head||branch!==state.branch||ctx.requiredBranch!==state.branch))reject(409,'El módulo requiere HEAD existente y rama compartida activa.');
  if(typeof message!=='string'||!message.trim()||message.length>1000||/[\x00-\x08\x0b-\x1f\x7f]/.test(message))reject(400,'Mensaje inválido.');
  if((!state.head&&branch!==state.branch)||(state.moreBranches&&branch!==state.branch)||typeof branch!=='string'||branch.length>100||!/^[A-Za-z0-9][A-Za-z0-9._/-]*$/.test(branch))reject(400,'Rama inválida.');
  await git(['check-ref-format','--branch',branch]);const target=state.branches.find(b=>b.name===branch);if(target&&target.hash!==state.head)reject(409,'La rama destino tiene otra base; integración manual requerida.');
  const resume=body.resumePrepared===true&&branch===state.branch;const allowEmpty=body.allowEmpty===true&&!!state.head&&branch===state.branch;
  if(!Array.isArray(paths)||!paths.length&&!allowEmpty||paths.length>2500||new Set(paths).size!==paths.length||state.changes.length!==paths.length||state.changes.some(c=>!paths.includes(c.path)||!(resume?[' M','??','M ','A ','MM','AM']:[' M','??']).includes(c.index+c.worktree)))reject(409,'Solo cambios explícitos de la build; comprueba el índice.');
  for(const p of paths){parts(p);const file=await read(root,p);details.push({path:p,sha256:digest(file.buffer)});}
  args=['add','--',...paths];
 }else if(op==='stage'||op==='unstage'){
  if(!Array.isArray(paths)||!paths.length||paths.length>100||new Set(paths).size!==paths.length)reject(400,'Selecciona de 1 a 100 rutas únicas.');
  for(const p of paths){parts(p);const row=state.changes.find(c=>c.path===p);if(!row)reject(409,'Ruta no presente en los cambios observados.');if(op==='stage'){if(row.worktree===' '||row.worktree==='D'||row.worktree==='T')reject(409,'Solo se preparan archivos regulares nuevos o modificados.');const file=await read(root,p);details.push({path:p,sha256:digest(file.buffer)});}else{if(!state.head||row.index===' '||row.index==='?')reject(409,'No hay cambio preparado que retirar o HEAD inicial ausente.');details.push({path:p});}}
  args=op==='stage'?['add','--',...paths]:['restore','--staged','--',...paths];
 }else if(op==='commit'){
  message=body.message;if(typeof message!=='string'||!message.trim()||message.length>1000||/[\x00-\x08\x0b-\x1f\x7f]/.test(message))reject(400,'Mensaje de commit inválido.');
  details=state.changes.filter(c=>c.index!==' '&&c.index!=='?').map(c=>({path:c.path}));if(!details.length)reject(409,'No hay cambios preparados.');for(const d of details)parts(d.path);
  args=['commit','--no-verify','--no-gpg-sign','-m',message];
 }else{
  branch=body.branch;if(typeof branch!=='string'||branch.length>100||!/^[A-Za-z0-9][A-Za-z0-9._/-]*$/.test(branch)||branch.includes('..')||branch.includes('//'))reject(400,'Nombre de rama no admitido.');if(!state.head||state.moreBranches)reject(409,'HEAD inicial o lista de ramas incompleta.');await git(['check-ref-format','--branch',branch]);const target=state.branches.find(b=>b.name===branch);
  if(op==='branch'){if(target)reject(409,'La rama ya existe.');args=['branch','--',branch,state.head];}
  else{if(!target||branch===state.branch||state.changes.length)reject(409,'Selecciona otra rama local y deja el árbol e índice limpios.');
   const changed=(await git(['diff','--name-only','--no-renames','-z',state.head,target.hash,'--'])).split('\0').filter(Boolean);if(changed.length>1000)reject(413,'Demasiados archivos afectados.');for(const p of changed){parts(p);details.push({path:p});}
   const tree=(await git(['ls-tree','-r','-z',target.hash])).split('\0').filter(Boolean);if(tree.some(r=>!/^100(?:644|755) blob [a-f0-9]+\t/.test(r)))reject(409,'La rama contiene enlaces o submódulos no admitidos.');
   args=['switch','--no-guess','--no-overwrite-ignore',branch];
  }
 }
 const identity=['commit','build-commit'].includes(op)?await commitIdentity(executable,root,reject):null;
 const commitArgs=identity?['-c','user.name='+identity['user.name'],'-c','user.email='+identity['user.email']]:[];
 const fingerprint=digest(JSON.stringify({identity,root:root.id,scope:ctx.scopeId,op,paths,message,branch,resumePrepared:body.resumePrepared===true,allowEmpty:body.allowEmpty===true,index,head:state.head,current:state.branch,branches:state.branches,changes:state.changes,details}));
 const proposal={rootId:root.id,operation:op,head:state.head,branch:state.branch,targetBranch:branch,message,details,fingerprint};
 if(!execute)return proposal;if(body.fingerprint!==fingerprint||await indexHash(root,reject)!==index)reject(409,'La propuesta Git quedó desactualizada. Inspecciona nuevamente.');
 await absent(path.join(backup.root,root.id+'.lock'),reject);
 // Git provides its own mandatory index/ref locks. External concurrent processes remain outside our lock.
 if(op==='build-commit'){
  await git([...commitArgs,'var','GIT_AUTHOR_IDENT']);await git([...commitArgs,'var','GIT_COMMITTER_IDENT']);
  if(branch!==state.branch){const target=state.branches.find(b=>b.name===branch);await git(target?['switch','--no-guess','--no-overwrite-ignore',branch]:['switch','--no-overwrite-ignore','-c',branch]);}
  for(let i=0;i<paths.length;i+=40)await git(['add','--',...paths.slice(i,i+40)]);const staged=await inspectGit(ctx);if(staged.branch!==branch||staged.head!==state.head||staged.changes.length!==paths.length||staged.changes.some(c=>!paths.includes(c.path)||!['M','A'].includes(c.index)||c.worktree!==' '))reject(409,'Índice inesperado; inspecciona Git manualmente.');
  for(const d of details){if(digest((await read(root,d.path)).buffer)!==d.sha256)reject(409,'Los archivos cambiaron durante la preparación.');const expected=(await git(['hash-object','--',d.path])).trim();const indexed=(await git(['rev-parse','--verify',':'+d.path])).trim();if(expected!==indexed)reject(409,'El contenido preparado no coincide con el archivo revisado.');}
  await git([...commitArgs,'commit','--no-verify','--no-gpg-sign',...(!paths.length&&body.allowEmpty===true?['--allow-empty']:[]),'-m',message]);
 }else await git(op==='commit'?[...commitArgs,...args]:args);const result=await inspectGit(ctx);return {...proposal,completedAt:new Date().toISOString(),result};
}
