const assert=require('node:assert/strict'),fs=require('node:fs'),ts=require('typescript');require.extensions['.ts']=(m,f)=>m._compile(ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,f);
const M=require('../src/features/development/chain-commit-messages.ts');
const rows=[16,17,18].map(i=>({snapshotId:'s'+i,version:'v0.0.'+i}));
assert.deepEqual({...M.parseArchivedCommitMessages('"first","second","third"',rows,1)},{s16:'first',s17:'second',s18:'third'});
assert.deepEqual({...M.parseArchivedCommitMessages('"second","third"',rows,1)},{s17:'second',s18:'third'});
assert.deepEqual({...M.resolveArchivedCommitMessages(rows,'file','{"v0.0.17":"second","v0.0.18":"third"}',{s18:'edited'},1)},{s17:'second',s18:'edited'});
assert.throws(()=>M.parseArchivedCommitMessages('"second","third"',rows,0));assert.throws(()=>M.parseArchivedCommitMessages('"one"',rows,1));
console.log('PASS archived continuation accepts original sheet or remaining suffix without shifting messages; wrong counts still rejected.');
