import { ResearchDeps, ResearchEngine } from "../types";
import { BaselineEngine } from "./BaselineEngine";
import { ReActEngine } from "./ReActEngine";

export { BaselineEngine } from "./BaselineEngine";
export { ReActEngine } from "./ReActEngine";

import { SelfReflectionEngine } from "./SelfReflectionEngine";
import { ParallelResearchEngine } from "./ParallelResearchEngine";
export { SelfReflectionEngine, ParallelResearchEngine };
export const RESEARCH_ENGINE_IDS = ["baseline", "react", "parallel-research", "self-reflection"] as const;
export type ResearchEngineId = (typeof RESEARCH_ENGINE_IDS)[number];

export function createResearchEngine(id: string, deps?: Partial<ResearchDeps>): ResearchEngine {
  switch (id) {
    case "baseline":
      return new BaselineEngine();
    case "react":
      return new ReActEngine();
    case "self-reflection": return new SelfReflectionEngine();
    case "parallel-research": return new ParallelResearchEngine();
    default:
      throw new Error(`Unknown research engine: ${id}. Available: ${RESEARCH_ENGINE_IDS.join(", ")}`);
  }
}
