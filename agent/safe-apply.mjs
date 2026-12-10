import {lstat,realpath,readdir,mkdir,open,rename,link,unlink,rm,readFile} from 'node:fs/promises';
import path from 'node:path';
import {createHash,randomUUID} from 'node:crypto';
export const MAX_APPLY_BYTES=32*1024*1024;
export const MAX_APPLY_BODY=46*1024*1024;
const hash=b=>createHash('sha256').update(b).digest('hex');
const canonical=p=>process.platform==='win32'?p.toLowerCase():p;
const inside=(a,b)=>{const r=path.relative(canonical(a),canonical(b));return !r||!r.startsWith('..'+path.sep)&&r!=='..'&&!path.isAbsolute(r);};
export async function authorizeBackupDir(input,roots){
 if(!path.isAbsolute(input))throw Error('La carpeta de respaldo debe ser absoluta.');
 const root=await realpath(input),s=await lstat(root);if(!s.isDirectory()||s.isSymbolicLink()||canonical(root)!==canonical(path.resolve(input))||root===path.parse(root).root)throw Error('Selecciona una carpeta de respaldo real y exclusiva.');
 const authorized=[...roots.values()];for(const r of authorized)if(inside(r.root,root)||inside(root,r.root))throw Error('El respaldo debe estar fuera de todas las raíces autorizadas.');
 for(let i=0;i<authorized.length;i++)for(let j=i+1;j<authorized.length;j++)if(inside(authorized[i].root,authorized[j].root)||inside(authorized[j].root,authorized[i].root))throw Error('No se permiten raíces de escritura solapadas.');
 return {root,identity:`${s.dev}:${s.ino}`};
}
export async function backupRoot(b){const s=await lstat(b.root);if(!s.isDirectory()||s.isSymbolicLink()||`${s.dev}:${s.ino}`!==b.identity||canonical(await realpath(b.root))!==canonical(b.root))throw Error('La carpeta de respaldo cambió.');}
export async function durableFile(file,bytes,mode=0o600){const fd=await open(file,'wx',mode);try{await fd.writeFile(bytes);await fd.sync();}finally{await fd.close();}}
export async function journal(dir,data){const tmp=path.join(dir,'journal-'+randomUUID()+'.tmp');await durableFile(tmp,JSON.stringify(data,null,2));await rename(tmp,path.join(dir,'journal.json'));}
export async function readApplyBody(req,reject){if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']??''))reject(415,'Se requiere JSON.');const size=Number(req.headers['content-length']);if(!Number.isSafeInteger(size)||size<1||size>MAX_APPLY_BODY||req.headers['transfer-encoding'])reject(413,'Tamaño de solicitud no admitido.');let n=0;const chunks=[];for await(const chunk of req){n+=chunk.length;if(n>size||n>MAX_APPLY_BODY)reject(413,'Solicitud demasiado grande.');chunks.push(chunk);}if(n!==size)reject(400,'Solicitud incompleta.');try{return JSON.parse(Buffer.concat(chunks).toString('utf8'));}catch{reject(400,'JSON inválido.');}}
export function validateApply(body,parts,reject,allowRemoval=false){
 if(!body||typeof body!=='object'||typeof body.deliveryId!=='string'||!/^[\w:-]{1,128}$/.test(body.deliveryId)||!Array.isArray(body.files)||!body.files.length||body.files.length>2500)reject(400,'Plan de aplicación inválido.');
 const seen=new Set(),dirs=new Map(),rows=[];let total=0;
 for(const f of body.files){if(!f||typeof f!=='object')reject(400,'Archivo inválido.');parts(f.path);if(f.path.split('/').some(p=>p.startsWith('.pairtial-apply-')))reject(403,'Ruta reservada.');const key=f.path.toLowerCase();if(seen.has(key))reject(409,'Rutas de destino duplicadas.');seen.add(key);const seg=f.path.split('/');for(let i=1;i<seg.length;i++){const dir=seg.slice(0,i).join('/'),dk=dir.toLowerCase();if(dirs.has(dk)&&dirs.get(dk)!==dir)reject(409,'Colisión de directorios por mayúsculas.');dirs.set(dk,dir);}
  if(allowRemoval&&f.after===null){if(typeof f.before!=='string'||!(/^[a-f0-9]{64}$/).test(f.before)||f.size!==0||f.data!=='')reject(400,'Eliminación inválida.');rows.push({path:f.path,before:f.before,after:null,size:0,bytes:null});continue;}
  if(f.before!==null&&(typeof f.before!=='string'||!(/^[a-f0-9]{64}$/).test(f.before))||typeof f.after!=='string'||!(/^[a-f0-9]{64}$/).test(f.after)||typeof f.data!=='string'||f.data.length>Math.ceil(MAX_APPLY_BYTES/3)*4||!Number.isSafeInteger(f.size)||f.size<0||f.size>MAX_APPLY_BYTES)reject(400,'Metadatos inválidos.');
  const bytes=Buffer.from(f.data,'base64');if(bytes.toString('base64')!==f.data||bytes.length!==f.size||hash(bytes)!==f.after)reject(400,'Contenido entrante no coincide con su hash.');total+=bytes.length;if(total>MAX_APPLY_BYTES)reject(413,'Entrega supera 32 MiB de cambios.');rows.push({path:f.path,before:f.before,after:f.after,size:f.size,bytes});
 }
 for(const k of seen){const segments=k.split('/');for(let i=1;i<segments.length;i++)if(seen.has(segments.slice(0,i).join('/')))reject(409,'Colisión entre archivo y directorio.');}
 return rows;
}
/** Explicit write mode. Only create/replace; no deletes, no command execution. */
export const activeApplyRoots=new Set();
export async function applyDelivery({root,backup,body,parts,read,resolveEntry,reject,allowRemoval=false}){
 let rows=validateApply(body,parts,reject,allowRemoval);await backupRoot(backup);const lock=path.join(backup.root,`${root.repositoryRootId??root.id}.lock`);try{await mkdir(lock,{mode:0o700});}catch(e){if(e.code==='EEXIST')reject(409,'Existe otra aplicación o recuperación pendiente para esta raíz. Revisa el respaldo antes de continuar.');throw e;}
 const id=randomUUID(),dir=path.join(backup.root,`apply-${id}`);let prepared=false,complete=false,data;activeApplyRoots.add(lock);
 // Check spelling, ancestor kinds and root identity at every step. No following links intentionally.
 async function locate(rel,create=false){const segments=parts(rel);let parent='';for(let i=0;i<segments.length;i++){const name=segments[i],p=parent?parent+'/'+name:name;const checked=await resolveEntry(root,parent,true);if(!checked.stat.isDirectory())reject(409,'Un directorio de destino es un archivo.');const names=await readdir(checked.current);const matches=names.filter(n=>n.toLowerCase()===name.toLowerCase());if(matches.length>1||matches.length===1&&matches[0]!==name)reject(409,`Colisión de mayúsculas: ${p}`);if(!matches.length){if(i===segments.length-1)return {current:path.join(checked.current,name),stat:null};if(!create)return {current:null,stat:null};await mkdir(path.join(checked.current,name));}
  const e=await resolveEntry(root,p);if(i===segments.length-1){if(!e.stat.isFile()||e.stat.nlink!==1)reject(409,`Destino no es un archivo regular: ${p}`);return e;}if(!e.stat.isDirectory())reject(409,`Conflicto de directorio: ${p}`);parent=p;}}
 async function check(row){const e=await locate(row.path);if(!e.stat){if(row.before!==null)reject(409,`Archivo local ausente: ${row.path}`);return {old:null,mode:undefined};}if(row.before===null)reject(409,`Ya existe el archivo: ${row.path}`);const {buffer}=await read(root,row.path);if(hash(buffer)!==row.before)reject(409,`Cambio local detectado: ${row.path}`);return {old:buffer,mode:e.stat.mode&0o777};}
 try{
  await durableFile(path.join(lock,'owner.json'),JSON.stringify({schema:1,id,rootId:root.id,pid:process.pid}));
  // All originals and incoming hashes must match before touching the workspace.
  const originals=[];const writes=[];let total=0;for(const row of rows){const original=await check(row);if(row.after!==null&&row.before===row.after)continue;total+=original.old?.length??0;if(total>200*1024*1024)reject(413,'Respaldo supera 200 MiB.');writes.push(row);originals.push(original);}rows=writes;if(!rows.length)reject(400,'No hay escrituras necesarias: contenido idéntico.');
  await backupRoot(backup);await mkdir(dir,{mode:0o700});data={schema:1,id,rootId:root.id,rootName:root.name,deliveryId:body.deliveryId,createdAt:new Date().toISOString(),state:'prepared',files:rows.map((r,i)=>({path:r.path,before:r.before,after:r.after,size:r.size,backup:originals[i].old!==null?`original-${i}.bin`:null,mode:originals[i].mode??null})),completed:[]};
  for(let i=0;i<rows.length;i++)if(originals[i].old!==null){const f=path.join(dir,data.files[i].backup);await durableFile(f,originals[i].old);if(hash(await readFile(f))!==rows[i].before)throw Error('Respaldo no verificable.');}
  await journal(dir,data);prepared=true;
  // Recheck entire plan once more, before any write.
  for(const r of rows)await check(r);
  data.state='applying';await journal(dir,data);
  for(let i=0;i<rows.length;i++){
   const r=rows[i];await check(r);const dest=await locate(r.path,true);const tmp=path.join(path.dirname(dest.current),`.pairtial-apply-${randomUUID()}.tmp`);
   try{if(r.after===null){await check(r);const target=await locate(r.path);if(target.current!==dest.current||!target.stat)throw Error('Destino cambió.');await unlink(target.current);if((await locate(r.path)).stat)throw Error('Eliminación no verificable.');}else{await durableFile(tmp,r.bytes,originals[i].mode??0o666);await check(r);const target=await locate(r.path);if(target.current!==dest.current)throw Error('Ruta de destino cambió.');if(r.before===null){await link(tmp,target.current);await unlink(tmp);}else await rename(tmp,target.current);const actual=await read(root,r.path);if(hash(actual.buffer)!==r.after)throw Error('Hash posterior incorrecto.');}data.completed.push(r.path);await journal(dir,data);}finally{await rm(tmp,{force:true}).catch(()=>{});}
  }
  for(const r of rows)if((r.after===null?((await locate(r.path)).stat? 'present':null):hash((await read(root,r.path)).buffer))!==r.after)throw Error('El resultado cambió durante la aplicación.');
  data.state='complete';data.completedAt=new Date().toISOString();await journal(dir,data);complete=true;return {id,deliveryId:body.deliveryId,rootId:root.id,backupName:path.basename(dir),files:rows.map(r=>({path:r.path,sha256:r.after})),completedAt:data.completedAt};
 }catch(e){if(prepared){data.state='interrupted';data.error=String(e.message).slice(0,500);await journal(dir,data).catch(()=>{});reject(409,`Aplicación no completada; no repitas la operación. Revisa el respaldo ${path.basename(dir)} y su journal.json. ${e.message}`);}throw e;}
 finally{try{if(!prepared||complete)await rm(lock,{recursive:true,force:true});}finally{activeApplyRoots.delete(lock);}}
}
