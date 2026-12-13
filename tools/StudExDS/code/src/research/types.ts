import { Vault } from "../types/vault";
import { LlmClient } from "../llm/LlmClient";
import { MetricsCollector } from "../metrics/MetricsCollector";
import { SearchIndex } from "./tools/search";

export interface GoldFact {
  id: string;
  description: string;
  keyword: string;
  sourceNote: string;
  expected: boolean;
}

export interface GoldContradiction {
  id: string;
  description: string;
  noteA: string;
  noteB: string;
}

export interface ResearchQuestion {
  id: string;
  text: string;
  has_trap?: boolean; trap_type?: string; family_id?: string; split?: string;
  gold: {
    expectedFacts: GoldFact[];
    expectedContradictions: GoldContradiction[];
    expectedGaps: string[];
  };
}

export interface SearchHit {
  title: string;
  path: string;
  snippet: string;
  score: number;
}

export interface ResearchTraceStep {
  stepIndex: number;
  type: "thought" | "action" | "observation" | "final" | "message";
  content: string;
  agent?: string;
  tool?: "search" | "read";
  toolInput?: any;
  toolOutput?: any;
  usage?: import("../llm/LlmClient").LlmUsage; wallClockMs?: number; costUsd?: number; decision?: unknown;
}

export interface ResearchTrace {
  steps: ResearchTraceStep[];
}

export interface ResearchAnswer {
  text: string;
  citations: string[];
  gaps: string[];
  trace: ResearchTrace;
  evidence?: import("./session").Evidence[];
  status?: "completed" | "unverified" | "incomplete";
  reflection?: {stop:string;iterations:ReflectionStep[];draftUsage:ResearchAnswer["usage"]};
  draft?: {text:string; citations:string[]; gaps:string[]; status?: "completed"|"unverified"; evidence: import("./session").Evidence[]};
  usage: { inputTokens: number; outputTokens: number; costUsd: number; wallClockMs: number; llmCalls?: number; failedCalls?: number };
}

export interface ResearchDeps {
  vault: Vault;
  llm: LlmClient;
  metrics: MetricsCollector;
  searchIndex: SearchIndex;
  budget: { maxUsd: number; maxLlmCalls: number; maxInputTokens?: number; maxOutputTokens?: number; maxWallClockMs?: number };
  config: { model: string; maxTokensPerCall: number; maxSteps?: number; reflectionEnabled?:boolean; maxReflectionIterations?:number; allowFollowUpSearch?:boolean; shareEvidence?:boolean; saveIntermediateAnswers?:boolean; draftCalls?:number };
}

export interface ResearchEngine {
  readonly id: string;
  solve(question: ResearchQuestion, deps: ResearchDeps): Promise<ResearchAnswer>;
}

export interface ReflectionStep {
  iteration:number; before?:import('./tools/answer').FinalAnswerPayload;
  after?:import('./tools/answer').FinalAnswerPayload;
  critique:import('./agents/CriticAgent').Critique|null;
  searches:string[]; revised:boolean; usage:ResearchAnswer['usage'];
}
