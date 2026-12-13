// Exercise the built CommonJS plugin with a minimal Obsidian host and synthetic transport.
const Module=require('node:module'),assert=require('node:assert/strict');
const load=Module._load,controls={},output=[];
class TFile{constructor(){this.extension='md';this.name='Alpha.md';this.path='Alpha.md'}}
class TFolder{}
class UI{
 empty(){} createEl(tag,opt){if(opt)output.push(opt.text);return new UI()}createDiv(){return new UI()}
}
class Modal{constructor(){this.contentEl=new UI()} open(){this.onOpen()}}
class Setting{
 setName(x){this.name=x;return this}
 addText(f){f({onChange:g=>controls[this.name]=g});return this}
 addDropdown(f){const d={addOption:()=>d,setValue:()=>d,onChange:g=>controls[this.name]=g};f(d);return this}
 addButton(f){const b={setButtonText:()=>b,setDisabled:()=>b,onClick:g=>controls.run=g};f(b);return this}
}
const file=new TFile();
class Plugin{
 constructor(){this.app={vault:{getAllLoadedFiles:()=>[file],getAbstractFileByPath:()=>file,read:async()=>'Alpha chose SQLite.'},metadataCache:{getFileCache:()=>({})}};this.commands={}}
 async loadData(){return {model:'deepseek-flash',openaiApiKey:'fixture',llmBaseUrl:'https://demo.invalid/'}}
 addCommand(c){this.commands[c.id]=c.callback} addSettingTab(){}
}
Module._load=function(x,...a){return x==='obsidian'?{TFile,TFolder,Plugin,Modal,Setting,PluginSettingTab:class{}}:load.call(this,x,...a)};
const P=require('../main.js').default;Module._load=load;
global.fetch=async(url,o)=>{
 assert.equal(url,'https://demo.invalid/');assert(JSON.parse(o.body).messages[1].content.includes('Alpha chose SQLite.'));
 return {ok:true,json:async()=>({model:'deepseek-flash',usage:{prompt_tokens:120,completion_tokens:10},choices:[{message:{content:JSON.stringify({answer:'SQLite [[Alpha.md]]',citations:['Alpha.md'],gaps:[]})}}]})};
};
(async()=>{const p=new P();await p.onload();assert(p.commands['triage-inbox']);await p.commands['ask-vault']();controls.Question('What did Alpha choose?');controls.Architecture('baseline');await controls.run();assert(output.includes('completed'));assert(output.includes('SQLite [[Alpha.md]]'));assert(output.includes('Sources: Alpha.md')); console.log('PASS: plugin host fixture, Ask Vault input, bundled prompt, output, source')})().catch(e=>{console.error(e);process.exitCode=1});
