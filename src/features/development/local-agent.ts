import {desktopBridge,nativeResponse} from '../desktop/bridge';
import type {DirectoryHandle} from './workspace-binding';
import {safePath} from './archive';
export interface AgentRoot {id:string;name:string;managed?:boolean}
interface Connection {port:number;token:string;native?:boolean;roots:AgentRoot[];mode:'read-only'|'safe-apply';commands?:boolean;scopedRuntime?:boolean;git?:boolean;gitWrite?:boolean;managed?:boolean;scaffold?:boolean}
let connection:Connection|undefined;
const prefix='agent:';
export const isAgentHandle=(id?:string)=>!!id?.startsWith(prefix);
export const agentHandleId=(id:string)=>prefix+id;
export function agentConnection(){return connection?{port:connection.port,native:!!connection.native,mode:connection.mode,commands:!!connection.commands,scopedRuntime:!!connection.scopedRuntime,git:!!connection.git,gitWrite:!!connection.gitWrite,managed:!!connection.managed,scaffold:!!connection.scaffold,roots:connection.roots.map(r=>({...r}))}:undefined;}
export function disconnectAgent(){connection=undefined;}
async function agentFetch(c:Pick<Connection,'port'|'token'|'native'>,route:string,init:RequestInit={}){
 if(c.native)return nativeResponse(route,init);
 const headers=new Headers(init.headers);headers.set('Authorization',`Bearer ${c.token}`);return fetch(`http://127.0.0.1:${c.port}${route}`,{...init,headers,cache:'no-store',credentials:'omit',redirect:'error'});
}
async function request(c:Pick<Connection,'port'|'token'|'native'>,route:string,query?:Record<string,string>){const full=route+(query?'?'+new URLSearchParams(query).toString():'');const res=await agentFetch(c,full,{signal:AbortSignal.timeout(30000)});if(!res.ok){let message=`Agente: HTTP ${res.status}`;try{const body=await res.json();if(typeof body.error==='string')message=body.error;}catch{/* no body */}throw new Error(message);}return res;}
async function establish(port:number,token:string,native=false){const next:Connection={port,token,native,roots:[],mode:'read-only',commands:false,git:false,gitWrite:false,managed:false,scaffold:false};const data=await (await request(next,'/v1/roots')).json();if(data.protocol!==1||!['read-only','safe-apply'].includes(data.mode)||!Array.isArray(data.roots)||data.roots.some((r:AgentRoot)=>typeof r.name!=='string'||!/^[a-f0-9]{64}$/.test(r.id)))throw new Error('Protocolo del agente incompatible.');next.roots=data.roots;next.mode=data.mode;next.commands=data.commands===true;next.scopedRuntime=data.scopedRuntime===true;next.git=data.git===true;next.gitWrite=data.gitWrite===true;next.managed=data.managed===true;next.scaffold=data.scaffold===true;if(native&&connection?.native){Object.assign(connection,next);}else connection=next;return agentConnection()!;}
export async function connectAgent(port:number,token:string){if(desktopBridge())throw Error('Usa el motor integrado de Glass.');if(!Number.isInteger(port)||port<1024||port>65535||!/^[a-f0-9]{64}$/.test(token))throw new Error('Puerto o token inválido.');return establish(port,token);}
export async function connectDesktopAgent(){const bridge=desktopBridge();if(!bridge)throw Error('Motor integrado no disponible.');const status=await bridge.status();if(!status.ready)throw Error(status.warnings.join(' ')||'Motor no disponible.');return establish(status.port,'',true);}
function current(c:Connection){if(c!==connection)throw new Error('La conexión cambió. Reconecta el agente.');return c;}
class RemoteDirectory implements DirectoryHandle {
 readonly kind = 'directory' as const;
 private c: Connection;
 private root: AgentRoot;
 private relative: string;
 readonly name: string;
 constructor(c: Connection, root: AgentRoot, relative: string, name: string) {
  this.c = c;
  this.root = root;
  this.relative = relative;
  this.name = name;
 }
 get id(){return agentHandleId(this.root.id);}
 async queryPermission(_options:{mode:'read'}):Promise<PermissionState>{return this.c===connection?'granted':'denied';}
 async requestPermission(options:{mode:'read'}){return this.queryPermission(options);}
 async isSameEntry(other:DirectoryHandle){return other instanceof RemoteDirectory&&this.id===other.id&&this.relative===other.relative;}
 async *values(){const q={root:this.root.id,path:this.relative};const data=await (await request(current(this.c),'/v1/entries',q)).json();if(!Array.isArray(data.entries)||data.entries.length>10000)throw new Error('Respuesta de directorio inválida.');for(const e of data.entries){if(typeof e.name!=='string'||e.name.includes('/')||safePath(e.name)!==e.name||!['file','directory'].includes(e.kind))throw new Error('Entrada del agente inválida.');const p=this.relative?this.relative+'/'+e.name:e.name;if(e.kind==='directory')yield new RemoteDirectory(this.c,this.root,p,e.name);else{const name:string=e.name;yield {kind:'file' as const,name,getFile:async()=>{const r=await request(current(this.c),'/v1/file',{root:this.root.id,path:p});const declared=Number(r.headers.get('Content-Length'));if(!Number.isSafeInteger(declared)||declared<0||declared>50*1024*1024)throw new Error('Tamaño de archivo inválido.');const bytes=await r.arrayBuffer();if(bytes.byteLength!==declared)throw new Error('Lectura incompleta.');return new File([bytes],name,{lastModified:Number(r.headers.get('X-File-Mtime'))||0});}};}}}
}
export function openAgentRoot(id:string):DirectoryHandle|undefined{const c=connection;if(!c)return;const root=c.roots.find(r=>agentHandleId(r.id)===id);return root?new RemoteDirectory(c,root,'',root.name):undefined;}
export function remoteRootId(root:DirectoryHandle){return root instanceof RemoteDirectory?root.id:undefined;}

