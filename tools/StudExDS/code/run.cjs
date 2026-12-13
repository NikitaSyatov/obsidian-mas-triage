"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// code/src/llm/LlmClient.ts
var LlmClient_exports = {};
__export(LlmClient_exports, {
  OpenAiLlmClient: () => OpenAiLlmClient
});
var OpenAiLlmClient;
var init_LlmClient = __esm({
  "code/src/llm/LlmClient.ts"() {
    OpenAiLlmClient = class {
      constructor(apiKey, baseUrl = "https://api.openai.com/v1/chat/completions", defaultModel = "gpt-4o-mini") {
        this.apiKey = apiKey;
        this.baseUrl = baseUrl;
        this.defaultModel = defaultModel;
      }
      async complete(systemPrompt, userPrompt, opts = {}) {
        const model2 = opts.model || this.defaultModel;
        const maxTokens = opts.maxTokens ?? 1024;
        const temperature = opts.temperature ?? 0;
        const requestedAt = (/* @__PURE__ */ new Date()).toISOString();
        const body = {
          ...model2 === "deepseek-flash" ? { thinking: { type: "disabled" }, response_format: { type: "json_object" } } : {},
          model: model2,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt }
          ],
          max_tokens: maxTokens,
          temperature
        };
        const res = await fetch(this.baseUrl, {
          method: "POST",
          redirect: "error",
          signal: AbortSignal.timeout(6e4),
          headers: {
            "Content-Type": "application/json",
            ...this.apiKey ? { Authorization: `Bearer ${this.apiKey}` } : {}
          },
          body: JSON.stringify(body)
        });
        if (!res.ok) {
          throw new Error(`LLM request failed: ${res.status}`);
        }
        const data = await res.json();
        const message = data.choices?.[0]?.message?.content || "";
        const usage = data.usage || {};
        if (!Number.isFinite(usage.prompt_tokens) || !Number.isFinite(usage.completion_tokens))
          throw new Error("Provider omitted token usage; cost unknown");
        return {
          text: typeof message === "string" ? message : JSON.stringify(message),
          usage: {
            actualModel: data.model,
            requestedAt,
            cachedTokens: usage.prompt_cache_hit_tokens ?? usage.prompt_tokens_details?.cached_tokens ?? 0,
            inputTokens: usage.prompt_tokens || 0,
            outputTokens: usage.completion_tokens || 0
          }
        };
      }
    };
  }
});

