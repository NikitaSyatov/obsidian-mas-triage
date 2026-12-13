import { TriageEngine } from "../types/engine";
import { Note } from "../types/note";
import { VaultContext } from "../types/vault-context";
import { TriageResult } from "../types/triage-result";
import { LlmClient } from "../llm/LlmClient";
import { MetricsCollector } from "../metrics/MetricsCollector";
import { ClassifierAgent } from "../agents/ClassifierAgent";
import { LinkerAgent } from "../agents/LinkerAgent";
import { ExtractorAgent } from "../agents/ExtractorAgent";
import { AggregatorAgent } from "../agents/AggregatorAgent";
import { getPricingFor } from "../metrics/cost";
import { AgentConfig, AgentOutput } from "../types/agent";

export class BudgetExceededError extends Error {
  constructor(msg: string) {
    super(msg);
    this.name = "BudgetExceededError";
  }
}

export type MultiAgentArchitecture = "centralized" | "sequential" | "parallel" | "debate";

export interface MultiAgentConfig {
  architecture: MultiAgentArchitecture;
  model?: string;
  maxTokensPerNote?: number;
  useSharedMemory: boolean;
  useMessaging: boolean;
  enabledAgents: ("classifier" | "linker" | "extractor")[];
  cotMode?: "none" | "checklist";
  totalBudgetUsd?: number;
  agentsConfig?: { model: string; temperature: number };
}

export class MultiAgentEngine implements TriageEngine {
  private classifier = new ClassifierAgent();
  private linker = new LinkerAgent();
  private extractor = new ExtractorAgent();
  private aggregator = new AggregatorAgent();

  constructor(private llm: LlmClient, private metrics: MetricsCollector, private config: MultiAgentConfig) {}

  async triage(note: Note, ctx: VaultContext): Promise<TriageResult> {
    const start = performance.now();
    if (this.config.architecture === "sequential" || this.config.architecture === "debate") {
      throw new Error(`Not implemented: ${this.config.architecture} — следующий этап`);
    }
    if (this.config.architecture !== "parallel") {
      throw new Error(`Not implemented: ${this.config.architecture} — следующий этап`);
    }

    const enabled = this.config.enabledAgents || [];
    if (!enabled.length) throw new Error("No enabled agents");
    const maxTotal = this.config.maxTokensPerNote || 1024;
    if (maxTotal < enabled.length) throw new BudgetExceededError("Insufficient output token budget");
    const perAgent = Math.floor(maxTotal / enabled.length);
    let inputUsed = 0, outputUsed = 0, reservedUsd = 0;
    const model = this.config.agentsConfig?.model || this.config.model || "gpt-4o-mini";
    const pricing = this.config.totalBudgetUsd === undefined ? undefined : getPricingFor(model);
    const tracked: LlmClient = {complete: async (system,user,opts) => {
      const estimate = new TextEncoder().encode(system+user).length+128;
      const reserve = pricing ? (estimate*pricing.inputPer1M+perAgent*pricing.outputPer1M)/1e6 : 0;
      if (pricing && reservedUsd+reserve > this.config.totalBudgetUsd!) throw new BudgetExceededError("Budget admission denied");
      reservedUsd += reserve;
      const res = await this.llm.complete(system,user,{...opts,maxTokens:perAgent});
      inputUsed += res.usage.inputTokens; outputUsed += res.usage.outputTokens;
      return res;
    }};
    this.metrics.start(note.path, "mas-parallel");
    const agentConfig: AgentConfig = {
      model: this.config.agentsConfig?.model || this.config.model || "gpt-4o-mini",
      temperature: this.config.agentsConfig?.temperature ?? 0,
      maxTokensPerNote: perAgent,
    };

    const tasks: Promise<AgentOutput>[] = [];
    if (this.config.enabledAgents?.includes("classifier")) {
      tasks.push(this.classifier.run(note, ctx, tracked, agentConfig));
    }
    if (this.config.enabledAgents?.includes("linker")) {
      tasks.push(this.linker.run(note, ctx, tracked, agentConfig));
    }
    if (this.config.enabledAgents?.includes("extractor")) {
      tasks.push(this.extractor.run(note, ctx, tracked, agentConfig));
    }

    const settled = await Promise.allSettled(tasks);
    const failed = settled.find(x=>x.status==="rejected");
    if (failed) {this.metrics.end({inputTokens:inputUsed,outputTokens:outputUsed}); throw (failed as PromiseRejectedResult).reason;}
    const outputs = settled.map(x=>(x as PromiseFulfilledResult<AgentOutput>).value);
    // TODO(next stage): shared state / message bus if useMessaging/useSharedMemory
    const result = this.aggregator.run(outputs);

    let inputTokens = 0;
    let outputTokens = 0;
    const agentBreakdown: any[] = [];
    for (const o of outputs) {
      inputTokens += o.usage.inputTokens || 0;
      outputTokens += o.usage.outputTokens || 0;
      agentBreakdown.push({ name: o.field, inputTokens: o.usage.inputTokens, outputTokens: o.usage.outputTokens, wallClockMs: o.wallClockMs });
    }

    this.metrics.end({ inputTokens, outputTokens }, { agentBreakdown, useMessaging: this.config.useMessaging, useSharedMemory: this.config.useSharedMemory });
    (result as any).wallClockMs = performance.now() - start;
    return result;
  }
}

export { StubEngine } from "./StubEngine";
export { SingleAgentEngine } from "./SingleAgentEngine";
export type { SingleAgentConfig } from "./SingleAgentEngine";
