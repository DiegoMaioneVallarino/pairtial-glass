export function validateCommitMessage(value:unknown,version:string):string{
 if(typeof value!=='string'||!value.trim()||value.length>1000||/[\x00-\x08\x0b-\x1f\x7f]/.test(value))throw Error('Mensaje inválido o ausente: '+version);
 return value.trim();
}
/** Import commit descriptions only; never execute contents. */
export function parseCommitMessages(text:string,rows:readonly {version:string;snapshotId:string}[]):Record<string,string>{
 if(text.length>200000)throw Error('Archivo demasiado grande.');
 const source=text.replace(/^\uFEFF/,'').trim();
 let data:unknown;
 try {
  // A plain sheet is a JSON string list without brackets; allow one final comma.
  if(source.startsWith('"'))data=JSON.parse('['+source.replace(/,\s*$/,'')+']');
  else if(source.startsWith('['))data=JSON.parse(source.replace(/,\s*\]$/,']'));
  else data=JSON.parse(source);
 } catch {throw Error('Formato inválido: usa mensajes entre comillas dobles separados por comas, una lista JSON o un objeto por versión.');}
 if(Array.isArray(data)){
  if(data.length!==rows.length)throw Error(`Se esperaban ${rows.length} commits para ${rows.length} builds; se encontraron ${data.length}.`);
  const result:Record<string,string>=Object.create(null);
  for(let i=0;i<rows.length;i++){const row=rows[i];result[row.snapshotId]=validateCommitMessage(data[i],`build ${i+1} (${row.version})`);}
  return result;
 }
 if(!data||typeof data!=='object')throw Error('Se esperaba una lista de mensajes o un objeto JSON por versión.');
 const entries=new Map(Object.entries(data));const result:Record<string,string>=Object.create(null);
 for(const row of rows){const value=entries.get(row.version);result[row.snapshotId]=validateCommitMessage(value,row.version);entries.delete(row.version);}
 if(entries.size)throw Error('El archivo contiene versiones ajenas a esta cadena.');return result;
}

export type CommitMessageMode='version'|'file'|'detailed';
export type MessageRow={version:string;snapshotId:string};
/** Resolve a fresh snapshot of user choices before any side effect. Manual edits override the selected base. */
export function resolveCommitMessages(rows:readonly MessageRow[],mode:CommitMessageMode,text:string,edits:Readonly<Record<string,string>>):Record<string,string>{
 const result:Record<string,string>=mode==='file'?parseCommitMessages(text,rows):Object.create(null);
 for(const row of rows){if(Object.prototype.hasOwnProperty.call(edits,row.snapshotId))result[row.snapshotId]=validateCommitMessage(edits[row.snapshotId],row.version);}
 return result;
}

/** A resumed archive accepts either the original complete sheet or just the remaining suffix. */
export function parseArchivedCommitMessages(text:string,rows:readonly MessageRow[],startIndex=0):Record<string,string>{
 try{return parseCommitMessages(text,rows);}catch(e){if(startIndex>0&&startIndex<rows.length)return parseCommitMessages(text,rows.slice(startIndex));throw e;}
}
export function resolveArchivedCommitMessages(rows:readonly MessageRow[],mode:CommitMessageMode,text:string,edits:Readonly<Record<string,string>>,startIndex=0):Record<string,string>{
 if(mode!=='file')return resolveCommitMessages(rows,mode,text,edits);
 const result=parseArchivedCommitMessages(text,rows,startIndex);
 for(const row of rows){if(Object.prototype.hasOwnProperty.call(edits,row.snapshotId))result[row.snapshotId]=validateCommitMessage(edits[row.snapshotId],row.version);}
 return result;
}

/** Archived per-ZIP messages are the default, but explicit modes and edits can override them. */
export type ComposerMessageMode=CommitMessageMode|'metadata';
export function resolveComposerMessages(rows:readonly MessageRow[],mode:ComposerMessageMode,text:string,edits:Readonly<Record<string,string>>,defaults:Readonly<Record<string,string>>,startIndex=0){
 if(mode!=='metadata')return resolveArchivedCommitMessages(rows,mode,text,edits,startIndex);
 const base:Record<string,string>=Object.create(null);for(const row of rows){if(Object.prototype.hasOwnProperty.call(defaults,row.snapshotId))base[row.snapshotId]=defaults[row.snapshotId];}
 return resolveCommitMessages(rows,'version','',{...base,...edits});
}
