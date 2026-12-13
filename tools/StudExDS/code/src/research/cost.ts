import { computeCost, getPricingFor, Pricing } from "../metrics/cost";

export { getPricingFor };
export type { Pricing };

/** Pricing for a model, unknown models fail explicitly. */
export function safePricing(model: string): Pricing {
  return getPricingFor(model);
}

/** Cost of an LLM call; unknown models fail explicitly. */
export function safeCost(model: string, usage: { inputTokens: number; outputTokens: number }): number {
  const p = safePricing(model);
  return computeCost(usage, p);
}
