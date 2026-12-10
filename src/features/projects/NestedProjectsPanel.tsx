import {useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight,FolderTree,Plus,ShieldCheck} from 'lucide-react';
import {useProjectsStore} from './projects.store';
import {useDevelopmentStore} from '../development/development.store';
import {nestedChildren,plannedProjectScope,registerNestedProject} from './nested-projects';
import {moduleDashboardUrl} from './nested-navigation';
import {HoldConfirm} from '../pearl/HoldConfirm';
import './nested-projects.css';

export function NestedProjectsPanel({parentId,disabled=false}:{parentId:string;disabled?:boolean}){
 const roots=useProjectsStore(s=>s.projects),catalog=useProjectsStore(s=>s.nestedProjects);
 const workspaces=useDevelopmentStore(s=>s.projects);
 const [adding,setAdding]=useState(false),[name,setName]=useState(''),[relativePath,setRelativePath]=useState(''),[error,setError]=useState('');
 if(parentId.startsWith('pearl-demo:'))return null;
 let children,scope;
 try{children=nestedChildren(roots,catalog,parentId);scope=plannedProjectScope(roots,catalog,parentId);}catch(e){return <section className="sf-card pf-ws-card" role="alert">Catálogo de módulos inválido. {e instanceof Error?e.message:String(e)}</section>;}
 const rootId=scope.repositoryProjectId;
 const rootRun=workspaces[rootId]?.chainRun;
 const blocked=disabled||!!rootRun;
 let validation='';
 if(adding&&name.trim()&&relativePath){try{let id='validation';while(roots.some(p=>p.id===id)||(catalog??[]).some(p=>p.id===id))id+=':';registerNestedProject(roots,catalog,{parentProjectId:parentId,name,relativePath},id,'2000-01-01T00:00:00.000Z');}catch(e){validation=e instanceof Error?e.message:String(e);}}
 function confirm(){setError('');try{
  const state=useProjectsStore.getState();const actual=plannedProjectScope(state.projects,state.nestedProjects,parentId);
  const run=useDevelopmentStore.getState().projects[actual.repositoryProjectId]?.chainRun;
  if(disabled||run)throw Error('Finaliza o resuelve la cadena pendiente del repositorio antes de registrar módulos.');
  state.addNestedProject({parentProjectId:parentId,name,relativePath});setAdding(false);setName('');setRelativePath('');
 }catch(e){setError(e instanceof Error?e.message:String(e));}}
 return <section className="sf-card pf-ws-card pf-nested-panel" aria-label="Subproyectos">
 <header><h3><FolderTree size={20}/> Subprojects</h3><span>{children.length}</span></header>
 <p>Módulos directos de este proyecto. Comparten el repositorio Git raíz.</p>
 <div className="pf-nested-grid">{children.map(child=><Link className="pf-nested-tile" key={child.id} to={moduleDashboardUrl(rootId,child.id)}><FolderTree size={30}/><strong>{child.name}</strong><small>{child.relativePath}</small><span>Git compartido <ArrowRight size={15}/></span></Link>)}
 <button type="button" className="pf-nested-tile pf-nested-add" disabled={blocked} aria-expanded={adding} onClick={()=>{setAdding(v=>!v);setError('');}}><Plus size={32}/><strong>Vincular módulo</strong><small>Carpeta existente</small></button></div>
 {blocked&&<p role="status">Finaliza la operación o cadena pendiente antes de vincular módulos.</p>}
 {adding&&<div className="pf-nested-register"><label>Nombre<input value={name} maxLength={100} onChange={e=>setName(e.target.value)} placeholder="Gödel’s Eye"/></label><label>Ruta relativa al proyecto padre<input value={relativePath} maxLength={1024} onChange={e=>setRelativePath(e.target.value)} placeholder="modules/godels-eye" spellCheck={false}/></label>
 <p><ShieldCheck size={16}/> El registro no crea ni mueve carpetas, ni concede permisos. Las herramientas de escritura del padre quedarán temporalmente deshabilitadas en su workspace hasta integrar la autorización nativa.</p>
 {(validation||error)&&<p role="alert" className="pf-error">{validation||error}</p>}
 <div className="pf-nested-actions"><HoldConfirm disabled={blocked||!name.trim()||!relativePath||!!validation} onConfirm={confirm}>Registrar módulo</HoldConfirm><button type="button" className="pf-ws-row" onClick={()=>{setAdding(false);setError('');}}>Cancelar</button></div></div>}
 </section>;
}
