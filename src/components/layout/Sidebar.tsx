import { DemoControl } from '../../features/pearl/DemoControl';
import { useProjectsStore } from '../../features/projects/projects.store';
import { NavLink, useLocation } from "react-router-dom";
import { House, Compass, Network, CalendarDays, Target, FolderKanban, Heart, Wallet, GraduationCap, ChartNoAxesCombined, ListTodo, Flame, Trophy, CalendarClock, Ellipsis,Plus,PackagePlus,BrainCircuit } from "lucide-react";
import "./Sidebar.css";
import { PearlArt } from "../../features/pearl/PearlArt";
const navigation = [
 {label:"Centro de operaciones",path:"/",icon:House},
 {label:"Agenda",path:"/calendar",icon:CalendarDays},
 {label:"Proyectos",path:"/projects",icon:FolderKanban},
 {label:"Discovery",path:"/discovery",icon:Compass},
 {label:"Explorador de datos",path:"/statistics",icon:ChartNoAxesCombined},
];
const secondary=[
 {label:"Intelligence Center",path:"/intelligence",icon:BrainCircuit},
 {label:"Planificador",path:"/planner",icon:CalendarClock},
 {label:"Objetivos",path:"/goals",icon:Target},
 {label:"Tareas",path:"/tasks",icon:ListTodo},
 {label:"Mi progreso",path:"/progress",icon:Trophy},
 {label:"Hábitos",path:"/habits",icon:Heart},
 {label:"Acciones",path:"/activity-explorer",icon:Network},
 {label:"Finanzas",path:"/finances",icon:Wallet},
 {label:"Academia",path:"/academy",icon:GraduationCap},
];
export function Sidebar(){const path=useLocation().pathname;const projects=useProjectsStore(s=>s.projects);return <aside className="sf-sidebar">
 <PearlArt className="pf-sidebar-art" landscape="ribbon"/>
 <div className="sf-brand"><div className="sf-brand-icon"><Flame size={24}/></div><span>Pairtial Glass</span></div>
 <details className="pf-quick-delivery"><summary title="Añadir avances de código"><PackagePlus size={19}/><span>Añadir avance</span></summary><div className="pf-quick-projects"><strong>Selecciona un proyecto</strong>{projects.map(p=><NavLink key={p.id} to={`/projects/${p.id}?tab=develop`} onClick={e=>e.currentTarget.closest("details")?.removeAttribute("open")}><Plus size={14}/><span>{p.name}</span></NavLink>)}{!projects.length&&<NavLink to="/projects">Crear proyecto</NavLink>}</div></details>
 <nav className="sf-navigation" aria-label="Principal">{navigation.map(({label,path,icon:Icon})=><NavLink key={path} to={path} end={path==='/'} title={label} className={({isActive})=>`sf-nav-item ${isActive?'active':''}`}><Icon size={19}/><span>{label}</span></NavLink>)}</nav>
 <div className="sf-sidebar-bottom"><details className="pf-secondary-nav"><summary title="Más herramientas"><Ellipsis size={18}/><span>Más herramientas</span></summary><nav aria-label="Herramientas adicionales">{secondary.map(({label,path,icon:Icon})=><NavLink key={path} to={path} title={label} className={({isActive})=>`sf-nav-item ${isActive?'active':''}`}><Icon size={16}/><span>{label}</span></NavLink>)}<DemoControl initialize={path==='/'}/></nav></details><a className="pf-version" href="/profile-transfer" title="Exportar o importar datos locales">Transferir datos</a><span className="pf-version">v0.40.34.2</span></div>
 </aside>}
