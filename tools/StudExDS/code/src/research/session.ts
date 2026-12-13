import { ResearchAnswer, ResearchDeps, ResearchTraceStep } from './types';
import { billed,getPricingFor } from '../metrics/cost';
import { loadPrompt, parseAgentJson } from '../agents/parseJson';
import { FinalAnswerPayload, normalizeFinalPayload, validateCitations, extractWikilinks } from './tools/answer';
import { searchVault } from './tools/search';
import { resolveNotePath } from './tools/read';

export interface Evidence { path: string; excerpt: string; via: string; parent?: string; agent: string; }
export class ResearchSession {
  readonly started = performance.now();
  readonly steps: ResearchTraceStep[] = [];
  readonly evidence: Evidence[] = [];
  calls = 0; input = 0; output = 0; cost = 0; failedCalls = 0;
  private reservedInput = 0; private reservedOutput = 0; private reservedCost = 0;
  private pricing;
  constructor(readonly deps: ResearchDeps, readonly id: string, readonly questionId: string) {
    this.pricing = getPricingFor(deps.config.model);
  }
  log(type: ResearchTraceStep['type'], content: string, extra: Partial<ResearchTraceStep> = {}) {
    this.steps.push({stepIndex: this.steps.length, type, content, ...extra});
  }
  get remainingCalls() { return this.deps.budget.maxLlmCalls - this.calls; }
  meter() {
    return {inputTokens:this.input,outputTokens:this.output,costUsd:this.cost,wallClockMs:Math.round(performance.now()-this.started),llmCalls:this.calls,failedCalls:this.failedCalls};
  }
  async call(agent: string, prompt: string, user: string): Promise<any | null> {
    const system = loadPrompt(prompt);
    if (!system) throw new Error(`Missing prompt: ${prompt}`);
    const b = this.deps.budget;
    // Conservative UTF-8 byte estimate, not a provider tokenizer or a billing guarantee.
    const estimate = new TextEncoder().encode(system + user).length + 128;
    const maxOut = Math.min(this.deps.config.maxTokensPerCall, (b.maxOutputTokens ?? Infinity) - this.output - this.reservedOutput);
    const reserve = (estimate * this.pricing.inputPer1M + maxOut * this.pricing.outputPer1M) / 1e6;
    if (this.remainingCalls <= 0 || maxOut < 1 || this.input + this.reservedInput + estimate > (b.maxInputTokens ?? Infinity) || this.cost + this.reservedCost + reserve > b.maxUsd || performance.now() - this.started >= (b.maxWallClockMs ?? Infinity)) {
      this.log('observation', 'Budget admission denied', {agent}); return null;
    }
    this.calls++; this.reservedInput += estimate; this.reservedOutput += maxOut; this.reservedCost += reserve;
    const start = performance.now();
    try {
      const res = await this.deps.llm.complete(system, user, {agent,prompt,model: this.deps.config.model, maxTokens: maxOut, temperature: 0});
      const u = res.usage;
      this.input += u.inputTokens; this.output += u.outputTokens;
      const costUsd=billed(this.deps.config.model,u); this.cost+=costUsd;
      const stats={agent,usage:u,costUsd,wallClockMs:performance.now()-start,decision:res.decision};
      if(this.deps.config.model==='deepseek-flash' && u.actualModel!=='deepseek-flash'){
        this.failedCalls++;this.log('observation','Unexpected provider model',stats);return null;
      }
      this.deps.metrics.record(`research:${this.questionId}`, this.id, start, u, {quality:'unknown'});
      const parsed = parseAgentJson(res.text);
      if (!parsed.ok) { this.log('observation', `Parse error: ${parsed.error}`, stats); return undefined; }
      this.log('message', `Response from ${agent}`, {...stats, toolOutput: parsed.data});
      return parsed.data;
    } catch (e) {
      this.failedCalls++; this.log('observation', `LLM call failed: ${String(e)}`, {agent,wallClockMs:performance.now()-start}); return null;
    } finally { this.reservedInput -= estimate; this.reservedOutput -= maxOut; this.reservedCost -= reserve; }
  }
  search(query: string, agent: string, k = 5, parent?: string): string {
    const hits = searchVault(query, k, this.deps.searchIndex);
    for (const h of hits) this.add({path:h.path, excerpt:h.snippet, via:query, parent, agent});
    const result = hits.length ? JSON.stringify(hits.map(h=>({title:h.path,snippet:h.snippet,score:h.score}))) : 'No results.';
    this.log('action', `search(${query})`, {agent, tool:'search', toolInput:query});
    this.log('observation', result, {agent, tool:'search', toolOutput:{hits: hits.map(h=>h.path), parent}});
    return result;
  }
  read(raw: string, agent: string, parent?: string): string {
    this.log('action', `read(${raw})`, {agent, tool:'read', toolInput:raw});
    let result: string;
    try {
      const match=/^(.*)@([0-9]+)$/.exec(raw); const offset=match?Number(match[2]):0;
      const path = resolveNotePath(match?match[1]:raw, this.deps.searchIndex);
      // Only indexed snapshot content, never arbitrary filesystem paths.
      result = this.deps.searchIndex.byPath.get(path)!.content.slice(offset, offset+2000);
      this.add({path, excerpt:result, via:offset?'read@'+offset:'read', parent, agent});
      this.log('observation', result, {agent, tool:'read', toolOutput:{path,parent,offset}});
    } catch { result = `Note not found: ${raw}`; this.log('observation',result,{agent,tool:'read'}); }
    return result;
  }
  add(e: Evidence) { if (!this.evidence.some(x=>x.path===e.path && x.excerpt===e.excerpt && x.agent===e.agent)) this.evidence.push(e); }
  finish(raw: FinalAnswerPayload, status: ResearchAnswer['status'] = 'completed', allowed = this.evidence): ResearchAnswer {
    const {valid,invalid} = validateCitations([...new Set([...raw.citations,...extractWikilinks(raw.answer)])], this.deps.searchIndex);
    const paths = new Set(allowed.map(e=>e.path));
    const citations = valid.filter(p=>paths.has(p));
    invalid.push(...valid.filter(p=>!paths.has(p)));
    if (invalid.length && status==='completed') status='unverified';
    this.log('final',raw.answer,{toolOutput:{citations,invalidCitations:invalid,gaps:raw.gaps,llmCalls:this.calls,forced_finish:status!=='completed',status}});
    return {text:raw.answer,citations,gaps:raw.gaps,trace:{steps:this.steps},evidence:[...allowed],status,usage:{inputTokens:this.input,outputTokens:this.output,costUsd:this.cost,wallClockMs:Math.round(performance.now()-this.started),llmCalls:this.calls,failedCalls:this.failedCalls}};
  }
}
export function payload(data:any): FinalAnswerPayload { return normalizeFinalPayload(data?.finalAnswer ?? data); }
export const incomplete = (reason:string):FinalAnswerPayload => ({answer:'Недостаточно проверенных данных для завершения ответа.',citations:[],gaps:[reason]});
