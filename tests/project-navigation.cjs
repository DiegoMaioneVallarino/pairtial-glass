const assert=require('node:assert/strict'),fs=require('node:fs'),ts=require('typescript');
require.extensions['.ts']=(mod,file)=>mod._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,file);
const {workspaceTabs,readWorkspaceTab}=require('../src/features/development/workspace-view.ts');
const source=fs.readFileSync('src/pages/ProjectDetailPage.tsx','utf8');
const primary=['overview','specs','style','files','versions','branches','tests','calendar','playground','git'];
const legacy=['develop','docs','requirements','capabilities','coverage','tasks','events','sense'];
assert.deepEqual([...workspaceTabs].sort(),[...primary,...legacy].sort());
for(const tab of [...primary,...legacy]){assert.equal(readWorkspaceTab(tab),tab);assert.equal((source.match(new RegExp('\\["'+tab+'","','g'))||[]).length,1);}
assert.equal(readWorkspaceTab(null),'overview');assert.equal(readWorkspaceTab('unknown'),'playground');
assert.ok(source.indexOf('["overview","Dashboard"')<source.indexOf('["specs","Specs"'));
assert.ok(source.includes('disabled={importBusy}'));assert.ok(source.includes('if(importBusyRef.current||nestedHold)return'));
assert.ok(source.includes('<BuildCalendar deliveries={workspace.deliveries}')); assert.ok(source.includes('<GitIntegration key='));
console.log('PASS project navigation: all 18 destinations unique, existing URL compatibility, import guard and explicit future surfaces (static/domain)');