export interface AgentApplyFile {path:string;before:string|null;after:string;size:number;data:string}
export interface AgentApplyReceipt {id:string;deliveryId:string;rootId:string;backupName:string;files:{path:string;sha256:string}[];completedAt:string}
export async function applyAgent(handleId:string,deliveryId:string,files:AgentApplyFile[]):Promise<AgentApplyReceipt>{
 const c=connection,root=c?.roots.find(r=>agentHandleId(r.id)===handleId);if(!c||c.mode!=='safe-apply'||!root)throw new Error('Conecta el agente con escritura autorizada para esta raíz.');
 const res=await agentFetch(c,`/v1/apply`,{method:'POST',headers:{Authorization:`Bearer ${c.token}`,'Content-Type':'application/json'},body:JSON.stringify({root:root.id,deliveryId,files}),cache:'no-store',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(180000)});
 const data=await res.json();if(!res.ok)throw new Error(typeof data.error==='string'?data.error:`Agente: HTTP ${res.status}`);
 const expected=new Map(files.map(f=>[f.path,f.after]));if(data.deliveryId!==deliveryId||data.rootId!==root.id||typeof data.id!=='string'||data.backupName!==`apply-${data.id}`||typeof data.completedAt!=='string'||!Array.isArray(data.files)||data.files.length!==files.length||new Set(data.files.map((f:{path:string})=>f.path)).size!==files.length||data.files.some((f:{path:string;sha256:string})=>expected.get(f.path)!==f.sha256))throw new Error('Respuesta de aplicación incompatible. Comprueba el disco antes de reintentar.');return data;
}

export async function restoreAgent(handleId:string,deliveryId:string,files:(Omit<AgentApplyFile,'after'>&{after:string|null})[]):Promise<unknown>{
 const c=connection,root=c?.roots.find(r=>agentHandleId(r.id)===handleId);if(!c||c.mode!=='safe-apply'||!root)throw new Error('Conecta el agente con escritura autorizada para esta raíz.');
 const res=await agentFetch(c,`/v1/restore`,{method:'POST',headers:{Authorization:`Bearer ${c.token}`,'Content-Type':'application/json'},body:JSON.stringify({root:root.id,deliveryId,files}),cache:'no-store',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(180000)});
 const data=await res.json();if(!res.ok)throw new Error(typeof data.error==='string'?data.error:`Agente: HTTP ${res.status}`);
 const expected=new Map(files.map(f=>[f.path,f.after]));if(data.deliveryId!==deliveryId||data.rootId!==root.id||typeof data.id!=='string'||data.backupName!==`apply-${data.id}`||typeof data.completedAt!=='string'||!Array.isArray(data.files)||data.files.length!==files.length||new Set(data.files.map((f:{path:string})=>f.path)).size!==files.length||data.files.some((f:{path:string;sha256:string|null})=>expected.get(f.path)!==f.sha256))throw new Error('Respuesta de aplicación incompatible. Comprueba el disco antes de reintentar.');return data;
}

