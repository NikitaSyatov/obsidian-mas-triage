export interface Pricing {
  inputPer1M: number;
  outputPer1M: number;
}

// Pricing table - update if model changes (last updated: 2026-10)
const PRICING_TABLE: Record<string, Pricing> = {
  "gpt-4o-mini": { inputPer1M: 0.15, outputPer1M: 0.6 },
  "gpt-4o": { inputPer1M: 2.5, outputPer1M: 10.0 },
  "gpt-4.1-mini": { inputPer1M: 0.4, outputPer1M: 1.6 },
  "local-qwen": {inputPer1M:0,outputPer1M:0},
  "deepseek-flash": {inputPer1M:0.30,outputPer1M:1.20},
  "deepseek-chat": { inputPer1M: 0.27, outputPer1M: 1.1 },
};

export function getPricingFor(model: string): Pricing {
  if (PRICING_TABLE[model]) {
    return PRICING_TABLE[model];
  }
  throw new Error(`Unknown model pricing: ${model}`);
}

export function computeCost(usage: { inputTokens: number; outputTokens: number }, pricing: Pricing): number {
  const cost = (usage.inputTokens * pricing.inputPer1M + usage.outputTokens * pricing.outputPer1M) / 1_000_000;
  // Round to 6 decimal places
  return Math.round(cost * 1000000) / 1000000;
}

/** Published tariff checked 2026-12-13. Peak is an upper estimate on Chinese holidays. */
export function billed(model:string,u:import('../llm/LlmClient').LlmUsage) {
 const p=getPricingFor(model);
 if(model!=='deepseek-flash') return (u.inputTokens*p.inputPer1M+u.outputTokens*p.outputPer1M)/1e6;
 const date=new Date(u.requestedAt??Date.now()),h=date.getUTCHours();
 const peak=date.getUTCDay()>0&&date.getUTCDay()<6&&((h>=1&&h<4)||(h>=6&&h<10));
 const hit=Math.min(u.inputTokens,Math.max(0,u.cachedTokens??0));
 return ((u.inputTokens-hit)*.30+hit*.006+u.outputTokens*1.20)*(peak?1:.5)/1e6;
}
