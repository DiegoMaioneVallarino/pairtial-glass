import {createHash} from 'node:crypto';
import {lstat} from 'node:fs/promises';
import path from 'node:path';
import {inspectGit,plainRepository,run} from './git-integration.mjs';
import {backupRoot} from './safe-apply.mjs';
const hash=/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/;
export const githubURL=v=>typeof v==='string'&&/^https:\/\/github\.com\/[A-Za-z0-9][A-Za-z0-9-]{0,38}\/[A-Za-z0-9_.-]+\.git$/.test(v)&&!v.endsWith('/..git');
export const remoteOps=['remote-status','remote-fetch','remote-pull','remote-push'];
async function absent(p,reject){try{await lstat(p);reject(409,'Operación o recuperación pendiente.');}catch(e){if(e.code!=='ENOENT')throw e;}}
export async function gitRemote(ctx,body,execute=false,runGit=run){
 const {root,executable,reject,backup,parts}=ctx;
 if(!body||Object.keys(body).some(k=>!['root','operation','fingerprint','confirm'].includes(k))||!remoteOps.includes(body.operation))reject(400,'Solicitud remota inválida.');
 const op=body.operation;await backupRoot(backup);await absent(path.join(backup.root,root.id+'.lock'),reject);
 for(const marker of ['index.lock','HEAD.lock','MERGE_HEAD','CHERRY_PICK_HEAD','REVERT_HEAD','rebase-merge','rebase-apply','sequencer','BISECT_START'])await absent(path.join(root.root,'.git',marker),reject);
 const git=(args,missing=false)=>runGit(executable,root,args,reject,missing);
 await plainRepository(root,ctx.resolveEntry,reject);
 const raw=await git(['config','--local','--no-includes','--list','-z']);
 // Strict allowlist prevents URL rewriting, custom transports, hooks, filters and credential commands.
 const entries=raw.split('\0').filter(Boolean).map(x=>{const i=x.indexOf('\n');return [x.slice(0,i),x.slice(i+1)];});
 if(entries.some(([k])=>!(/^(core\.(repositoryformatversion|filemode|bare|logallrefupdates|ignorecase|precomposeunicode|autocrlf|symlinks|longpaths)|user\.(name|email)|remote\.origin\.(url|fetch)|branch\..+\.(remote|merge)|extensions\.objectformat)$/i.test(k))))reject(409,'Configuración Git no admitida para red; revisa la configuración local.');
 const urls=entries.filter(([k])=>k==='remote.origin.url').map(([,v])=>v);if(urls.length!==1||!githubURL(urls[0]))reject(409,'Configura origin con https://github.com/OWNER/REPO.git, sin credenciales.');
 const state=await inspectGit(ctx);if(!state.head||!state.branch||!/^[A-Za-z0-9][A-Za-z0-9._/-]*$/.test(state.branch))reject(409,'Se requiere rama local con commit.');
 const url=urls[0],ref='refs/heads/'+state.branch,tracking='refs/remotes/origin/'+state.branch;
 // Explicit HTTPS transport, no redirects, no credential persistence in Glass; Windows Git Credential Manager only.
 const network=args=>runGit(executable,root,['-c','protocol.allow=never','-c','protocol.https.allow=always','-c','http.followRedirects=false','-c','credential.helper=','-c','credential.helper=manager','-c','credential.interactive=never',...args],reject,false,30000);
 const remoteHead=async()=>{const out=await network(['ls-remote','--refs',url,ref]);if(!out.trim())return null;const rows=out.trimEnd().split('\n');const [id,r]=rows[0].split('\t');if(rows.length!==1||!hash.test(id)||r!==ref)reject(409,'Respuesta remota incompatible.');return id;};
 const remote=await remoteHead();const tracked=(await git(['rev-parse','--verify','--quiet',tracking],true))?.trim()??null;
 const details=[];
 if(op==='remote-pull'){
  if(state.changes.length||state.hidden||!remote||tracked!==remote)reject(409,'Pull exige árbol limpio y fetch actualizado.');
  const base=(await git(['merge-base',state.head,remote])).trim();if(base!==state.head)reject(409,'Pull no fast-forward; resolver manualmente.');
  const changed=(await git(['diff','--name-only','--no-renames','-z',state.head,remote,'--'])).split('\0').filter(Boolean);if(changed.length>1000)reject(413,'Demasiadas rutas.');for(const p of changed){parts(p);details.push({path:p});}
  const tree=(await git(['ls-tree','-r','-z',remote])).split('\0').filter(Boolean);if(tree.some(r=>!/^100(?:644|755) blob [a-f0-9]+\t/.test(r)))reject(409,'Árbol remoto con enlaces o submódulos.');
  if(remote!==state.head)reject(409,'Pull con cambios físicos requiere integración segura de archivos; todavía no habilitado.');
 }
 if(op==='remote-push'&&(state.changes.length||state.hidden))reject(409,'Push exige árbol limpio.');
 if(op==='remote-push'&&remote&&remote!==state.head&&tracked!==remote)reject(409,'Ejecuta fetch antes de publicar.');
 if(op==='remote-push'&&remote&&remote!==state.head&&(await git(['merge-base',state.head,remote])).trim()!==remote)reject(409,'Push no fast-forward.');
 const fingerprint=createHash('sha256').update(JSON.stringify({root:root.id,scope:ctx.scopeId,op,url,ref,head:state.head,remote,tracked,changes:state.changes,hidden:state.hidden,raw})).digest('hex');
 const proposal={rootId:root.id,operation:op,head:state.head,branch:state.branch,targetBranch:state.branch,message:null,details,fingerprint,url,remoteHead:remote,trackingHead:tracked};
 if(!execute)return proposal;
 if(body.confirm!==true||body.fingerprint!==fingerprint)reject(409,'Propuesta remota desactualizada.');
 if(op==='remote-status')reject(400,'Consulta sin ejecución.');
 if(op==='remote-fetch'&&!remote)reject(409,'Rama remota inexistente.');
 if(op==='remote-fetch')await network(['fetch','--no-tags','--no-recurse-submodules','--no-write-fetch-head',url,`${ref}:${tracking}`]);
 if(op==='remote-push')await network(['push','--no-verify','--no-follow-tags',url,`${state.head}:${ref}`]);
 
 const result=await inspectGit(ctx),verified=await remoteHead();
 const finalTracking=(await git(['rev-parse','--verify','--quiet',tracking],true))?.trim()??null;
 if(op==='remote-fetch'&&(!verified||finalTracking!==verified))reject(409,'Fetch no coincide con la referencia remota actual; verifica antes de repetir.');
 if(op==='remote-push'&&verified!==state.head||op==='remote-pull'&&result.head!==remote)reject(409,'Resultado remoto incierto; verifica antes de repetir.');
 return {...proposal,remoteHead:verified,trackingHead:finalTracking,completedAt:new Date().toISOString(),result};
}
