/** Catalog metadata only. A planned scope is never a native filesystem authorization. */
export interface NestedProject {
  id: string;
  parentProjectId: string;
  name: string;
  relativePath: string;
  createdAt: string;
}
export type CreateNestedProjectInput = Pick<NestedProject, 'parentProjectId'|'name'|'relativePath'>;
export interface PlannedProjectScope {
  projectId: string;
  parentProjectId: string | null;
  repositoryProjectId: string;
  buildRelativePath: string;
  executionRelativePath: string;
  gitMode: 'shared';
  authorization: 'unverified';
}
type RootProject = {id: string};
const reserved = /^(?:con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(?:\.|$)/i;

/** Conservative portable relative paths; realpath/reparse-point checks belong to the agent. */
export function normalizeNestedPath(value: string): string {
  if(typeof value !== 'string' || !value || value.length > 1024) throw Error('Ruta relativa inválida.');
  const path = value.replace(/\\/g, '/').normalize('NFC');
  for(const part of path.split('/')) {
    if(!part || part === '.' || part === '..' || part.length > 255 || /[<>:"|?*\u0000-\u001f\u007f]/.test(part) || /[. ]$/.test(part) || /^\s/.test(part) || reserved.test(part) || ['.git','node_modules'].includes(part.toLowerCase()) || part.includes('~')) throw Error('Segmento de ruta no permitido: '+part);
  }
  return path;
}
const pathKey = (path:string) => path.normalize('NFC').toLowerCase();
const overlaps = (a:string,b:string) => a===b || a.startsWith(b+'/') || b.startsWith(a+'/');
const validId = (id:unknown):id is string => typeof id==='string' && id.length>0 && id.length<=256 && !/[\u0000-\u001f]/.test(id) && !['__proto__','constructor','prototype'].includes(id);
const validName = (name:unknown):name is string => typeof name==='string' && name.trim()===name && name.length>0 && name.length<=100 && !/[\u0000-\u001f]/.test(name);

/** Validate persisted or imported metadata, including arbitrary-depth ancestry and sibling isolation. */
export function validateNestedCatalog(roots: readonly RootProject[], raw: unknown): NestedProject[] {
  if(!Array.isArray(roots) || !Array.isArray(raw)) throw Error('Catálogo de subproyectos inválido.');
  const rootIds = new Set<string>();
  for(const root of roots) {
    if(!root || !validId(root.id) || rootIds.has(root.id)) throw Error('Identidad de proyecto raíz inválida.');
    rootIds.add(root.id);
  }
  const modules = new Map<string,NestedProject>();
  const siblings = new Map<string,string[]>();
  for(const item of raw) {
    if(!item || typeof item!=='object' || !validId(item.id) || !validId(item.parentProjectId) || !validName(item.name) || typeof item.createdAt!=='string' || !Number.isFinite(Date.parse(item.createdAt)) || rootIds.has(item.id) || modules.has(item.id) || item.id===item.parentProjectId) throw Error('Identidad de subproyecto inválida.');
    if(rootIds.has(item.parentProjectId) && item.parentProjectId.startsWith('pearl-demo:')) throw Error('No se admiten módulos en proyectos de demostración.');
    if(normalizeNestedPath(item.relativePath)!==item.relativePath) throw Error('Ruta de subproyecto no canónica.');
    const key = pathKey(item.relativePath);
    const group = siblings.get(item.parentProjectId) ?? [];
    if(group.some(other=>overlaps(key,other))) throw Error('Los subproyectos hermanos no pueden solaparse.');
    group.push(key); siblings.set(item.parentProjectId,group);
    modules.set(item.id,{id:item.id,parentProjectId:item.parentProjectId,name:item.name,relativePath:item.relativePath,createdAt:item.createdAt});
  }
  // Iterative traversal: no artificial two-level limit, no recursion stack dependency.
  const verified = new Set(rootIds);
  for(const id of modules.keys()) {
    const visited = new Set<string>();
    let cursor=id;
    while(!verified.has(cursor)) {
      if(visited.has(cursor)) throw Error('Ciclo en la jerarquía de proyectos.');
      visited.add(cursor);
      const node=modules.get(cursor);
      if(!node) throw Error('El proyecto padre no existe.');
      cursor=node.parentProjectId;
    }
    for(const ancestor of visited) verified.add(ancestor);
  }
  return [...modules.values()];
}

/** Old profiles have no nestedProjects property. Malformed new data must not be silently discarded. */
export function readNestedCatalog(roots: readonly RootProject[], raw: unknown): NestedProject[] {
  if(raw===undefined) return [];
  return validateNestedCatalog(roots,raw);
}
export function registerNestedProject(roots:readonly RootProject[], current:unknown, input:CreateNestedProjectInput, id:string, createdAt:string): NestedProject[] {
  const existing=readNestedCatalog(roots,current);
  const node:NestedProject={id,parentProjectId:input.parentProjectId,name:input.name.trim(),relativePath:normalizeNestedPath(input.relativePath),createdAt};
  return validateNestedCatalog(roots,[...existing,node]);
}
export function nestedChildren(roots:readonly RootProject[], current:unknown, parentProjectId:string): NestedProject[] {
  return readNestedCatalog(roots,current).filter(p=>p.parentProjectId===parentProjectId);
}
export function plannedProjectScope(roots:readonly RootProject[], current:unknown, id:string): PlannedProjectScope {
  const catalog=readNestedCatalog(roots,current);
  const byId=new Map(catalog.map(p=>[p.id,p]));
  const parts:string[]=[];
  let cursor=id;
  while(byId.has(cursor)) { const node=byId.get(cursor)!; parts.push(node.relativePath);cursor=node.parentProjectId; }
  if(!roots.some(root=>root.id===cursor)) throw Error('Proyecto desconocido.');
  const relative=parts.reverse().join('/');
  return {projectId:id,parentProjectId:byId.get(id)?.parentProjectId??null,repositoryProjectId:cursor,buildRelativePath:relative,executionRelativePath:relative,gitMode:'shared',authorization:'unverified'};
}
export function assertNoNestedChildren(roots:readonly RootProject[],current:unknown,id:string):void {
  if(nestedChildren(roots,current,id).length) throw Error('Desvincula primero los subproyectos de este proyecto.');
}
/** Metadata unlink only; no filesystem or workspace deletion. */
export function unlinkNestedProject(roots:readonly RootProject[],current:unknown,id:string): NestedProject[] {
  const catalog=readNestedCatalog(roots,current);
  if(!catalog.some(p=>p.id===id)) throw Error('Subproyecto desconocido.');
  assertNoNestedChildren(roots,catalog,id);
  return catalog.filter(p=>p.id!==id);
}
