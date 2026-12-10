import {isPendingDelivery,latestActiveDelivery,latestAppliedDelivery} from './version-history';
import type { Workspace, Delivery } from './development.store';
import { contextCount, isContextReady } from './context-setup';
import { hasBaseline } from './workspace-policy';
export const workspaceTabs = ['playground','overview','develop','versions','docs','requirements','capabilities','coverage','files','tests','tasks','git','events','sense','specs','style','branches','calendar'] as const;
export type WorkspaceTab = typeof workspaceTabs[number];
export function readWorkspaceTab(value: string | null): WorkspaceTab {
 return value===null?'overview':workspaceTabs.find(tab=>tab===value)??'playground';
}
export function resolveDelivery(deliveries: readonly Delivery[], id?: string|null): Delivery|undefined {
 return deliveries.find(d=>d.id===id)??deliveries[deliveries.length-1];
}
export function deliveryState(d:Delivery): 'received'|'applied'|'failed'|'verified'|'abandoned' {
 if(d.abandonedAt)return 'abandoned';
 if(!d.appliedAt)return 'received';
 if(d.checks.some(c=>c.status==='failed'))return 'failed';
 return d.verifiedAt?'verified':'applied';
}
export function workspaceSummary(w: Workspace) {
 const latest=resolveDelivery(w.deliveries);
 const applied=latestAppliedDelivery(w.deliveries);
 const verified=[...w.deliveries].reverse().find(d=>deliveryState(d)==='verified');
 const pending=w.deliveries.find(isPendingDelivery);
 const active=latestActiveDelivery(w.deliveries);
 const restored=!!w.lastRestore&&(!applied?.appliedAt||w.lastRestore.verifiedAt>applied.appliedAt);
 const checks=active?.checks??[];
 const contextBlocked=!!w.setup&&!isContextReady(w);
 const next:WorkspaceTab=pending?'versions':(!hasBaseline(w)||w.referenceNeedsReview)?'files':!restored&&active&&deliveryState(active)!=='verified'?'tests':'develop';
 return {latest,active,applied,verified,pending,checks,contextBlocked,next,documents:contextCount(w),baseline:hasBaseline(w),passed:checks.filter(c=>c.status==='passed').length,failed:checks.filter(c=>c.status==='failed').length};
}
