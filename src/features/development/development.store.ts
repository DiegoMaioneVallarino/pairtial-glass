import type {ContextDispatch} from './development-events';
import type {ProtocolReceipt} from './delivery-protocol';
import type {Capability} from './capability-map';
import type {Requirement} from './requirements-registry';
import type {TestCase,DeliveryTestPlan} from './test-center';
import type {ResolutionRecord} from './conflict-resolver';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { GitCommit } from '../pearl/pearl-data';
import type { FileRecord, Change } from './archive';
import { contextDocuments } from './context-setup';
import { appendContextHistory } from './context-history';
import type { ContextHistory, RevisionInput } from './context-history';
import type { WorkspaceBinding } from './workspace-policy';
import type { ProjectSetup } from './context-setup';
export type CheckStatus = 'pending' | 'passed' | 'failed';
export interface Check { name: string; status: CheckStatus; evidence: string }
export interface Delivery { commitWorkflow?:import('./commit-workflow').DeliveryCommit; chainGitReceipt?:import('./chain-git').ChainGitReceipt; gitReceipts?:import('./build-git').BuildGitReceipt[]; releases?:import('./automatic-versioning').ReleaseReceipt[]; userTests?:import('./user-test').UserTestSession[]; diagnosisReceipt?:import('./diagnosis').DiagnosisReceipt; automaticTests?:import('./automatic-tests').AutomaticTestRecord[]; protocol?:ProtocolReceipt; testPlan?:DeliveryTestPlan; resolution?:{decisions:ResolutionRecord[];snapshotId:string}; applyReceipt?:{id:string;backupName:string;backupSnapshotId:string;completedAt:string}; id: string; versionId?:string; attempt?:number; parentDeliveryId?:string|null; parentRestoreId?:string; parentVersionId?:string|null; abandonedAt?:string; abandonReason?:string; snapshotId?:string; version: string; intention: string; archive: string; sourceKind?: 'zip'|'folder'|'files'; destinationPrefix?: string; strippedLevels?:number; full?: boolean; excludedCount?:number; createdAt: string; changes: Change[]; appliedAt: string | null; verifiedAt: string | null; checks: Check[] }
export interface Workspace { historicalRecoveries?:{target:string;head:string;transactionId:string;backupSnapshotId:string;resultSnapshotId:string;at:string;paths:string[]}[]; discipline?:import('./change-domain').DevelopmentMode; domainApprovals?:import('./change-domain').DomainApproval[]; domainAudit?:{chainId:string;rootId:string;snapshotId:string;decision:import('./change-domain').DomainDecision;at:string}[]; scopedPending?:{deliveryId:string;sourceSnapshotId:string;backupSnapshotId:string}; chainRun?:import('./chain-runner').ChainRun; experimentOrigin?:import('./experiment-domain').ExperimentOrigin; galleryCovers?:Record<string,string>; agentSessions?:import('./agent-development').AgentSession[]; contextDispatches?:ContextDispatch[]; capabilities?:Capability[]; requirements?:Requirement[]; testCatalog?:TestCase[]; lastRestore?:{id:string;sourceId:string;verifiedAt:string}; referenceNeedsReview?:boolean; binding?: WorkspaceBinding; contextHistory?: ContextHistory; setup?: ProjectSetup; commits?: GitCommit[]; coverVariant?: number; specification: string; architecture: string; master: string; baseline: FileRecord[]; deliveries: Delivery[] }
export const emptyWorkspace: Workspace = { specification:'', architecture:'', master:'', baseline:[], deliveries:[] };
interface State { projects: Record<string,Workspace>; update: (id:string, fn:(w:Workspace)=>Workspace, revision?:RevisionInput)=>void }
export const useDevelopmentStore=create<State>()(persist(set=>({projects:{},update:(id,fn,revision)=>set(s=>({projects:{...s.projects,[id]:updatedWorkspace(s.projects[id]??emptyWorkspace,fn,revision)}}))}),{name:'pairtial-development-v1'}));

/** A document edit invalidates a prior review, not the project or its history. */
export function updatedWorkspace(previous:Workspace,fn:(w:Workspace)=>Workspace,revision?:RevisionInput):Workspace {
 const candidate=fn(previous);
 const history=appendContextHistory(previous,candidate,previous.contextHistory,revision);
 const next={...candidate,contextHistory:history};
 if(previous.setup?.reviewedAt && next.setup && contextDocuments.some(d=>previous[d.key]!==next[d.key])) return {...next,setup:{...next.setup,reviewedAt:null}};
 return next;
}