// code/src/agents/parseJson.ts
var parseJson_exports = {};
__export(parseJson_exports, {
  loadPrompt: () => loadPrompt,
  parseAgentJson: () => parseAgentJson
});
function parseAgentJson(raw) {
  let text = raw.trim();
  const m = text.match(/```json\s*([\s\S]*?)\s*```/i) || text.match(/```\s*([\s\S]*?)\s*```/);
  if (m) {
    text = m[1].trim();
  }
  try {
    const data = JSON.parse(text);
    return { ok: true, data };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}
function loadPrompt(name) {
  if (typeof __BUNDLED_PROMPTS__ !== "undefined")
    return __BUNDLED_PROMPTS__[name] || "";
  try {
    const p = path.resolve(process.cwd(), "prompts", name);
    if (fs.existsSync(p))
      return fs.readFileSync(p, "utf-8");
  } catch (e) {
  }
  return "";
}
var fs, path;
var init_parseJson = __esm({
  "code/src/agents/parseJson.ts"() {
    fs = __toESM(require("fs"));
    path = __toESM(require("path"));
  }
});

// code/src/engines/SingleAgentEngine.ts
var SingleAgentEngine_exports = {};
__export(SingleAgentEngine_exports, {
  SingleAgentEngine: () => SingleAgentEngine
});
var SingleAgentEngine;
var init_SingleAgentEngine = __esm({
  "code/src/engines/SingleAgentEngine.ts"() {
    init_parseJson();
    SingleAgentEngine = class {
      constructor(llm, metrics, config) {
        this.llm = llm;
        this.metrics = metrics;
        this.config = config;
      }
      loadSystemPrompt() {
        return loadPrompt("single_agent.system.md") || "You are an assistant for inbox triage. Return strictly valid JSON only.";
      }
      buildUserPrompt(note, ctx) {
        const parts = ["Note:", note.content, "", "Existing folders:", JSON.stringify(ctx.folders)];
        if (ctx.folderDescriptions && Object.keys(ctx.folderDescriptions).length > 0) {
          parts.push("", "Folder descriptions (use to pick the best-matching folder):", JSON.stringify(ctx.folderDescriptions));
        }
        parts.push("", "Top tags:", JSON.stringify(ctx.tags), "", "Existing note titles:", JSON.stringify(ctx.noteTitles));
        return parts.join("\n");
      }
      validateAndFilter(result, ctx) {
        let folder = typeof result.folder === "string" ? result.folder : "";
        if (!ctx.folders.includes(folder)) {
          folder = ctx.folders[0] || "";
        }
        let tags = Array.isArray(result.tags) ? result.tags.filter((t) => typeof t === "string" && ctx.tags.includes(t)) : [];
        if (tags.length > 4)
          tags = tags.slice(0, 4);
        let links = Array.isArray(result.links) ? result.links.filter((l) => typeof l === "string" && ctx.noteTitles.includes(l)) : [];
        const entities = result.entities && typeof result.entities === "object" ? result.entities : { people: [], projects: [], dates: [], concepts: [] };
        let confidence = typeof result.confidence === "number" ? result.confidence : 0;
        if (!ctx.folders.includes(result.folder))
          confidence = Math.min(confidence, 0.4);
        if (tags.length === 0 && Array.isArray(result.tags) && result.tags.length > 0)
          confidence = Math.min(confidence, 0.4);
        return {
          folder,
          tags,
          links,
          entities: {
            people: Array.isArray(entities.people) ? entities.people : [],
            projects: Array.isArray(entities.projects) ? entities.projects : [],
            dates: Array.isArray(entities.dates) ? entities.dates : [],
            concepts: Array.isArray(entities.concepts) ? entities.concepts : []
          },
          confidence,
          reasoning: result.reasoning
        };
      }
      async triage(note, ctx) {
        this.metrics.start(note.path, "single-agent");
        try {
          const systemPrompt = this.loadSystemPrompt();
          const userPrompt = this.buildUserPrompt(note, ctx);
          const res = await this.llm.complete(systemPrompt, userPrompt, {
            model: this.config.model,
            maxTokens: this.config.maxTokensPerNote,
            temperature: this.config.temperature ?? 0
          });
          this.metrics.end({ inputTokens: res.usage.inputTokens, outputTokens: res.usage.outputTokens });
          try {
            const parsed = JSON.parse(res.text);
            return this.validateAndFilter(parsed, ctx);
          } catch (e) {
            return {
              folder: ctx.folders[0] || "",
              tags: [],
              links: [],
              entities: { people: [], projects: [], dates: [], concepts: [] },
              confidence: 0,
              reasoning: `parse error: ${String(e.message).slice(0, 100)}`
            };
          }
        } catch (e) {
          this.metrics.end({ inputTokens: 0, outputTokens: 0 });
          throw e;
        }
      }
    };
  }
});

// code/src/agents/ClassifierAgent.ts
var ClassifierAgent;
var init_ClassifierAgent = __esm({
  "code/src/agents/ClassifierAgent.ts"() {
    init_parseJson();
    ClassifierAgent = class {
      name = "classifier";
      async run(note, ctx, llm, config) {
        const start = performance.now();
        const systemPrompt = loadPrompt("classifier.system.md");
        const parts = [
          "Note:",
          note.content,
          "",
          "Folders:",
          JSON.stringify(ctx.folders)
        ];
        if (ctx.folderDescriptions && Object.keys(ctx.folderDescriptions).length > 0) {
          parts.push("", "Folder descriptions (use to pick the best-matching folder):", JSON.stringify(ctx.folderDescriptions));
        }
        parts.push("", "Tags:", JSON.stringify(ctx.tags));
        const userPrompt = parts.join("\n");
        const res = await llm.complete(systemPrompt, userPrompt, { model: config.model, maxTokens: config.maxTokensPerNote, temperature: config.temperature });
        const parsed = parseAgentJson(res.text);
        let folder = "";
        let tags = [];
        let confidence = 0;
        let reasoningSteps = [];
        if (parsed.ok && parsed.data) {
          const d = parsed.data;
          reasoningSteps = Array.isArray(d.reasoning_steps) ? d.reasoning_steps : [];
          if (typeof d.folder === "string" && ctx.folders.includes(d.folder)) {
            folder = d.folder;
          } else if (typeof d.folder === "string") {
            confidence -= 0.2;
          }
          if (Array.isArray(d.tags)) {
            for (const t of d.tags) {
              if (typeof t === "string" && ctx.tags.includes(t)) {
                tags.push(t);
              } else {
                confidence -= 0.1;
              }
            }
            tags = Array.from(new Set(tags)).slice(0, 4);
          }
          if (typeof d.confidence === "number")
            confidence = Math.max(0, Math.min(1, d.confidence + confidence));
          else
            confidence = Math.max(0, Math.min(1, 0.5 + confidence));
        } else {
          confidence = 0;
        }
        return {
          field: "classification",
          value: { folder, tags },
          confidence,
          reasoningSteps,
          usage: res.usage,
          wallClockMs: performance.now() - start,
          rawText: res.text
        };
      }
    };
  }
});

// code/src/agents/LinkerAgent.ts
var LinkerAgent;
var init_LinkerAgent = __esm({
  "code/src/agents/LinkerAgent.ts"() {
    init_parseJson();
    LinkerAgent = class {
      name = "linker";
      async run(note, ctx, llm, config) {
        const start = performance.now();
        const systemPrompt = loadPrompt("linker.system.md");
        const userPrompt = [
          "Note:",
          note.content,
          "",
          "Existing note titles:",
          JSON.stringify(ctx.noteTitles)
        ].join("\n");
        const res = await llm.complete(systemPrompt, userPrompt, { model: config.model, maxTokens: config.maxTokensPerNote, temperature: config.temperature });
        const parsed = parseAgentJson(res.text);
        let links = [];
        let confidence = 0;
        let reasoningSteps = [];
        if (parsed.ok && parsed.data) {
          const d = parsed.data;
          reasoningSteps = Array.isArray(d.reasoning_steps) ? d.reasoning_steps : [];
          if (Array.isArray(d.links)) {
            for (const l of d.links) {
              if (typeof l === "string" && ctx.noteTitles.includes(l)) {
                links.push(l);
              } else {
                confidence -= 0.1;
              }
            }
            links = Array.from(new Set(links)).slice(0, 3);
          }
          if (typeof d.confidence === "number")
            confidence = Math.max(0, Math.min(1, d.confidence + confidence));
          else
            confidence = Math.max(0, Math.min(1, 0.5 + confidence));
        } else {
          confidence = 0;
        }
        return {
          field: "links",
          value: links,
          confidence,
          reasoningSteps,
          usage: res.usage,
          wallClockMs: performance.now() - start,
          rawText: res.text
        };
      }
    };
  }
});

// code/src/agents/ExtractorAgent.ts
var ExtractorAgent;
var init_ExtractorAgent = __esm({
  "code/src/agents/ExtractorAgent.ts"() {
    init_parseJson();
    ExtractorAgent = class {
      name = "extractor";
      async run(note, ctx, llm, config) {
        const start = performance.now();
        const systemPrompt = loadPrompt("extractor.system.md");
        const userPrompt = ["Note:", note.content].join("\n");
        const res = await llm.complete(systemPrompt, userPrompt, { model: config.model, maxTokens: config.maxTokensPerNote, temperature: config.temperature });
        const parsed = parseAgentJson(res.text);
        let entities = [];
        let confidence = 0;
        let reasoningSteps = [];
        if (parsed.ok && parsed.data) {
          const d = parsed.data;
          reasoningSteps = Array.isArray(d.reasoning_steps) ? d.reasoning_steps : [];
          if (Array.isArray(d.entities)) {
            for (const e of d.entities) {
              if (e && typeof e === "object" && ["person", "project", "date", "concept"].includes(e.type) && typeof e.value === "string") {
                entities.push({ type: e.type, value: e.value });
              } else {
                confidence -= 0.1;
              }
            }
          }
          if (typeof d.confidence === "number")
            confidence = Math.max(0, Math.min(1, d.confidence + confidence));
          else
            confidence = Math.max(0, Math.min(1, 0.5 + confidence));
        } else {
          confidence = 0;
        }
        entities = Array.from(new Map(entities.map((e) => [`${e.type}:${e.value}`, e])).values());
        return {
          field: "entities",
          value: entities,
          confidence,
          reasoningSteps,
          usage: res.usage,
          wallClockMs: performance.now() - start,
          rawText: res.text
        };
      }
    };
  }
});

// code/src/agents/AggregatorAgent.ts
var AggregatorAgent;
var init_AggregatorAgent = __esm({
  "code/src/agents/AggregatorAgent.ts"() {
    AggregatorAgent = class {
      run(outputs) {
        const classification = outputs.find((o) => o.field === "classification");
        const linksOut = outputs.find((o) => o.field === "links");
        const entitiesOut = outputs.find((o) => o.field === "entities");
        const folder = classification && classification.value?.folder ? classification.value.folder : "";
        const tagsRaw = classification && classification.value?.tags ? classification.value.tags : [];
        const tags = Array.from(new Set(tagsRaw));
        const links = linksOut && Array.isArray(linksOut.value) ? linksOut.value : [];
        const entitiesRaw = entitiesOut && Array.isArray(entitiesOut.value) ? entitiesOut.value : [];
        const entitiesMap = /* @__PURE__ */ new Map();
        for (const e of entitiesRaw) {
          entitiesMap.set(`${e.type}:${e.value}`, e);
        }
        const entitiesArr = Array.from(entitiesMap.values());
        const entities = {
          people: entitiesArr.filter((e) => e.type === "person").map((e) => String(e.value)),
          projects: entitiesArr.filter((e) => e.type === "project").map((e) => String(e.value)),
          dates: entitiesArr.filter((e) => e.type === "date").map((e) => String(e.value)),
          concepts: entitiesArr.filter((e) => e.type === "concept").map((e) => String(e.value))
        };
        const confidences = outputs.map((o) => o.confidence).filter((c) => typeof c === "number");
        const confidence = confidences.length ? confidences.reduce((a, b) => a + b, 0) / confidences.length : 0;
        const reasoningParts = [];
        for (const o of outputs) {
          if (o.reasoningSteps && o.reasoningSteps.length) {
            reasoningParts.push(`[${o.field}] ${o.reasoningSteps.join(" | ")}`);
          }
        }
        return {
          folder,
          tags,
          links,
          entities,
          confidence,
          reasoning: reasoningParts.join(" \n")
        };
      }
    };
  }
});

// code/src/metrics/cost.ts
var cost_exports = {};
__export(cost_exports, {
  billed: () => billed,
  computeCost: () => computeCost,
  getPricingFor: () => getPricingFor
});
function getPricingFor(model2) {
  if (PRICING_TABLE[model2]) {
    return PRICING_TABLE[model2];
  }
  throw new Error(`Unknown model pricing: ${model2}`);
}
function computeCost(usage, pricing) {
  const cost = (usage.inputTokens * pricing.inputPer1M + usage.outputTokens * pricing.outputPer1M) / 1e6;
  return Math.round(cost * 1e6) / 1e6;
}
function billed(model2, u) {
  const p = getPricingFor(model2);
  if (model2 !== "deepseek-flash")
    return (u.inputTokens * p.inputPer1M + u.outputTokens * p.outputPer1M) / 1e6;
  const date = new Date(u.requestedAt ?? Date.now()), h = date.getUTCHours();
  const peak = date.getUTCDay() > 0 && date.getUTCDay() < 6 && (h >= 1 && h < 4 || h >= 6 && h < 10);
  const hit = Math.min(u.inputTokens, Math.max(0, u.cachedTokens ?? 0));
  return ((u.inputTokens - hit) * 0.3 + hit * 6e-3 + u.outputTokens * 1.2) * (peak ? 1 : 0.5) / 1e6;
}
var PRICING_TABLE;
var init_cost = __esm({
  "code/src/metrics/cost.ts"() {
    PRICING_TABLE = {
      "gpt-4o-mini": { inputPer1M: 0.15, outputPer1M: 0.6 },
      "gpt-4o": { inputPer1M: 2.5, outputPer1M: 10 },
      "gpt-4.1-mini": { inputPer1M: 0.4, outputPer1M: 1.6 },
      "local-qwen": { inputPer1M: 0, outputPer1M: 0 },
      "deepseek-flash": { inputPer1M: 0.3, outputPer1M: 1.2 },
      "deepseek-chat": { inputPer1M: 0.27, outputPer1M: 1.1 }
    };
  }
});

// code/src/engines/StubEngine.ts
var StubEngine;
var init_StubEngine = __esm({
  "code/src/engines/StubEngine.ts"() {
    StubEngine = class {
      async triage(note, ctx) {
        const content = note.content.toLowerCase();
        if (content.includes("#\u043F\u0440\u043E\u0435\u043A\u0442") || content.includes("\u043F\u0440\u043E\u0435\u043A\u0442") || content.includes("project")) {
          return {
            folder: "Projects",
            tags: ["project"],
            links: [],
            entities: { people: [], projects: [], dates: [], concepts: [] },
            confidence: 0.3,
            reasoning: "rule-based stub"
          };
        }
        if (/\d{4}-\d{2}-\d{2}/.test(note.content)) {
          return {
            folder: "Notes",
            tags: ["daily"],
            links: [],
            entities: { people: [], projects: [], dates: [], concepts: [] },
            confidence: 0.3,
            reasoning: "rule-based stub"
          };
        }
        return {
          folder: "Notes",
          tags: [],
          links: [],
          entities: { people: [], projects: [], dates: [], concepts: [] },
          confidence: 0.3,
          reasoning: "rule-based stub"
        };
      }
    };
  }
});

// code/src/engines/MultiAgentEngine.ts
var MultiAgentEngine_exports = {};
__export(MultiAgentEngine_exports, {
  BudgetExceededError: () => BudgetExceededError,
  MultiAgentEngine: () => MultiAgentEngine,
  SingleAgentEngine: () => SingleAgentEngine,
  StubEngine: () => StubEngine
});
var BudgetExceededError, MultiAgentEngine;
var init_MultiAgentEngine = __esm({
  "code/src/engines/MultiAgentEngine.ts"() {
    init_ClassifierAgent();
    init_LinkerAgent();
    init_ExtractorAgent();
    init_AggregatorAgent();
    init_cost();
    init_StubEngine();
    init_SingleAgentEngine();
    BudgetExceededError = class extends Error {
      constructor(msg) {
        super(msg);
        this.name = "BudgetExceededError";
      }
    };
    MultiAgentEngine = class {
      constructor(llm, metrics, config) {
        this.llm = llm;
        this.metrics = metrics;
        this.config = config;
      }
      classifier = new ClassifierAgent();
      linker = new LinkerAgent();
      extractor = new ExtractorAgent();
      aggregator = new AggregatorAgent();
      async triage(note, ctx) {
        const start = performance.now();
        if (this.config.architecture === "sequential" || this.config.architecture === "debate") {
          throw new Error(`Not implemented: ${this.config.architecture} \u2014 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u044D\u0442\u0430\u043F`);
        }
        if (this.config.architecture !== "parallel") {
          throw new Error(`Not implemented: ${this.config.architecture} \u2014 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u044D\u0442\u0430\u043F`);
        }
        const enabled = this.config.enabledAgents || [];
        if (!enabled.length)
          throw new Error("No enabled agents");
        const maxTotal = this.config.maxTokensPerNote || 1024;
        if (maxTotal < enabled.length)
          throw new BudgetExceededError("Insufficient output token budget");
        const perAgent = Math.floor(maxTotal / enabled.length);
        let inputUsed = 0, outputUsed = 0, reservedUsd = 0;
        const model2 = this.config.agentsConfig?.model || this.config.model || "gpt-4o-mini";
        const pricing = this.config.totalBudgetUsd === void 0 ? void 0 : getPricingFor(model2);
        const tracked = { complete: async (system, user, opts) => {
          const estimate = new TextEncoder().encode(system + user).length + 128;
          const reserve2 = pricing ? (estimate * pricing.inputPer1M + perAgent * pricing.outputPer1M) / 1e6 : 0;
          if (pricing && reservedUsd + reserve2 > this.config.totalBudgetUsd)
            throw new BudgetExceededError("Budget admission denied");
          reservedUsd += reserve2;
          const res = await this.llm.complete(system, user, { ...opts, maxTokens: perAgent });
          inputUsed += res.usage.inputTokens;
          outputUsed += res.usage.outputTokens;
          return res;
        } };
        this.metrics.start(note.path, "mas-parallel");
        const agentConfig = {
          model: this.config.agentsConfig?.model || this.config.model || "gpt-4o-mini",
          temperature: this.config.agentsConfig?.temperature ?? 0,
          maxTokensPerNote: perAgent
        };
        const tasks = [];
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
        const failed = settled.find((x) => x.status === "rejected");
        if (failed) {
          this.metrics.end({ inputTokens: inputUsed, outputTokens: outputUsed });
          throw failed.reason;
        }
        const outputs = settled.map((x) => x.value);
        const result = this.aggregator.run(outputs);
        let inputTokens = 0;
        let outputTokens = 0;
        const agentBreakdown = [];
        for (const o of outputs) {
          inputTokens += o.usage.inputTokens || 0;
          outputTokens += o.usage.outputTokens || 0;
          agentBreakdown.push({ name: o.field, inputTokens: o.usage.inputTokens, outputTokens: o.usage.outputTokens, wallClockMs: o.wallClockMs });
        }
        this.metrics.end({ inputTokens, outputTokens }, { agentBreakdown, useMessaging: this.config.useMessaging, useSharedMemory: this.config.useSharedMemory });
        result.wallClockMs = performance.now() - start;
        return result;
      }
    };
  }
});

// code/src/research/tools/search.ts
var search_exports = {};
__export(search_exports, {
  TOKEN_RE: () => TOKEN_RE,
  basename: () => basename,
  buildSearchIndex: () => buildSearchIndex,
  searchVault: () => searchVault,
  tokenize: () => tokenize
});
function tokenize(text) {
  const raw = text.toLowerCase().match(TOKEN_RE) || [];
  return raw.filter((t) => t.length > 1 && !STOP_WORDS.has(t));
}
function basename(path2) {
  const file = path2.split("/").pop() || path2;
  return file.replace(/\.md$/i, "");
}
function buildSearchIndex(notes) {
  const docs = [];
  const df = /* @__PURE__ */ new Map();
  const byPath = /* @__PURE__ */ new Map();
  const byTitle = /* @__PURE__ */ new Map();
  let totalLen = 0;
  for (const note of notes) {
    const tokens = tokenize(note.content || "");
    const tf = /* @__PURE__ */ new Map();
    for (const t of tokens)
      tf.set(t, (tf.get(t) || 0) + 1);
    for (const term of tf.keys())
      df.set(term, (df.get(term) || 0) + 1);
    const doc2 = {
      path: note.path,
      title: basename(note.path),
      content: note.content || "",
      tokens,
      tf,
      len: tokens.length
    };
    docs.push(doc2);
    byPath.set(doc2.path, doc2);
    if (!byTitle.has(doc2.title))
      byTitle.set(doc2.title, doc2);
    totalLen += doc2.len;
  }
  return {
    docs,
    df,
    avgDocLen: docs.length ? totalLen / docs.length : 0,
    byPath,
    byTitle
  };
}
function idf(term, index2) {
  const n = index2.docs.length;
  const d = index2.df.get(term) || 0;
  return Math.log(1 + (n - d + 0.5) / (d + 0.5));
}
function makeSnippet(content, terms, maxLen = 200) {
  if (!content)
    return "";
  const lower = content.toLowerCase();
  let best = -1;
  for (const t of terms) {
    const idx = lower.indexOf(t);
    if (idx >= 0 && (best === -1 || idx < best))
      best = idx;
  }
  if (best === -1)
    return content.slice(0, maxLen);
  const start = Math.max(0, best - Math.floor(maxLen / 3));
  const end = Math.min(content.length, start + maxLen);
  return content.slice(start, end);
}
function searchVault(query, k, index2) {
  const terms = tokenize(query || "");
  if (!terms.length || !index2.docs.length)
    return [];
  const scores = /* @__PURE__ */ new Map();
  const matchedTerms = /* @__PURE__ */ new Map();
  for (const doc2 of index2.docs) {
    let score = 0;
    const hitTerms = [];
    for (const term of terms) {
      const tf = doc2.tf.get(term);
      if (!tf)
        continue;
      const denom = tf + K1 * (1 - B + B * doc2.len / (index2.avgDocLen || 1));
      score += idf(term, index2) * (tf * (K1 + 1) / denom);
      hitTerms.push(term);
    }
    if (score > 0) {
      scores.set(doc2.path, score);
      matchedTerms.set(doc2.path, hitTerms);
    }
  }
  const hits = [];
  for (const [p, score] of scores) {
    const doc2 = index2.byPath.get(p);
    hits.push({
      title: doc2.title,
      path: doc2.path,
      snippet: makeSnippet(doc2.content, matchedTerms.get(p) || []),
      score: Math.round(score * 1e6) / 1e6
    });
  }
  hits.sort((a, b) => b.score - a.score || a.path.localeCompare(b.path));
  return hits.slice(0, Math.max(0, k));
}
var STOP_WORDS, TOKEN_RE, K1, B;
var init_search = __esm({
  "code/src/research/tools/search.ts"() {
    STOP_WORDS = /* @__PURE__ */ new Set([
      // english
      "a",
      "an",
      "the",
      "and",
      "or",
      "but",
      "if",
      "then",
      "than",
      "that",
      "this",
      "these",
      "those",
      "is",
      "are",
      "was",
      "were",
      "be",
      "been",
      "being",
      "to",
      "of",
      "in",
      "on",
      "at",
      "by",
      "for",
      "with",
      "about",
      "as",
      "from",
      "into",
      "it",
      "its",
      "we",
      "i",
      "you",
      "he",
      "she",
      "they",
      "do",
      "does",
      "did",
      "not",
      "no",
      "so",
      "such",
      "there",
      "here",
      "what",
      "which",
      "who",
      "how",
      "my",
      "our",
      "your",
      "can",
      "will",
      "would",
      "should",
      "could",
      "have",
      "has",
      "had",
      // russian
      "\u0438",
      "\u0432",
      "\u0432\u043E",
      "\u043D\u0435",
      "\u0447\u0442\u043E",
      "\u043E\u043D",
      "\u043D\u0430",
      "\u044F",
      "\u0441",
      "\u0441\u043E",
      "\u043A\u0430\u043A",
      "\u0430",
      "\u0442\u043E",
      "\u0432\u0441\u0435",
      "\u043E\u043D\u0430",
      "\u0442\u0430\u043A",
      "\u0435\u0433\u043E",
      "\u043D\u043E",
      "\u0434\u0430",
      "\u0442\u044B",
      "\u043A",
      "\u0443",
      "\u0436\u0435",
      "\u0432\u044B",
      "\u0437\u0430",
      "\u0431\u044B",
      "\u043F\u043E",
      "\u0442\u043E\u043B\u044C\u043A\u043E",
      "\u0435\u0435",
      "\u043C\u043D\u0435",
      "\u0431\u044B\u043B\u043E",
      "\u0432\u043E\u0442",
      "\u043E\u0442",
      "\u043C\u0435\u043D\u044F",
      "\u0435\u0449\u0435",
      "\u043D\u0435\u0442",
      "\u043E",
      "\u0438\u0437",
      "\u0435\u043C\u0443",
      "\u0442\u0435\u043F\u0435\u0440\u044C",
      "\u043A\u043E\u0433\u0434\u0430",
      "\u0434\u0430\u0436\u0435",
      "\u043D\u0443",
      "\u0432\u0434\u0440\u0443\u0433",
      "\u043B\u0438",
      "\u0435\u0441\u043B\u0438",
      "\u0443\u0436\u0435",
      "\u0438\u043B\u0438",
      "\u043D\u0438",
      "\u0431\u044B\u0442\u044C",
      "\u0431\u044B\u043B",
      "\u043D\u0435\u0433\u043E",
      "\u0434\u043E",
      "\u0432\u0430\u0441",
      "\u043D\u0438\u0431\u0443\u0434\u044C",
      "\u043E\u043F\u044F\u0442\u044C",
      "\u0443\u0436",
      "\u0432\u0430\u043C",
      "\u0432\u0435\u0434\u044C",
      "\u0442\u0430\u043C",
      "\u043F\u043E\u0442\u043E\u043C",
      "\u0441\u0435\u0431\u044F",
      "\u043D\u0438\u0447\u0435\u0433\u043E",
      "\u0435\u0439",
      "\u043C\u043E\u0436\u0435\u0442",
      "\u043E\u043D\u0438",
      "\u0442\u0443\u0442",
      "\u0433\u0434\u0435",
      "\u0435\u0441\u0442\u044C",
      "\u043D\u0430\u0434\u043E",
      "\u043D\u0435\u0439",
      "\u0434\u043B\u044F",
      "\u043C\u044B",
      "\u0442\u0435\u0431\u044F",
      "\u0438\u0445",
      "\u0447\u0435\u043C",
      "\u0431\u044B\u043B\u0430",
      "\u0441\u0430\u043C",
      "\u0447\u0442\u043E\u0431",
      "\u0431\u0435\u0437",
      "\u0431\u0443\u0434\u0442\u043E",
      "\u0447\u0435\u0433\u043E",
      "\u0440\u0430\u0437",
      "\u0442\u043E\u0436\u0435",
      "\u0441\u0435\u0431\u0435",
      "\u043F\u043E\u0434",
      "\u0431\u0443\u0434\u0435\u0442",
      "\u0436",
      "\u0442\u043E\u0433\u0434\u0430",
      "\u043A\u0442\u043E",
      "\u044D\u0442\u043E\u0442",
      "\u0442\u043E\u0433\u043E",
      "\u043F\u043E\u0442\u043E\u043C\u0443",
      "\u044D\u0442\u043E\u0433\u043E",
      "\u043A\u0430\u043A\u043E\u0439",
      "\u0441\u043E\u0432\u0441\u0435\u043C",
      "\u043D\u0438\u043C",
      "\u0437\u0434\u0435\u0441\u044C",
      "\u044D\u0442\u043E\u043C",
      "\u043E\u0434\u0438\u043D",
      "\u043F\u043E\u0447\u0442\u0438",
      "\u043C\u043E\u0439",
      "\u0442\u0435\u043C",
      "\u0447\u0442\u043E\u0431\u044B",
      "\u043D\u0435\u0435",
      " \u0441\u0435\u0439\u0447\u0430\u0441",
      "\u0431\u044B\u043B\u0438",
      "\u043A\u0443\u0434\u0430",
      "\u0437\u0430\u0447\u0435\u043C",
      "\u0432\u0441\u0435\u0445",
      "\u043D\u0438\u043A\u043E\u0433\u0434\u0430",
      "\u043C\u043E\u0436\u043D\u043E",
      "\u043F\u0440\u0438",
      "\u043D\u0430\u043A\u043E\u043D\u0435\u0446",
      "\u0434\u0432\u0430",
      "\u043E\u0431",
      "\u0434\u0440\u0443\u0433\u043E\u0439",
      "\u0445\u043E\u0442\u044C",
      "\u043F\u043E\u0441\u043B\u0435",
      "\u043D\u0430\u0434",
      "\u0431\u043E\u043B\u044C\u0448\u0435",
      "\u0442\u043E\u0442",
      "\u0447\u0435\u0440\u0435\u0437",
      "\u044D\u0442\u0438",
      "\u043D\u0430\u0441",
      "\u043F\u0440\u043E",
      "\u0432\u0441\u0435\u0433\u043E",
      "\u043D\u0438\u0445",
      "\u043A\u0430\u043A\u0430\u044F",
      "\u043C\u043D\u043E\u0433\u043E",
      "\u0440\u0430\u0437\u0432\u0435",
      "\u0442\u0440\u0438",
      "\u044D\u0442\u0443",
      "\u043C\u043E\u044F",
      "\u0432\u043F\u0440\u043E\u0447\u0435\u043C",
      "\u0445\u043E\u0440\u043E\u0448\u043E",
      "\u0441\u0432\u043E\u044E",
      "\u044D\u0442\u043E\u0439",
      "\u043F\u0435\u0440\u0435\u0434",
      "\u0438\u043D\u043E\u0433\u0434\u0430",
      "\u043B\u0443\u0447\u0448\u0435",
      "\u0447\u0443\u0442\u044C",
      "\u0442\u043E\u043C",
      "\u043D\u0435\u043B\u044C\u0437\u044F",
      "\u0442\u0430\u043A\u043E\u0439",
      "\u0438\u043C",
      "\u0431\u043E\u043B\u0435\u0435",
      "\u0432\u0441\u0435\u0433\u0434\u0430",
      "\u043A\u043E\u043D\u0435\u0447\u043D\u043E",
      "\u0432\u0441\u044E",
      "\u043C\u0435\u0436\u0434\u0443"
    ]);
    TOKEN_RE = /[\p{L}\p{N}]+/gu;
    K1 = 1.5;
    B = 0.75;
  }
});

// code/src/research/tools/answer.ts
function extractWikilinks(text) {
  const out = [];
  const re = /\[\[([^\]]+)\]\]/g;
  let m;
  while ((m = re.exec(text || "")) !== null) {
    const raw = m[1].split("|")[0].split("#")[0].trim();
    if (raw)
      out.push(raw);
  }
  return out;
}
function resolveCitation(citation, index2) {
  const raw = (citation || "").trim();
  if (!raw)
    return null;
  const noExt = raw.replace(/\.md$/i, "");
  if (index2.byPath.has(raw))
    return raw;
  if (index2.byPath.has(noExt))
    return noExt;
  for (const p of index2.byPath.keys()) {
    if (p.replace(/\.md$/i, "") === noExt)
      return p;
  }
  const base2 = basename(raw);
  const matches = index2.docs.filter((d) => d.title === base2);
  if (!raw.includes("/") && matches.length === 1)
    return matches[0].path;
  return null;
}
function validateCitations(citations, index2) {
  const valid = [];
  const invalid = [];
  for (const c of citations || []) {
    const resolved = resolveCitation(c, index2);
    if (!resolved) {
      invalid.push(c);
      continue;
    }
    if (!valid.includes(resolved))
      valid.push(resolved);
  }
  return { valid, invalid };
}
function normalizeFinalPayload(raw) {
  const answer = typeof raw?.answer === "string" ? raw.answer : typeof raw?.text === "string" ? raw.text : "";
  const citations = Array.isArray(raw?.citations) ? raw.citations.filter((c) => typeof c === "string") : [];
  const gaps = Array.isArray(raw?.gaps) ? raw.gaps.filter((g) => typeof g === "string") : [];
  return { answer, citations, gaps };
}
var init_answer = __esm({
  "code/src/research/tools/answer.ts"() {
    init_search();
  }
});

