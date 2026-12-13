import { App, Notice, Plugin, PluginSettingTab, Setting } from "obsidian";
import { ObsidianVaultAdapter as VaultAdapter } from "./vault/ObsidianVaultAdapter";
import { MetricsCollector } from "./metrics/MetricsCollector";
import { OpenAiLlmClient } from "./llm/LlmClient";
import { createEngine } from "./engines";
import { StubEngine } from "./engines/StubEngine";
import { SingleAgentEngine } from "./engines/SingleAgentEngine";
import { TriageModal } from "./ui/TriageModal";
import { ResearchModal } from "./ui/ResearchModal";
import { createResearchEngine } from "./research/engines";
import { buildSearchIndex } from "./research/tools/search";
import { defaultConfig } from "./config/defaultConfig";

interface MasTriageSettings {
  inboxPath: string;
  engine: "stub" | "single-agent" | "mas-parallel";
  model: string;
  openaiApiKey: string;
  llmBaseUrl: string;
  reflectionEnabled:boolean; maxReflectionIterations:number; allowFollowUpSearch:boolean;
}

const DEFAULT_SETTINGS: MasTriageSettings = {
  inboxPath: "00-Inbox",
  engine: "stub", reflectionEnabled:true,maxReflectionIterations:2,allowFollowUpSearch:true,
  model: defaultConfig.model,
  openaiApiKey: "",
  llmBaseUrl: "https://api.openai.com/v1/chat/completions",
};

export default class MasTriagePlugin extends Plugin {
  settings: MasTriageSettings = { ...DEFAULT_SETTINGS };
  adapter!: VaultAdapter;
  metrics!: MetricsCollector;
  llm!: OpenAiLlmClient;
  stubEngine!: StubEngine;
  singleEngine!: SingleAgentEngine;

  async onload() {
    await this.loadSettings();

    this.adapter = new VaultAdapter(this.app, this.settings.inboxPath);
    this.metrics = new MetricsCollector();
    this.llm = new OpenAiLlmClient(this.settings.openaiApiKey, this.settings.llmBaseUrl, this.settings.model);
    this.stubEngine = new StubEngine();
    this.singleEngine = new SingleAgentEngine(this.llm, this.metrics, {
      model: this.settings.model,
      maxTokensPerNote: defaultConfig.maxTokensPerNote,
      temperature: defaultConfig.temperature,
    });

    this.addCommand({
      id: "triage-inbox",
      name: "Triage Inbox",
      callback: async () => {
        this.adapter=new VaultAdapter(this.app,this.settings.inboxPath);
        this.metrics=new MetricsCollector(); this.metrics.setRunMeta({model:this.settings.model});
        this.llm=new OpenAiLlmClient(this.settings.openaiApiKey,this.settings.llmBaseUrl,this.settings.model);
        const files = await this.adapter.listInboxNotes();
        const ctx = await this.adapter.getVaultContext();
        const results = new Map<string, any>();

        const engine = createEngine({engineId:this.settings.engine,model:this.settings.model,maxTokensPerNote:1024},{llm:this.llm,metrics:this.metrics});

        for (const file of files) {
          try {
            const note = await this.adapter.readNote(file);
            const res = await engine.triage(note, ctx);
            results.set(file.path, res);
          } catch (e) {
            new Notice("Triage error: "+file.path);
          }
        }

        new TriageModal(this.app, files as any, results, this.adapter, this.metrics).open();
      },
    });

    this.addCommand({id:"ask-vault",name:"Ask Vault",callback:()=>new ResearchModal(this.app,async(question,engine)=>{
      if(!this.settings.openaiApiKey) throw new Error("Configure API key in plugin settings");
      const vault=new VaultAdapter(this.app,this.settings.inboxPath);
      const notes=await Promise.all(vault.listAllNotes().map(r=>vault.readNote(r)));
      const metrics=new MetricsCollector();metrics.setRunMeta({model:this.settings.model});
      return createResearchEngine(engine).solve({id:"interactive",text:question,gold:{expectedFacts:[],expectedContradictions:[],expectedGaps:[]}}, {vault,metrics,llm:new OpenAiLlmClient(this.settings.openaiApiKey,this.settings.llmBaseUrl,this.settings.model),searchIndex:buildSearchIndex(notes),budget:{maxUsd:0.05,maxLlmCalls:12,maxInputTokens:60000,maxOutputTokens:12000,maxWallClockMs:120000},config:{model:this.settings.model,maxTokensPerCall:1200,maxSteps:12,draftCalls:7,reflectionEnabled:this.settings.reflectionEnabled,maxReflectionIterations:this.settings.maxReflectionIterations,allowFollowUpSearch:this.settings.allowFollowUpSearch}});
    }).open()});
    this.addSettingTab(new MasTriageSettingTab(this.app, this));
  }

