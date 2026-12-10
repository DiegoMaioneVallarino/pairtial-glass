import {inspectZipPaths,readZipEntry} from './archive';
import {mapDeliveryPath,validateWrapper} from './path-mapping';
import {excludedPath} from './workspace-policy';
import {validateCommitMessage} from './chain-commit-messages';

export const COMMIT_PATH='lucid-build/last-update/commit.json';
export type PrecursorCommit={version:string;buildType:'full'|'partial';message:string;projectId?:string;previousVersion?:string;roadmapBuildId?:string};
export type MetadataInspection={kind:'traditional'|'precursor'|'invalid';soul:boolean;commit?:PrecursorCommit;warning?:string};
const MAX=32*1024;
function object(v:unknown):Record<string,unknown>{if(!v||typeof v!=='object'||Array.isArray(v))throw Error('Se esperaba un objeto JSON.');return v as Record<string,unknown>;}
function version(v:unknown):string {if(typeof v!=='string'||v.length>100||!/^v?\d+(?:\.\d+){1,4}$/i.test(v)||v.replace(/^v/i,'').split('.').some(s=>!Number.isSafeInteger(Number(s))))throw Error('Versión Precursor inválida.');return 'v'+v.replace(/^v/i,'');}
function optionalId(v:unknown):string|undefined{if(v===undefined)return undefined;if(typeof v!=='string'||!v.trim()||v.length>150||/[\x00-\x1f\x7f]/.test(v))throw Error('Identificador Precursor inválido.');return v;}
export function parsePrecursorCommit(text:string):PrecursorCommit{
 if(new TextEncoder().encode(text).length>MAX)throw Error('commit.json supera 32 KiB.');
 const m=object(JSON.parse(text.replace(/^\uFEFF/,'')));if(m.schemaVersion!==1)throw Error('Versión de esquema Precursor no compatible.');
 if(m.buildType!=='full'&&m.buildType!=='partial')throw Error('buildType debe ser full o partial.');
 const v=version(m.version);return {version:v,buildType:m.buildType,message:validateCommitMessage(object(m.commit).message,v),projectId:optionalId(m.projectId),previousVersion:m.previousVersion===undefined?undefined:version(m.previousVersion),roadmapBuildId:optionalId(m.roadmapBuildId)};
}
/** Inspect only the selected root, not metadata of nested modules. Never execute ZIP contents. */
export async function inspectPrecursor(file:File,rules:readonly string[],strip:number):Promise<MetadataInspection>{
 let soul=false;
 try{
  const paths=(await inspectZipPaths(file)).filter(p=>!excludedPath(p,rules));const mapping={prefix:'',strip};validateWrapper(paths,mapping);
  const mapped=paths.map(p=>mapDeliveryPath(p,mapping)).filter(p=>!excludedPath(p,rules));
  soul=mapped.some(p=>p.startsWith('lucid-build/soul/'));
  if(!mapped.includes(COMMIT_PATH))return {kind:soul||mapped.some(p=>p.startsWith('lucid-build/last-update/'))?'precursor':'traditional',soul};
  const bytes=await readZipEntry(file,COMMIT_PATH,rules,p=>mapDeliveryPath(p,mapping),MAX);
  return {kind:'precursor',soul,commit:parsePrecursorCommit(new TextDecoder('utf-8',{fatal:true}).decode(bytes))};
 }catch(e){return {kind:'invalid',soul,warning:e instanceof Error?e.message:String(e)};}
}