// code/src/research/tools/read.ts
function resolveNotePath(title, index2) {
  const raw = (title || "").trim();
  if (!raw)
    throw new Error("Note not found: (empty title)");
  const candidates = [raw, raw.replace(/\.md$/i, "")];
  for (const c of candidates) {
    if (index2.byPath.has(c))
      return c;
  }
  for (const c of candidates) {
    const norm = c.replace(/\.md$/i, "");
    if (index2.byPath.has(norm))
      return norm;
    for (const p of index2.byPath.keys()) {
      if (p.replace(/\.md$/i, "") === norm)
        return p;
    }
  }
  const base2 = basename(raw);
  const matches = index2.docs.filter((d) => d.title === base2);
  if (!raw.includes("/") && matches.length === 1)
    return matches[0].path;
  throw new Error(`Note not found: ${raw}`);
}
var init_read = __esm({
  "code/src/research/tools/read.ts"() {
    init_search();
  }
});

// code/src/research/session.ts
function payload(data) {
  return normalizeFinalPayload(data?.finalAnswer ?? data);
}
var ResearchSession, incomplete;
var init_session = __esm({
  "code/src/research/session.ts"() {
    init_cost();
    init_parseJson();
    init_answer();
    init_search();
    init_read();
    ResearchSession = class {
      constructor(deps, id, questionId) {
        this.deps = deps;
        this.id = id;
        this.questionId = questionId;
        this.pricing = getPricingFor(deps.config.model);
      }
      started = performance.now();
      steps = [];
      evidence = [];
      calls = 0;
      input = 0;
      output = 0;
      cost = 0;
      failedCalls = 0;
      reservedInput = 0;
      reservedOutput = 0;
      reservedCost = 0;
      pricing;
      log(type, content, extra = {}) {
        this.steps.push({ stepIndex: this.steps.length, type, content, ...extra });
      }
      get remainingCalls() {
        return this.deps.budget.maxLlmCalls - this.calls;
      }
      meter() {
        return { inputTokens: this.input, outputTokens: this.output, costUsd: this.cost, wallClockMs: Math.round(performance.now() - this.started), llmCalls: this.calls, failedCalls: this.failedCalls };
      }
      async call(agent, prompt, user) {
        const system = loadPrompt(prompt);
        if (!system)
          throw new Error(`Missing prompt: ${prompt}`);
        const b = this.deps.budget;
        const estimate = new TextEncoder().encode(system + user).length + 128;
        const maxOut = Math.min(this.deps.config.maxTokensPerCall, (b.maxOutputTokens ?? Infinity) - this.output - this.reservedOutput);
        const reserve2 = (estimate * this.pricing.inputPer1M + maxOut * this.pricing.outputPer1M) / 1e6;
        if (this.remainingCalls <= 0 || maxOut < 1 || this.input + this.reservedInput + estimate > (b.maxInputTokens ?? Infinity) || this.cost + this.reservedCost + reserve2 > b.maxUsd || performance.now() - this.started >= (b.maxWallClockMs ?? Infinity)) {
          this.log("observation", "Budget admission denied", { agent });
          return null;
        }
        this.calls++;
        this.reservedInput += estimate;
        this.reservedOutput += maxOut;
        this.reservedCost += reserve2;
        const start = performance.now();
        try {
          const res = await this.deps.llm.complete(system, user, { agent, prompt, model: this.deps.config.model, maxTokens: maxOut, temperature: 0 });
          const u = res.usage;
          this.input += u.inputTokens;
          this.output += u.outputTokens;
          const costUsd = billed(this.deps.config.model, u);
          this.cost += costUsd;
          const stats = { agent, usage: u, costUsd, wallClockMs: performance.now() - start, decision: res.decision };
          if (this.deps.config.model === "deepseek-flash" && u.actualModel !== "deepseek-flash") {
            this.failedCalls++;
            this.log("observation", "Unexpected provider model", stats);
            return null;
          }
          this.deps.metrics.record(`research:${this.questionId}`, this.id, start, u, { quality: "unknown" });
          const parsed = parseAgentJson(res.text);
          if (!parsed.ok) {
            this.log("observation", `Parse error: ${parsed.error}`, stats);
            return void 0;
          }
          this.log("message", `Response from ${agent}`, { ...stats, toolOutput: parsed.data });
          return parsed.data;
        } catch (e) {
          this.failedCalls++;
          this.log("observation", `LLM call failed: ${String(e)}`, { agent, wallClockMs: performance.now() - start });
          return null;
        } finally {
          this.reservedInput -= estimate;
          this.reservedOutput -= maxOut;
          this.reservedCost -= reserve2;
        }
      }
      search(query, agent, k = 5, parent) {
        const hits = searchVault(query, k, this.deps.searchIndex);
        for (const h of hits)
          this.add({ path: h.path, excerpt: h.snippet, via: query, parent, agent });
        const result = hits.length ? JSON.stringify(hits.map((h) => ({ title: h.path, snippet: h.snippet, score: h.score }))) : "No results.";
        this.log("action", `search(${query})`, { agent, tool: "search", toolInput: query });
        this.log("observation", result, { agent, tool: "search", toolOutput: { hits: hits.map((h) => h.path), parent } });
        return result;
      }
      read(raw, agent, parent) {
        this.log("action", `read(${raw})`, { agent, tool: "read", toolInput: raw });
        let result;
        try {
          const match = /^(.*)@([0-9]+)$/.exec(raw);
          const offset = match ? Number(match[2]) : 0;
          const path2 = resolveNotePath(match ? match[1] : raw, this.deps.searchIndex);
          result = this.deps.searchIndex.byPath.get(path2).content.slice(offset, offset + 2e3);
          this.add({ path: path2, excerpt: result, via: offset ? "read@" + offset : "read", parent, agent });
          this.log("observation", result, { agent, tool: "read", toolOutput: { path: path2, parent, offset } });
        } catch {
          result = `Note not found: ${raw}`;
          this.log("observation", result, { agent, tool: "read" });
        }
        return result;
      }
      add(e) {
        if (!this.evidence.some((x) => x.path === e.path && x.excerpt === e.excerpt && x.agent === e.agent))
          this.evidence.push(e);
      }
      finish(raw, status = "completed", allowed = this.evidence) {
        const { valid, invalid } = validateCitations([.../* @__PURE__ */ new Set([...raw.citations, ...extractWikilinks(raw.answer)])], this.deps.searchIndex);
        const paths = new Set(allowed.map((e) => e.path));
        const citations = valid.filter((p) => paths.has(p));
        invalid.push(...valid.filter((p) => !paths.has(p)));
        if (invalid.length && status === "completed")
          status = "unverified";
        this.log("final", raw.answer, { toolOutput: { citations, invalidCitations: invalid, gaps: raw.gaps, llmCalls: this.calls, forced_finish: status !== "completed", status } });
        return { text: raw.answer, citations, gaps: raw.gaps, trace: { steps: this.steps }, evidence: [...allowed], status, usage: { inputTokens: this.input, outputTokens: this.output, costUsd: this.cost, wallClockMs: Math.round(performance.now() - this.started), llmCalls: this.calls, failedCalls: this.failedCalls } };
      }
    };
    incomplete = (reason) => ({ answer: "\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u0445 \u0434\u0430\u043D\u043D\u044B\u0445 \u0434\u043B\u044F \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u043E\u0442\u0432\u0435\u0442\u0430.", citations: [], gaps: [reason] });
  }
});

