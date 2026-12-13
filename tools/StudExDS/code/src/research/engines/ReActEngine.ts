import { ResearchDeps, ResearchEngine, ResearchQuestion } from '../types';
import { Evidence, ResearchSession, incomplete, payload } from '../session';
import { FinalAnswerPayload } from '../tools/answer';

/** Reusable researcher. Each branch has private history; shared session only tracks resources and trace. */
export async function research(s: ResearchSession, question: string, agent: string, maxCalls: number, feedback = '', previous: Evidence[] = []): Promise<FinalAnswerPayload | null> {
  const history: string[] = [];
  const searches = new Set<string>(); const reads = new Set<string>();
  let parent: string | undefined;
  const context = () => `QUESTION: ${question}\n${feedback ? `FEEDBACK: ${feedback}\n` : ''}${previous.length ? `PRIOR EVIDENCE: ${JSON.stringify(previous)}\n` : ''}\nHISTORY:\n${history.join('\n\n')}\nRespond with the next JSON step.`;
  for(let i=0;i<maxCalls && s.remainingCalls>0;i++) {
    const synthesis = i===maxCalls-1 || s.remainingCalls===1;
    const data = await s.call(agent,synthesis?'research/react.synthesis.system.md':'research/react.system.md',context());
    if(data===null) break;
    if(data===undefined) {history.push('Parse error: retry with valid JSON.');continue;}
    if(synthesis || data.action==='finish') { const p=payload(data); return p.answer?p:null; }
    const action = String(data.action??''); const input=String(data.actionInput??'').trim();
    s.log('thought',String(data.thought??''),{agent});
    let observation:string;
    if(action==='search') {
      if(!input) observation='Empty query';
      else if(searches.has(input.toLowerCase())) observation=`Search query "${input}" was already used`;
      else {searches.add(input.toLowerCase()); observation=s.search(input,agent,5,parent);}
    } else if(action==='read') {
      if(reads.has(input)) observation='Note already read; use previous observation.';
      else {reads.add(input); observation=s.read(input,agent,parent); if(!observation.startsWith('Note not found:')) parent=input;}
    } else observation='Unknown action; use search, read or finish.';
    if((action==='search' && (!input || observation.includes('already used'))) || (action==='read' && observation.startsWith('Note already')) || !['search','read'].includes(action)) s.log('observation',observation,{agent});
    history.push(`Thought: ${String(data.thought??'')}\nAction: ${action}(${input})\nObservation: ${observation}`);
  }
  return null;
}
export class ReActEngine implements ResearchEngine {
  readonly id='react';
  async solve(question:ResearchQuestion,deps:ResearchDeps) {
    const s=new ResearchSession(deps,this.id,question.id);
    const draft=await research(s,question.text,'researcher',Math.min(deps.config.maxSteps??deps.budget.maxLlmCalls,deps.budget.maxLlmCalls));
    return s.finish(draft??incomplete('Research limit or invalid response'),draft?'completed':'incomplete');
  }
}
