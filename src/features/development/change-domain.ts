import {record,type FileRecord} from './archive';
import {validatePortablePath} from './portable-path';
import type {ChangeReport} from './change-manifest';
export const DOMAIN_PATH='lucid-build/last-update/change-domain.json';
export type DevelopmentMode='free'|'assisted'|'controlled';
const permissionKeys=['createFiles','modifyFiles','deleteFiles','renameFiles','modifyArchitecture','modifyBranding','modifyDependencies','modifyNavigation'] as const;
export type ChangeDomain={schemaVersion:1;projectId:string;buildId:string;targetVersion:string;objective:string;primaryDomain:string;secondaryDomains:string[];targetFeatures:string[];allowedPaths:string[];protectedPaths:string[];permissions:Record<typeof permissionKeys[number],boolean>};
export type DomainInspection={kind:'absent'|'invalid'|'present';domain?:ChangeDomain;warning?:string};
export type DomainReport=ChangeReport & {domain:DomainInspection;baseDigest:string;fingerprint:string;soulIssues?:DomainIssue[]};
export type DomainApproval={rootId:string;baseDigest:string;domain:ChangeDomain;approvedAt:string};
export type DomainIssue={code:string;path?:string;message:string};
export type DomainException={scope:'file'|'build'|'chain';rootId:string;chainId:string;fingerprint?:string;path?:string;snapshotIds?:string[];approvedAt:string};
export type DomainDecision={mode:DevelopmentMode;fingerprint:string;issues:DomainIssue[];remaining:DomainIssue[];status:'free'|'compatible'|'warning'|'blocked'|'exception';exceptions:DomainException[]};
const obj=(v:unknown)=>{if(!v||typeof v!=='object'||Array.isArray(v))throw Error('Objeto de dominio esperado.');return v as Record<string,unknown>;};
const str=(v:unknown,max=1024)=>{if(typeof v!=='string'||!v.trim()||v.length>max||/[\x00-\x1f\x7f]/.test(v))throw Error('Texto de dominio inválido.');return v;};
const list=(v:unknown)=>{if(!Array.isArray(v)||v.length>1000)throw Error('Lista de dominio inválida.');return v.map(x=>str(x));};
// Deliberately small grammar: literal path or recursive directory suffix /**. No regex or partial globs.
function pattern(p:string){const base=p.endsWith('/**')?p.slice(0,-3):p;validatePortablePath(base);return p;}
export function parseChangeDomain(text:string):ChangeDomain{if(new TextEncoder().encode(text).length>256*1024)throw Error('Dominio superior a 256 KiB.');const d=obj(JSON.parse(text.replace(/^\uFEFF/,'')));if(d.schemaVersion!==1)throw Error('Esquema de dominio no compatible.');const targetVersion=str(d.targetVersion,100);if(!/^v?\d+(?:\.\d+){1,4}$/i.test(targetVersion))throw Error('Versión de dominio inválida.');const permissions=obj(d.permissions);const flags={} as ChangeDomain['permissions'];for(const key of permissionKeys){if(typeof permissions[key]!=='boolean')throw Error('Permiso ausente o inválido: '+key);flags[key]=permissions[key] as boolean;}return {schemaVersion:1,projectId:str(d.projectId,150),buildId:str(d.buildId,150),targetVersion,objective:str(d.objective,4096),primaryDomain:str(d.primaryDomain,150),secondaryDomains:list(d.secondaryDomains),targetFeatures:list(d.targetFeatures),allowedPaths:list(d.allowedPaths).map(pattern),protectedPaths:list(d.protectedPaths).map(pattern),permissions:flags};}
export function pathMatches(p:string,rule:string){const a=p.toLowerCase(),b=rule.toLowerCase();return b.endsWith('/**')?a.startsWith(b.slice(0,-2)):a===b;}
export async function inspectDomain(files:readonly FileRecord[],read:(p:string)=>Promise<Blob>):Promise<DomainInspection>{const f=files.find(f=>f.path===DOMAIN_PATH);if(!f)return {kind:'absent'};if(f.size>256*1024)return {kind:'invalid',warning:'Dominio demasiado grande.'};const b=await read(f.path);try{return {kind:'present',domain:parseChangeDomain(new TextDecoder('utf-8',{fatal:true}).decode(await b.arrayBuffer()))};}catch(e){return {kind:'invalid',warning:String(e)};}}
const digest=async(v:unknown)=>(await record('digest',new TextEncoder().encode(JSON.stringify(v)).buffer)).sha256;
export const inventoryDigest=(files:readonly FileRecord[])=>digest([...files].sort((a,b)=>a.path<b.path?-1:a.path>b.path?1:0).map(f=>[f.path,f.sha256,f.size]));
export async function attachDomain(report:ChangeReport,before:FileRecord[],incoming:FileRecord[],read:(p:string)=>Promise<Blob>):Promise<DomainReport>{const domain=await inspectDomain(incoming,read),baseDigest=await inventoryDigest(before);return {...report,domain,baseDigest,fingerprint:await digest([report.snapshotId,report.version,baseDigest,await inventoryDigest(incoming)])};}
const version=(v:string)=>v.replace(/^v/i,'');
export function evaluateDomain(mode:DevelopmentMode,report:DomainReport,rootId:string,chainId:string,snapshotIds:string[],approvals:readonly DomainApproval[]=[],exceptions:readonly DomainException[]=[]):DomainDecision{
 const issues:DomainIssue[]=[];const add=(code:string,message:string,path?:string)=>issues.push({code,message,...(path?{path}:{})});const d=report.domain.domain,m=report.manifest.manifest;
 if(mode==='free')return {mode,fingerprint:report.fingerprint,issues,remaining:[],status:'free',exceptions:[]};
 if(!d)add('domain-missing',report.domain.warning??'No hay dominio de intervención.');
 if(!m)add('manifest-missing','No hay manifiesto válido.');
 if(d){if(version(d.targetVersion)!==version(report.version))add('version','Versión del dominio distinta.');if(!approvals.some(a=>a.rootId===rootId&&a.baseDigest===report.baseDigest&&JSON.stringify(a.domain)===JSON.stringify(d)))add('approval','Dominio no autorizado para esta referencia.');if(m&&(m.projectId!==d.projectId||m.buildId!==d.buildId))add('identity','Identidad de dominio y manifiesto distinta.');}
 if(m&&version(m.version)!==version(report.version))add('manifest-version','Versión del manifiesto distinta.');
 for(const f of report.files){const changed=f.kind==='added'||f.kind==='modified';if(f.status==='undeclared'||f.status==='mismatch'||f.status==='unobserved')add(f.status,'Declaración y diferencia observada no coinciden.',f.path);if(!d||!changed)continue;
  // Protected paths have priority even for recognized metadata. Metadata writes still require operation permission.
  if(d.protectedPaths.some(p=>pathMatches(f.path,p)))add('protected','Ruta protegida.',f.path);
  if(f.status!=='metadata'&&!d.allowedPaths.some(p=>pathMatches(f.path,p)))add('outside','Ruta fuera del dominio.',f.path);
  if(!d.permissions[f.kind==='added'?'createFiles':'modifyFiles'])add('operation','Operación no autorizada.',f.path);
  const p=f.path.toLowerCase();if(!d.permissions.modifyDependencies&&/(^|\/)(package\.json|package-lock\.json|pnpm-lock\.yaml|yarn\.lock|cargo\.toml|cargo\.lock|requirements\.txt)$/.test(p))add('dependencies','Archivo de dependencias protegido.',f.path);
  if(!d.permissions.modifyArchitecture&&p==='lucid-build/soul/architecture-alignments.md')add('architecture','Alineamiento arquitectónico protegido.',f.path);
  if(!d.permissions.modifyBranding&&p==='lucid-build/soul/style-alignments.md')add('branding','Alineamiento visual protegido.',f.path);
 }
 if(d&&m){for(const e of m.entries){if(e.operation==='deleted'||e.operation==='renamed')add('unsupported','Eliminación o renombrado no ejecutable por el motor actual.',e.path);for(const f of e.features)if(!d.targetFeatures.includes(f))add('feature','Feature no contemplada: '+f,e.path);}for(const f of Object.values(m.features).flat())if(!d.targetFeatures.includes(f))add('feature','Feature no contemplada: '+f);}
 issues.push(...(report.soulIssues??[]));
 const relevant=exceptions.filter(e=>e.rootId===rootId&&e.chainId===chainId&&(e.scope==='chain'?JSON.stringify(e.snapshotIds)===JSON.stringify(snapshotIds):e.fingerprint===report.fingerprint));const remaining=issues.filter(i=>!relevant.some(e=>e.scope==='chain'||e.scope==='build'||e.scope==='file'&&i.path===e.path));const status=remaining.length?(mode==='controlled'?'blocked':'warning'):issues.length?'exception':'compatible';return {mode,fingerprint:report.fingerprint,issues,remaining,status,exceptions:relevant};
}