// code/src/research/engines/BaselineEngine.ts
var BaselineEngine;
var init_BaselineEngine = __esm({
  "code/src/research/engines/BaselineEngine.ts"() {
    init_session();
    init_search();
    BaselineEngine = class {
      id = "baseline";
      async solve(question, deps) {
        const s = new ResearchSession(deps, this.id, question.id);
        const hits = searchVault(question.text, 10, deps.searchIndex);
        const notes = hits.map((h) => ({ path: h.path, content: s.read(h.path, "baseline") }));
        const user = `QUESTION: ${question.text}

NOTES (${notes.length}):
` + notes.map((n, i) => `[${i + 1}] title: ${n.path}
content: ${n.content}`).join("\n\n");
        const data = await s.call("baseline", "research/baseline.system.md", user);
        const p = payload(data);
        const a = s.finish(p.answer ? p : incomplete("No valid final answer"), p.answer ? "completed" : "incomplete");
        a.trace.steps[a.trace.steps.length - 1].toolOutput.retrievalHits = hits.map((h) => ({ path: h.path, score: h.score }));
        return a;
      }
    };
  }
});

// code/src/research/engines/ReActEngine.ts
async function research(s, question, agent, maxCalls, feedback = "", previous = []) {
  const history = [];
  const searches = /* @__PURE__ */ new Set();
  const reads = /* @__PURE__ */ new Set();
  let parent;
  const context = () => `QUESTION: ${question}
${feedback ? `FEEDBACK: ${feedback}
` : ""}${previous.length ? `PRIOR EVIDENCE: ${JSON.stringify(previous)}
` : ""}
HISTORY:
${history.join("\n\n")}
Respond with the next JSON step.`;
  for (let i = 0; i < maxCalls && s.remainingCalls > 0; i++) {
    const synthesis = i === maxCalls - 1 || s.remainingCalls === 1;
    const data = await s.call(agent, synthesis ? "research/react.synthesis.system.md" : "research/react.system.md", context());
    if (data === null)
      break;
    if (data === void 0) {
      history.push("Parse error: retry with valid JSON.");
      continue;
    }
    if (synthesis || data.action === "finish") {
      const p = payload(data);
      return p.answer ? p : null;
    }
    const action = String(data.action ?? "");
    const input = String(data.actionInput ?? "").trim();
    s.log("thought", String(data.thought ?? ""), { agent });
    let observation;
    if (action === "search") {
      if (!input)
        observation = "Empty query";
      else if (searches.has(input.toLowerCase()))
        observation = `Search query "${input}" was already used`;
      else {
        searches.add(input.toLowerCase());
        observation = s.search(input, agent, 5, parent);
      }
    } else if (action === "read") {
      if (reads.has(input))
        observation = "Note already read; use previous observation.";
      else {
        reads.add(input);
        observation = s.read(input, agent, parent);
        if (!observation.startsWith("Note not found:"))
          parent = input;
      }
    } else
      observation = "Unknown action; use search, read or finish.";
    if (action === "search" && (!input || observation.includes("already used")) || action === "read" && observation.startsWith("Note already") || !["search", "read"].includes(action))
      s.log("observation", observation, { agent });
    history.push(`Thought: ${String(data.thought ?? "")}
Action: ${action}(${input})
Observation: ${observation}`);
  }
  return null;
}
var ReActEngine;
var init_ReActEngine = __esm({
  "code/src/research/engines/ReActEngine.ts"() {
    init_session();
    ReActEngine = class {
      id = "react";
      async solve(question, deps) {
        const s = new ResearchSession(deps, this.id, question.id);
        const draft = await research(s, question.text, "researcher", Math.min(deps.config.maxSteps ?? deps.budget.maxLlmCalls, deps.budget.maxLlmCalls));
        return s.finish(draft ?? incomplete("Research limit or invalid response"), draft ? "completed" : "incomplete");
      }
    };
  }
});

