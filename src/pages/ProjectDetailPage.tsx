import {SoulPanel} from '../features/development/SoulPanel';
import {ScopedRuntimePanel} from '../features/development/ScopedRuntimePanel';
import {NestedProjectsPanel} from "../features/projects/NestedProjectsPanel";
import {rootHasNestedProjects} from "../features/projects/nested-navigation";
import {HoldConfirm} from '../features/pearl/HoldConfirm';
import {desktopBridge} from '../features/desktop/bridge';
import {assertNoNestedChildren} from '../features/projects/nested-projects';
import {removeProjectData} from '../features/projects/project-deletion';
import { BuildCalendar } from "../features/development/BuildCalendar";
import { BranchExplorer } from "../features/development/BranchExplorer";
import { SenseDevelopment } from "../features/development/SenseDevelopment";
import { DevelopmentEvents } from "../features/development/DevelopmentEvents";
import { CoverageMatrix } from "../features/development/CoverageMatrix";
import { CapabilityMap } from "../features/development/CapabilityMap";
import { RequirementsRegistry } from "../features/development/RequirementsRegistry";
import { ProjectLogo, readProjectLogo } from "../features/projects/components/ProjectLogo";
import { PearlArt } from "../features/pearl/PearlArt";
import { GitIntegration } from "../features/development/GitIntegration";
import { ProjectEvidence } from "../features/pearl/ProjectEvidence";
import { DevelopmentActivity } from "../features/pearl/DevelopmentActivity";
import { FocusTimer } from "../features/activity/components/FocusTimer";
import { useDevelopmentStore,emptyWorkspace } from "../features/development/development.store";
import { useLedgerEntries } from "../features/ledger/ledger";
import { formatDuration } from "../features/activity/activity.utils";
import { DevelopmentPanel } from "../features/development/DevelopmentPanel";

import { useState, useEffect, useRef, type CSSProperties } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, Pencil, Trash2, CheckCircle, Circle, FileText, LayoutDashboard, Package, FolderTree, FlaskConical, ListTodo, GitBranch, Plus, BookOpen, ClipboardList, Layers, Grid3X3, Activity, Sparkles, PanelRight, Monitor, Palette, CalendarDays } from "lucide-react";

import { useProjectsStore } from "../features/projects/projects.store";
import { useTasksStore } from "../features/tasks/tasks.store";
import { getProjectProgress } from "../features/projects/projects.utils";
import { ProjectForm } from "../features/projects/components/ProjectForm";
import { ProjectTasks } from "../features/projects/components/ProjectTasks";

import type { ProjectStatus } from "../features/projects/projects.types";

import "./ProjectsPage.css";
import "./ProjectWorkspace.css";
import "../styles/visual-foundation-review.css";
import { CreativeWorkspace } from "../features/development/CreativeWorkspace";
import { FileAlignmentWorkspace } from "../features/development/FileAlignmentWorkspace";
import { StyleWorkspace } from "../features/development/StyleWorkspace";
import { ProjectDnaCards } from "../features/development/ProjectDnaCards";
import type { DnaDocumentId } from "../features/development/project-dna";
import { ProjectRoadmapOverview } from "../features/development/ProjectRoadmapOverview";
import { WorkspaceOverview } from "../features/development/WorkspaceOverview";
import { ContextStudio } from "../features/development/ContextStudio";
import { readWorkspaceTab, workspaceSummary, type WorkspaceTab } from "../features/development/workspace-view";
import "../features/projects/components/ProjectCreationStudio.css";
import { contextDocuments, contextCount, hasDocument, isContextReady } from "../features/development/context-setup";

const statuses: {
  value: ProjectStatus;
  label: string;
}[] = [
  { value: "planning", label: "Planificación" },
  { value: "active", label: "Activo" },
  { value: "paused", label: "Pausado" },
  { value: "completed", label: "Finalizado" },
];