export type RecoveryState='prepared'|'applying'|'interrupted'|'recovering'|'rolled-back'|'complete';
export type RecoveryLock='none'|'active'|'unknown'|'guarded'|'recoverable';
export interface RecoveryTransaction {id:string;deliveryId:string;state:RecoveryState;createdAt:string;completedAt?:string;files:number}
export interface RecoveryList {lock:RecoveryLock;lockedId:string|null;unreadable:number;transactions:RecoveryTransaction[];total:number}
export interface RecoveryFile {path:string;before:string|null;after:string|null;current:string|null;status:'original'|'applied'|'divergent'|'blocked';backupOk:boolean}
export interface RecoveryPreview {id:string;deliveryId:string;createdAt:string;state:RecoveryState;files:RecoveryFile[];action:'rollback'|'release'|null;fingerprint:string;lock:RecoveryLock;allOriginal:boolean;allAfter:boolean}
function recoveryConnection(handleId:string){const c=connection,root=c?.roots.find(r=>agentHandleId(r.id)===handleId);if(!c||c.mode!=='safe-apply'||!root)throw new Error('Conecta el agente con la carpeta de respaldos original.');return {c,root};}
export async function listRecovery(handleId:string):Promise<RecoveryList>{const {c,root}=recoveryConnection(handleId);return (await request(c,'/v1/recovery',{root:root.id})).json();}
export async function inspectRecovery(handleId:string,id:string):Promise<RecoveryPreview>{const {c,root}=recoveryConnection(handleId);return (await request(c,'/v1/recovery',{root:root.id,id})).json();}
export async function executeRecovery(handleId:string,preview:RecoveryPreview):Promise<{id:string;deliveryId:string;state:RecoveryState;unlocked:boolean}>{const {c,root}=recoveryConnection(handleId);if(!preview.action)throw new Error('No existe un plan recuperable.');const res=await agentFetch(c,`/v1/recovery`,{method:'POST',headers:{Authorization:`Bearer ${c.token}`,'Content-Type':'application/json'},body:JSON.stringify({root:root.id,id:preview.id,action:preview.action,fingerprint:preview.fingerprint}),cache:'no-store',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(180000)});const data=await res.json();if(!res.ok)throw new Error(typeof data.error==='string'?data.error:`Agente: HTTP ${res.status}`);if(data.id!==preview.id||data.deliveryId!==preview.deliveryId||!['complete','rolled-back'].includes(data.state)||data.unlocked!==true)throw new Error('Respuesta de recuperación incierta. Inspecciona nuevamente el diario.');return data;}

export interface AuthorizedCommand {nativeConsole?:boolean;serverPort?:number;mode?:'task'|'server';reporter?:'node-test';id:string;label:string;rootId:string;executable:string;args:string[];timeoutMs:number;revision:string}
export interface TestReport {cases:{id:number;name:string;file:string;line:number;state:'waiting'|'running'|'passed'|'failed'|'skipped'|'todo'|'cancelled';durationMs:number|null;detail?:string}[];summary:{total:number;passed:number;failed:number;skipped:number;todo:number;cancelled:number;success:boolean}|null;complete:boolean;invalid:boolean}
export type CommandState='running'|'passed'|'failed'|'cancelled'|'timeout'|'error';
export interface RuntimeProbe {phase:'waiting-port'|'waiting-http'|'http-error'|'http-ready';detail:string;checkedAt:string;elapsedMs:number;statusCode?:number}
export interface CommandJob {runtimeProbe?:RuntimeProbe;nativeConsole?:boolean;mode?:'task'|'server';serverPort?:number;readiness?:'starting'|'ready'|'unavailable'|'stopping'|'stopped';terminationWarning?:string;parallelPort?:number;id:string;rootId:string;commandId:string;revision:string;label:string;executable:string;args:string[];state:CommandState;startedAt:string;finishedAt:string|null;durationMs:number|null;exitCode:number|null;signal:string|null;stopReason:string|null;output:string;truncated:boolean;testReport?:TestReport}
function commandConnection(handleId:string){const c=connection,root=c?.roots.find(r=>agentHandleId(r.id)===handleId);if(!c?.commands||!root)throw new Error('Conecta un agente con --command-config y la raíz autorizada.');return {c,root};}
export async function listCommands(handleId:string):Promise<{commands:AuthorizedCommand[];jobs:CommandJob[]}>{const {c,root}=commandConnection(handleId);return (await request(c,'/v1/commands',{root:root.id})).json();}
export async function inspectCommand(handleId:string,id:string):Promise<CommandJob>{const {c,root}=commandConnection(handleId);return (await request(c,'/v1/commands',{root:root.id,id})).json();}
async function commandPost(handleId:string,route:string,body:Record<string,unknown>):Promise<CommandJob>{const {c,root}=commandConnection(handleId);const res=await agentFetch(c,`/v1/command/${route}`,{method:'POST',headers:{Authorization:`Bearer ${c.token}`,'Content-Type':'application/json'},body:JSON.stringify({...body,root:root.id}),cache:'no-store',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(15000)});const data=await res.json();if(!res.ok)throw new Error(data.error??`HTTP ${res.status}`);return data;}
export const startCommand=(handleId:string,command:AuthorizedCommand,parallel=false)=>commandPost(handleId,'start',{commandId:command.id,revision:command.revision,confirm:true,...(parallel?{parallel:true}:{})});
export const cancelCommand=(handleId:string,id:string)=>commandPost(handleId,'cancel',{id});