// code/src/research/agents/CriticAgent.ts
var CriticAgent;
var init_CriticAgent = __esm({
  "code/src/research/agents/CriticAgent.ts"() {
    CriticAgent = class {
      async review(s, question, draft) {
        const data = await s.call("critic", "research/critic.system.md", JSON.stringify({ question, draft, evidence: s.evidence }));
        if (!data || !["accept", "revise", "needs_research"].includes(data.verdict) || !Array.isArray(data.issues) || !Array.isArray(data.followUpQueries))
          return null;
        const issues = data.issues.filter((x) => typeof x === "string");
        const followUpQueries = data.followUpQueries.filter((x) => typeof x === "string").slice(0, 3);
        if (data.verdict === "accept" && issues.length)
          return null;
        if (data.verdict === "needs_research" && !followUpQueries.length)
          return null;
        return { verdict: data.verdict, issues, followUpQueries };
      }
    };
  }
});

// code/src/research/engines/SelfReflectionEngine.ts
var SelfReflectionEngine;
var init_SelfReflectionEngine = __esm({
  "code/src/research/engines/SelfReflectionEngine.ts"() {
    init_session();
    init_ReActEngine();
    init_answer();
    init_CriticAgent();
    SelfReflectionEngine = class {
      id = "self-reflection";
      async solve(question, deps) {
        const s = new ResearchSession(deps, this.id, question.id), cfg2 = deps.config;
        const max = cfg2.maxReflectionIterations ?? 2;
        if (!Number.isInteger(max) || max < 0)
          throw Error("maxReflectionIterations must be a nonnegative integer");
        const quota = Math.min(cfg2.maxSteps ?? 6, cfg2.draftCalls ?? 7, deps.budget.maxLlmCalls);
        const initial = await research(s, question.text, "researcher", quota);
        if (!initial)
          return s.finish(incomplete("No draft"), "incomplete");
        return this.reviewFrom(s, question.text, initial);
      }
      // Shared path for natural drafts and the separate, controlled critic study.
      async reviewFrom(s, questionText, initial) {
        const cfg2 = s.deps.config, max = cfg2.maxReflectionIterations ?? 2;
        if (!Number.isInteger(max) || max < 0)
          throw Error("Invalid reflection limit");
        const draftUsage = s.meter();
        const validation = validateCitations([...initial.citations, ...extractWikilinks(initial.answer)], s.deps.searchIndex);
        const citations = validation.valid.filter((p) => s.evidence.some((e) => e.path === p));
        const valid = !validation.invalid.length && citations.length === validation.valid.length;
        const enabled = cfg2.reflectionEnabled !== false && max > 0;
        const critic = new CriticAgent(), seen = /* @__PURE__ */ new Set(), iterations = [];
        const evidence = [...s.evidence];
        let draft = initial, accepted = !enabled, stop = enabled ? "budget" : "disabled";
        for (let i = 1; enabled && i <= max && s.remainingCalls > 0; i++) {
          const before = draft, b = s.meter(), searches = [];
          const c = await critic.review(s, questionText, draft);
          if (c)
            s.log("message", "Critic \u2192 researcher: " + c.verdict, { agent: "critic", toolOutput: c });
          let again = false;
          if (!c)
            stop = "invalid_or_unavailable_critic";
          else if (c.verdict === "accept") {
            accepted = true;
            stop = "accepted";
          } else if (i === max)
            stop = "iteration_limit";
          else if (s.remainingCalls < 2)
            stop = "budget";
          else {
            if (c.verdict === "needs_research" && cfg2.allowFollowUpSearch !== false)
              for (const q of c.followUpQueries) {
                const key = q.trim().toLowerCase();
                if (!key || seen.has(key))
                  continue;
                seen.add(key);
                searches.push(q);
                const raw = s.search(q, "researcher");
                if (raw !== "No results.")
                  for (const hit of JSON.parse(raw).slice(0, 2))
                    s.read(hit.title, "researcher");
              }
            const rev = payload(await s.call("researcher", "research/revision.system.md", JSON.stringify({ question: questionText, draft, critique: c, evidence: s.evidence })));
            if (rev.answer) {
              draft = rev;
              again = true;
              stop = "budget";
            } else
              stop = "revision_failed";
          }
          const a = s.meter();
          iterations.push({
            iteration: i,
            ...cfg2.saveIntermediateAnswers === false ? {} : { before, after: draft },
            critique: c,
            searches,
            revised: again,
            usage: { inputTokens: a.inputTokens - b.inputTokens, outputTokens: a.outputTokens - b.outputTokens, wallClockMs: a.wallClockMs - b.wallClockMs, costUsd: a.costUsd - b.costUsd, llmCalls: a.llmCalls - b.llmCalls, failedCalls: a.failedCalls - b.failedCalls }
          });
          if (!again)
            break;
        }
        const answer = s.finish(draft, accepted ? "completed" : "unverified");
        if (cfg2.saveIntermediateAnswers !== false)
          answer.draft = { text: initial.answer, citations, gaps: initial.gaps, evidence, status: valid ? "completed" : "unverified" };
        answer.reflection = { stop, iterations, draftUsage };
        return answer;
      }
    };
  }
});

