import { ResearchDeps, ResearchEngine, ResearchQuestion, ReflectionStep } from '../types';
import { ResearchSession, incomplete, payload } from '../session';
import { research } from './ReActEngine';
import { validateCitations, extractWikilinks, FinalAnswerPayload } from '../tools/answer';
import { CriticAgent } from '../agents/CriticAgent';
export class SelfReflectionEngine implements ResearchEngine {
  readonly id='self-reflection';
  async solve(question:ResearchQuestion,deps:ResearchDeps) {
    const s=new ResearchSession(deps,this.id,question.id),cfg=deps.config;
    const max=cfg.maxReflectionIterations??2;
    if(!Number.isInteger(max)||max<0) throw Error('maxReflectionIterations must be a nonnegative integer');
    // Keep the draft policy invariant across ablations.
    const quota=Math.min(cfg.maxSteps??6, cfg.draftCalls??7,deps.budget.maxLlmCalls);
    const initial=await research(s,question.text,'researcher',quota);
    if(!initial) return s.finish(incomplete('No draft'),'incomplete');
    return this.reviewFrom(s,question.text,initial);
  }

  // Shared path for natural drafts and the separate, controlled critic study.
  async reviewFrom(s:ResearchSession,questionText:string,initial:FinalAnswerPayload) {
    const cfg=s.deps.config,max=cfg.maxReflectionIterations??2;
    if(!Number.isInteger(max)||max<0) throw Error('Invalid reflection limit');
    const draftUsage=s.meter();
    const validation=validateCitations([...initial.citations,...extractWikilinks(initial.answer)],s.deps.searchIndex);
    const citations=validation.valid.filter(p=>s.evidence.some(e=>e.path===p));
    const valid=!validation.invalid.length&&citations.length===validation.valid.length;
    const enabled=cfg.reflectionEnabled!==false&&max>0;
    const critic=new CriticAgent(),seen=new Set<string>(),iterations:ReflectionStep[]=[];
    const evidence=[...s.evidence];
    let draft=initial,accepted=!enabled,stop=enabled?'budget':'disabled';
    for(let i=1;enabled&&i<=max&&s.remainingCalls>0;i++){
      const before=draft,b=s.meter(),searches:string[]=[];
      const c=await critic.review(s,questionText,draft);
      if(c) s.log('message','Critic → researcher: '+c.verdict,{agent:'critic',toolOutput:c});
      let again=false;
      if(!c) stop='invalid_or_unavailable_critic';
      else if(c.verdict==='accept'){accepted=true;stop='accepted';}
      else if(i===max) stop='iteration_limit';
      else if(s.remainingCalls<2) stop='budget';
      else {
        if(c.verdict==='needs_research'&&cfg.allowFollowUpSearch!==false) for(const q of c.followUpQueries){
          const key=q.trim().toLowerCase(); if(!key||seen.has(key))continue;
          seen.add(key); searches.push(q);
          const raw=s.search(q,'researcher');
          if(raw!=='No results.') for(const hit of JSON.parse(raw).slice(0,2))s.read(hit.title,'researcher');
        }
        const rev=payload(await s.call('researcher','research/revision.system.md',JSON.stringify({question:questionText,draft,critique:c,evidence:s.evidence})));
        if(rev.answer){draft=rev;again=true;stop='budget';}else stop='revision_failed';
      }
      const a=s.meter();
      iterations.push({iteration:i,...(cfg.saveIntermediateAnswers===false?{}:{before,after:draft}),critique:c,searches,revised:again,
       usage:{inputTokens:a.inputTokens-b.inputTokens,outputTokens:a.outputTokens-b.outputTokens,wallClockMs:a.wallClockMs-b.wallClockMs,costUsd:a.costUsd-b.costUsd,llmCalls:a.llmCalls-b.llmCalls,failedCalls:a.failedCalls-b.failedCalls}});
      if(!again)break;
    }
    const answer=s.finish(draft,accepted?'completed':'unverified');
    if(cfg.saveIntermediateAnswers!==false) answer.draft={text:initial.answer,citations,gaps:initial.gaps,evidence,status:valid?'completed':'unverified'};
    answer.reflection={stop,iterations,draftUsage};
    return answer;
  }
}