export interface GitObservation {rootId:string;observedAt:string;head:string|null;branch:string|null;origin?:string|null;remoteNames?:string[];remoteBranches?:{name:string;hash:string;symbolic:boolean}[];moreRemoteBranches?:boolean;branches:{name:string;hash:string}[];moreBranches:boolean;commits:{hash:string;parents:string[];date:string;subject:string}[];moreCommits:boolean;changes:{path:string;index:string;worktree:string}[];hidden:number}
export async function inspectAgentGit(handleId:string):Promise<GitObservation>{const c=connection,root=c?.roots.find(r=>agentHandleId(r.id)===handleId);if(!c?.git||!root)throw new Error('Conecta el agente con --git-executable y la raíz vinculada.');const data=await (await request(c,'/v1/git',{root:root.id})).json();current(c);if(data.rootId!==root.id||!Array.isArray(data.branches)||!Array.isArray(data.commits)||!Array.isArray(data.changes)||data.commits.length>100||data.branches.length>200||data.changes.length>10000)throw new Error('Respuesta Git incompatible.');return data;}

export type GitOperation='stage'|'unstage'|'commit'|'branch'|'switch'|'build-commit';
export interface GitOperationInput {operation:GitOperation;paths?:string[];message?:string;branch?:string;resumePrepared?:boolean;allowEmpty?:boolean}
export interface GitProposal {rootId:string;operation:GitOperation;head:string|null;branch:string|null;targetBranch:string|null;message:string|null;details:{path:string;sha256?:string}[];fingerprint:string}
export async function agentGitOperation(handleId:string,input:GitOperationInput,proposal?:GitProposal):Promise<GitProposal & {completedAt?:string;result?:GitObservation}>{
 const c=connection,root=c?.roots.find(r=>agentHandleId(r.id)===handleId);if(!c?.gitWrite||!root)throw new Error('Conecta un agente con --git-write yes, Git y respaldos autorizados.');
 const res=await agentFetch(c,`/v1/git/${proposal?'execute':'preview'}`,{method:'POST',headers:{Authorization:`Bearer ${c.token}`,'Content-Type':'application/json'},body:JSON.stringify({...input,root:root.id,...(proposal?{confirm:true,fingerprint:proposal.fingerprint}:{})}),cache:'no-store',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(120000)});const data=await res.json();current(c);if(!res.ok)throw new Error(data.error??`HTTP ${res.status}`);if(data.rootId!==root.id||data.operation!==input.operation||!Array.isArray(data.details)||!/^[a-f0-9]{64}$/.test(data.fingerprint)||proposal&&(!data.completedAt||data.fingerprint!==proposal.fingerprint||data.result?.rootId!==root.id))throw new Error('Respuesta Git incierta. Actualiza el repositorio antes de reintentar.');return data;
}

export async function createManagedRoot(input:{slug:string;origin:'new'|'existing';template?:string;files?:AgentApplyFile[]}):Promise<AgentRoot>{
 const c=connection;if(!c?.managed)throw new Error('Conecta Glass Local Agent con repositorios gestionados.');
 const res=await agentFetch(c,`/v1/projects`,{method:'POST',headers:{Authorization:`Bearer ${c.token}`,'Content-Type':'application/json'},body:JSON.stringify(input),cache:'no-store',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(160000)});
 const data=await res.json();if(!res.ok)throw new Error(typeof data.error==='string'?data.error:`Agente: HTTP ${res.status}`);
 current(c);if(!/^[a-f0-9]{64}$/.test(data.id)||data.name!==input.slug||data.origin!==input.origin)throw new Error('Respuesta de repositorio inesperada.');
 const root={id:data.id as string,name:data.name as string,managed:true};c.roots=[...c.roots.filter(r=>r.id!==root.id),root];return root;
}

