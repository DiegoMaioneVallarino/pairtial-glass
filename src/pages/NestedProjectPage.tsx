import {SoulPanel} from '../features/development/SoulPanel';
import {useState,useEffect,useRef,type CSSProperties} from 'react';
import {Link,useParams,useNavigate} from 'react-router-dom';
import {ArrowLeft,ChevronRight,FolderTree,Folder,FileText,GitBranch,Package,Monitor,ShieldCheck} from 'lucide-react';
import {useProjectsStore} from '../features/projects/projects.store';
import {useDevelopmentStore,emptyWorkspace} from '../features/development/development.store';
import {workspaceSummary} from '../features/development/workspace-view';
import {nestedDashboard,moduleDashboardUrl,projectDashboardUrl} from '../features/projects/nested-navigation';
import {NestedProjectsPanel} from '../features/projects/NestedProjectsPanel';
import {HoldConfirm} from '../features/pearl/HoldConfirm';
import {ScopedRuntimePanel} from '../features/development/ScopedRuntimePanel';
import {ScopedBuildPanel} from '../features/development/ScopedBuildPanel';
import {inspectNestedScope,inspectAgentGit,type GitObservation,type NestedScopeInspection} from '../features/development/local-agent';
import {SemanticGitHistory} from '../features/development/SemanticGitHistory';
import '../features/development/git-integration.css';
import './ProjectsPage.css';
import './ProjectWorkspace.css';
import '../features/projects/nested-projects.css';

