// Native, session-local authorization. Catalog metadata from the renderer is not a grant.
import path from 'node:path';
import {lstat,realpath,readdir} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const key=s=>s.normalize('NFC').toLowerCase();
const identity=s=>`${s.dev}:${s.ino}`;
const within=(a,b)=>{const r=path.relative(key(a),key(b));return !r||(!path.isAbsolute(r)&&r!=='..'&&!r.startsWith('..'+path.sep));};
const under=(a,b)=>key(a)===key(b)||key(b).startsWith(key(a)+'/');
const sameNative=(a,b)=>process.platform==='win32'?a.toLowerCase()===b.toLowerCase():a===b;
async function directory(p){const s=await lstat(p);if(!s.isDirectory()||s.isSymbolicLink()||!sameNative(await realpath(p),p))throw Error('Directorio de ámbito redirigido o inválido.');return identity(s);}
async function noGit(p){for(const n of await readdir(p)){if(key(n)==='.git')throw Error('El módulo no puede contener metadatos Git propios en su ruta de autorización.');}}
function assertRootLayout(roots){const values=[...roots.values()];for(let i=0;i<values.length;i++)for(let j=i+1;j<values.length;j++)if(within(values[i].root,values[j].root)||within(values[j].root,values[i].root))throw Error('Raíces Git solapadas: registra módulos como ámbitos, no como repositorios.');}
function relative(value,parts){if(typeof value!=='string'||!value||value!==value.normalize('NFC')||value.length>32760)throw Error('Ruta de ámbito inválida.');const segments=value.split('/');for(const s of segments){parts(s);if(s.includes('~')||/^\s/.test(s)||/[\x7f]/.test(s))throw Error('Alias o segmento no admitido.');}return segments;}
async function walk(repository,segments){const pins=[];let p=repository.root;for(const segment of segments){const matches=(await readdir(p)).filter(n=>key(n)===key(segment));if(matches.length!==1||matches[0]!==segment)throw Error('Ruta de ámbito inexistente o ambigua.');p=path.join(p,segment);pins.push({path:p,identity:await directory(p)});await noGit(p);}return pins;}
// Every spec references an already authorized repository. Parent is the nearest registered ancestor.
export async function authorizeWorkspaceScopes(roots,specs,parts){
 if(!Array.isArray(specs))throw Error('Catálogo de ámbitos inválido.');if(specs.length)assertRootLayout(roots);
 const byId=new Map(),byRepository=new Map();
 for(const spec of specs){if(!spec||typeof spec.repositoryRootId!=='string')throw Error('Repositorio de ámbito inválido.');const repository=roots.get(spec.repositoryRootId);if(!repository)throw Error('Repositorio padre no autorizado.');
  const segments=relative(spec.relativePath,parts);const rel=segments.join('/');const group=byRepository.get(repository.id)??[];if(group.some(s=>key(s.relativePath)===key(rel)))throw Error('Ámbito duplicado.');
  if(await directory(repository.root)!==repository.identity)throw Error('Repositorio padre cambió.');const gitIdentity=await directory(path.join(repository.root,'.git'));const pins=await walk(repository,segments);const last=pins.at(-1);const id=createHash('sha256').update(`scope\0${repository.id}\0${rel}\0${last.identity}`).digest('hex');
  const scope={id,name:segments.at(-1),root:last.path,identity:last.identity,repositoryRootId:repository.id,relativePath:rel,parentScopeId:null,pins,gitIdentity,repositoryIdentity:repository.identity};group.push(scope);byRepository.set(repository.id,group);byId.set(id,scope);
 }
 for(const group of byRepository.values())for(const scope of group){const parent=group.filter(s=>s!==scope&&under(s.relativePath,scope.relativePath)).sort((a,b)=>b.relativePath.length-a.relativePath.length)[0];scope.parentScopeId=parent?.id??null;}
 return {byId,byRepository};
}
export function scopePublic(scope,writable=false){const {id,name,repositoryRootId,relativePath,parentScopeId}=scope;return {id,name,repositoryRootId,relativePath,parentScopeId,gitMode:'shared',mode:writable?'safe-apply':'read-only'};}
export function createScopePolicy(roots,catalog,reject){
 const byId=catalog?.byId??new Map(),byRepository=catalog?.byRepository??new Map();
 const groupFor=root=>byRepository.get(root.repositoryRootId??root.id)??[];
 const exclusions=root=>groupFor(root).filter(s=>root.repositoryRootId?s.id!==root.id&&under(root.relativePath,s.relativePath):true).map(s=>root.repositoryRootId?s.relativePath.slice(root.relativePath.length+1):s.relativePath);
 const hidden=(root,rel)=>!!rel&&exclusions(root).some(p=>under(p,rel));
 const guard=(root,rel,write=false)=>{if(groupFor(root).length&&rel.split('/').some(s=>s.includes('~')))reject(403,'Alias de ruta no admitido en ámbitos.');if(hidden(root,rel)||write&&exclusions(root).some(p=>under(rel,p)))reject(403,'Ruta reservada para un subproyecto autorizado.');};
 async function verify(root){const group=groupFor(root);if(!group.length)return;try{assertRootLayout(roots);const repo=roots.get(root.repositoryRootId??root.id);if(!repo||await directory(repo.root)!==repo.identity)throw Error('Repositorio padre cambió.');for(const s of group){if(repo.identity!==s.repositoryIdentity||await directory(path.join(repo.root,'.git'))!==s.gitIdentity)throw Error('Repositorio Git cambió.');for(const pin of s.pins){if(await directory(pin.path)!==pin.identity)throw Error('Ámbito cambió.');await noGit(pin.path);}}}catch{reject(409,'La topología autorizada de módulos cambió; reinicia y vuelve a autorizar.');}}
 return {byId,byRepository,hidden,guard,verify,has:root=>groupFor(root).length>0};
}
