import type {FileRecord} from './archive';
import {validatePortablePath} from './portable-path';
export const SOUL_ROOT='lucid-build/soul/';
export const soulNames=['identity.json','n-features.md','n-features.csv','specs.md','style-alignments.md','architecture-alignments.md','build-roadmap.csv','progress.json'] as const;
export type SoulName=typeof soulNames[number];
export type SoulDocuments=Partial<Record<SoulName,string>>;
export const SOUL_LIMIT=512*1024;
const enc=new TextEncoder();
const obj=(x:unknown)=>{if(!x||typeof x!=='object'||Array.isArray(x))throw Error('Objeto JSON esperado.');return x as Record<string,unknown>;};
const json=(s:string)=>{const o=obj(JSON.parse(s.replace(/^\uFEFF/,'')));if(o.schemaVersion!==1)throw Error('schemaVersion debe ser 1.');return o;};
const str=(v:unknown)=>{if(typeof v!=='string'||!v.trim()||v.length>4096||/[\x00-\x1f\x7f]/.test(v))throw Error('Texto inválido.');return v;};
const id=(v:unknown)=>{const s=str(v);if(!/^[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,149}$/.test(s))throw Error('Identificador inválido: '+s);return s;};
const ids=(v:string)=>v?v.split(';').map(id):[];
const unique=<T>(a:T[])=>{if(new Set(a).size!==a.length)throw Error('Identificador duplicado.');return a;};
const states=['planned','partial','implemented','verified','deprecated'] as const;
type FeatureState=typeof states[number];
const buildStates=['planned','partial','implemented','completed','deprecated'] as const;
type BuildState=typeof buildStates[number];
export type SoulFeature={id:string;name:string;domain:string;status:FeatureState;buildIds:string[]};
export type SoulBuild={id:string;version:string;title:string;domain:string;status:BuildState;featureIds:string[];dependsOn:string[]};
const alignmentKinds=['architecture','branding','navigation','dependencies','functional'] as const;
export type DomainMap={domains:{id:string;paths:string[];alignment?:typeof alignmentKinds[number]}[];protectedPaths:string[]};
export type SoulIssue={file:SoulName;message:string};
export type SoulModel={kind:'absent'|'partial'|'complete'|'invalid';documents:SoulDocuments;identity?:{projectId:string;name:string;purpose:string};features?:SoulFeature[];roadmap?:SoulBuild[];mapping?:DomainMap;issues:SoulIssue[];missing:SoulName[];progress:{features:{total:number;implemented:number;partial:number;declaredVerified:number;percent:number|null}|null;roadmap:{total:number;completed:number;percent:number|null}|null};};
/** RFC 4180-style CSV, including BOM, CRLF, escaped quotes and embedded newlines. Strict headers. */
export function parseSoulCsv(source:string,headers:readonly string[]){
 const s=source.replace(/^\uFEFF/,'');if(enc.encode(s).length>SOUL_LIMIT)throw Error('CSV demasiado grande.');
 const rows:string[][]=[];let row:string[]=[],cell='',state:'start'|'plain'|'quoted'|'closed'='start';
 const field=()=>{row.push(cell);cell='';state='start';};const line=()=>{field();if(row.some(c=>c!==''))rows.push(row);row=[];if(rows.length>10001)throw Error('Demasiadas filas CSV.');};
 for(let i=0;i<s.length;i++){const c=s[i];if(state==='quoted'){if(c==='"'){if(s[i+1]==='"'){cell+='"';i++;}else state='closed';}else cell+=c;continue;}if(c===','){field();continue;}if(c==='\r'||c==='\n'){if(c==='\r'&&s[i+1]==='\n')i++;line();continue;}if(state==='closed')throw Error('Contenido después de comillas CSV.');if(c==='"'){if(state!=='start')throw Error('Comillas CSV inválidas.');state='quoted';}else{state='plain';cell+=c;}}
 if(state==='quoted')throw Error('Comillas CSV sin cerrar.');if(cell||row.length||state==='closed')line();const head=rows.shift();if(!head||head.length!==headers.length||head.some((v,i)=>v!==headers[i]))throw Error('Cabecera CSV inválida: '+headers.join(','));if(rows.some(r=>r.length!==headers.length))throw Error('Número de columnas CSV incorrecto.');return rows;
}
export const featureHeaders=['id','name','domain','status','buildIds'] as const;
export const roadmapHeaders=['id','version','title','domain','status','featureIds','dependsOn'] as const;
export function parseSoulFeatures(s:string):SoulFeature[]{const a=parseSoulCsv(s,featureHeaders).map(([i,name,domain,status,buildIds])=>{if(!states.includes(status as FeatureState))throw Error('Estado de feature inválido: '+status);return {id:id(i),name:str(name),domain:id(domain),status:status as FeatureState,buildIds:unique(ids(buildIds))};});unique(a.map(f=>f.id));return a;}
export function parseSoulRoadmap(s:string):SoulBuild[]{const a=parseSoulCsv(s,roadmapHeaders).map(([i,version,title,domain,status,featureIds,dependsOn])=>{if(!buildStates.includes(status as BuildState)||!/^v?\d+(?:\.\d+){1,4}$/.test(version))throw Error('Estado o versión de build inválido.');return {id:id(i),version,title:str(title),domain:id(domain),status:status as BuildState,featureIds:unique(ids(featureIds)),dependsOn:unique(ids(dependsOn))};});unique(a.map(b=>b.id));unique(a.map(b=>b.version.replace(/^v/,'')));const remaining=new Map(a.map(b=>[b.id,b.dependsOn.length]));const edges=new Map<string,string[]>();for(const b of a)for(const d of b.dependsOn){if(!remaining.has(d))throw Error('Dependencia desconocida: '+d);edges.set(d,[...(edges.get(d)??[]),b.id]);}const queue=a.filter(b=>!b.dependsOn.length).map(b=>b.id);for(let i=0;i<queue.length;i++)for(const next of edges.get(queue[i])??[]){const n=remaining.get(next)!-1;remaining.set(next,n);if(!n)queue.push(next);}if(queue.length!==a.length)throw Error('Ciclo en roadmap.');return a;}
function rule(v:unknown){const s=str(v);validatePortablePath(s.endsWith('/**')?s.slice(0,-3):s);return s;}
function rules(v:unknown){if(!Array.isArray(v)||v.length>1000)throw Error('Lista de rutas inválida.');return unique(v.map(rule));}
/** Machine-readable fenced JSON only. Prose is preserved, never treated as executable permission. */
export function parseDomainMap(s:string):DomainMap|undefined{const matches=[...s.matchAll(/^```lucid-domain-map[ \t]*\r?\n([\s\S]*?)^```[ \t]*\r?$/gm)];if(!matches.length){if(/^```lucid-domain-map\b/m.test(s))throw Error('Bloque de dominios sin cerrar.');return undefined;}if(matches.length!==1)throw Error('Mapa de dominios duplicado.');const x=json(matches[0][1]);if(!Array.isArray(x.domains)||x.domains.length>1000)throw Error('Lista de dominios inválida.');const domains=x.domains.map(raw=>{const d=obj(raw);if(d.alignment!==undefined&&!alignmentKinds.includes(d.alignment as typeof alignmentKinds[number]))throw Error('Tipo de alineamiento inválido.');return {id:id(d.id),paths:rules(d.paths),...(d.alignment!==undefined?{alignment:d.alignment as typeof alignmentKinds[number]}:{})};});unique(domains.map(d=>d.id));return {domains,protectedPaths:rules(x.protectedPaths??[])};}
export function parseSoul(documents:SoulDocuments,readIssues:SoulIssue[]=[]):SoulModel{
 const issues=[...readIssues],missing=soulNames.filter(n=>documents[n]===undefined),m:SoulModel={kind:'absent',documents,issues,missing,progress:{features:null,roadmap:null}};
 function run<T>(name:SoulName,fn:(s:string)=>T):T|undefined{const s=documents[name];if(s===undefined)return;try{if(enc.encode(s).length>SOUL_LIMIT)throw Error('Archivo Soul demasiado grande.');return fn(s);}catch(e){issues.push({file:name,message:String(e)});}}
 m.identity=run('identity.json',s=>{const x=json(s);return {projectId:id(x.projectId),name:str(x.name),purpose:str(x.purpose)};});
 m.features=run('n-features.csv',parseSoulFeatures);m.roadmap=run('build-roadmap.csv',parseSoulRoadmap);m.mapping=run('architecture-alignments.md',s=>{if(!s.trim())throw Error('Documento vacío.');return parseDomainMap(s);});
 for(const n of ['n-features.md','specs.md','style-alignments.md'] as const)run(n,s=>{if(!s.trim())throw Error('Documento vacío.');return s;});
 run('progress.json',s=>{json(s);return true;}); // stored values are never authoritative
 const feat=new Set(m.features?.map(f=>f.id)),build=new Set(m.roadmap?.map(b=>b.id)),domains=new Set(m.mapping?.domains.map(d=>d.id));
 if(m.features&&m.roadmap){for(const f of m.features)for(const b of f.buildIds)if(!build.has(b))issues.push({file:'n-features.csv',message:`${f.id}: build desconocida ${b}`});for(const b of m.roadmap)for(const f of b.featureIds)if(!feat.has(f))issues.push({file:'build-roadmap.csv',message:`${b.id}: feature desconocida ${f}`});}
 if(m.mapping){for(const f of m.features??[])if(!domains.has(f.domain))issues.push({file:'n-features.csv',message:`${f.id}: dominio desconocido ${f.domain}`});for(const b of m.roadmap??[])if(!domains.has(b.domain))issues.push({file:'build-roadmap.csv',message:`${b.id}: dominio desconocido ${b.domain}`});}
 if(m.features&&!issues.some(i=>i.file==='n-features.csv')){const active=m.features.filter(f=>f.status!=='deprecated'),implemented=active.filter(f=>f.status==='implemented'||f.status==='verified').length;m.progress.features={total:active.length,implemented,partial:active.filter(f=>f.status==='partial').length,declaredVerified:active.filter(f=>f.status==='verified').length,percent:active.length?100*implemented/active.length:null};}
 if(m.roadmap&&!issues.some(i=>i.file==='build-roadmap.csv')){const active=m.roadmap.filter(b=>b.status!=='deprecated'),completed=active.filter(b=>b.status==='completed').length;m.progress.roadmap={total:active.length,completed,percent:active.length?100*completed/active.length:null};}
 m.kind=issues.length?'invalid':missing.length===8?'absent':missing.length?'partial':'complete';return m;
}
/** Only known files in this scope; never search child modules. Reads must already be hash verified. */
export async function readSoul(files:readonly FileRecord[],read:(f:FileRecord)=>Promise<Blob|undefined>):Promise<SoulModel>{const docs:SoulDocuments={},issues:SoulIssue[]=[];for(const n of soulNames){const f=files.find(f=>f.path===SOUL_ROOT+n);if(!f)continue;try{if(f.size>SOUL_LIMIT)throw Error('Archivo Soul demasiado grande.');const b=await read(f);if(!b||b.size!==f.size)throw Error('Contenido de referencia no disponible.');docs[n]=new TextDecoder('utf-8',{fatal:true}).decode(await b.arrayBuffer());}catch(e){issues.push({file:n,message:String(e)});}}return parseSoul(docs,issues);}
export function soulTemplate(projectId:string,name:string):Record<SoulName,string>{id(projectId);str(name);return {'identity.json':JSON.stringify({schemaVersion:1,projectId,name,purpose:'Por definir'},null,2)+'\n','n-features.md':'# N-Features\n\nDescribe las capacidades mediante sus IDs estables.\n','n-features.csv':featureHeaders.join(',')+'\n','specs.md':'# Specifications\n\nPor definir.\n','style-alignments.md':'# Style Alignments\n\nPor definir.\n','architecture-alignments.md':'# Architecture Alignments\n\nPor definir.\n','build-roadmap.csv':roadmapHeaders.join(',')+'\n','progress.json':'{\n  "schemaVersion": 1\n}\n'};}
export function soulProgressProjection(m:SoulModel){return {schemaVersion:1,source:'declared-inventory',features:m.progress.features,roadmap:m.progress.roadmap};}
export function soulPathMatches(path:string,pattern:string){const p=path.toLowerCase(),r=pattern.toLowerCase();return r.endsWith('/**')?p.startsWith(r.slice(0,-2)):p===r;}
export function featurePaths(m:SoulModel,featureId:string){const f=m.features?.find(x=>x.id===featureId);return m.mapping?.domains.find(d=>d.id===f?.domain)?.paths??[];}