// code/src/research/engines/ParallelResearchEngine.ts
var ParallelResearchEngine;
var init_ParallelResearchEngine = __esm({
  "code/src/research/engines/ParallelResearchEngine.ts"() {
    init_session();
    init_ReActEngine();
    ParallelResearchEngine = class {
      id = "parallel-research";
      async solve(question, deps) {
        const s = new ResearchSession(deps, this.id, question.id);
        const plan2 = await s.call("planner", "research/planner.system.md", question.text);
        const tasks = Array.isArray(plan2?.tasks) ? Array.from(new Set(plan2.tasks.filter((x) => typeof x === "string" && x.trim()).map((x) => x.trim()))).slice(0, 2) : [];
        if (tasks.length !== 2 || s.remainingCalls < 3)
          return s.finish(incomplete("Invalid plan or insufficient budget"), "incomplete");
        const quota = Math.floor((s.remainingCalls - 1) / 2);
        const results = await Promise.all(tasks.map((task, i) => research(s, `${question.text}
Assigned subtask: ${task}`, `worker-${i + 1}`, quota)));
        const merged = payload(await s.call("aggregator", "research/revision.system.md", JSON.stringify({ question: question.text, branches: results, ...deps.config.shareEvidence === false ? {} : { evidence: s.evidence } })));
        return s.finish(merged.answer ? merged : incomplete("Aggregation failed"), merged.answer ? results.every(Boolean) ? "completed" : "unverified" : "incomplete");
      }
    };
  }
});

// code/src/research/engines/index.ts
var engines_exports = {};
__export(engines_exports, {
  BaselineEngine: () => BaselineEngine,
  ParallelResearchEngine: () => ParallelResearchEngine,
  RESEARCH_ENGINE_IDS: () => RESEARCH_ENGINE_IDS,
  ReActEngine: () => ReActEngine,
  SelfReflectionEngine: () => SelfReflectionEngine,
  createResearchEngine: () => createResearchEngine
});
function createResearchEngine(id, deps) {
  switch (id) {
    case "baseline":
      return new BaselineEngine();
    case "react":
      return new ReActEngine();
    case "self-reflection":
      return new SelfReflectionEngine();
    case "parallel-research":
      return new ParallelResearchEngine();
    default:
      throw new Error(`Unknown research engine: ${id}. Available: ${RESEARCH_ENGINE_IDS.join(", ")}`);
  }
}
var RESEARCH_ENGINE_IDS;
var init_engines = __esm({
  "code/src/research/engines/index.ts"() {
    init_BaselineEngine();
    init_ReActEngine();
    init_BaselineEngine();
    init_ReActEngine();
    init_SelfReflectionEngine();
    init_ParallelResearchEngine();
    RESEARCH_ENGINE_IDS = ["baseline", "react", "parallel-research", "self-reflection"];
  }
});