/** Refresh authorized roots after an interrupted creation, without storing credentials. */
let refreshing: {connection:Connection;promise:Promise<NonNullable<ReturnType<typeof agentConnection>>>}|undefined;
export async function refreshAgentRoots(){
 const c=connection;if(!c)throw new Error('Reconecta el motor local.');
 if(refreshing?.connection===c)return refreshing.promise;
 const promise=(async()=>{const data=await (await request(c,'/v1/roots',{refresh:'1'})).json();current(c);
 if(data.protocol!==1||!Array.isArray(data.roots)||data.roots.some((r:AgentRoot)=>typeof r.name!=='string'||!/^[a-f0-9]{64}$/.test(r.id)))throw new Error('Respuesta de repositorios incompatible.');
 c.roots=data.roots;return agentConnection()!;})();
 refreshing={connection:c,promise};try{return await promise;}finally{if(refreshing?.promise===promise)refreshing=undefined;}
}

export type RemoteGitOperation='remote-status'|'remote-fetch'|'remote-pull'|'remote-push';
export interface RemoteGitProposal {rootId:string;operation:RemoteGitOperation;head:string;branch:string;url:string;remoteHead:string|null;trackingHead:string|null;fingerprint:string;completedAt?:string;result?:GitObservation}
export async function agentRemoteGit(handleId:string,operation:RemoteGitOperation,proposal?:RemoteGitProposal):Promise<RemoteGitProposal>{
 const c=connection,root=c?.roots.find(r=>agentHandleId(r.id)===handleId);if(!c?.gitWrite||!root)throw Error('Se requiere autorización Git de escritura.');
 const res=await agentFetch(c,`/v1/git/${proposal?'execute':'preview'}`,{method:'POST',headers:{Authorization:`Bearer ${c.token}`,'Content-Type':'application/json'},body:JSON.stringify({root:root.id,operation,...(proposal?{confirm:true,fingerprint:proposal.fingerprint}:{})}),cache:'no-store',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(120000)});const data=await res.json();current(c);if(!res.ok)throw Error(data.error??`HTTP ${res.status}`);if(data.rootId!==root.id||data.operation!==operation||!/^[a-f0-9]{64}$/.test(data.fingerprint)||!/^https:\/\/github\.com\//.test(data.url)||proposal&&(!data.completedAt||data.fingerprint!==proposal.fingerprint||data.result?.rootId!==root.id))throw Error('Respuesta remota incierta.');return data;
}

export interface GitSetupProposal {rootId:string;operation:'remote-setup';url:string;branch:string;head:string|null;initialize:boolean;fingerprint:string;completedAt?:string;result?:GitObservation}
export async function agentGitSetup(handleId:string,url:string,proposal?:GitSetupProposal):Promise<GitSetupProposal>{
 const c=connection,root=c?.roots.find(r=>agentHandleId(r.id)===handleId);if(!c?.gitWrite||!root)throw Error('Se requiere autorización Git de escritura.');
 const res=await agentFetch(c,`/v1/git/${proposal?'execute':'preview'}`,{method:'POST',headers:{Authorization:`Bearer ${c.token}`,'Content-Type':'application/json'},body:JSON.stringify({root:root.id,operation:'remote-setup',url,...(proposal?{confirm:true,fingerprint:proposal.fingerprint}:{})}),cache:'no-store',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(120000)});const data=await res.json();current(c);if(!res.ok)throw Error(data.error??`HTTP ${res.status}`);if(data.rootId!==root.id||data.operation!=='remote-setup'||data.url!==url||!/^[a-f0-9]{64}$/.test(data.fingerprint)||proposal&&(!data.completedAt||data.fingerprint!==proposal.fingerprint||data.result?.rootId!==root.id))throw Error('Respuesta de conexión incierta. Actualiza Git.');return data;
}

export interface NestedScopeInspection {relativePath:string;entries:{name:string;kind:'file'|'directory'}[];mode:'read-only'|'safe-apply'}
/** Read-only discovery; deliberately never returns a general-purpose root handle. */
export async function inspectNestedScope(repositoryHandleId:string,relativePath:string):Promise<NestedScopeInspection>{
 const c=connection,root=c?.roots.find(r=>agentHandleId(r.id)===repositoryHandleId);
 if(!c||!root)throw Error('Conecta y autoriza el repositorio padre en el agente local.');
 const data=await (await request(c,'/v1/scopes',{root:root.id})).json();current(c);
 if(!Array.isArray(data.scopes))throw Error('Catálogo nativo de ámbitos incompatible.');
 const matches=data.scopes.filter((s:unknown)=>!!s&&typeof s==='object'&&'relativePath' in s&&s.relativePath===relativePath);
 if(matches.length!==1)throw Error('La carpeta no está autorizada como ámbito nativo en esta sesión.');
 const scope=matches[0];
 if(!/^[a-f0-9]{64}$/.test(scope.id)||scope.repositoryRootId!==root.id||!['read-only','safe-apply'].includes(scope.mode)||scope.gitMode!=='shared'||c.roots.some(r=>r.id===scope.id))throw Error('Identidad nativa de módulo incompatible.');
 const listing=await (await request(c,'/v1/entries',{root:scope.id,path:''})).json();current(c);
 if(!Array.isArray(listing.entries)||listing.entries.length>10000||listing.entries.some((e:{name:string;kind:string})=>!e||typeof e.name!=='string'||e.name.includes('/')||safePath(e.name)!==e.name||!['file','directory'].includes(e.kind)))throw Error('Inventario nativo de módulo incompatible.');
 return {relativePath,mode:scope.mode,entries:listing.entries.map((e:{name:string;kind:'file'|'directory'})=>({name:e.name,kind:e.kind}))};
}

/** Scope-only capability; never adds module IDs to general repository handles. */
export async function openScopedBuildWorkspace(repositoryHandleId:string,relativePath:string,expectedPaths:readonly string[]){
 const c=connection,root=c?.roots.find(r=>agentHandleId(r.id)===repositoryHandleId);
 if(!c||!root||c.mode!=='safe-apply')throw Error('Conecta el agente con respaldos autorizados.');
 const data=await (await request(c,'/v1/scopes',{root:root.id})).json();current(c);
 if(!Array.isArray(data.scopes)||data.scopes.length!==expectedPaths.length||new Set(expectedPaths).size!==expectedPaths.length||new Set(data.scopes.map((s:{relativePath:string})=>s.relativePath)).size!==expectedPaths.length||data.scopes.some((s:{id:string;relativePath:string;repositoryRootId:string;mode:string;gitMode:string})=>!s||!expectedPaths.includes(s.relativePath)||!(/^[a-f0-9]{64}$/).test(s.id)||s.repositoryRootId!==root.id||s.mode!=='safe-apply'||s.gitMode!=='shared'||c.roots.some(r=>r.id===s.id)))throw Error('El catálogo de Glass y la autorización nativa de escritura no coinciden.');
 const scope=data.scopes.find((s:{relativePath:string})=>s.relativePath===relativePath);if(!scope)throw Error('Módulo no autorizado.');
 const id:string=scope.id,handle=new RemoteDirectory(c,{id,name:relativePath.split('/').at(-1)!},'',relativePath.split('/').at(-1)!);
 async function post(route:string,body:Record<string,unknown>){current(c!);const res=await agentFetch(c!,route,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...body,root:id}),signal:AbortSignal.timeout(180000)});const result=await res.json();current(c!);if(!res.ok)throw Error(result.error??`HTTP ${res.status}`);return result;}
 async function scopedGit(input:Record<string,unknown>,proposal?:GitProposal|RemoteGitProposal){if(!c!.gitWrite)throw Error('Git de escritura no autorizado.');const result=await post(`/v1/git/${proposal?'execute':'preview'}`,{...input,...(proposal?{confirm:true,fingerprint:proposal.fingerprint}:{})});if(result.rootId!==root!.id||result.operation!==input.operation||!/^[a-f0-9]{64}$/.test(result.fingerprint)||proposal&&(!result.completedAt||result.fingerprint!==proposal.fingerprint||result.result?.rootId!==root!.id))throw Error('Resultado Git compartido incierto.');return result;}
 return {id:agentHandleId(id),handle,gitWrite:!!c.gitWrite,gitInspect:()=>inspectAgentGit(repositoryHandleId),gitCommit:(input:GitOperationInput & {transactionId:string;deliveryId:string},proposal?:GitProposal):Promise<GitProposal & {completedAt?:string;result?:GitObservation}>=>scopedGit({...input},proposal),remoteGit:(operation:RemoteGitOperation,proposal?:RemoteGitProposal):Promise<RemoteGitProposal>=>scopedGit({operation},proposal),apply:async(deliveryId:string,files:AgentApplyFile[]):Promise<AgentApplyReceipt>=>{const result=await post('/v1/apply',{deliveryId,files});const expected=new Map(files.map(f=>[f.path,f.after]));if(result.rootId!==id||result.deliveryId!==deliveryId||typeof result.id!=='string'||result.backupName!==`apply-${result.id}`||typeof result.completedAt!=='string'||!Array.isArray(result.files)||result.files.length!==files.length||new Set(result.files.map((f:{path:string})=>f.path)).size!==files.length||result.files.some((f:{path:string;sha256:string})=>expected.get(f.path)!==f.sha256))throw Error('Recibo de módulo incompatible; revisa el respaldo.');return result;},
 listRecovery:async():Promise<RecoveryList>=>(await request(current(c!),'/v1/recovery',{root:id})).json(),
 inspectRecovery:async(transactionId:string):Promise<RecoveryPreview>=>(await request(current(c!),'/v1/recovery',{root:id,id:transactionId})).json(),
 recover:async(preview:RecoveryPreview)=>{if(!preview.action)throw Error('Sin recuperación autorizada.');return post('/v1/recovery',{id:preview.id,fingerprint:preview.fingerprint,action:preview.action});}};
}