export function NestedProjectPage(){const {projectId,moduleId}=useParams();return <NestedDashboard key={JSON.stringify([projectId,moduleId])} rootId={projectId??''} moduleId={moduleId??''}/>;}
function NestedDashboard({rootId,moduleId}:{rootId:string;moduleId:string}){
 const navigate=useNavigate();
 const roots=useProjectsStore(s=>s.projects),catalog=useProjectsStore(s=>s.nestedProjects);
 const rootHandle=useDevelopmentStore(s=>s.projects[rootId]?.binding?.handleId);
 const storedWorkspace=useDevelopmentStore(s=>s.projects[moduleId]);
 const workspace=storedWorkspace??emptyWorkspace;
 const [showRuntime,setShowRuntime]=useState(false);
 const [showBuilds,setShowBuilds]=useState(false),[showGit,setShowGit]=useState(false),[git,setGit]=useState<GitObservation>(),[gitError,setGitError]=useState('');
 const [unlinking,setUnlinking]=useState(false),[unlinkError,setUnlinkError]=useState('');
 const [result,setResult]=useState<NestedScopeInspection>(),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 const generation=useRef(0);
 useEffect(()=>{generation.current++;setResult(undefined);setGit(undefined);setShowGit(false);setShowRuntime(false);setError('');setBusy(false);return()=>{generation.current++;};},[rootHandle,catalog]);
 let view;try{view=nestedDashboard(roots,catalog,rootId,moduleId);}catch(e){return <div className="sf-projects-page" role="alert">Catálogo de módulos inválido. <Link to="/projects">Volver a proyectos</Link></div>;}
 if(!view)return <div className="sf-projects-page"><h2>Subproyecto no encontrado</h2><Link to="/projects">Volver a proyectos</Link></div>;
 const {root,node,scope,ancestors,parentUrl}=view,summary=workspaceSummary(workspace);
 async function inspect(){const ticket=++generation.current;setResult(undefined);setError('');setBusy(true);try{const next=await inspectNestedScope(rootHandle??'',scope.buildRelativePath);if(ticket===generation.current)setResult(next);}catch(e){if(ticket===generation.current)setError(e instanceof Error?e.message:String(e));}finally{if(ticket===generation.current)setBusy(false);}}
 async function inspectGit(){const ticket=++generation.current;setShowGit(true);setGit(undefined);setGitError('');try{const next=await inspectAgentGit(rootHandle??'');if(ticket===generation.current)setGit(next);}catch(e){if(ticket===generation.current)setGitError(String(e));}}
 function unlink(){try{if(useDevelopmentStore.getState().projects[moduleId])throw Error('El módulo tiene datos de desarrollo; no se puede desvincular en esta versión.');useProjectsStore.getState().unlinkNestedProject(moduleId);navigate(parentUrl,{replace:true});}catch(e){setUnlinkError(e instanceof Error?e.message:String(e));}}
 return <div className="sf-projects-page pf-project-workspace pf-ws-shell" style={{'--ws-accent':root.color} as CSSProperties}>
 <Link to={parentUrl} className="sf-project-back"><ArrowLeft size={17}/> Volver al proyecto padre</Link>
 <nav className="pf-nested-crumb" aria-label="Jerarquía del proyecto"><Link to={projectDashboardUrl(root.id)}>{root.name}</Link>{ancestors.map(a=><span key={a.id}><ChevronRight size={13}/> <Link to={moduleDashboardUrl(root.id,a.id)}>{a.name}</Link></span>)}<ChevronRight size={13}/><strong aria-current="page">{node.name}</strong></nav>
 <header className="sf-projects-header pf-project-hero pf-creative-header"><div className="pf-ws-identity"><span className="pf-mini-icon" style={{color:root.color}}><FolderTree size={26}/></span><div><h2>{node.name}</h2><small>Subproyecto · Git compartido con {root.name}</small></div></div></header>
 <div className="pf-ws-content"><section className="sf-card pf-ws-card"><header><h3><ShieldCheck size={20}/> Workspace del módulo</h3><span>{result?(result.mode==='safe-apply'?'Escritura autorizada':'Lectura comprobada'):'Sin verificar'}</span></header><p>Ruta relativa al repositorio:</p><code className="pf-nested-path">{scope.buildRelativePath}</code><p>La comprobación consulta el agente de la sesión. La escritura de builds requiere autorización nativa independiente.</p><div className="pf-nested-actions"><button type="button" className="pf-ws-row" disabled={busy||!rootHandle?.startsWith('agent:')} onClick={()=>void inspect()}>{busy?'Comprobando…':'Comprobar ámbito de lectura'}</button></div>{!rootHandle?.startsWith('agent:')&&<p>El proyecto raíz necesita una vinculación con el agente local.</p>}{error&&<p role="alert" className="pf-error">{error}</p>}{result&&<><p role="status">Lectura comprobada en esta consulta · {result.entries.length} entradas directas (sin módulos descendientes autorizados).</p><div className="pf-nested-entries">{result.entries.map(e=><div key={e.name}>{e.kind==='directory'?<Folder size={16}/>:<FileText size={16}/>}<span>{e.name}</span></div>)}</div></>}</section>
 <div className="pf-ws-versions">{([{title:'Importar builds',detail:'v0.40.34.4',Icon:Package},{title:'Ejecutar aplicación',detail:'v0.40.34.6',Icon:Monitor},{title:'Git Workspace',detail:'v0.40.34.5',Icon:GitBranch}]).map(({title,Icon})=><button type="button" className="sf-card pf-ws-version" key={title} disabled={!rootHandle?.startsWith('agent:')} onClick={()=>title==='Git Workspace'?void inspectGit():title==='Ejecutar aplicación'?setShowRuntime(v=>!v):setShowBuilds(true)}><Icon size={22}/><strong>{title}</strong><span>{title==='Importar builds'?'Abrir cadena del módulo':title==='Git Workspace'?'Consultar Git compartido':'Abrir ejecución del módulo'}</span></button>)}</div>
 {showGit&&<section className="sf-card pf-ws-card"><h3><GitBranch size={19}/> Git compartido · {root.name}</h3><p>Rama y HEAD pertenecen al repositorio padre. Los commits del módulo se crean desde su cadena; no se permite cambiar la rama desde aquí.</p>{git?<><p>Rama: {git.branch??'Sin rama'} · HEAD: {git.head??'Sin commit'}</p><p>Origin: {git.origin??'Sin origin'} · Cambios en todo el repositorio: {git.changes.length} · Protegidos: {git.hidden}</p><div className="pf-git-live"><SemanticGitHistory key={git.rootId} workspace={workspace} data={git} projectId={moduleId} moduleOnly recovery={rootHandle?{handle:rootHandle,repositoryProjectId:rootId,relativePath:scope.buildRelativePath,onRefresh:()=>void inspectGit()}:undefined}/></div></>:<p>{gitError||'Consultando…'}</p>}<button onClick={()=>void inspectGit()}>Actualizar Git</button></section>}
 {showRuntime&&rootHandle&&<ScopedRuntimePanel key={JSON.stringify([rootHandle,scope.buildRelativePath])} projectId={moduleId} repositoryProjectId={rootId} repositoryHandle={rootHandle} relativePath={scope.buildRelativePath}/>}
 {showBuilds&&rootHandle&&<ScopedBuildPanel key={JSON.stringify([rootHandle,scope.buildRelativePath])} projectId={moduleId} repositoryProjectId={rootId} repositoryHandle={rootHandle} relativePath={scope.buildRelativePath}/>}
 <section className="sf-card pf-ws-card"><h3><Package size={19}/> Versiones del módulo</h3><p>Última entrega: {summary.latest?.version??'Sin entregas'} · Última aplicada: {summary.applied?.version??'Sin aplicación comprobada'}</p><p>{workspace.deliveries.length} entregas registradas con la identidad de este módulo.</p></section>
 <SoulPanel key={node.id} projectId={node.id} name={node.name} workspace={workspace}/>
 <NestedProjectsPanel parentId={node.id}/>
 {!view.children.length&&!storedWorkspace&&<section className="sf-card pf-ws-card"><button type="button" className="pf-ws-row" onClick={()=>setUnlinking(v=>!v)}>Desvincular módulo de Glass</button>{unlinking&&<><p>Solo se elimina el registro de este módulo vacío; la carpeta, el código y Git se conservan. Si era el último módulo registrado, el workspace del padre volverá a estar disponible. Las autorizaciones nativas ya configuradas no cambian.</p><div className="pf-nested-actions"><HoldConfirm onConfirm={unlink}>Desvincular registro</HoldConfirm><button type="button" className="pf-ws-row" onClick={()=>setUnlinking(false)}>Cancelar</button></div>{unlinkError&&<p role="alert">{unlinkError}</p>}</>}</section>}
 </div></div>;
}
