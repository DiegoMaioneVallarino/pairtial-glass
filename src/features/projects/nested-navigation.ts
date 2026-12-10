import {readNestedCatalog,plannedProjectScope} from './nested-projects';
import type {NestedProject} from './nested-projects';
import type {Project} from './projects.types';

export function projectDashboardUrl(rootId:string){return `/projects/${encodeURIComponent(rootId)}?tab=overview`;}
export function moduleDashboardUrl(rootId:string,moduleId:string){return `/projects/${encodeURIComponent(rootId)}/modules/${encodeURIComponent(moduleId)}`;}
/** A deep link must identify the actual shared repository; no root is inferred from an unrelated URL. */
export function nestedDashboard(roots:readonly Project[],raw:unknown,rootId:string,moduleId:string){
 const catalog=readNestedCatalog(roots,raw),root=roots.find(p=>p.id===rootId),byId=new Map(catalog.map(p=>[p.id,p]));
 const node=byId.get(moduleId);if(!root||!node)return null;
 const scope=plannedProjectScope(roots,catalog,moduleId);if(scope.repositoryProjectId!==rootId)return null;
 const ancestors:NestedProject[]=[];let cursor=node.parentProjectId;
 while(cursor!==rootId){const parent=byId.get(cursor)!;ancestors.push(parent);cursor=parent.parentProjectId;}
 ancestors.reverse();
 return {root,node,scope,ancestors,children:catalog.filter(p=>p.parentProjectId===node.id),parentUrl:ancestors.length?moduleDashboardUrl(rootId,ancestors.at(-1)!.id):projectDashboardUrl(rootId)};
}
export function rootHasNestedProjects(roots:readonly Project[],raw:unknown,rootId:string){return readNestedCatalog(roots,raw).some(p=>p.parentProjectId===rootId);}