/** Exact native topology; no scoped IDs become generic root handles. */
export async function openScopedRuntime(repositoryHandle:string,relativePath:string,expectedPaths:string[]){
 const c=connection,root=c?.roots.find(r=>agentHandleId(r.id)===repositoryHandle);
 if(!c?.scopedRuntime||!root)throw Error('El agente debe autorizar --scope-runtime yes y los comandos del módulo.');
 const data=await (await request(c,'/v1/scopes',{root:root.id})).json();current(c);
 if(!Array.isArray(data.scopes)||!expectedPaths.length||new Set(expectedPaths).size!==expectedPaths.length||data.scopes.length!==expectedPaths.length||new Set(data.scopes.map((s:{relativePath:string})=>s.relativePath)).size!==expectedPaths.length||data.scopes.some((s:{relativePath:string;repositoryRootId:string;gitMode:string;id:string})=>!s||!expectedPaths.includes(s.relativePath)||s.repositoryRootId!==root.id||s.gitMode!=='shared'||!(/^[a-f0-9]{64}$/).test(s.id)||c.roots.some(r=>r.id===s.id)))throw Error('El catálogo nativo y Glass no coinciden.');
 const id:string=relativePath===''?root.id:data.scopes.find((s:{relativePath:string})=>s.relativePath===relativePath)?.id;
 if(!id)throw Error('Ámbito de ejecución no autorizado.');
 const list=async():Promise<{commands:AuthorizedCommand[];jobs:CommandJob[]}>=>{const result=await (await request(current(c),'/v1/commands',{root:id})).json();current(c);if(!Array.isArray(result.commands)||!Array.isArray(result.jobs)||result.commands.some((x:AuthorizedCommand)=>x.rootId!==id||x.nativeConsole)||result.jobs.some((x:CommandJob)=>x.rootId!==id))throw Error('Respuesta de ejecución incompatible.');return result;};
 async function post(route:string,body:Record<string,unknown>):Promise<CommandJob>{const res=await agentFetch(current(c!),'/v1/command/'+route,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...body,root:id}),signal:AbortSignal.timeout(15000)});const result=await res.json();current(c!);if(!res.ok)throw Error(result.error??`HTTP ${res.status}`);if(result.rootId!==id||typeof result.id!=='string')throw Error('Resultado incierto: actualiza ejecuciones antes de reintentar.');return result;}
 return {id,list,inspect:async(jobId:string):Promise<CommandJob>=>{const result=await (await request(current(c),'/v1/commands',{root:id,id:jobId})).json();current(c);if(result.rootId!==id||result.id!==jobId)throw Error('Identidad de ejecución incompatible.');return result;},start:(command:AuthorizedCommand)=>{if(command.rootId!==id||command.nativeConsole)throw Error('Comando de otro ámbito.');return post('start',{commandId:command.id,revision:command.revision,confirm:true,parallel:command.mode==='server'});},cancel:(job:CommandJob)=>{if(job.rootId!==id)throw Error('Ejecución de otro ámbito.');return post('cancel',{id:job.id});}};
}

