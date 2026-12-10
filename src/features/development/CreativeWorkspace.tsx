import {HumanBuildVerifier} from './HumanBuildVerifier';
import {useEffect,useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {Monitor,Play,Package,Plus,GitBranch,FlaskConical,Image,ArrowLeft,Save} from 'lucide-react';
import type {Workspace} from './development.store';
import type {WorkspaceTab} from './workspace-view';
import {deliveryState} from './workspace-view';
import {deliveryLabel} from './version-history';
import {creativeSelection} from './creative-workspace';
import {listEvidence,readEvidence} from './evidence-manager';
import {desktopBridge} from '../desktop/bridge';
import {initialViewerTarget} from '../projects/creation-entry';
import {hasPreparedLaunch} from './build-preparation';
import {ApplicationViewer} from './ApplicationViewer';
import {ExperimentLab} from './ExperimentLab';
import {SaveSlots} from './SaveSlots';
import {BuildGallery} from './BuildGallery';
import {galleryCaptures} from './build-gallery';
import {FeedbackPackage} from './FeedbackPackage';
import {IdeaBoard} from './IdeaBoard';
import {VisualFeedback} from './VisualFeedback';
import {UserTestStudio} from './UserTestStudio';
const labels={received:'Recibida',applied:'Aplicada',verified:'Validación registrada',failed:'Pruebas fallidas',abandoned:'Descartada'};
export function CreativeWorkspace({projectId,workspace,deliveryId,onOpen,onImport}:{projectId:string;workspace:Workspace;deliveryId:string|null;onOpen:(tab:WorkspaceTab,id?:string)=>void;onImport:()=>void}){
 const navigate=useNavigate();const onReturnOrigin=(id:string)=>navigate(`/projects/${id}?tab=playground`);
 const {selected,current,canTest,restored}=creativeSelection(workspace,deliveryId);
 const [viewer,setViewer]=useState(!selected||!!selected&&hasPreparedLaunch(projectId,selected.id)),[evidenceRevision,setEvidenceRevision]=useState(0);
 const handle=workspace.binding?.handleId;let initial=false;if(handle&&!selected)try{initial=initialViewerTarget(workspace,handle);}catch{/* reference unavailable */}const canView=!!desktopBridge()&&!!handle?.startsWith('agent:')&&(current&&!!selected||initial);
 useEffect(()=>{setViewer(initial||!!selected&&hasPreparedLaunch(projectId,selected.id));},[projectId,selected?.id,handle,current,initial]);
 const [ideas,setIdeas]=useState(false),[pack,setPack]=useState(false);
 const [gallery,setGallery]=useState(false),[slots,setSlots]=useState(false),[lab,setLab]=useState(false);
 const [feedback,setFeedback]=useState<{deliveryId:string;captureId?:string}|null>(null);
 const [testing,setTesting]=useState(false),[captures,setCaptures]=useState<Record<string,string>>({});
 useEffect(()=>{let disposed=false;const urls:Record<string,string>={};setCaptures({});void(async()=>{try{const rows=await listEvidence(projectId);for(const r of workspace.deliveries.flatMap(d=>galleryCaptures(projectId,d.id,rows,workspace.galleryCovers?.[d.id]))){if(disposed)break;if(r.kind!=='screenshot'||r.preview!=='image'||urls[r.deliveryId]||!workspace.deliveries.some(d=>d.id===r.deliveryId))continue;try{const b=await readEvidence(r);if(disposed)break;if(b)urls[r.deliveryId]=URL.createObjectURL(b);}catch{/* unavailable evidence is not a screenshot */}}if(!disposed)setCaptures({...urls});}catch{/* no evidence available */}})();return()=>{disposed=true;Object.values(urls).forEach(URL.revokeObjectURL);};},[projectId,workspace.deliveries,workspace.galleryCovers,evidenceRevision,gallery]);
 const capture=selected?captures[selected.id]:undefined;
 if(pack)return <FeedbackPackage key={projectId} projectId={projectId} workspace={workspace} deliveryId={selected?.id} onBack={()=>setPack(false)}/>;
 if(ideas)return <IdeaBoard key={projectId} projectId={projectId} onBack={()=>setIdeas(false)}/>;
 if(feedback&&feedback.deliveryId===selected?.id)return <VisualFeedback key={JSON.stringify([projectId,feedback.deliveryId])} projectId={projectId} deliveryId={feedback.deliveryId} initialId={feedback.captureId} onBack={()=>{setFeedback(null);setEvidenceRevision(x=>x+1);setViewer(canView);}}/>;
 if(lab)return <ExperimentLab key={projectId} projectId={projectId} onBack={()=>setLab(false)} onSlots={()=>{setLab(false);setSlots(true);}}/>;
 if(slots)return <SaveSlots key={projectId} projectId={projectId} onBack={()=>setSlots(false)}/>;
 if(gallery)return <BuildGallery projectId={projectId} workspace={workspace} initialId={selected?.id} onBack={()=>setGallery(false)} onExplore={id=>{setGallery(false);onOpen('versions',id);}}/>;
 if(testing&&canTest&&selected)return <div className="pf-creative-stage"><button className="pf-ws-link" onClick={()=>setTesting(false)}><ArrowLeft size={16}/> Volver al espacio creativo</button><UserTestStudio key={selected.id} projectId={projectId} deliveryId={selected.id} onBack={()=>setTesting(false)} onExit={()=>setTesting(false)} creative/></div>;
 return <div className="pf-creative-stage">
 {workspace.experimentOrigin&&<button className="pf-ws-link" onClick={()=>onReturnOrigin(workspace.experimentOrigin!.projectId)}><ArrowLeft size={18}/> Proyecto de origen</button>}
 <section className="sf-card pf-creative-canvas">
 <header><div><Monitor size={18}/><strong>{selected?deliveryLabel(workspace.deliveries,selected):'Tu aplicación'}</strong></div><small>{selected?(current?'Referencia actual':'Registro histórico o pendiente'):'Sin entregas'}</small></header>
 <HumanBuildVerifier projectId={projectId} delivery={selected} current={current} live={viewer&&canView} onTests={selected?()=>onOpen('tests',selected.id):undefined}>
 {viewer&&canView&&handle?<ApplicationViewer key={selected?.id??'initial'} projectId={projectId} deliveryId={selected?.id??null} handle={handle} onCapture={()=>setEvidenceRevision(x=>x+1)} onClose={()=>setViewer(false)} onAnnotate={selected?id=>{setViewer(false);setFeedback({deliveryId:selected.id,captureId:id});}:undefined}/>:<div className="pf-creative-surface">{capture?<><img src={capture} alt={`Captura guardada de ${selected?.version}`}/><span className="pf-creative-capture-label">Captura guardada · no es ejecución en vivo</span></>:<div className="pf-creative-empty"><Monitor size={54}/><h3>{selected?'Explora tu aplicación':'Tu próxima build empieza aquí'}</h3><p>{selected?(restored?'Se restauró una referencia; esta entrega no identifica el contenido actual.':current?'Abre la prueba de la aplicación cuando esté disponible.':'Puedes explorar esta entrega sin modificar la versión actual.'):'Incorpora una entrega o vincula el proyecto para comenzar.'}</p></div>}</div>}
 </HumanBuildVerifier>
 <div className="pf-creative-actions">
 {canView&&!viewer&&<button className="pf-ws-primary" onClick={()=>setViewer(true)}><Play size={23}/> Abrir visualizador</button>}
 {selected&&(canTest?<button className="pf-ws-primary" onClick={()=>{setViewer(false);setTesting(true);}}><Play size={23}/> Evaluar aplicación</button>:<button className="pf-ws-primary" onClick={()=>onOpen(current?'tests':'versions',selected.id)}>{current?<FlaskConical size={23}/>:<Package size={23}/>} {current?'Preparar prueba':'Explorar entrega'}</button>)}
 {!selected&&<button className="pf-ws-primary" onClick={()=>workspace.binding?onImport():onOpen('files')}><Plus size={23}/> {workspace.binding?'Incorporar build':'Vincular proyecto'}</button>}
 {selected&&<button className="pf-creative-tool" onClick={()=>{setViewer(false);setFeedback({deliveryId:selected.id});}}><Image size={20}/> Visual Feedback</button>}
 <button className="pf-creative-tool" onClick={()=>{setViewer(false);setIdeas(true);}}><Image size={20}/> Idea Board</button>
 <button className="pf-creative-tool" onClick={()=>{setViewer(false);setPack(true);}}><Package size={20}/> Feedback Package</button>
 <button className="pf-creative-tool" onClick={()=>onOpen('git')}><GitBranch size={20}/> Git y evidencias</button>
 </div></section>
 <section className="pf-creative-history"><header><h3>Versiones</h3><div className="pf-creative-actions"><button className="pf-ws-link" onClick={()=>{setViewer(false);setGallery(true);}}><Image size={18}/> Build Gallery</button><button className="pf-ws-link" onClick={()=>{setViewer(false);setSlots(true);}}><Save size={18}/> Save Slots</button><button className="pf-ws-link" onClick={()=>{setViewer(false);setLab(true);}}><FlaskConical size={18}/> Experiment Lab</button><button className="pf-ws-link" onClick={()=>onOpen('versions',selected?.id)}>Historial completo</button></div></header><div className="pf-creative-strip">
 {[...workspace.deliveries].reverse().map(d=><button type="button" key={d.id} className="pf-creative-build" aria-pressed={selected?.id===d.id} onClick={()=>{setTesting(false);setViewer(false);onOpen('playground',d.id);}}><span className="pf-creative-thumb">{captures[d.id]?<img src={captures[d.id]} alt="Captura guardada"/>:<Image size={28}/>}</span><strong>{deliveryLabel(workspace.deliveries,d)}</strong><small>{labels[deliveryState(d)]}</small></button>)}
 <button type="button" className="pf-creative-build pf-creative-add" onClick={onImport}><span className="pf-creative-thumb"><Plus size={32}/></span><strong>Nueva build</strong><small>Incorporar ZIP</small></button>
 </div></section></div>;
}