export function ProjectDetailPage() {
  const { projectId } = useParams();
  return <ProjectWorkspace key={projectId} projectId={projectId}/>;
}
function ProjectWorkspace({projectId}:{projectId?:string}) {
  const navigate = useNavigate();
  const [searchParams,setSearchParams]=useSearchParams();

  const projects = useProjectsStore(
    (state) => state.projects
  );
  const nestedProjects=useProjectsStore(s=>s.nestedProjects);
  // The legacy workspace assumes a root is the write destination. Never mount those tools
  // for a registered module-bearing root until native coordination is wired in.
  let nestedHold=false;
  try{nestedHold=!!projectId&&rootHasNestedProjects(projects,nestedProjects,projectId);}catch{nestedHold=true;}
  const updateProject = useProjectsStore(
    (state) => state.updateProject
  );
  const deleteProject = useProjectsStore(
    (state) => state.deleteProject
  );

  const tasks = useTasksStore((state) => state.tasks);
  const setTaskProject = useTasksStore(
    (state) => state.setTaskProject
  );

  const [deleting,setDeleting]=useState(false),[deleteMode,setDeleteMode]=useState<'data'|'all'>('data'),[deleteBusy,setDeleteBusy]=useState(false),[deleteError,setDeleteError]=useState('');
  const [editing, setEditing] = useState(false);
  const [logoError,setLogoError]=useState("");
  const tab=nestedHold?"overview":readWorkspaceTab(searchParams.get("tab"));
  const [inspector,setInspector]=useState(false);
  const [importOpen,setImportOpen]=useState(false),[importBusy,setImportBusy]=useState(false);
  const importBusyRef=useRef(false);
  const updateImportBusy=useRef((value:boolean)=>{importBusyRef.current=value;setImportBusy(value);}).current;
  const creativeImport=tab==='playground'&&importOpen;
  const deliveryId=searchParams.get("delivery");
  const currentNavigation=useRef({tab,setSearchParams});
  currentNavigation.current={tab,setSearchParams};
  const mounted=useRef(false);
  useEffect(()=>{mounted.current=true;return()=>{mounted.current=false;};},[]);
  function setTab(next:WorkspaceTab, delivery?:string){if(importBusyRef.current||nestedHold)return;setImportOpen(false);setSearchParams(old=>{const p=new URLSearchParams(old);p.set('tab',next);if(next!=='specs'||tab!=='specs')p.delete('dna');if(delivery&&(next==='versions'||next==='tests'||next==='playground'))p.set('delivery',delivery);else if(next!=='tests'&&next!=='versions'&&next!=='playground')p.delete('delivery');return p;});}
  function openDna(id:DnaDocumentId|null){if(importBusyRef.current||nestedHold)return;setImportOpen(false);setSearchParams(old=>{const p=new URLSearchParams(old);p.set('tab','specs');p.delete('delivery');if(id)p.set('dna',id);else p.delete('dna');return p;});}
  function selectDelivery(id:string){const current=currentNavigation.current;if(!mounted.current||!['versions','tests'].includes(current.tab))return;current.setSearchParams(old=>{const p=new URLSearchParams(old);p.set('delivery',id);return p;});}
  const workspace=useDevelopmentStore(s=>s.projects[projectId??""]??emptyWorkspace);
  const updateWorkspace=useDevelopmentStore(s=>s.update);
  const entries=useLedgerEntries();

  const project = projects.find(
    (item) => item.id === projectId
  );

  if (!project) {
    return (
      <div className="sf-projects-page">
        <h2>Proyecto no encontrado</h2>
        <Link to="/projects">Volver a proyectos</Link>
      </div>
    );
  }

  const progress = getProjectProgress(tasks, project.id);
  const contextReady = isContextReady(workspace);
  const summary=workspaceSummary(workspace);
  const [versionLabel,versionDetail]=[summary.latest?.version??"Sin entregas",summary.applied?.version??"Sin aplicación comprobada"];

  const handleId=workspace.binding?.handleId;
  const canDeleteSource=!!desktopBridge()&&!!handleId?.startsWith('agent:')&&!Object.entries(useDevelopmentStore.getState().projects).some(([id,w])=>id!==project.id&&w.binding?.handleId===handleId);
  async function handleDelete(){if(!project||deleteBusy||importBusyRef.current)return;setDeleteBusy(true);setDeleteError('');try{
    const assertCanDelete=()=>{const state=useProjectsStore.getState();assertNoNestedChildren(state.projects,state.nestedProjects,project.id);};
    assertCanDelete();
    await desktopBridge()?.projectDeletionReady();
    assertCanDelete();
    if(deleteMode==='all'){if(!canDeleteSource||!handleId)throw Error('Carpeta física no disponible.');const result=await desktopBridge()!.deleteProjectSource(handleId.slice(6));if(!result.deleted)return;setDeleteMode('data');if(result.warning)window.alert(result.warning);}
    await removeProjectData(project.id);
    tasks.filter(t=>t.projectId===project.id).forEach(t=>setTaskProject(t.id,null));deleteProject(project.id);navigate('/projects');
  }catch(e){setDeleteError(e instanceof Error?e.message:String(e));}finally{setDeleteBusy(false);}}

  return (
    <div className="sf-projects-page pf-project-workspace pf-ws-shell" style={{"--ws-accent":project.color} as CSSProperties}>
      <Link to="/projects" className="sf-project-back">
        <ArrowLeft size={17} />
        Todos los proyectos
      </Link>

      <header className="sf-projects-header pf-project-hero pf-creative-header">

        <div className="pf-ws-identity"><span className="pf-mini-icon" style={{color:project.color}}><ProjectLogo project={project}/></span><div>
          <h2>{project.name}</h2>
          
          <small>Última entrega: {versionLabel} · Aplicada: {versionDetail}</small>
        </div></div>

        <div className="sf-project-header-actions"><button type="button" aria-label="Herramientas del proyecto" title="Herramientas del proyecto" disabled={nestedHold} aria-expanded={inspector||tab!=="playground"} onClick={()=>{if(tab!=="playground"){setTab("playground");setInspector(false);}else setInspector(v=>!v);}}><PanelRight size={20}/></button>
          <button
            onClick={() => setEditing(!editing)}
            title="Editar proyecto"
          >
            <Pencil size={17} />
          </button>

          <button
            disabled={importBusy||deleteBusy||nestedHold}
            onClick={()=>{setDeleteMode('data');setDeleteError('');setDeleting(true);}}
            title="Eliminar proyecto"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </header>
      {deleting&&<section className="sf-card pf-project-delete" aria-label="Eliminar proyecto"><h3>Eliminar {project.name}</h3><p>El remoto GitHub y las tareas se conservan. Los respaldos de seguridad y registros generales pueden permanecer.</p><div className="pf-project-delete-options"><button type="button" aria-pressed={deleteMode==='data'} disabled={deleteBusy} onClick={()=>setDeleteMode('data')}><FolderTree size={24}/><strong>Eliminar de Glass</strong><small>Conservar la carpeta original.</small></button><button type="button" aria-pressed={deleteMode==='all'} disabled={deleteBusy||!canDeleteSource} onClick={()=>setDeleteMode('all')}><Trash2 size={24}/><strong>Eliminar completamente</strong><small>Enviar también el código a la papelera, incluso con cambios Git pendientes si lo confirmas.</small></button></div>{deleteError&&<p role="alert" className="pf-error">{deleteError}</p>}<HoldConfirm disabled={deleteBusy||importBusy} onConfirm={()=>void handleDelete()}>{deleteBusy?'Eliminando…':'Eliminar proyecto'}</HoldConfirm><button type="button" disabled={deleteBusy} onClick={()=>setDeleting(false)}>Cancelar</button></section>}


      {editing && (
        <section className="sf-card sf-project-form-panel">
          <h3>Editar proyecto</h3>
          <ProjectForm project={project} />
          <h4>Logo del proyecto</h4><div className="pf-logo-settings"><span className="pf-mini-icon" style={{color:project.color}}><ProjectLogo project={project}/></span><label className="pf-file-button">Importar SVG<input type="file" accept=".svg,image/svg+xml" onChange={async e=>{const file=e.currentTarget.files?.[0];e.currentTarget.value='';if(!file)return;try{updateProject(project.id,{logoSvg:await readProjectLogo(file)});setLogoError('');}catch(error){setLogoError(error instanceof Error?error.message:'No se pudo importar el SVG.');}}}/></label>{project.logoSvg&&<button type="button" onClick={()=>updateProject(project.id,{logoSvg:null})}>Restablecer</button>}</div>{logoError&&<p role="alert" className="pf-error">{logoError}</p>}<h4>Estilo de portada</h4><div className="pf-cover-picker">{[0,1,2].map(n=><button type="button" key={n} aria-label={["Montañas","Geometría","Esfera"][n]} aria-pressed={(workspace.coverVariant??Array.from(project.name).reduce((a,c)=>a+c.charCodeAt(0),0)%3)===n} onClick={()=>updateWorkspace(project.id,w=>({...w,coverVariant:n}))}><PearlArt color={project.color} variant={n}/><span>{["Montañas","Geometría","Esfera"][n]}</span></button>)}</div>
          <button
            type="button"
            onClick={() => setEditing(false)}
          >
            Cerrar edición
          </button>
        </section>
      )}

      <div inert={deleteBusy} className={`pf-ws-layout pf-creative-layout ${inspector||tab!=="playground"?"with-inspector":""}`}>
      <aside className="pf-ws-nav pf-creative-inspector" hidden={!inspector&&tab==="playground"}>
        <nav aria-label="Secciones del proyecto">{([
          ["overview","Dashboard",LayoutDashboard],["specs","Specs",ClipboardList],["style","Style",Palette],["files","Files",FolderTree],["versions","Builds",Package],["branches","Branches",GitBranch],["tests","Tests",FlaskConical],["calendar","Calendar",CalendarDays],["playground","Aplicación",Monitor],["git","Git y evidencias",GitBranch]
        ] as const).map(([key,label,Icon])=><button type="button" key={key} disabled={importBusy||nestedHold&&key!=='overview'} aria-current={tab===key?'page':undefined} onClick={()=>setTab(key)}><Icon size={18}/><span>{label}</span>{key==='versions'&&<small>{workspace.deliveries.length}</small>}{key==='tests'&&summary.failed>0&&<small>{summary.failed}</small>}</button>)}</nav>
        <details className="pf-ws-legacy" open={(['develop','docs','requirements','capabilities','coverage','tasks','events','sense'] as string[]).includes(tab)||undefined}><summary>Más herramientas</summary><nav aria-label="Herramientas del proyecto">{([
          ["develop","Desarrollo",Plus],["docs","Contexto",BookOpen],["requirements","Requisitos",ClipboardList],["capabilities","Capacidades",Layers],["coverage","Cobertura",Grid3X3],["tasks","Tareas",ListTodo],["events","Eventos",Activity],["sense","Sense",Sparkles]
        ] as const).map(([key,label,Icon])=><button type="button" key={key} disabled={importBusy||nestedHold&&key!=='overview'} aria-current={tab===key?'page':undefined} onClick={()=>setTab(key)}><Icon size={18}/><span>{label}</span>{key==='docs'&&<small>{summary.documents}/3</small>}</button>)}</nav></details>
        <div className="pf-ws-nav-foot"><span>{workspace.setup?.managed?'Repositorio gestionado':'Carpeta de trabajo'}</span><strong>{workspace.binding?.rootName??'Sin vincular'}</strong><small>{summary.baseline?'Referencia registrada':'Referencia pendiente'}</small></div>
      </aside>
      <div className="pf-ws-content">
      {tab==='specs'&&<ProjectDnaCards projectId={project.id} projectName={project.name} selected={searchParams.get('dna')} onSelect={openDna} onLegacy={()=>setTab('docs')}/>}
      {tab==='style'&&<StyleWorkspace project={project} coverVariant={workspace.coverVariant} onEditIdentity={()=>setEditing(true)} onOpenVisual={()=>openDna('visual')}/>}
      {tab==='branches'&&<BranchExplorer projectId={project.id} covers={workspace.galleryCovers} deliveries={workspace.deliveries} disabled={importBusy} onBuild={id=>setTab('versions',id)} onGit={()=>setTab('git')}/>}
      {tab==='calendar'&&<BuildCalendar deliveries={workspace.deliveries} onBuild={id=>setTab('versions',id)}/>}
      {tab==="playground"&&!creativeImport&&<CreativeWorkspace key={project.id} projectId={project.id} workspace={workspace} deliveryId={deliveryId} onOpen={setTab} onImport={()=>setImportOpen(true)}/>}
      {workspace.setup&&!workspace.setup.managed&&tab==="docs"&&<section className="pf-context-setup" aria-label="Preparación del proyecto">
        <div><FileText size={19}/><strong>Contexto inicial · {contextCount(workspace)}/3</strong><small>{contextReady?"Revisado por el usuario":"Preparación pendiente"} · {workspace.setup.origin==='new'?"Desde cero":"Proyecto existente"} · {workspace.setup.technologies.join(', ')||"Tecnologías por definir"}</small></div>
        <div>{contextDocuments.map(d=><span className="pf-context-item" key={d.key}>{hasDocument(workspace[d.key])?<CheckCircle size={15}/>:<Circle size={15}/>} {d.name}</span>)}</div>
        <div><button type="button" onClick={()=>setTab('docs')}>Editar documentos</button><button type="button" disabled={contextReady||contextCount(workspace)!==3} onClick={()=>{if(window.confirm('¿Confirmas que revisaste el contenido de los tres documentos maestros?'))updateWorkspace(project.id,w=>w.setup?{...w,setup:{...w.setup,reviewedAt:new Date().toISOString()}}:w);}}>Confirmar contexto</button>{project.status==='planning'&&<button type="button" disabled={!contextReady&&!workspace.setup?.managed} onClick={()=>updateProject(project.id,{status:'active'})}>Activar proyecto</button>}</div>
      </section>}
      {tab==="overview"&&<><SoulPanel key={project.id} projectId={project.id} name={project.name} workspace={workspace}/><NestedProjectsPanel parentId={project.id} disabled={importBusy||deleteBusy}/>{nestedHold&&<section className="sf-card pf-ws-card" role="status"><h3>Workspace temporalmente protegido</h3><p>Este proyecto contiene módulos registrados. La aplicación y las mutaciones Git generales permanecen cerradas; la consulta Git es de solo lectura. La ejecución independiente requiere autorización nativa específica. El registro no protege escrituras externas a Glass.</p></section>}{nestedHold&&workspace.binding?.handleId?.startsWith('agent:')&&<details className="sf-card pf-ws-card"><summary>Git Workspace · solo lectura</summary><GitIntegration key={workspace.binding.handleId} projectId={project.id} readOnly/></details>}{nestedHold&&workspace.binding?.handleId?.startsWith('agent:')&&<ScopedRuntimePanel key={workspace.binding.handleId} repositoryProjectId={project.id} projectId={project.id} repositoryHandle={workspace.binding.handleId} relativePath=""/>}<ProjectRoadmapOverview projectId={project.id} onOpenSpec={openDna}/>{!nestedHold&&<WorkspaceOverview workspace={workspace} onOpen={setTab}/>}<div className="pf-workspace-grid"><section className="sf-card sf-project-detail-summary">
        <div className="sf-project-detail-top">
          <div>
            <span className="sf-muted">Progreso de tareas</span>
            <h3>{progress.percentage}%</h3>
          </div>

          <label>
            Estado
            <select
              value={project.status}
              onChange={(event) =>
                updateProject(project.id, {
                  status: event.target.value as ProjectStatus,
                })
              }
            >
              {statuses.map((status) => (
                <option
                  key={status.value}
                  value={status.value}
                  disabled={status.value==="active"&&!!workspace.setup&&!workspace.setup.managed&&!contextReady&&project.status!=="active"}
                >
                  {status.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="sf-project-progress-track">
          <div
            style={{
              width: `${progress.percentage}%`,
              background: project.color,
            }}
          />
        </div>

        <div className="sf-project-detail-stats">
          <div>
            <strong>{progress.total}</strong>
            <span>Tareas totales</span>
          </div>

          <div>
            <strong>{progress.inProgress}</strong>
            <span>En progreso</span>
          </div>

          <div>
            <strong>{progress.completed}</strong>
            <span>Completadas</span>
          </div>

          <div>
            <strong>{progress.pending}</strong>
            <span>Pendientes</span>
          </div>
        </div>

        {project.dueDate && (
          <p className="sf-muted">
            Fecha límite: {project.dueDate}
          </p>
        )}
      </section><FocusTimer key={project.id} defaultProjectId={project.id}/><section className="sf-card pf-version-path"><h3>Tiempo vinculado</h3><strong>{formatDuration(entries.filter(e=>e.projectId===project.id).reduce((a,e)=>a+e.durationSeconds,0))}</strong><p className="sf-muted">Sesiones registradas en este proyecto.</p></section><DevelopmentActivity projectId={project.id}/></div></>}
      {!nestedHold&&<><div hidden={tab!=="docs"} className="pf-ws-pane"><section className="sf-card pf-dev"><ContextStudio projectId={project.id}/></section></div>
      <div hidden={tab!=="requirements"} className="pf-ws-pane"><RequirementsRegistry projectId={project.id} onDelivery={id=>setTab("versions",id)}/></div>
      <div hidden={tab!=="capabilities"} className="pf-ws-pane"><CapabilityMap key={project.id} projectId={project.id} onRequirements={()=>setTab("requirements")}/></div>
      {tab==="coverage"&&<CoverageMatrix key={project.id} projectId={project.id} onRequirements={()=>setTab("requirements")} onTests={id=>setTab("tests",id)}/> }
      <div hidden={tab!=="files"} className="pf-ws-pane">{tab==="files"&&<FileAlignmentWorkspace projectId={project.id} workspace={workspace} onOpenFileList={()=>openDna('files')}/>}<DevelopmentPanel projectId={project.id} view="files"/></div>
      <div hidden={!creativeImport&&tab!=="versions"&&tab!=="tests"&&tab!=="develop"} className="pf-ws-pane">{creativeImport&&<button type="button" className="pf-ws-link" disabled={importBusy} onClick={()=>setImportOpen(false)}><ArrowLeft size={17}/> Volver a la aplicación</button>}<DevelopmentPanel projectId={project.id} view={creativeImport||tab==='develop'?'develop':tab==='tests'?'tests':'versions'} visible={tab==='versions'||tab==='tests'||tab==='develop'||creativeImport} creativeImport={creativeImport} onImportBusy={updateImportBusy} deliveryId={deliveryId} onDeliverySelect={selectDelivery} onOpen={setTab}/></div>
      {tab==="sense"&&<SenseDevelopment key={project.id} projectId={project.id} onOpen={setTab}/>}
      {tab==="events"&&<DevelopmentEvents key={project.id} projectId={project.id} onDelivery={id=>setTab("versions",id)}/>}
      {tab==="git"&&<><GitIntegration key={workspace.binding?.handleId??"unbound"} projectId={project.id}/><ProjectEvidence projectId={project.id}/></>}
      {tab==="tasks"&&<section className="sf-card sf-project-tasks-panel">
        <ProjectTasks
          projectId={project.id}
          goalId={project.goalId}
        />
      </section>}</>}
      </div></div>
    </div>
  );
}