/** Run the explicit, exclusive module test command; never retry ambiguous jobs. */
export async function runScopedTest(session:Awaited<ReturnType<typeof openScopedRuntime>>,revision:string):Promise<'passed'|'failed'|'incomplete'>{
 const {commands}=await session.list();const command=commands.find(c=>c.id==='test'&&c.mode!=='server'&&c.revision===revision);
 if(!command)throw Error('El comando de tests autorizado cambió. Revisa la vinculación.');
 let job=await session.start(command);const deadline=Date.now()+command.timeoutMs+20000;
 while(job.state==='running'){if(Date.now()>deadline)throw Error('Estado del proceso incierto. Inspecciona Ejecución independiente antes de reintentar.');await new Promise(resolve=>setTimeout(resolve,300));job=await session.inspect(job.id);}
 if(job.terminationWarning)return 'incomplete';if(job.state==='failed')return 'failed';if(job.state!=='passed'||job.exitCode!==0)return 'incomplete';
 if(command.reporter==='node-test'&&(!job.testReport?.complete||job.testReport.invalid||!job.testReport.summary?.success))return 'incomplete';return 'passed';
}

export interface HistoryRecoveryChange {path:string;kind:'create'|'replace'|'remove';before:string|null;after:string|null;size:number}
export interface HistoryRecoveryPlan {rootId:string;repositoryRootId:string;head:string;branch:string;target:string;changes:HistoryRecoveryChange[];excluded:{outside:number;protected:number};fingerprint:string}
export interface HistoryRecoveryReceipt {id:string;deliveryId:string;rootId:string;backupName:string;files:{path:string;sha256:string|null}[];completedAt:string}
/** Reuse the scope capability and the exact native topology; never use a module as a Git repository. */
export async function openHistoryRecovery(repositoryHandle:string,relativePath:string,scopes:string[]){
 const c=connection,root=c?.roots.find(r=>agentHandleId(r.id)===repositoryHandle);
 if(!c?.git||c.mode!=='safe-apply'||!root)throw Error('Conecta el agente con Git y respaldos autorizados.');
 const scoped=relativePath?await openScopedBuildWorkspace(repositoryHandle,relativePath,scopes):undefined;
 current(c);const id=scoped?scoped.id.slice(6):root.id,handle=scoped?.handle??openAgentRoot(repositoryHandle);
 if(!handle)throw Error('Raíz no disponible.');
 async function post(target:string,selected?:string[],plan?:HistoryRecoveryPlan):Promise<HistoryRecoveryPlan & {receipt?:HistoryRecoveryReceipt}>{
  current(c!);if(plan&&(!c!.gitWrite||plan.rootId!==id||plan.target!==target))throw Error('Escritura Git no autorizada o propuesta de otro ámbito.');
  const res=await agentFetch(c!,`/v1/history/${plan?'execute':'preview'}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({root:id,target,scopes,...(selected?{selected}:{}),...(plan?{confirm:true,fingerprint:plan.fingerprint}:{})}),signal:AbortSignal.timeout(180000)});
  const value=await res.json();current(c!);if(!res.ok)throw Error(value.error??`HTTP ${res.status}`);
  const validHash=(v:unknown)=>typeof v==='string'&&/^[a-f0-9]{64}$/.test(v);
  if(value.rootId!==id||value.repositoryRootId!==root!.id||value.target!==target||!validHash(value.fingerprint)||!Array.isArray(value.changes)||value.changes.length>2500||new Set(value.changes.map((x:HistoryRecoveryChange)=>x.path)).size!==value.changes.length||value.changes.some((x:HistoryRecoveryChange)=>!x||safePath(x.path)!==x.path||!['create','replace','remove'].includes(x.kind)||!(x.before===null||validHash(x.before))||!(x.after===null||validHash(x.after))||!Number.isSafeInteger(x.size)||x.size<0))throw Error('Respuesta de recuperación incompatible.');
  if(plan){const r=value.receipt,expected=new Map(plan.changes.map(x=>[x.path,x.after]));if(value.fingerprint!==plan.fingerprint||!r||r.rootId!==id||typeof r.id!=='string'||r.backupName!==`apply-${r.id}`||typeof r.completedAt!=='string'||!Array.isArray(r.files)||r.files.length!==expected.size||new Set(r.files.map((x:{path:string})=>x.path)).size!==expected.size||r.files.some((x:{path:string;sha256:string|null})=>!expected.has(x.path)||expected.get(x.path)!==x.sha256))throw Error('Recibo incierto; inspecciona el journal antes de reintentar.');}
  return value;
 }
 return {id:agentHandleId(id),handle,writable:!!c.gitWrite,preview:(target:string,selected?:string[])=>post(target,selected),execute:(plan:HistoryRecoveryPlan,selected?:string[])=>post(plan.target,selected,plan)};
}
