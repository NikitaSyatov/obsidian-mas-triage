import { ResearchDeps, ResearchEngine, ResearchQuestion } from '../types';
import { ResearchSession, incomplete, payload } from '../session';
import { research } from './ReActEngine';
export class ParallelResearchEngine implements ResearchEngine {
  readonly id='parallel-research';
  async solve(question:ResearchQuestion,deps:ResearchDeps) {
    const s=new ResearchSession(deps,this.id,question.id);
    const plan=await s.call('planner','research/planner.system.md',question.text);
    const tasks:string[]=Array.isArray(plan?.tasks)?Array.from(new Set<string>(plan.tasks.filter((x:unknown)=>typeof x==='string' && x.trim()).map((x:string)=>x.trim()))).slice(0,2):[];
    if(tasks.length!==2 || s.remainingCalls<3) return s.finish(incomplete('Invalid plan or insufficient budget'),'incomplete');
    const quota=Math.floor((s.remainingCalls-1)/2);
    const results=await Promise.all(tasks.map((task,i)=>research(s,`${question.text}\nAssigned subtask: ${task}`,`worker-${i+1}`,quota)));
    const merged=payload(await s.call('aggregator','research/revision.system.md',JSON.stringify({question:question.text,branches:results,...(deps.config.shareEvidence===false?{}:{evidence:s.evidence})})));
    return s.finish(merged.answer?merged:incomplete('Aggregation failed'),merged.answer?(results.every(Boolean)?'completed':'unverified'):'incomplete');
  }
}