// code/src/config/defaultConfig.ts
var defaultConfig;
var init_defaultConfig = __esm({
  "code/src/config/defaultConfig.ts"() {
    defaultConfig = {
      paths: {
        inbox: "00-Inbox/",
        resultsDir: "experiments/results/"
      },
      model: "gpt-4o-mini",
      maxTokensPerNote: 1024,
      totalBudgetUsd: 5,
      temperature: 0,
      seed: 12345,
      prices: {
        // Prices per 1M tokens; update if model changes
        inputPer1M: 0.15,
        outputPer1M: 0.6
      }
    };
  }
});

// code/src/metrics/MetricsCollector.ts
var MetricsCollector_exports = {};
__export(MetricsCollector_exports, {
  MetricsCollector: () => MetricsCollector
});
var MetricsCollector;
var init_MetricsCollector = __esm({
  "code/src/metrics/MetricsCollector.ts"() {
    init_defaultConfig();
    init_cost();
    MetricsCollector = class {
      startTime;
      notePath;
      engineId;
      metrics = [];
      runMeta = {};
      setRunMeta(meta) {
        this.runMeta = meta;
      }
      start(notePath, engineId) {
        this.notePath = notePath;
        this.engineId = engineId;
        this.startTime = performance.now();
      }
      end(usage, extra) {
        if (this.startTime === void 0) {
          throw new Error("MetricsCollector.end called without start");
        }
        return this.record(this.notePath || "", this.engineId || "", this.startTime, usage, extra);
      }
      record(notePath, engineId, started, usage, extra) {
        const wallClockMs = performance.now() - started;
        let costUsd = 0;
        try {
          const pricing = getPricingFor(this.runMeta.model || defaultConfig.model);
          costUsd = computeCost(usage, pricing);
        } catch (e) {
          const priceIn = defaultConfig.prices?.inputPer1M ?? 0.15;
          const priceOut = defaultConfig.prices?.outputPer1M ?? 0.6;
          costUsd = Math.round((usage.inputTokens * priceIn + usage.outputTokens * priceOut) / 1e6 * 1e6) / 1e6;
        }
        const metric = {
          notePath,
          engineId,
          inputTokens: usage.inputTokens,
          outputTokens: usage.outputTokens,
          costUsd,
          wallClockMs,
          quality: extra?.quality === void 0 ? "unknown" : extra.quality,
          timestamp: (/* @__PURE__ */ new Date()).toISOString(),
          runId: this.runMeta.runId,
          configHash: this.runMeta.configHash,
          model: this.runMeta.model,
          seed: this.runMeta.seed,
          agentBreakdown: extra?.agentBreakdown,
          useMessaging: extra?.useMessaging,
          useSharedMemory: extra?.useSharedMemory
        };
        this.metrics.push(metric);
        return metric;
      }
      getAll() {
        return [...this.metrics];
      }
      async exportToJson(path2) {
        const fs3 = await import("fs/promises");
        await fs3.writeFile(path2, JSON.stringify(this.metrics, null, 2), "utf-8");
      }
    };
  }
});

// code/config.json
var require_config = __commonJS({
  "code/config.json"(exports2, module2) {
    module2.exports = {
      maxLlmCalls: 12,
      maxUsd: 0.05,
      maxInputTokens: 6e4,
      maxOutputTokens: 12e3,
      maxTokensPerCall: 1200,
      maxSteps: 12,
      maxWallClockMs: 12e4,
      draftCalls: 7,
      maxReflectionIterations: 2,
      reflectionEnabled: true,
      allowFollowUpSearch: true,
      shareEvidence: true,
      saveIntermediateAnswers: true,
      repeats: 1,
      variants: {
        baseline: { engine: "baseline" },
        react: { engine: "react" },
        "parallel-research": { engine: "parallel-research" },
        "self-reflection": { engine: "self-reflection" },
        "no-reflection": { engine: "self-reflection", reflectionEnabled: false },
        "no-research": { engine: "self-reflection", allowFollowUpSearch: false },
        "no-evidence": { engine: "parallel-research", shareEvidence: false }
      }
    };
  }
});

// code/labels.json
var require_labels = __commonJS({
  "code/labels.json"(exports2, module2) {
    module2.exports = {
      "2": [
        "Operations",
        1,
        "none"
      ],
      "6": [
        "Campaigns",
        5,
        "none"
      ],
      "7": [
        "Campaigns",
        5,
        "none"
      ],
      "8": [
        "Infrastructure",
        15,
        "ambiguous_name"
      ],
      "9": [
        "Coffee-China",
        17,
        "mixed_topics"
      ],
      "24": [
        "Infrastructure",
        23,
        "mixed_topics"
      ],
      "29": [
        "Operations",
        101,
        "near_duplicate"
      ],
      "33": [
        "Infrastructure",
        101,
        "same_day"
      ],
      "36": [
        "Operations",
        121,
        "near_duplicate"
      ],
      "40": [
        "Agents-Infra",
        97,
        "previous_day"
      ],
      "41": [
        "Operations",
        55,
        "previous_day"
      ],
      "42": [
        "Operations",
        38,
        "adjacent_date"
      ],
      "50": [
        "Operations",
        14,
        "mixed_topics"
      ],
      "56": [
        "Operations",
        86,
        "same_day"
      ],
      "57": [
        "Operations",
        19,
        "same_day"
      ],
      "58": [
        "Agents-Infra",
        70,
        "previous_day"
      ],
      "59": [
        "Operations",
        107,
        "previous_day"
      ],
      "67": [
        "Coffee-China",
        112,
        "same_day"
      ],
      "69": [
        "Agents-Infra",
        123,
        "previous_day"
      ],
      "72": [
        "Operations",
        84,
        "same_day"
      ],
      "77": [
        "Operations",
        14,
        "mixed_topics"
      ],
      "80": [
        "Operations",
        95,
        "same_day"
      ],
      "102": [
        "Infrastructure",
        14,
        "mixed_topics"
      ],
      "106": [
        "Operations",
        55,
        "same_day"
      ],
      "118": [
        "Coffee-China",
        109,
        "same_day"
      ]
    };
  }
});

// code/runner.js
var fs2 = require("node:fs");
var crypto = require("node:crypto");
var assert = require("node:assert/strict");
var { OpenAiLlmClient: OpenAiLlmClient2 } = (init_LlmClient(), __toCommonJS(LlmClient_exports));
var { SingleAgentEngine: SingleAgentEngine2 } = (init_SingleAgentEngine(), __toCommonJS(SingleAgentEngine_exports));
var { MultiAgentEngine: MultiAgentEngine2 } = (init_MultiAgentEngine(), __toCommonJS(MultiAgentEngine_exports));
var { createResearchEngine: createResearchEngine2 } = (init_engines(), __toCommonJS(engines_exports));
var { buildSearchIndex: buildSearchIndex2, searchVault: searchVault2, tokenize: tokenize2 } = (init_search(), __toCommonJS(search_exports));
var { MetricsCollector: MetricsCollector2 } = (init_MetricsCollector(), __toCommonJS(MetricsCollector_exports));
var { billed: billed2 } = (init_cost(), __toCommonJS(cost_exports));
var { parseAgentJson: parseAgentJson2 } = (init_parseJson(), __toCommonJS(parseJson_exports));
var model = "deepseek-flash";
var command = process.argv[2];
var fake = command === "test";
if (!["pilot", "run", "test"].includes(command))
  throw Error("Unknown command");
var settings = JSON.parse(fs2.readFileSync(0, "utf8"));
var root = fake ? settings.temp : "private/ledger";
var cfg = { ...require_config(), model };
var doc = JSON.parse(fs2.readFileSync("private/input.json", "utf8"));
var labels = require_labels();
var read = (f) => JSON.parse(fs2.readFileSync(f, "utf8"));
var atomic = (p, x) => {
  fs2.writeFileSync(p + ".part", JSON.stringify(x), { mode: 384 });
  fs2.renameSync(p + ".part", p);
};
fs2.mkdirSync(root, { recursive: true, mode: 448 });
if (fake)
  global.fetch = async () => {
    throw Error("Offline test attempted network");
  };