  onunload() {
    // best effort save
  }

  async loadSettings() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
  }

  async saveSettings() {
    await this.saveData(this.settings);
  }
}

class MasTriageSettingTab extends PluginSettingTab {
  plugin: MasTriagePlugin;

  constructor(app: App, plugin: MasTriagePlugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display(): void {
    const { containerEl } = this;
    containerEl.empty();
    containerEl.createEl("h2", { text: "MAS Triage Settings" });

    new Setting(containerEl)
      .setName("Inbox path")
      .setDesc("Folder with incoming notes")
      .addText((text) =>
        text
          .setPlaceholder("00-Inbox")
          .setValue(this.plugin.settings.inboxPath)
          .onChange(async (value) => {
            this.plugin.settings.inboxPath = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName("Engine")
      .setDesc("Triage Inbox")
      .addDropdown((dd) =>
        dd
          .addOption("stub", "stub")
          .addOption("single-agent", "single-agent").addOption("mas-parallel","Parallel MAS")
          .setValue(this.plugin.settings.engine)
          .onChange(async (value) => {
            this.plugin.settings.engine = value as "stub" | "single-agent" | "mas-parallel";
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName("Model")
      .addText((text) =>
        text
          .setPlaceholder("gpt-4o-mini")
          .setValue(this.plugin.settings.model)
          .onChange(async (value) => {
            this.plugin.settings.model = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl).setName("Enable reflection").addToggle(t=>t.setValue(this.plugin.settings.reflectionEnabled).onChange(async v=>{this.plugin.settings.reflectionEnabled=v;await this.plugin.saveSettings()}));
    new Setting(containerEl).setName("Maximum critic checks").setDesc("Includes the final verification. 0 disables reflection.").addSlider(t=>t.setLimits(0,6,1).setDynamicTooltip().setValue(this.plugin.settings.maxReflectionIterations).onChange(async v=>{this.plugin.settings.maxReflectionIterations=v;await this.plugin.saveSettings()}));
    new Setting(containerEl).setName("Allow follow-up search").addToggle(t=>t.setValue(this.plugin.settings.allowFollowUpSearch).onChange(async v=>{this.plugin.settings.allowFollowUpSearch=v;await this.plugin.saveSettings()}));
    new Setting(containerEl).setName("LLM endpoint").addText(t=>t.setValue(this.plugin.settings.llmBaseUrl).onChange(async v=>{this.plugin.settings.llmBaseUrl=v;await this.plugin.saveSettings();}));
    new Setting(containerEl)
      .setName("Provider API Key").setDesc("Saved locally in Obsidian plugin data. Do not share data.json.")
      .addText((text) =>
        (text.inputEl.type="password",text)
          .setPlaceholder("sk-...")
          .setValue(this.plugin.settings.openaiApiKey)
          .onChange(async (value) => {
            this.plugin.settings.openaiApiKey = value;
            await this.plugin.saveSettings();
          })
      );
  }
}
