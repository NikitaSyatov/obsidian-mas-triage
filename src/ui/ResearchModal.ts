import { App, Modal, Setting } from 'obsidian';
import { ResearchAnswer } from '../research/types';
export class ResearchModal extends Modal {
  constructor(app:App, private solve:(question:string,engine:string)=>Promise<ResearchAnswer>) {super(app);}
  onOpen() {
    const el=this.contentEl; el.empty();el.createEl('h2',{text:'Ask Vault (read-only)'});
    el.createEl('p',{text:'Selected note excerpts are sent to the configured LLM provider. No vault files are modified.'});
    let question='',engine='self-reflection';
    new Setting(el).setName('Question').addText(t=>t.onChange(v=>question=v));
    new Setting(el).setName('Architecture').addDropdown(d=>d.addOption('baseline','Fixed workflow').addOption('react','ReAct').addOption('parallel-research','Parallel MAS').addOption('self-reflection','Self-reflection MAS').setValue(engine).onChange(v=>engine=v));
    const output=el.createDiv();
    new Setting(el).addButton(b=>b.setButtonText('Run').onClick(async()=>{
      if(!question.trim()) return; b.setDisabled(true);output.empty();output.createEl('p',{text:'Running…'});
      try {const a=await this.solve(question,engine);output.empty();output.createEl('h3',{text:a.status??'Result'});output.createEl('pre',{text:a.text});output.createEl('p',{text:'Sources: '+a.citations.join(', ')});output.createEl('p',{text:'Gaps: '+a.gaps.join('; ')});output.createEl('p',{text:JSON.stringify(a.usage)});const details=output.createEl('details');details.createEl('summary',{text:'Trace'});details.createEl('pre',{text:JSON.stringify({trace:a.trace,reflection:a.reflection},null,2)});}
      catch(e){output.empty();output.createEl('p',{text:String(e)});}finally{b.setDisabled(false);}
    }));
  }
  onClose(){this.contentEl.empty();}
}