var provider = new OpenAiLlmClient2(settings.key, "https://api.deepseek.com/chat/completions", model);
var index = {};
var questions = doc.questions;
var variants = Object.keys(cfg.variants);
for (const s of ["studex", "stress"]) {
  const notes = doc.notes.filter((n) => !n.added || s === "stress").map((n) => ({ path: n.path, content: n.content })).sort((a, b) => a.path < b.path ? -1 : 1);
  index[s] = buildSearchIndex2(notes);
}
var base = doc.notes.filter((n) => n.split === "base");
var inbox = doc.notes.filter((n) => n.split === "inbox").sort((a, b) => a.id - b.id);
var ti = buildSearchIndex2(base);
var folders = [...new Set(base.map((n) => n.folder))].sort();
function plan() {
  const jobs2 = [], seen = /* @__PURE__ */ new Set();
  function put(s, n, v) {
    const k = [s, n, v].join("_");
    if (!seen.has(k)) {
      jobs2.push({ k, s, n, v });
      seen.add(k);
    }
  }
  for (const v of variants.slice(0, 4))
    for (const s of ["studex", "stress"])
      put(s, 0, v);
  for (const v of ["single", "parallel"])
    put("triage", 0, v);
  for (let n = 0; n < 24; n++)
    for (let j = 0; j < 7; j++) {
      const v = variants[(j + n) % 7];
      for (const s of (n + j) % 2 ? ["stress", "studex"] : ["studex", "stress"])
        put(s, n, v);
    }
  for (let n = 0; n < 25; n++)
    for (const v of n % 2 ? ["parallel", "single"] : ["single", "parallel"])
      put("triage", n, v);
  assert.equal(jobs2.length, 386);
  return jobs2;
}
var jobs = plan();
function manifest() {
  const m = { fingerprint: settings.fingerprint, jobs, model, cfg, simulation: fake };
  if (fs2.existsSync(root + "/plan.json"))
    assert.deepEqual(read(root + "/plan.json"), m, "Incompatible checkpoint");
  else
    atomic(root + "/plan.json", m);
}
function stub(agent, titles) {
  if (agent === "single" || agent === "classifier" || agent === "linker" || agent === "extractor")
    return { folder: folders[0], links: titles.slice(0, 1), tags: [folders[0].toLowerCase()], entities: [], confidence: 0.8 };
  if (agent === "planner")
    return { tasks: ["one", "two"] };
  if (agent === "critic")
    return { verdict: "accept", issues: [], followUpQueries: [] };
  return { action: "finish", answer: "offline", citations: [], gaps: [] };
}
function reserve(system, user, o) {
  return ((Buffer.byteLength(system + user) + 256) * 0.3 + 1.2 * o.maxTokens) / 1e6;
}
async function run() {
  manifest();
  const history = fs2.readdirSync(root).filter((f) => f.endsWith(".job.json")).map((f) => read(root + "/" + f));
  const done = new Set(history.filter((x) => x.state === "done").map((x) => x.k));
  let used = history.flatMap((r) => r.calls).reduce((a, c) => a + (c.usd ?? c.reserve), 0);
  let count = 0;
  for (const job of jobs.slice(0, command === "pilot" ? 10 : jobs.length)) {
    const { s, n, k, v } = job;
    if (done.has(k))
      continue;
    const item = s === "triage" ? inbox[n] : questions[n];
    const row = { ...job, id: item.id, state: "started", started: (/* @__PURE__ */ new Date()).toISOString(), calls: [] };
    const f = root + "/" + crypto.randomUUID() + ".job.json", save = () => atomic(f, row);
    const start = performance.now(), metrics = new MetricsCollector2();
    metrics.setRunMeta({ model });
    const titles = [], responses = [];
    let blocked = "", inflight = 0;
    const llm = { async complete(system, user, o) {
      if (blocked)
        throw Error("Stopped");
      const a = o.agent || { 0: "single", 1: "classifier", 2: "linker", 3: "extractor" }[v === "single" ? 0 : row.calls.length + 1];
      const est = reserve(system, user, o);
      if (used + inflight + est > settings.cap) {
        blocked = "CAP";
        throw Error("Cap reached");
      }
      const call = { agent: a, reserve: est, start: (/* @__PURE__ */ new Date()).toISOString(), status: "pending" };
      row.calls.push(call);
      inflight += est;
      save();
      const t = performance.now();
      try {
        if (fake && settings.failAt === count + 1 && row.calls.length === 1)
          throw Error("fixture timeout");
        const res = fake ? { text: JSON.stringify(stub(a, titles)), usage: { actualModel: model, inputTokens: 110, outputTokens: 20, cachedTokens: 0, requestedAt: call.start } } : await provider.complete(system, user, { ...o, model });
        const u = res.usage;
        if (res.text.includes(settings.key))
          throw Error("Echoed credential");
        if (u.actualModel !== model)
          throw Error("Model mismatch");
        call.usage = u;
        call.usd = billed2(model, u);
        used += call.usd;
        call.status = "ok";
        responses.push({ agent: a, raw: res.text });
        return res;
      } catch (e) {
        blocked = String(e.message).match(/failed: (\d{3})/)?.[1] || (/Model mismatch/.test(e.message) ? "MODEL" : "NETWORK_OR_FORMAT");
        call.status = blocked;
        used += est;
        throw Error("Transport " + blocked);
      } finally {
        inflight -= est;
        call.ms = Math.round(performance.now() - t);
        save();
      }
    } };
    try {
      if (s === "triage") {
        const words = [...new Set(tokenize2(item.content.slice(0, 1200)))].filter((x) => ti.df.has(x)).sort((a, b) => ti.df.get(a) - ti.df.get(b)).slice(0, 24);
        const candidates = searchVault2(words.join(" "), 8, ti).map((h) => base.find((b) => b.path === h.path));
        titles.push(...candidates.map((x) => x.title));
        const ctx = { folders, tags: folders.map((x) => x.toLowerCase()), noteTitles: titles };
        const args = { model, maxTokensPerNote: 2400, temperature: 0 };
        const agent = v === "single" ? new SingleAgentEngine2(llm, metrics, args) : new MultiAgentEngine2(llm, metrics, { ...args, architecture: "parallel", enabledAgents: ["classifier", "linker", "extractor"], useSharedMemory: false, useMessaging: false });
        const result = await agent.triage({ path: item.path, content: item.content }, ctx);
        const parsed = responses.map((x) => ({ role: x.agent, data: parseAgentJson2(x.raw).data }));
        const pred = parsed.find((x) => ["single", "classifier"].includes(x.role))?.data;
        const link = parsed.find((x) => ["single", "linker"].includes(x.role))?.data;
        const [folder, ref] = labels[item.id];
        const valid = folders.includes(pred?.folder) && Array.isArray(pred?.tags) && Array.isArray(link?.links);
        const ids = result.links.map((t) => candidates.find((c) => c.title === t)?.id).filter(Boolean);
        row.triage = {
          valid,
          folder: folders.includes(pred?.folder) ? pred.folder : null,
          tags: result.tags,
          links: ids,
          candidates: candidates.map((c) => c.id),
          refFolder: folder,
          refLink: ref,
          folderOK: pred?.folder === folder,
          tagOK: result.tags.includes(folder.toLowerCase()),
          linkHit: ids.includes(ref)
        };
        row.raw = responses;
      } else {
        const { engine, ...patch } = cfg.variants[v];
        row.answer = await createResearchEngine2(engine).solve(
          { id: item.id, text: item.text, gold: { expectedFacts: [], expectedContradictions: [], expectedGaps: [] } },
          { searchIndex: index[s], llm, metrics, config: { ...cfg, ...patch }, budget: cfg }
        );
        row.top10 = searchVault2(item.text, 10, index[s]).map((h) => h.path);
        if (row.answer.usage.failedCalls && !blocked)
          blocked = "ENGINE";
      }
    } catch {
      blocked = blocked || "ENGINE";
    }
    row.ms = Math.round(performance.now() - start);
    row.state = blocked ? "failed" : "done";
    row.error = blocked;
    save();
    if (blocked) {
      console.error("\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 " + k + " / " + blocked + ". \u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B \u0441\u043E\u0445\u0440\u0430\u043D\u0435\u043D\u044B.");
      process.exitCode = 3;
      return;
    }
    done.add(k);
    count++;
    console.log("[" + done.size + "/386] " + k + " " + (row.answer?.status ?? (row.triage?.valid ? "valid" : "invalid")) + " | API " + row.calls.length + " | \u043E\u0446\u0435\u043D\u043A\u0430 \u0441 \u0440\u0435\u0437\u0435\u0440\u0432\u043E\u043C $" + used.toFixed(4));
  }
  console.log("\u0417\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E " + done.size + "/386. \u041D\u043E\u0432\u044B\u0445 \u0437\u0430\u0434\u0430\u043D\u0438\u0439 " + count + ".");
}
run().catch(() => {
  console.error("\u041D\u0435\u0441\u043E\u0432\u043C\u0435\u0441\u0442\u0438\u043C\u044B\u0435 \u0444\u0430\u0439\u043B\u044B \u0438\u043B\u0438 \u043E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u043F\u0438\u0441\u0438. \u041F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0435 \u043C\u0435\u0441\u0442\u043E \u0438 \u043A\u0430\u0442\u0430\u043B\u043E\u0433 \u043F\u0440\u043E\u0435\u043A\u0442\u0430.");
  process.exitCode = 2;
});
