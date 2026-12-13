export interface LlmUsage {
  inputTokens: number;
  outputTokens: number; actualModel?: string; cachedTokens?: number; requestedAt?: string;
}

export interface LlmCompleteResult {
  text: string;
  usage: LlmUsage; decision?: unknown;
}

export interface LlmClient {
  complete(systemPrompt: string, userPrompt: string, opts?: { agent?:string; prompt?:string; model?: string; maxTokens?: number; temperature?: number }): Promise<LlmCompleteResult>;
}

export class OpenAiLlmClient implements LlmClient {
  constructor(private apiKey?: string, private baseUrl: string = "https://api.openai.com/v1/chat/completions", private defaultModel: string = "gpt-4o-mini") {}

  async complete(systemPrompt: string, userPrompt: string, opts: { model?: string; maxTokens?: number; temperature?: number } = {}): Promise<LlmCompleteResult> {
    const model = opts.model || this.defaultModel;
    const maxTokens = opts.maxTokens ?? 1024;
    const temperature = opts.temperature ?? 0;

    const requestedAt = new Date().toISOString();
    const body = {
      ...(model==="deepseek-flash" ? {thinking:{type:"disabled"},response_format:{type:"json_object"}} : {}),
      model,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      max_tokens: maxTokens,
      temperature,
    };

    const res = await fetch(this.baseUrl, {
      method: "POST", redirect: "error",
      signal: AbortSignal.timeout(60000),
      headers: {
        "Content-Type": "application/json",
        ...(this.apiKey ? { Authorization: `Bearer ${this.apiKey}` } : {}),
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      throw new Error(`LLM request failed: ${res.status}`);
    }

    const data = await res.json();
    const message = data.choices?.[0]?.message?.content || "";
    const usage = data.usage || {};
    if (!Number.isFinite(usage.prompt_tokens) || !Number.isFinite(usage.completion_tokens)) throw new Error("Provider omitted token usage; cost unknown");
    return {
      text: typeof message === "string" ? message : JSON.stringify(message),
      usage: {
        actualModel: data.model, requestedAt, cachedTokens:usage.prompt_cache_hit_tokens ?? usage.prompt_tokens_details?.cached_tokens ?? 0,
        inputTokens: usage.prompt_tokens || 0,
        outputTokens: usage.completion_tokens || 0,
      },
    };
  }
}
