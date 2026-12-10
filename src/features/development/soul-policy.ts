import type {DomainReport,DomainIssue} from './change-domain';
import {SOUL_ROOT,soulPathMatches,type SoulModel} from './soul-engine';
export type AncestorSoul={id:string;prefix:string;model?:SoulModel;unavailable?:string};
/** Applies the PRE-DELIVERY Soul, not rules supplied by the incoming ZIP. */
export function soulPolicyIssues(report:DomainReport,own:SoulModel,ancestors:readonly AncestorSoul[]):DomainIssue[]{
 const issues:DomainIssue[]=[];const add=(code:string,message:string,path?:string)=>issues.push({code,message,...(path?{path}:{})});const d=report.domain.domain,m=report.manifest.manifest;
 for(const i of own.issues)add('soul-invalid',`${i.file}: ${i.message}`);
 if(own.identity&&((d&&d.projectId!==own.identity.projectId)||(m&&m.projectId!==own.identity.projectId)))add('soul-identity','La entrega no corresponde a la identidad persistente de Soul.');
 if(own.roadmap&&d){const build=own.roadmap.find(b=>b.id===d.buildId);if(!build)add('soul-roadmap','Build no registrada en el roadmap.');else{if(build.version.replace(/^v/i,'')!==d.targetVersion.replace(/^v/i,''))add('soul-roadmap-version','Versión distinta al roadmap.');if(build.domain!==d.primaryDomain)add('soul-roadmap-domain','Dominio principal distinto al roadmap.');for(const f of d.targetFeatures)if(!build.featureIds.includes(f))add('soul-roadmap-feature','Feature fuera del objetivo registrado: '+f);}}
 if(own.features&&m){const known=new Set(own.features.map(f=>f.id)),added=new Set(m.features.added);for(const f of new Set([...Object.values(m.features).flat(),...m.entries.flatMap(e=>e.features)])){if(!known.has(f)&&!added.has(f))add('soul-feature','Feature desconocida: '+f);if(known.has(f)&&added.has(f))add('soul-feature-duplicate','Feature ya registrada como nueva: '+f);}}
 if(own.mapping&&d){const allowed=new Set([d.primaryDomain,...d.secondaryDomains]);for(const domain of allowed)if(!own.mapping.domains.some(x=>x.id===domain))add('soul-domain','Dominio no registrado en Soul: '+domain);}
 for(const a of ancestors){if(a.unavailable)add('soul-ancestor-unavailable',`${a.id}: ${a.unavailable}`);for(const i of a.model?.issues??[])if(i.file==='architecture-alignments.md')add('soul-ancestor-map',`${a.id}: ${i.message}`);}
 for(const f of report.files){if(f.kind!=='added'&&f.kind!=='modified')continue;
  if(own.mapping?.protectedPaths.some(p=>soulPathMatches(f.path,p)))add('soul-protected','Ruta protegida por Soul.',f.path);
  for(const a of ancestors)if(a.model?.mapping?.protectedPaths.some(p=>soulPathMatches(`${a.prefix}/${f.path}`,p)))add('soul-inherited-protected',`Ruta protegida por el ancestro ${a.id}.`,f.path);
  if(!own.mapping||!d||f.status==='metadata'||f.path.startsWith(SOUL_ROOT))continue;
  const matched=own.mapping.domains.filter(x=>x.paths.some(p=>soulPathMatches(f.path,p))),domains=matched.map(x=>x.id),allowed=[d.primaryDomain,...d.secondaryDomains];
  const flags={architecture:'modifyArchitecture',branding:'modifyBranding',navigation:'modifyNavigation',dependencies:'modifyDependencies'} as const;for(const x of matched)if(x.alignment&&x.alignment!=='functional'&&!d.permissions[flags[x.alignment]])add('soul-alignment',`Alineamiento protegido: ${x.alignment}.`,f.path);
  if(!domains.length)add('soul-unmapped','Ruta sin dominio registrado.',f.path);else if(domains.some(x=>!allowed.includes(x)))add('soul-domain-path','Ruta relacionada con un dominio no autorizado: '+domains.filter(x=>!allowed.includes(x)).join(', '),f.path);
 }
 return issues;
}
/** Existing IDs are never silently removed from the inventory; deprecate rather than recycle. */
export function soulTransitionIssues(before:SoulModel,after:SoulModel):DomainIssue[]{
 const issues:DomainIssue[]=[];for(const i of after.issues)issues.push({code:'soul-incoming-invalid',path:SOUL_ROOT+i.file,message:i.message});
 if(before.identity&&after.identity&&before.identity.projectId!==after.identity.projectId)issues.push({code:'soul-identity-change',path:SOUL_ROOT+'identity.json',message:'Se modifica la identidad persistente del proyecto.'});
 if(before.features&&after.features){const ids=new Set(after.features.map(f=>f.id));for(const f of before.features)if(!ids.has(f.id))issues.push({code:'soul-feature-id-removed',path:SOUL_ROOT+'n-features.csv',message:`ID retirado: ${f.id}. Conserva el ID con estado deprecated.`});}
 if(before.roadmap&&after.roadmap){const ids=new Set(after.roadmap.map(b=>b.id));for(const b of before.roadmap)if(!ids.has(b.id))issues.push({code:'soul-build-id-removed',path:SOUL_ROOT+'build-roadmap.csv',message:`ID de build retirado: ${b.id}. Conserva el ID con estado deprecated.`});}
 return issues;
}
