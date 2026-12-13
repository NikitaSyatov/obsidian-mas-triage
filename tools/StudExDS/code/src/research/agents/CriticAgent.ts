import { ResearchSession } from '../session';
import { FinalAnswerPayload } from '../tools/answer';
export interface Critique {verdict:'accept'|'revise'|'needs_research'; issues:string[]; followUpQueries:string[];}
export class CriticAgent {
  async review(s:ResearchSession, question:string, draft:FinalAnswerPayload):Promise<Critique|null> {
    const data=await s.call('critic','research/critic.system.md',JSON.stringify({question,draft,evidence:s.evidence}));
    if(!data || !['accept','revise','needs_research'].includes(data.verdict) || !Array.isArray(data.issues) || !Array.isArray(data.followUpQueries)) return null;
    const issues=data.issues.filter((x:unknown)=>typeof x==='string');
    const followUpQueries=data.followUpQueries.filter((x:unknown)=>typeof x==='string').slice(0,3);
    if(data.verdict==='accept' && issues.length) return null;
    if(data.verdict==='needs_research' && !followUpQueries.length) return null;
    return {verdict:data.verdict,issues,followUpQueries};
  }
}
