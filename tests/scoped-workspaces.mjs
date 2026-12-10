import assert from 'node:assert/strict';
import {mkdtemp,mkdir,writeFile,readFile,symlink,rename,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {randomBytes,createHash} from 'node:crypto';
import {authorizeRoots,createAgent,parts} from '../agent/local-agent.mjs';
import {authorizeWorkspaceScopes} from '../agent/scoped-workspaces.mjs';
import {authorizeBackupDir} from '../agent/safe-apply.mjs';
const temp=await mkdtemp(path.join(tmpdir(),'glass-scopes-'));let server,n=0;
async function test(name,fn){await fn();console.log('PASS',name);n++;}
const sha=b=>createHash('sha256').update(b).digest('hex');
try{
 const repo=path.join(temp,'syntaxtral'),backupDir=path.join(temp,'backups'),outside=path.join(temp,'outside');
 const mod=path.join(repo,'modules','godels-eye'),child=path.join(mod,'modules','kernel'),sibling=path.join(repo,'modules','calculator');
 for(const p of [child,sibling,backupDir,outside])await mkdir(p,{recursive:true});execFileSync('git',['init','--quiet',repo]);
 for(const [p,v] of [[repo,'parent'],[mod,'eye'],[child,'kernel'],[sibling,'calculator'],[outside,'outside']])await writeFile(path.join(p,'index.txt'),v);
 const roots=await authorizeRoots([repo]),root=[...roots.values()][0],id=root.id;
 const spec=relativePath=>({repositoryRootId:id,relativePath});const specs=['modules/godels-eye','modules/godels-eye/modules/kernel','modules/calculator'].map(spec);
 const auth=ss=>authorizeWorkspaceScopes(roots,ss,parts);
 const catalog=await auth(specs);const scope=rel=>[...catalog.byId.values()].find(s=>s.relativePath===rel);const eye=scope(specs[0].relativePath),kernel=scope(specs[1].relativePath),calc=scope(specs[2].relativePath);
 await test('shared Git ancestry, independent scope IDs, stable registration order',async()=>{assert.equal(kernel.parentScopeId,eye.id);assert.equal(eye.parentScopeId,null);assert.equal(calc.repositoryRootId,id);assert.equal((await auth([...specs].reverse())).byId.get(kernel.id).parentScopeId,eye.id);assert(!roots.has(eye.id));});
 await test('reject traversal, protected directories, duplicate and case aliases',async()=>{for(const rel of ['../outside','modules/../godels-eye','modules\\godels-eye','modules/.git','modules/node_modules','modules/GODELS-EYE','modules/godels-eye.','modules/GODELS~1'])await assert.rejects(auth([spec(rel)]),rel);await assert.rejects(auth([specs[0],specs[0]]));await assert.rejects(auth([{...specs[0],repositoryRootId:'unknown'}]));});
 await test('reject separate overlapping roots and redirected folders',async()=>{const overlap=await authorizeRoots([repo,mod]);await assert.rejects(authorizeWorkspaceScopes(overlap,[specs[0]],parts));await symlink(outside,path.join(repo,'modules','redirect'),process.platform==='win32'?'junction':'dir');await assert.rejects(auth([spec('modules/redirect')]));await rm(path.join(repo,'modules','redirect'));});
 await test('reject independent nested .git directory and gitfile',async()=>{const g=path.join(mod,'.git');await mkdir(g);await assert.rejects(auth(specs));await rm(g,{recursive:true});await writeFile(g,'gitdir: outside');await assert.rejects(auth(specs));await rm(g);});
 await test('deep hierarchy without two-level limit',async()=>{const rel=Array.from({length:70},(_,i)=>'d'+i).join('/');await mkdir(path.join(repo,rel),{recursive:true});const c=await auth(Array.from({length:70},(_,i)=>spec(rel.split('/').slice(0,i+1).join('/'))));assert.equal(c.byId.size,70);assert([...c.byId.values()].at(-1).parentScopeId);});
 const token=randomBytes(32).toString('hex'),backup=await authorizeBackupDir(backupDir,roots);server=createAgent({roots,token,backup,scopeCatalog:catalog,gitExecutable:'git',gitWrite:true});await new Promise(r=>server.listen(0,'127.0.0.1',r));const base=`http://127.0.0.1:${server.address().port}`;
 const req=(route,opts={})=>fetch(base+route,{...opts,headers:{Authorization:'Bearer '+token,...opts.headers}});const q=(route,rootId,p)=>`/v1/${route}?${new URLSearchParams({root:rootId,...(p===undefined?{}:{path:p})})}`;
 const entries=async(rootId,p='')=>(await (await req(q('entries',rootId,p))).json()).entries.map(e=>e.name);
 const row=(p,b,before=null)=>({path:p,before,after:sha(b),size:Buffer.byteLength(b),data:Buffer.from(b).toString('base64')});
 const post=(route,rootId,files)=>req('/v1/'+route,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({root:rootId,deliveryId:'test',files})});
 await test('scopes endpoint authenticated and never mixed into root catalog',async()=>{assert.equal((await fetch(base+q('scopes',id))).status,401);const data=await (await req(q('scopes',id))).json();assert.equal(data.scopes.length,3);assert.equal(data.scopes[0].root,undefined);assert.equal(data.scopes[0].mode,'read-only');assert.equal((await (await req('/v1/roots')).json()).roots.length,1);});
 await test('parent and module inventories exclude descendants; sibling access forbidden',async()=>{assert.deepEqual(await entries(id,'modules'),[]);assert.deepEqual(await entries(eye.id,'modules'),[]);assert.equal(await (await req(q('file',eye.id,'index.txt'))).text(),'eye');assert.equal(await (await req(q('file',kernel.id,'index.txt'))).text(),'kernel');assert.equal((await req(q('file',id,'modules/godels-eye/index.txt'))).status,403);assert.equal((await req(q('file',eye.id,'modules/kernel/index.txt'))).status,403);assert.equal((await req(q('file',eye.id,'../calculator/index.txt'))).status,400);});
 await test('parent apply rejects mixed changes before writes, including ancestor replacement and case alias',async()=>{for(const bad of ['modules/godels-eye/index.txt','MODULES/GODELS-EYE/index.txt','modules','modules/GODELS~1/index.txt']){const r=await post('apply',id,[row('new.txt','new'),row(bad,'bad')]);assert.equal(r.status,403,bad);}await assert.rejects(readFile(path.join(repo,'new.txt')));assert.equal(await readFile(path.join(mod,'index.txt'),'utf8'),'eye');});
 await test('parent apply works outside exclusions and restore cannot delete child file',async()=>{assert.equal((await post('apply',id,[row('index.txt','parent2',sha('parent'))])).status,200);assert.equal(await readFile(path.join(repo,'index.txt'),'utf8'),'parent2');assert.equal((await post('restore',id,[{path:'modules/godels-eye/index.txt',before:sha('eye'),after:null,size:0,data:''}])).status,403);});
 await test('module writes and Git operations fail closed until their dedicated builds',async()=>{assert.equal((await post('apply',eye.id,[row('index.txt','bad',sha('eye'))])).status,403);const r=await req('/v1/git/execute',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({root:id,operation:'checkout'})});assert.equal(r.status,409);assert.equal((await req(q('git',eye.id))).status,403);});
 await test('replaced module invalidates parent and module scopes',async()=>{await rename(mod,mod+'-old');await mkdir(mod);await writeFile(path.join(mod,'index.txt'),'replacement');assert.equal((await req(q('file',eye.id,'index.txt'))).status,409);assert.equal((await post('apply',id,[row('index.txt','bad',sha('parent2'))])).status,409);});
 console.log(`${n} scoped workspace tests passed`);
}finally{if(server)await new Promise(r=>server.close(r));await rm(temp,{recursive:true,force:true});}
