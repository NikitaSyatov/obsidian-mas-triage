import { ResearchDeps, ResearchEngine, ResearchQuestion } from '../types';
import { ResearchSession, payload, incomplete } from '../session';
import { searchVault } from '../tools/search';
export class BaselineEngine implements ResearchEngine {
  readonly id = 'baseline';
  async solve(question: ResearchQuestion, deps: ResearchDeps) {
    const s = new ResearchSession(deps,this.id,question.id);
    const hits = searchVault(question.text,10,deps.searchIndex);
    const notes = hits.map(h=>({path:h.path,content:s.read(h.path,'baseline')}));
    const user = `QUESTION: ${question.text}\n\nNOTES (${notes.length}):\n`+notes.map((n,i)=>`[${i+1}] title: ${n.path}\ncontent: ${n.content}`).join('\n\n');
    const data = await s.call('baseline','research/baseline.system.md',user);
    const p = payload(data);
    const a = s.finish(p.answer?p:incomplete('No valid final answer'),p.answer?'completed':'incomplete');
    a.trace.steps[a.trace.steps.length-1].toolOutput.retrievalHits=hits.map(h=>({path:h.path,score:h.score}));
    return a;
  }
}
