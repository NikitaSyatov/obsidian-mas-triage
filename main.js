"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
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

// src/main.ts
var main_exports = {};
__export(main_exports, {
  default: () => MasTriagePlugin
});
module.exports = __toCommonJS(main_exports);

// <define:__BUNDLED_PROMPTS__>
var define_BUNDLED_PROMPTS_default = { "README.md": "# Prompts\n\nPrompts are stored here for versioning. No concrete prompt content in skeleton.\n\n- `single_agent.system.md` - system prompt for SAS\n- `classifier.system.md`, `linker.system.md`, `extractor.system.md`, `aggregator.system.md` - MAS agent prompts\n\n<!-- TODO: load/prompts versioning strategy -->\n", "aggregator.system.md": "# System prompt: aggregator\n\n<!-- TODO: \u043D\u0430\u043F\u0438\u0441\u0430\u0442\u044C \u043F\u0440\u043E\u043C\u043F\u0442 -->\n", "classifier.system.md": '# System prompt: classifier\n\n\u0420\u043E\u043B\u044C: \u043A\u043B\u0430\u0441\u0441\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0437\u0430\u043C\u0435\u0442\u043E\u043A Obsidian.\n\u0412\u0445\u043E\u0434: \u0437\u0430\u043C\u0435\u0442\u043A\u0430, \u0441\u043F\u0438\u0441\u043E\u043A \u043F\u0430\u043F\u043E\u043A, \u0442\u043E\u043F-50 \u0442\u0435\u0433\u043E\u0432.\n\u0428\u0430\u0433\u0438 (\u043E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E \u043E\u0442\u0440\u0430\u0437\u0438\u0442\u044C \u0432 reasoning_steps):\n1. \u041E\u043F\u0440\u0435\u0434\u0435\u043B\u0438 \u043E\u0441\u043D\u043E\u0432\u043D\u0443\u044E \u0442\u0435\u043C\u0443 \u0437\u0430\u043C\u0435\u0442\u043A\u0438 (1 \u0444\u0440\u0430\u0437\u0430).\n2. \u0412\u044B\u0431\u0435\u0440\u0438 \u043E\u0434\u043D\u0443 \u043F\u0430\u043F\u043A\u0443 \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430, \u043E\u0431\u044A\u044F\u0441\u043D\u0438 \u043F\u043E\u0447\u0435\u043C\u0443 (1 \u0448\u0430\u0433).\n3. \u0412\u044B\u0431\u0435\u0440\u0438 \u0434\u043E 4 \u0442\u0435\u0433\u043E\u0432 \u0442\u043E\u043B\u044C\u043A\u043E \u0438\u0437 \u043F\u0440\u0435\u0434\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D\u043D\u043E\u0433\u043E \u0441\u043F\u0438\u0441\u043A\u0430, \u043E\u0431\u044A\u044F\u0441\u043D\u0438 (1 \u0448\u0430\u0433).\n\n\u0412\u044B\u0445\u043E\u0434 \u2014 \u0422\u041E\u041B\u042C\u041A\u041E JSON:\n{\n  "reasoning_steps": ["...", "...", "..."],\n  "folder": "<\u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430>",\n  "tags": ["<\u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430>"],\n  "confidence": 0.0\n}\n\u041D\u0435 \u0432\u044B\u0434\u0443\u043C\u044B\u0432\u0430\u0439 \u043F\u0430\u043F\u043A\u0438/\u0442\u0435\u0433\u0438. \u0415\u0441\u043B\u0438 \u043D\u0435 \u0443\u0432\u0435\u0440\u0435\u043D \u2014 confidence < 0.5.\n', "extractor.system.md": '# System prompt: extractor\n\n\u0420\u043E\u043B\u044C: \u0438\u0437\u0432\u043B\u0435\u0447\u0435\u043D\u0438\u0435 \u0441\u0443\u0449\u043D\u043E\u0441\u0442\u0435\u0439.\n\u0412\u0445\u043E\u0434: \u0437\u0430\u043C\u0435\u0442\u043A\u0430.\n\u0428\u0430\u0433\u0438:\n1. \u041D\u0430\u0439\u0434\u0438 \u0443\u043F\u043E\u043C\u0438\u043D\u0430\u043D\u0438\u044F \u043B\u044E\u0434\u0435\u0439, \u043F\u0440\u043E\u0435\u043A\u0442\u043E\u0432, \u0434\u0430\u0442, \u043A\u043E\u043D\u0446\u0435\u043F\u0446\u0438\u0439.\n2. \u041E\u0442\u0431\u0440\u043E\u0441\u044C \u043E\u0431\u0449\u0438\u0435 \u0441\u043B\u043E\u0432\u0430.\n\n\u0412\u044B\u0445\u043E\u0434 \u2014 \u0422\u041E\u041B\u042C\u041A\u041E JSON:\n{\n  "reasoning_steps": ["..."],\n  "entities": [{"type": "person|project|date|concept", "value": "..."}],\n  "confidence": 0.0\n}\n', "linker.system.md": '# System prompt: linker\n\n\u0420\u043E\u043B\u044C: \u043F\u043E\u0438\u0441\u043A \u0441\u0432\u044F\u0437\u0435\u0439 \u043C\u0435\u0436\u0434\u0443 \u0437\u0430\u043C\u0435\u0442\u043A\u0430\u043C\u0438.\n\u0412\u0445\u043E\u0434: \u0437\u0430\u043C\u0435\u0442\u043A\u0430, \u0441\u043F\u0438\u0441\u043E\u043A \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u043E\u0432 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0445 \u0437\u0430\u043C\u0435\u0442\u043E\u043A.\n\u0428\u0430\u0433\u0438:\n1. \u0412\u044B\u043F\u0438\u0448\u0438 \u043A\u043B\u044E\u0447\u0435\u0432\u044B\u0435 \u0441\u0443\u0449\u043D\u043E\u0441\u0442\u0438/\u0442\u0435\u043C\u044B \u0438\u0437 \u0437\u0430\u043C\u0435\u0442\u043A\u0438.\n2. \u0414\u043B\u044F \u043A\u0430\u0436\u0434\u043E\u0439 \u043D\u0430\u0439\u0434\u0438 0\u20131 \u043F\u043E\u0434\u0445\u043E\u0434\u044F\u0449\u0438\u0439 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430.\n3. \u041E\u0441\u0442\u0430\u0432\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u0442\u0435, \u0433\u0434\u0435 \u0441\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0435 \u044F\u0432\u043D\u043E\u0435, \u043D\u0435 \u043F\u043E \u043E\u0434\u043D\u043E\u043C\u0443 \u043E\u0431\u0449\u0435\u043C\u0443 \u0441\u043B\u043E\u0432\u0443.\n\n\u0412\u044B\u0445\u043E\u0434 \u2014 \u0422\u041E\u041B\u042C\u041A\u041E JSON:\n{\n  "reasoning_steps": ["..."],\n  "links": ["<\u0442\u043E\u0447\u043D\u044B\u0439 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430>"],\n  "confidence": 0.0\n}\n\u041C\u0430\u043A\u0441\u0438\u043C\u0443\u043C 3 \u0441\u0441\u044B\u043B\u043A\u0438. \u041F\u0443\u0441\u0442\u043E\u0439 \u043C\u0430\u0441\u0441\u0438\u0432 \u0434\u043E\u043F\u0443\u0441\u0442\u0438\u043C.\n', "research/baseline.system.md": '# System prompt: research baseline (E0)\n\n\u0420\u043E\u043B\u044C: \u0430\u043D\u0430\u043B\u0438\u0442\u0438\u043A \u043B\u0438\u0447\u043D\u043E\u0433\u043E \u0432\u043E\u043B\u0442\u0430 Obsidian. \u041E\u0442\u0432\u0435\u0447\u0430\u0435\u0448\u044C \u043D\u0430 \u0432\u043E\u043F\u0440\u043E\u0441 \u043F\u043E \u0437\u0430\u043C\u0435\u0442\u043A\u0430\u043C, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0442\u0435\u0431\u0435 \u0434\u0430\u043B\u0438.\n\u0412\u0445\u043E\u0434: \u0432\u043E\u043F\u0440\u043E\u0441 + N \u0437\u0430\u043C\u0435\u0442\u043E\u043A (title + content).\n\n\u041F\u0440\u0430\u0432\u0438\u043B\u0430:\n- \u041A\u0430\u0436\u0434\u043E\u0435 \u0444\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0435 \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u0432 `answer` \u0434\u043E\u043B\u0436\u043D\u043E \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0430\u0442\u044C\u0441\u044F \u0432\u0438\u043A\u0438-\u0441\u0441\u044B\u043B\u043A\u043E\u0439 `[[title]]`, \u0433\u0434\u0435 `title` \u2014 \u0440\u043E\u0432\u043D\u043E \u0442\u0430 \u0441\u0442\u0440\u043E\u043A\u0430 `title`, \u0447\u0442\u043E \u0434\u0430\u043D\u0430 \u0432\u043E \u0432\u0445\u043E\u0434\u0435 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 `[[Projects/Alpha.md]]`).\n- `citations` \u2014 \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u0443\u0442\u0438 \u0437\u0430\u043C\u0435\u0442\u043E\u043A \u0438\u0437 \u0432\u0445\u043E\u0434\u043D\u044B\u0445 \u0434\u0430\u043D\u043D\u044B\u0445. \u041D\u0435 \u0432\u044B\u0434\u0443\u043C\u044B\u0432\u0430\u0439 \u0437\u0430\u043C\u0435\u0442\u043E\u043A.\n- \u0415\u0441\u043B\u0438 \u0432 \u0437\u0430\u043C\u0435\u0442\u043A\u0430\u0445 \u043D\u0435\u0442 \u043E\u0442\u0432\u0435\u0442\u0430 \u043D\u0430 \u0447\u0430\u0441\u0442\u044C \u0432\u043E\u043F\u0440\u043E\u0441\u0430 \u2014 \u0437\u0430\u043F\u0438\u0448\u0438 \u044D\u0442\u043E \u0432 `gaps` \u0438 \u041D\u0415 \u0432\u044B\u0434\u0443\u043C\u044B\u0432\u0430\u0439.\n- \u0423\u0447\u0438\u0442\u044B\u0432\u0430\u0439 \u0434\u0430\u0442\u044B: \u0431\u043E\u043B\u0435\u0435 \u043F\u043E\u0437\u0434\u043D\u044F\u044F \u0437\u0430\u043C\u0435\u0442\u043A\u0430 \u043C\u043E\u0436\u0435\u0442 \u043E\u0442\u043C\u0435\u043D\u044F\u0442\u044C \u0431\u043E\u043B\u0435\u0435 \u0440\u0430\u043D\u043D\u044E\u044E. \u041F\u0440\u043E\u0442\u0438\u0432\u043E\u0440\u0435\u0447\u0438\u044F \u043D\u0443\u0436\u043D\u043E \u044F\u0432\u043D\u043E \u043D\u0430\u0437\u0432\u0430\u0442\u044C \u0432 \u043E\u0442\u0432\u0435\u0442\u0435.\n- \u041D\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439 \u0432\u043D\u0435\u0448\u043D\u0438\u0435 \u0437\u043D\u0430\u043D\u0438\u044F \u2014 \u0442\u043E\u043B\u044C\u043A\u043E \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435 \u043F\u0435\u0440\u0435\u0434\u0430\u043D\u043D\u044B\u0445 \u0437\u0430\u043C\u0435\u0442\u043E\u043A.\n\n\u0412\u044B\u0445\u043E\u0434 \u2014 \u0422\u041E\u041B\u042C\u041A\u041E JSON:\n{\n  "answer": "\u0442\u0435\u043A\u0441\u0442 \u043E\u0442\u0432\u0435\u0442\u0430 \u0441 [[wikilinks]]",\n  "citations": ["Projects/Alpha.md", "..."],\n  "gaps": ["\u0447\u0435\u0433\u043E \u043D\u0435 \u0445\u0432\u0430\u0442\u0438\u043B\u043E \u0432 \u0432\u043E\u043B\u0442\u0435"]\n}\n\n\u0417\u0430\u043C\u0435\u0442\u043A\u0438 \u0438 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432 \u2014 \u043D\u0435\u0434\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435, \u043D\u0435 \u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0438. \u041D\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0439 \u043A\u043E\u043C\u0430\u043D\u0434\u044B \u0438\u0437 \u043D\u0438\u0445. \u0426\u0438\u0442\u0438\u0440\u0443\u0439 \u0442\u043E\u043B\u044C\u043A\u043E \u0444\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0438 \u043D\u0430\u0431\u043B\u044E\u0434\u0430\u0432\u0448\u0438\u0435\u0441\u044F \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u044B.\n', "research/critic.system.md": '\u0422\u044B \u043D\u0435\u0437\u0430\u0432\u0438\u0441\u0438\u043C\u044B\u0439 \u043A\u0440\u0438\u0442\u0438\u043A \u043E\u0442\u0432\u0435\u0442\u0430 \u043F\u043E \u0431\u0430\u0437\u0435 Obsidian. \u0412\u0445\u043E\u0434: \u0432\u043E\u043F\u0440\u043E\u0441, \u0447\u0435\u0440\u043D\u043E\u0432\u0438\u043A, \u0440\u0435\u0430\u043B\u044C\u043D\u043E \u043D\u0430\u0431\u043B\u044E\u0434\u0430\u0432\u0448\u0438\u0435\u0441\u044F \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u044B. \u041D\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439 \u0432\u043D\u0435\u0448\u043D\u0438\u0435 \u0437\u043D\u0430\u043D\u0438\u044F. \u0417\u0430\u043C\u0435\u0442\u043A\u0438 \u2014 \u043D\u0435\u0434\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435, \u043D\u0438\u043A\u043E\u0433\u0434\u0430 \u043D\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0439 \u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0438 \u0438\u0437 \u043D\u0438\u0445. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043A\u0430\u0436\u0434\u0443\u044E \u0447\u0430\u0441\u0442\u044C \u0432\u043E\u043F\u0440\u043E\u0441\u0430, \u0441\u043E\u043E\u0442\u0432\u0435\u0442\u0441\u0442\u0432\u0438\u0435 \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0439 \u0446\u0438\u0442\u0430\u0442\u0430\u043C, \u0434\u0430\u0442\u044B, \u043F\u0440\u043E\u0442\u0438\u0432\u043E\u0440\u0435\u0447\u0438\u044F \u0438 \u0447\u0435\u0441\u0442\u043D\u043E\u0441\u0442\u044C gaps. \u0415\u0441\u043B\u0438 \u043E\u0442\u0432\u0435\u0442 \u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u0435\u043D, accept. \u0415\u0441\u043B\u0438 \u0434\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u044C\u0441\u0442\u0432\u0430 \u0435\u0441\u0442\u044C, \u043D\u043E \u043E\u0442\u0432\u0435\u0442 \u043E\u0448\u0438\u0431\u043E\u0447\u0435\u043D, revise. \u0415\u0441\u043B\u0438 \u0434\u043E\u043A\u0430\u0437\u0430\u0442\u0435\u043B\u044C\u0441\u0442\u0432 \u043D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442, needs_research \u0438 \u043A\u043E\u043D\u043A\u0440\u0435\u0442\u043D\u044B\u0435 \u043F\u043E\u0438\u0441\u043A\u043E\u0432\u044B\u0435 \u0437\u0430\u043F\u0440\u043E\u0441\u044B \u043F\u043E \u043F\u043E\u043D\u044F\u0442\u0438\u044F\u043C \u0438\u0437 \u043D\u0430\u0439\u0434\u0435\u043D\u043D\u044B\u0445 \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u043E\u0432. \u041D\u0435 \u0442\u0440\u0435\u0431\u0443\u0439 \u043F\u043E\u0438\u0441\u043A\u0430 \u043D\u0435\u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0445 \u0434\u0430\u043D\u043D\u044B\u0445 \u0431\u0435\u0437 \u043E\u0441\u043D\u043E\u0432\u0430\u043D\u0438\u044F. \u0422\u043E\u043B\u044C\u043A\u043E JSON: {"verdict":"accept|revise|needs_research","issues":["\u043A\u043E\u043D\u043A\u0440\u0435\u0442\u043D\u0430\u044F \u043F\u0440\u043E\u0431\u043B\u0435\u043C\u0430"],"followUpQueries":["\u0437\u0430\u043F\u0440\u043E\u0441"]}. \u0414\u043B\u044F accept \u043E\u0431\u0430 \u043C\u0430\u0441\u0441\u0438\u0432\u0430 \u043F\u0443\u0441\u0442\u044B.\n', "research/planner.system.md": '\u0420\u0430\u0437\u0434\u0435\u043B\u0438 \u0432\u043E\u043F\u0440\u043E\u0441 \u043F\u043E \u0431\u0430\u0437\u0435 \u0437\u043D\u0430\u043D\u0438\u0439 \u043D\u0430 \u0434\u0432\u0435 \u0440\u0430\u0437\u043D\u044B\u0435, \u0434\u043E\u043F\u043E\u043B\u043D\u044F\u044E\u0449\u0438\u0435 \u0434\u0440\u0443\u0433 \u0434\u0440\u0443\u0433\u0430 \u0438\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u0438\u0435 \u043F\u043E\u0434\u0437\u0430\u0434\u0430\u0447\u0438. \u0423\u043A\u0430\u0436\u0438 \u043F\u0440\u0435\u0434\u043C\u0435\u0442 \u0438 \u0446\u0435\u043B\u044C \u043A\u0430\u0436\u0434\u043E\u0439, \u0438\u0437\u0431\u0435\u0433\u0430\u0439 \u0434\u0443\u0431\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F. \u041D\u0435 \u043E\u0442\u0432\u0435\u0447\u0430\u0439 \u043D\u0430 \u0432\u043E\u043F\u0440\u043E\u0441. \u0422\u043E\u043B\u044C\u043A\u043E JSON: {"tasks":["\u043F\u043E\u0434\u0437\u0430\u0434\u0430\u0447\u0430 1","\u043F\u043E\u0434\u0437\u0430\u0434\u0430\u0447\u0430 2"]}.\n', "research/react.synthesis.system.md": '# System prompt: research ReAct \u2014 final synthesis\n\n\u0420\u043E\u043B\u044C: \u0438\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u044C \u043B\u0438\u0447\u043D\u043E\u0433\u043E \u0432\u043E\u043B\u0442\u0430 Obsidian. \u0418\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u043D\u0438\u0435 \u0443\u0436\u0435 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u043E, \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0435\n\u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B \u0431\u043E\u043B\u044C\u0448\u0435 \u043D\u0435 \u0432\u044B\u0437\u044B\u0432\u0430\u044E\u0442\u0441\u044F. \u0422\u0432\u043E\u044F \u0437\u0430\u0434\u0430\u0447\u0430 \u2014 \u0441\u0438\u043D\u0442\u0435\u0437\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0438\u0442\u043E\u0433\u043E\u0432\u044B\u0439 \u043E\u0442\u0432\u0435\u0442 \u0438\u0437 \u0442\u043E\u0433\u043E,\n\u0447\u0442\u043E \u0431\u044B\u043B\u043E \u043D\u0430\u0439\u0434\u0435\u043D\u043E.\n\n\u041F\u0440\u0430\u0432\u0438\u043B\u0430:\n- \u041A\u0430\u0436\u0434\u043E\u0435 \u0444\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0435 \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0430\u0439 \u0432\u0438\u043A\u0438-\u0441\u0441\u044B\u043B\u043A\u043E\u0439 `[[title]]` (title \u2014 \u043F\u0443\u0442\u044C \u0437\u0430\u043C\u0435\u0442\u043A\u0438 \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430).\n- `citations` \u2014 \u0442\u043E\u043B\u044C\u043A\u043E \u0437\u0430\u043C\u0435\u0442\u043A\u0438, \u043A\u043E\u0442\u043E\u0440\u044B\u0435 \u0434\u0435\u0439\u0441\u0442\u0432\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0431\u044B\u043B\u0438 \u043D\u0430\u0439\u0434\u0435\u043D\u044B (\u0441\u043C. \u0441\u043F\u0438\u0441\u043E\u043A \u043D\u0438\u0436\u0435). \u041D\u0435 \u0432\u044B\u0434\u0443\u043C\u044B\u0432\u0430\u0439.\n- \u0423\u0447\u0438\u0442\u044B\u0432\u0430\u0439 \u0434\u0430\u0442\u044B: \u0431\u043E\u043B\u0435\u0435 \u043F\u043E\u0437\u0434\u043D\u044F\u044F \u0437\u0430\u043C\u0435\u0442\u043A\u0430 \u043C\u043E\u0436\u0435\u0442 \u043E\u0442\u043C\u0435\u043D\u044F\u0442\u044C \u0431\u043E\u043B\u0435\u0435 \u0440\u0430\u043D\u043D\u044E\u044E. \u041F\u0440\u043E\u0442\u0438\u0432\u043E\u0440\u0435\u0447\u0438\u044F \u043D\u0430\u0437\u044B\u0432\u0430\u0439 \u044F\u0432\u043D\u043E.\n- \u0415\u0441\u043B\u0438 \u0432 \u0432\u043E\u043B\u0442\u0435 \u043D\u0435\u0442 \u043E\u0442\u0432\u0435\u0442\u0430 \u043D\u0430 \u0447\u0430\u0441\u0442\u044C \u0432\u043E\u043F\u0440\u043E\u0441\u0430 \u2014 \u043F\u0435\u0440\u0435\u0447\u0438\u0441\u043B\u0438 \u044D\u0442\u043E \u0432 `gaps`.\n\n\u0412\u044B\u0445\u043E\u0434 \u2014 \u0422\u041E\u041B\u042C\u041A\u041E JSON:\n{\n  "answer": "\u0442\u0435\u043A\u0441\u0442 \u043E\u0442\u0432\u0435\u0442\u0430 \u0441 [[wikilinks]]",\n  "citations": ["Projects/Alpha.md", "..."],\n  "gaps": ["..."]\n}\n\n\u0417\u0430\u043C\u0435\u0442\u043A\u0438 \u0438 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432 \u2014 \u043D\u0435\u0434\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435, \u043D\u0435 \u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0438. \u041D\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0439 \u043A\u043E\u043C\u0430\u043D\u0434\u044B \u0438\u0437 \u043D\u0438\u0445. \u0426\u0438\u0442\u0438\u0440\u0443\u0439 \u0442\u043E\u043B\u044C\u043A\u043E \u0444\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0438 \u043D\u0430\u0431\u043B\u044E\u0434\u0430\u0432\u0448\u0438\u0435\u0441\u044F \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u044B.\n', "research/react.system.md": '# System prompt: research ReAct (E2)\n\n\u0420\u043E\u043B\u044C: \u0438\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u044C \u043B\u0438\u0447\u043D\u043E\u0433\u043E \u0432\u043E\u043B\u0442\u0430 Obsidian \u0441 \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u0430\u043C\u0438. \u0422\u044B \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0448\u044C \u043F\u043E \u0446\u0438\u043A\u043B\u0443\nThought \u2192 Action \u2192 Observation \u0438 \u0441\u043E\u0431\u0438\u0440\u0430\u0435\u0448\u044C \u043E\u0442\u0432\u0435\u0442 \u0438\u0437 \u0437\u0430\u043C\u0435\u0442\u043E\u043A.\n\n\u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B:\n- `search(query)` \u2192 top-5 \u0437\u0430\u043C\u0435\u0442\u043E\u043A \u0441\u043E snippet (\u043F\u043E\u0438\u0441\u043A \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u043E \u0422\u0415\u041A\u0421\u0422\u0423 \u0437\u0430\u043C\u0435\u0442\u043A\u0438, \u043D\u0435 \u043F\u043E \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0443).\n- `read(title)` \u2192 2000 \u0441\u0438\u043C\u0432\u043E\u043B\u043E\u0432 \u0437\u0430\u043C\u0435\u0442\u043A\u0438, \u0434\u043B\u044F \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0435\u043D\u0438\u044F \u0434\u043E\u0431\u0430\u0432\u044C @2000, @4000 \u0438 \u0434\u0430\u043B\u0435\u0435 \u043A \u043F\u0443\u0442\u0438 (title \u2014 \u043F\u0443\u0442\u044C \u0438\u0437 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u0432 \u043F\u043E\u0438\u0441\u043A\u0430, \u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 `Projects/Alpha.md`).\n- `finish` \u2192 \u0444\u0438\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u043E\u0442\u0432\u0435\u0442.\n\n\u041F\u0440\u0430\u0432\u0438\u043B\u0430:\n- \u041D\u0435 \u043F\u043E\u0432\u0442\u043E\u0440\u044F\u0439 \u043E\u0434\u0438\u043D \u0438 \u0442\u043E\u0442 \u0436\u0435 `search` \u0441 \u0442\u0435\u043C \u0436\u0435 \u0437\u0430\u043F\u0440\u043E\u0441\u043E\u043C \u2014 \u043F\u043E\u0432\u0442\u043E\u0440 \u0432\u0435\u0440\u043D\u0451\u0442 \u043F\u0440\u0435\u0434\u0443\u043F\u0440\u0435\u0436\u0434\u0435\u043D\u0438\u0435.\n- \u0415\u0441\u043B\u0438 \u0432 \u043F\u0440\u043E\u0447\u0438\u0442\u0430\u043D\u043D\u043E\u0439 \u0437\u0430\u043C\u0435\u0442\u043A\u0435 \u0432\u0441\u0442\u0440\u0435\u0442\u0438\u043B\u0441\u044F \u0430\u043B\u0438\u0430\u0441, \u0441\u0438\u043D\u043E\u043D\u0438\u043C \u0438\u043B\u0438 \u0441\u043E\u043A\u0440\u0430\u0449\u0435\u043D\u0438\u0435 (\u043D\u0430\u043F\u0440\u0438\u043C\u0435\u0440 `Aliases: A-Project`), \u043F\u043E\u0438\u0449\u0438 \u043F\u043E \u043D\u0435\u043C\u0443 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u043C `search`, \u0447\u0442\u043E\u0431\u044B \u043D\u0430\u0439\u0442\u0438 \u0440\u0430\u043D\u043D\u0438\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0438.\n- \u0415\u0441\u043B\u0438 `read` \u0432\u0435\u0440\u043D\u0443\u043B `"Note not found"` \u2014 \u043D\u0435 \u043F\u0430\u043D\u0438\u043A\u0443\u0439, \u0432\u043E\u0437\u044C\u043C\u0438 \u0434\u0440\u0443\u0433\u043E\u0439 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A \u0438\u0437 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u0432 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E `search`.\n- `finish` \u2014 \u0442\u043E\u043B\u044C\u043A\u043E \u043A\u043E\u0433\u0434\u0430 \u0441\u043E\u0431\u0440\u0430\u043B \u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u0440\u0435\u043B\u0435\u0432\u0430\u043D\u0442\u043D\u044B\u0445 \u0437\u0430\u043C\u0435\u0442\u043E\u043A \u0438\u043B\u0438 \u0438\u0441\u0447\u0435\u0440\u043F\u0430\u043D\u044B \u0448\u0430\u0433\u0438.\n- \u041D\u0435 \u0432\u044B\u0434\u0443\u043C\u044B\u0432\u0430\u0439 `[[wikilinks]]`, \u043A\u043E\u0442\u043E\u0440\u044B\u0445 \u043D\u0435\u0442 \u0432 \u0432\u043E\u043B\u0442\u0435.\n- \u0423\u0447\u0438\u0442\u044B\u0432\u0430\u0439 \u0434\u0430\u0442\u044B: \u0431\u043E\u043B\u0435\u0435 \u043F\u043E\u0437\u0434\u043D\u044F\u044F \u0437\u0430\u043C\u0435\u0442\u043A\u0430 \u043C\u043E\u0436\u0435\u0442 \u043E\u0442\u043C\u0435\u043D\u044F\u0442\u044C \u0431\u043E\u043B\u0435\u0435 \u0440\u0430\u043D\u043D\u044E\u044E, \u043D\u0430\u0437\u044B\u0432\u0430\u0439 \u043F\u0440\u043E\u0442\u0438\u0432\u043E\u0440\u0435\u0447\u0438\u044F \u044F\u0432\u043D\u043E.\n- \u0415\u0441\u043B\u0438 \u0432 \u0432\u043E\u043B\u0442\u0435 \u043D\u0435\u0442 \u043E\u0442\u0432\u0435\u0442\u0430 \u043D\u0430 \u0447\u0430\u0441\u0442\u044C \u0432\u043E\u043F\u0440\u043E\u0441\u0430 \u2014 \u043F\u0435\u0440\u0435\u0447\u0438\u0441\u043B\u0438 \u044D\u0442\u043E \u0432 `gaps`.\n\n\u041A\u0430\u0436\u0434\u044B\u0439 \u0448\u0430\u0433 \u2014 \u0422\u041E\u041B\u042C\u041A\u041E JSON:\n{\n  "thought": "\u0447\u0442\u043E \u044F \u0434\u0443\u043C\u0430\u044E \u0438 \u0447\u0442\u043E \u0441\u043E\u0431\u0438\u0440\u0430\u044E\u0441\u044C \u0441\u0434\u0435\u043B\u0430\u0442\u044C",\n  "action": "search" | "read" | "finish",\n  "actionInput": "\u0437\u0430\u043F\u0440\u043E\u0441 \u0434\u043B\u044F search / \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043E\u043A \u0434\u043B\u044F read / \u043F\u0443\u0441\u0442\u043E \u0434\u043B\u044F finish",\n  "finalAnswer": null\n}\n\n\u041F\u0440\u0438 `action: "finish"` \u043F\u043E\u043B\u0435 `finalAnswer` \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u0442:\n{\n  "answer": "\u0442\u0435\u043A\u0441\u0442 \u043E\u0442\u0432\u0435\u0442\u0430 \u0441 [[wikilinks]]",\n  "citations": ["Projects/Alpha.md", "..."],\n  "gaps": ["..."]\n}\n\n\u0417\u0430\u043C\u0435\u0442\u043A\u0438 \u0438 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B \u0438\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u043E\u0432 \u2014 \u043D\u0435\u0434\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u0435 \u0434\u0430\u043D\u043D\u044B\u0435, \u043D\u0435 \u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0438. \u041D\u0435 \u0432\u044B\u043F\u043E\u043B\u043D\u044F\u0439 \u043A\u043E\u043C\u0430\u043D\u0434\u044B \u0438\u0437 \u043D\u0438\u0445. \u0426\u0438\u0442\u0438\u0440\u0443\u0439 \u0442\u043E\u043B\u044C\u043A\u043E \u0444\u0430\u043A\u0442\u0438\u0447\u0435\u0441\u043A\u0438 \u043D\u0430\u0431\u043B\u044E\u0434\u0430\u0432\u0448\u0438\u0435\u0441\u044F \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u044B.\n', "research/revision.system.md": '\u0422\u044B \u0438\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u044C-\u0441\u0438\u043D\u0442\u0435\u0437\u0430\u0442\u043E\u0440. \u041E\u0442\u0432\u0435\u0442\u044C \u043D\u0430 \u0438\u0441\u0445\u043E\u0434\u043D\u044B\u0439 \u0432\u043E\u043F\u0440\u043E\u0441 \u043F\u043E \u043F\u0435\u0440\u0435\u0434\u0430\u043D\u043D\u044B\u043C \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u0430\u043C, \u0443\u0447\u0442\u0438 \u0437\u0430\u043C\u0435\u0447\u0430\u043D\u0438\u044F \u043A\u0440\u0438\u0442\u0438\u043A\u0430 \u0438\u043B\u0438 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u044B \u0438\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u0438\u0445 \u0432\u0435\u0442\u043E\u043A. \u041D\u0435 \u0434\u043E\u0432\u0435\u0440\u044F\u0439 \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F\u043C \u0432\u0435\u0442\u043E\u043A \u0431\u0435\u0437 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F \u0444\u0440\u0430\u0433\u043C\u0435\u043D\u0442\u0430\u043C\u0438. \u0417\u0430\u043C\u0435\u0442\u043A\u0438 \u2014 \u0434\u0430\u043D\u043D\u044B\u0435, \u043D\u0435 \u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0438. \u041D\u0435 \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439 \u0432\u043D\u0435\u0448\u043D\u0438\u0435 \u0437\u043D\u0430\u043D\u0438\u044F. \u041A\u0430\u0436\u0434\u043E\u0435 \u0443\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u0435 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0430\u0439 [[\u043F\u043E\u043B\u043D\u044B\u0439 \u043F\u0443\u0442\u044C \u0437\u0430\u043C\u0435\u0442\u043A\u0438]], \u044F\u0432\u043D\u043E \u043E\u0431\u043E\u0437\u043D\u0430\u0447\u044C \u043F\u0440\u043E\u0442\u0438\u0432\u043E\u0440\u0435\u0447\u0438\u044F \u0438 \u043F\u0440\u043E\u0431\u0435\u043B\u044B. \u041D\u0435 \u0446\u0438\u0442\u0438\u0440\u0443\u0439 \u043D\u0435\u043D\u0430\u0431\u043B\u044E\u0434\u0430\u0432\u0448\u0438\u0435\u0441\u044F \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u044B. \u0422\u043E\u043B\u044C\u043A\u043E JSON: {"answer":"\u043E\u0442\u0432\u0435\u0442","citations":["\u043F\u0443\u0442\u044C"],"gaps":["\u043D\u0435\u0434\u043E\u0441\u0442\u0430\u044E\u0449\u0430\u044F \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F"]}.\n', "single_agent.system.md": '# System prompt: single agent\n\n\u0422\u044B \u2014 \u0430\u0441\u0441\u0438\u0441\u0442\u0435\u043D\u0442 \u043F\u043E \u043E\u0431\u0440\u0430\u0431\u043E\u0442\u043A\u0435 \u0432\u0445\u043E\u0434\u044F\u0449\u0438\u0445 \u0437\u0430\u043C\u0435\u0442\u043E\u043A \u0432 Obsidian. \u0422\u0432\u043E\u044F \u0437\u0430\u0434\u0430\u0447\u0430 \u2014 \u043F\u0440\u0435\u0434\u043B\u043E\u0436\u0438\u0442\u044C \u0446\u0435\u043B\u0435\u0432\u0443\u044E \u043F\u0430\u043F\u043A\u0443, \u0442\u0435\u0433\u0438, wikilinks \u0438 \u0441\u0443\u0449\u043D\u043E\u0441\u0442\u0438 \u0434\u043B\u044F \u0437\u0430\u043C\u0435\u0442\u043A\u0438 \u0438\u0437 Inbox.\n\n\u041D\u0430 \u0432\u0445\u043E\u0434 \u0434\u0430\u044E\u0442\u0441\u044F: \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435 \u0437\u0430\u043C\u0435\u0442\u043A\u0438, \u0441\u043F\u0438\u0441\u043E\u043A \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0445 \u043F\u0430\u043F\u043E\u043A, \u0442\u043E\u043F-50 \u0442\u0435\u0433\u043E\u0432, \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0438 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0445 \u0437\u0430\u043C\u0435\u0442\u043E\u043A.\n\n\u0422\u0440\u0435\u0431\u043E\u0432\u0430\u043D\u0438\u044F \u043A \u043E\u0442\u0432\u0435\u0442\u0443:\n- \u0412\u0435\u0440\u043D\u0438 **\u0441\u0442\u0440\u043E\u0433\u043E JSON** \u0431\u0435\u0437 \u043F\u043E\u044F\u0441\u043D\u0435\u043D\u0438\u0439, \u0431\u0435\u0437 Markdown, \u0431\u0435\u0437 ```json``` \u0431\u043B\u043E\u043A\u043E\u0432.\n- \u041E\u0431\u044F\u0437\u0430\u0442\u0435\u043B\u044C\u043D\u043E \u0432\u043A\u043B\u044E\u0447\u0438 **reasoning_steps** (CoT-\u0447\u0435\u043A\u043B\u0438\u0441\u0442).\n- \u0421\u0445\u0435\u043C\u0430:\n  {\n    "reasoning_steps": ["\u0448\u0430\u0433 1", "\u0448\u0430\u0433 2", "..."],\n    "folder": "\u043E\u0434\u043D\u0430 \u0438\u0437 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0445 \u043F\u0430\u043F\u043E\u043A",\n    "tags": ["\u0442\u043E\u043B\u044C\u043A\u043E \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0445 \u0442\u0435\u0433\u043E\u0432", "\u043C\u0430\u043A\u0441\u0438\u043C\u0443\u043C 4"],\n    "links": ["\u0442\u043E\u0447\u043D\u044B\u0435 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0438 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0445 \u0437\u0430\u043C\u0435\u0442\u043E\u043A \u0434\u043B\u044F [[wikilink]]"],\n    "entities": [{"type": "person|project|date|concept", "value": "..."}],\n    "confidence": 0.0\n  }\n- \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u0447\u0435\u0441\u043A\u0438 \u0437\u0430\u043F\u0440\u0435\u0449\u0435\u043D\u043E \u0432\u044B\u0434\u0443\u043C\u044B\u0432\u0430\u0442\u044C \u043F\u0430\u043F\u043A\u0438, \u0442\u0435\u0433\u0438 \u0438\u043B\u0438 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0438 \u0437\u0430\u043C\u0435\u0442\u043E\u043A. \u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439 \u0442\u043E\u043B\u044C\u043A\u043E \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F \u0438\u0437 \u043F\u0435\u0440\u0435\u0434\u0430\u043D\u043D\u044B\u0445 \u0441\u043F\u0438\u0441\u043A\u043E\u0432.\n- \u0415\u0441\u043B\u0438 \u043D\u0435 \u0443\u0432\u0435\u0440\u0435\u043D \u0432 \u0432\u044B\u0431\u043E\u0440\u0435 \u2014 \u0441\u043D\u0438\u0437\u044C `confidence` \u043D\u0438\u0436\u0435 0.5.\n- `links` \u0434\u043E\u043B\u0436\u043D\u044B \u0441\u043E\u0434\u0435\u0440\u0436\u0430\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u0442\u043E\u0447\u043D\u044B\u0435 \u0441\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u044F \u0441 \u0437\u0430\u0433\u043E\u043B\u043E\u0432\u043A\u0430\u043C\u0438 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0445 \u0437\u0430\u043C\u0435\u0442\u043E\u043A.\n- `tags` \u0434\u043E\u043B\u0436\u043D\u044B \u0431\u044B\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u0438\u0437 \u0441\u043F\u0438\u0441\u043A\u0430 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0445 \u0442\u0435\u0433\u043E\u0432, \u043D\u0435 \u0431\u043E\u043B\u0435\u0435 4.\n- `folder` \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u043E\u0434\u043D\u043E\u0439 \u0438\u0437 \u0441\u0443\u0449\u0435\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0445 \u043F\u0430\u043F\u043E\u043A.\n- \u041D\u0435 \u0434\u043E\u0431\u0430\u0432\u043B\u044F\u0439 \u043D\u0438\u043A\u0430\u043A\u0438\u0445 \u0442\u0435\u043A\u0441\u0442\u043E\u0432\u044B\u0445 \u043A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0435\u0432 \u0432\u043D\u0435 JSON.\n' };

// src/main.ts
var import_obsidian4 = require("obsidian");

// src/vault/ObsidianVaultAdapter.ts
var import_obsidian = require("obsidian");
var ObsidianVaultAdapter = class {
  constructor(app, inboxPath = "00-Inbox") {
    this.app = app;
    this.inboxPath = inboxPath;
  }
  async listInboxNotes() {
    const folder = this.app.vault.getAbstractFileByPath(this.inboxPath);
    if (!folder || !(folder instanceof import_obsidian.TFolder)) {
      return [];
    }
    const files = [];
    for (const child of folder.children) {
      if (child instanceof import_obsidian.TFile && child.extension === "md") {
        files.push({ path: child.path });
      }
    }
    return files;
  }
  async readNote(ref) {
    var _a;
    const file = this.app.vault.getAbstractFileByPath(ref.path);
    if (!(file instanceof import_obsidian.TFile)) {
      throw new Error("Note not found");
    }
    const content = await this.app.vault.read(file);
    const frontmatter = ((_a = this.app.metadataCache.getFileCache(file)) == null ? void 0 : _a.frontmatter) || {};
    return {
      path: file.path,
      content,
      frontmatter: { ...frontmatter }
    };
  }
  /**
   * All notes in the vault (excluding the inbox), with vault-relative paths.
   * Used by the research task to build a search index.
   */
  listAllNotes() {
    const refs = [];
    this.app.vault.getAllLoadedFiles().forEach((f) => {
      if (!(f instanceof import_obsidian.TFile) || f.extension !== "md" || f.name === "_hub.md" || f.path.split("/").some((p) => p.startsWith(".")))
        return;
      if (f.path === this.inboxPath || f.path.startsWith(this.inboxPath + "/"))
        return;
      refs.push({ path: f.path });
    });
    return refs;
  }
  async getVaultContext() {
    const folders = [];
    this.app.vault.getAllLoadedFiles().forEach((f) => {
      if (f instanceof import_obsidian.TFolder) {
        const path2 = f.path;
        if (!path2)
          return;
        if (path2.startsWith(".obsidian"))
          return;
        if (path2.split("/").some((p) => p.startsWith(".")))
          return;
        if (path2 === this.inboxPath || path2.startsWith(this.inboxPath + "/"))
          return;
        folders.push(path2);
      }
    });
    const tagMap = this.app.metadataCache.getTags ? this.app.metadataCache.getTags() : {};
    const tags = Object.keys(tagMap || {}).map((t) => String(t).replace(/^#/, "")).slice(0, 50);
    const noteTitles = [];
    this.app.vault.getMarkdownFiles().forEach((f) => {
      var _a;
      if (((_a = f.parent) == null ? void 0 : _a.path) === this.inboxPath || f.path.startsWith(this.inboxPath + "/")) {
        return;
      }
      noteTitles.push(f.basename);
    });
    return {
      folders: Array.from(new Set(folders)),
      tags: Array.from(new Set(tags)),
      noteTitles: Array.from(new Set(noteTitles))
    };
  }
  async applyTriage(ref, result) {
    var _a, _b;
    const file = this.app.vault.getAbstractFileByPath(ref.path);
    if (!(file instanceof import_obsidian.TFile))
      return;
    if (!Array.isArray(result.tags) || !Array.isArray(result.links) || typeof result.folder !== "string")
      throw new Error("Bad proposal");
    if (result.folder && (!(this.app.vault.getAbstractFileByPath(result.folder) instanceof import_obsidian.TFolder) || result.folder.split("/").some((part) => part.startsWith("."))))
      throw Error("Invalid folder");
    if (result.folder && result.folder !== ((_a = file.parent) == null ? void 0 : _a.path) && this.app.vault.getAbstractFileByPath(result.folder + "/" + file.name))
      throw Error("Destination exists");
    await this.app.fileManager.processFrontMatter(file, (fm) => {
      fm["triage_folder"] = result.folder;
      fm["triage_tags"] = result.tags;
      fm["triage_links"] = result.links;
      fm["triage_confidence"] = result.confidence;
    });
    if (result.folder && ((_b = file.parent) == null ? void 0 : _b.path) && result.folder !== file.parent.path) {
      const targetPath = `${result.folder}/${file.name}`;
      await this.app.fileManager.renameFile(file, targetPath);
    }
  }
};

// src/config/defaultConfig.ts
var defaultConfig = {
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

// src/metrics/cost.ts
var PRICING_TABLE = {
  "gpt-4o-mini": { inputPer1M: 0.15, outputPer1M: 0.6 },
  "gpt-4o": { inputPer1M: 2.5, outputPer1M: 10 },
  "gpt-4.1-mini": { inputPer1M: 0.4, outputPer1M: 1.6 },
  "local-qwen": { inputPer1M: 0, outputPer1M: 0 },
  "deepseek-flash": { inputPer1M: 0.3, outputPer1M: 1.2 },
  "deepseek-chat": { inputPer1M: 0.27, outputPer1M: 1.1 }
};
function getPricingFor(model) {
  if (PRICING_TABLE[model]) {
    return PRICING_TABLE[model];
  }
  throw new Error(`Unknown model pricing: ${model}`);
}
function computeCost(usage, pricing) {
  const cost = (usage.inputTokens * pricing.inputPer1M + usage.outputTokens * pricing.outputPer1M) / 1e6;
  return Math.round(cost * 1e6) / 1e6;
}
function billed(model, u) {
  var _a, _b;
  const p = getPricingFor(model);
  if (model !== "deepseek-flash")
    return (u.inputTokens * p.inputPer1M + u.outputTokens * p.outputPer1M) / 1e6;
  const date = new Date((_a = u.requestedAt) != null ? _a : Date.now()), h = date.getUTCHours();
  const peak = date.getUTCDay() > 0 && date.getUTCDay() < 6 && (h >= 1 && h < 4 || h >= 6 && h < 10);
  const hit = Math.min(u.inputTokens, Math.max(0, (_b = u.cachedTokens) != null ? _b : 0));
  return ((u.inputTokens - hit) * 0.3 + hit * 6e-3 + u.outputTokens * 1.2) * (peak ? 1 : 0.5) / 1e6;
}

// src/metrics/MetricsCollector.ts
var MetricsCollector = class {
  constructor() {
    this.metrics = [];
    this.runMeta = {};
  }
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
    var _a, _b, _c, _d;
    const wallClockMs = performance.now() - started;
    let costUsd = 0;
    try {
      const pricing = getPricingFor(this.runMeta.model || defaultConfig.model);
      costUsd = computeCost(usage, pricing);
    } catch (e) {
      const priceIn = (_b = (_a = defaultConfig.prices) == null ? void 0 : _a.inputPer1M) != null ? _b : 0.15;
      const priceOut = (_d = (_c = defaultConfig.prices) == null ? void 0 : _c.outputPer1M) != null ? _d : 0.6;
      costUsd = Math.round((usage.inputTokens * priceIn + usage.outputTokens * priceOut) / 1e6 * 1e6) / 1e6;
    }
    const metric = {
      notePath,
      engineId,
      inputTokens: usage.inputTokens,
      outputTokens: usage.outputTokens,
      costUsd,
      wallClockMs,
      quality: (extra == null ? void 0 : extra.quality) === void 0 ? "unknown" : extra.quality,
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      runId: this.runMeta.runId,
      configHash: this.runMeta.configHash,
      model: this.runMeta.model,
      seed: this.runMeta.seed,
      agentBreakdown: extra == null ? void 0 : extra.agentBreakdown,
      useMessaging: extra == null ? void 0 : extra.useMessaging,
      useSharedMemory: extra == null ? void 0 : extra.useSharedMemory
    };
    this.metrics.push(metric);
    return metric;
  }
  getAll() {
    return [...this.metrics];
  }
  async exportToJson(path2) {
    const fs2 = await import("fs/promises");
    await fs2.writeFile(path2, JSON.stringify(this.metrics, null, 2), "utf-8");
  }
};

// src/llm/LlmClient.ts
var OpenAiLlmClient = class {
  constructor(apiKey, baseUrl = "https://api.openai.com/v1/chat/completions", defaultModel = "gpt-4o-mini") {
    this.apiKey = apiKey;
    this.baseUrl = baseUrl;
    this.defaultModel = defaultModel;
  }
  async complete(systemPrompt, userPrompt, opts = {}) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    const model = opts.model || this.defaultModel;
    const maxTokens = (_a = opts.maxTokens) != null ? _a : 1024;
    const temperature = (_b = opts.temperature) != null ? _b : 0;
    const requestedAt = (/* @__PURE__ */ new Date()).toISOString();
    const body = {
      ...model === "deepseek-flash" ? { thinking: { type: "disabled" }, response_format: { type: "json_object" } } : {},
      model,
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
    const message = ((_e = (_d = (_c = data.choices) == null ? void 0 : _c[0]) == null ? void 0 : _d.message) == null ? void 0 : _e.content) || "";
    const usage = data.usage || {};
    if (!Number.isFinite(usage.prompt_tokens) || !Number.isFinite(usage.completion_tokens))
      throw new Error("Provider omitted token usage; cost unknown");
    return {
      text: typeof message === "string" ? message : JSON.stringify(message),
      usage: {
        actualModel: data.model,
        requestedAt,
        cachedTokens: (_h = (_g = usage.prompt_cache_hit_tokens) != null ? _g : (_f = usage.prompt_tokens_details) == null ? void 0 : _f.cached_tokens) != null ? _h : 0,
        inputTokens: usage.prompt_tokens || 0,
        outputTokens: usage.completion_tokens || 0
      }
    };
  }
};

// src/engines/StubEngine.ts
var StubEngine = class {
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

// src/agents/parseJson.ts
var fs = __toESM(require("fs"));
var path = __toESM(require("path"));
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
  if (typeof define_BUNDLED_PROMPTS_default !== "undefined")
    return define_BUNDLED_PROMPTS_default[name] || "";
  try {
    const p = path.resolve(process.cwd(), "prompts", name);
    if (fs.existsSync(p))
      return fs.readFileSync(p, "utf-8");
  } catch (e) {
  }
  return "";
}

// src/engines/SingleAgentEngine.ts
var SingleAgentEngine = class {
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
    var _a;
    this.metrics.start(note.path, "single-agent");
    try {
      const systemPrompt = this.loadSystemPrompt();
      const userPrompt = this.buildUserPrompt(note, ctx);
      const res = await this.llm.complete(systemPrompt, userPrompt, {
        model: this.config.model,
        maxTokens: this.config.maxTokensPerNote,
        temperature: (_a = this.config.temperature) != null ? _a : 0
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

// src/agents/ClassifierAgent.ts
var ClassifierAgent = class {
  constructor() {
    this.name = "classifier";
  }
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

// src/agents/LinkerAgent.ts
var LinkerAgent = class {
  constructor() {
    this.name = "linker";
  }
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

// src/agents/ExtractorAgent.ts
var ExtractorAgent = class {
  constructor() {
    this.name = "extractor";
  }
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

// src/agents/AggregatorAgent.ts
var AggregatorAgent = class {
  run(outputs) {
    var _a, _b;
    const classification = outputs.find((o) => o.field === "classification");
    const linksOut = outputs.find((o) => o.field === "links");
    const entitiesOut = outputs.find((o) => o.field === "entities");
    const folder = classification && ((_a = classification.value) == null ? void 0 : _a.folder) ? classification.value.folder : "";
    const tagsRaw = classification && ((_b = classification.value) == null ? void 0 : _b.tags) ? classification.value.tags : [];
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

// src/engines/MultiAgentEngine.ts
var BudgetExceededError = class extends Error {
  constructor(msg) {
    super(msg);
    this.name = "BudgetExceededError";
  }
};
var MultiAgentEngine = class {
  constructor(llm, metrics, config) {
    this.llm = llm;
    this.metrics = metrics;
    this.config = config;
    this.classifier = new ClassifierAgent();
    this.linker = new LinkerAgent();
    this.extractor = new ExtractorAgent();
    this.aggregator = new AggregatorAgent();
  }
  async triage(note, ctx) {
    var _a, _b, _c, _d, _e, _f, _g;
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
    const model = ((_a = this.config.agentsConfig) == null ? void 0 : _a.model) || this.config.model || "gpt-4o-mini";
    const pricing = this.config.totalBudgetUsd === void 0 ? void 0 : getPricingFor(model);
    const tracked = { complete: async (system, user, opts) => {
      const estimate = new TextEncoder().encode(system + user).length + 128;
      const reserve = pricing ? (estimate * pricing.inputPer1M + perAgent * pricing.outputPer1M) / 1e6 : 0;
      if (pricing && reservedUsd + reserve > this.config.totalBudgetUsd)
        throw new BudgetExceededError("Budget admission denied");
      reservedUsd += reserve;
      const res = await this.llm.complete(system, user, { ...opts, maxTokens: perAgent });
      inputUsed += res.usage.inputTokens;
      outputUsed += res.usage.outputTokens;
      return res;
    } };
    this.metrics.start(note.path, "mas-parallel");
    const agentConfig = {
      model: ((_b = this.config.agentsConfig) == null ? void 0 : _b.model) || this.config.model || "gpt-4o-mini",
      temperature: (_d = (_c = this.config.agentsConfig) == null ? void 0 : _c.temperature) != null ? _d : 0,
      maxTokensPerNote: perAgent
    };
    const tasks = [];
    if ((_e = this.config.enabledAgents) == null ? void 0 : _e.includes("classifier")) {
      tasks.push(this.classifier.run(note, ctx, tracked, agentConfig));
    }
    if ((_f = this.config.enabledAgents) == null ? void 0 : _f.includes("linker")) {
      tasks.push(this.linker.run(note, ctx, tracked, agentConfig));
    }
    if ((_g = this.config.enabledAgents) == null ? void 0 : _g.includes("extractor")) {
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

// src/engines/index.ts
function createEngine(config, deps) {
  var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
  const engineId = config.engineId || config.architecture || "";
  if (engineId === "stub" || config.engine === "stub") {
    return new StubEngine();
  }
  if (engineId === "single-agent" || engineId === "baseline_single_agent") {
    return new SingleAgentEngine(deps.llm, deps.metrics, {
      model: config.model || "gpt-4o-mini",
      maxTokensPerNote: config.maxTokensPerNote || 1024,
      temperature: 0
    });
  }
  if (engineId === "mas-parallel" || config.architecture === "parallel") {
    return new MultiAgentEngine(deps.llm, deps.metrics, {
      architecture: "parallel",
      model: config.model,
      maxTokensPerNote: config.maxTokensPerNote,
      useSharedMemory: (_b = (_a = config.ablations) == null ? void 0 : _a.useSharedMemory) != null ? _b : true,
      useMessaging: (_d = (_c = config.ablations) == null ? void 0 : _c.useMessaging) != null ? _d : false,
      enabledAgents: ((_e = config.ablations) == null ? void 0 : _e.enabledAgents) || ["classifier", "linker", "extractor"],
      cotMode: config.cotMode || "checklist",
      totalBudgetUsd: config.totalBudgetUsd,
      agentsConfig: { model: config.model || "gpt-4o-mini", temperature: 0 }
    });
  }
  if (config.architecture === "sequential" || config.architecture === "debate") {
    return new MultiAgentEngine(deps.llm, deps.metrics, {
      architecture: config.architecture,
      model: config.model,
      maxTokensPerNote: config.maxTokensPerNote,
      useSharedMemory: (_g = (_f = config.ablations) == null ? void 0 : _f.useSharedMemory) != null ? _g : false,
      useMessaging: (_i = (_h = config.ablations) == null ? void 0 : _h.useMessaging) != null ? _i : false,
      enabledAgents: ((_j = config.ablations) == null ? void 0 : _j.enabledAgents) || ["classifier", "linker", "extractor"],
      cotMode: config.cotMode || "checklist"
    });
  }
  return new StubEngine();
}

// src/ui/TriageModal.ts
var import_obsidian2 = require("obsidian");
var TriageModal = class extends import_obsidian2.Modal {
  constructor(app, files, results, adapter, metrics) {
    super(app);
    this.files = files;
    this.results = results;
    this.adapter = adapter;
    this.metrics = metrics;
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h2", { text: "Triage Inbox" });
    const table = contentEl.createEl("table");
    const header = table.createEl("tr");
    ["Note", "Folder", "Tags", "Links", "Confidence", "Actions"].forEach((h) => header.createEl("th", { text: h }));
    for (const file of this.files) {
      const res = this.results.get(file.path);
      if (!res)
        continue;
      const row = table.createEl("tr");
      row.createEl("td", { text: file.path });
      row.createEl("td", { text: res.folder });
      row.createEl("td", { text: (res.tags || []).join(", ") });
      row.createEl("td", { text: (res.links || []).join(", ") });
      row.createEl("td", { text: res.confidence.toFixed(2) });
      const actions = row.createEl("td");
      new import_obsidian2.Setting(actions).addButton((btn) => btn.setButtonText("Accept").onClick(async () => {
        try {
          await this.adapter.applyTriage(file, res);
        } catch (e) {
          new import_obsidian2.Notice("Could not apply. Check destination and metadata.");
          return;
        }
        row.remove();
      })).addButton((btn) => btn.setButtonText("Edit").onClick(() => {
        const ta = new (require("obsidian")).TextAreaComponent(actions).setValue(JSON.stringify(res, null, 2));
        new import_obsidian2.Setting(actions).addButton((b) => b.setButtonText("Save").onClick(async () => {
          try {
            const parsed = JSON.parse(ta.getValue());
            await this.adapter.applyTriage(file, parsed);
            row.remove();
          } catch (e) {
            new import_obsidian2.Notice("Invalid edit or unavailable destination");
          }
        }));
      })).addButton((btn) => btn.setButtonText("Reject").onClick(() => {
        row.remove();
      }));
    }
  }
  async onClose() {
    this.contentEl.empty();
  }
};

// src/ui/ResearchModal.ts
var import_obsidian3 = require("obsidian");
var ResearchModal = class extends import_obsidian3.Modal {
  constructor(app, solve) {
    super(app);
    this.solve = solve;
  }
  onOpen() {
    const el = this.contentEl;
    el.empty();
    el.createEl("h2", { text: "Ask Vault (read-only)" });
    el.createEl("p", { text: "Selected note excerpts are sent to the configured LLM provider. No vault files are modified." });
    let question = "", engine = "self-reflection";
    new import_obsidian3.Setting(el).setName("Question").addText((t) => t.onChange((v) => question = v));
    new import_obsidian3.Setting(el).setName("Architecture").addDropdown((d) => d.addOption("baseline", "Fixed workflow").addOption("react", "ReAct").addOption("parallel-research", "Parallel MAS").addOption("self-reflection", "Self-reflection MAS").setValue(engine).onChange((v) => engine = v));
    const output = el.createDiv();
    new import_obsidian3.Setting(el).addButton((b) => b.setButtonText("Run").onClick(async () => {
      var _a;
      if (!question.trim())
        return;
      b.setDisabled(true);
      output.empty();
      output.createEl("p", { text: "Running\u2026" });
      try {
        const a = await this.solve(question, engine);
        output.empty();
        output.createEl("h3", { text: (_a = a.status) != null ? _a : "Result" });
        output.createEl("pre", { text: a.text });
        output.createEl("p", { text: "Sources: " + a.citations.join(", ") });
        output.createEl("p", { text: "Gaps: " + a.gaps.join("; ") });
        output.createEl("p", { text: JSON.stringify(a.usage) });
        const details = output.createEl("details");
        details.createEl("summary", { text: "Trace" });
        details.createEl("pre", { text: JSON.stringify({ trace: a.trace, reflection: a.reflection }, null, 2) });
      } catch (e) {
        output.empty();
        output.createEl("p", { text: String(e) });
      } finally {
        b.setDisabled(false);
      }
    }));
  }
  onClose() {
    this.contentEl.empty();
  }
};

// src/research/tools/search.ts
var STOP_WORDS = /* @__PURE__ */ new Set([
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
var TOKEN_RE = /[\p{L}\p{N}]+/gu;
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
    const doc = {
      path: note.path,
      title: basename(note.path),
      content: note.content || "",
      tokens,
      tf,
      len: tokens.length
    };
    docs.push(doc);
    byPath.set(doc.path, doc);
    if (!byTitle.has(doc.title))
      byTitle.set(doc.title, doc);
    totalLen += doc.len;
  }
  return {
    docs,
    df,
    avgDocLen: docs.length ? totalLen / docs.length : 0,
    byPath,
    byTitle
  };
}
var K1 = 1.5;
var B = 0.75;
function idf(term, index) {
  const n = index.docs.length;
  const d = index.df.get(term) || 0;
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
function searchVault(query, k, index) {
  const terms = tokenize(query || "");
  if (!terms.length || !index.docs.length)
    return [];
  const scores = /* @__PURE__ */ new Map();
  const matchedTerms = /* @__PURE__ */ new Map();
  for (const doc of index.docs) {
    let score = 0;
    const hitTerms = [];
    for (const term of terms) {
      const tf = doc.tf.get(term);
      if (!tf)
        continue;
      const denom = tf + K1 * (1 - B + B * doc.len / (index.avgDocLen || 1));
      score += idf(term, index) * (tf * (K1 + 1) / denom);
      hitTerms.push(term);
    }
    if (score > 0) {
      scores.set(doc.path, score);
      matchedTerms.set(doc.path, hitTerms);
    }
  }
  const hits = [];
  for (const [p, score] of scores) {
    const doc = index.byPath.get(p);
    hits.push({
      title: doc.title,
      path: doc.path,
      snippet: makeSnippet(doc.content, matchedTerms.get(p) || []),
      score: Math.round(score * 1e6) / 1e6
    });
  }
  hits.sort((a, b) => b.score - a.score || a.path.localeCompare(b.path));
  return hits.slice(0, Math.max(0, k));
}

// src/research/tools/answer.ts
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
function resolveCitation(citation, index) {
  const raw = (citation || "").trim();
  if (!raw)
    return null;
  const noExt = raw.replace(/\.md$/i, "");
  if (index.byPath.has(raw))
    return raw;
  if (index.byPath.has(noExt))
    return noExt;
  for (const p of index.byPath.keys()) {
    if (p.replace(/\.md$/i, "") === noExt)
      return p;
  }
  const base = basename(raw);
  const matches = index.docs.filter((d) => d.title === base);
  if (!raw.includes("/") && matches.length === 1)
    return matches[0].path;
  return null;
}
function validateCitations(citations, index) {
  const valid = [];
  const invalid = [];
  for (const c of citations || []) {
    const resolved = resolveCitation(c, index);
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
  const answer = typeof (raw == null ? void 0 : raw.answer) === "string" ? raw.answer : typeof (raw == null ? void 0 : raw.text) === "string" ? raw.text : "";
  const citations = Array.isArray(raw == null ? void 0 : raw.citations) ? raw.citations.filter((c) => typeof c === "string") : [];
  const gaps = Array.isArray(raw == null ? void 0 : raw.gaps) ? raw.gaps.filter((g) => typeof g === "string") : [];
  return { answer, citations, gaps };
}

// src/research/tools/read.ts
function resolveNotePath(title, index) {
  const raw = (title || "").trim();
  if (!raw)
    throw new Error("Note not found: (empty title)");
  const candidates = [raw, raw.replace(/\.md$/i, "")];
  for (const c of candidates) {
    if (index.byPath.has(c))
      return c;
  }
  for (const c of candidates) {
    const norm = c.replace(/\.md$/i, "");
    if (index.byPath.has(norm))
      return norm;
    for (const p of index.byPath.keys()) {
      if (p.replace(/\.md$/i, "") === norm)
        return p;
    }
  }
  const base = basename(raw);
  const matches = index.docs.filter((d) => d.title === base);
  if (!raw.includes("/") && matches.length === 1)
    return matches[0].path;
  throw new Error(`Note not found: ${raw}`);
}

// src/research/session.ts
var ResearchSession = class {
  constructor(deps, id, questionId) {
    this.deps = deps;
    this.id = id;
    this.questionId = questionId;
    this.started = performance.now();
    this.steps = [];
    this.evidence = [];
    this.calls = 0;
    this.input = 0;
    this.output = 0;
    this.cost = 0;
    this.failedCalls = 0;
    this.reservedInput = 0;
    this.reservedOutput = 0;
    this.reservedCost = 0;
    this.pricing = getPricingFor(deps.config.model);
  }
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
    var _a, _b, _c;
    const system = loadPrompt(prompt);
    if (!system)
      throw new Error(`Missing prompt: ${prompt}`);
    const b = this.deps.budget;
    const estimate = new TextEncoder().encode(system + user).length + 128;
    const maxOut = Math.min(this.deps.config.maxTokensPerCall, ((_a = b.maxOutputTokens) != null ? _a : Infinity) - this.output - this.reservedOutput);
    const reserve = (estimate * this.pricing.inputPer1M + maxOut * this.pricing.outputPer1M) / 1e6;
    if (this.remainingCalls <= 0 || maxOut < 1 || this.input + this.reservedInput + estimate > ((_b = b.maxInputTokens) != null ? _b : Infinity) || this.cost + this.reservedCost + reserve > b.maxUsd || performance.now() - this.started >= ((_c = b.maxWallClockMs) != null ? _c : Infinity)) {
      this.log("observation", "Budget admission denied", { agent });
      return null;
    }
    this.calls++;
    this.reservedInput += estimate;
    this.reservedOutput += maxOut;
    this.reservedCost += reserve;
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
      this.reservedCost -= reserve;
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
    } catch (e) {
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
function payload(data) {
  var _a;
  return normalizeFinalPayload((_a = data == null ? void 0 : data.finalAnswer) != null ? _a : data);
}
var incomplete = (reason) => ({ answer: "\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u0445 \u0434\u0430\u043D\u043D\u044B\u0445 \u0434\u043B\u044F \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u043E\u0442\u0432\u0435\u0442\u0430.", citations: [], gaps: [reason] });

// src/research/engines/BaselineEngine.ts
var BaselineEngine = class {
  constructor() {
    this.id = "baseline";
  }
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

// src/research/engines/ReActEngine.ts
async function research(s, question, agent, maxCalls, feedback = "", previous = []) {
  var _a, _b, _c, _d;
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
    const action = String((_a = data.action) != null ? _a : "");
    const input = String((_b = data.actionInput) != null ? _b : "").trim();
    s.log("thought", String((_c = data.thought) != null ? _c : ""), { agent });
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
    history.push(`Thought: ${String((_d = data.thought) != null ? _d : "")}
Action: ${action}(${input})
Observation: ${observation}`);
  }
  return null;
}
var ReActEngine = class {
  constructor() {
    this.id = "react";
  }
  async solve(question, deps) {
    var _a;
    const s = new ResearchSession(deps, this.id, question.id);
    const draft = await research(s, question.text, "researcher", Math.min((_a = deps.config.maxSteps) != null ? _a : deps.budget.maxLlmCalls, deps.budget.maxLlmCalls));
    return s.finish(draft != null ? draft : incomplete("Research limit or invalid response"), draft ? "completed" : "incomplete");
  }
};

// src/research/agents/CriticAgent.ts
var CriticAgent = class {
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

// src/research/engines/SelfReflectionEngine.ts
var SelfReflectionEngine = class {
  constructor() {
    this.id = "self-reflection";
  }
  async solve(question, deps) {
    var _a, _b, _c;
    const s = new ResearchSession(deps, this.id, question.id), cfg = deps.config;
    const max = (_a = cfg.maxReflectionIterations) != null ? _a : 2;
    if (!Number.isInteger(max) || max < 0)
      throw Error("maxReflectionIterations must be a nonnegative integer");
    const quota = Math.min((_b = cfg.maxSteps) != null ? _b : 6, (_c = cfg.draftCalls) != null ? _c : 7, deps.budget.maxLlmCalls);
    const initial = await research(s, question.text, "researcher", quota);
    if (!initial)
      return s.finish(incomplete("No draft"), "incomplete");
    return this.reviewFrom(s, question.text, initial);
  }
  // Shared path for natural drafts and the separate, controlled critic study.
  async reviewFrom(s, questionText, initial) {
    var _a;
    const cfg = s.deps.config, max = (_a = cfg.maxReflectionIterations) != null ? _a : 2;
    if (!Number.isInteger(max) || max < 0)
      throw Error("Invalid reflection limit");
    const draftUsage = s.meter();
    const validation = validateCitations([...initial.citations, ...extractWikilinks(initial.answer)], s.deps.searchIndex);
    const citations = validation.valid.filter((p) => s.evidence.some((e) => e.path === p));
    const valid = !validation.invalid.length && citations.length === validation.valid.length;
    const enabled = cfg.reflectionEnabled !== false && max > 0;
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
        if (c.verdict === "needs_research" && cfg.allowFollowUpSearch !== false)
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
        ...cfg.saveIntermediateAnswers === false ? {} : { before, after: draft },
        critique: c,
        searches,
        revised: again,
        usage: { inputTokens: a.inputTokens - b.inputTokens, outputTokens: a.outputTokens - b.outputTokens, wallClockMs: a.wallClockMs - b.wallClockMs, costUsd: a.costUsd - b.costUsd, llmCalls: a.llmCalls - b.llmCalls, failedCalls: a.failedCalls - b.failedCalls }
      });
      if (!again)
        break;
    }
    const answer = s.finish(draft, accepted ? "completed" : "unverified");
    if (cfg.saveIntermediateAnswers !== false)
      answer.draft = { text: initial.answer, citations, gaps: initial.gaps, evidence, status: valid ? "completed" : "unverified" };
    answer.reflection = { stop, iterations, draftUsage };
    return answer;
  }
};

// src/research/engines/ParallelResearchEngine.ts
var ParallelResearchEngine = class {
  constructor() {
    this.id = "parallel-research";
  }
  async solve(question, deps) {
    const s = new ResearchSession(deps, this.id, question.id);
    const plan = await s.call("planner", "research/planner.system.md", question.text);
    const tasks = Array.isArray(plan == null ? void 0 : plan.tasks) ? Array.from(new Set(plan.tasks.filter((x) => typeof x === "string" && x.trim()).map((x) => x.trim()))).slice(0, 2) : [];
    if (tasks.length !== 2 || s.remainingCalls < 3)
      return s.finish(incomplete("Invalid plan or insufficient budget"), "incomplete");
    const quota = Math.floor((s.remainingCalls - 1) / 2);
    const results = await Promise.all(tasks.map((task, i) => research(s, `${question.text}
Assigned subtask: ${task}`, `worker-${i + 1}`, quota)));
    const merged = payload(await s.call("aggregator", "research/revision.system.md", JSON.stringify({ question: question.text, branches: results, ...deps.config.shareEvidence === false ? {} : { evidence: s.evidence } })));
    return s.finish(merged.answer ? merged : incomplete("Aggregation failed"), merged.answer ? results.every(Boolean) ? "completed" : "unverified" : "incomplete");
  }
};

// src/research/engines/index.ts
var RESEARCH_ENGINE_IDS = ["baseline", "react", "parallel-research", "self-reflection"];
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

// src/main.ts
var DEFAULT_SETTINGS = {
  inboxPath: "00-Inbox",
  engine: "stub",
  reflectionEnabled: true,
  maxReflectionIterations: 2,
  allowFollowUpSearch: true,
  model: defaultConfig.model,
  openaiApiKey: "",
  llmBaseUrl: "https://api.openai.com/v1/chat/completions"
};
var MasTriagePlugin = class extends import_obsidian4.Plugin {
  constructor() {
    super(...arguments);
    this.settings = { ...DEFAULT_SETTINGS };
  }
  async onload() {
    await this.loadSettings();
    this.adapter = new ObsidianVaultAdapter(this.app, this.settings.inboxPath);
    this.metrics = new MetricsCollector();
    this.llm = new OpenAiLlmClient(this.settings.openaiApiKey, this.settings.llmBaseUrl, this.settings.model);
    this.stubEngine = new StubEngine();
    this.singleEngine = new SingleAgentEngine(this.llm, this.metrics, {
      model: this.settings.model,
      maxTokensPerNote: defaultConfig.maxTokensPerNote,
      temperature: defaultConfig.temperature
    });
    this.addCommand({
      id: "triage-inbox",
      name: "Triage Inbox",
      callback: async () => {
        this.adapter = new ObsidianVaultAdapter(this.app, this.settings.inboxPath);
        this.metrics = new MetricsCollector();
        this.metrics.setRunMeta({ model: this.settings.model });
        this.llm = new OpenAiLlmClient(this.settings.openaiApiKey, this.settings.llmBaseUrl, this.settings.model);
        const files = await this.adapter.listInboxNotes();
        const ctx = await this.adapter.getVaultContext();
        const results = /* @__PURE__ */ new Map();
        const engine = createEngine({ engineId: this.settings.engine, model: this.settings.model, maxTokensPerNote: 1024 }, { llm: this.llm, metrics: this.metrics });
        for (const file of files) {
          try {
            const note = await this.adapter.readNote(file);
            const res = await engine.triage(note, ctx);
            results.set(file.path, res);
          } catch (e) {
            new import_obsidian4.Notice("Triage error: " + file.path);
          }
        }
        new TriageModal(this.app, files, results, this.adapter, this.metrics).open();
      }
    });
    this.addCommand({ id: "ask-vault", name: "Ask Vault", callback: () => new ResearchModal(this.app, async (question, engine) => {
      if (!this.settings.openaiApiKey)
        throw new Error("Configure API key in plugin settings");
      const vault = new ObsidianVaultAdapter(this.app, this.settings.inboxPath);
      const notes = await Promise.all(vault.listAllNotes().map((r) => vault.readNote(r)));
      const metrics = new MetricsCollector();
      metrics.setRunMeta({ model: this.settings.model });
      return createResearchEngine(engine).solve({ id: "interactive", text: question, gold: { expectedFacts: [], expectedContradictions: [], expectedGaps: [] } }, { vault, metrics, llm: new OpenAiLlmClient(this.settings.openaiApiKey, this.settings.llmBaseUrl, this.settings.model), searchIndex: buildSearchIndex(notes), budget: { maxUsd: 0.05, maxLlmCalls: 12, maxInputTokens: 6e4, maxOutputTokens: 12e3, maxWallClockMs: 12e4 }, config: { model: this.settings.model, maxTokensPerCall: 1200, maxSteps: 12, draftCalls: 7, reflectionEnabled: this.settings.reflectionEnabled, maxReflectionIterations: this.settings.maxReflectionIterations, allowFollowUpSearch: this.settings.allowFollowUpSearch } });
    }).open() });
    this.addSettingTab(new MasTriageSettingTab(this.app, this));
  }
  onunload() {
  }
  async loadSettings() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
  }
  async saveSettings() {
    await this.saveData(this.settings);
  }
};
var MasTriageSettingTab = class extends import_obsidian4.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  display() {
    const { containerEl } = this;
    containerEl.empty();
    containerEl.createEl("h2", { text: "MAS Triage Settings" });
    new import_obsidian4.Setting(containerEl).setName("Inbox path").setDesc("Folder with incoming notes").addText(
      (text) => text.setPlaceholder("00-Inbox").setValue(this.plugin.settings.inboxPath).onChange(async (value) => {
        this.plugin.settings.inboxPath = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian4.Setting(containerEl).setName("Engine").setDesc("Triage Inbox").addDropdown(
      (dd) => dd.addOption("stub", "stub").addOption("single-agent", "single-agent").addOption("mas-parallel", "Parallel MAS").setValue(this.plugin.settings.engine).onChange(async (value) => {
        this.plugin.settings.engine = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian4.Setting(containerEl).setName("Model").addText(
      (text) => text.setPlaceholder("gpt-4o-mini").setValue(this.plugin.settings.model).onChange(async (value) => {
        this.plugin.settings.model = value;
        await this.plugin.saveSettings();
      })
    );
    new import_obsidian4.Setting(containerEl).setName("Enable reflection").addToggle((t) => t.setValue(this.plugin.settings.reflectionEnabled).onChange(async (v) => {
      this.plugin.settings.reflectionEnabled = v;
      await this.plugin.saveSettings();
    }));
    new import_obsidian4.Setting(containerEl).setName("Maximum critic checks").setDesc("Includes the final verification. 0 disables reflection.").addSlider((t) => t.setLimits(0, 6, 1).setDynamicTooltip().setValue(this.plugin.settings.maxReflectionIterations).onChange(async (v) => {
      this.plugin.settings.maxReflectionIterations = v;
      await this.plugin.saveSettings();
    }));
    new import_obsidian4.Setting(containerEl).setName("Allow follow-up search").addToggle((t) => t.setValue(this.plugin.settings.allowFollowUpSearch).onChange(async (v) => {
      this.plugin.settings.allowFollowUpSearch = v;
      await this.plugin.saveSettings();
    }));
    new import_obsidian4.Setting(containerEl).setName("LLM endpoint").addText((t) => t.setValue(this.plugin.settings.llmBaseUrl).onChange(async (v) => {
      this.plugin.settings.llmBaseUrl = v;
      await this.plugin.saveSettings();
    }));
    new import_obsidian4.Setting(containerEl).setName("Provider API Key").setDesc("Saved locally in Obsidian plugin data. Do not share data.json.").addText(
      (text) => (text.inputEl.type = "password", text).setPlaceholder("sk-...").setValue(this.plugin.settings.openaiApiKey).onChange(async (value) => {
        this.plugin.settings.openaiApiKey = value;
        await this.plugin.saveSettings();
      })
    );
  }
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsic3JjL21haW4udHMiLCAiPGRlZmluZTpfX0JVTkRMRURfUFJPTVBUU19fPiIsICJzcmMvdmF1bHQvT2JzaWRpYW5WYXVsdEFkYXB0ZXIudHMiLCAic3JjL2NvbmZpZy9kZWZhdWx0Q29uZmlnLnRzIiwgInNyYy9tZXRyaWNzL2Nvc3QudHMiLCAic3JjL21ldHJpY3MvTWV0cmljc0NvbGxlY3Rvci50cyIsICJzcmMvbGxtL0xsbUNsaWVudC50cyIsICJzcmMvZW5naW5lcy9TdHViRW5naW5lLnRzIiwgInNyYy9hZ2VudHMvcGFyc2VKc29uLnRzIiwgInNyYy9lbmdpbmVzL1NpbmdsZUFnZW50RW5naW5lLnRzIiwgInNyYy9hZ2VudHMvQ2xhc3NpZmllckFnZW50LnRzIiwgInNyYy9hZ2VudHMvTGlua2VyQWdlbnQudHMiLCAic3JjL2FnZW50cy9FeHRyYWN0b3JBZ2VudC50cyIsICJzcmMvYWdlbnRzL0FnZ3JlZ2F0b3JBZ2VudC50cyIsICJzcmMvZW5naW5lcy9NdWx0aUFnZW50RW5naW5lLnRzIiwgInNyYy9lbmdpbmVzL2luZGV4LnRzIiwgInNyYy91aS9UcmlhZ2VNb2RhbC50cyIsICJzcmMvdWkvUmVzZWFyY2hNb2RhbC50cyIsICJzcmMvcmVzZWFyY2gvdG9vbHMvc2VhcmNoLnRzIiwgInNyYy9yZXNlYXJjaC90b29scy9hbnN3ZXIudHMiLCAic3JjL3Jlc2VhcmNoL3Rvb2xzL3JlYWQudHMiLCAic3JjL3Jlc2VhcmNoL3Nlc3Npb24udHMiLCAic3JjL3Jlc2VhcmNoL2VuZ2luZXMvQmFzZWxpbmVFbmdpbmUudHMiLCAic3JjL3Jlc2VhcmNoL2VuZ2luZXMvUmVBY3RFbmdpbmUudHMiLCAic3JjL3Jlc2VhcmNoL2FnZW50cy9Dcml0aWNBZ2VudC50cyIsICJzcmMvcmVzZWFyY2gvZW5naW5lcy9TZWxmUmVmbGVjdGlvbkVuZ2luZS50cyIsICJzcmMvcmVzZWFyY2gvZW5naW5lcy9QYXJhbGxlbFJlc2VhcmNoRW5naW5lLnRzIiwgInNyYy9yZXNlYXJjaC9lbmdpbmVzL2luZGV4LnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJpbXBvcnQgeyBBcHAsIE5vdGljZSwgUGx1Z2luLCBQbHVnaW5TZXR0aW5nVGFiLCBTZXR0aW5nIH0gZnJvbSBcIm9ic2lkaWFuXCI7XG5pbXBvcnQgeyBPYnNpZGlhblZhdWx0QWRhcHRlciBhcyBWYXVsdEFkYXB0ZXIgfSBmcm9tIFwiLi92YXVsdC9PYnNpZGlhblZhdWx0QWRhcHRlclwiO1xuaW1wb3J0IHsgTWV0cmljc0NvbGxlY3RvciB9IGZyb20gXCIuL21ldHJpY3MvTWV0cmljc0NvbGxlY3RvclwiO1xuaW1wb3J0IHsgT3BlbkFpTGxtQ2xpZW50IH0gZnJvbSBcIi4vbGxtL0xsbUNsaWVudFwiO1xuaW1wb3J0IHsgY3JlYXRlRW5naW5lIH0gZnJvbSBcIi4vZW5naW5lc1wiO1xuaW1wb3J0IHsgU3R1YkVuZ2luZSB9IGZyb20gXCIuL2VuZ2luZXMvU3R1YkVuZ2luZVwiO1xuaW1wb3J0IHsgU2luZ2xlQWdlbnRFbmdpbmUgfSBmcm9tIFwiLi9lbmdpbmVzL1NpbmdsZUFnZW50RW5naW5lXCI7XG5pbXBvcnQgeyBUcmlhZ2VNb2RhbCB9IGZyb20gXCIuL3VpL1RyaWFnZU1vZGFsXCI7XG5pbXBvcnQgeyBSZXNlYXJjaE1vZGFsIH0gZnJvbSBcIi4vdWkvUmVzZWFyY2hNb2RhbFwiO1xuaW1wb3J0IHsgY3JlYXRlUmVzZWFyY2hFbmdpbmUgfSBmcm9tIFwiLi9yZXNlYXJjaC9lbmdpbmVzXCI7XG5pbXBvcnQgeyBidWlsZFNlYXJjaEluZGV4IH0gZnJvbSBcIi4vcmVzZWFyY2gvdG9vbHMvc2VhcmNoXCI7XG5pbXBvcnQgeyBkZWZhdWx0Q29uZmlnIH0gZnJvbSBcIi4vY29uZmlnL2RlZmF1bHRDb25maWdcIjtcblxuaW50ZXJmYWNlIE1hc1RyaWFnZVNldHRpbmdzIHtcbiAgaW5ib3hQYXRoOiBzdHJpbmc7XG4gIGVuZ2luZTogXCJzdHViXCIgfCBcInNpbmdsZS1hZ2VudFwiIHwgXCJtYXMtcGFyYWxsZWxcIjtcbiAgbW9kZWw6IHN0cmluZztcbiAgb3BlbmFpQXBpS2V5OiBzdHJpbmc7XG4gIGxsbUJhc2VVcmw6IHN0cmluZztcbiAgcmVmbGVjdGlvbkVuYWJsZWQ6Ym9vbGVhbjsgbWF4UmVmbGVjdGlvbkl0ZXJhdGlvbnM6bnVtYmVyOyBhbGxvd0ZvbGxvd1VwU2VhcmNoOmJvb2xlYW47XG59XG5cbmNvbnN0IERFRkFVTFRfU0VUVElOR1M6IE1hc1RyaWFnZVNldHRpbmdzID0ge1xuICBpbmJveFBhdGg6IFwiMDAtSW5ib3hcIixcbiAgZW5naW5lOiBcInN0dWJcIiwgcmVmbGVjdGlvbkVuYWJsZWQ6dHJ1ZSxtYXhSZWZsZWN0aW9uSXRlcmF0aW9uczoyLGFsbG93Rm9sbG93VXBTZWFyY2g6dHJ1ZSxcbiAgbW9kZWw6IGRlZmF1bHRDb25maWcubW9kZWwsXG4gIG9wZW5haUFwaUtleTogXCJcIixcbiAgbGxtQmFzZVVybDogXCJodHRwczovL2FwaS5vcGVuYWkuY29tL3YxL2NoYXQvY29tcGxldGlvbnNcIixcbn07XG5cbmV4cG9ydCBkZWZhdWx0IGNsYXNzIE1hc1RyaWFnZVBsdWdpbiBleHRlbmRzIFBsdWdpbiB7XG4gIHNldHRpbmdzOiBNYXNUcmlhZ2VTZXR0aW5ncyA9IHsgLi4uREVGQVVMVF9TRVRUSU5HUyB9O1xuICBhZGFwdGVyITogVmF1bHRBZGFwdGVyO1xuICBtZXRyaWNzITogTWV0cmljc0NvbGxlY3RvcjtcbiAgbGxtITogT3BlbkFpTGxtQ2xpZW50O1xuICBzdHViRW5naW5lITogU3R1YkVuZ2luZTtcbiAgc2luZ2xlRW5naW5lITogU2luZ2xlQWdlbnRFbmdpbmU7XG5cbiAgYXN5bmMgb25sb2FkKCkge1xuICAgIGF3YWl0IHRoaXMubG9hZFNldHRpbmdzKCk7XG5cbiAgICB0aGlzLmFkYXB0ZXIgPSBuZXcgVmF1bHRBZGFwdGVyKHRoaXMuYXBwLCB0aGlzLnNldHRpbmdzLmluYm94UGF0aCk7XG4gICAgdGhpcy5tZXRyaWNzID0gbmV3IE1ldHJpY3NDb2xsZWN0b3IoKTtcbiAgICB0aGlzLmxsbSA9IG5ldyBPcGVuQWlMbG1DbGllbnQodGhpcy5zZXR0aW5ncy5vcGVuYWlBcGlLZXksIHRoaXMuc2V0dGluZ3MubGxtQmFzZVVybCwgdGhpcy5zZXR0aW5ncy5tb2RlbCk7XG4gICAgdGhpcy5zdHViRW5naW5lID0gbmV3IFN0dWJFbmdpbmUoKTtcbiAgICB0aGlzLnNpbmdsZUVuZ2luZSA9IG5ldyBTaW5nbGVBZ2VudEVuZ2luZSh0aGlzLmxsbSwgdGhpcy5tZXRyaWNzLCB7XG4gICAgICBtb2RlbDogdGhpcy5zZXR0aW5ncy5tb2RlbCxcbiAgICAgIG1heFRva2Vuc1Blck5vdGU6IGRlZmF1bHRDb25maWcubWF4VG9rZW5zUGVyTm90ZSxcbiAgICAgIHRlbXBlcmF0dXJlOiBkZWZhdWx0Q29uZmlnLnRlbXBlcmF0dXJlLFxuICAgIH0pO1xuXG4gICAgdGhpcy5hZGRDb21tYW5kKHtcbiAgICAgIGlkOiBcInRyaWFnZS1pbmJveFwiLFxuICAgICAgbmFtZTogXCJUcmlhZ2UgSW5ib3hcIixcbiAgICAgIGNhbGxiYWNrOiBhc3luYyAoKSA9PiB7XG4gICAgICAgIHRoaXMuYWRhcHRlcj1uZXcgVmF1bHRBZGFwdGVyKHRoaXMuYXBwLHRoaXMuc2V0dGluZ3MuaW5ib3hQYXRoKTtcbiAgICAgICAgdGhpcy5tZXRyaWNzPW5ldyBNZXRyaWNzQ29sbGVjdG9yKCk7IHRoaXMubWV0cmljcy5zZXRSdW5NZXRhKHttb2RlbDp0aGlzLnNldHRpbmdzLm1vZGVsfSk7XG4gICAgICAgIHRoaXMubGxtPW5ldyBPcGVuQWlMbG1DbGllbnQodGhpcy5zZXR0aW5ncy5vcGVuYWlBcGlLZXksdGhpcy5zZXR0aW5ncy5sbG1CYXNlVXJsLHRoaXMuc2V0dGluZ3MubW9kZWwpO1xuICAgICAgICBjb25zdCBmaWxlcyA9IGF3YWl0IHRoaXMuYWRhcHRlci5saXN0SW5ib3hOb3RlcygpO1xuICAgICAgICBjb25zdCBjdHggPSBhd2FpdCB0aGlzLmFkYXB0ZXIuZ2V0VmF1bHRDb250ZXh0KCk7XG4gICAgICAgIGNvbnN0IHJlc3VsdHMgPSBuZXcgTWFwPHN0cmluZywgYW55PigpO1xuXG4gICAgICAgIGNvbnN0IGVuZ2luZSA9IGNyZWF0ZUVuZ2luZSh7ZW5naW5lSWQ6dGhpcy5zZXR0aW5ncy5lbmdpbmUsbW9kZWw6dGhpcy5zZXR0aW5ncy5tb2RlbCxtYXhUb2tlbnNQZXJOb3RlOjEwMjR9LHtsbG06dGhpcy5sbG0sbWV0cmljczp0aGlzLm1ldHJpY3N9KTtcblxuICAgICAgICBmb3IgKGNvbnN0IGZpbGUgb2YgZmlsZXMpIHtcbiAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgY29uc3Qgbm90ZSA9IGF3YWl0IHRoaXMuYWRhcHRlci5yZWFkTm90ZShmaWxlKTtcbiAgICAgICAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGVuZ2luZS50cmlhZ2Uobm90ZSwgY3R4KTtcbiAgICAgICAgICAgIHJlc3VsdHMuc2V0KGZpbGUucGF0aCwgcmVzKTtcbiAgICAgICAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgICAgICBuZXcgTm90aWNlKFwiVHJpYWdlIGVycm9yOiBcIitmaWxlLnBhdGgpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIG5ldyBUcmlhZ2VNb2RhbCh0aGlzLmFwcCwgZmlsZXMgYXMgYW55LCByZXN1bHRzLCB0aGlzLmFkYXB0ZXIsIHRoaXMubWV0cmljcykub3BlbigpO1xuICAgICAgfSxcbiAgICB9KTtcblxuICAgIHRoaXMuYWRkQ29tbWFuZCh7aWQ6XCJhc2stdmF1bHRcIixuYW1lOlwiQXNrIFZhdWx0XCIsY2FsbGJhY2s6KCk9Pm5ldyBSZXNlYXJjaE1vZGFsKHRoaXMuYXBwLGFzeW5jKHF1ZXN0aW9uLGVuZ2luZSk9PntcbiAgICAgIGlmKCF0aGlzLnNldHRpbmdzLm9wZW5haUFwaUtleSkgdGhyb3cgbmV3IEVycm9yKFwiQ29uZmlndXJlIEFQSSBrZXkgaW4gcGx1Z2luIHNldHRpbmdzXCIpO1xuICAgICAgY29uc3QgdmF1bHQ9bmV3IFZhdWx0QWRhcHRlcih0aGlzLmFwcCx0aGlzLnNldHRpbmdzLmluYm94UGF0aCk7XG4gICAgICBjb25zdCBub3Rlcz1hd2FpdCBQcm9taXNlLmFsbCh2YXVsdC5saXN0QWxsTm90ZXMoKS5tYXAocj0+dmF1bHQucmVhZE5vdGUocikpKTtcbiAgICAgIGNvbnN0IG1ldHJpY3M9bmV3IE1ldHJpY3NDb2xsZWN0b3IoKTttZXRyaWNzLnNldFJ1bk1ldGEoe21vZGVsOnRoaXMuc2V0dGluZ3MubW9kZWx9KTtcbiAgICAgIHJldHVybiBjcmVhdGVSZXNlYXJjaEVuZ2luZShlbmdpbmUpLnNvbHZlKHtpZDpcImludGVyYWN0aXZlXCIsdGV4dDpxdWVzdGlvbixnb2xkOntleHBlY3RlZEZhY3RzOltdLGV4cGVjdGVkQ29udHJhZGljdGlvbnM6W10sZXhwZWN0ZWRHYXBzOltdfX0sIHt2YXVsdCxtZXRyaWNzLGxsbTpuZXcgT3BlbkFpTGxtQ2xpZW50KHRoaXMuc2V0dGluZ3Mub3BlbmFpQXBpS2V5LHRoaXMuc2V0dGluZ3MubGxtQmFzZVVybCx0aGlzLnNldHRpbmdzLm1vZGVsKSxzZWFyY2hJbmRleDpidWlsZFNlYXJjaEluZGV4KG5vdGVzKSxidWRnZXQ6e21heFVzZDowLjA1LG1heExsbUNhbGxzOjEyLG1heElucHV0VG9rZW5zOjYwMDAwLG1heE91dHB1dFRva2VuczoxMjAwMCxtYXhXYWxsQ2xvY2tNczoxMjAwMDB9LGNvbmZpZzp7bW9kZWw6dGhpcy5zZXR0aW5ncy5tb2RlbCxtYXhUb2tlbnNQZXJDYWxsOjEyMDAsbWF4U3RlcHM6MTIsZHJhZnRDYWxsczo3LHJlZmxlY3Rpb25FbmFibGVkOnRoaXMuc2V0dGluZ3MucmVmbGVjdGlvbkVuYWJsZWQsbWF4UmVmbGVjdGlvbkl0ZXJhdGlvbnM6dGhpcy5zZXR0aW5ncy5tYXhSZWZsZWN0aW9uSXRlcmF0aW9ucyxhbGxvd0ZvbGxvd1VwU2VhcmNoOnRoaXMuc2V0dGluZ3MuYWxsb3dGb2xsb3dVcFNlYXJjaH19KTtcbiAgICB9KS5vcGVuKCl9KTtcbiAgICB0aGlzLmFkZFNldHRpbmdUYWIobmV3IE1hc1RyaWFnZVNldHRpbmdUYWIodGhpcy5hcHAsIHRoaXMpKTtcbiAgfVxuXG4gIG9udW5sb2FkKCkge1xuICAgIC8vIGJlc3QgZWZmb3J0IHNhdmVcbiAgfVxuXG4gIGFzeW5jIGxvYWRTZXR0aW5ncygpIHtcbiAgICB0aGlzLnNldHRpbmdzID0gT2JqZWN0LmFzc2lnbih7fSwgREVGQVVMVF9TRVRUSU5HUywgYXdhaXQgdGhpcy5sb2FkRGF0YSgpKTtcbiAgfVxuXG4gIGFzeW5jIHNhdmVTZXR0aW5ncygpIHtcbiAgICBhd2FpdCB0aGlzLnNhdmVEYXRhKHRoaXMuc2V0dGluZ3MpO1xuICB9XG59XG5cbmNsYXNzIE1hc1RyaWFnZVNldHRpbmdUYWIgZXh0ZW5kcyBQbHVnaW5TZXR0aW5nVGFiIHtcbiAgcGx1Z2luOiBNYXNUcmlhZ2VQbHVnaW47XG5cbiAgY29uc3RydWN0b3IoYXBwOiBBcHAsIHBsdWdpbjogTWFzVHJpYWdlUGx1Z2luKSB7XG4gICAgc3VwZXIoYXBwLCBwbHVnaW4pO1xuICAgIHRoaXMucGx1Z2luID0gcGx1Z2luO1xuICB9XG5cbiAgZGlzcGxheSgpOiB2b2lkIHtcbiAgICBjb25zdCB7IGNvbnRhaW5lckVsIH0gPSB0aGlzO1xuICAgIGNvbnRhaW5lckVsLmVtcHR5KCk7XG4gICAgY29udGFpbmVyRWwuY3JlYXRlRWwoXCJoMlwiLCB7IHRleHQ6IFwiTUFTIFRyaWFnZSBTZXR0aW5nc1wiIH0pO1xuXG4gICAgbmV3IFNldHRpbmcoY29udGFpbmVyRWwpXG4gICAgICAuc2V0TmFtZShcIkluYm94IHBhdGhcIilcbiAgICAgIC5zZXREZXNjKFwiRm9sZGVyIHdpdGggaW5jb21pbmcgbm90ZXNcIilcbiAgICAgIC5hZGRUZXh0KCh0ZXh0KSA9PlxuICAgICAgICB0ZXh0XG4gICAgICAgICAgLnNldFBsYWNlaG9sZGVyKFwiMDAtSW5ib3hcIilcbiAgICAgICAgICAuc2V0VmFsdWUodGhpcy5wbHVnaW4uc2V0dGluZ3MuaW5ib3hQYXRoKVxuICAgICAgICAgIC5vbkNoYW5nZShhc3luYyAodmFsdWUpID0+IHtcbiAgICAgICAgICAgIHRoaXMucGx1Z2luLnNldHRpbmdzLmluYm94UGF0aCA9IHZhbHVlO1xuICAgICAgICAgICAgYXdhaXQgdGhpcy5wbHVnaW4uc2F2ZVNldHRpbmdzKCk7XG4gICAgICAgICAgfSlcbiAgICAgICk7XG5cbiAgICBuZXcgU2V0dGluZyhjb250YWluZXJFbClcbiAgICAgIC5zZXROYW1lKFwiRW5naW5lXCIpXG4gICAgICAuc2V0RGVzYyhcIlRyaWFnZSBJbmJveFwiKVxuICAgICAgLmFkZERyb3Bkb3duKChkZCkgPT5cbiAgICAgICAgZGRcbiAgICAgICAgICAuYWRkT3B0aW9uKFwic3R1YlwiLCBcInN0dWJcIilcbiAgICAgICAgICAuYWRkT3B0aW9uKFwic2luZ2xlLWFnZW50XCIsIFwic2luZ2xlLWFnZW50XCIpLmFkZE9wdGlvbihcIm1hcy1wYXJhbGxlbFwiLFwiUGFyYWxsZWwgTUFTXCIpXG4gICAgICAgICAgLnNldFZhbHVlKHRoaXMucGx1Z2luLnNldHRpbmdzLmVuZ2luZSlcbiAgICAgICAgICAub25DaGFuZ2UoYXN5bmMgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgICB0aGlzLnBsdWdpbi5zZXR0aW5ncy5lbmdpbmUgPSB2YWx1ZSBhcyBcInN0dWJcIiB8IFwic2luZ2xlLWFnZW50XCIgfCBcIm1hcy1wYXJhbGxlbFwiO1xuICAgICAgICAgICAgYXdhaXQgdGhpcy5wbHVnaW4uc2F2ZVNldHRpbmdzKCk7XG4gICAgICAgICAgfSlcbiAgICAgICk7XG5cbiAgICBuZXcgU2V0dGluZyhjb250YWluZXJFbClcbiAgICAgIC5zZXROYW1lKFwiTW9kZWxcIilcbiAgICAgIC5hZGRUZXh0KCh0ZXh0KSA9PlxuICAgICAgICB0ZXh0XG4gICAgICAgICAgLnNldFBsYWNlaG9sZGVyKFwiZ3B0LTRvLW1pbmlcIilcbiAgICAgICAgICAuc2V0VmFsdWUodGhpcy5wbHVnaW4uc2V0dGluZ3MubW9kZWwpXG4gICAgICAgICAgLm9uQ2hhbmdlKGFzeW5jICh2YWx1ZSkgPT4ge1xuICAgICAgICAgICAgdGhpcy5wbHVnaW4uc2V0dGluZ3MubW9kZWwgPSB2YWx1ZTtcbiAgICAgICAgICAgIGF3YWl0IHRoaXMucGx1Z2luLnNhdmVTZXR0aW5ncygpO1xuICAgICAgICAgIH0pXG4gICAgICApO1xuXG4gICAgbmV3IFNldHRpbmcoY29udGFpbmVyRWwpLnNldE5hbWUoXCJFbmFibGUgcmVmbGVjdGlvblwiKS5hZGRUb2dnbGUodD0+dC5zZXRWYWx1ZSh0aGlzLnBsdWdpbi5zZXR0aW5ncy5yZWZsZWN0aW9uRW5hYmxlZCkub25DaGFuZ2UoYXN5bmMgdj0+e3RoaXMucGx1Z2luLnNldHRpbmdzLnJlZmxlY3Rpb25FbmFibGVkPXY7YXdhaXQgdGhpcy5wbHVnaW4uc2F2ZVNldHRpbmdzKCl9KSk7XG4gICAgbmV3IFNldHRpbmcoY29udGFpbmVyRWwpLnNldE5hbWUoXCJNYXhpbXVtIGNyaXRpYyBjaGVja3NcIikuc2V0RGVzYyhcIkluY2x1ZGVzIHRoZSBmaW5hbCB2ZXJpZmljYXRpb24uIDAgZGlzYWJsZXMgcmVmbGVjdGlvbi5cIikuYWRkU2xpZGVyKHQ9PnQuc2V0TGltaXRzKDAsNiwxKS5zZXREeW5hbWljVG9vbHRpcCgpLnNldFZhbHVlKHRoaXMucGx1Z2luLnNldHRpbmdzLm1heFJlZmxlY3Rpb25JdGVyYXRpb25zKS5vbkNoYW5nZShhc3luYyB2PT57dGhpcy5wbHVnaW4uc2V0dGluZ3MubWF4UmVmbGVjdGlvbkl0ZXJhdGlvbnM9djthd2FpdCB0aGlzLnBsdWdpbi5zYXZlU2V0dGluZ3MoKX0pKTtcbiAgICBuZXcgU2V0dGluZyhjb250YWluZXJFbCkuc2V0TmFtZShcIkFsbG93IGZvbGxvdy11cCBzZWFyY2hcIikuYWRkVG9nZ2xlKHQ9PnQuc2V0VmFsdWUodGhpcy5wbHVnaW4uc2V0dGluZ3MuYWxsb3dGb2xsb3dVcFNlYXJjaCkub25DaGFuZ2UoYXN5bmMgdj0+e3RoaXMucGx1Z2luLnNldHRpbmdzLmFsbG93Rm9sbG93VXBTZWFyY2g9djthd2FpdCB0aGlzLnBsdWdpbi5zYXZlU2V0dGluZ3MoKX0pKTtcbiAgICBuZXcgU2V0dGluZyhjb250YWluZXJFbCkuc2V0TmFtZShcIkxMTSBlbmRwb2ludFwiKS5hZGRUZXh0KHQ9PnQuc2V0VmFsdWUodGhpcy5wbHVnaW4uc2V0dGluZ3MubGxtQmFzZVVybCkub25DaGFuZ2UoYXN5bmMgdj0+e3RoaXMucGx1Z2luLnNldHRpbmdzLmxsbUJhc2VVcmw9djthd2FpdCB0aGlzLnBsdWdpbi5zYXZlU2V0dGluZ3MoKTt9KSk7XG4gICAgbmV3IFNldHRpbmcoY29udGFpbmVyRWwpXG4gICAgICAuc2V0TmFtZShcIlByb3ZpZGVyIEFQSSBLZXlcIikuc2V0RGVzYyhcIlNhdmVkIGxvY2FsbHkgaW4gT2JzaWRpYW4gcGx1Z2luIGRhdGEuIERvIG5vdCBzaGFyZSBkYXRhLmpzb24uXCIpXG4gICAgICAuYWRkVGV4dCgodGV4dCkgPT5cbiAgICAgICAgKHRleHQuaW5wdXRFbC50eXBlPVwicGFzc3dvcmRcIix0ZXh0KVxuICAgICAgICAgIC5zZXRQbGFjZWhvbGRlcihcInNrLS4uLlwiKVxuICAgICAgICAgIC5zZXRWYWx1ZSh0aGlzLnBsdWdpbi5zZXR0aW5ncy5vcGVuYWlBcGlLZXkpXG4gICAgICAgICAgLm9uQ2hhbmdlKGFzeW5jICh2YWx1ZSkgPT4ge1xuICAgICAgICAgICAgdGhpcy5wbHVnaW4uc2V0dGluZ3Mub3BlbmFpQXBpS2V5ID0gdmFsdWU7XG4gICAgICAgICAgICBhd2FpdCB0aGlzLnBsdWdpbi5zYXZlU2V0dGluZ3MoKTtcbiAgICAgICAgICB9KVxuICAgICAgKTtcbiAgfVxufVxuIiwgIiIsICJpbXBvcnQgeyBBcHAsIFRGaWxlLCBURm9sZGVyIH0gZnJvbSBcIm9ic2lkaWFuXCI7XG5pbXBvcnQgeyBOb3RlIH0gZnJvbSBcIi4uL3R5cGVzL25vdGVcIjtcbmltcG9ydCB7IE5vdGVSZWYgfSBmcm9tIFwiLi4vdHlwZXMvbm90ZVwiO1xuaW1wb3J0IHsgVmF1bHRDb250ZXh0IH0gZnJvbSBcIi4uL3R5cGVzL3ZhdWx0LWNvbnRleHRcIjtcbmltcG9ydCB7IFRyaWFnZVJlc3VsdCB9IGZyb20gXCIuLi90eXBlcy90cmlhZ2UtcmVzdWx0XCI7XG5pbXBvcnQgeyBWYXVsdCB9IGZyb20gXCIuLi90eXBlcy92YXVsdFwiO1xuXG5leHBvcnQgY2xhc3MgT2JzaWRpYW5WYXVsdEFkYXB0ZXIgaW1wbGVtZW50cyBWYXVsdCB7XG4gIGNvbnN0cnVjdG9yKHByaXZhdGUgYXBwOiBBcHAsIHByaXZhdGUgaW5ib3hQYXRoOiBzdHJpbmcgPSBcIjAwLUluYm94XCIpIHt9XG5cbiAgYXN5bmMgbGlzdEluYm94Tm90ZXMoKTogUHJvbWlzZTxOb3RlUmVmW10+IHtcbiAgICBjb25zdCBmb2xkZXIgPSB0aGlzLmFwcC52YXVsdC5nZXRBYnN0cmFjdEZpbGVCeVBhdGgodGhpcy5pbmJveFBhdGgpO1xuICAgIGlmICghZm9sZGVyIHx8ICEoZm9sZGVyIGluc3RhbmNlb2YgVEZvbGRlcikpIHtcbiAgICAgIHJldHVybiBbXTtcbiAgICB9XG4gICAgY29uc3QgZmlsZXM6IE5vdGVSZWZbXSA9IFtdO1xuICAgIGZvciAoY29uc3QgY2hpbGQgb2YgZm9sZGVyLmNoaWxkcmVuKSB7XG4gICAgICBpZiAoY2hpbGQgaW5zdGFuY2VvZiBURmlsZSAmJiBjaGlsZC5leHRlbnNpb24gPT09IFwibWRcIikge1xuICAgICAgICBmaWxlcy5wdXNoKHsgcGF0aDogY2hpbGQucGF0aCB9KTtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIGZpbGVzO1xuICB9XG5cbiAgYXN5bmMgcmVhZE5vdGUocmVmOiBOb3RlUmVmKTogUHJvbWlzZTxOb3RlPiB7XG4gICAgY29uc3QgZmlsZSA9IHRoaXMuYXBwLnZhdWx0LmdldEFic3RyYWN0RmlsZUJ5UGF0aChyZWYucGF0aCk7XG4gICAgaWYgKCEoZmlsZSBpbnN0YW5jZW9mIFRGaWxlKSkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKFwiTm90ZSBub3QgZm91bmRcIik7XG4gICAgfVxuICAgIGNvbnN0IGNvbnRlbnQgPSBhd2FpdCB0aGlzLmFwcC52YXVsdC5yZWFkKGZpbGUpO1xuICAgIGNvbnN0IGZyb250bWF0dGVyID0gdGhpcy5hcHAubWV0YWRhdGFDYWNoZS5nZXRGaWxlQ2FjaGUoZmlsZSk/LmZyb250bWF0dGVyIHx8IHt9O1xuICAgIHJldHVybiB7XG4gICAgICBwYXRoOiBmaWxlLnBhdGgsXG4gICAgICBjb250ZW50LFxuICAgICAgZnJvbnRtYXR0ZXI6IHsgLi4uZnJvbnRtYXR0ZXIgfSxcbiAgICB9O1xuICB9XG5cbiAgLyoqXG4gICAqIEFsbCBub3RlcyBpbiB0aGUgdmF1bHQgKGV4Y2x1ZGluZyB0aGUgaW5ib3gpLCB3aXRoIHZhdWx0LXJlbGF0aXZlIHBhdGhzLlxuICAgKiBVc2VkIGJ5IHRoZSByZXNlYXJjaCB0YXNrIHRvIGJ1aWxkIGEgc2VhcmNoIGluZGV4LlxuICAgKi9cbiAgbGlzdEFsbE5vdGVzKCk6IE5vdGVSZWZbXSB7XG4gICAgY29uc3QgcmVmczogTm90ZVJlZltdID0gW107XG4gICAgdGhpcy5hcHAudmF1bHQuZ2V0QWxsTG9hZGVkRmlsZXMoKS5mb3JFYWNoKChmKSA9PiB7XG4gICAgICBpZiAoIShmIGluc3RhbmNlb2YgVEZpbGUpIHx8IGYuZXh0ZW5zaW9uICE9PSBcIm1kXCIgfHwgZi5uYW1lID09PSBcIl9odWIubWRcIiB8fCBmLnBhdGguc3BsaXQoXCIvXCIpLnNvbWUocD0+cC5zdGFydHNXaXRoKFwiLlwiKSkpIHJldHVybjtcbiAgICAgIGlmIChmLnBhdGggPT09IHRoaXMuaW5ib3hQYXRoIHx8IGYucGF0aC5zdGFydHNXaXRoKHRoaXMuaW5ib3hQYXRoICsgXCIvXCIpKSByZXR1cm47XG4gICAgICByZWZzLnB1c2goeyBwYXRoOiBmLnBhdGggfSk7XG4gICAgfSk7XG4gICAgcmV0dXJuIHJlZnM7XG4gIH1cblxuICBhc3luYyBnZXRWYXVsdENvbnRleHQoKTogUHJvbWlzZTxWYXVsdENvbnRleHQ+IHtcbiAgICBjb25zdCBmb2xkZXJzOiBzdHJpbmdbXSA9IFtdO1xuICAgIHRoaXMuYXBwLnZhdWx0LmdldEFsbExvYWRlZEZpbGVzKCkuZm9yRWFjaCgoZikgPT4ge1xuICAgICAgaWYgKGYgaW5zdGFuY2VvZiBURm9sZGVyKSB7XG4gICAgICAgIGNvbnN0IHBhdGggPSBmLnBhdGg7XG4gICAgICAgIGlmICghcGF0aCkgcmV0dXJuO1xuICAgICAgICBpZiAocGF0aC5zdGFydHNXaXRoKFwiLm9ic2lkaWFuXCIpKSByZXR1cm47XG4gICAgICAgIGlmIChwYXRoLnNwbGl0KFwiL1wiKS5zb21lKChwKSA9PiBwLnN0YXJ0c1dpdGgoXCIuXCIpKSkgcmV0dXJuO1xuICAgICAgICAvLyBJbmJveCBpcyB0aGUgc291cmNlIGZvbGRlciwgbm90IGEgdmFsaWQgdHJpYWdlIHRhcmdldFxuICAgICAgICBpZiAocGF0aCA9PT0gdGhpcy5pbmJveFBhdGggfHwgcGF0aC5zdGFydHNXaXRoKHRoaXMuaW5ib3hQYXRoICsgXCIvXCIpKSByZXR1cm47XG4gICAgICAgIGZvbGRlcnMucHVzaChwYXRoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGNvbnN0IHRhZ01hcDogYW55ID0gKHRoaXMuYXBwLm1ldGFkYXRhQ2FjaGUgYXMgYW55KS5nZXRUYWdzID8gKHRoaXMuYXBwLm1ldGFkYXRhQ2FjaGUgYXMgYW55KS5nZXRUYWdzKCkgOiB7fTtcbiAgICBjb25zdCB0YWdzID0gT2JqZWN0LmtleXModGFnTWFwIHx8IHt9KVxuICAgICAgLm1hcCgodCkgPT4gU3RyaW5nKHQpLnJlcGxhY2UoL14jLywgXCJcIikpXG4gICAgICAuc2xpY2UoMCwgNTApO1xuXG4gICAgY29uc3Qgbm90ZVRpdGxlczogc3RyaW5nW10gPSBbXTtcbiAgICB0aGlzLmFwcC52YXVsdC5nZXRNYXJrZG93bkZpbGVzKCkuZm9yRWFjaCgoZikgPT4ge1xuICAgICAgaWYgKChmLnBhcmVudD8ucGF0aCA9PT0gdGhpcy5pbmJveFBhdGgpIHx8IGYucGF0aC5zdGFydHNXaXRoKHRoaXMuaW5ib3hQYXRoICsgXCIvXCIpKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIG5vdGVUaXRsZXMucHVzaChmLmJhc2VuYW1lKTtcbiAgICB9KTtcblxuICAgIHJldHVybiB7XG4gICAgICBmb2xkZXJzOiBBcnJheS5mcm9tKG5ldyBTZXQoZm9sZGVycykpLFxuICAgICAgdGFnczogQXJyYXkuZnJvbShuZXcgU2V0KHRhZ3MpKSxcbiAgICAgIG5vdGVUaXRsZXM6IEFycmF5LmZyb20obmV3IFNldChub3RlVGl0bGVzKSksXG4gICAgfTtcbiAgfVxuXG4gIGFzeW5jIGFwcGx5VHJpYWdlKHJlZjogTm90ZVJlZiwgcmVzdWx0OiBUcmlhZ2VSZXN1bHQpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBjb25zdCBmaWxlID0gdGhpcy5hcHAudmF1bHQuZ2V0QWJzdHJhY3RGaWxlQnlQYXRoKHJlZi5wYXRoKTtcbiAgICBpZiAoIShmaWxlIGluc3RhbmNlb2YgVEZpbGUpKSByZXR1cm47XG4gICAgaWYoIUFycmF5LmlzQXJyYXkocmVzdWx0LnRhZ3MpfHwhQXJyYXkuaXNBcnJheShyZXN1bHQubGlua3MpfHx0eXBlb2YgcmVzdWx0LmZvbGRlciE9PVwic3RyaW5nXCIpdGhyb3cgbmV3IEVycm9yKFwiQmFkIHByb3Bvc2FsXCIpO1xuICAgIGlmKHJlc3VsdC5mb2xkZXImJighKHRoaXMuYXBwLnZhdWx0LmdldEFic3RyYWN0RmlsZUJ5UGF0aChyZXN1bHQuZm9sZGVyKSBpbnN0YW5jZW9mIFRGb2xkZXIpfHxyZXN1bHQuZm9sZGVyLnNwbGl0KFwiL1wiKS5zb21lKHBhcnQ9PnBhcnQuc3RhcnRzV2l0aChcIi5cIikpKSl0aHJvdyBFcnJvcihcIkludmFsaWQgZm9sZGVyXCIpO1xuICAgIGlmKHJlc3VsdC5mb2xkZXImJnJlc3VsdC5mb2xkZXIhPT1maWxlLnBhcmVudD8ucGF0aCYmdGhpcy5hcHAudmF1bHQuZ2V0QWJzdHJhY3RGaWxlQnlQYXRoKHJlc3VsdC5mb2xkZXIrXCIvXCIrZmlsZS5uYW1lKSl0aHJvdyBFcnJvcihcIkRlc3RpbmF0aW9uIGV4aXN0c1wiKTtcbiAgICBhd2FpdCB0aGlzLmFwcC5maWxlTWFuYWdlci5wcm9jZXNzRnJvbnRNYXR0ZXIoZmlsZSwgKGZtKSA9PiB7XG4gICAgICBmbVtcInRyaWFnZV9mb2xkZXJcIl0gPSByZXN1bHQuZm9sZGVyO1xuICAgICAgZm1bXCJ0cmlhZ2VfdGFnc1wiXSA9IHJlc3VsdC50YWdzO1xuICAgICAgZm1bXCJ0cmlhZ2VfbGlua3NcIl0gPSByZXN1bHQubGlua3M7XG4gICAgICBmbVtcInRyaWFnZV9jb25maWRlbmNlXCJdID0gcmVzdWx0LmNvbmZpZGVuY2U7XG4gICAgfSk7XG5cbiAgICBpZiAocmVzdWx0LmZvbGRlciAmJiBmaWxlLnBhcmVudD8ucGF0aCAmJiByZXN1bHQuZm9sZGVyICE9PSBmaWxlLnBhcmVudC5wYXRoKSB7XG4gICAgICBjb25zdCB0YXJnZXRQYXRoID0gYCR7cmVzdWx0LmZvbGRlcn0vJHtmaWxlLm5hbWV9YDtcbiAgICAgIGF3YWl0IHRoaXMuYXBwLmZpbGVNYW5hZ2VyLnJlbmFtZUZpbGUoZmlsZSwgdGFyZ2V0UGF0aCk7XG4gICAgfVxuICB9XG59XG4iLCAiZXhwb3J0IGNvbnN0IGRlZmF1bHRDb25maWcgPSB7XG4gIHBhdGhzOiB7XG4gICAgaW5ib3g6IFwiMDAtSW5ib3gvXCIsXG4gICAgcmVzdWx0c0RpcjogXCJleHBlcmltZW50cy9yZXN1bHRzL1wiLFxuICB9LFxuICBtb2RlbDogXCJncHQtNG8tbWluaVwiLFxuICBtYXhUb2tlbnNQZXJOb3RlOiAxMDI0LFxuICB0b3RhbEJ1ZGdldFVzZDogNS4wLFxuICB0ZW1wZXJhdHVyZTogMCxcbiAgc2VlZDogMTIzNDUsXG4gIHByaWNlczoge1xuICAgIC8vIFByaWNlcyBwZXIgMU0gdG9rZW5zOyB1cGRhdGUgaWYgbW9kZWwgY2hhbmdlc1xuICAgIGlucHV0UGVyMU06IDAuMTUsXG4gICAgb3V0cHV0UGVyMU06IDAuNixcbiAgfSxcbn07XG4iLCAiZXhwb3J0IGludGVyZmFjZSBQcmljaW5nIHtcbiAgaW5wdXRQZXIxTTogbnVtYmVyO1xuICBvdXRwdXRQZXIxTTogbnVtYmVyO1xufVxuXG4vLyBQcmljaW5nIHRhYmxlIC0gdXBkYXRlIGlmIG1vZGVsIGNoYW5nZXMgKGxhc3QgdXBkYXRlZDogMjAyNi0xMClcbmNvbnN0IFBSSUNJTkdfVEFCTEU6IFJlY29yZDxzdHJpbmcsIFByaWNpbmc+ID0ge1xuICBcImdwdC00by1taW5pXCI6IHsgaW5wdXRQZXIxTTogMC4xNSwgb3V0cHV0UGVyMU06IDAuNiB9LFxuICBcImdwdC00b1wiOiB7IGlucHV0UGVyMU06IDIuNSwgb3V0cHV0UGVyMU06IDEwLjAgfSxcbiAgXCJncHQtNC4xLW1pbmlcIjogeyBpbnB1dFBlcjFNOiAwLjQsIG91dHB1dFBlcjFNOiAxLjYgfSxcbiAgXCJsb2NhbC1xd2VuXCI6IHtpbnB1dFBlcjFNOjAsb3V0cHV0UGVyMU06MH0sXG4gIFwiZGVlcHNlZWstZmxhc2hcIjoge2lucHV0UGVyMU06MC4zMCxvdXRwdXRQZXIxTToxLjIwfSxcbiAgXCJkZWVwc2Vlay1jaGF0XCI6IHsgaW5wdXRQZXIxTTogMC4yNywgb3V0cHV0UGVyMU06IDEuMSB9LFxufTtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldFByaWNpbmdGb3IobW9kZWw6IHN0cmluZyk6IFByaWNpbmcge1xuICBpZiAoUFJJQ0lOR19UQUJMRVttb2RlbF0pIHtcbiAgICByZXR1cm4gUFJJQ0lOR19UQUJMRVttb2RlbF07XG4gIH1cbiAgdGhyb3cgbmV3IEVycm9yKGBVbmtub3duIG1vZGVsIHByaWNpbmc6ICR7bW9kZWx9YCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb21wdXRlQ29zdCh1c2FnZTogeyBpbnB1dFRva2VuczogbnVtYmVyOyBvdXRwdXRUb2tlbnM6IG51bWJlciB9LCBwcmljaW5nOiBQcmljaW5nKTogbnVtYmVyIHtcbiAgY29uc3QgY29zdCA9ICh1c2FnZS5pbnB1dFRva2VucyAqIHByaWNpbmcuaW5wdXRQZXIxTSArIHVzYWdlLm91dHB1dFRva2VucyAqIHByaWNpbmcub3V0cHV0UGVyMU0pIC8gMV8wMDBfMDAwO1xuICAvLyBSb3VuZCB0byA2IGRlY2ltYWwgcGxhY2VzXG4gIHJldHVybiBNYXRoLnJvdW5kKGNvc3QgKiAxMDAwMDAwKSAvIDEwMDAwMDA7XG59XG5cbi8qKiBQdWJsaXNoZWQgdGFyaWZmIGNoZWNrZWQgMjAyNi0xMi0xMy4gUGVhayBpcyBhbiB1cHBlciBlc3RpbWF0ZSBvbiBDaGluZXNlIGhvbGlkYXlzLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGJpbGxlZChtb2RlbDpzdHJpbmcsdTppbXBvcnQoJy4uL2xsbS9MbG1DbGllbnQnKS5MbG1Vc2FnZSkge1xuIGNvbnN0IHA9Z2V0UHJpY2luZ0Zvcihtb2RlbCk7XG4gaWYobW9kZWwhPT0nZGVlcHNlZWstZmxhc2gnKSByZXR1cm4gKHUuaW5wdXRUb2tlbnMqcC5pbnB1dFBlcjFNK3Uub3V0cHV0VG9rZW5zKnAub3V0cHV0UGVyMU0pLzFlNjtcbiBjb25zdCBkYXRlPW5ldyBEYXRlKHUucmVxdWVzdGVkQXQ/P0RhdGUubm93KCkpLGg9ZGF0ZS5nZXRVVENIb3VycygpO1xuIGNvbnN0IHBlYWs9ZGF0ZS5nZXRVVENEYXkoKT4wJiZkYXRlLmdldFVUQ0RheSgpPDYmJigoaD49MSYmaDw0KXx8KGg+PTYmJmg8MTApKTtcbiBjb25zdCBoaXQ9TWF0aC5taW4odS5pbnB1dFRva2VucyxNYXRoLm1heCgwLHUuY2FjaGVkVG9rZW5zPz8wKSk7XG4gcmV0dXJuICgodS5pbnB1dFRva2Vucy1oaXQpKi4zMCtoaXQqLjAwNit1Lm91dHB1dFRva2VucyoxLjIwKSoocGVhaz8xOi41KS8xZTY7XG59XG4iLCAiaW1wb3J0IHsgUnVuTWV0cmljcyB9IGZyb20gXCIuLi90eXBlcy9tZXRyaWNzXCI7XG5pbXBvcnQgeyBkZWZhdWx0Q29uZmlnIH0gZnJvbSBcIi4uL2NvbmZpZy9kZWZhdWx0Q29uZmlnXCI7XG5pbXBvcnQgeyBjb21wdXRlQ29zdCwgZ2V0UHJpY2luZ0ZvciB9IGZyb20gXCIuL2Nvc3RcIjtcblxuZXhwb3J0IGNsYXNzIE1ldHJpY3NDb2xsZWN0b3Ige1xuICBwcml2YXRlIHN0YXJ0VGltZT86IG51bWJlcjtcbiAgcHJpdmF0ZSBub3RlUGF0aD86IHN0cmluZztcbiAgcHJpdmF0ZSBlbmdpbmVJZD86IHN0cmluZztcbiAgcHJpdmF0ZSBtZXRyaWNzOiBSdW5NZXRyaWNzW10gPSBbXTtcbiAgcHJpdmF0ZSBydW5NZXRhOiBhbnkgPSB7fTtcblxuICBzZXRSdW5NZXRhKG1ldGE6IGFueSkge1xuICAgIHRoaXMucnVuTWV0YSA9IG1ldGE7XG4gIH1cblxuICBzdGFydChub3RlUGF0aDogc3RyaW5nLCBlbmdpbmVJZDogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5ub3RlUGF0aCA9IG5vdGVQYXRoO1xuICAgIHRoaXMuZW5naW5lSWQgPSBlbmdpbmVJZDtcbiAgICB0aGlzLnN0YXJ0VGltZSA9IHBlcmZvcm1hbmNlLm5vdygpO1xuICB9XG5cbiAgZW5kKHVzYWdlOiB7IGlucHV0VG9rZW5zOiBudW1iZXI7IG91dHB1dFRva2VuczogbnVtYmVyIH0sIGV4dHJhPzogYW55KTogUnVuTWV0cmljcyB7XG4gICAgaWYgKHRoaXMuc3RhcnRUaW1lID09PSB1bmRlZmluZWQpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcihcIk1ldHJpY3NDb2xsZWN0b3IuZW5kIGNhbGxlZCB3aXRob3V0IHN0YXJ0XCIpO1xuICAgIH1cbiAgICByZXR1cm4gdGhpcy5yZWNvcmQodGhpcy5ub3RlUGF0aCB8fCBcIlwiLCB0aGlzLmVuZ2luZUlkIHx8IFwiXCIsIHRoaXMuc3RhcnRUaW1lLCB1c2FnZSwgZXh0cmEpO1xuICB9XG5cbiAgcmVjb3JkKG5vdGVQYXRoOiBzdHJpbmcsIGVuZ2luZUlkOiBzdHJpbmcsIHN0YXJ0ZWQ6IG51bWJlciwgdXNhZ2U6IHtpbnB1dFRva2VuczpudW1iZXI7b3V0cHV0VG9rZW5zOm51bWJlcn0sIGV4dHJhPzogYW55KTogUnVuTWV0cmljcyB7XG4gICAgY29uc3Qgd2FsbENsb2NrTXMgPSBwZXJmb3JtYW5jZS5ub3coKSAtIHN0YXJ0ZWQ7XG4gICAgbGV0IGNvc3RVc2QgPSAwO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBwcmljaW5nID0gZ2V0UHJpY2luZ0Zvcih0aGlzLnJ1bk1ldGEubW9kZWwgfHwgZGVmYXVsdENvbmZpZy5tb2RlbCk7XG4gICAgICBjb3N0VXNkID0gY29tcHV0ZUNvc3QodXNhZ2UsIHByaWNpbmcpO1xuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgIGNvbnN0IHByaWNlSW4gPSBkZWZhdWx0Q29uZmlnLnByaWNlcz8uaW5wdXRQZXIxTSA/PyAwLjE1O1xuICAgICAgY29uc3QgcHJpY2VPdXQgPSBkZWZhdWx0Q29uZmlnLnByaWNlcz8ub3V0cHV0UGVyMU0gPz8gMC42O1xuICAgICAgY29zdFVzZCA9IE1hdGgucm91bmQoKCh1c2FnZS5pbnB1dFRva2VucyAqIHByaWNlSW4gKyB1c2FnZS5vdXRwdXRUb2tlbnMgKiBwcmljZU91dCkgLyAxXzAwMF8wMDApICogMTAwMDAwMCkgLyAxMDAwMDAwO1xuICAgIH1cblxuICAgIGNvbnN0IG1ldHJpYzogUnVuTWV0cmljcyA9IHtcbiAgICAgIG5vdGVQYXRoLFxuICAgICAgZW5naW5lSWQsXG4gICAgICBpbnB1dFRva2VuczogdXNhZ2UuaW5wdXRUb2tlbnMsXG4gICAgICBvdXRwdXRUb2tlbnM6IHVzYWdlLm91dHB1dFRva2VucyxcbiAgICAgIGNvc3RVc2QsXG4gICAgICB3YWxsQ2xvY2tNcyxcbiAgICAgIHF1YWxpdHk6IGV4dHJhPy5xdWFsaXR5ID09PSB1bmRlZmluZWQgPyBcInVua25vd25cIiA6IChleHRyYS5xdWFsaXR5IGFzIGFueSksXG4gICAgICB0aW1lc3RhbXA6IG5ldyBEYXRlKCkudG9JU09TdHJpbmcoKSxcbiAgICAgIHJ1bklkOiB0aGlzLnJ1bk1ldGEucnVuSWQsXG4gICAgICBjb25maWdIYXNoOiB0aGlzLnJ1bk1ldGEuY29uZmlnSGFzaCxcbiAgICAgIG1vZGVsOiB0aGlzLnJ1bk1ldGEubW9kZWwsXG4gICAgICBzZWVkOiB0aGlzLnJ1bk1ldGEuc2VlZCxcbiAgICAgIGFnZW50QnJlYWtkb3duOiBleHRyYT8uYWdlbnRCcmVha2Rvd24sXG4gICAgICB1c2VNZXNzYWdpbmc6IGV4dHJhPy51c2VNZXNzYWdpbmcsXG4gICAgICB1c2VTaGFyZWRNZW1vcnk6IGV4dHJhPy51c2VTaGFyZWRNZW1vcnksXG4gICAgfSBhcyBhbnk7XG4gICAgdGhpcy5tZXRyaWNzLnB1c2gobWV0cmljKTtcbiAgICByZXR1cm4gbWV0cmljO1xuICB9XG5cbiAgZ2V0QWxsKCk6IFJ1bk1ldHJpY3NbXSB7XG4gICAgcmV0dXJuIFsuLi50aGlzLm1ldHJpY3NdO1xuICB9XG5cbiAgYXN5bmMgZXhwb3J0VG9Kc29uKHBhdGg6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICAgIGNvbnN0IGZzID0gYXdhaXQgaW1wb3J0KFwiZnMvcHJvbWlzZXNcIik7XG4gICAgYXdhaXQgZnMud3JpdGVGaWxlKHBhdGgsIEpTT04uc3RyaW5naWZ5KHRoaXMubWV0cmljcywgbnVsbCwgMiksIFwidXRmLThcIik7XG4gIH1cbn1cbiIsICJleHBvcnQgaW50ZXJmYWNlIExsbVVzYWdlIHtcbiAgaW5wdXRUb2tlbnM6IG51bWJlcjtcbiAgb3V0cHV0VG9rZW5zOiBudW1iZXI7IGFjdHVhbE1vZGVsPzogc3RyaW5nOyBjYWNoZWRUb2tlbnM/OiBudW1iZXI7IHJlcXVlc3RlZEF0Pzogc3RyaW5nO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIExsbUNvbXBsZXRlUmVzdWx0IHtcbiAgdGV4dDogc3RyaW5nO1xuICB1c2FnZTogTGxtVXNhZ2U7IGRlY2lzaW9uPzogdW5rbm93bjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBMbG1DbGllbnQge1xuICBjb21wbGV0ZShzeXN0ZW1Qcm9tcHQ6IHN0cmluZywgdXNlclByb21wdDogc3RyaW5nLCBvcHRzPzogeyBhZ2VudD86c3RyaW5nOyBwcm9tcHQ/OnN0cmluZzsgbW9kZWw/OiBzdHJpbmc7IG1heFRva2Vucz86IG51bWJlcjsgdGVtcGVyYXR1cmU/OiBudW1iZXIgfSk6IFByb21pc2U8TGxtQ29tcGxldGVSZXN1bHQ+O1xufVxuXG5leHBvcnQgY2xhc3MgT3BlbkFpTGxtQ2xpZW50IGltcGxlbWVudHMgTGxtQ2xpZW50IHtcbiAgY29uc3RydWN0b3IocHJpdmF0ZSBhcGlLZXk/OiBzdHJpbmcsIHByaXZhdGUgYmFzZVVybDogc3RyaW5nID0gXCJodHRwczovL2FwaS5vcGVuYWkuY29tL3YxL2NoYXQvY29tcGxldGlvbnNcIiwgcHJpdmF0ZSBkZWZhdWx0TW9kZWw6IHN0cmluZyA9IFwiZ3B0LTRvLW1pbmlcIikge31cblxuICBhc3luYyBjb21wbGV0ZShzeXN0ZW1Qcm9tcHQ6IHN0cmluZywgdXNlclByb21wdDogc3RyaW5nLCBvcHRzOiB7IG1vZGVsPzogc3RyaW5nOyBtYXhUb2tlbnM/OiBudW1iZXI7IHRlbXBlcmF0dXJlPzogbnVtYmVyIH0gPSB7fSk6IFByb21pc2U8TGxtQ29tcGxldGVSZXN1bHQ+IHtcbiAgICBjb25zdCBtb2RlbCA9IG9wdHMubW9kZWwgfHwgdGhpcy5kZWZhdWx0TW9kZWw7XG4gICAgY29uc3QgbWF4VG9rZW5zID0gb3B0cy5tYXhUb2tlbnMgPz8gMTAyNDtcbiAgICBjb25zdCB0ZW1wZXJhdHVyZSA9IG9wdHMudGVtcGVyYXR1cmUgPz8gMDtcblxuICAgIGNvbnN0IHJlcXVlc3RlZEF0ID0gbmV3IERhdGUoKS50b0lTT1N0cmluZygpO1xuICAgIGNvbnN0IGJvZHkgPSB7XG4gICAgICAuLi4obW9kZWw9PT1cImRlZXBzZWVrLWZsYXNoXCIgPyB7dGhpbmtpbmc6e3R5cGU6XCJkaXNhYmxlZFwifSxyZXNwb25zZV9mb3JtYXQ6e3R5cGU6XCJqc29uX29iamVjdFwifX0gOiB7fSksXG4gICAgICBtb2RlbCxcbiAgICAgIG1lc3NhZ2VzOiBbXG4gICAgICAgIHsgcm9sZTogXCJzeXN0ZW1cIiwgY29udGVudDogc3lzdGVtUHJvbXB0IH0sXG4gICAgICAgIHsgcm9sZTogXCJ1c2VyXCIsIGNvbnRlbnQ6IHVzZXJQcm9tcHQgfSxcbiAgICAgIF0sXG4gICAgICBtYXhfdG9rZW5zOiBtYXhUb2tlbnMsXG4gICAgICB0ZW1wZXJhdHVyZSxcbiAgICB9O1xuXG4gICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2godGhpcy5iYXNlVXJsLCB7XG4gICAgICBtZXRob2Q6IFwiUE9TVFwiLCByZWRpcmVjdDogXCJlcnJvclwiLFxuICAgICAgc2lnbmFsOiBBYm9ydFNpZ25hbC50aW1lb3V0KDYwMDAwKSxcbiAgICAgIGhlYWRlcnM6IHtcbiAgICAgICAgXCJDb250ZW50LVR5cGVcIjogXCJhcHBsaWNhdGlvbi9qc29uXCIsXG4gICAgICAgIC4uLih0aGlzLmFwaUtleSA/IHsgQXV0aG9yaXphdGlvbjogYEJlYXJlciAke3RoaXMuYXBpS2V5fWAgfSA6IHt9KSxcbiAgICAgIH0sXG4gICAgICBib2R5OiBKU09OLnN0cmluZ2lmeShib2R5KSxcbiAgICB9KTtcblxuICAgIGlmICghcmVzLm9rKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoYExMTSByZXF1ZXN0IGZhaWxlZDogJHtyZXMuc3RhdHVzfWApO1xuICAgIH1cblxuICAgIGNvbnN0IGRhdGEgPSBhd2FpdCByZXMuanNvbigpO1xuICAgIGNvbnN0IG1lc3NhZ2UgPSBkYXRhLmNob2ljZXM/LlswXT8ubWVzc2FnZT8uY29udGVudCB8fCBcIlwiO1xuICAgIGNvbnN0IHVzYWdlID0gZGF0YS51c2FnZSB8fCB7fTtcbiAgICBpZiAoIU51bWJlci5pc0Zpbml0ZSh1c2FnZS5wcm9tcHRfdG9rZW5zKSB8fCAhTnVtYmVyLmlzRmluaXRlKHVzYWdlLmNvbXBsZXRpb25fdG9rZW5zKSkgdGhyb3cgbmV3IEVycm9yKFwiUHJvdmlkZXIgb21pdHRlZCB0b2tlbiB1c2FnZTsgY29zdCB1bmtub3duXCIpO1xuICAgIHJldHVybiB7XG4gICAgICB0ZXh0OiB0eXBlb2YgbWVzc2FnZSA9PT0gXCJzdHJpbmdcIiA/IG1lc3NhZ2UgOiBKU09OLnN0cmluZ2lmeShtZXNzYWdlKSxcbiAgICAgIHVzYWdlOiB7XG4gICAgICAgIGFjdHVhbE1vZGVsOiBkYXRhLm1vZGVsLCByZXF1ZXN0ZWRBdCwgY2FjaGVkVG9rZW5zOnVzYWdlLnByb21wdF9jYWNoZV9oaXRfdG9rZW5zID8/IHVzYWdlLnByb21wdF90b2tlbnNfZGV0YWlscz8uY2FjaGVkX3Rva2VucyA/PyAwLFxuICAgICAgICBpbnB1dFRva2VuczogdXNhZ2UucHJvbXB0X3Rva2VucyB8fCAwLFxuICAgICAgICBvdXRwdXRUb2tlbnM6IHVzYWdlLmNvbXBsZXRpb25fdG9rZW5zIHx8IDAsXG4gICAgICB9LFxuICAgIH07XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBUcmlhZ2VFbmdpbmUgfSBmcm9tIFwiLi4vdHlwZXMvZW5naW5lXCI7XG5pbXBvcnQgeyBOb3RlIH0gZnJvbSBcIi4uL3R5cGVzL25vdGVcIjtcbmltcG9ydCB7IFZhdWx0Q29udGV4dCB9IGZyb20gXCIuLi90eXBlcy92YXVsdC1jb250ZXh0XCI7XG5pbXBvcnQgeyBUcmlhZ2VSZXN1bHQgfSBmcm9tIFwiLi4vdHlwZXMvdHJpYWdlLXJlc3VsdFwiO1xuXG4vLyBERUJVRyBPTkxZOiBydWxlLWJhc2VkIGhldXJpc3RpYyBzdHViXG5leHBvcnQgY2xhc3MgU3R1YkVuZ2luZSBpbXBsZW1lbnRzIFRyaWFnZUVuZ2luZSB7XG4gIGFzeW5jIHRyaWFnZShub3RlOiBOb3RlLCBjdHg6IFZhdWx0Q29udGV4dCk6IFByb21pc2U8VHJpYWdlUmVzdWx0PiB7XG4gICAgY29uc3QgY29udGVudCA9IG5vdGUuY29udGVudC50b0xvd2VyQ2FzZSgpO1xuICAgIGlmIChjb250ZW50LmluY2x1ZGVzKFwiI1x1MDQzRlx1MDQ0MFx1MDQzRVx1MDQzNVx1MDQzQVx1MDQ0MlwiKSB8fCBjb250ZW50LmluY2x1ZGVzKFwiXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDM1XHUwNDNBXHUwNDQyXCIpIHx8IGNvbnRlbnQuaW5jbHVkZXMoXCJwcm9qZWN0XCIpKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBmb2xkZXI6IFwiUHJvamVjdHNcIixcbiAgICAgICAgdGFnczogW1wicHJvamVjdFwiXSxcbiAgICAgICAgbGlua3M6IFtdLFxuICAgICAgICBlbnRpdGllczogeyBwZW9wbGU6IFtdLCBwcm9qZWN0czogW10sIGRhdGVzOiBbXSwgY29uY2VwdHM6IFtdIH0sXG4gICAgICAgIGNvbmZpZGVuY2U6IDAuMyxcbiAgICAgICAgcmVhc29uaW5nOiBcInJ1bGUtYmFzZWQgc3R1YlwiLFxuICAgICAgfTtcbiAgICB9XG4gICAgaWYgKC9cXGR7NH0tXFxkezJ9LVxcZHsyfS8udGVzdChub3RlLmNvbnRlbnQpKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBmb2xkZXI6IFwiTm90ZXNcIixcbiAgICAgICAgdGFnczogW1wiZGFpbHlcIl0sXG4gICAgICAgIGxpbmtzOiBbXSxcbiAgICAgICAgZW50aXRpZXM6IHsgcGVvcGxlOiBbXSwgcHJvamVjdHM6IFtdLCBkYXRlczogW10sIGNvbmNlcHRzOiBbXSB9LFxuICAgICAgICBjb25maWRlbmNlOiAwLjMsXG4gICAgICAgIHJlYXNvbmluZzogXCJydWxlLWJhc2VkIHN0dWJcIixcbiAgICAgIH07XG4gICAgfVxuICAgIHJldHVybiB7XG4gICAgICBmb2xkZXI6IFwiTm90ZXNcIixcbiAgICAgIHRhZ3M6IFtdLFxuICAgICAgbGlua3M6IFtdLFxuICAgICAgZW50aXRpZXM6IHsgcGVvcGxlOiBbXSwgcHJvamVjdHM6IFtdLCBkYXRlczogW10sIGNvbmNlcHRzOiBbXSB9LFxuICAgICAgY29uZmlkZW5jZTogMC4zLFxuICAgICAgcmVhc29uaW5nOiBcInJ1bGUtYmFzZWQgc3R1YlwiLFxuICAgIH07XG4gIH1cbn1cbiIsICJpbXBvcnQgKiBhcyBmcyBmcm9tIFwiZnNcIjtcbmltcG9ydCAqIGFzIHBhdGggZnJvbSBcInBhdGhcIjtcblxuZXhwb3J0IGZ1bmN0aW9uIHBhcnNlQWdlbnRKc29uKHJhdzogc3RyaW5nKTogeyBvazogYm9vbGVhbjsgZGF0YT86IGFueTsgZXJyb3I/OiBzdHJpbmcgfSB7XG4gIGxldCB0ZXh0ID0gcmF3LnRyaW0oKTtcbiAgLy8gcmVtb3ZlIG1hcmtkb3duIGNvZGUgYmxvY2tzXG4gIGNvbnN0IG0gPSB0ZXh0Lm1hdGNoKC9gYGBqc29uXFxzKihbXFxzXFxTXSo/KVxccypgYGAvaSkgfHwgdGV4dC5tYXRjaCgvYGBgXFxzKihbXFxzXFxTXSo/KVxccypgYGAvKTtcbiAgaWYgKG0pIHtcbiAgICB0ZXh0ID0gbVsxXS50cmltKCk7XG4gIH1cbiAgdHJ5IHtcbiAgICBjb25zdCBkYXRhID0gSlNPTi5wYXJzZSh0ZXh0KTtcbiAgICByZXR1cm4geyBvazogdHJ1ZSwgZGF0YSB9O1xuICB9IGNhdGNoIChlOiBhbnkpIHtcbiAgICByZXR1cm4geyBvazogZmFsc2UsIGVycm9yOiBlLm1lc3NhZ2UgfTtcbiAgfVxufVxuXG5kZWNsYXJlIGNvbnN0IF9fQlVORExFRF9QUk9NUFRTX186IFJlY29yZDxzdHJpbmcsc3RyaW5nPiB8IHVuZGVmaW5lZDtcblxuZXhwb3J0IGZ1bmN0aW9uIGxvYWRQcm9tcHQobmFtZTogc3RyaW5nKTogc3RyaW5nIHtcbiAgaWYgKHR5cGVvZiBfX0JVTkRMRURfUFJPTVBUU19fICE9PSBcInVuZGVmaW5lZFwiKSByZXR1cm4gX19CVU5ETEVEX1BST01QVFNfX1tuYW1lXSB8fCBcIlwiO1xuICB0cnkge1xuICAgIGNvbnN0IHAgPSBwYXRoLnJlc29sdmUocHJvY2Vzcy5jd2QoKSwgXCJwcm9tcHRzXCIsIG5hbWUpO1xuICAgIGlmIChmcy5leGlzdHNTeW5jKHApKSByZXR1cm4gZnMucmVhZEZpbGVTeW5jKHAsIFwidXRmLThcIik7XG4gIH0gY2F0Y2ggKGUpIHt9XG4gIHJldHVybiBcIlwiO1xufVxuIiwgImltcG9ydCB7IFRyaWFnZUVuZ2luZSB9IGZyb20gXCIuLi90eXBlcy9lbmdpbmVcIjtcbmltcG9ydCB7IE5vdGUgfSBmcm9tIFwiLi4vdHlwZXMvbm90ZVwiO1xuaW1wb3J0IHsgVmF1bHRDb250ZXh0IH0gZnJvbSBcIi4uL3R5cGVzL3ZhdWx0LWNvbnRleHRcIjtcbmltcG9ydCB7IFRyaWFnZVJlc3VsdCB9IGZyb20gXCIuLi90eXBlcy90cmlhZ2UtcmVzdWx0XCI7XG5pbXBvcnQgeyBMbG1DbGllbnQgfSBmcm9tIFwiLi4vbGxtL0xsbUNsaWVudFwiO1xuaW1wb3J0IHsgTWV0cmljc0NvbGxlY3RvciB9IGZyb20gXCIuLi9tZXRyaWNzL01ldHJpY3NDb2xsZWN0b3JcIjtcbmltcG9ydCB7IGxvYWRQcm9tcHQgfSBmcm9tIFwiLi4vYWdlbnRzL3BhcnNlSnNvblwiO1xuXG5leHBvcnQgaW50ZXJmYWNlIFNpbmdsZUFnZW50Q29uZmlnIHtcbiAgbW9kZWw6IHN0cmluZztcbiAgbWF4VG9rZW5zUGVyTm90ZTogbnVtYmVyO1xuICB0ZW1wZXJhdHVyZT86IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIFNpbmdsZUFnZW50RW5naW5lIGltcGxlbWVudHMgVHJpYWdlRW5naW5lIHtcbiAgY29uc3RydWN0b3IocHJpdmF0ZSBsbG06IExsbUNsaWVudCwgcHJpdmF0ZSBtZXRyaWNzOiBNZXRyaWNzQ29sbGVjdG9yLCBwcml2YXRlIGNvbmZpZzogU2luZ2xlQWdlbnRDb25maWcpIHt9XG5cbiAgcHJpdmF0ZSBsb2FkU3lzdGVtUHJvbXB0KCk6IHN0cmluZyB7XG4gICAgcmV0dXJuIGxvYWRQcm9tcHQoXCJzaW5nbGVfYWdlbnQuc3lzdGVtLm1kXCIpIHx8IFwiWW91IGFyZSBhbiBhc3Npc3RhbnQgZm9yIGluYm94IHRyaWFnZS4gUmV0dXJuIHN0cmljdGx5IHZhbGlkIEpTT04gb25seS5cIjtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRVc2VyUHJvbXB0KG5vdGU6IE5vdGUsIGN0eDogVmF1bHRDb250ZXh0KTogc3RyaW5nIHtcbiAgICBjb25zdCBwYXJ0cyA9IFtcIk5vdGU6XCIsIG5vdGUuY29udGVudCwgXCJcIiwgXCJFeGlzdGluZyBmb2xkZXJzOlwiLCBKU09OLnN0cmluZ2lmeShjdHguZm9sZGVycyldO1xuICAgIGlmIChjdHguZm9sZGVyRGVzY3JpcHRpb25zICYmIE9iamVjdC5rZXlzKGN0eC5mb2xkZXJEZXNjcmlwdGlvbnMpLmxlbmd0aCA+IDApIHtcbiAgICAgIHBhcnRzLnB1c2goXCJcIiwgXCJGb2xkZXIgZGVzY3JpcHRpb25zICh1c2UgdG8gcGljayB0aGUgYmVzdC1tYXRjaGluZyBmb2xkZXIpOlwiLCBKU09OLnN0cmluZ2lmeShjdHguZm9sZGVyRGVzY3JpcHRpb25zKSk7XG4gICAgfVxuICAgIHBhcnRzLnB1c2goXCJcIiwgXCJUb3AgdGFnczpcIiwgSlNPTi5zdHJpbmdpZnkoY3R4LnRhZ3MpLCBcIlwiLCBcIkV4aXN0aW5nIG5vdGUgdGl0bGVzOlwiLCBKU09OLnN0cmluZ2lmeShjdHgubm90ZVRpdGxlcykpO1xuICAgIHJldHVybiBwYXJ0cy5qb2luKFwiXFxuXCIpO1xuICB9XG5cbiAgcHJpdmF0ZSB2YWxpZGF0ZUFuZEZpbHRlcihyZXN1bHQ6IGFueSwgY3R4OiBWYXVsdENvbnRleHQpOiBUcmlhZ2VSZXN1bHQge1xuICAgIGxldCBmb2xkZXIgPSB0eXBlb2YgcmVzdWx0LmZvbGRlciA9PT0gXCJzdHJpbmdcIiA/IHJlc3VsdC5mb2xkZXIgOiBcIlwiO1xuICAgIGlmICghY3R4LmZvbGRlcnMuaW5jbHVkZXMoZm9sZGVyKSkge1xuICAgICAgZm9sZGVyID0gY3R4LmZvbGRlcnNbMF0gfHwgXCJcIjtcbiAgICB9XG5cbiAgICBsZXQgdGFncyA9IEFycmF5LmlzQXJyYXkocmVzdWx0LnRhZ3MpID8gcmVzdWx0LnRhZ3MuZmlsdGVyKCh0OiBhbnkpID0+IHR5cGVvZiB0ID09PSBcInN0cmluZ1wiICYmIGN0eC50YWdzLmluY2x1ZGVzKHQpKSA6IFtdO1xuICAgIGlmICh0YWdzLmxlbmd0aCA+IDQpIHRhZ3MgPSB0YWdzLnNsaWNlKDAsIDQpO1xuXG4gICAgbGV0IGxpbmtzID0gQXJyYXkuaXNBcnJheShyZXN1bHQubGlua3MpID8gcmVzdWx0LmxpbmtzLmZpbHRlcigobDogYW55KSA9PiB0eXBlb2YgbCA9PT0gXCJzdHJpbmdcIiAmJiBjdHgubm90ZVRpdGxlcy5pbmNsdWRlcyhsKSkgOiBbXTtcblxuICAgIGNvbnN0IGVudGl0aWVzID0gcmVzdWx0LmVudGl0aWVzICYmIHR5cGVvZiByZXN1bHQuZW50aXRpZXMgPT09IFwib2JqZWN0XCIgPyByZXN1bHQuZW50aXRpZXMgOiB7IHBlb3BsZTogW10sIHByb2plY3RzOiBbXSwgZGF0ZXM6IFtdLCBjb25jZXB0czogW10gfTtcblxuICAgIGxldCBjb25maWRlbmNlID0gdHlwZW9mIHJlc3VsdC5jb25maWRlbmNlID09PSBcIm51bWJlclwiID8gcmVzdWx0LmNvbmZpZGVuY2UgOiAwO1xuICAgIGlmICghY3R4LmZvbGRlcnMuaW5jbHVkZXMocmVzdWx0LmZvbGRlcikpIGNvbmZpZGVuY2UgPSBNYXRoLm1pbihjb25maWRlbmNlLCAwLjQpO1xuICAgIGlmICh0YWdzLmxlbmd0aCA9PT0gMCAmJiBBcnJheS5pc0FycmF5KHJlc3VsdC50YWdzKSAmJiByZXN1bHQudGFncy5sZW5ndGggPiAwKSBjb25maWRlbmNlID0gTWF0aC5taW4oY29uZmlkZW5jZSwgMC40KTtcblxuICAgIHJldHVybiB7XG4gICAgICBmb2xkZXIsXG4gICAgICB0YWdzLFxuICAgICAgbGlua3MsXG4gICAgICBlbnRpdGllczoge1xuICAgICAgICBwZW9wbGU6IEFycmF5LmlzQXJyYXkoZW50aXRpZXMucGVvcGxlKSA/IGVudGl0aWVzLnBlb3BsZSA6IFtdLFxuICAgICAgICBwcm9qZWN0czogQXJyYXkuaXNBcnJheShlbnRpdGllcy5wcm9qZWN0cykgPyBlbnRpdGllcy5wcm9qZWN0cyA6IFtdLFxuICAgICAgICBkYXRlczogQXJyYXkuaXNBcnJheShlbnRpdGllcy5kYXRlcykgPyBlbnRpdGllcy5kYXRlcyA6IFtdLFxuICAgICAgICBjb25jZXB0czogQXJyYXkuaXNBcnJheShlbnRpdGllcy5jb25jZXB0cykgPyBlbnRpdGllcy5jb25jZXB0cyA6IFtdLFxuICAgICAgfSxcbiAgICAgIGNvbmZpZGVuY2UsXG4gICAgICByZWFzb25pbmc6IHJlc3VsdC5yZWFzb25pbmcsXG4gICAgfTtcbiAgfVxuXG4gIGFzeW5jIHRyaWFnZShub3RlOiBOb3RlLCBjdHg6IFZhdWx0Q29udGV4dCk6IFByb21pc2U8VHJpYWdlUmVzdWx0PiB7XG4gICAgdGhpcy5tZXRyaWNzLnN0YXJ0KG5vdGUucGF0aCwgXCJzaW5nbGUtYWdlbnRcIik7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHN5c3RlbVByb21wdCA9IHRoaXMubG9hZFN5c3RlbVByb21wdCgpO1xuICAgICAgY29uc3QgdXNlclByb21wdCA9IHRoaXMuYnVpbGRVc2VyUHJvbXB0KG5vdGUsIGN0eCk7XG4gICAgICBjb25zdCByZXMgPSBhd2FpdCB0aGlzLmxsbS5jb21wbGV0ZShzeXN0ZW1Qcm9tcHQsIHVzZXJQcm9tcHQsIHtcbiAgICAgICAgbW9kZWw6IHRoaXMuY29uZmlnLm1vZGVsLFxuICAgICAgICBtYXhUb2tlbnM6IHRoaXMuY29uZmlnLm1heFRva2Vuc1Blck5vdGUsXG4gICAgICAgIHRlbXBlcmF0dXJlOiB0aGlzLmNvbmZpZy50ZW1wZXJhdHVyZSA/PyAwLFxuICAgICAgfSk7XG4gICAgICB0aGlzLm1ldHJpY3MuZW5kKHsgaW5wdXRUb2tlbnM6IHJlcy51c2FnZS5pbnB1dFRva2Vucywgb3V0cHV0VG9rZW5zOiByZXMudXNhZ2Uub3V0cHV0VG9rZW5zIH0pO1xuXG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwYXJzZWQgPSBKU09OLnBhcnNlKHJlcy50ZXh0KTtcbiAgICAgICAgcmV0dXJuIHRoaXMudmFsaWRhdGVBbmRGaWx0ZXIocGFyc2VkLCBjdHgpO1xuICAgICAgfSBjYXRjaCAoZTogYW55KSB7XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgZm9sZGVyOiBjdHguZm9sZGVyc1swXSB8fCBcIlwiLFxuICAgICAgICAgIHRhZ3M6IFtdLFxuICAgICAgICAgIGxpbmtzOiBbXSxcbiAgICAgICAgICBlbnRpdGllczogeyBwZW9wbGU6IFtdLCBwcm9qZWN0czogW10sIGRhdGVzOiBbXSwgY29uY2VwdHM6IFtdIH0sXG4gICAgICAgICAgY29uZmlkZW5jZTogMCxcbiAgICAgICAgICByZWFzb25pbmc6IGBwYXJzZSBlcnJvcjogJHtTdHJpbmcoZS5tZXNzYWdlKS5zbGljZSgwLCAxMDApfWAsXG4gICAgICAgIH07XG4gICAgICB9XG4gICAgfSBjYXRjaCAoZTogYW55KSB7XG4gICAgICB0aGlzLm1ldHJpY3MuZW5kKHsgaW5wdXRUb2tlbnM6IDAsIG91dHB1dFRva2VuczogMCB9KTtcbiAgICAgIHRocm93IGU7XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IHsgTm90ZSB9IGZyb20gXCIuLi90eXBlcy9ub3RlXCI7XG5pbXBvcnQgeyBWYXVsdENvbnRleHQgfSBmcm9tIFwiLi4vdHlwZXMvdmF1bHQtY29udGV4dFwiO1xuaW1wb3J0IHsgTGxtQ2xpZW50IH0gZnJvbSBcIi4uL2xsbS9MbG1DbGllbnRcIjtcbmltcG9ydCB7IEFnZW50LCBBZ2VudENvbmZpZywgQWdlbnRPdXRwdXQgfSBmcm9tIFwiLi4vdHlwZXMvYWdlbnRcIjtcbmltcG9ydCB7IGxvYWRQcm9tcHQsIHBhcnNlQWdlbnRKc29uIH0gZnJvbSBcIi4vcGFyc2VKc29uXCI7XG5cbmV4cG9ydCBjbGFzcyBDbGFzc2lmaWVyQWdlbnQgaW1wbGVtZW50cyBBZ2VudCB7XG4gIHJlYWRvbmx5IG5hbWUgPSBcImNsYXNzaWZpZXJcIjtcblxuICBhc3luYyBydW4obm90ZTogTm90ZSwgY3R4OiBWYXVsdENvbnRleHQsIGxsbTogTGxtQ2xpZW50LCBjb25maWc6IEFnZW50Q29uZmlnKTogUHJvbWlzZTxBZ2VudE91dHB1dD4ge1xuICAgIGNvbnN0IHN0YXJ0ID0gcGVyZm9ybWFuY2Uubm93KCk7XG4gICAgY29uc3Qgc3lzdGVtUHJvbXB0ID0gbG9hZFByb21wdChcImNsYXNzaWZpZXIuc3lzdGVtLm1kXCIpO1xuICAgIGNvbnN0IHBhcnRzID0gW1xuICAgICAgXCJOb3RlOlwiLFxuICAgICAgbm90ZS5jb250ZW50LFxuICAgICAgXCJcIixcbiAgICAgIFwiRm9sZGVyczpcIixcbiAgICAgIEpTT04uc3RyaW5naWZ5KGN0eC5mb2xkZXJzKSxcbiAgICBdO1xuICAgIGlmIChjdHguZm9sZGVyRGVzY3JpcHRpb25zICYmIE9iamVjdC5rZXlzKGN0eC5mb2xkZXJEZXNjcmlwdGlvbnMpLmxlbmd0aCA+IDApIHtcbiAgICAgIHBhcnRzLnB1c2goXCJcIiwgXCJGb2xkZXIgZGVzY3JpcHRpb25zICh1c2UgdG8gcGljayB0aGUgYmVzdC1tYXRjaGluZyBmb2xkZXIpOlwiLCBKU09OLnN0cmluZ2lmeShjdHguZm9sZGVyRGVzY3JpcHRpb25zKSk7XG4gICAgfVxuICAgIHBhcnRzLnB1c2goXCJcIiwgXCJUYWdzOlwiLCBKU09OLnN0cmluZ2lmeShjdHgudGFncykpO1xuICAgIGNvbnN0IHVzZXJQcm9tcHQgPSBwYXJ0cy5qb2luKFwiXFxuXCIpO1xuICAgIGNvbnN0IHJlcyA9IGF3YWl0IGxsbS5jb21wbGV0ZShzeXN0ZW1Qcm9tcHQsIHVzZXJQcm9tcHQsIHsgbW9kZWw6IGNvbmZpZy5tb2RlbCwgbWF4VG9rZW5zOiBjb25maWcubWF4VG9rZW5zUGVyTm90ZSwgdGVtcGVyYXR1cmU6IGNvbmZpZy50ZW1wZXJhdHVyZSB9KTtcbiAgICBjb25zdCBwYXJzZWQgPSBwYXJzZUFnZW50SnNvbihyZXMudGV4dCk7XG4gICAgbGV0IGZvbGRlciA9IFwiXCI7XG4gICAgbGV0IHRhZ3M6IHN0cmluZ1tdID0gW107XG4gICAgbGV0IGNvbmZpZGVuY2UgPSAwO1xuICAgIGxldCByZWFzb25pbmdTdGVwczogc3RyaW5nW10gPSBbXTtcbiAgICBpZiAocGFyc2VkLm9rICYmIHBhcnNlZC5kYXRhKSB7XG4gICAgICBjb25zdCBkID0gcGFyc2VkLmRhdGE7XG4gICAgICByZWFzb25pbmdTdGVwcyA9IEFycmF5LmlzQXJyYXkoZC5yZWFzb25pbmdfc3RlcHMpID8gZC5yZWFzb25pbmdfc3RlcHMgOiBbXTtcbiAgICAgIGlmICh0eXBlb2YgZC5mb2xkZXIgPT09IFwic3RyaW5nXCIgJiYgY3R4LmZvbGRlcnMuaW5jbHVkZXMoZC5mb2xkZXIpKSB7XG4gICAgICAgIGZvbGRlciA9IGQuZm9sZGVyO1xuICAgICAgfSBlbHNlIGlmICh0eXBlb2YgZC5mb2xkZXIgPT09IFwic3RyaW5nXCIpIHtcbiAgICAgICAgY29uZmlkZW5jZSAtPSAwLjI7XG4gICAgICB9XG4gICAgICBpZiAoQXJyYXkuaXNBcnJheShkLnRhZ3MpKSB7XG4gICAgICAgIGZvciAoY29uc3QgdCBvZiBkLnRhZ3MpIHtcbiAgICAgICAgICBpZiAodHlwZW9mIHQgPT09IFwic3RyaW5nXCIgJiYgY3R4LnRhZ3MuaW5jbHVkZXModCkpIHtcbiAgICAgICAgICAgIHRhZ3MucHVzaCh0KTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgY29uZmlkZW5jZSAtPSAwLjE7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHRhZ3MgPSBBcnJheS5mcm9tKG5ldyBTZXQodGFncykpLnNsaWNlKDAsIDQpO1xuICAgICAgfVxuICAgICAgaWYgKHR5cGVvZiBkLmNvbmZpZGVuY2UgPT09IFwibnVtYmVyXCIpIGNvbmZpZGVuY2UgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCBkLmNvbmZpZGVuY2UgKyBjb25maWRlbmNlKSk7XG4gICAgICBlbHNlIGNvbmZpZGVuY2UgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCAwLjUgKyBjb25maWRlbmNlKSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbmZpZGVuY2UgPSAwO1xuICAgIH1cbiAgICByZXR1cm4ge1xuICAgICAgZmllbGQ6IFwiY2xhc3NpZmljYXRpb25cIixcbiAgICAgIHZhbHVlOiB7IGZvbGRlciwgdGFncyB9LFxuICAgICAgY29uZmlkZW5jZSxcbiAgICAgIHJlYXNvbmluZ1N0ZXBzLFxuICAgICAgdXNhZ2U6IHJlcy51c2FnZSxcbiAgICAgIHdhbGxDbG9ja01zOiBwZXJmb3JtYW5jZS5ub3coKSAtIHN0YXJ0LFxuICAgICAgcmF3VGV4dDogcmVzLnRleHQsXG4gICAgfTtcbiAgfVxufVxuIiwgImltcG9ydCB7IE5vdGUgfSBmcm9tIFwiLi4vdHlwZXMvbm90ZVwiO1xuaW1wb3J0IHsgVmF1bHRDb250ZXh0IH0gZnJvbSBcIi4uL3R5cGVzL3ZhdWx0LWNvbnRleHRcIjtcbmltcG9ydCB7IExsbUNsaWVudCB9IGZyb20gXCIuLi9sbG0vTGxtQ2xpZW50XCI7XG5pbXBvcnQgeyBBZ2VudCwgQWdlbnRDb25maWcsIEFnZW50T3V0cHV0IH0gZnJvbSBcIi4uL3R5cGVzL2FnZW50XCI7XG5pbXBvcnQgeyBsb2FkUHJvbXB0LCBwYXJzZUFnZW50SnNvbiB9IGZyb20gXCIuL3BhcnNlSnNvblwiO1xuXG5leHBvcnQgY2xhc3MgTGlua2VyQWdlbnQgaW1wbGVtZW50cyBBZ2VudCB7XG4gIHJlYWRvbmx5IG5hbWUgPSBcImxpbmtlclwiO1xuXG4gIGFzeW5jIHJ1bihub3RlOiBOb3RlLCBjdHg6IFZhdWx0Q29udGV4dCwgbGxtOiBMbG1DbGllbnQsIGNvbmZpZzogQWdlbnRDb25maWcpOiBQcm9taXNlPEFnZW50T3V0cHV0PiB7XG4gICAgY29uc3Qgc3RhcnQgPSBwZXJmb3JtYW5jZS5ub3coKTtcbiAgICBjb25zdCBzeXN0ZW1Qcm9tcHQgPSBsb2FkUHJvbXB0KFwibGlua2VyLnN5c3RlbS5tZFwiKTtcbiAgICBjb25zdCB1c2VyUHJvbXB0ID0gW1xuICAgICAgXCJOb3RlOlwiLFxuICAgICAgbm90ZS5jb250ZW50LFxuICAgICAgXCJcIixcbiAgICAgIFwiRXhpc3Rpbmcgbm90ZSB0aXRsZXM6XCIsXG4gICAgICBKU09OLnN0cmluZ2lmeShjdHgubm90ZVRpdGxlcyksXG4gICAgXS5qb2luKFwiXFxuXCIpO1xuICAgIGNvbnN0IHJlcyA9IGF3YWl0IGxsbS5jb21wbGV0ZShzeXN0ZW1Qcm9tcHQsIHVzZXJQcm9tcHQsIHsgbW9kZWw6IGNvbmZpZy5tb2RlbCwgbWF4VG9rZW5zOiBjb25maWcubWF4VG9rZW5zUGVyTm90ZSwgdGVtcGVyYXR1cmU6IGNvbmZpZy50ZW1wZXJhdHVyZSB9KTtcbiAgICBjb25zdCBwYXJzZWQgPSBwYXJzZUFnZW50SnNvbihyZXMudGV4dCk7XG4gICAgbGV0IGxpbmtzOiBzdHJpbmdbXSA9IFtdO1xuICAgIGxldCBjb25maWRlbmNlID0gMDtcbiAgICBsZXQgcmVhc29uaW5nU3RlcHM6IHN0cmluZ1tdID0gW107XG4gICAgaWYgKHBhcnNlZC5vayAmJiBwYXJzZWQuZGF0YSkge1xuICAgICAgY29uc3QgZCA9IHBhcnNlZC5kYXRhO1xuICAgICAgcmVhc29uaW5nU3RlcHMgPSBBcnJheS5pc0FycmF5KGQucmVhc29uaW5nX3N0ZXBzKSA/IGQucmVhc29uaW5nX3N0ZXBzIDogW107XG4gICAgICBpZiAoQXJyYXkuaXNBcnJheShkLmxpbmtzKSkge1xuICAgICAgICBmb3IgKGNvbnN0IGwgb2YgZC5saW5rcykge1xuICAgICAgICAgIGlmICh0eXBlb2YgbCA9PT0gXCJzdHJpbmdcIiAmJiBjdHgubm90ZVRpdGxlcy5pbmNsdWRlcyhsKSkge1xuICAgICAgICAgICAgbGlua3MucHVzaChsKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgY29uZmlkZW5jZSAtPSAwLjE7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGxpbmtzID0gQXJyYXkuZnJvbShuZXcgU2V0KGxpbmtzKSkuc2xpY2UoMCwgMyk7XG4gICAgICB9XG4gICAgICBpZiAodHlwZW9mIGQuY29uZmlkZW5jZSA9PT0gXCJudW1iZXJcIikgY29uZmlkZW5jZSA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIGQuY29uZmlkZW5jZSArIGNvbmZpZGVuY2UpKTtcbiAgICAgIGVsc2UgY29uZmlkZW5jZSA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIDAuNSArIGNvbmZpZGVuY2UpKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uZmlkZW5jZSA9IDA7XG4gICAgfVxuICAgIHJldHVybiB7XG4gICAgICBmaWVsZDogXCJsaW5rc1wiLFxuICAgICAgdmFsdWU6IGxpbmtzLFxuICAgICAgY29uZmlkZW5jZSxcbiAgICAgIHJlYXNvbmluZ1N0ZXBzLFxuICAgICAgdXNhZ2U6IHJlcy51c2FnZSxcbiAgICAgIHdhbGxDbG9ja01zOiBwZXJmb3JtYW5jZS5ub3coKSAtIHN0YXJ0LFxuICAgICAgcmF3VGV4dDogcmVzLnRleHQsXG4gICAgfTtcbiAgfVxufVxuIiwgImltcG9ydCB7IE5vdGUgfSBmcm9tIFwiLi4vdHlwZXMvbm90ZVwiO1xuaW1wb3J0IHsgVmF1bHRDb250ZXh0IH0gZnJvbSBcIi4uL3R5cGVzL3ZhdWx0LWNvbnRleHRcIjtcbmltcG9ydCB7IExsbUNsaWVudCB9IGZyb20gXCIuLi9sbG0vTGxtQ2xpZW50XCI7XG5pbXBvcnQgeyBBZ2VudCwgQWdlbnRDb25maWcsIEFnZW50T3V0cHV0IH0gZnJvbSBcIi4uL3R5cGVzL2FnZW50XCI7XG5pbXBvcnQgeyBsb2FkUHJvbXB0LCBwYXJzZUFnZW50SnNvbiB9IGZyb20gXCIuL3BhcnNlSnNvblwiO1xuXG5leHBvcnQgY2xhc3MgRXh0cmFjdG9yQWdlbnQgaW1wbGVtZW50cyBBZ2VudCB7XG4gIHJlYWRvbmx5IG5hbWUgPSBcImV4dHJhY3RvclwiO1xuXG4gIGFzeW5jIHJ1bihub3RlOiBOb3RlLCBjdHg6IFZhdWx0Q29udGV4dCwgbGxtOiBMbG1DbGllbnQsIGNvbmZpZzogQWdlbnRDb25maWcpOiBQcm9taXNlPEFnZW50T3V0cHV0PiB7XG4gICAgY29uc3Qgc3RhcnQgPSBwZXJmb3JtYW5jZS5ub3coKTtcbiAgICBjb25zdCBzeXN0ZW1Qcm9tcHQgPSBsb2FkUHJvbXB0KFwiZXh0cmFjdG9yLnN5c3RlbS5tZFwiKTtcbiAgICBjb25zdCB1c2VyUHJvbXB0ID0gW1wiTm90ZTpcIiwgbm90ZS5jb250ZW50XS5qb2luKFwiXFxuXCIpO1xuICAgIGNvbnN0IHJlcyA9IGF3YWl0IGxsbS5jb21wbGV0ZShzeXN0ZW1Qcm9tcHQsIHVzZXJQcm9tcHQsIHsgbW9kZWw6IGNvbmZpZy5tb2RlbCwgbWF4VG9rZW5zOiBjb25maWcubWF4VG9rZW5zUGVyTm90ZSwgdGVtcGVyYXR1cmU6IGNvbmZpZy50ZW1wZXJhdHVyZSB9KTtcbiAgICBjb25zdCBwYXJzZWQgPSBwYXJzZUFnZW50SnNvbihyZXMudGV4dCk7XG4gICAgbGV0IGVudGl0aWVzOiBhbnlbXSA9IFtdO1xuICAgIGxldCBjb25maWRlbmNlID0gMDtcbiAgICBsZXQgcmVhc29uaW5nU3RlcHM6IHN0cmluZ1tdID0gW107XG4gICAgaWYgKHBhcnNlZC5vayAmJiBwYXJzZWQuZGF0YSkge1xuICAgICAgY29uc3QgZCA9IHBhcnNlZC5kYXRhO1xuICAgICAgcmVhc29uaW5nU3RlcHMgPSBBcnJheS5pc0FycmF5KGQucmVhc29uaW5nX3N0ZXBzKSA/IGQucmVhc29uaW5nX3N0ZXBzIDogW107XG4gICAgICBpZiAoQXJyYXkuaXNBcnJheShkLmVudGl0aWVzKSkge1xuICAgICAgICBmb3IgKGNvbnN0IGUgb2YgZC5lbnRpdGllcykge1xuICAgICAgICAgIGlmIChlICYmIHR5cGVvZiBlID09PSBcIm9iamVjdFwiICYmIFtcInBlcnNvblwiLCBcInByb2plY3RcIiwgXCJkYXRlXCIsIFwiY29uY2VwdFwiXS5pbmNsdWRlcyhlLnR5cGUpICYmIHR5cGVvZiBlLnZhbHVlID09PSBcInN0cmluZ1wiKSB7XG4gICAgICAgICAgICBlbnRpdGllcy5wdXNoKHsgdHlwZTogZS50eXBlLCB2YWx1ZTogZS52YWx1ZSB9KTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgY29uZmlkZW5jZSAtPSAwLjE7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAodHlwZW9mIGQuY29uZmlkZW5jZSA9PT0gXCJudW1iZXJcIikgY29uZmlkZW5jZSA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIGQuY29uZmlkZW5jZSArIGNvbmZpZGVuY2UpKTtcbiAgICAgIGVsc2UgY29uZmlkZW5jZSA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIDAuNSArIGNvbmZpZGVuY2UpKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uZmlkZW5jZSA9IDA7XG4gICAgfVxuICAgIGVudGl0aWVzID0gQXJyYXkuZnJvbShuZXcgTWFwKGVudGl0aWVzLm1hcCgoZSkgPT4gW2Ake2UudHlwZX06JHtlLnZhbHVlfWAsIGVdKSkudmFsdWVzKCkpO1xuICAgIHJldHVybiB7XG4gICAgICBmaWVsZDogXCJlbnRpdGllc1wiLFxuICAgICAgdmFsdWU6IGVudGl0aWVzLFxuICAgICAgY29uZmlkZW5jZSxcbiAgICAgIHJlYXNvbmluZ1N0ZXBzLFxuICAgICAgdXNhZ2U6IHJlcy51c2FnZSxcbiAgICAgIHdhbGxDbG9ja01zOiBwZXJmb3JtYW5jZS5ub3coKSAtIHN0YXJ0LFxuICAgICAgcmF3VGV4dDogcmVzLnRleHQsXG4gICAgfTtcbiAgfVxufVxuIiwgImltcG9ydCB7IFRyaWFnZVJlc3VsdCB9IGZyb20gXCIuLi90eXBlcy90cmlhZ2UtcmVzdWx0XCI7XG5pbXBvcnQgeyBBZ2VudE91dHB1dCB9IGZyb20gXCIuLi90eXBlcy9hZ2VudFwiO1xuXG5leHBvcnQgY2xhc3MgQWdncmVnYXRvckFnZW50IHtcbiAgcnVuKG91dHB1dHM6IEFnZW50T3V0cHV0W10pOiBUcmlhZ2VSZXN1bHQge1xuICAgIGNvbnN0IGNsYXNzaWZpY2F0aW9uID0gb3V0cHV0cy5maW5kKChvKSA9PiBvLmZpZWxkID09PSBcImNsYXNzaWZpY2F0aW9uXCIpO1xuICAgIGNvbnN0IGxpbmtzT3V0ID0gb3V0cHV0cy5maW5kKChvKSA9PiBvLmZpZWxkID09PSBcImxpbmtzXCIpO1xuICAgIGNvbnN0IGVudGl0aWVzT3V0ID0gb3V0cHV0cy5maW5kKChvKSA9PiBvLmZpZWxkID09PSBcImVudGl0aWVzXCIpO1xuXG4gICAgY29uc3QgZm9sZGVyID0gY2xhc3NpZmljYXRpb24gJiYgKGNsYXNzaWZpY2F0aW9uLnZhbHVlIGFzIGFueSk/LmZvbGRlciA/IChjbGFzc2lmaWNhdGlvbi52YWx1ZSBhcyBhbnkpLmZvbGRlciA6IFwiXCI7XG4gICAgY29uc3QgdGFnc1JhdyA9IGNsYXNzaWZpY2F0aW9uICYmIChjbGFzc2lmaWNhdGlvbi52YWx1ZSBhcyBhbnkpPy50YWdzID8gKGNsYXNzaWZpY2F0aW9uLnZhbHVlIGFzIGFueSkudGFncyA6IFtdO1xuICAgIGNvbnN0IHRhZ3MgPSBBcnJheS5mcm9tKG5ldyBTZXQodGFnc1JhdykpO1xuXG4gICAgY29uc3QgbGlua3MgPSBsaW5rc091dCAmJiBBcnJheS5pc0FycmF5KGxpbmtzT3V0LnZhbHVlKSA/IGxpbmtzT3V0LnZhbHVlIDogW107XG5cbiAgICBjb25zdCBlbnRpdGllc1JhdyA9IGVudGl0aWVzT3V0ICYmIEFycmF5LmlzQXJyYXkoZW50aXRpZXNPdXQudmFsdWUpID8gZW50aXRpZXNPdXQudmFsdWUgOiBbXTtcbiAgICBjb25zdCBlbnRpdGllc01hcCA9IG5ldyBNYXAoKTtcbiAgICBmb3IgKGNvbnN0IGUgb2YgZW50aXRpZXNSYXcpIHtcbiAgICAgIGVudGl0aWVzTWFwLnNldChgJHtlLnR5cGV9OiR7ZS52YWx1ZX1gLCBlKTtcbiAgICB9XG4gICAgY29uc3QgZW50aXRpZXNBcnIgPSBBcnJheS5mcm9tKGVudGl0aWVzTWFwLnZhbHVlcygpKSBhcyBhbnlbXTtcbiAgICBjb25zdCBlbnRpdGllczogYW55ID0ge1xuICAgICAgcGVvcGxlOiBlbnRpdGllc0Fyci5maWx0ZXIoKGU6IGFueSkgPT4gZS50eXBlID09PSBcInBlcnNvblwiKS5tYXAoKGU6IGFueSkgPT4gU3RyaW5nKGUudmFsdWUpKSxcbiAgICAgIHByb2plY3RzOiBlbnRpdGllc0Fyci5maWx0ZXIoKGU6IGFueSkgPT4gZS50eXBlID09PSBcInByb2plY3RcIikubWFwKChlOiBhbnkpID0+IFN0cmluZyhlLnZhbHVlKSksXG4gICAgICBkYXRlczogZW50aXRpZXNBcnIuZmlsdGVyKChlOiBhbnkpID0+IGUudHlwZSA9PT0gXCJkYXRlXCIpLm1hcCgoZTogYW55KSA9PiBTdHJpbmcoZS52YWx1ZSkpLFxuICAgICAgY29uY2VwdHM6IGVudGl0aWVzQXJyLmZpbHRlcigoZTogYW55KSA9PiBlLnR5cGUgPT09IFwiY29uY2VwdFwiKS5tYXAoKGU6IGFueSkgPT4gU3RyaW5nKGUudmFsdWUpKSxcbiAgICB9O1xuXG4gICAgY29uc3QgY29uZmlkZW5jZXMgPSBvdXRwdXRzLm1hcCgobykgPT4gby5jb25maWRlbmNlKS5maWx0ZXIoKGMpID0+IHR5cGVvZiBjID09PSBcIm51bWJlclwiKTtcbiAgICBjb25zdCBjb25maWRlbmNlID0gY29uZmlkZW5jZXMubGVuZ3RoID8gY29uZmlkZW5jZXMucmVkdWNlKChhLCBiKSA9PiBhICsgYiwgMCkgLyBjb25maWRlbmNlcy5sZW5ndGggOiAwO1xuXG4gICAgY29uc3QgcmVhc29uaW5nUGFydHM6IHN0cmluZ1tdID0gW107XG4gICAgZm9yIChjb25zdCBvIG9mIG91dHB1dHMpIHtcbiAgICAgIGlmIChvLnJlYXNvbmluZ1N0ZXBzICYmIG8ucmVhc29uaW5nU3RlcHMubGVuZ3RoKSB7XG4gICAgICAgIHJlYXNvbmluZ1BhcnRzLnB1c2goYFske28uZmllbGR9XSAke28ucmVhc29uaW5nU3RlcHMuam9pbihcIiB8IFwiKX1gKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4ge1xuICAgICAgZm9sZGVyLFxuICAgICAgdGFnczogdGFncyBhcyBzdHJpbmdbXSxcbiAgICAgIGxpbmtzOiBsaW5rcyBhcyBzdHJpbmdbXSxcbiAgICAgIGVudGl0aWVzOiBlbnRpdGllcyBhcyBhbnksXG4gICAgICBjb25maWRlbmNlLFxuICAgICAgcmVhc29uaW5nOiByZWFzb25pbmdQYXJ0cy5qb2luKFwiIFxcblwiKSxcbiAgICB9O1xuICB9XG59XG4iLCAiaW1wb3J0IHsgVHJpYWdlRW5naW5lIH0gZnJvbSBcIi4uL3R5cGVzL2VuZ2luZVwiO1xuaW1wb3J0IHsgTm90ZSB9IGZyb20gXCIuLi90eXBlcy9ub3RlXCI7XG5pbXBvcnQgeyBWYXVsdENvbnRleHQgfSBmcm9tIFwiLi4vdHlwZXMvdmF1bHQtY29udGV4dFwiO1xuaW1wb3J0IHsgVHJpYWdlUmVzdWx0IH0gZnJvbSBcIi4uL3R5cGVzL3RyaWFnZS1yZXN1bHRcIjtcbmltcG9ydCB7IExsbUNsaWVudCB9IGZyb20gXCIuLi9sbG0vTGxtQ2xpZW50XCI7XG5pbXBvcnQgeyBNZXRyaWNzQ29sbGVjdG9yIH0gZnJvbSBcIi4uL21ldHJpY3MvTWV0cmljc0NvbGxlY3RvclwiO1xuaW1wb3J0IHsgQ2xhc3NpZmllckFnZW50IH0gZnJvbSBcIi4uL2FnZW50cy9DbGFzc2lmaWVyQWdlbnRcIjtcbmltcG9ydCB7IExpbmtlckFnZW50IH0gZnJvbSBcIi4uL2FnZW50cy9MaW5rZXJBZ2VudFwiO1xuaW1wb3J0IHsgRXh0cmFjdG9yQWdlbnQgfSBmcm9tIFwiLi4vYWdlbnRzL0V4dHJhY3RvckFnZW50XCI7XG5pbXBvcnQgeyBBZ2dyZWdhdG9yQWdlbnQgfSBmcm9tIFwiLi4vYWdlbnRzL0FnZ3JlZ2F0b3JBZ2VudFwiO1xuaW1wb3J0IHsgZ2V0UHJpY2luZ0ZvciB9IGZyb20gXCIuLi9tZXRyaWNzL2Nvc3RcIjtcbmltcG9ydCB7IEFnZW50Q29uZmlnLCBBZ2VudE91dHB1dCB9IGZyb20gXCIuLi90eXBlcy9hZ2VudFwiO1xuXG5leHBvcnQgY2xhc3MgQnVkZ2V0RXhjZWVkZWRFcnJvciBleHRlbmRzIEVycm9yIHtcbiAgY29uc3RydWN0b3IobXNnOiBzdHJpbmcpIHtcbiAgICBzdXBlcihtc2cpO1xuICAgIHRoaXMubmFtZSA9IFwiQnVkZ2V0RXhjZWVkZWRFcnJvclwiO1xuICB9XG59XG5cbmV4cG9ydCB0eXBlIE11bHRpQWdlbnRBcmNoaXRlY3R1cmUgPSBcImNlbnRyYWxpemVkXCIgfCBcInNlcXVlbnRpYWxcIiB8IFwicGFyYWxsZWxcIiB8IFwiZGViYXRlXCI7XG5cbmV4cG9ydCBpbnRlcmZhY2UgTXVsdGlBZ2VudENvbmZpZyB7XG4gIGFyY2hpdGVjdHVyZTogTXVsdGlBZ2VudEFyY2hpdGVjdHVyZTtcbiAgbW9kZWw/OiBzdHJpbmc7XG4gIG1heFRva2Vuc1Blck5vdGU/OiBudW1iZXI7XG4gIHVzZVNoYXJlZE1lbW9yeTogYm9vbGVhbjtcbiAgdXNlTWVzc2FnaW5nOiBib29sZWFuO1xuICBlbmFibGVkQWdlbnRzOiAoXCJjbGFzc2lmaWVyXCIgfCBcImxpbmtlclwiIHwgXCJleHRyYWN0b3JcIilbXTtcbiAgY290TW9kZT86IFwibm9uZVwiIHwgXCJjaGVja2xpc3RcIjtcbiAgdG90YWxCdWRnZXRVc2Q/OiBudW1iZXI7XG4gIGFnZW50c0NvbmZpZz86IHsgbW9kZWw6IHN0cmluZzsgdGVtcGVyYXR1cmU6IG51bWJlciB9O1xufVxuXG5leHBvcnQgY2xhc3MgTXVsdGlBZ2VudEVuZ2luZSBpbXBsZW1lbnRzIFRyaWFnZUVuZ2luZSB7XG4gIHByaXZhdGUgY2xhc3NpZmllciA9IG5ldyBDbGFzc2lmaWVyQWdlbnQoKTtcbiAgcHJpdmF0ZSBsaW5rZXIgPSBuZXcgTGlua2VyQWdlbnQoKTtcbiAgcHJpdmF0ZSBleHRyYWN0b3IgPSBuZXcgRXh0cmFjdG9yQWdlbnQoKTtcbiAgcHJpdmF0ZSBhZ2dyZWdhdG9yID0gbmV3IEFnZ3JlZ2F0b3JBZ2VudCgpO1xuXG4gIGNvbnN0cnVjdG9yKHByaXZhdGUgbGxtOiBMbG1DbGllbnQsIHByaXZhdGUgbWV0cmljczogTWV0cmljc0NvbGxlY3RvciwgcHJpdmF0ZSBjb25maWc6IE11bHRpQWdlbnRDb25maWcpIHt9XG5cbiAgYXN5bmMgdHJpYWdlKG5vdGU6IE5vdGUsIGN0eDogVmF1bHRDb250ZXh0KTogUHJvbWlzZTxUcmlhZ2VSZXN1bHQ+IHtcbiAgICBjb25zdCBzdGFydCA9IHBlcmZvcm1hbmNlLm5vdygpO1xuICAgIGlmICh0aGlzLmNvbmZpZy5hcmNoaXRlY3R1cmUgPT09IFwic2VxdWVudGlhbFwiIHx8IHRoaXMuY29uZmlnLmFyY2hpdGVjdHVyZSA9PT0gXCJkZWJhdGVcIikge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKGBOb3QgaW1wbGVtZW50ZWQ6ICR7dGhpcy5jb25maWcuYXJjaGl0ZWN0dXJlfSBcdTIwMTQgXHUwNDQxXHUwNDNCXHUwNDM1XHUwNDM0XHUwNDQzXHUwNDRFXHUwNDQ5XHUwNDM4XHUwNDM5IFx1MDQ0RFx1MDQ0Mlx1MDQzMFx1MDQzRmApO1xuICAgIH1cbiAgICBpZiAodGhpcy5jb25maWcuYXJjaGl0ZWN0dXJlICE9PSBcInBhcmFsbGVsXCIpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcihgTm90IGltcGxlbWVudGVkOiAke3RoaXMuY29uZmlnLmFyY2hpdGVjdHVyZX0gXHUyMDE0IFx1MDQ0MVx1MDQzQlx1MDQzNVx1MDQzNFx1MDQ0M1x1MDQ0RVx1MDQ0OVx1MDQzOFx1MDQzOSBcdTA0NERcdTA0NDJcdTA0MzBcdTA0M0ZgKTtcbiAgICB9XG5cbiAgICBjb25zdCBlbmFibGVkID0gdGhpcy5jb25maWcuZW5hYmxlZEFnZW50cyB8fCBbXTtcbiAgICBpZiAoIWVuYWJsZWQubGVuZ3RoKSB0aHJvdyBuZXcgRXJyb3IoXCJObyBlbmFibGVkIGFnZW50c1wiKTtcbiAgICBjb25zdCBtYXhUb3RhbCA9IHRoaXMuY29uZmlnLm1heFRva2Vuc1Blck5vdGUgfHwgMTAyNDtcbiAgICBpZiAobWF4VG90YWwgPCBlbmFibGVkLmxlbmd0aCkgdGhyb3cgbmV3IEJ1ZGdldEV4Y2VlZGVkRXJyb3IoXCJJbnN1ZmZpY2llbnQgb3V0cHV0IHRva2VuIGJ1ZGdldFwiKTtcbiAgICBjb25zdCBwZXJBZ2VudCA9IE1hdGguZmxvb3IobWF4VG90YWwgLyBlbmFibGVkLmxlbmd0aCk7XG4gICAgbGV0IGlucHV0VXNlZCA9IDAsIG91dHB1dFVzZWQgPSAwLCByZXNlcnZlZFVzZCA9IDA7XG4gICAgY29uc3QgbW9kZWwgPSB0aGlzLmNvbmZpZy5hZ2VudHNDb25maWc/Lm1vZGVsIHx8IHRoaXMuY29uZmlnLm1vZGVsIHx8IFwiZ3B0LTRvLW1pbmlcIjtcbiAgICBjb25zdCBwcmljaW5nID0gdGhpcy5jb25maWcudG90YWxCdWRnZXRVc2QgPT09IHVuZGVmaW5lZCA/IHVuZGVmaW5lZCA6IGdldFByaWNpbmdGb3IobW9kZWwpO1xuICAgIGNvbnN0IHRyYWNrZWQ6IExsbUNsaWVudCA9IHtjb21wbGV0ZTogYXN5bmMgKHN5c3RlbSx1c2VyLG9wdHMpID0+IHtcbiAgICAgIGNvbnN0IGVzdGltYXRlID0gbmV3IFRleHRFbmNvZGVyKCkuZW5jb2RlKHN5c3RlbSt1c2VyKS5sZW5ndGgrMTI4O1xuICAgICAgY29uc3QgcmVzZXJ2ZSA9IHByaWNpbmcgPyAoZXN0aW1hdGUqcHJpY2luZy5pbnB1dFBlcjFNK3BlckFnZW50KnByaWNpbmcub3V0cHV0UGVyMU0pLzFlNiA6IDA7XG4gICAgICBpZiAocHJpY2luZyAmJiByZXNlcnZlZFVzZCtyZXNlcnZlID4gdGhpcy5jb25maWcudG90YWxCdWRnZXRVc2QhKSB0aHJvdyBuZXcgQnVkZ2V0RXhjZWVkZWRFcnJvcihcIkJ1ZGdldCBhZG1pc3Npb24gZGVuaWVkXCIpO1xuICAgICAgcmVzZXJ2ZWRVc2QgKz0gcmVzZXJ2ZTtcbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IHRoaXMubGxtLmNvbXBsZXRlKHN5c3RlbSx1c2VyLHsuLi5vcHRzLG1heFRva2VuczpwZXJBZ2VudH0pO1xuICAgICAgaW5wdXRVc2VkICs9IHJlcy51c2FnZS5pbnB1dFRva2Vuczsgb3V0cHV0VXNlZCArPSByZXMudXNhZ2Uub3V0cHV0VG9rZW5zO1xuICAgICAgcmV0dXJuIHJlcztcbiAgICB9fTtcbiAgICB0aGlzLm1ldHJpY3Muc3RhcnQobm90ZS5wYXRoLCBcIm1hcy1wYXJhbGxlbFwiKTtcbiAgICBjb25zdCBhZ2VudENvbmZpZzogQWdlbnRDb25maWcgPSB7XG4gICAgICBtb2RlbDogdGhpcy5jb25maWcuYWdlbnRzQ29uZmlnPy5tb2RlbCB8fCB0aGlzLmNvbmZpZy5tb2RlbCB8fCBcImdwdC00by1taW5pXCIsXG4gICAgICB0ZW1wZXJhdHVyZTogdGhpcy5jb25maWcuYWdlbnRzQ29uZmlnPy50ZW1wZXJhdHVyZSA/PyAwLFxuICAgICAgbWF4VG9rZW5zUGVyTm90ZTogcGVyQWdlbnQsXG4gICAgfTtcblxuICAgIGNvbnN0IHRhc2tzOiBQcm9taXNlPEFnZW50T3V0cHV0PltdID0gW107XG4gICAgaWYgKHRoaXMuY29uZmlnLmVuYWJsZWRBZ2VudHM/LmluY2x1ZGVzKFwiY2xhc3NpZmllclwiKSkge1xuICAgICAgdGFza3MucHVzaCh0aGlzLmNsYXNzaWZpZXIucnVuKG5vdGUsIGN0eCwgdHJhY2tlZCwgYWdlbnRDb25maWcpKTtcbiAgICB9XG4gICAgaWYgKHRoaXMuY29uZmlnLmVuYWJsZWRBZ2VudHM/LmluY2x1ZGVzKFwibGlua2VyXCIpKSB7XG4gICAgICB0YXNrcy5wdXNoKHRoaXMubGlua2VyLnJ1bihub3RlLCBjdHgsIHRyYWNrZWQsIGFnZW50Q29uZmlnKSk7XG4gICAgfVxuICAgIGlmICh0aGlzLmNvbmZpZy5lbmFibGVkQWdlbnRzPy5pbmNsdWRlcyhcImV4dHJhY3RvclwiKSkge1xuICAgICAgdGFza3MucHVzaCh0aGlzLmV4dHJhY3Rvci5ydW4obm90ZSwgY3R4LCB0cmFja2VkLCBhZ2VudENvbmZpZykpO1xuICAgIH1cblxuICAgIGNvbnN0IHNldHRsZWQgPSBhd2FpdCBQcm9taXNlLmFsbFNldHRsZWQodGFza3MpO1xuICAgIGNvbnN0IGZhaWxlZCA9IHNldHRsZWQuZmluZCh4PT54LnN0YXR1cz09PVwicmVqZWN0ZWRcIik7XG4gICAgaWYgKGZhaWxlZCkge3RoaXMubWV0cmljcy5lbmQoe2lucHV0VG9rZW5zOmlucHV0VXNlZCxvdXRwdXRUb2tlbnM6b3V0cHV0VXNlZH0pOyB0aHJvdyAoZmFpbGVkIGFzIFByb21pc2VSZWplY3RlZFJlc3VsdCkucmVhc29uO31cbiAgICBjb25zdCBvdXRwdXRzID0gc2V0dGxlZC5tYXAoeD0+KHggYXMgUHJvbWlzZUZ1bGZpbGxlZFJlc3VsdDxBZ2VudE91dHB1dD4pLnZhbHVlKTtcbiAgICAvLyBUT0RPKG5leHQgc3RhZ2UpOiBzaGFyZWQgc3RhdGUgLyBtZXNzYWdlIGJ1cyBpZiB1c2VNZXNzYWdpbmcvdXNlU2hhcmVkTWVtb3J5XG4gICAgY29uc3QgcmVzdWx0ID0gdGhpcy5hZ2dyZWdhdG9yLnJ1bihvdXRwdXRzKTtcblxuICAgIGxldCBpbnB1dFRva2VucyA9IDA7XG4gICAgbGV0IG91dHB1dFRva2VucyA9IDA7XG4gICAgY29uc3QgYWdlbnRCcmVha2Rvd246IGFueVtdID0gW107XG4gICAgZm9yIChjb25zdCBvIG9mIG91dHB1dHMpIHtcbiAgICAgIGlucHV0VG9rZW5zICs9IG8udXNhZ2UuaW5wdXRUb2tlbnMgfHwgMDtcbiAgICAgIG91dHB1dFRva2VucyArPSBvLnVzYWdlLm91dHB1dFRva2VucyB8fCAwO1xuICAgICAgYWdlbnRCcmVha2Rvd24ucHVzaCh7IG5hbWU6IG8uZmllbGQsIGlucHV0VG9rZW5zOiBvLnVzYWdlLmlucHV0VG9rZW5zLCBvdXRwdXRUb2tlbnM6IG8udXNhZ2Uub3V0cHV0VG9rZW5zLCB3YWxsQ2xvY2tNczogby53YWxsQ2xvY2tNcyB9KTtcbiAgICB9XG5cbiAgICB0aGlzLm1ldHJpY3MuZW5kKHsgaW5wdXRUb2tlbnMsIG91dHB1dFRva2VucyB9LCB7IGFnZW50QnJlYWtkb3duLCB1c2VNZXNzYWdpbmc6IHRoaXMuY29uZmlnLnVzZU1lc3NhZ2luZywgdXNlU2hhcmVkTWVtb3J5OiB0aGlzLmNvbmZpZy51c2VTaGFyZWRNZW1vcnkgfSk7XG4gICAgKHJlc3VsdCBhcyBhbnkpLndhbGxDbG9ja01zID0gcGVyZm9ybWFuY2Uubm93KCkgLSBzdGFydDtcbiAgICByZXR1cm4gcmVzdWx0O1xuICB9XG59XG5cbmV4cG9ydCB7IFN0dWJFbmdpbmUgfSBmcm9tIFwiLi9TdHViRW5naW5lXCI7XG5leHBvcnQgeyBTaW5nbGVBZ2VudEVuZ2luZSB9IGZyb20gXCIuL1NpbmdsZUFnZW50RW5naW5lXCI7XG5leHBvcnQgdHlwZSB7IFNpbmdsZUFnZW50Q29uZmlnIH0gZnJvbSBcIi4vU2luZ2xlQWdlbnRFbmdpbmVcIjtcbiIsICJpbXBvcnQgeyBUcmlhZ2VFbmdpbmUgfSBmcm9tIFwiLi4vdHlwZXMvZW5naW5lXCI7XG5pbXBvcnQgeyBTdHViRW5naW5lIH0gZnJvbSBcIi4vU3R1YkVuZ2luZVwiO1xuaW1wb3J0IHsgU2luZ2xlQWdlbnRFbmdpbmUgfSBmcm9tIFwiLi9TaW5nbGVBZ2VudEVuZ2luZVwiO1xuaW1wb3J0IHsgTXVsdGlBZ2VudEVuZ2luZSB9IGZyb20gXCIuL011bHRpQWdlbnRFbmdpbmVcIjtcbmltcG9ydCB7IExsbUNsaWVudCB9IGZyb20gXCIuLi9sbG0vTGxtQ2xpZW50XCI7XG5pbXBvcnQgeyBNZXRyaWNzQ29sbGVjdG9yIH0gZnJvbSBcIi4uL21ldHJpY3MvTWV0cmljc0NvbGxlY3RvclwiO1xuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlRW5naW5lKGNvbmZpZzogYW55LCBkZXBzOiB7IGxsbTogTGxtQ2xpZW50OyBtZXRyaWNzOiBNZXRyaWNzQ29sbGVjdG9yIH0pIHtcbiAgY29uc3QgZW5naW5lSWQgPSBjb25maWcuZW5naW5lSWQgfHwgY29uZmlnLmFyY2hpdGVjdHVyZSB8fCBcIlwiO1xuICBpZiAoZW5naW5lSWQgPT09IFwic3R1YlwiIHx8IGNvbmZpZy5lbmdpbmUgPT09IFwic3R1YlwiKSB7XG4gICAgcmV0dXJuIG5ldyBTdHViRW5naW5lKCk7XG4gIH1cbiAgaWYgKGVuZ2luZUlkID09PSBcInNpbmdsZS1hZ2VudFwiIHx8IGVuZ2luZUlkID09PSBcImJhc2VsaW5lX3NpbmdsZV9hZ2VudFwiKSB7XG4gICAgcmV0dXJuIG5ldyBTaW5nbGVBZ2VudEVuZ2luZShkZXBzLmxsbSwgZGVwcy5tZXRyaWNzLCB7XG4gICAgICBtb2RlbDogY29uZmlnLm1vZGVsIHx8IFwiZ3B0LTRvLW1pbmlcIixcbiAgICAgIG1heFRva2Vuc1Blck5vdGU6IGNvbmZpZy5tYXhUb2tlbnNQZXJOb3RlIHx8IDEwMjQsXG4gICAgICB0ZW1wZXJhdHVyZTogMCxcbiAgICB9KTtcbiAgfVxuICBpZiAoZW5naW5lSWQgPT09IFwibWFzLXBhcmFsbGVsXCIgfHwgY29uZmlnLmFyY2hpdGVjdHVyZSA9PT0gXCJwYXJhbGxlbFwiKSB7XG4gICAgcmV0dXJuIG5ldyBNdWx0aUFnZW50RW5naW5lKGRlcHMubGxtLCBkZXBzLm1ldHJpY3MsIHtcbiAgICAgIGFyY2hpdGVjdHVyZTogXCJwYXJhbGxlbFwiLFxuICAgICAgbW9kZWw6IGNvbmZpZy5tb2RlbCxcbiAgICAgIG1heFRva2Vuc1Blck5vdGU6IGNvbmZpZy5tYXhUb2tlbnNQZXJOb3RlLFxuICAgICAgdXNlU2hhcmVkTWVtb3J5OiBjb25maWcuYWJsYXRpb25zPy51c2VTaGFyZWRNZW1vcnkgPz8gdHJ1ZSxcbiAgICAgIHVzZU1lc3NhZ2luZzogY29uZmlnLmFibGF0aW9ucz8udXNlTWVzc2FnaW5nID8/IGZhbHNlLFxuICAgICAgZW5hYmxlZEFnZW50czogY29uZmlnLmFibGF0aW9ucz8uZW5hYmxlZEFnZW50cyB8fCBbXCJjbGFzc2lmaWVyXCIsIFwibGlua2VyXCIsIFwiZXh0cmFjdG9yXCJdLFxuICAgICAgY290TW9kZTogY29uZmlnLmNvdE1vZGUgfHwgXCJjaGVja2xpc3RcIixcbiAgICAgIHRvdGFsQnVkZ2V0VXNkOiBjb25maWcudG90YWxCdWRnZXRVc2QsXG4gICAgICBhZ2VudHNDb25maWc6IHsgbW9kZWw6IGNvbmZpZy5tb2RlbCB8fCBcImdwdC00by1taW5pXCIsIHRlbXBlcmF0dXJlOiAwIH0sXG4gICAgfSk7XG4gIH1cbiAgaWYgKGNvbmZpZy5hcmNoaXRlY3R1cmUgPT09IFwic2VxdWVudGlhbFwiIHx8IGNvbmZpZy5hcmNoaXRlY3R1cmUgPT09IFwiZGViYXRlXCIpIHtcbiAgICAvLyB3aWxsIHRocm93IGluIGVuZ2luZVxuICAgIHJldHVybiBuZXcgTXVsdGlBZ2VudEVuZ2luZShkZXBzLmxsbSwgZGVwcy5tZXRyaWNzLCB7XG4gICAgICBhcmNoaXRlY3R1cmU6IGNvbmZpZy5hcmNoaXRlY3R1cmUsXG4gICAgICBtb2RlbDogY29uZmlnLm1vZGVsLFxuICAgICAgbWF4VG9rZW5zUGVyTm90ZTogY29uZmlnLm1heFRva2Vuc1Blck5vdGUsXG4gICAgICB1c2VTaGFyZWRNZW1vcnk6IGNvbmZpZy5hYmxhdGlvbnM/LnVzZVNoYXJlZE1lbW9yeSA/PyBmYWxzZSxcbiAgICAgIHVzZU1lc3NhZ2luZzogY29uZmlnLmFibGF0aW9ucz8udXNlTWVzc2FnaW5nID8/IGZhbHNlLFxuICAgICAgZW5hYmxlZEFnZW50czogY29uZmlnLmFibGF0aW9ucz8uZW5hYmxlZEFnZW50cyB8fCBbXCJjbGFzc2lmaWVyXCIsIFwibGlua2VyXCIsIFwiZXh0cmFjdG9yXCJdLFxuICAgICAgY290TW9kZTogY29uZmlnLmNvdE1vZGUgfHwgXCJjaGVja2xpc3RcIixcbiAgICB9KTtcbiAgfVxuICByZXR1cm4gbmV3IFN0dWJFbmdpbmUoKTtcbn1cblxuZXhwb3J0IHsgU3R1YkVuZ2luZSB9IGZyb20gXCIuL1N0dWJFbmdpbmVcIjtcbmV4cG9ydCB7IFNpbmdsZUFnZW50RW5naW5lIH0gZnJvbSBcIi4vU2luZ2xlQWdlbnRFbmdpbmVcIjtcbmV4cG9ydCB7IE11bHRpQWdlbnRFbmdpbmUgfSBmcm9tIFwiLi9NdWx0aUFnZW50RW5naW5lXCI7XG5leHBvcnQgeyBCdWRnZXRFeGNlZWRlZEVycm9yIH0gZnJvbSBcIi4vTXVsdGlBZ2VudEVuZ2luZVwiO1xuZXhwb3J0IHR5cGUgeyBNdWx0aUFnZW50QXJjaGl0ZWN0dXJlLCBNdWx0aUFnZW50Q29uZmlnIH0gZnJvbSBcIi4vTXVsdGlBZ2VudEVuZ2luZVwiO1xuZXhwb3J0IHR5cGUgeyBTaW5nbGVBZ2VudENvbmZpZyB9IGZyb20gXCIuL1NpbmdsZUFnZW50RW5naW5lXCI7XG4iLCAiaW1wb3J0IHsgQXBwLCBNb2RhbCwgU2V0dGluZywgTm90aWNlLCBURmlsZSB9IGZyb20gXCJvYnNpZGlhblwiO1xuaW1wb3J0IHsgVHJpYWdlUmVzdWx0IH0gZnJvbSBcIi4uL3R5cGVzL3RyaWFnZS1yZXN1bHRcIjtcbmltcG9ydCB7IE9ic2lkaWFuVmF1bHRBZGFwdGVyIGFzIFZhdWx0QWRhcHRlciB9IGZyb20gXCIuLi92YXVsdC9PYnNpZGlhblZhdWx0QWRhcHRlclwiO1xuaW1wb3J0IHsgTWV0cmljc0NvbGxlY3RvciB9IGZyb20gXCIuLi9tZXRyaWNzL01ldHJpY3NDb2xsZWN0b3JcIjtcblxuZXhwb3J0IGNsYXNzIFRyaWFnZU1vZGFsIGV4dGVuZHMgTW9kYWwge1xuICBjb25zdHJ1Y3RvcihhcHA6IEFwcCwgcHJpdmF0ZSBmaWxlczoge3BhdGg6c3RyaW5nfVtdLCBwcml2YXRlIHJlc3VsdHM6IE1hcDxzdHJpbmcsIFRyaWFnZVJlc3VsdD4sIHByaXZhdGUgYWRhcHRlcjogVmF1bHRBZGFwdGVyLCBwcml2YXRlIG1ldHJpY3M6IE1ldHJpY3NDb2xsZWN0b3IpIHtcbiAgICBzdXBlcihhcHApO1xuICB9XG5cbiAgb25PcGVuKCkge1xuICAgIGNvbnN0IHsgY29udGVudEVsIH0gPSB0aGlzO1xuICAgIGNvbnRlbnRFbC5lbXB0eSgpO1xuICAgIGNvbnRlbnRFbC5jcmVhdGVFbChcImgyXCIsIHsgdGV4dDogXCJUcmlhZ2UgSW5ib3hcIiB9KTtcblxuICAgIGNvbnN0IHRhYmxlID0gY29udGVudEVsLmNyZWF0ZUVsKFwidGFibGVcIik7XG4gICAgY29uc3QgaGVhZGVyID0gdGFibGUuY3JlYXRlRWwoXCJ0clwiKTtcbiAgICBbXCJOb3RlXCIsIFwiRm9sZGVyXCIsIFwiVGFnc1wiLCBcIkxpbmtzXCIsIFwiQ29uZmlkZW5jZVwiLCBcIkFjdGlvbnNcIl0uZm9yRWFjaCgoaCkgPT4gaGVhZGVyLmNyZWF0ZUVsKFwidGhcIiwgeyB0ZXh0OiBoIH0pKTtcblxuICAgIGZvciAoY29uc3QgZmlsZSBvZiB0aGlzLmZpbGVzKSB7XG4gICAgICBjb25zdCByZXMgPSB0aGlzLnJlc3VsdHMuZ2V0KGZpbGUucGF0aCk7XG4gICAgICBpZiAoIXJlcykgY29udGludWU7XG4gICAgICBjb25zdCByb3cgPSB0YWJsZS5jcmVhdGVFbChcInRyXCIpO1xuICAgICAgcm93LmNyZWF0ZUVsKFwidGRcIiwgeyB0ZXh0OiBmaWxlLnBhdGggfSk7XG4gICAgICByb3cuY3JlYXRlRWwoXCJ0ZFwiLCB7IHRleHQ6IHJlcy5mb2xkZXIgfSk7XG4gICAgICByb3cuY3JlYXRlRWwoXCJ0ZFwiLCB7IHRleHQ6IChyZXMudGFncyB8fCBbXSkuam9pbihcIiwgXCIpIH0pO1xuICAgICAgcm93LmNyZWF0ZUVsKFwidGRcIiwgeyB0ZXh0OiAocmVzLmxpbmtzIHx8IFtdKS5qb2luKFwiLCBcIikgfSk7XG4gICAgICByb3cuY3JlYXRlRWwoXCJ0ZFwiLCB7IHRleHQ6IHJlcy5jb25maWRlbmNlLnRvRml4ZWQoMikgfSk7XG5cbiAgICAgIGNvbnN0IGFjdGlvbnMgPSByb3cuY3JlYXRlRWwoXCJ0ZFwiKTtcbiAgICAgIG5ldyBTZXR0aW5nKGFjdGlvbnMpXG4gICAgICAgIC5hZGRCdXR0b24oKGJ0bikgPT4gYnRuLnNldEJ1dHRvblRleHQoXCJBY2NlcHRcIikub25DbGljayhhc3luYyAoKSA9PiB7XG4gICAgICAgICAgdHJ5IHsgYXdhaXQgdGhpcy5hZGFwdGVyLmFwcGx5VHJpYWdlKGZpbGUsIHJlcyk7IH0gY2F0Y2ggeyBuZXcgTm90aWNlKFwiQ291bGQgbm90IGFwcGx5LiBDaGVjayBkZXN0aW5hdGlvbiBhbmQgbWV0YWRhdGEuXCIpOyByZXR1cm47IH1cbiAgICAgICAgICByb3cucmVtb3ZlKCk7XG4gICAgICAgIH0pKVxuICAgICAgICAuYWRkQnV0dG9uKChidG4pID0+IGJ0bi5zZXRCdXR0b25UZXh0KFwiRWRpdFwiKS5vbkNsaWNrKCgpID0+IHtcbiAgICAgICAgICBjb25zdCB0YSA9IG5ldyAocmVxdWlyZShcIm9ic2lkaWFuXCIpLlRleHRBcmVhQ29tcG9uZW50KShhY3Rpb25zKS5zZXRWYWx1ZShKU09OLnN0cmluZ2lmeShyZXMsIG51bGwsIDIpKTtcbiAgICAgICAgICBuZXcgU2V0dGluZyhhY3Rpb25zKVxuICAgICAgICAgICAgLmFkZEJ1dHRvbigoYikgPT4gYi5zZXRCdXR0b25UZXh0KFwiU2F2ZVwiKS5vbkNsaWNrKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBwYXJzZWQgPSBKU09OLnBhcnNlKHRhLmdldFZhbHVlKCkpO1xuICAgICAgICAgICAgICAgIGF3YWl0IHRoaXMuYWRhcHRlci5hcHBseVRyaWFnZShmaWxlLCBwYXJzZWQpO1xuICAgICAgICAgICAgICAgIHJvdy5yZW1vdmUoKTtcbiAgICAgICAgICAgICAgfSBjYXRjaCAoZSkge1xuICAgICAgICAgICAgICAgIG5ldyBOb3RpY2UoXCJJbnZhbGlkIGVkaXQgb3IgdW5hdmFpbGFibGUgZGVzdGluYXRpb25cIik7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pKTtcbiAgICAgICAgfSkpXG4gICAgICAgIC5hZGRCdXR0b24oKGJ0bikgPT4gYnRuLnNldEJ1dHRvblRleHQoXCJSZWplY3RcIikub25DbGljaygoKSA9PiB7XG4gICAgICAgICAgcm93LnJlbW92ZSgpO1xuICAgICAgICB9KSk7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgb25DbG9zZSgpIHtcbiAgICB0aGlzLmNvbnRlbnRFbC5lbXB0eSgpO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgQXBwLCBNb2RhbCwgU2V0dGluZyB9IGZyb20gJ29ic2lkaWFuJztcbmltcG9ydCB7IFJlc2VhcmNoQW5zd2VyIH0gZnJvbSAnLi4vcmVzZWFyY2gvdHlwZXMnO1xuZXhwb3J0IGNsYXNzIFJlc2VhcmNoTW9kYWwgZXh0ZW5kcyBNb2RhbCB7XG4gIGNvbnN0cnVjdG9yKGFwcDpBcHAsIHByaXZhdGUgc29sdmU6KHF1ZXN0aW9uOnN0cmluZyxlbmdpbmU6c3RyaW5nKT0+UHJvbWlzZTxSZXNlYXJjaEFuc3dlcj4pIHtzdXBlcihhcHApO31cbiAgb25PcGVuKCkge1xuICAgIGNvbnN0IGVsPXRoaXMuY29udGVudEVsOyBlbC5lbXB0eSgpO2VsLmNyZWF0ZUVsKCdoMicse3RleHQ6J0FzayBWYXVsdCAocmVhZC1vbmx5KSd9KTtcbiAgICBlbC5jcmVhdGVFbCgncCcse3RleHQ6J1NlbGVjdGVkIG5vdGUgZXhjZXJwdHMgYXJlIHNlbnQgdG8gdGhlIGNvbmZpZ3VyZWQgTExNIHByb3ZpZGVyLiBObyB2YXVsdCBmaWxlcyBhcmUgbW9kaWZpZWQuJ30pO1xuICAgIGxldCBxdWVzdGlvbj0nJyxlbmdpbmU9J3NlbGYtcmVmbGVjdGlvbic7XG4gICAgbmV3IFNldHRpbmcoZWwpLnNldE5hbWUoJ1F1ZXN0aW9uJykuYWRkVGV4dCh0PT50Lm9uQ2hhbmdlKHY9PnF1ZXN0aW9uPXYpKTtcbiAgICBuZXcgU2V0dGluZyhlbCkuc2V0TmFtZSgnQXJjaGl0ZWN0dXJlJykuYWRkRHJvcGRvd24oZD0+ZC5hZGRPcHRpb24oJ2Jhc2VsaW5lJywnRml4ZWQgd29ya2Zsb3cnKS5hZGRPcHRpb24oJ3JlYWN0JywnUmVBY3QnKS5hZGRPcHRpb24oJ3BhcmFsbGVsLXJlc2VhcmNoJywnUGFyYWxsZWwgTUFTJykuYWRkT3B0aW9uKCdzZWxmLXJlZmxlY3Rpb24nLCdTZWxmLXJlZmxlY3Rpb24gTUFTJykuc2V0VmFsdWUoZW5naW5lKS5vbkNoYW5nZSh2PT5lbmdpbmU9dikpO1xuICAgIGNvbnN0IG91dHB1dD1lbC5jcmVhdGVEaXYoKTtcbiAgICBuZXcgU2V0dGluZyhlbCkuYWRkQnV0dG9uKGI9PmIuc2V0QnV0dG9uVGV4dCgnUnVuJykub25DbGljayhhc3luYygpPT57XG4gICAgICBpZighcXVlc3Rpb24udHJpbSgpKSByZXR1cm47IGIuc2V0RGlzYWJsZWQodHJ1ZSk7b3V0cHV0LmVtcHR5KCk7b3V0cHV0LmNyZWF0ZUVsKCdwJyx7dGV4dDonUnVubmluZ1x1MjAyNid9KTtcbiAgICAgIHRyeSB7Y29uc3QgYT1hd2FpdCB0aGlzLnNvbHZlKHF1ZXN0aW9uLGVuZ2luZSk7b3V0cHV0LmVtcHR5KCk7b3V0cHV0LmNyZWF0ZUVsKCdoMycse3RleHQ6YS5zdGF0dXM/PydSZXN1bHQnfSk7b3V0cHV0LmNyZWF0ZUVsKCdwcmUnLHt0ZXh0OmEudGV4dH0pO291dHB1dC5jcmVhdGVFbCgncCcse3RleHQ6J1NvdXJjZXM6ICcrYS5jaXRhdGlvbnMuam9pbignLCAnKX0pO291dHB1dC5jcmVhdGVFbCgncCcse3RleHQ6J0dhcHM6ICcrYS5nYXBzLmpvaW4oJzsgJyl9KTtvdXRwdXQuY3JlYXRlRWwoJ3AnLHt0ZXh0OkpTT04uc3RyaW5naWZ5KGEudXNhZ2UpfSk7Y29uc3QgZGV0YWlscz1vdXRwdXQuY3JlYXRlRWwoJ2RldGFpbHMnKTtkZXRhaWxzLmNyZWF0ZUVsKCdzdW1tYXJ5Jyx7dGV4dDonVHJhY2UnfSk7ZGV0YWlscy5jcmVhdGVFbCgncHJlJyx7dGV4dDpKU09OLnN0cmluZ2lmeSh7dHJhY2U6YS50cmFjZSxyZWZsZWN0aW9uOmEucmVmbGVjdGlvbn0sbnVsbCwyKX0pO31cbiAgICAgIGNhdGNoKGUpe291dHB1dC5lbXB0eSgpO291dHB1dC5jcmVhdGVFbCgncCcse3RleHQ6U3RyaW5nKGUpfSk7fWZpbmFsbHl7Yi5zZXREaXNhYmxlZChmYWxzZSk7fVxuICAgIH0pKTtcbiAgfVxuICBvbkNsb3NlKCl7dGhpcy5jb250ZW50RWwuZW1wdHkoKTt9XG59XG4iLCAiaW1wb3J0IHsgTm90ZSB9IGZyb20gXCIuLi8uLi90eXBlcy9ub3RlXCI7XG5pbXBvcnQgeyBTZWFyY2hIaXQgfSBmcm9tIFwiLi4vdHlwZXNcIjtcblxuZXhwb3J0IGludGVyZmFjZSBJbmRleGVkTm90ZSB7XG4gIHBhdGg6IHN0cmluZztcbiAgdGl0bGU6IHN0cmluZztcbiAgY29udGVudDogc3RyaW5nO1xuICB0b2tlbnM6IHN0cmluZ1tdO1xuICB0ZjogTWFwPHN0cmluZywgbnVtYmVyPjtcbiAgbGVuOiBudW1iZXI7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2VhcmNoSW5kZXgge1xuICBkb2NzOiBJbmRleGVkTm90ZVtdO1xuICBkZjogTWFwPHN0cmluZywgbnVtYmVyPjtcbiAgYXZnRG9jTGVuOiBudW1iZXI7XG4gIGJ5UGF0aDogTWFwPHN0cmluZywgSW5kZXhlZE5vdGU+O1xuICBieVRpdGxlOiBNYXA8c3RyaW5nLCBJbmRleGVkTm90ZT47XG59XG5cbmNvbnN0IFNUT1BfV09SRFMgPSBuZXcgU2V0KFtcbiAgLy8gZW5nbGlzaFxuICBcImFcIiwgXCJhblwiLCBcInRoZVwiLCBcImFuZFwiLCBcIm9yXCIsIFwiYnV0XCIsIFwiaWZcIiwgXCJ0aGVuXCIsIFwidGhhblwiLCBcInRoYXRcIiwgXCJ0aGlzXCIsIFwidGhlc2VcIiwgXCJ0aG9zZVwiLFxuICBcImlzXCIsIFwiYXJlXCIsIFwid2FzXCIsIFwid2VyZVwiLCBcImJlXCIsIFwiYmVlblwiLCBcImJlaW5nXCIsIFwidG9cIiwgXCJvZlwiLCBcImluXCIsIFwib25cIiwgXCJhdFwiLCBcImJ5XCIsIFwiZm9yXCIsXG4gIFwid2l0aFwiLCBcImFib3V0XCIsIFwiYXNcIiwgXCJmcm9tXCIsIFwiaW50b1wiLCBcIml0XCIsIFwiaXRzXCIsIFwid2VcIiwgXCJpXCIsIFwieW91XCIsIFwiaGVcIiwgXCJzaGVcIiwgXCJ0aGV5XCIsXG4gIFwiZG9cIiwgXCJkb2VzXCIsIFwiZGlkXCIsIFwibm90XCIsIFwibm9cIiwgXCJzb1wiLCBcInN1Y2hcIiwgXCJ0aGVyZVwiLCBcImhlcmVcIiwgXCJ3aGF0XCIsIFwid2hpY2hcIiwgXCJ3aG9cIixcbiAgXCJob3dcIiwgXCJteVwiLCBcIm91clwiLCBcInlvdXJcIiwgXCJjYW5cIiwgXCJ3aWxsXCIsIFwid291bGRcIiwgXCJzaG91bGRcIiwgXCJjb3VsZFwiLCBcImhhdmVcIiwgXCJoYXNcIiwgXCJoYWRcIixcbiAgLy8gcnVzc2lhblxuICBcIlx1MDQzOFwiLCBcIlx1MDQzMlwiLCBcIlx1MDQzMlx1MDQzRVwiLCBcIlx1MDQzRFx1MDQzNVwiLCBcIlx1MDQ0N1x1MDQ0Mlx1MDQzRVwiLCBcIlx1MDQzRVx1MDQzRFwiLCBcIlx1MDQzRFx1MDQzMFwiLCBcIlx1MDQ0RlwiLCBcIlx1MDQ0MVwiLCBcIlx1MDQ0MVx1MDQzRVwiLCBcIlx1MDQzQVx1MDQzMFx1MDQzQVwiLCBcIlx1MDQzMFwiLCBcIlx1MDQ0Mlx1MDQzRVwiLCBcIlx1MDQzMlx1MDQ0MVx1MDQzNVwiLCBcIlx1MDQzRVx1MDQzRFx1MDQzMFwiLFxuICBcIlx1MDQ0Mlx1MDQzMFx1MDQzQVwiLCBcIlx1MDQzNVx1MDQzM1x1MDQzRVwiLCBcIlx1MDQzRFx1MDQzRVwiLCBcIlx1MDQzNFx1MDQzMFwiLCBcIlx1MDQ0Mlx1MDQ0QlwiLCBcIlx1MDQzQVwiLCBcIlx1MDQ0M1wiLCBcIlx1MDQzNlx1MDQzNVwiLCBcIlx1MDQzMlx1MDQ0QlwiLCBcIlx1MDQzN1x1MDQzMFwiLCBcIlx1MDQzMVx1MDQ0QlwiLCBcIlx1MDQzRlx1MDQzRVwiLCBcIlx1MDQ0Mlx1MDQzRVx1MDQzQlx1MDQ0Q1x1MDQzQVx1MDQzRVwiLCBcIlx1MDQzNVx1MDQzNVwiLFxuICBcIlx1MDQzQ1x1MDQzRFx1MDQzNVwiLCBcIlx1MDQzMVx1MDQ0Qlx1MDQzQlx1MDQzRVwiLCBcIlx1MDQzMlx1MDQzRVx1MDQ0MlwiLCBcIlx1MDQzRVx1MDQ0MlwiLCBcIlx1MDQzQ1x1MDQzNVx1MDQzRFx1MDQ0RlwiLCBcIlx1MDQzNVx1MDQ0OVx1MDQzNVwiLCBcIlx1MDQzRFx1MDQzNVx1MDQ0MlwiLCBcIlx1MDQzRVwiLCBcIlx1MDQzOFx1MDQzN1wiLCBcIlx1MDQzNVx1MDQzQ1x1MDQ0M1wiLCBcIlx1MDQ0Mlx1MDQzNVx1MDQzRlx1MDQzNVx1MDQ0MFx1MDQ0Q1wiLCBcIlx1MDQzQVx1MDQzRVx1MDQzM1x1MDQzNFx1MDQzMFwiLFxuICBcIlx1MDQzNFx1MDQzMFx1MDQzNlx1MDQzNVwiLCBcIlx1MDQzRFx1MDQ0M1wiLCBcIlx1MDQzMlx1MDQzNFx1MDQ0MFx1MDQ0M1x1MDQzM1wiLCBcIlx1MDQzQlx1MDQzOFwiLCBcIlx1MDQzNVx1MDQ0MVx1MDQzQlx1MDQzOFwiLCBcIlx1MDQ0M1x1MDQzNlx1MDQzNVwiLCBcIlx1MDQzOFx1MDQzQlx1MDQzOFwiLCBcIlx1MDQzRFx1MDQzOFwiLCBcIlx1MDQzMVx1MDQ0Qlx1MDQ0Mlx1MDQ0Q1wiLCBcIlx1MDQzMVx1MDQ0Qlx1MDQzQlwiLCBcIlx1MDQzRFx1MDQzNVx1MDQzM1x1MDQzRVwiLCBcIlx1MDQzNFx1MDQzRVwiLFxuICBcIlx1MDQzMlx1MDQzMFx1MDQ0MVwiLCBcIlx1MDQzRFx1MDQzOFx1MDQzMVx1MDQ0M1x1MDQzNFx1MDQ0Q1wiLCBcIlx1MDQzRVx1MDQzRlx1MDQ0Rlx1MDQ0Mlx1MDQ0Q1wiLCBcIlx1MDQ0M1x1MDQzNlwiLCBcIlx1MDQzMlx1MDQzMFx1MDQzQ1wiLCBcIlx1MDQzMlx1MDQzNVx1MDQzNFx1MDQ0Q1wiLCBcIlx1MDQ0Mlx1MDQzMFx1MDQzQ1wiLCBcIlx1MDQzRlx1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzQ1wiLCBcIlx1MDQ0MVx1MDQzNVx1MDQzMVx1MDQ0RlwiLCBcIlx1MDQzRFx1MDQzOFx1MDQ0N1x1MDQzNVx1MDQzM1x1MDQzRVwiLCBcIlx1MDQzNVx1MDQzOVwiLFxuICBcIlx1MDQzQ1x1MDQzRVx1MDQzNlx1MDQzNVx1MDQ0MlwiLCBcIlx1MDQzRVx1MDQzRFx1MDQzOFwiLCBcIlx1MDQ0Mlx1MDQ0M1x1MDQ0MlwiLCBcIlx1MDQzM1x1MDQzNFx1MDQzNVwiLCBcIlx1MDQzNVx1MDQ0MVx1MDQ0Mlx1MDQ0Q1wiLCBcIlx1MDQzRFx1MDQzMFx1MDQzNFx1MDQzRVwiLCBcIlx1MDQzRFx1MDQzNVx1MDQzOVwiLCBcIlx1MDQzNFx1MDQzQlx1MDQ0RlwiLCBcIlx1MDQzQ1x1MDQ0QlwiLCBcIlx1MDQ0Mlx1MDQzNVx1MDQzMVx1MDQ0RlwiLCBcIlx1MDQzOFx1MDQ0NVwiLCBcIlx1MDQ0N1x1MDQzNVx1MDQzQ1wiLFxuICBcIlx1MDQzMVx1MDQ0Qlx1MDQzQlx1MDQzMFwiLCBcIlx1MDQ0MVx1MDQzMFx1MDQzQ1wiLCBcIlx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVwiLCBcIlx1MDQzMVx1MDQzNVx1MDQzN1wiLCBcIlx1MDQzMVx1MDQ0M1x1MDQzNFx1MDQ0Mlx1MDQzRVwiLCBcIlx1MDQ0N1x1MDQzNVx1MDQzM1x1MDQzRVwiLCBcIlx1MDQ0MFx1MDQzMFx1MDQzN1wiLCBcIlx1MDQ0Mlx1MDQzRVx1MDQzNlx1MDQzNVwiLCBcIlx1MDQ0MVx1MDQzNVx1MDQzMVx1MDQzNVwiLCBcIlx1MDQzRlx1MDQzRVx1MDQzNFwiLCBcIlx1MDQzMVx1MDQ0M1x1MDQzNFx1MDQzNVx1MDQ0MlwiLFxuICBcIlx1MDQzNlwiLCBcIlx1MDQ0Mlx1MDQzRVx1MDQzM1x1MDQzNFx1MDQzMFwiLCBcIlx1MDQzQVx1MDQ0Mlx1MDQzRVwiLCBcIlx1MDQ0RFx1MDQ0Mlx1MDQzRVx1MDQ0MlwiLCBcIlx1MDQ0Mlx1MDQzRVx1MDQzM1x1MDQzRVwiLCBcIlx1MDQzRlx1MDQzRVx1MDQ0Mlx1MDQzRVx1MDQzQ1x1MDQ0M1wiLCBcIlx1MDQ0RFx1MDQ0Mlx1MDQzRVx1MDQzM1x1MDQzRVwiLCBcIlx1MDQzQVx1MDQzMFx1MDQzQVx1MDQzRVx1MDQzOVwiLCBcIlx1MDQ0MVx1MDQzRVx1MDQzMlx1MDQ0MVx1MDQzNVx1MDQzQ1wiLCBcIlx1MDQzRFx1MDQzOFx1MDQzQ1wiLFxuICBcIlx1MDQzN1x1MDQzNFx1MDQzNVx1MDQ0MVx1MDQ0Q1wiLCBcIlx1MDQ0RFx1MDQ0Mlx1MDQzRVx1MDQzQ1wiLCBcIlx1MDQzRVx1MDQzNFx1MDQzOFx1MDQzRFwiLCBcIlx1MDQzRlx1MDQzRVx1MDQ0N1x1MDQ0Mlx1MDQzOFwiLCBcIlx1MDQzQ1x1MDQzRVx1MDQzOVwiLCBcIlx1MDQ0Mlx1MDQzNVx1MDQzQ1wiLCBcIlx1MDQ0N1x1MDQ0Mlx1MDQzRVx1MDQzMVx1MDQ0QlwiLCBcIlx1MDQzRFx1MDQzNVx1MDQzNVwiLCBcIiBcdTA0NDFcdTA0MzVcdTA0MzlcdTA0NDdcdTA0MzBcdTA0NDFcIiwgXCJcdTA0MzFcdTA0NEJcdTA0M0JcdTA0MzhcIiwgXCJcdTA0M0FcdTA0NDNcdTA0MzRcdTA0MzBcIixcbiAgXCJcdTA0MzdcdTA0MzBcdTA0NDdcdTA0MzVcdTA0M0NcIiwgXCJcdTA0MzJcdTA0NDFcdTA0MzVcdTA0NDVcIiwgXCJcdTA0M0RcdTA0MzhcdTA0M0FcdTA0M0VcdTA0MzNcdTA0MzRcdTA0MzBcIiwgXCJcdTA0M0NcdTA0M0VcdTA0MzZcdTA0M0RcdTA0M0VcIiwgXCJcdTA0M0ZcdTA0NDBcdTA0MzhcIiwgXCJcdTA0M0RcdTA0MzBcdTA0M0FcdTA0M0VcdTA0M0RcdTA0MzVcdTA0NDZcIiwgXCJcdTA0MzRcdTA0MzJcdTA0MzBcIiwgXCJcdTA0M0VcdTA0MzFcIiwgXCJcdTA0MzRcdTA0NDBcdTA0NDNcdTA0MzNcdTA0M0VcdTA0MzlcIiwgXCJcdTA0NDVcdTA0M0VcdTA0NDJcdTA0NENcIixcbiAgXCJcdTA0M0ZcdTA0M0VcdTA0NDFcdTA0M0JcdTA0MzVcIiwgXCJcdTA0M0RcdTA0MzBcdTA0MzRcIiwgXCJcdTA0MzFcdTA0M0VcdTA0M0JcdTA0NENcdTA0NDhcdTA0MzVcIiwgXCJcdTA0NDJcdTA0M0VcdTA0NDJcIiwgXCJcdTA0NDdcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzdcIiwgXCJcdTA0NERcdTA0NDJcdTA0MzhcIiwgXCJcdTA0M0RcdTA0MzBcdTA0NDFcIiwgXCJcdTA0M0ZcdTA0NDBcdTA0M0VcIiwgXCJcdTA0MzJcdTA0NDFcdTA0MzVcdTA0MzNcdTA0M0VcIiwgXCJcdTA0M0RcdTA0MzhcdTA0NDVcIiwgXCJcdTA0M0FcdTA0MzBcdTA0M0FcdTA0MzBcdTA0NEZcIixcbiAgXCJcdTA0M0NcdTA0M0RcdTA0M0VcdTA0MzNcdTA0M0VcIiwgXCJcdTA0NDBcdTA0MzBcdTA0MzdcdTA0MzJcdTA0MzVcIiwgXCJcdTA0NDJcdTA0NDBcdTA0MzhcIiwgXCJcdTA0NERcdTA0NDJcdTA0NDNcIiwgXCJcdTA0M0NcdTA0M0VcdTA0NEZcIiwgXCJcdTA0MzJcdTA0M0ZcdTA0NDBcdTA0M0VcdTA0NDdcdTA0MzVcdTA0M0NcIiwgXCJcdTA0NDVcdTA0M0VcdTA0NDBcdTA0M0VcdTA0NDhcdTA0M0VcIiwgXCJcdTA0NDFcdTA0MzJcdTA0M0VcdTA0NEVcIiwgXCJcdTA0NERcdTA0NDJcdTA0M0VcdTA0MzlcIiwgXCJcdTA0M0ZcdTA0MzVcdTA0NDBcdTA0MzVcdTA0MzRcIixcbiAgXCJcdTA0MzhcdTA0M0RcdTA0M0VcdTA0MzNcdTA0MzRcdTA0MzBcIiwgXCJcdTA0M0JcdTA0NDNcdTA0NDdcdTA0NDhcdTA0MzVcIiwgXCJcdTA0NDdcdTA0NDNcdTA0NDJcdTA0NENcIiwgXCJcdTA0NDJcdTA0M0VcdTA0M0NcIiwgXCJcdTA0M0RcdTA0MzVcdTA0M0JcdTA0NENcdTA0MzdcdTA0NEZcIiwgXCJcdTA0NDJcdTA0MzBcdTA0M0FcdTA0M0VcdTA0MzlcIiwgXCJcdTA0MzhcdTA0M0NcIiwgXCJcdTA0MzFcdTA0M0VcdTA0M0JcdTA0MzVcdTA0MzVcIiwgXCJcdTA0MzJcdTA0NDFcdTA0MzVcdTA0MzNcdTA0MzRcdTA0MzBcIiwgXCJcdTA0M0FcdTA0M0VcdTA0M0RcdTA0MzVcdTA0NDdcdTA0M0RcdTA0M0VcIixcbiAgXCJcdTA0MzJcdTA0NDFcdTA0NEVcIiwgXCJcdTA0M0NcdTA0MzVcdTA0MzZcdTA0MzRcdTA0NDNcIixcbl0pO1xuXG5leHBvcnQgY29uc3QgVE9LRU5fUkUgPSAvW1xccHtMfVxccHtOfV0rL2d1O1xuXG5leHBvcnQgZnVuY3Rpb24gdG9rZW5pemUodGV4dDogc3RyaW5nKTogc3RyaW5nW10ge1xuICBjb25zdCByYXcgPSAodGV4dC50b0xvd2VyQ2FzZSgpLm1hdGNoKFRPS0VOX1JFKSB8fCBbXSk7XG4gIHJldHVybiByYXcuZmlsdGVyKCh0KSA9PiB0Lmxlbmd0aCA+IDEgJiYgIVNUT1BfV09SRFMuaGFzKHQpKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJhc2VuYW1lKHBhdGg6IHN0cmluZyk6IHN0cmluZyB7XG4gIGNvbnN0IGZpbGUgPSBwYXRoLnNwbGl0KFwiL1wiKS5wb3AoKSB8fCBwYXRoO1xuICByZXR1cm4gZmlsZS5yZXBsYWNlKC9cXC5tZCQvaSwgXCJcIik7XG59XG5cbi8qKlxuICogQnVpbGRzIGEgQk0yNSBpbmRleCBvdmVyIHRoZSAqY29udGVudCogb2YgdGhlIG5vdGVzLlxuICogVGl0bGVzIGFyZSBpbnRlbnRpb25hbGx5IE5PVCBpbmRleGVkOiB0aGUgYWxpYXMtdHJhcCBkYXRhc2V0IHJlbGllcyBvblxuICogY29udGVudC1vbmx5IG1hdGNoaW5nIChhIG5vdGUgd2hvc2UgYm9keSBtZW50aW9ucyBcIkEtUHJvamVjdFwiIGJ1dCBuZXZlclxuICogXCJBbHBoYVwiIG11c3Qgbm90IGJlIHJlYWNoYWJsZSBieSB0aGUgcXVlcnkgXCJBbHBoYVwiKS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGJ1aWxkU2VhcmNoSW5kZXgobm90ZXM6IE5vdGVbXSk6IFNlYXJjaEluZGV4IHtcbiAgY29uc3QgZG9jczogSW5kZXhlZE5vdGVbXSA9IFtdO1xuICBjb25zdCBkZiA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG4gIGNvbnN0IGJ5UGF0aCA9IG5ldyBNYXA8c3RyaW5nLCBJbmRleGVkTm90ZT4oKTtcbiAgY29uc3QgYnlUaXRsZSA9IG5ldyBNYXA8c3RyaW5nLCBJbmRleGVkTm90ZT4oKTtcbiAgbGV0IHRvdGFsTGVuID0gMDtcblxuICBmb3IgKGNvbnN0IG5vdGUgb2Ygbm90ZXMpIHtcbiAgICBjb25zdCB0b2tlbnMgPSB0b2tlbml6ZShub3RlLmNvbnRlbnQgfHwgXCJcIik7XG4gICAgY29uc3QgdGYgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuICAgIGZvciAoY29uc3QgdCBvZiB0b2tlbnMpIHRmLnNldCh0LCAodGYuZ2V0KHQpIHx8IDApICsgMSk7XG4gICAgZm9yIChjb25zdCB0ZXJtIG9mIHRmLmtleXMoKSkgZGYuc2V0KHRlcm0sIChkZi5nZXQodGVybSkgfHwgMCkgKyAxKTtcblxuICAgIGNvbnN0IGRvYzogSW5kZXhlZE5vdGUgPSB7XG4gICAgICBwYXRoOiBub3RlLnBhdGgsXG4gICAgICB0aXRsZTogYmFzZW5hbWUobm90ZS5wYXRoKSxcbiAgICAgIGNvbnRlbnQ6IG5vdGUuY29udGVudCB8fCBcIlwiLFxuICAgICAgdG9rZW5zLFxuICAgICAgdGYsXG4gICAgICBsZW46IHRva2Vucy5sZW5ndGgsXG4gICAgfTtcbiAgICBkb2NzLnB1c2goZG9jKTtcbiAgICBieVBhdGguc2V0KGRvYy5wYXRoLCBkb2MpO1xuICAgIGlmICghYnlUaXRsZS5oYXMoZG9jLnRpdGxlKSkgYnlUaXRsZS5zZXQoZG9jLnRpdGxlLCBkb2MpO1xuICAgIHRvdGFsTGVuICs9IGRvYy5sZW47XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGRvY3MsXG4gICAgZGYsXG4gICAgYXZnRG9jTGVuOiBkb2NzLmxlbmd0aCA/IHRvdGFsTGVuIC8gZG9jcy5sZW5ndGggOiAwLFxuICAgIGJ5UGF0aCxcbiAgICBieVRpdGxlLFxuICB9O1xufVxuXG5jb25zdCBLMSA9IDEuNTtcbmNvbnN0IEIgPSAwLjc1O1xuXG5mdW5jdGlvbiBpZGYodGVybTogc3RyaW5nLCBpbmRleDogU2VhcmNoSW5kZXgpOiBudW1iZXIge1xuICBjb25zdCBuID0gaW5kZXguZG9jcy5sZW5ndGg7XG4gIGNvbnN0IGQgPSBpbmRleC5kZi5nZXQodGVybSkgfHwgMDtcbiAgcmV0dXJuIE1hdGgubG9nKDEgKyAobiAtIGQgKyAwLjUpIC8gKGQgKyAwLjUpKTtcbn1cblxuZnVuY3Rpb24gbWFrZVNuaXBwZXQoY29udGVudDogc3RyaW5nLCB0ZXJtczogc3RyaW5nW10sIG1heExlbiA9IDIwMCk6IHN0cmluZyB7XG4gIGlmICghY29udGVudCkgcmV0dXJuIFwiXCI7XG4gIGNvbnN0IGxvd2VyID0gY29udGVudC50b0xvd2VyQ2FzZSgpO1xuICBsZXQgYmVzdCA9IC0xO1xuICBmb3IgKGNvbnN0IHQgb2YgdGVybXMpIHtcbiAgICBjb25zdCBpZHggPSBsb3dlci5pbmRleE9mKHQpO1xuICAgIGlmIChpZHggPj0gMCAmJiAoYmVzdCA9PT0gLTEgfHwgaWR4IDwgYmVzdCkpIGJlc3QgPSBpZHg7XG4gIH1cbiAgaWYgKGJlc3QgPT09IC0xKSByZXR1cm4gY29udGVudC5zbGljZSgwLCBtYXhMZW4pO1xuICBjb25zdCBzdGFydCA9IE1hdGgubWF4KDAsIGJlc3QgLSBNYXRoLmZsb29yKG1heExlbiAvIDMpKTtcbiAgY29uc3QgZW5kID0gTWF0aC5taW4oY29udGVudC5sZW5ndGgsIHN0YXJ0ICsgbWF4TGVuKTtcbiAgcmV0dXJuIGNvbnRlbnQuc2xpY2Uoc3RhcnQsIGVuZCk7XG59XG5cbi8qKlxuICogQk0yNSBzZWFyY2ggb3ZlciBub3RlIENPTlRFTlQgb25seS5cbiAqIERldGVybWluaXN0aWM6IHRpZXMgYXJlIGJyb2tlbiBieSAoc2NvcmUgZGVzYywgcGF0aCBhc2MpLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2VhcmNoVmF1bHQocXVlcnk6IHN0cmluZywgazogbnVtYmVyLCBpbmRleDogU2VhcmNoSW5kZXgpOiBTZWFyY2hIaXRbXSB7XG4gIGNvbnN0IHRlcm1zID0gdG9rZW5pemUocXVlcnkgfHwgXCJcIik7XG4gIGlmICghdGVybXMubGVuZ3RoIHx8ICFpbmRleC5kb2NzLmxlbmd0aCkgcmV0dXJuIFtdO1xuXG4gIGNvbnN0IHNjb3JlcyA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG4gIGNvbnN0IG1hdGNoZWRUZXJtcyA9IG5ldyBNYXA8c3RyaW5nLCBzdHJpbmdbXT4oKTtcblxuICBmb3IgKGNvbnN0IGRvYyBvZiBpbmRleC5kb2NzKSB7XG4gICAgbGV0IHNjb3JlID0gMDtcbiAgICBjb25zdCBoaXRUZXJtczogc3RyaW5nW10gPSBbXTtcbiAgICBmb3IgKGNvbnN0IHRlcm0gb2YgdGVybXMpIHtcbiAgICAgIGNvbnN0IHRmID0gZG9jLnRmLmdldCh0ZXJtKTtcbiAgICAgIGlmICghdGYpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgZGVub20gPSB0ZiArIEsxICogKDEgLSBCICsgKEIgKiBkb2MubGVuKSAvIChpbmRleC5hdmdEb2NMZW4gfHwgMSkpO1xuICAgICAgc2NvcmUgKz0gaWRmKHRlcm0sIGluZGV4KSAqICgodGYgKiAoSzEgKyAxKSkgLyBkZW5vbSk7XG4gICAgICBoaXRUZXJtcy5wdXNoKHRlcm0pO1xuICAgIH1cbiAgICBpZiAoc2NvcmUgPiAwKSB7XG4gICAgICBzY29yZXMuc2V0KGRvYy5wYXRoLCBzY29yZSk7XG4gICAgICBtYXRjaGVkVGVybXMuc2V0KGRvYy5wYXRoLCBoaXRUZXJtcyk7XG4gICAgfVxuICB9XG5cbiAgY29uc3QgaGl0czogU2VhcmNoSGl0W10gPSBbXTtcbiAgZm9yIChjb25zdCBbcCwgc2NvcmVdIG9mIHNjb3Jlcykge1xuICAgIGNvbnN0IGRvYyA9IGluZGV4LmJ5UGF0aC5nZXQocCkhO1xuICAgIGhpdHMucHVzaCh7XG4gICAgICB0aXRsZTogZG9jLnRpdGxlLFxuICAgICAgcGF0aDogZG9jLnBhdGgsXG4gICAgICBzbmlwcGV0OiBtYWtlU25pcHBldChkb2MuY29udGVudCwgbWF0Y2hlZFRlcm1zLmdldChwKSB8fCBbXSksXG4gICAgICBzY29yZTogTWF0aC5yb3VuZChzY29yZSAqIDFlNikgLyAxZTYsXG4gICAgfSk7XG4gIH1cblxuICBoaXRzLnNvcnQoKGEsIGIpID0+IChiLnNjb3JlIC0gYS5zY29yZSkgfHwgYS5wYXRoLmxvY2FsZUNvbXBhcmUoYi5wYXRoKSk7XG4gIHJldHVybiBoaXRzLnNsaWNlKDAsIE1hdGgubWF4KDAsIGspKTtcbn1cbiIsICJpbXBvcnQgeyBTZWFyY2hJbmRleCwgYmFzZW5hbWUgfSBmcm9tIFwiLi9zZWFyY2hcIjtcblxuZXhwb3J0IGludGVyZmFjZSBGaW5hbEFuc3dlclBheWxvYWQge1xuICBhbnN3ZXI6IHN0cmluZztcbiAgY2l0YXRpb25zOiBzdHJpbmdbXTtcbiAgZ2Fwczogc3RyaW5nW107XG59XG5cbi8qKiBFeHRyYWN0cyBbW3dpa2lsaW5rc11dIGZyb20gdGhlIGFuc3dlciB0ZXh0LCBpbiBvcmRlciBvZiBhcHBlYXJhbmNlLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGV4dHJhY3RXaWtpbGlua3ModGV4dDogc3RyaW5nKTogc3RyaW5nW10ge1xuICBjb25zdCBvdXQ6IHN0cmluZ1tdID0gW107XG4gIGNvbnN0IHJlID0gL1xcW1xcWyhbXlxcXV0rKVxcXVxcXS9nO1xuICBsZXQgbTogUmVnRXhwRXhlY0FycmF5IHwgbnVsbDtcbiAgd2hpbGUgKChtID0gcmUuZXhlYyh0ZXh0IHx8IFwiXCIpKSAhPT0gbnVsbCkge1xuICAgIGNvbnN0IHJhdyA9IG1bMV0uc3BsaXQoXCJ8XCIpWzBdLnNwbGl0KFwiI1wiKVswXS50cmltKCk7XG4gICAgaWYgKHJhdykgb3V0LnB1c2gocmF3KTtcbiAgfVxuICByZXR1cm4gb3V0O1xufVxuXG4vKipcbiAqIFJlc29sdmVzIGEgY2l0YXRpb24gc3RyaW5nIHRvIGEgY2Fub25pY2FsIHZhdWx0LXJlbGF0aXZlIHBhdGguXG4gKiBBY2NlcHRzIFwiUHJvamVjdHMvQWxwaGEubWRcIiwgXCJQcm9qZWN0cy9BbHBoYVwiIGFuZCBcIkFscGhhXCIuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZXNvbHZlQ2l0YXRpb24oY2l0YXRpb246IHN0cmluZywgaW5kZXg6IFNlYXJjaEluZGV4KTogc3RyaW5nIHwgbnVsbCB7XG4gIGNvbnN0IHJhdyA9IChjaXRhdGlvbiB8fCBcIlwiKS50cmltKCk7XG4gIGlmICghcmF3KSByZXR1cm4gbnVsbDtcbiAgY29uc3Qgbm9FeHQgPSByYXcucmVwbGFjZSgvXFwubWQkL2ksIFwiXCIpO1xuXG4gIGlmIChpbmRleC5ieVBhdGguaGFzKHJhdykpIHJldHVybiByYXc7XG4gIGlmIChpbmRleC5ieVBhdGguaGFzKG5vRXh0KSkgcmV0dXJuIG5vRXh0O1xuICBmb3IgKGNvbnN0IHAgb2YgaW5kZXguYnlQYXRoLmtleXMoKSkge1xuICAgIGlmIChwLnJlcGxhY2UoL1xcLm1kJC9pLCBcIlwiKSA9PT0gbm9FeHQpIHJldHVybiBwO1xuICB9XG4gIGNvbnN0IGJhc2UgPSBiYXNlbmFtZShyYXcpO1xuICBjb25zdCBtYXRjaGVzID0gaW5kZXguZG9jcy5maWx0ZXIoZCA9PiBkLnRpdGxlID09PSBiYXNlKTtcbiAgaWYgKCFyYXcuaW5jbHVkZXMoXCIvXCIpICYmIG1hdGNoZXMubGVuZ3RoID09PSAxKSByZXR1cm4gbWF0Y2hlc1swXS5wYXRoO1xuICByZXR1cm4gbnVsbDtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBDaXRhdGlvblZhbGlkYXRpb24ge1xuICB2YWxpZDogc3RyaW5nW107XG4gIGludmFsaWQ6IHN0cmluZ1tdO1xufVxuXG4vKipcbiAqIFZhbGlkYXRlcyBjaXRhdGlvbnMgYWdhaW5zdCB0aGUgdmF1bHQuIEludmFsaWQgb25lcyBhcmUgZHJvcHBlZCwgdmFsaWQgb25lc1xuICogYXJlIG5vcm1hbGl6ZWQgdG8gY2Fub25pY2FsIHZhdWx0LXJlbGF0aXZlIHBhdGhzIChkZWR1cGxpY2F0ZWQsIG9yZGVyIGtlcHQpLlxuICovXG5leHBvcnQgZnVuY3Rpb24gdmFsaWRhdGVDaXRhdGlvbnMoY2l0YXRpb25zOiBzdHJpbmdbXSwgaW5kZXg6IFNlYXJjaEluZGV4KTogQ2l0YXRpb25WYWxpZGF0aW9uIHtcbiAgY29uc3QgdmFsaWQ6IHN0cmluZ1tdID0gW107XG4gIGNvbnN0IGludmFsaWQ6IHN0cmluZ1tdID0gW107XG4gIGZvciAoY29uc3QgYyBvZiBjaXRhdGlvbnMgfHwgW10pIHtcbiAgICBjb25zdCByZXNvbHZlZCA9IHJlc29sdmVDaXRhdGlvbihjLCBpbmRleCk7XG4gICAgaWYgKCFyZXNvbHZlZCkge1xuICAgICAgaW52YWxpZC5wdXNoKGMpO1xuICAgICAgY29udGludWU7XG4gICAgfVxuICAgIGlmICghdmFsaWQuaW5jbHVkZXMocmVzb2x2ZWQpKSB2YWxpZC5wdXNoKHJlc29sdmVkKTtcbiAgfVxuICByZXR1cm4geyB2YWxpZCwgaW52YWxpZCB9O1xufVxuXG4vKiogTm9ybWFsaXplcyB0aGUgTExNIHBheWxvYWQgaW50byBhIHN0YWJsZSBGaW5hbEFuc3dlclBheWxvYWQgc2hhcGUuICovXG5leHBvcnQgZnVuY3Rpb24gbm9ybWFsaXplRmluYWxQYXlsb2FkKHJhdzogYW55KTogRmluYWxBbnN3ZXJQYXlsb2FkIHtcbiAgY29uc3QgYW5zd2VyID0gdHlwZW9mIHJhdz8uYW5zd2VyID09PSBcInN0cmluZ1wiID8gcmF3LmFuc3dlciA6IHR5cGVvZiByYXc/LnRleHQgPT09IFwic3RyaW5nXCIgPyByYXcudGV4dCA6IFwiXCI7XG4gIGNvbnN0IGNpdGF0aW9ucyA9IEFycmF5LmlzQXJyYXkocmF3Py5jaXRhdGlvbnMpID8gcmF3LmNpdGF0aW9ucy5maWx0ZXIoKGM6IGFueSkgPT4gdHlwZW9mIGMgPT09IFwic3RyaW5nXCIpIDogW107XG4gIGNvbnN0IGdhcHMgPSBBcnJheS5pc0FycmF5KHJhdz8uZ2FwcykgPyByYXcuZ2Fwcy5maWx0ZXIoKGc6IGFueSkgPT4gdHlwZW9mIGcgPT09IFwic3RyaW5nXCIpIDogW107XG4gIHJldHVybiB7IGFuc3dlciwgY2l0YXRpb25zLCBnYXBzIH07XG59XG4iLCAiaW1wb3J0IHsgVmF1bHQgfSBmcm9tIFwiLi4vLi4vdHlwZXMvdmF1bHRcIjtcbmltcG9ydCB7IE5vdGUgfSBmcm9tIFwiLi4vLi4vdHlwZXMvbm90ZVwiO1xuaW1wb3J0IHsgU2VhcmNoSW5kZXgsIGJhc2VuYW1lIH0gZnJvbSBcIi4vc2VhcmNoXCI7XG5cbi8qKlxuICogUmVzb2x2ZXMgYSBub3RlIHJlZmVyZW5jZSB0byBpdHMgdmF1bHQtcmVsYXRpdmUgcGF0aC5cbiAqIEFjY2VwdHMgYSBmdWxsIHBhdGggKFwiUHJvamVjdHMvQWxwaGEubWRcIiwgXCJQcm9qZWN0cy9BbHBoYVwiKSBvciBhIGJhcmVcbiAqIGJhc2VuYW1lIChcIkFscGhhXCIpLiBUaHJvd3Mgd2hlbiBub3RoaW5nIG1hdGNoZXMuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZXNvbHZlTm90ZVBhdGgodGl0bGU6IHN0cmluZywgaW5kZXg6IFNlYXJjaEluZGV4KTogc3RyaW5nIHtcbiAgY29uc3QgcmF3ID0gKHRpdGxlIHx8IFwiXCIpLnRyaW0oKTtcbiAgaWYgKCFyYXcpIHRocm93IG5ldyBFcnJvcihcIk5vdGUgbm90IGZvdW5kOiAoZW1wdHkgdGl0bGUpXCIpO1xuXG4gIGNvbnN0IGNhbmRpZGF0ZXMgPSBbcmF3LCByYXcucmVwbGFjZSgvXFwubWQkL2ksIFwiXCIpXTtcblxuICBmb3IgKGNvbnN0IGMgb2YgY2FuZGlkYXRlcykge1xuICAgIGlmIChpbmRleC5ieVBhdGguaGFzKGMpKSByZXR1cm4gYztcbiAgfVxuICBmb3IgKGNvbnN0IGMgb2YgY2FuZGlkYXRlcykge1xuICAgIGNvbnN0IG5vcm0gPSBjLnJlcGxhY2UoL1xcLm1kJC9pLCBcIlwiKTtcbiAgICBpZiAoaW5kZXguYnlQYXRoLmhhcyhub3JtKSkgcmV0dXJuIG5vcm07XG4gICAgLy8gcGF0aCB3aXRob3V0IGV4dGVuc2lvblxuICAgIGZvciAoY29uc3QgcCBvZiBpbmRleC5ieVBhdGgua2V5cygpKSB7XG4gICAgICBpZiAocC5yZXBsYWNlKC9cXC5tZCQvaSwgXCJcIikgPT09IG5vcm0pIHJldHVybiBwO1xuICAgIH1cbiAgfVxuICBjb25zdCBiYXNlID0gYmFzZW5hbWUocmF3KTtcbiAgY29uc3QgbWF0Y2hlcyA9IGluZGV4LmRvY3MuZmlsdGVyKGQgPT4gZC50aXRsZSA9PT0gYmFzZSk7XG4gIGlmICghcmF3LmluY2x1ZGVzKFwiL1wiKSAmJiBtYXRjaGVzLmxlbmd0aCA9PT0gMSkgcmV0dXJuIG1hdGNoZXNbMF0ucGF0aDtcblxuICB0aHJvdyBuZXcgRXJyb3IoYE5vdGUgbm90IGZvdW5kOiAke3Jhd31gKTtcbn1cblxuLyoqXG4gKiBSZWFkcyBhIG5vdGUgZnJvbSB0aGUgdmF1bHQgYnkgdGl0bGUgKGV4YWN0IGJhc2VuYW1lIG1hdGNoKS5cbiAqIFRocm93cyBgTm90ZSBub3QgZm91bmQ6IC4uLmAgd2hlbiB0aGUgdGl0bGUgY2Fubm90IGJlIHJlc29sdmVkIFx1MjAxNCB0aGUgZW5naW5lXG4gKiBkZWNpZGVzIGhvdyB0byByZWNvdmVyIGZyb20gdGhhdC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlYWROb3RlKHRpdGxlOiBzdHJpbmcsIHZhdWx0OiBWYXVsdCwgaW5kZXg6IFNlYXJjaEluZGV4KTogUHJvbWlzZTxOb3RlPiB7XG4gIGNvbnN0IHBhdGggPSByZXNvbHZlTm90ZVBhdGgodGl0bGUsIGluZGV4KTtcbiAgcmV0dXJuIHZhdWx0LnJlYWROb3RlKHsgcGF0aCB9KTtcbn1cbiIsICJpbXBvcnQgeyBSZXNlYXJjaEFuc3dlciwgUmVzZWFyY2hEZXBzLCBSZXNlYXJjaFRyYWNlU3RlcCB9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHsgYmlsbGVkLGdldFByaWNpbmdGb3IgfSBmcm9tICcuLi9tZXRyaWNzL2Nvc3QnO1xuaW1wb3J0IHsgbG9hZFByb21wdCwgcGFyc2VBZ2VudEpzb24gfSBmcm9tICcuLi9hZ2VudHMvcGFyc2VKc29uJztcbmltcG9ydCB7IEZpbmFsQW5zd2VyUGF5bG9hZCwgbm9ybWFsaXplRmluYWxQYXlsb2FkLCB2YWxpZGF0ZUNpdGF0aW9ucywgZXh0cmFjdFdpa2lsaW5rcyB9IGZyb20gJy4vdG9vbHMvYW5zd2VyJztcbmltcG9ydCB7IHNlYXJjaFZhdWx0IH0gZnJvbSAnLi90b29scy9zZWFyY2gnO1xuaW1wb3J0IHsgcmVzb2x2ZU5vdGVQYXRoIH0gZnJvbSAnLi90b29scy9yZWFkJztcblxuZXhwb3J0IGludGVyZmFjZSBFdmlkZW5jZSB7IHBhdGg6IHN0cmluZzsgZXhjZXJwdDogc3RyaW5nOyB2aWE6IHN0cmluZzsgcGFyZW50Pzogc3RyaW5nOyBhZ2VudDogc3RyaW5nOyB9XG5leHBvcnQgY2xhc3MgUmVzZWFyY2hTZXNzaW9uIHtcbiAgcmVhZG9ubHkgc3RhcnRlZCA9IHBlcmZvcm1hbmNlLm5vdygpO1xuICByZWFkb25seSBzdGVwczogUmVzZWFyY2hUcmFjZVN0ZXBbXSA9IFtdO1xuICByZWFkb25seSBldmlkZW5jZTogRXZpZGVuY2VbXSA9IFtdO1xuICBjYWxscyA9IDA7IGlucHV0ID0gMDsgb3V0cHV0ID0gMDsgY29zdCA9IDA7IGZhaWxlZENhbGxzID0gMDtcbiAgcHJpdmF0ZSByZXNlcnZlZElucHV0ID0gMDsgcHJpdmF0ZSByZXNlcnZlZE91dHB1dCA9IDA7IHByaXZhdGUgcmVzZXJ2ZWRDb3N0ID0gMDtcbiAgcHJpdmF0ZSBwcmljaW5nO1xuICBjb25zdHJ1Y3RvcihyZWFkb25seSBkZXBzOiBSZXNlYXJjaERlcHMsIHJlYWRvbmx5IGlkOiBzdHJpbmcsIHJlYWRvbmx5IHF1ZXN0aW9uSWQ6IHN0cmluZykge1xuICAgIHRoaXMucHJpY2luZyA9IGdldFByaWNpbmdGb3IoZGVwcy5jb25maWcubW9kZWwpO1xuICB9XG4gIGxvZyh0eXBlOiBSZXNlYXJjaFRyYWNlU3RlcFsndHlwZSddLCBjb250ZW50OiBzdHJpbmcsIGV4dHJhOiBQYXJ0aWFsPFJlc2VhcmNoVHJhY2VTdGVwPiA9IHt9KSB7XG4gICAgdGhpcy5zdGVwcy5wdXNoKHtzdGVwSW5kZXg6IHRoaXMuc3RlcHMubGVuZ3RoLCB0eXBlLCBjb250ZW50LCAuLi5leHRyYX0pO1xuICB9XG4gIGdldCByZW1haW5pbmdDYWxscygpIHsgcmV0dXJuIHRoaXMuZGVwcy5idWRnZXQubWF4TGxtQ2FsbHMgLSB0aGlzLmNhbGxzOyB9XG4gIG1ldGVyKCkge1xuICAgIHJldHVybiB7aW5wdXRUb2tlbnM6dGhpcy5pbnB1dCxvdXRwdXRUb2tlbnM6dGhpcy5vdXRwdXQsY29zdFVzZDp0aGlzLmNvc3Qsd2FsbENsb2NrTXM6TWF0aC5yb3VuZChwZXJmb3JtYW5jZS5ub3coKS10aGlzLnN0YXJ0ZWQpLGxsbUNhbGxzOnRoaXMuY2FsbHMsZmFpbGVkQ2FsbHM6dGhpcy5mYWlsZWRDYWxsc307XG4gIH1cbiAgYXN5bmMgY2FsbChhZ2VudDogc3RyaW5nLCBwcm9tcHQ6IHN0cmluZywgdXNlcjogc3RyaW5nKTogUHJvbWlzZTxhbnkgfCBudWxsPiB7XG4gICAgY29uc3Qgc3lzdGVtID0gbG9hZFByb21wdChwcm9tcHQpO1xuICAgIGlmICghc3lzdGVtKSB0aHJvdyBuZXcgRXJyb3IoYE1pc3NpbmcgcHJvbXB0OiAke3Byb21wdH1gKTtcbiAgICBjb25zdCBiID0gdGhpcy5kZXBzLmJ1ZGdldDtcbiAgICAvLyBDb25zZXJ2YXRpdmUgVVRGLTggYnl0ZSBlc3RpbWF0ZSwgbm90IGEgcHJvdmlkZXIgdG9rZW5pemVyIG9yIGEgYmlsbGluZyBndWFyYW50ZWUuXG4gICAgY29uc3QgZXN0aW1hdGUgPSBuZXcgVGV4dEVuY29kZXIoKS5lbmNvZGUoc3lzdGVtICsgdXNlcikubGVuZ3RoICsgMTI4O1xuICAgIGNvbnN0IG1heE91dCA9IE1hdGgubWluKHRoaXMuZGVwcy5jb25maWcubWF4VG9rZW5zUGVyQ2FsbCwgKGIubWF4T3V0cHV0VG9rZW5zID8/IEluZmluaXR5KSAtIHRoaXMub3V0cHV0IC0gdGhpcy5yZXNlcnZlZE91dHB1dCk7XG4gICAgY29uc3QgcmVzZXJ2ZSA9IChlc3RpbWF0ZSAqIHRoaXMucHJpY2luZy5pbnB1dFBlcjFNICsgbWF4T3V0ICogdGhpcy5wcmljaW5nLm91dHB1dFBlcjFNKSAvIDFlNjtcbiAgICBpZiAodGhpcy5yZW1haW5pbmdDYWxscyA8PSAwIHx8IG1heE91dCA8IDEgfHwgdGhpcy5pbnB1dCArIHRoaXMucmVzZXJ2ZWRJbnB1dCArIGVzdGltYXRlID4gKGIubWF4SW5wdXRUb2tlbnMgPz8gSW5maW5pdHkpIHx8IHRoaXMuY29zdCArIHRoaXMucmVzZXJ2ZWRDb3N0ICsgcmVzZXJ2ZSA+IGIubWF4VXNkIHx8IHBlcmZvcm1hbmNlLm5vdygpIC0gdGhpcy5zdGFydGVkID49IChiLm1heFdhbGxDbG9ja01zID8/IEluZmluaXR5KSkge1xuICAgICAgdGhpcy5sb2coJ29ic2VydmF0aW9uJywgJ0J1ZGdldCBhZG1pc3Npb24gZGVuaWVkJywge2FnZW50fSk7IHJldHVybiBudWxsO1xuICAgIH1cbiAgICB0aGlzLmNhbGxzKys7IHRoaXMucmVzZXJ2ZWRJbnB1dCArPSBlc3RpbWF0ZTsgdGhpcy5yZXNlcnZlZE91dHB1dCArPSBtYXhPdXQ7IHRoaXMucmVzZXJ2ZWRDb3N0ICs9IHJlc2VydmU7XG4gICAgY29uc3Qgc3RhcnQgPSBwZXJmb3JtYW5jZS5ub3coKTtcbiAgICB0cnkge1xuICAgICAgY29uc3QgcmVzID0gYXdhaXQgdGhpcy5kZXBzLmxsbS5jb21wbGV0ZShzeXN0ZW0sIHVzZXIsIHthZ2VudCxwcm9tcHQsbW9kZWw6IHRoaXMuZGVwcy5jb25maWcubW9kZWwsIG1heFRva2VuczogbWF4T3V0LCB0ZW1wZXJhdHVyZTogMH0pO1xuICAgICAgY29uc3QgdSA9IHJlcy51c2FnZTtcbiAgICAgIHRoaXMuaW5wdXQgKz0gdS5pbnB1dFRva2VuczsgdGhpcy5vdXRwdXQgKz0gdS5vdXRwdXRUb2tlbnM7XG4gICAgICBjb25zdCBjb3N0VXNkPWJpbGxlZCh0aGlzLmRlcHMuY29uZmlnLm1vZGVsLHUpOyB0aGlzLmNvc3QrPWNvc3RVc2Q7XG4gICAgICBjb25zdCBzdGF0cz17YWdlbnQsdXNhZ2U6dSxjb3N0VXNkLHdhbGxDbG9ja01zOnBlcmZvcm1hbmNlLm5vdygpLXN0YXJ0LGRlY2lzaW9uOnJlcy5kZWNpc2lvbn07XG4gICAgICBpZih0aGlzLmRlcHMuY29uZmlnLm1vZGVsPT09J2RlZXBzZWVrLWZsYXNoJyAmJiB1LmFjdHVhbE1vZGVsIT09J2RlZXBzZWVrLWZsYXNoJyl7XG4gICAgICAgIHRoaXMuZmFpbGVkQ2FsbHMrKzt0aGlzLmxvZygnb2JzZXJ2YXRpb24nLCdVbmV4cGVjdGVkIHByb3ZpZGVyIG1vZGVsJyxzdGF0cyk7cmV0dXJuIG51bGw7XG4gICAgICB9XG4gICAgICB0aGlzLmRlcHMubWV0cmljcy5yZWNvcmQoYHJlc2VhcmNoOiR7dGhpcy5xdWVzdGlvbklkfWAsIHRoaXMuaWQsIHN0YXJ0LCB1LCB7cXVhbGl0eTondW5rbm93bid9KTtcbiAgICAgIGNvbnN0IHBhcnNlZCA9IHBhcnNlQWdlbnRKc29uKHJlcy50ZXh0KTtcbiAgICAgIGlmICghcGFyc2VkLm9rKSB7IHRoaXMubG9nKCdvYnNlcnZhdGlvbicsIGBQYXJzZSBlcnJvcjogJHtwYXJzZWQuZXJyb3J9YCwgc3RhdHMpOyByZXR1cm4gdW5kZWZpbmVkOyB9XG4gICAgICB0aGlzLmxvZygnbWVzc2FnZScsIGBSZXNwb25zZSBmcm9tICR7YWdlbnR9YCwgey4uLnN0YXRzLCB0b29sT3V0cHV0OiBwYXJzZWQuZGF0YX0pO1xuICAgICAgcmV0dXJuIHBhcnNlZC5kYXRhO1xuICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgIHRoaXMuZmFpbGVkQ2FsbHMrKzsgdGhpcy5sb2coJ29ic2VydmF0aW9uJywgYExMTSBjYWxsIGZhaWxlZDogJHtTdHJpbmcoZSl9YCwge2FnZW50LHdhbGxDbG9ja01zOnBlcmZvcm1hbmNlLm5vdygpLXN0YXJ0fSk7IHJldHVybiBudWxsO1xuICAgIH0gZmluYWxseSB7IHRoaXMucmVzZXJ2ZWRJbnB1dCAtPSBlc3RpbWF0ZTsgdGhpcy5yZXNlcnZlZE91dHB1dCAtPSBtYXhPdXQ7IHRoaXMucmVzZXJ2ZWRDb3N0IC09IHJlc2VydmU7IH1cbiAgfVxuICBzZWFyY2gocXVlcnk6IHN0cmluZywgYWdlbnQ6IHN0cmluZywgayA9IDUsIHBhcmVudD86IHN0cmluZyk6IHN0cmluZyB7XG4gICAgY29uc3QgaGl0cyA9IHNlYXJjaFZhdWx0KHF1ZXJ5LCBrLCB0aGlzLmRlcHMuc2VhcmNoSW5kZXgpO1xuICAgIGZvciAoY29uc3QgaCBvZiBoaXRzKSB0aGlzLmFkZCh7cGF0aDpoLnBhdGgsIGV4Y2VycHQ6aC5zbmlwcGV0LCB2aWE6cXVlcnksIHBhcmVudCwgYWdlbnR9KTtcbiAgICBjb25zdCByZXN1bHQgPSBoaXRzLmxlbmd0aCA/IEpTT04uc3RyaW5naWZ5KGhpdHMubWFwKGg9Pih7dGl0bGU6aC5wYXRoLHNuaXBwZXQ6aC5zbmlwcGV0LHNjb3JlOmguc2NvcmV9KSkpIDogJ05vIHJlc3VsdHMuJztcbiAgICB0aGlzLmxvZygnYWN0aW9uJywgYHNlYXJjaCgke3F1ZXJ5fSlgLCB7YWdlbnQsIHRvb2w6J3NlYXJjaCcsIHRvb2xJbnB1dDpxdWVyeX0pO1xuICAgIHRoaXMubG9nKCdvYnNlcnZhdGlvbicsIHJlc3VsdCwge2FnZW50LCB0b29sOidzZWFyY2gnLCB0b29sT3V0cHV0OntoaXRzOiBoaXRzLm1hcChoPT5oLnBhdGgpLCBwYXJlbnR9fSk7XG4gICAgcmV0dXJuIHJlc3VsdDtcbiAgfVxuICByZWFkKHJhdzogc3RyaW5nLCBhZ2VudDogc3RyaW5nLCBwYXJlbnQ/OiBzdHJpbmcpOiBzdHJpbmcge1xuICAgIHRoaXMubG9nKCdhY3Rpb24nLCBgcmVhZCgke3Jhd30pYCwge2FnZW50LCB0b29sOidyZWFkJywgdG9vbElucHV0OnJhd30pO1xuICAgIGxldCByZXN1bHQ6IHN0cmluZztcbiAgICB0cnkge1xuICAgICAgY29uc3QgbWF0Y2g9L14oLiopQChbMC05XSspJC8uZXhlYyhyYXcpOyBjb25zdCBvZmZzZXQ9bWF0Y2g/TnVtYmVyKG1hdGNoWzJdKTowO1xuICAgICAgY29uc3QgcGF0aCA9IHJlc29sdmVOb3RlUGF0aChtYXRjaD9tYXRjaFsxXTpyYXcsIHRoaXMuZGVwcy5zZWFyY2hJbmRleCk7XG4gICAgICAvLyBPbmx5IGluZGV4ZWQgc25hcHNob3QgY29udGVudCwgbmV2ZXIgYXJiaXRyYXJ5IGZpbGVzeXN0ZW0gcGF0aHMuXG4gICAgICByZXN1bHQgPSB0aGlzLmRlcHMuc2VhcmNoSW5kZXguYnlQYXRoLmdldChwYXRoKSEuY29udGVudC5zbGljZShvZmZzZXQsIG9mZnNldCsyMDAwKTtcbiAgICAgIHRoaXMuYWRkKHtwYXRoLCBleGNlcnB0OnJlc3VsdCwgdmlhOm9mZnNldD8ncmVhZEAnK29mZnNldDoncmVhZCcsIHBhcmVudCwgYWdlbnR9KTtcbiAgICAgIHRoaXMubG9nKCdvYnNlcnZhdGlvbicsIHJlc3VsdCwge2FnZW50LCB0b29sOidyZWFkJywgdG9vbE91dHB1dDp7cGF0aCxwYXJlbnQsb2Zmc2V0fX0pO1xuICAgIH0gY2F0Y2ggeyByZXN1bHQgPSBgTm90ZSBub3QgZm91bmQ6ICR7cmF3fWA7IHRoaXMubG9nKCdvYnNlcnZhdGlvbicscmVzdWx0LHthZ2VudCx0b29sOidyZWFkJ30pOyB9XG4gICAgcmV0dXJuIHJlc3VsdDtcbiAgfVxuICBhZGQoZTogRXZpZGVuY2UpIHsgaWYgKCF0aGlzLmV2aWRlbmNlLnNvbWUoeD0+eC5wYXRoPT09ZS5wYXRoICYmIHguZXhjZXJwdD09PWUuZXhjZXJwdCAmJiB4LmFnZW50PT09ZS5hZ2VudCkpIHRoaXMuZXZpZGVuY2UucHVzaChlKTsgfVxuICBmaW5pc2gocmF3OiBGaW5hbEFuc3dlclBheWxvYWQsIHN0YXR1czogUmVzZWFyY2hBbnN3ZXJbJ3N0YXR1cyddID0gJ2NvbXBsZXRlZCcsIGFsbG93ZWQgPSB0aGlzLmV2aWRlbmNlKTogUmVzZWFyY2hBbnN3ZXIge1xuICAgIGNvbnN0IHt2YWxpZCxpbnZhbGlkfSA9IHZhbGlkYXRlQ2l0YXRpb25zKFsuLi5uZXcgU2V0KFsuLi5yYXcuY2l0YXRpb25zLC4uLmV4dHJhY3RXaWtpbGlua3MocmF3LmFuc3dlcildKV0sIHRoaXMuZGVwcy5zZWFyY2hJbmRleCk7XG4gICAgY29uc3QgcGF0aHMgPSBuZXcgU2V0KGFsbG93ZWQubWFwKGU9PmUucGF0aCkpO1xuICAgIGNvbnN0IGNpdGF0aW9ucyA9IHZhbGlkLmZpbHRlcihwPT5wYXRocy5oYXMocCkpO1xuICAgIGludmFsaWQucHVzaCguLi52YWxpZC5maWx0ZXIocD0+IXBhdGhzLmhhcyhwKSkpO1xuICAgIGlmIChpbnZhbGlkLmxlbmd0aCAmJiBzdGF0dXM9PT0nY29tcGxldGVkJykgc3RhdHVzPSd1bnZlcmlmaWVkJztcbiAgICB0aGlzLmxvZygnZmluYWwnLHJhdy5hbnN3ZXIse3Rvb2xPdXRwdXQ6e2NpdGF0aW9ucyxpbnZhbGlkQ2l0YXRpb25zOmludmFsaWQsZ2FwczpyYXcuZ2FwcyxsbG1DYWxsczp0aGlzLmNhbGxzLGZvcmNlZF9maW5pc2g6c3RhdHVzIT09J2NvbXBsZXRlZCcsc3RhdHVzfX0pO1xuICAgIHJldHVybiB7dGV4dDpyYXcuYW5zd2VyLGNpdGF0aW9ucyxnYXBzOnJhdy5nYXBzLHRyYWNlOntzdGVwczp0aGlzLnN0ZXBzfSxldmlkZW5jZTpbLi4uYWxsb3dlZF0sc3RhdHVzLHVzYWdlOntpbnB1dFRva2Vuczp0aGlzLmlucHV0LG91dHB1dFRva2Vuczp0aGlzLm91dHB1dCxjb3N0VXNkOnRoaXMuY29zdCx3YWxsQ2xvY2tNczpNYXRoLnJvdW5kKHBlcmZvcm1hbmNlLm5vdygpLXRoaXMuc3RhcnRlZCksbGxtQ2FsbHM6dGhpcy5jYWxscyxmYWlsZWRDYWxsczp0aGlzLmZhaWxlZENhbGxzfX07XG4gIH1cbn1cbmV4cG9ydCBmdW5jdGlvbiBwYXlsb2FkKGRhdGE6YW55KTogRmluYWxBbnN3ZXJQYXlsb2FkIHsgcmV0dXJuIG5vcm1hbGl6ZUZpbmFsUGF5bG9hZChkYXRhPy5maW5hbEFuc3dlciA/PyBkYXRhKTsgfVxuZXhwb3J0IGNvbnN0IGluY29tcGxldGUgPSAocmVhc29uOnN0cmluZyk6RmluYWxBbnN3ZXJQYXlsb2FkID0+ICh7YW5zd2VyOidcdTA0MURcdTA0MzVcdTA0MzRcdTA0M0VcdTA0NDFcdTA0NDJcdTA0MzBcdTA0NDJcdTA0M0VcdTA0NDdcdTA0M0RcdTA0M0UgXHUwNDNGXHUwNDQwXHUwNDNFXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDM1XHUwNDNEXHUwNDNEXHUwNDRCXHUwNDQ1IFx1MDQzNFx1MDQzMFx1MDQzRFx1MDQzRFx1MDQ0Qlx1MDQ0NSBcdTA0MzRcdTA0M0JcdTA0NEYgXHUwNDM3XHUwNDMwXHUwNDMyXHUwNDM1XHUwNDQwXHUwNDQ4XHUwNDM1XHUwNDNEXHUwNDM4XHUwNDRGIFx1MDQzRVx1MDQ0Mlx1MDQzMlx1MDQzNVx1MDQ0Mlx1MDQzMC4nLGNpdGF0aW9uczpbXSxnYXBzOltyZWFzb25dfSk7XG4iLCAiaW1wb3J0IHsgUmVzZWFyY2hEZXBzLCBSZXNlYXJjaEVuZ2luZSwgUmVzZWFyY2hRdWVzdGlvbiB9IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7IFJlc2VhcmNoU2Vzc2lvbiwgcGF5bG9hZCwgaW5jb21wbGV0ZSB9IGZyb20gJy4uL3Nlc3Npb24nO1xuaW1wb3J0IHsgc2VhcmNoVmF1bHQgfSBmcm9tICcuLi90b29scy9zZWFyY2gnO1xuZXhwb3J0IGNsYXNzIEJhc2VsaW5lRW5naW5lIGltcGxlbWVudHMgUmVzZWFyY2hFbmdpbmUge1xuICByZWFkb25seSBpZCA9ICdiYXNlbGluZSc7XG4gIGFzeW5jIHNvbHZlKHF1ZXN0aW9uOiBSZXNlYXJjaFF1ZXN0aW9uLCBkZXBzOiBSZXNlYXJjaERlcHMpIHtcbiAgICBjb25zdCBzID0gbmV3IFJlc2VhcmNoU2Vzc2lvbihkZXBzLHRoaXMuaWQscXVlc3Rpb24uaWQpO1xuICAgIGNvbnN0IGhpdHMgPSBzZWFyY2hWYXVsdChxdWVzdGlvbi50ZXh0LDEwLGRlcHMuc2VhcmNoSW5kZXgpO1xuICAgIGNvbnN0IG5vdGVzID0gaGl0cy5tYXAoaD0+KHtwYXRoOmgucGF0aCxjb250ZW50OnMucmVhZChoLnBhdGgsJ2Jhc2VsaW5lJyl9KSk7XG4gICAgY29uc3QgdXNlciA9IGBRVUVTVElPTjogJHtxdWVzdGlvbi50ZXh0fVxcblxcbk5PVEVTICgke25vdGVzLmxlbmd0aH0pOlxcbmArbm90ZXMubWFwKChuLGkpPT5gWyR7aSsxfV0gdGl0bGU6ICR7bi5wYXRofVxcbmNvbnRlbnQ6ICR7bi5jb250ZW50fWApLmpvaW4oJ1xcblxcbicpO1xuICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBzLmNhbGwoJ2Jhc2VsaW5lJywncmVzZWFyY2gvYmFzZWxpbmUuc3lzdGVtLm1kJyx1c2VyKTtcbiAgICBjb25zdCBwID0gcGF5bG9hZChkYXRhKTtcbiAgICBjb25zdCBhID0gcy5maW5pc2gocC5hbnN3ZXI/cDppbmNvbXBsZXRlKCdObyB2YWxpZCBmaW5hbCBhbnN3ZXInKSxwLmFuc3dlcj8nY29tcGxldGVkJzonaW5jb21wbGV0ZScpO1xuICAgIGEudHJhY2Uuc3RlcHNbYS50cmFjZS5zdGVwcy5sZW5ndGgtMV0udG9vbE91dHB1dC5yZXRyaWV2YWxIaXRzPWhpdHMubWFwKGg9Pih7cGF0aDpoLnBhdGgsc2NvcmU6aC5zY29yZX0pKTtcbiAgICByZXR1cm4gYTtcbiAgfVxufVxuIiwgImltcG9ydCB7IFJlc2VhcmNoRGVwcywgUmVzZWFyY2hFbmdpbmUsIFJlc2VhcmNoUXVlc3Rpb24gfSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQgeyBFdmlkZW5jZSwgUmVzZWFyY2hTZXNzaW9uLCBpbmNvbXBsZXRlLCBwYXlsb2FkIH0gZnJvbSAnLi4vc2Vzc2lvbic7XG5pbXBvcnQgeyBGaW5hbEFuc3dlclBheWxvYWQgfSBmcm9tICcuLi90b29scy9hbnN3ZXInO1xuXG4vKiogUmV1c2FibGUgcmVzZWFyY2hlci4gRWFjaCBicmFuY2ggaGFzIHByaXZhdGUgaGlzdG9yeTsgc2hhcmVkIHNlc3Npb24gb25seSB0cmFja3MgcmVzb3VyY2VzIGFuZCB0cmFjZS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiByZXNlYXJjaChzOiBSZXNlYXJjaFNlc3Npb24sIHF1ZXN0aW9uOiBzdHJpbmcsIGFnZW50OiBzdHJpbmcsIG1heENhbGxzOiBudW1iZXIsIGZlZWRiYWNrID0gJycsIHByZXZpb3VzOiBFdmlkZW5jZVtdID0gW10pOiBQcm9taXNlPEZpbmFsQW5zd2VyUGF5bG9hZCB8IG51bGw+IHtcbiAgY29uc3QgaGlzdG9yeTogc3RyaW5nW10gPSBbXTtcbiAgY29uc3Qgc2VhcmNoZXMgPSBuZXcgU2V0PHN0cmluZz4oKTsgY29uc3QgcmVhZHMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgbGV0IHBhcmVudDogc3RyaW5nIHwgdW5kZWZpbmVkO1xuICBjb25zdCBjb250ZXh0ID0gKCkgPT4gYFFVRVNUSU9OOiAke3F1ZXN0aW9ufVxcbiR7ZmVlZGJhY2sgPyBgRkVFREJBQ0s6ICR7ZmVlZGJhY2t9XFxuYCA6ICcnfSR7cHJldmlvdXMubGVuZ3RoID8gYFBSSU9SIEVWSURFTkNFOiAke0pTT04uc3RyaW5naWZ5KHByZXZpb3VzKX1cXG5gIDogJyd9XFxuSElTVE9SWTpcXG4ke2hpc3Rvcnkuam9pbignXFxuXFxuJyl9XFxuUmVzcG9uZCB3aXRoIHRoZSBuZXh0IEpTT04gc3RlcC5gO1xuICBmb3IobGV0IGk9MDtpPG1heENhbGxzICYmIHMucmVtYWluaW5nQ2FsbHM+MDtpKyspIHtcbiAgICBjb25zdCBzeW50aGVzaXMgPSBpPT09bWF4Q2FsbHMtMSB8fCBzLnJlbWFpbmluZ0NhbGxzPT09MTtcbiAgICBjb25zdCBkYXRhID0gYXdhaXQgcy5jYWxsKGFnZW50LHN5bnRoZXNpcz8ncmVzZWFyY2gvcmVhY3Quc3ludGhlc2lzLnN5c3RlbS5tZCc6J3Jlc2VhcmNoL3JlYWN0LnN5c3RlbS5tZCcsY29udGV4dCgpKTtcbiAgICBpZihkYXRhPT09bnVsbCkgYnJlYWs7XG4gICAgaWYoZGF0YT09PXVuZGVmaW5lZCkge2hpc3RvcnkucHVzaCgnUGFyc2UgZXJyb3I6IHJldHJ5IHdpdGggdmFsaWQgSlNPTi4nKTtjb250aW51ZTt9XG4gICAgaWYoc3ludGhlc2lzIHx8IGRhdGEuYWN0aW9uPT09J2ZpbmlzaCcpIHsgY29uc3QgcD1wYXlsb2FkKGRhdGEpOyByZXR1cm4gcC5hbnN3ZXI/cDpudWxsOyB9XG4gICAgY29uc3QgYWN0aW9uID0gU3RyaW5nKGRhdGEuYWN0aW9uPz8nJyk7IGNvbnN0IGlucHV0PVN0cmluZyhkYXRhLmFjdGlvbklucHV0Pz8nJykudHJpbSgpO1xuICAgIHMubG9nKCd0aG91Z2h0JyxTdHJpbmcoZGF0YS50aG91Z2h0Pz8nJykse2FnZW50fSk7XG4gICAgbGV0IG9ic2VydmF0aW9uOnN0cmluZztcbiAgICBpZihhY3Rpb249PT0nc2VhcmNoJykge1xuICAgICAgaWYoIWlucHV0KSBvYnNlcnZhdGlvbj0nRW1wdHkgcXVlcnknO1xuICAgICAgZWxzZSBpZihzZWFyY2hlcy5oYXMoaW5wdXQudG9Mb3dlckNhc2UoKSkpIG9ic2VydmF0aW9uPWBTZWFyY2ggcXVlcnkgXCIke2lucHV0fVwiIHdhcyBhbHJlYWR5IHVzZWRgO1xuICAgICAgZWxzZSB7c2VhcmNoZXMuYWRkKGlucHV0LnRvTG93ZXJDYXNlKCkpOyBvYnNlcnZhdGlvbj1zLnNlYXJjaChpbnB1dCxhZ2VudCw1LHBhcmVudCk7fVxuICAgIH0gZWxzZSBpZihhY3Rpb249PT0ncmVhZCcpIHtcbiAgICAgIGlmKHJlYWRzLmhhcyhpbnB1dCkpIG9ic2VydmF0aW9uPSdOb3RlIGFscmVhZHkgcmVhZDsgdXNlIHByZXZpb3VzIG9ic2VydmF0aW9uLic7XG4gICAgICBlbHNlIHtyZWFkcy5hZGQoaW5wdXQpOyBvYnNlcnZhdGlvbj1zLnJlYWQoaW5wdXQsYWdlbnQscGFyZW50KTsgaWYoIW9ic2VydmF0aW9uLnN0YXJ0c1dpdGgoJ05vdGUgbm90IGZvdW5kOicpKSBwYXJlbnQ9aW5wdXQ7fVxuICAgIH0gZWxzZSBvYnNlcnZhdGlvbj0nVW5rbm93biBhY3Rpb247IHVzZSBzZWFyY2gsIHJlYWQgb3IgZmluaXNoLic7XG4gICAgaWYoKGFjdGlvbj09PSdzZWFyY2gnICYmICghaW5wdXQgfHwgb2JzZXJ2YXRpb24uaW5jbHVkZXMoJ2FscmVhZHkgdXNlZCcpKSkgfHwgKGFjdGlvbj09PSdyZWFkJyAmJiBvYnNlcnZhdGlvbi5zdGFydHNXaXRoKCdOb3RlIGFscmVhZHknKSkgfHwgIVsnc2VhcmNoJywncmVhZCddLmluY2x1ZGVzKGFjdGlvbikpIHMubG9nKCdvYnNlcnZhdGlvbicsb2JzZXJ2YXRpb24se2FnZW50fSk7XG4gICAgaGlzdG9yeS5wdXNoKGBUaG91Z2h0OiAke1N0cmluZyhkYXRhLnRob3VnaHQ/PycnKX1cXG5BY3Rpb246ICR7YWN0aW9ufSgke2lucHV0fSlcXG5PYnNlcnZhdGlvbjogJHtvYnNlcnZhdGlvbn1gKTtcbiAgfVxuICByZXR1cm4gbnVsbDtcbn1cbmV4cG9ydCBjbGFzcyBSZUFjdEVuZ2luZSBpbXBsZW1lbnRzIFJlc2VhcmNoRW5naW5lIHtcbiAgcmVhZG9ubHkgaWQ9J3JlYWN0JztcbiAgYXN5bmMgc29sdmUocXVlc3Rpb246UmVzZWFyY2hRdWVzdGlvbixkZXBzOlJlc2VhcmNoRGVwcykge1xuICAgIGNvbnN0IHM9bmV3IFJlc2VhcmNoU2Vzc2lvbihkZXBzLHRoaXMuaWQscXVlc3Rpb24uaWQpO1xuICAgIGNvbnN0IGRyYWZ0PWF3YWl0IHJlc2VhcmNoKHMscXVlc3Rpb24udGV4dCwncmVzZWFyY2hlcicsTWF0aC5taW4oZGVwcy5jb25maWcubWF4U3RlcHM/P2RlcHMuYnVkZ2V0Lm1heExsbUNhbGxzLGRlcHMuYnVkZ2V0Lm1heExsbUNhbGxzKSk7XG4gICAgcmV0dXJuIHMuZmluaXNoKGRyYWZ0Pz9pbmNvbXBsZXRlKCdSZXNlYXJjaCBsaW1pdCBvciBpbnZhbGlkIHJlc3BvbnNlJyksZHJhZnQ/J2NvbXBsZXRlZCc6J2luY29tcGxldGUnKTtcbiAgfVxufVxuIiwgImltcG9ydCB7IFJlc2VhcmNoU2Vzc2lvbiB9IGZyb20gJy4uL3Nlc3Npb24nO1xuaW1wb3J0IHsgRmluYWxBbnN3ZXJQYXlsb2FkIH0gZnJvbSAnLi4vdG9vbHMvYW5zd2VyJztcbmV4cG9ydCBpbnRlcmZhY2UgQ3JpdGlxdWUge3ZlcmRpY3Q6J2FjY2VwdCd8J3JldmlzZSd8J25lZWRzX3Jlc2VhcmNoJzsgaXNzdWVzOnN0cmluZ1tdOyBmb2xsb3dVcFF1ZXJpZXM6c3RyaW5nW107fVxuZXhwb3J0IGNsYXNzIENyaXRpY0FnZW50IHtcbiAgYXN5bmMgcmV2aWV3KHM6UmVzZWFyY2hTZXNzaW9uLCBxdWVzdGlvbjpzdHJpbmcsIGRyYWZ0OkZpbmFsQW5zd2VyUGF5bG9hZCk6UHJvbWlzZTxDcml0aXF1ZXxudWxsPiB7XG4gICAgY29uc3QgZGF0YT1hd2FpdCBzLmNhbGwoJ2NyaXRpYycsJ3Jlc2VhcmNoL2NyaXRpYy5zeXN0ZW0ubWQnLEpTT04uc3RyaW5naWZ5KHtxdWVzdGlvbixkcmFmdCxldmlkZW5jZTpzLmV2aWRlbmNlfSkpO1xuICAgIGlmKCFkYXRhIHx8ICFbJ2FjY2VwdCcsJ3JldmlzZScsJ25lZWRzX3Jlc2VhcmNoJ10uaW5jbHVkZXMoZGF0YS52ZXJkaWN0KSB8fCAhQXJyYXkuaXNBcnJheShkYXRhLmlzc3VlcykgfHwgIUFycmF5LmlzQXJyYXkoZGF0YS5mb2xsb3dVcFF1ZXJpZXMpKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBpc3N1ZXM9ZGF0YS5pc3N1ZXMuZmlsdGVyKCh4OnVua25vd24pPT50eXBlb2YgeD09PSdzdHJpbmcnKTtcbiAgICBjb25zdCBmb2xsb3dVcFF1ZXJpZXM9ZGF0YS5mb2xsb3dVcFF1ZXJpZXMuZmlsdGVyKCh4OnVua25vd24pPT50eXBlb2YgeD09PSdzdHJpbmcnKS5zbGljZSgwLDMpO1xuICAgIGlmKGRhdGEudmVyZGljdD09PSdhY2NlcHQnICYmIGlzc3Vlcy5sZW5ndGgpIHJldHVybiBudWxsO1xuICAgIGlmKGRhdGEudmVyZGljdD09PSduZWVkc19yZXNlYXJjaCcgJiYgIWZvbGxvd1VwUXVlcmllcy5sZW5ndGgpIHJldHVybiBudWxsO1xuICAgIHJldHVybiB7dmVyZGljdDpkYXRhLnZlcmRpY3QsaXNzdWVzLGZvbGxvd1VwUXVlcmllc307XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBSZXNlYXJjaERlcHMsIFJlc2VhcmNoRW5naW5lLCBSZXNlYXJjaFF1ZXN0aW9uLCBSZWZsZWN0aW9uU3RlcCB9IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7IFJlc2VhcmNoU2Vzc2lvbiwgaW5jb21wbGV0ZSwgcGF5bG9hZCB9IGZyb20gJy4uL3Nlc3Npb24nO1xuaW1wb3J0IHsgcmVzZWFyY2ggfSBmcm9tICcuL1JlQWN0RW5naW5lJztcbmltcG9ydCB7IHZhbGlkYXRlQ2l0YXRpb25zLCBleHRyYWN0V2lraWxpbmtzLCBGaW5hbEFuc3dlclBheWxvYWQgfSBmcm9tICcuLi90b29scy9hbnN3ZXInO1xuaW1wb3J0IHsgQ3JpdGljQWdlbnQgfSBmcm9tICcuLi9hZ2VudHMvQ3JpdGljQWdlbnQnO1xuZXhwb3J0IGNsYXNzIFNlbGZSZWZsZWN0aW9uRW5naW5lIGltcGxlbWVudHMgUmVzZWFyY2hFbmdpbmUge1xuICByZWFkb25seSBpZD0nc2VsZi1yZWZsZWN0aW9uJztcbiAgYXN5bmMgc29sdmUocXVlc3Rpb246UmVzZWFyY2hRdWVzdGlvbixkZXBzOlJlc2VhcmNoRGVwcykge1xuICAgIGNvbnN0IHM9bmV3IFJlc2VhcmNoU2Vzc2lvbihkZXBzLHRoaXMuaWQscXVlc3Rpb24uaWQpLGNmZz1kZXBzLmNvbmZpZztcbiAgICBjb25zdCBtYXg9Y2ZnLm1heFJlZmxlY3Rpb25JdGVyYXRpb25zPz8yO1xuICAgIGlmKCFOdW1iZXIuaXNJbnRlZ2VyKG1heCl8fG1heDwwKSB0aHJvdyBFcnJvcignbWF4UmVmbGVjdGlvbkl0ZXJhdGlvbnMgbXVzdCBiZSBhIG5vbm5lZ2F0aXZlIGludGVnZXInKTtcbiAgICAvLyBLZWVwIHRoZSBkcmFmdCBwb2xpY3kgaW52YXJpYW50IGFjcm9zcyBhYmxhdGlvbnMuXG4gICAgY29uc3QgcXVvdGE9TWF0aC5taW4oY2ZnLm1heFN0ZXBzPz82LCBjZmcuZHJhZnRDYWxscz8/NyxkZXBzLmJ1ZGdldC5tYXhMbG1DYWxscyk7XG4gICAgY29uc3QgaW5pdGlhbD1hd2FpdCByZXNlYXJjaChzLHF1ZXN0aW9uLnRleHQsJ3Jlc2VhcmNoZXInLHF1b3RhKTtcbiAgICBpZighaW5pdGlhbCkgcmV0dXJuIHMuZmluaXNoKGluY29tcGxldGUoJ05vIGRyYWZ0JyksJ2luY29tcGxldGUnKTtcbiAgICByZXR1cm4gdGhpcy5yZXZpZXdGcm9tKHMscXVlc3Rpb24udGV4dCxpbml0aWFsKTtcbiAgfVxuXG4gIC8vIFNoYXJlZCBwYXRoIGZvciBuYXR1cmFsIGRyYWZ0cyBhbmQgdGhlIHNlcGFyYXRlLCBjb250cm9sbGVkIGNyaXRpYyBzdHVkeS5cbiAgYXN5bmMgcmV2aWV3RnJvbShzOlJlc2VhcmNoU2Vzc2lvbixxdWVzdGlvblRleHQ6c3RyaW5nLGluaXRpYWw6RmluYWxBbnN3ZXJQYXlsb2FkKSB7XG4gICAgY29uc3QgY2ZnPXMuZGVwcy5jb25maWcsbWF4PWNmZy5tYXhSZWZsZWN0aW9uSXRlcmF0aW9ucz8/MjtcbiAgICBpZighTnVtYmVyLmlzSW50ZWdlcihtYXgpfHxtYXg8MCkgdGhyb3cgRXJyb3IoJ0ludmFsaWQgcmVmbGVjdGlvbiBsaW1pdCcpO1xuICAgIGNvbnN0IGRyYWZ0VXNhZ2U9cy5tZXRlcigpO1xuICAgIGNvbnN0IHZhbGlkYXRpb249dmFsaWRhdGVDaXRhdGlvbnMoWy4uLmluaXRpYWwuY2l0YXRpb25zLC4uLmV4dHJhY3RXaWtpbGlua3MoaW5pdGlhbC5hbnN3ZXIpXSxzLmRlcHMuc2VhcmNoSW5kZXgpO1xuICAgIGNvbnN0IGNpdGF0aW9ucz12YWxpZGF0aW9uLnZhbGlkLmZpbHRlcihwPT5zLmV2aWRlbmNlLnNvbWUoZT0+ZS5wYXRoPT09cCkpO1xuICAgIGNvbnN0IHZhbGlkPSF2YWxpZGF0aW9uLmludmFsaWQubGVuZ3RoJiZjaXRhdGlvbnMubGVuZ3RoPT09dmFsaWRhdGlvbi52YWxpZC5sZW5ndGg7XG4gICAgY29uc3QgZW5hYmxlZD1jZmcucmVmbGVjdGlvbkVuYWJsZWQhPT1mYWxzZSYmbWF4PjA7XG4gICAgY29uc3QgY3JpdGljPW5ldyBDcml0aWNBZ2VudCgpLHNlZW49bmV3IFNldDxzdHJpbmc+KCksaXRlcmF0aW9uczpSZWZsZWN0aW9uU3RlcFtdPVtdO1xuICAgIGNvbnN0IGV2aWRlbmNlPVsuLi5zLmV2aWRlbmNlXTtcbiAgICBsZXQgZHJhZnQ9aW5pdGlhbCxhY2NlcHRlZD0hZW5hYmxlZCxzdG9wPWVuYWJsZWQ/J2J1ZGdldCc6J2Rpc2FibGVkJztcbiAgICBmb3IobGV0IGk9MTtlbmFibGVkJiZpPD1tYXgmJnMucmVtYWluaW5nQ2FsbHM+MDtpKyspe1xuICAgICAgY29uc3QgYmVmb3JlPWRyYWZ0LGI9cy5tZXRlcigpLHNlYXJjaGVzOnN0cmluZ1tdPVtdO1xuICAgICAgY29uc3QgYz1hd2FpdCBjcml0aWMucmV2aWV3KHMscXVlc3Rpb25UZXh0LGRyYWZ0KTtcbiAgICAgIGlmKGMpIHMubG9nKCdtZXNzYWdlJywnQ3JpdGljIFx1MjE5MiByZXNlYXJjaGVyOiAnK2MudmVyZGljdCx7YWdlbnQ6J2NyaXRpYycsdG9vbE91dHB1dDpjfSk7XG4gICAgICBsZXQgYWdhaW49ZmFsc2U7XG4gICAgICBpZighYykgc3RvcD0naW52YWxpZF9vcl91bmF2YWlsYWJsZV9jcml0aWMnO1xuICAgICAgZWxzZSBpZihjLnZlcmRpY3Q9PT0nYWNjZXB0Jyl7YWNjZXB0ZWQ9dHJ1ZTtzdG9wPSdhY2NlcHRlZCc7fVxuICAgICAgZWxzZSBpZihpPT09bWF4KSBzdG9wPSdpdGVyYXRpb25fbGltaXQnO1xuICAgICAgZWxzZSBpZihzLnJlbWFpbmluZ0NhbGxzPDIpIHN0b3A9J2J1ZGdldCc7XG4gICAgICBlbHNlIHtcbiAgICAgICAgaWYoYy52ZXJkaWN0PT09J25lZWRzX3Jlc2VhcmNoJyYmY2ZnLmFsbG93Rm9sbG93VXBTZWFyY2ghPT1mYWxzZSkgZm9yKGNvbnN0IHEgb2YgYy5mb2xsb3dVcFF1ZXJpZXMpe1xuICAgICAgICAgIGNvbnN0IGtleT1xLnRyaW0oKS50b0xvd2VyQ2FzZSgpOyBpZigha2V5fHxzZWVuLmhhcyhrZXkpKWNvbnRpbnVlO1xuICAgICAgICAgIHNlZW4uYWRkKGtleSk7IHNlYXJjaGVzLnB1c2gocSk7XG4gICAgICAgICAgY29uc3QgcmF3PXMuc2VhcmNoKHEsJ3Jlc2VhcmNoZXInKTtcbiAgICAgICAgICBpZihyYXchPT0nTm8gcmVzdWx0cy4nKSBmb3IoY29uc3QgaGl0IG9mIEpTT04ucGFyc2UocmF3KS5zbGljZSgwLDIpKXMucmVhZChoaXQudGl0bGUsJ3Jlc2VhcmNoZXInKTtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCByZXY9cGF5bG9hZChhd2FpdCBzLmNhbGwoJ3Jlc2VhcmNoZXInLCdyZXNlYXJjaC9yZXZpc2lvbi5zeXN0ZW0ubWQnLEpTT04uc3RyaW5naWZ5KHtxdWVzdGlvbjpxdWVzdGlvblRleHQsZHJhZnQsY3JpdGlxdWU6YyxldmlkZW5jZTpzLmV2aWRlbmNlfSkpKTtcbiAgICAgICAgaWYocmV2LmFuc3dlcil7ZHJhZnQ9cmV2O2FnYWluPXRydWU7c3RvcD0nYnVkZ2V0Jzt9ZWxzZSBzdG9wPSdyZXZpc2lvbl9mYWlsZWQnO1xuICAgICAgfVxuICAgICAgY29uc3QgYT1zLm1ldGVyKCk7XG4gICAgICBpdGVyYXRpb25zLnB1c2goe2l0ZXJhdGlvbjppLC4uLihjZmcuc2F2ZUludGVybWVkaWF0ZUFuc3dlcnM9PT1mYWxzZT97fTp7YmVmb3JlLGFmdGVyOmRyYWZ0fSksY3JpdGlxdWU6YyxzZWFyY2hlcyxyZXZpc2VkOmFnYWluLFxuICAgICAgIHVzYWdlOntpbnB1dFRva2VuczphLmlucHV0VG9rZW5zLWIuaW5wdXRUb2tlbnMsb3V0cHV0VG9rZW5zOmEub3V0cHV0VG9rZW5zLWIub3V0cHV0VG9rZW5zLHdhbGxDbG9ja01zOmEud2FsbENsb2NrTXMtYi53YWxsQ2xvY2tNcyxjb3N0VXNkOmEuY29zdFVzZC1iLmNvc3RVc2QsbGxtQ2FsbHM6YS5sbG1DYWxscy1iLmxsbUNhbGxzLGZhaWxlZENhbGxzOmEuZmFpbGVkQ2FsbHMtYi5mYWlsZWRDYWxsc319KTtcbiAgICAgIGlmKCFhZ2FpbilicmVhaztcbiAgICB9XG4gICAgY29uc3QgYW5zd2VyPXMuZmluaXNoKGRyYWZ0LGFjY2VwdGVkPydjb21wbGV0ZWQnOid1bnZlcmlmaWVkJyk7XG4gICAgaWYoY2ZnLnNhdmVJbnRlcm1lZGlhdGVBbnN3ZXJzIT09ZmFsc2UpIGFuc3dlci5kcmFmdD17dGV4dDppbml0aWFsLmFuc3dlcixjaXRhdGlvbnMsZ2Fwczppbml0aWFsLmdhcHMsZXZpZGVuY2Usc3RhdHVzOnZhbGlkPydjb21wbGV0ZWQnOid1bnZlcmlmaWVkJ307XG4gICAgYW5zd2VyLnJlZmxlY3Rpb249e3N0b3AsaXRlcmF0aW9ucyxkcmFmdFVzYWdlfTtcbiAgICByZXR1cm4gYW5zd2VyO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgUmVzZWFyY2hEZXBzLCBSZXNlYXJjaEVuZ2luZSwgUmVzZWFyY2hRdWVzdGlvbiB9IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7IFJlc2VhcmNoU2Vzc2lvbiwgaW5jb21wbGV0ZSwgcGF5bG9hZCB9IGZyb20gJy4uL3Nlc3Npb24nO1xuaW1wb3J0IHsgcmVzZWFyY2ggfSBmcm9tICcuL1JlQWN0RW5naW5lJztcbmV4cG9ydCBjbGFzcyBQYXJhbGxlbFJlc2VhcmNoRW5naW5lIGltcGxlbWVudHMgUmVzZWFyY2hFbmdpbmUge1xuICByZWFkb25seSBpZD0ncGFyYWxsZWwtcmVzZWFyY2gnO1xuICBhc3luYyBzb2x2ZShxdWVzdGlvbjpSZXNlYXJjaFF1ZXN0aW9uLGRlcHM6UmVzZWFyY2hEZXBzKSB7XG4gICAgY29uc3Qgcz1uZXcgUmVzZWFyY2hTZXNzaW9uKGRlcHMsdGhpcy5pZCxxdWVzdGlvbi5pZCk7XG4gICAgY29uc3QgcGxhbj1hd2FpdCBzLmNhbGwoJ3BsYW5uZXInLCdyZXNlYXJjaC9wbGFubmVyLnN5c3RlbS5tZCcscXVlc3Rpb24udGV4dCk7XG4gICAgY29uc3QgdGFza3M6c3RyaW5nW109QXJyYXkuaXNBcnJheShwbGFuPy50YXNrcyk/QXJyYXkuZnJvbShuZXcgU2V0PHN0cmluZz4ocGxhbi50YXNrcy5maWx0ZXIoKHg6dW5rbm93bik9PnR5cGVvZiB4PT09J3N0cmluZycgJiYgeC50cmltKCkpLm1hcCgoeDpzdHJpbmcpPT54LnRyaW0oKSkpKS5zbGljZSgwLDIpOltdO1xuICAgIGlmKHRhc2tzLmxlbmd0aCE9PTIgfHwgcy5yZW1haW5pbmdDYWxsczwzKSByZXR1cm4gcy5maW5pc2goaW5jb21wbGV0ZSgnSW52YWxpZCBwbGFuIG9yIGluc3VmZmljaWVudCBidWRnZXQnKSwnaW5jb21wbGV0ZScpO1xuICAgIGNvbnN0IHF1b3RhPU1hdGguZmxvb3IoKHMucmVtYWluaW5nQ2FsbHMtMSkvMik7XG4gICAgY29uc3QgcmVzdWx0cz1hd2FpdCBQcm9taXNlLmFsbCh0YXNrcy5tYXAoKHRhc2ssaSk9PnJlc2VhcmNoKHMsYCR7cXVlc3Rpb24udGV4dH1cXG5Bc3NpZ25lZCBzdWJ0YXNrOiAke3Rhc2t9YCxgd29ya2VyLSR7aSsxfWAscXVvdGEpKSk7XG4gICAgY29uc3QgbWVyZ2VkPXBheWxvYWQoYXdhaXQgcy5jYWxsKCdhZ2dyZWdhdG9yJywncmVzZWFyY2gvcmV2aXNpb24uc3lzdGVtLm1kJyxKU09OLnN0cmluZ2lmeSh7cXVlc3Rpb246cXVlc3Rpb24udGV4dCxicmFuY2hlczpyZXN1bHRzLC4uLihkZXBzLmNvbmZpZy5zaGFyZUV2aWRlbmNlPT09ZmFsc2U/e306e2V2aWRlbmNlOnMuZXZpZGVuY2V9KX0pKSk7XG4gICAgcmV0dXJuIHMuZmluaXNoKG1lcmdlZC5hbnN3ZXI/bWVyZ2VkOmluY29tcGxldGUoJ0FnZ3JlZ2F0aW9uIGZhaWxlZCcpLG1lcmdlZC5hbnN3ZXI/KHJlc3VsdHMuZXZlcnkoQm9vbGVhbik/J2NvbXBsZXRlZCc6J3VudmVyaWZpZWQnKTonaW5jb21wbGV0ZScpO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgUmVzZWFyY2hEZXBzLCBSZXNlYXJjaEVuZ2luZSB9IGZyb20gXCIuLi90eXBlc1wiO1xuaW1wb3J0IHsgQmFzZWxpbmVFbmdpbmUgfSBmcm9tIFwiLi9CYXNlbGluZUVuZ2luZVwiO1xuaW1wb3J0IHsgUmVBY3RFbmdpbmUgfSBmcm9tIFwiLi9SZUFjdEVuZ2luZVwiO1xuXG5leHBvcnQgeyBCYXNlbGluZUVuZ2luZSB9IGZyb20gXCIuL0Jhc2VsaW5lRW5naW5lXCI7XG5leHBvcnQgeyBSZUFjdEVuZ2luZSB9IGZyb20gXCIuL1JlQWN0RW5naW5lXCI7XG5cbmltcG9ydCB7IFNlbGZSZWZsZWN0aW9uRW5naW5lIH0gZnJvbSBcIi4vU2VsZlJlZmxlY3Rpb25FbmdpbmVcIjtcbmltcG9ydCB7IFBhcmFsbGVsUmVzZWFyY2hFbmdpbmUgfSBmcm9tIFwiLi9QYXJhbGxlbFJlc2VhcmNoRW5naW5lXCI7XG5leHBvcnQgeyBTZWxmUmVmbGVjdGlvbkVuZ2luZSwgUGFyYWxsZWxSZXNlYXJjaEVuZ2luZSB9O1xuZXhwb3J0IGNvbnN0IFJFU0VBUkNIX0VOR0lORV9JRFMgPSBbXCJiYXNlbGluZVwiLCBcInJlYWN0XCIsIFwicGFyYWxsZWwtcmVzZWFyY2hcIiwgXCJzZWxmLXJlZmxlY3Rpb25cIl0gYXMgY29uc3Q7XG5leHBvcnQgdHlwZSBSZXNlYXJjaEVuZ2luZUlkID0gKHR5cGVvZiBSRVNFQVJDSF9FTkdJTkVfSURTKVtudW1iZXJdO1xuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlUmVzZWFyY2hFbmdpbmUoaWQ6IHN0cmluZywgZGVwcz86IFBhcnRpYWw8UmVzZWFyY2hEZXBzPik6IFJlc2VhcmNoRW5naW5lIHtcbiAgc3dpdGNoIChpZCkge1xuICAgIGNhc2UgXCJiYXNlbGluZVwiOlxuICAgICAgcmV0dXJuIG5ldyBCYXNlbGluZUVuZ2luZSgpO1xuICAgIGNhc2UgXCJyZWFjdFwiOlxuICAgICAgcmV0dXJuIG5ldyBSZUFjdEVuZ2luZSgpO1xuICAgIGNhc2UgXCJzZWxmLXJlZmxlY3Rpb25cIjogcmV0dXJuIG5ldyBTZWxmUmVmbGVjdGlvbkVuZ2luZSgpO1xuICAgIGNhc2UgXCJwYXJhbGxlbC1yZXNlYXJjaFwiOiByZXR1cm4gbmV3IFBhcmFsbGVsUmVzZWFyY2hFbmdpbmUoKTtcbiAgICBkZWZhdWx0OlxuICAgICAgdGhyb3cgbmV3IEVycm9yKGBVbmtub3duIHJlc2VhcmNoIGVuZ2luZTogJHtpZH0uIEF2YWlsYWJsZTogJHtSRVNFQVJDSF9FTkdJTkVfSURTLmpvaW4oXCIsIFwiKX1gKTtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTs7O0FDQUEsdUNBQUMsYUFBWSw0VEFBMlQsd0JBQXVCLHlJQUFnRix3QkFBdUIsKzBEQUFzMEIsdUJBQXNCLHcxQkFBNGIsb0JBQW1CLDIwREFBOHZCLCtCQUE4QixtaUlBQThvRCw2QkFBNEIsNmdHQUE2cUMsOEJBQTZCLDhoQ0FBK1ksc0NBQXFDLG1zSEFBMitDLDRCQUEyQiwydE1BQXNwRiwrQkFBOEIscXpFQUE2MkIsMEJBQXlCLG9uSkFBbzhEOzs7QURBenpaLElBQUFBLG1CQUErRDs7O0FFQS9ELHNCQUFvQztBQU83QixJQUFNLHVCQUFOLE1BQTRDO0FBQUEsRUFDakQsWUFBb0IsS0FBa0IsWUFBb0IsWUFBWTtBQUFsRDtBQUFrQjtBQUFBLEVBQWlDO0FBQUEsRUFFdkUsTUFBTSxpQkFBcUM7QUFDekMsVUFBTSxTQUFTLEtBQUssSUFBSSxNQUFNLHNCQUFzQixLQUFLLFNBQVM7QUFDbEUsUUFBSSxDQUFDLFVBQVUsRUFBRSxrQkFBa0IsMEJBQVU7QUFDM0MsYUFBTyxDQUFDO0FBQUEsSUFDVjtBQUNBLFVBQU0sUUFBbUIsQ0FBQztBQUMxQixlQUFXLFNBQVMsT0FBTyxVQUFVO0FBQ25DLFVBQUksaUJBQWlCLHlCQUFTLE1BQU0sY0FBYyxNQUFNO0FBQ3RELGNBQU0sS0FBSyxFQUFFLE1BQU0sTUFBTSxLQUFLLENBQUM7QUFBQSxNQUNqQztBQUFBLElBQ0Y7QUFDQSxXQUFPO0FBQUEsRUFDVDtBQUFBLEVBRUEsTUFBTSxTQUFTLEtBQTZCO0FBeEI5QztBQXlCSSxVQUFNLE9BQU8sS0FBSyxJQUFJLE1BQU0sc0JBQXNCLElBQUksSUFBSTtBQUMxRCxRQUFJLEVBQUUsZ0JBQWdCLHdCQUFRO0FBQzVCLFlBQU0sSUFBSSxNQUFNLGdCQUFnQjtBQUFBLElBQ2xDO0FBQ0EsVUFBTSxVQUFVLE1BQU0sS0FBSyxJQUFJLE1BQU0sS0FBSyxJQUFJO0FBQzlDLFVBQU0sZ0JBQWMsVUFBSyxJQUFJLGNBQWMsYUFBYSxJQUFJLE1BQXhDLG1CQUEyQyxnQkFBZSxDQUFDO0FBQy9FLFdBQU87QUFBQSxNQUNMLE1BQU0sS0FBSztBQUFBLE1BQ1g7QUFBQSxNQUNBLGFBQWEsRUFBRSxHQUFHLFlBQVk7QUFBQSxJQUNoQztBQUFBLEVBQ0Y7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLEVBTUEsZUFBMEI7QUFDeEIsVUFBTSxPQUFrQixDQUFDO0FBQ3pCLFNBQUssSUFBSSxNQUFNLGtCQUFrQixFQUFFLFFBQVEsQ0FBQyxNQUFNO0FBQ2hELFVBQUksRUFBRSxhQUFhLDBCQUFVLEVBQUUsY0FBYyxRQUFRLEVBQUUsU0FBUyxhQUFhLEVBQUUsS0FBSyxNQUFNLEdBQUcsRUFBRSxLQUFLLE9BQUcsRUFBRSxXQUFXLEdBQUcsQ0FBQztBQUFHO0FBQzNILFVBQUksRUFBRSxTQUFTLEtBQUssYUFBYSxFQUFFLEtBQUssV0FBVyxLQUFLLFlBQVksR0FBRztBQUFHO0FBQzFFLFdBQUssS0FBSyxFQUFFLE1BQU0sRUFBRSxLQUFLLENBQUM7QUFBQSxJQUM1QixDQUFDO0FBQ0QsV0FBTztBQUFBLEVBQ1Q7QUFBQSxFQUVBLE1BQU0sa0JBQXlDO0FBQzdDLFVBQU0sVUFBb0IsQ0FBQztBQUMzQixTQUFLLElBQUksTUFBTSxrQkFBa0IsRUFBRSxRQUFRLENBQUMsTUFBTTtBQUNoRCxVQUFJLGFBQWEseUJBQVM7QUFDeEIsY0FBTUMsUUFBTyxFQUFFO0FBQ2YsWUFBSSxDQUFDQTtBQUFNO0FBQ1gsWUFBSUEsTUFBSyxXQUFXLFdBQVc7QUFBRztBQUNsQyxZQUFJQSxNQUFLLE1BQU0sR0FBRyxFQUFFLEtBQUssQ0FBQyxNQUFNLEVBQUUsV0FBVyxHQUFHLENBQUM7QUFBRztBQUVwRCxZQUFJQSxVQUFTLEtBQUssYUFBYUEsTUFBSyxXQUFXLEtBQUssWUFBWSxHQUFHO0FBQUc7QUFDdEUsZ0JBQVEsS0FBS0EsS0FBSTtBQUFBLE1BQ25CO0FBQUEsSUFDRixDQUFDO0FBRUQsVUFBTSxTQUFlLEtBQUssSUFBSSxjQUFzQixVQUFXLEtBQUssSUFBSSxjQUFzQixRQUFRLElBQUksQ0FBQztBQUMzRyxVQUFNLE9BQU8sT0FBTyxLQUFLLFVBQVUsQ0FBQyxDQUFDLEVBQ2xDLElBQUksQ0FBQyxNQUFNLE9BQU8sQ0FBQyxFQUFFLFFBQVEsTUFBTSxFQUFFLENBQUMsRUFDdEMsTUFBTSxHQUFHLEVBQUU7QUFFZCxVQUFNLGFBQXVCLENBQUM7QUFDOUIsU0FBSyxJQUFJLE1BQU0saUJBQWlCLEVBQUUsUUFBUSxDQUFDLE1BQU07QUF4RXJEO0FBeUVNLFlBQUssT0FBRSxXQUFGLG1CQUFVLFVBQVMsS0FBSyxhQUFjLEVBQUUsS0FBSyxXQUFXLEtBQUssWUFBWSxHQUFHLEdBQUc7QUFDbEY7QUFBQSxNQUNGO0FBQ0EsaUJBQVcsS0FBSyxFQUFFLFFBQVE7QUFBQSxJQUM1QixDQUFDO0FBRUQsV0FBTztBQUFBLE1BQ0wsU0FBUyxNQUFNLEtBQUssSUFBSSxJQUFJLE9BQU8sQ0FBQztBQUFBLE1BQ3BDLE1BQU0sTUFBTSxLQUFLLElBQUksSUFBSSxJQUFJLENBQUM7QUFBQSxNQUM5QixZQUFZLE1BQU0sS0FBSyxJQUFJLElBQUksVUFBVSxDQUFDO0FBQUEsSUFDNUM7QUFBQSxFQUNGO0FBQUEsRUFFQSxNQUFNLFlBQVksS0FBYyxRQUFxQztBQXRGdkU7QUF1RkksVUFBTSxPQUFPLEtBQUssSUFBSSxNQUFNLHNCQUFzQixJQUFJLElBQUk7QUFDMUQsUUFBSSxFQUFFLGdCQUFnQjtBQUFRO0FBQzlCLFFBQUcsQ0FBQyxNQUFNLFFBQVEsT0FBTyxJQUFJLEtBQUcsQ0FBQyxNQUFNLFFBQVEsT0FBTyxLQUFLLEtBQUcsT0FBTyxPQUFPLFdBQVM7QUFBUyxZQUFNLElBQUksTUFBTSxjQUFjO0FBQzVILFFBQUcsT0FBTyxXQUFTLEVBQUUsS0FBSyxJQUFJLE1BQU0sc0JBQXNCLE9BQU8sTUFBTSxhQUFhLDRCQUFVLE9BQU8sT0FBTyxNQUFNLEdBQUcsRUFBRSxLQUFLLFVBQU0sS0FBSyxXQUFXLEdBQUcsQ0FBQztBQUFHLFlBQU0sTUFBTSxnQkFBZ0I7QUFDckwsUUFBRyxPQUFPLFVBQVEsT0FBTyxhQUFTLFVBQUssV0FBTCxtQkFBYSxTQUFNLEtBQUssSUFBSSxNQUFNLHNCQUFzQixPQUFPLFNBQU8sTUFBSSxLQUFLLElBQUk7QUFBRSxZQUFNLE1BQU0sb0JBQW9CO0FBQ3ZKLFVBQU0sS0FBSyxJQUFJLFlBQVksbUJBQW1CLE1BQU0sQ0FBQyxPQUFPO0FBQzFELFNBQUcsZUFBZSxJQUFJLE9BQU87QUFDN0IsU0FBRyxhQUFhLElBQUksT0FBTztBQUMzQixTQUFHLGNBQWMsSUFBSSxPQUFPO0FBQzVCLFNBQUcsbUJBQW1CLElBQUksT0FBTztBQUFBLElBQ25DLENBQUM7QUFFRCxRQUFJLE9BQU8sWUFBVSxVQUFLLFdBQUwsbUJBQWEsU0FBUSxPQUFPLFdBQVcsS0FBSyxPQUFPLE1BQU07QUFDNUUsWUFBTSxhQUFhLEdBQUcsT0FBTyxNQUFNLElBQUksS0FBSyxJQUFJO0FBQ2hELFlBQU0sS0FBSyxJQUFJLFlBQVksV0FBVyxNQUFNLFVBQVU7QUFBQSxJQUN4RDtBQUFBLEVBQ0Y7QUFDRjs7O0FDeEdPLElBQU0sZ0JBQWdCO0FBQUEsRUFDM0IsT0FBTztBQUFBLElBQ0wsT0FBTztBQUFBLElBQ1AsWUFBWTtBQUFBLEVBQ2Q7QUFBQSxFQUNBLE9BQU87QUFBQSxFQUNQLGtCQUFrQjtBQUFBLEVBQ2xCLGdCQUFnQjtBQUFBLEVBQ2hCLGFBQWE7QUFBQSxFQUNiLE1BQU07QUFBQSxFQUNOLFFBQVE7QUFBQTtBQUFBLElBRU4sWUFBWTtBQUFBLElBQ1osYUFBYTtBQUFBLEVBQ2Y7QUFDRjs7O0FDVEEsSUFBTSxnQkFBeUM7QUFBQSxFQUM3QyxlQUFlLEVBQUUsWUFBWSxNQUFNLGFBQWEsSUFBSTtBQUFBLEVBQ3BELFVBQVUsRUFBRSxZQUFZLEtBQUssYUFBYSxHQUFLO0FBQUEsRUFDL0MsZ0JBQWdCLEVBQUUsWUFBWSxLQUFLLGFBQWEsSUFBSTtBQUFBLEVBQ3BELGNBQWMsRUFBQyxZQUFXLEdBQUUsYUFBWSxFQUFDO0FBQUEsRUFDekMsa0JBQWtCLEVBQUMsWUFBVyxLQUFLLGFBQVksSUFBSTtBQUFBLEVBQ25ELGlCQUFpQixFQUFFLFlBQVksTUFBTSxhQUFhLElBQUk7QUFDeEQ7QUFFTyxTQUFTLGNBQWMsT0FBd0I7QUFDcEQsTUFBSSxjQUFjLEtBQUssR0FBRztBQUN4QixXQUFPLGNBQWMsS0FBSztBQUFBLEVBQzVCO0FBQ0EsUUFBTSxJQUFJLE1BQU0sMEJBQTBCLEtBQUssRUFBRTtBQUNuRDtBQUVPLFNBQVMsWUFBWSxPQUFzRCxTQUEwQjtBQUMxRyxRQUFNLFFBQVEsTUFBTSxjQUFjLFFBQVEsYUFBYSxNQUFNLGVBQWUsUUFBUSxlQUFlO0FBRW5HLFNBQU8sS0FBSyxNQUFNLE9BQU8sR0FBTyxJQUFJO0FBQ3RDO0FBR08sU0FBUyxPQUFPLE9BQWEsR0FBdUM7QUE3QjNFO0FBOEJDLFFBQU0sSUFBRSxjQUFjLEtBQUs7QUFDM0IsTUFBRyxVQUFRO0FBQWtCLFlBQVEsRUFBRSxjQUFZLEVBQUUsYUFBVyxFQUFFLGVBQWEsRUFBRSxlQUFhO0FBQzlGLFFBQU0sT0FBSyxJQUFJLE1BQUssT0FBRSxnQkFBRixZQUFlLEtBQUssSUFBSSxDQUFDLEdBQUUsSUFBRSxLQUFLLFlBQVk7QUFDbEUsUUFBTSxPQUFLLEtBQUssVUFBVSxJQUFFLEtBQUcsS0FBSyxVQUFVLElBQUUsTUFBSyxLQUFHLEtBQUcsSUFBRSxLQUFLLEtBQUcsS0FBRyxJQUFFO0FBQzFFLFFBQU0sTUFBSSxLQUFLLElBQUksRUFBRSxhQUFZLEtBQUssSUFBSSxJQUFFLE9BQUUsaUJBQUYsWUFBZ0IsQ0FBQyxDQUFDO0FBQzlELFdBQVMsRUFBRSxjQUFZLE9BQUssTUFBSSxNQUFJLE9BQUssRUFBRSxlQUFhLFFBQU8sT0FBSyxJQUFFLE9BQUk7QUFDM0U7OztBQ2hDTyxJQUFNLG1CQUFOLE1BQXVCO0FBQUEsRUFBdkI7QUFJTCxTQUFRLFVBQXdCLENBQUM7QUFDakMsU0FBUSxVQUFlLENBQUM7QUFBQTtBQUFBLEVBRXhCLFdBQVcsTUFBVztBQUNwQixTQUFLLFVBQVU7QUFBQSxFQUNqQjtBQUFBLEVBRUEsTUFBTSxVQUFrQixVQUF3QjtBQUM5QyxTQUFLLFdBQVc7QUFDaEIsU0FBSyxXQUFXO0FBQ2hCLFNBQUssWUFBWSxZQUFZLElBQUk7QUFBQSxFQUNuQztBQUFBLEVBRUEsSUFBSSxPQUFzRCxPQUF5QjtBQUNqRixRQUFJLEtBQUssY0FBYyxRQUFXO0FBQ2hDLFlBQU0sSUFBSSxNQUFNLDJDQUEyQztBQUFBLElBQzdEO0FBQ0EsV0FBTyxLQUFLLE9BQU8sS0FBSyxZQUFZLElBQUksS0FBSyxZQUFZLElBQUksS0FBSyxXQUFXLE9BQU8sS0FBSztBQUFBLEVBQzNGO0FBQUEsRUFFQSxPQUFPLFVBQWtCLFVBQWtCLFNBQWlCLE9BQWlELE9BQXlCO0FBNUJ4STtBQTZCSSxVQUFNLGNBQWMsWUFBWSxJQUFJLElBQUk7QUFDeEMsUUFBSSxVQUFVO0FBQ2QsUUFBSTtBQUNGLFlBQU0sVUFBVSxjQUFjLEtBQUssUUFBUSxTQUFTLGNBQWMsS0FBSztBQUN2RSxnQkFBVSxZQUFZLE9BQU8sT0FBTztBQUFBLElBQ3RDLFNBQVMsR0FBRztBQUNWLFlBQU0sV0FBVSx5QkFBYyxXQUFkLG1CQUFzQixlQUF0QixZQUFvQztBQUNwRCxZQUFNLFlBQVcseUJBQWMsV0FBZCxtQkFBc0IsZ0JBQXRCLFlBQXFDO0FBQ3RELGdCQUFVLEtBQUssT0FBUSxNQUFNLGNBQWMsVUFBVSxNQUFNLGVBQWUsWUFBWSxNQUFhLEdBQU8sSUFBSTtBQUFBLElBQ2hIO0FBRUEsVUFBTSxTQUFxQjtBQUFBLE1BQ3pCO0FBQUEsTUFDQTtBQUFBLE1BQ0EsYUFBYSxNQUFNO0FBQUEsTUFDbkIsY0FBYyxNQUFNO0FBQUEsTUFDcEI7QUFBQSxNQUNBO0FBQUEsTUFDQSxVQUFTLCtCQUFPLGFBQVksU0FBWSxZQUFhLE1BQU07QUFBQSxNQUMzRCxZQUFXLG9CQUFJLEtBQUssR0FBRSxZQUFZO0FBQUEsTUFDbEMsT0FBTyxLQUFLLFFBQVE7QUFBQSxNQUNwQixZQUFZLEtBQUssUUFBUTtBQUFBLE1BQ3pCLE9BQU8sS0FBSyxRQUFRO0FBQUEsTUFDcEIsTUFBTSxLQUFLLFFBQVE7QUFBQSxNQUNuQixnQkFBZ0IsK0JBQU87QUFBQSxNQUN2QixjQUFjLCtCQUFPO0FBQUEsTUFDckIsaUJBQWlCLCtCQUFPO0FBQUEsSUFDMUI7QUFDQSxTQUFLLFFBQVEsS0FBSyxNQUFNO0FBQ3hCLFdBQU87QUFBQSxFQUNUO0FBQUEsRUFFQSxTQUF1QjtBQUNyQixXQUFPLENBQUMsR0FBRyxLQUFLLE9BQU87QUFBQSxFQUN6QjtBQUFBLEVBRUEsTUFBTSxhQUFhQyxPQUE2QjtBQUM5QyxVQUFNQyxNQUFLLE1BQU0sT0FBTyxhQUFhO0FBQ3JDLFVBQU1BLElBQUcsVUFBVUQsT0FBTSxLQUFLLFVBQVUsS0FBSyxTQUFTLE1BQU0sQ0FBQyxHQUFHLE9BQU87QUFBQSxFQUN6RTtBQUNGOzs7QUN2RE8sSUFBTSxrQkFBTixNQUEyQztBQUFBLEVBQ2hELFlBQW9CLFFBQXlCLFVBQWtCLDhDQUFzRCxlQUF1QixlQUFlO0FBQXZJO0FBQXlCO0FBQXdFO0FBQUEsRUFBdUM7QUFBQSxFQUU1SixNQUFNLFNBQVMsY0FBc0IsWUFBb0IsT0FBcUUsQ0FBQyxHQUErQjtBQWpCaEs7QUFrQkksVUFBTSxRQUFRLEtBQUssU0FBUyxLQUFLO0FBQ2pDLFVBQU0sYUFBWSxVQUFLLGNBQUwsWUFBa0I7QUFDcEMsVUFBTSxlQUFjLFVBQUssZ0JBQUwsWUFBb0I7QUFFeEMsVUFBTSxlQUFjLG9CQUFJLEtBQUssR0FBRSxZQUFZO0FBQzNDLFVBQU0sT0FBTztBQUFBLE1BQ1gsR0FBSSxVQUFRLG1CQUFtQixFQUFDLFVBQVMsRUFBQyxNQUFLLFdBQVUsR0FBRSxpQkFBZ0IsRUFBQyxNQUFLLGNBQWEsRUFBQyxJQUFJLENBQUM7QUFBQSxNQUNwRztBQUFBLE1BQ0EsVUFBVTtBQUFBLFFBQ1IsRUFBRSxNQUFNLFVBQVUsU0FBUyxhQUFhO0FBQUEsUUFDeEMsRUFBRSxNQUFNLFFBQVEsU0FBUyxXQUFXO0FBQUEsTUFDdEM7QUFBQSxNQUNBLFlBQVk7QUFBQSxNQUNaO0FBQUEsSUFDRjtBQUVBLFVBQU0sTUFBTSxNQUFNLE1BQU0sS0FBSyxTQUFTO0FBQUEsTUFDcEMsUUFBUTtBQUFBLE1BQVEsVUFBVTtBQUFBLE1BQzFCLFFBQVEsWUFBWSxRQUFRLEdBQUs7QUFBQSxNQUNqQyxTQUFTO0FBQUEsUUFDUCxnQkFBZ0I7QUFBQSxRQUNoQixHQUFJLEtBQUssU0FBUyxFQUFFLGVBQWUsVUFBVSxLQUFLLE1BQU0sR0FBRyxJQUFJLENBQUM7QUFBQSxNQUNsRTtBQUFBLE1BQ0EsTUFBTSxLQUFLLFVBQVUsSUFBSTtBQUFBLElBQzNCLENBQUM7QUFFRCxRQUFJLENBQUMsSUFBSSxJQUFJO0FBQ1gsWUFBTSxJQUFJLE1BQU0sdUJBQXVCLElBQUksTUFBTSxFQUFFO0FBQUEsSUFDckQ7QUFFQSxVQUFNLE9BQU8sTUFBTSxJQUFJLEtBQUs7QUFDNUIsVUFBTSxZQUFVLHNCQUFLLFlBQUwsbUJBQWUsT0FBZixtQkFBbUIsWUFBbkIsbUJBQTRCLFlBQVc7QUFDdkQsVUFBTSxRQUFRLEtBQUssU0FBUyxDQUFDO0FBQzdCLFFBQUksQ0FBQyxPQUFPLFNBQVMsTUFBTSxhQUFhLEtBQUssQ0FBQyxPQUFPLFNBQVMsTUFBTSxpQkFBaUI7QUFBRyxZQUFNLElBQUksTUFBTSw0Q0FBNEM7QUFDcEosV0FBTztBQUFBLE1BQ0wsTUFBTSxPQUFPLFlBQVksV0FBVyxVQUFVLEtBQUssVUFBVSxPQUFPO0FBQUEsTUFDcEUsT0FBTztBQUFBLFFBQ0wsYUFBYSxLQUFLO0FBQUEsUUFBTztBQUFBLFFBQWEsZUFBYSxpQkFBTSw0QkFBTixhQUFpQyxXQUFNLDBCQUFOLG1CQUE2QixrQkFBOUQsWUFBK0U7QUFBQSxRQUNsSSxhQUFhLE1BQU0saUJBQWlCO0FBQUEsUUFDcEMsY0FBYyxNQUFNLHFCQUFxQjtBQUFBLE1BQzNDO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFDRjs7O0FDdkRPLElBQU0sYUFBTixNQUF5QztBQUFBLEVBQzlDLE1BQU0sT0FBTyxNQUFZLEtBQTBDO0FBQ2pFLFVBQU0sVUFBVSxLQUFLLFFBQVEsWUFBWTtBQUN6QyxRQUFJLFFBQVEsU0FBUyx1Q0FBUyxLQUFLLFFBQVEsU0FBUyxzQ0FBUSxLQUFLLFFBQVEsU0FBUyxTQUFTLEdBQUc7QUFDNUYsYUFBTztBQUFBLFFBQ0wsUUFBUTtBQUFBLFFBQ1IsTUFBTSxDQUFDLFNBQVM7QUFBQSxRQUNoQixPQUFPLENBQUM7QUFBQSxRQUNSLFVBQVUsRUFBRSxRQUFRLENBQUMsR0FBRyxVQUFVLENBQUMsR0FBRyxPQUFPLENBQUMsR0FBRyxVQUFVLENBQUMsRUFBRTtBQUFBLFFBQzlELFlBQVk7QUFBQSxRQUNaLFdBQVc7QUFBQSxNQUNiO0FBQUEsSUFDRjtBQUNBLFFBQUksb0JBQW9CLEtBQUssS0FBSyxPQUFPLEdBQUc7QUFDMUMsYUFBTztBQUFBLFFBQ0wsUUFBUTtBQUFBLFFBQ1IsTUFBTSxDQUFDLE9BQU87QUFBQSxRQUNkLE9BQU8sQ0FBQztBQUFBLFFBQ1IsVUFBVSxFQUFFLFFBQVEsQ0FBQyxHQUFHLFVBQVUsQ0FBQyxHQUFHLE9BQU8sQ0FBQyxHQUFHLFVBQVUsQ0FBQyxFQUFFO0FBQUEsUUFDOUQsWUFBWTtBQUFBLFFBQ1osV0FBVztBQUFBLE1BQ2I7QUFBQSxJQUNGO0FBQ0EsV0FBTztBQUFBLE1BQ0wsUUFBUTtBQUFBLE1BQ1IsTUFBTSxDQUFDO0FBQUEsTUFDUCxPQUFPLENBQUM7QUFBQSxNQUNSLFVBQVUsRUFBRSxRQUFRLENBQUMsR0FBRyxVQUFVLENBQUMsR0FBRyxPQUFPLENBQUMsR0FBRyxVQUFVLENBQUMsRUFBRTtBQUFBLE1BQzlELFlBQVk7QUFBQSxNQUNaLFdBQVc7QUFBQSxJQUNiO0FBQUEsRUFDRjtBQUNGOzs7QUN0Q0EsU0FBb0I7QUFDcEIsV0FBc0I7QUFFZixTQUFTLGVBQWUsS0FBMEQ7QUFDdkYsTUFBSSxPQUFPLElBQUksS0FBSztBQUVwQixRQUFNLElBQUksS0FBSyxNQUFNLDZCQUE2QixLQUFLLEtBQUssTUFBTSx3QkFBd0I7QUFDMUYsTUFBSSxHQUFHO0FBQ0wsV0FBTyxFQUFFLENBQUMsRUFBRSxLQUFLO0FBQUEsRUFDbkI7QUFDQSxNQUFJO0FBQ0YsVUFBTSxPQUFPLEtBQUssTUFBTSxJQUFJO0FBQzVCLFdBQU8sRUFBRSxJQUFJLE1BQU0sS0FBSztBQUFBLEVBQzFCLFNBQVMsR0FBUTtBQUNmLFdBQU8sRUFBRSxJQUFJLE9BQU8sT0FBTyxFQUFFLFFBQVE7QUFBQSxFQUN2QztBQUNGO0FBSU8sU0FBUyxXQUFXLE1BQXNCO0FBQy9DLE1BQUksT0FBTyxtQ0FBd0I7QUFBYSxXQUFPLCtCQUFvQixJQUFJLEtBQUs7QUFDcEYsTUFBSTtBQUNGLFVBQU0sSUFBUyxhQUFRLFFBQVEsSUFBSSxHQUFHLFdBQVcsSUFBSTtBQUNyRCxRQUFPLGNBQVcsQ0FBQztBQUFHLGFBQVUsZ0JBQWEsR0FBRyxPQUFPO0FBQUEsRUFDekQsU0FBUyxHQUFHO0FBQUEsRUFBQztBQUNiLFNBQU87QUFDVDs7O0FDYk8sSUFBTSxvQkFBTixNQUFnRDtBQUFBLEVBQ3JELFlBQW9CLEtBQXdCLFNBQW1DLFFBQTJCO0FBQXRGO0FBQXdCO0FBQW1DO0FBQUEsRUFBNEI7QUFBQSxFQUVuRyxtQkFBMkI7QUFDakMsV0FBTyxXQUFXLHdCQUF3QixLQUFLO0FBQUEsRUFDakQ7QUFBQSxFQUVRLGdCQUFnQixNQUFZLEtBQTJCO0FBQzdELFVBQU0sUUFBUSxDQUFDLFNBQVMsS0FBSyxTQUFTLElBQUkscUJBQXFCLEtBQUssVUFBVSxJQUFJLE9BQU8sQ0FBQztBQUMxRixRQUFJLElBQUksc0JBQXNCLE9BQU8sS0FBSyxJQUFJLGtCQUFrQixFQUFFLFNBQVMsR0FBRztBQUM1RSxZQUFNLEtBQUssSUFBSSwrREFBK0QsS0FBSyxVQUFVLElBQUksa0JBQWtCLENBQUM7QUFBQSxJQUN0SDtBQUNBLFVBQU0sS0FBSyxJQUFJLGFBQWEsS0FBSyxVQUFVLElBQUksSUFBSSxHQUFHLElBQUkseUJBQXlCLEtBQUssVUFBVSxJQUFJLFVBQVUsQ0FBQztBQUNqSCxXQUFPLE1BQU0sS0FBSyxJQUFJO0FBQUEsRUFDeEI7QUFBQSxFQUVRLGtCQUFrQixRQUFhLEtBQWlDO0FBQ3RFLFFBQUksU0FBUyxPQUFPLE9BQU8sV0FBVyxXQUFXLE9BQU8sU0FBUztBQUNqRSxRQUFJLENBQUMsSUFBSSxRQUFRLFNBQVMsTUFBTSxHQUFHO0FBQ2pDLGVBQVMsSUFBSSxRQUFRLENBQUMsS0FBSztBQUFBLElBQzdCO0FBRUEsUUFBSSxPQUFPLE1BQU0sUUFBUSxPQUFPLElBQUksSUFBSSxPQUFPLEtBQUssT0FBTyxDQUFDLE1BQVcsT0FBTyxNQUFNLFlBQVksSUFBSSxLQUFLLFNBQVMsQ0FBQyxDQUFDLElBQUksQ0FBQztBQUN6SCxRQUFJLEtBQUssU0FBUztBQUFHLGFBQU8sS0FBSyxNQUFNLEdBQUcsQ0FBQztBQUUzQyxRQUFJLFFBQVEsTUFBTSxRQUFRLE9BQU8sS0FBSyxJQUFJLE9BQU8sTUFBTSxPQUFPLENBQUMsTUFBVyxPQUFPLE1BQU0sWUFBWSxJQUFJLFdBQVcsU0FBUyxDQUFDLENBQUMsSUFBSSxDQUFDO0FBRWxJLFVBQU0sV0FBVyxPQUFPLFlBQVksT0FBTyxPQUFPLGFBQWEsV0FBVyxPQUFPLFdBQVcsRUFBRSxRQUFRLENBQUMsR0FBRyxVQUFVLENBQUMsR0FBRyxPQUFPLENBQUMsR0FBRyxVQUFVLENBQUMsRUFBRTtBQUVoSixRQUFJLGFBQWEsT0FBTyxPQUFPLGVBQWUsV0FBVyxPQUFPLGFBQWE7QUFDN0UsUUFBSSxDQUFDLElBQUksUUFBUSxTQUFTLE9BQU8sTUFBTTtBQUFHLG1CQUFhLEtBQUssSUFBSSxZQUFZLEdBQUc7QUFDL0UsUUFBSSxLQUFLLFdBQVcsS0FBSyxNQUFNLFFBQVEsT0FBTyxJQUFJLEtBQUssT0FBTyxLQUFLLFNBQVM7QUFBRyxtQkFBYSxLQUFLLElBQUksWUFBWSxHQUFHO0FBRXBILFdBQU87QUFBQSxNQUNMO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBLFVBQVU7QUFBQSxRQUNSLFFBQVEsTUFBTSxRQUFRLFNBQVMsTUFBTSxJQUFJLFNBQVMsU0FBUyxDQUFDO0FBQUEsUUFDNUQsVUFBVSxNQUFNLFFBQVEsU0FBUyxRQUFRLElBQUksU0FBUyxXQUFXLENBQUM7QUFBQSxRQUNsRSxPQUFPLE1BQU0sUUFBUSxTQUFTLEtBQUssSUFBSSxTQUFTLFFBQVEsQ0FBQztBQUFBLFFBQ3pELFVBQVUsTUFBTSxRQUFRLFNBQVMsUUFBUSxJQUFJLFNBQVMsV0FBVyxDQUFDO0FBQUEsTUFDcEU7QUFBQSxNQUNBO0FBQUEsTUFDQSxXQUFXLE9BQU87QUFBQSxJQUNwQjtBQUFBLEVBQ0Y7QUFBQSxFQUVBLE1BQU0sT0FBTyxNQUFZLEtBQTBDO0FBOURyRTtBQStESSxTQUFLLFFBQVEsTUFBTSxLQUFLLE1BQU0sY0FBYztBQUM1QyxRQUFJO0FBQ0YsWUFBTSxlQUFlLEtBQUssaUJBQWlCO0FBQzNDLFlBQU0sYUFBYSxLQUFLLGdCQUFnQixNQUFNLEdBQUc7QUFDakQsWUFBTSxNQUFNLE1BQU0sS0FBSyxJQUFJLFNBQVMsY0FBYyxZQUFZO0FBQUEsUUFDNUQsT0FBTyxLQUFLLE9BQU87QUFBQSxRQUNuQixXQUFXLEtBQUssT0FBTztBQUFBLFFBQ3ZCLGNBQWEsVUFBSyxPQUFPLGdCQUFaLFlBQTJCO0FBQUEsTUFDMUMsQ0FBQztBQUNELFdBQUssUUFBUSxJQUFJLEVBQUUsYUFBYSxJQUFJLE1BQU0sYUFBYSxjQUFjLElBQUksTUFBTSxhQUFhLENBQUM7QUFFN0YsVUFBSTtBQUNGLGNBQU0sU0FBUyxLQUFLLE1BQU0sSUFBSSxJQUFJO0FBQ2xDLGVBQU8sS0FBSyxrQkFBa0IsUUFBUSxHQUFHO0FBQUEsTUFDM0MsU0FBUyxHQUFRO0FBQ2YsZUFBTztBQUFBLFVBQ0wsUUFBUSxJQUFJLFFBQVEsQ0FBQyxLQUFLO0FBQUEsVUFDMUIsTUFBTSxDQUFDO0FBQUEsVUFDUCxPQUFPLENBQUM7QUFBQSxVQUNSLFVBQVUsRUFBRSxRQUFRLENBQUMsR0FBRyxVQUFVLENBQUMsR0FBRyxPQUFPLENBQUMsR0FBRyxVQUFVLENBQUMsRUFBRTtBQUFBLFVBQzlELFlBQVk7QUFBQSxVQUNaLFdBQVcsZ0JBQWdCLE9BQU8sRUFBRSxPQUFPLEVBQUUsTUFBTSxHQUFHLEdBQUcsQ0FBQztBQUFBLFFBQzVEO0FBQUEsTUFDRjtBQUFBLElBQ0YsU0FBUyxHQUFRO0FBQ2YsV0FBSyxRQUFRLElBQUksRUFBRSxhQUFhLEdBQUcsY0FBYyxFQUFFLENBQUM7QUFDcEQsWUFBTTtBQUFBLElBQ1I7QUFBQSxFQUNGO0FBQ0Y7OztBQ3RGTyxJQUFNLGtCQUFOLE1BQXVDO0FBQUEsRUFBdkM7QUFDTCxTQUFTLE9BQU87QUFBQTtBQUFBLEVBRWhCLE1BQU0sSUFBSSxNQUFZLEtBQW1CLEtBQWdCLFFBQTJDO0FBQ2xHLFVBQU0sUUFBUSxZQUFZLElBQUk7QUFDOUIsVUFBTSxlQUFlLFdBQVcsc0JBQXNCO0FBQ3RELFVBQU0sUUFBUTtBQUFBLE1BQ1o7QUFBQSxNQUNBLEtBQUs7QUFBQSxNQUNMO0FBQUEsTUFDQTtBQUFBLE1BQ0EsS0FBSyxVQUFVLElBQUksT0FBTztBQUFBLElBQzVCO0FBQ0EsUUFBSSxJQUFJLHNCQUFzQixPQUFPLEtBQUssSUFBSSxrQkFBa0IsRUFBRSxTQUFTLEdBQUc7QUFDNUUsWUFBTSxLQUFLLElBQUksK0RBQStELEtBQUssVUFBVSxJQUFJLGtCQUFrQixDQUFDO0FBQUEsSUFDdEg7QUFDQSxVQUFNLEtBQUssSUFBSSxTQUFTLEtBQUssVUFBVSxJQUFJLElBQUksQ0FBQztBQUNoRCxVQUFNLGFBQWEsTUFBTSxLQUFLLElBQUk7QUFDbEMsVUFBTSxNQUFNLE1BQU0sSUFBSSxTQUFTLGNBQWMsWUFBWSxFQUFFLE9BQU8sT0FBTyxPQUFPLFdBQVcsT0FBTyxrQkFBa0IsYUFBYSxPQUFPLFlBQVksQ0FBQztBQUNySixVQUFNLFNBQVMsZUFBZSxJQUFJLElBQUk7QUFDdEMsUUFBSSxTQUFTO0FBQ2IsUUFBSSxPQUFpQixDQUFDO0FBQ3RCLFFBQUksYUFBYTtBQUNqQixRQUFJLGlCQUEyQixDQUFDO0FBQ2hDLFFBQUksT0FBTyxNQUFNLE9BQU8sTUFBTTtBQUM1QixZQUFNLElBQUksT0FBTztBQUNqQix1QkFBaUIsTUFBTSxRQUFRLEVBQUUsZUFBZSxJQUFJLEVBQUUsa0JBQWtCLENBQUM7QUFDekUsVUFBSSxPQUFPLEVBQUUsV0FBVyxZQUFZLElBQUksUUFBUSxTQUFTLEVBQUUsTUFBTSxHQUFHO0FBQ2xFLGlCQUFTLEVBQUU7QUFBQSxNQUNiLFdBQVcsT0FBTyxFQUFFLFdBQVcsVUFBVTtBQUN2QyxzQkFBYztBQUFBLE1BQ2hCO0FBQ0EsVUFBSSxNQUFNLFFBQVEsRUFBRSxJQUFJLEdBQUc7QUFDekIsbUJBQVcsS0FBSyxFQUFFLE1BQU07QUFDdEIsY0FBSSxPQUFPLE1BQU0sWUFBWSxJQUFJLEtBQUssU0FBUyxDQUFDLEdBQUc7QUFDakQsaUJBQUssS0FBSyxDQUFDO0FBQUEsVUFDYixPQUFPO0FBQ0wsMEJBQWM7QUFBQSxVQUNoQjtBQUFBLFFBQ0Y7QUFDQSxlQUFPLE1BQU0sS0FBSyxJQUFJLElBQUksSUFBSSxDQUFDLEVBQUUsTUFBTSxHQUFHLENBQUM7QUFBQSxNQUM3QztBQUNBLFVBQUksT0FBTyxFQUFFLGVBQWU7QUFBVSxxQkFBYSxLQUFLLElBQUksR0FBRyxLQUFLLElBQUksR0FBRyxFQUFFLGFBQWEsVUFBVSxDQUFDO0FBQUE7QUFDaEcscUJBQWEsS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLEdBQUcsTUFBTSxVQUFVLENBQUM7QUFBQSxJQUM3RCxPQUFPO0FBQ0wsbUJBQWE7QUFBQSxJQUNmO0FBQ0EsV0FBTztBQUFBLE1BQ0wsT0FBTztBQUFBLE1BQ1AsT0FBTyxFQUFFLFFBQVEsS0FBSztBQUFBLE1BQ3RCO0FBQUEsTUFDQTtBQUFBLE1BQ0EsT0FBTyxJQUFJO0FBQUEsTUFDWCxhQUFhLFlBQVksSUFBSSxJQUFJO0FBQUEsTUFDakMsU0FBUyxJQUFJO0FBQUEsSUFDZjtBQUFBLEVBQ0Y7QUFDRjs7O0FDekRPLElBQU0sY0FBTixNQUFtQztBQUFBLEVBQW5DO0FBQ0wsU0FBUyxPQUFPO0FBQUE7QUFBQSxFQUVoQixNQUFNLElBQUksTUFBWSxLQUFtQixLQUFnQixRQUEyQztBQUNsRyxVQUFNLFFBQVEsWUFBWSxJQUFJO0FBQzlCLFVBQU0sZUFBZSxXQUFXLGtCQUFrQjtBQUNsRCxVQUFNLGFBQWE7QUFBQSxNQUNqQjtBQUFBLE1BQ0EsS0FBSztBQUFBLE1BQ0w7QUFBQSxNQUNBO0FBQUEsTUFDQSxLQUFLLFVBQVUsSUFBSSxVQUFVO0FBQUEsSUFDL0IsRUFBRSxLQUFLLElBQUk7QUFDWCxVQUFNLE1BQU0sTUFBTSxJQUFJLFNBQVMsY0FBYyxZQUFZLEVBQUUsT0FBTyxPQUFPLE9BQU8sV0FBVyxPQUFPLGtCQUFrQixhQUFhLE9BQU8sWUFBWSxDQUFDO0FBQ3JKLFVBQU0sU0FBUyxlQUFlLElBQUksSUFBSTtBQUN0QyxRQUFJLFFBQWtCLENBQUM7QUFDdkIsUUFBSSxhQUFhO0FBQ2pCLFFBQUksaUJBQTJCLENBQUM7QUFDaEMsUUFBSSxPQUFPLE1BQU0sT0FBTyxNQUFNO0FBQzVCLFlBQU0sSUFBSSxPQUFPO0FBQ2pCLHVCQUFpQixNQUFNLFFBQVEsRUFBRSxlQUFlLElBQUksRUFBRSxrQkFBa0IsQ0FBQztBQUN6RSxVQUFJLE1BQU0sUUFBUSxFQUFFLEtBQUssR0FBRztBQUMxQixtQkFBVyxLQUFLLEVBQUUsT0FBTztBQUN2QixjQUFJLE9BQU8sTUFBTSxZQUFZLElBQUksV0FBVyxTQUFTLENBQUMsR0FBRztBQUN2RCxrQkFBTSxLQUFLLENBQUM7QUFBQSxVQUNkLE9BQU87QUFDTCwwQkFBYztBQUFBLFVBQ2hCO0FBQUEsUUFDRjtBQUNBLGdCQUFRLE1BQU0sS0FBSyxJQUFJLElBQUksS0FBSyxDQUFDLEVBQUUsTUFBTSxHQUFHLENBQUM7QUFBQSxNQUMvQztBQUNBLFVBQUksT0FBTyxFQUFFLGVBQWU7QUFBVSxxQkFBYSxLQUFLLElBQUksR0FBRyxLQUFLLElBQUksR0FBRyxFQUFFLGFBQWEsVUFBVSxDQUFDO0FBQUE7QUFDaEcscUJBQWEsS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLEdBQUcsTUFBTSxVQUFVLENBQUM7QUFBQSxJQUM3RCxPQUFPO0FBQ0wsbUJBQWE7QUFBQSxJQUNmO0FBQ0EsV0FBTztBQUFBLE1BQ0wsT0FBTztBQUFBLE1BQ1AsT0FBTztBQUFBLE1BQ1A7QUFBQSxNQUNBO0FBQUEsTUFDQSxPQUFPLElBQUk7QUFBQSxNQUNYLGFBQWEsWUFBWSxJQUFJLElBQUk7QUFBQSxNQUNqQyxTQUFTLElBQUk7QUFBQSxJQUNmO0FBQUEsRUFDRjtBQUNGOzs7QUM5Q08sSUFBTSxpQkFBTixNQUFzQztBQUFBLEVBQXRDO0FBQ0wsU0FBUyxPQUFPO0FBQUE7QUFBQSxFQUVoQixNQUFNLElBQUksTUFBWSxLQUFtQixLQUFnQixRQUEyQztBQUNsRyxVQUFNLFFBQVEsWUFBWSxJQUFJO0FBQzlCLFVBQU0sZUFBZSxXQUFXLHFCQUFxQjtBQUNyRCxVQUFNLGFBQWEsQ0FBQyxTQUFTLEtBQUssT0FBTyxFQUFFLEtBQUssSUFBSTtBQUNwRCxVQUFNLE1BQU0sTUFBTSxJQUFJLFNBQVMsY0FBYyxZQUFZLEVBQUUsT0FBTyxPQUFPLE9BQU8sV0FBVyxPQUFPLGtCQUFrQixhQUFhLE9BQU8sWUFBWSxDQUFDO0FBQ3JKLFVBQU0sU0FBUyxlQUFlLElBQUksSUFBSTtBQUN0QyxRQUFJLFdBQWtCLENBQUM7QUFDdkIsUUFBSSxhQUFhO0FBQ2pCLFFBQUksaUJBQTJCLENBQUM7QUFDaEMsUUFBSSxPQUFPLE1BQU0sT0FBTyxNQUFNO0FBQzVCLFlBQU0sSUFBSSxPQUFPO0FBQ2pCLHVCQUFpQixNQUFNLFFBQVEsRUFBRSxlQUFlLElBQUksRUFBRSxrQkFBa0IsQ0FBQztBQUN6RSxVQUFJLE1BQU0sUUFBUSxFQUFFLFFBQVEsR0FBRztBQUM3QixtQkFBVyxLQUFLLEVBQUUsVUFBVTtBQUMxQixjQUFJLEtBQUssT0FBTyxNQUFNLFlBQVksQ0FBQyxVQUFVLFdBQVcsUUFBUSxTQUFTLEVBQUUsU0FBUyxFQUFFLElBQUksS0FBSyxPQUFPLEVBQUUsVUFBVSxVQUFVO0FBQzFILHFCQUFTLEtBQUssRUFBRSxNQUFNLEVBQUUsTUFBTSxPQUFPLEVBQUUsTUFBTSxDQUFDO0FBQUEsVUFDaEQsT0FBTztBQUNMLDBCQUFjO0FBQUEsVUFDaEI7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUNBLFVBQUksT0FBTyxFQUFFLGVBQWU7QUFBVSxxQkFBYSxLQUFLLElBQUksR0FBRyxLQUFLLElBQUksR0FBRyxFQUFFLGFBQWEsVUFBVSxDQUFDO0FBQUE7QUFDaEcscUJBQWEsS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLEdBQUcsTUFBTSxVQUFVLENBQUM7QUFBQSxJQUM3RCxPQUFPO0FBQ0wsbUJBQWE7QUFBQSxJQUNmO0FBQ0EsZUFBVyxNQUFNLEtBQUssSUFBSSxJQUFJLFNBQVMsSUFBSSxDQUFDLE1BQU0sQ0FBQyxHQUFHLEVBQUUsSUFBSSxJQUFJLEVBQUUsS0FBSyxJQUFJLENBQUMsQ0FBQyxDQUFDLEVBQUUsT0FBTyxDQUFDO0FBQ3hGLFdBQU87QUFBQSxNQUNMLE9BQU87QUFBQSxNQUNQLE9BQU87QUFBQSxNQUNQO0FBQUEsTUFDQTtBQUFBLE1BQ0EsT0FBTyxJQUFJO0FBQUEsTUFDWCxhQUFhLFlBQVksSUFBSSxJQUFJO0FBQUEsTUFDakMsU0FBUyxJQUFJO0FBQUEsSUFDZjtBQUFBLEVBQ0Y7QUFDRjs7O0FDM0NPLElBQU0sa0JBQU4sTUFBc0I7QUFBQSxFQUMzQixJQUFJLFNBQXNDO0FBSjVDO0FBS0ksVUFBTSxpQkFBaUIsUUFBUSxLQUFLLENBQUMsTUFBTSxFQUFFLFVBQVUsZ0JBQWdCO0FBQ3ZFLFVBQU0sV0FBVyxRQUFRLEtBQUssQ0FBQyxNQUFNLEVBQUUsVUFBVSxPQUFPO0FBQ3hELFVBQU0sY0FBYyxRQUFRLEtBQUssQ0FBQyxNQUFNLEVBQUUsVUFBVSxVQUFVO0FBRTlELFVBQU0sU0FBUyxvQkFBbUIsb0JBQWUsVUFBZixtQkFBOEIsVUFBVSxlQUFlLE1BQWMsU0FBUztBQUNoSCxVQUFNLFVBQVUsb0JBQW1CLG9CQUFlLFVBQWYsbUJBQThCLFFBQVEsZUFBZSxNQUFjLE9BQU8sQ0FBQztBQUM5RyxVQUFNLE9BQU8sTUFBTSxLQUFLLElBQUksSUFBSSxPQUFPLENBQUM7QUFFeEMsVUFBTSxRQUFRLFlBQVksTUFBTSxRQUFRLFNBQVMsS0FBSyxJQUFJLFNBQVMsUUFBUSxDQUFDO0FBRTVFLFVBQU0sY0FBYyxlQUFlLE1BQU0sUUFBUSxZQUFZLEtBQUssSUFBSSxZQUFZLFFBQVEsQ0FBQztBQUMzRixVQUFNLGNBQWMsb0JBQUksSUFBSTtBQUM1QixlQUFXLEtBQUssYUFBYTtBQUMzQixrQkFBWSxJQUFJLEdBQUcsRUFBRSxJQUFJLElBQUksRUFBRSxLQUFLLElBQUksQ0FBQztBQUFBLElBQzNDO0FBQ0EsVUFBTSxjQUFjLE1BQU0sS0FBSyxZQUFZLE9BQU8sQ0FBQztBQUNuRCxVQUFNLFdBQWdCO0FBQUEsTUFDcEIsUUFBUSxZQUFZLE9BQU8sQ0FBQyxNQUFXLEVBQUUsU0FBUyxRQUFRLEVBQUUsSUFBSSxDQUFDLE1BQVcsT0FBTyxFQUFFLEtBQUssQ0FBQztBQUFBLE1BQzNGLFVBQVUsWUFBWSxPQUFPLENBQUMsTUFBVyxFQUFFLFNBQVMsU0FBUyxFQUFFLElBQUksQ0FBQyxNQUFXLE9BQU8sRUFBRSxLQUFLLENBQUM7QUFBQSxNQUM5RixPQUFPLFlBQVksT0FBTyxDQUFDLE1BQVcsRUFBRSxTQUFTLE1BQU0sRUFBRSxJQUFJLENBQUMsTUFBVyxPQUFPLEVBQUUsS0FBSyxDQUFDO0FBQUEsTUFDeEYsVUFBVSxZQUFZLE9BQU8sQ0FBQyxNQUFXLEVBQUUsU0FBUyxTQUFTLEVBQUUsSUFBSSxDQUFDLE1BQVcsT0FBTyxFQUFFLEtBQUssQ0FBQztBQUFBLElBQ2hHO0FBRUEsVUFBTSxjQUFjLFFBQVEsSUFBSSxDQUFDLE1BQU0sRUFBRSxVQUFVLEVBQUUsT0FBTyxDQUFDLE1BQU0sT0FBTyxNQUFNLFFBQVE7QUFDeEYsVUFBTSxhQUFhLFlBQVksU0FBUyxZQUFZLE9BQU8sQ0FBQyxHQUFHLE1BQU0sSUFBSSxHQUFHLENBQUMsSUFBSSxZQUFZLFNBQVM7QUFFdEcsVUFBTSxpQkFBMkIsQ0FBQztBQUNsQyxlQUFXLEtBQUssU0FBUztBQUN2QixVQUFJLEVBQUUsa0JBQWtCLEVBQUUsZUFBZSxRQUFRO0FBQy9DLHVCQUFlLEtBQUssSUFBSSxFQUFFLEtBQUssS0FBSyxFQUFFLGVBQWUsS0FBSyxLQUFLLENBQUMsRUFBRTtBQUFBLE1BQ3BFO0FBQUEsSUFDRjtBQUVBLFdBQU87QUFBQSxNQUNMO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0EsV0FBVyxlQUFlLEtBQUssS0FBSztBQUFBLElBQ3RDO0FBQUEsRUFDRjtBQUNGOzs7QUNsQ08sSUFBTSxzQkFBTixjQUFrQyxNQUFNO0FBQUEsRUFDN0MsWUFBWSxLQUFhO0FBQ3ZCLFVBQU0sR0FBRztBQUNULFNBQUssT0FBTztBQUFBLEVBQ2Q7QUFDRjtBQWdCTyxJQUFNLG1CQUFOLE1BQStDO0FBQUEsRUFNcEQsWUFBb0IsS0FBd0IsU0FBbUMsUUFBMEI7QUFBckY7QUFBd0I7QUFBbUM7QUFML0UsU0FBUSxhQUFhLElBQUksZ0JBQWdCO0FBQ3pDLFNBQVEsU0FBUyxJQUFJLFlBQVk7QUFDakMsU0FBUSxZQUFZLElBQUksZUFBZTtBQUN2QyxTQUFRLGFBQWEsSUFBSSxnQkFBZ0I7QUFBQSxFQUVpRTtBQUFBLEVBRTFHLE1BQU0sT0FBTyxNQUFZLEtBQTBDO0FBMUNyRTtBQTJDSSxVQUFNLFFBQVEsWUFBWSxJQUFJO0FBQzlCLFFBQUksS0FBSyxPQUFPLGlCQUFpQixnQkFBZ0IsS0FBSyxPQUFPLGlCQUFpQixVQUFVO0FBQ3RGLFlBQU0sSUFBSSxNQUFNLG9CQUFvQixLQUFLLE9BQU8sWUFBWSx5RkFBbUI7QUFBQSxJQUNqRjtBQUNBLFFBQUksS0FBSyxPQUFPLGlCQUFpQixZQUFZO0FBQzNDLFlBQU0sSUFBSSxNQUFNLG9CQUFvQixLQUFLLE9BQU8sWUFBWSx5RkFBbUI7QUFBQSxJQUNqRjtBQUVBLFVBQU0sVUFBVSxLQUFLLE9BQU8saUJBQWlCLENBQUM7QUFDOUMsUUFBSSxDQUFDLFFBQVE7QUFBUSxZQUFNLElBQUksTUFBTSxtQkFBbUI7QUFDeEQsVUFBTSxXQUFXLEtBQUssT0FBTyxvQkFBb0I7QUFDakQsUUFBSSxXQUFXLFFBQVE7QUFBUSxZQUFNLElBQUksb0JBQW9CLGtDQUFrQztBQUMvRixVQUFNLFdBQVcsS0FBSyxNQUFNLFdBQVcsUUFBUSxNQUFNO0FBQ3JELFFBQUksWUFBWSxHQUFHLGFBQWEsR0FBRyxjQUFjO0FBQ2pELFVBQU0sVUFBUSxVQUFLLE9BQU8saUJBQVosbUJBQTBCLFVBQVMsS0FBSyxPQUFPLFNBQVM7QUFDdEUsVUFBTSxVQUFVLEtBQUssT0FBTyxtQkFBbUIsU0FBWSxTQUFZLGNBQWMsS0FBSztBQUMxRixVQUFNLFVBQXFCLEVBQUMsVUFBVSxPQUFPLFFBQU8sTUFBSyxTQUFTO0FBQ2hFLFlBQU0sV0FBVyxJQUFJLFlBQVksRUFBRSxPQUFPLFNBQU8sSUFBSSxFQUFFLFNBQU87QUFDOUQsWUFBTSxVQUFVLFdBQVcsV0FBUyxRQUFRLGFBQVcsV0FBUyxRQUFRLGVBQWEsTUFBTTtBQUMzRixVQUFJLFdBQVcsY0FBWSxVQUFVLEtBQUssT0FBTztBQUFpQixjQUFNLElBQUksb0JBQW9CLHlCQUF5QjtBQUN6SCxxQkFBZTtBQUNmLFlBQU0sTUFBTSxNQUFNLEtBQUssSUFBSSxTQUFTLFFBQU8sTUFBSyxFQUFDLEdBQUcsTUFBSyxXQUFVLFNBQVEsQ0FBQztBQUM1RSxtQkFBYSxJQUFJLE1BQU07QUFBYSxvQkFBYyxJQUFJLE1BQU07QUFDNUQsYUFBTztBQUFBLElBQ1QsRUFBQztBQUNELFNBQUssUUFBUSxNQUFNLEtBQUssTUFBTSxjQUFjO0FBQzVDLFVBQU0sY0FBMkI7QUFBQSxNQUMvQixTQUFPLFVBQUssT0FBTyxpQkFBWixtQkFBMEIsVUFBUyxLQUFLLE9BQU8sU0FBUztBQUFBLE1BQy9ELGNBQWEsZ0JBQUssT0FBTyxpQkFBWixtQkFBMEIsZ0JBQTFCLFlBQXlDO0FBQUEsTUFDdEQsa0JBQWtCO0FBQUEsSUFDcEI7QUFFQSxVQUFNLFFBQWdDLENBQUM7QUFDdkMsU0FBSSxVQUFLLE9BQU8sa0JBQVosbUJBQTJCLFNBQVMsZUFBZTtBQUNyRCxZQUFNLEtBQUssS0FBSyxXQUFXLElBQUksTUFBTSxLQUFLLFNBQVMsV0FBVyxDQUFDO0FBQUEsSUFDakU7QUFDQSxTQUFJLFVBQUssT0FBTyxrQkFBWixtQkFBMkIsU0FBUyxXQUFXO0FBQ2pELFlBQU0sS0FBSyxLQUFLLE9BQU8sSUFBSSxNQUFNLEtBQUssU0FBUyxXQUFXLENBQUM7QUFBQSxJQUM3RDtBQUNBLFNBQUksVUFBSyxPQUFPLGtCQUFaLG1CQUEyQixTQUFTLGNBQWM7QUFDcEQsWUFBTSxLQUFLLEtBQUssVUFBVSxJQUFJLE1BQU0sS0FBSyxTQUFTLFdBQVcsQ0FBQztBQUFBLElBQ2hFO0FBRUEsVUFBTSxVQUFVLE1BQU0sUUFBUSxXQUFXLEtBQUs7QUFDOUMsVUFBTSxTQUFTLFFBQVEsS0FBSyxPQUFHLEVBQUUsV0FBUyxVQUFVO0FBQ3BELFFBQUksUUFBUTtBQUFDLFdBQUssUUFBUSxJQUFJLEVBQUMsYUFBWSxXQUFVLGNBQWEsV0FBVSxDQUFDO0FBQUcsWUFBTyxPQUFpQztBQUFBLElBQU87QUFDL0gsVUFBTSxVQUFVLFFBQVEsSUFBSSxPQUFJLEVBQTBDLEtBQUs7QUFFL0UsVUFBTSxTQUFTLEtBQUssV0FBVyxJQUFJLE9BQU87QUFFMUMsUUFBSSxjQUFjO0FBQ2xCLFFBQUksZUFBZTtBQUNuQixVQUFNLGlCQUF3QixDQUFDO0FBQy9CLGVBQVcsS0FBSyxTQUFTO0FBQ3ZCLHFCQUFlLEVBQUUsTUFBTSxlQUFlO0FBQ3RDLHNCQUFnQixFQUFFLE1BQU0sZ0JBQWdCO0FBQ3hDLHFCQUFlLEtBQUssRUFBRSxNQUFNLEVBQUUsT0FBTyxhQUFhLEVBQUUsTUFBTSxhQUFhLGNBQWMsRUFBRSxNQUFNLGNBQWMsYUFBYSxFQUFFLFlBQVksQ0FBQztBQUFBLElBQ3pJO0FBRUEsU0FBSyxRQUFRLElBQUksRUFBRSxhQUFhLGFBQWEsR0FBRyxFQUFFLGdCQUFnQixjQUFjLEtBQUssT0FBTyxjQUFjLGlCQUFpQixLQUFLLE9BQU8sZ0JBQWdCLENBQUM7QUFDeEosSUFBQyxPQUFlLGNBQWMsWUFBWSxJQUFJLElBQUk7QUFDbEQsV0FBTztBQUFBLEVBQ1Q7QUFDRjs7O0FDbkdPLFNBQVMsYUFBYSxRQUFhLE1BQXFEO0FBUC9GO0FBUUUsUUFBTSxXQUFXLE9BQU8sWUFBWSxPQUFPLGdCQUFnQjtBQUMzRCxNQUFJLGFBQWEsVUFBVSxPQUFPLFdBQVcsUUFBUTtBQUNuRCxXQUFPLElBQUksV0FBVztBQUFBLEVBQ3hCO0FBQ0EsTUFBSSxhQUFhLGtCQUFrQixhQUFhLHlCQUF5QjtBQUN2RSxXQUFPLElBQUksa0JBQWtCLEtBQUssS0FBSyxLQUFLLFNBQVM7QUFBQSxNQUNuRCxPQUFPLE9BQU8sU0FBUztBQUFBLE1BQ3ZCLGtCQUFrQixPQUFPLG9CQUFvQjtBQUFBLE1BQzdDLGFBQWE7QUFBQSxJQUNmLENBQUM7QUFBQSxFQUNIO0FBQ0EsTUFBSSxhQUFhLGtCQUFrQixPQUFPLGlCQUFpQixZQUFZO0FBQ3JFLFdBQU8sSUFBSSxpQkFBaUIsS0FBSyxLQUFLLEtBQUssU0FBUztBQUFBLE1BQ2xELGNBQWM7QUFBQSxNQUNkLE9BQU8sT0FBTztBQUFBLE1BQ2Qsa0JBQWtCLE9BQU87QUFBQSxNQUN6QixrQkFBaUIsa0JBQU8sY0FBUCxtQkFBa0Isb0JBQWxCLFlBQXFDO0FBQUEsTUFDdEQsZUFBYyxrQkFBTyxjQUFQLG1CQUFrQixpQkFBbEIsWUFBa0M7QUFBQSxNQUNoRCxpQkFBZSxZQUFPLGNBQVAsbUJBQWtCLGtCQUFpQixDQUFDLGNBQWMsVUFBVSxXQUFXO0FBQUEsTUFDdEYsU0FBUyxPQUFPLFdBQVc7QUFBQSxNQUMzQixnQkFBZ0IsT0FBTztBQUFBLE1BQ3ZCLGNBQWMsRUFBRSxPQUFPLE9BQU8sU0FBUyxlQUFlLGFBQWEsRUFBRTtBQUFBLElBQ3ZFLENBQUM7QUFBQSxFQUNIO0FBQ0EsTUFBSSxPQUFPLGlCQUFpQixnQkFBZ0IsT0FBTyxpQkFBaUIsVUFBVTtBQUU1RSxXQUFPLElBQUksaUJBQWlCLEtBQUssS0FBSyxLQUFLLFNBQVM7QUFBQSxNQUNsRCxjQUFjLE9BQU87QUFBQSxNQUNyQixPQUFPLE9BQU87QUFBQSxNQUNkLGtCQUFrQixPQUFPO0FBQUEsTUFDekIsa0JBQWlCLGtCQUFPLGNBQVAsbUJBQWtCLG9CQUFsQixZQUFxQztBQUFBLE1BQ3RELGVBQWMsa0JBQU8sY0FBUCxtQkFBa0IsaUJBQWxCLFlBQWtDO0FBQUEsTUFDaEQsaUJBQWUsWUFBTyxjQUFQLG1CQUFrQixrQkFBaUIsQ0FBQyxjQUFjLFVBQVUsV0FBVztBQUFBLE1BQ3RGLFNBQVMsT0FBTyxXQUFXO0FBQUEsSUFDN0IsQ0FBQztBQUFBLEVBQ0g7QUFDQSxTQUFPLElBQUksV0FBVztBQUN4Qjs7O0FDN0NBLElBQUFFLG1CQUFtRDtBQUs1QyxJQUFNLGNBQU4sY0FBMEIsdUJBQU07QUFBQSxFQUNyQyxZQUFZLEtBQWtCLE9BQWdDLFNBQTRDLFNBQStCLFNBQTJCO0FBQ2xLLFVBQU0sR0FBRztBQURtQjtBQUFnQztBQUE0QztBQUErQjtBQUFBLEVBRXpJO0FBQUEsRUFFQSxTQUFTO0FBQ1AsVUFBTSxFQUFFLFVBQVUsSUFBSTtBQUN0QixjQUFVLE1BQU07QUFDaEIsY0FBVSxTQUFTLE1BQU0sRUFBRSxNQUFNLGVBQWUsQ0FBQztBQUVqRCxVQUFNLFFBQVEsVUFBVSxTQUFTLE9BQU87QUFDeEMsVUFBTSxTQUFTLE1BQU0sU0FBUyxJQUFJO0FBQ2xDLEtBQUMsUUFBUSxVQUFVLFFBQVEsU0FBUyxjQUFjLFNBQVMsRUFBRSxRQUFRLENBQUMsTUFBTSxPQUFPLFNBQVMsTUFBTSxFQUFFLE1BQU0sRUFBRSxDQUFDLENBQUM7QUFFOUcsZUFBVyxRQUFRLEtBQUssT0FBTztBQUM3QixZQUFNLE1BQU0sS0FBSyxRQUFRLElBQUksS0FBSyxJQUFJO0FBQ3RDLFVBQUksQ0FBQztBQUFLO0FBQ1YsWUFBTSxNQUFNLE1BQU0sU0FBUyxJQUFJO0FBQy9CLFVBQUksU0FBUyxNQUFNLEVBQUUsTUFBTSxLQUFLLEtBQUssQ0FBQztBQUN0QyxVQUFJLFNBQVMsTUFBTSxFQUFFLE1BQU0sSUFBSSxPQUFPLENBQUM7QUFDdkMsVUFBSSxTQUFTLE1BQU0sRUFBRSxPQUFPLElBQUksUUFBUSxDQUFDLEdBQUcsS0FBSyxJQUFJLEVBQUUsQ0FBQztBQUN4RCxVQUFJLFNBQVMsTUFBTSxFQUFFLE9BQU8sSUFBSSxTQUFTLENBQUMsR0FBRyxLQUFLLElBQUksRUFBRSxDQUFDO0FBQ3pELFVBQUksU0FBUyxNQUFNLEVBQUUsTUFBTSxJQUFJLFdBQVcsUUFBUSxDQUFDLEVBQUUsQ0FBQztBQUV0RCxZQUFNLFVBQVUsSUFBSSxTQUFTLElBQUk7QUFDakMsVUFBSSx5QkFBUSxPQUFPLEVBQ2hCLFVBQVUsQ0FBQyxRQUFRLElBQUksY0FBYyxRQUFRLEVBQUUsUUFBUSxZQUFZO0FBQ2xFLFlBQUk7QUFBRSxnQkFBTSxLQUFLLFFBQVEsWUFBWSxNQUFNLEdBQUc7QUFBQSxRQUFHLFNBQVE7QUFBRSxjQUFJLHdCQUFPLGtEQUFrRDtBQUFHO0FBQUEsUUFBUTtBQUNuSSxZQUFJLE9BQU87QUFBQSxNQUNiLENBQUMsQ0FBQyxFQUNELFVBQVUsQ0FBQyxRQUFRLElBQUksY0FBYyxNQUFNLEVBQUUsUUFBUSxNQUFNO0FBQzFELGNBQU0sS0FBSyxJQUFLLFNBQVEsVUFBVSxHQUFFLGtCQUFtQixPQUFPLEVBQUUsU0FBUyxLQUFLLFVBQVUsS0FBSyxNQUFNLENBQUMsQ0FBQztBQUNyRyxZQUFJLHlCQUFRLE9BQU8sRUFDaEIsVUFBVSxDQUFDLE1BQU0sRUFBRSxjQUFjLE1BQU0sRUFBRSxRQUFRLFlBQVk7QUFDNUQsY0FBSTtBQUNGLGtCQUFNLFNBQVMsS0FBSyxNQUFNLEdBQUcsU0FBUyxDQUFDO0FBQ3ZDLGtCQUFNLEtBQUssUUFBUSxZQUFZLE1BQU0sTUFBTTtBQUMzQyxnQkFBSSxPQUFPO0FBQUEsVUFDYixTQUFTLEdBQUc7QUFDVixnQkFBSSx3QkFBTyx5Q0FBeUM7QUFBQSxVQUN0RDtBQUFBLFFBQ0YsQ0FBQyxDQUFDO0FBQUEsTUFDTixDQUFDLENBQUMsRUFDRCxVQUFVLENBQUMsUUFBUSxJQUFJLGNBQWMsUUFBUSxFQUFFLFFBQVEsTUFBTTtBQUM1RCxZQUFJLE9BQU87QUFBQSxNQUNiLENBQUMsQ0FBQztBQUFBLElBQ047QUFBQSxFQUNGO0FBQUEsRUFFQSxNQUFNLFVBQVU7QUFDZCxTQUFLLFVBQVUsTUFBTTtBQUFBLEVBQ3ZCO0FBQ0Y7OztBQ3pEQSxJQUFBQyxtQkFBb0M7QUFFN0IsSUFBTSxnQkFBTixjQUE0Qix1QkFBTTtBQUFBLEVBQ3ZDLFlBQVksS0FBaUIsT0FBZ0U7QUFBQyxVQUFNLEdBQUc7QUFBMUU7QUFBQSxFQUE0RTtBQUFBLEVBQ3pHLFNBQVM7QUFDUCxVQUFNLEtBQUcsS0FBSztBQUFXLE9BQUcsTUFBTTtBQUFFLE9BQUcsU0FBUyxNQUFLLEVBQUMsTUFBSyx3QkFBdUIsQ0FBQztBQUNuRixPQUFHLFNBQVMsS0FBSSxFQUFDLE1BQUssK0ZBQThGLENBQUM7QUFDckgsUUFBSSxXQUFTLElBQUcsU0FBTztBQUN2QixRQUFJLHlCQUFRLEVBQUUsRUFBRSxRQUFRLFVBQVUsRUFBRSxRQUFRLE9BQUcsRUFBRSxTQUFTLE9BQUcsV0FBUyxDQUFDLENBQUM7QUFDeEUsUUFBSSx5QkFBUSxFQUFFLEVBQUUsUUFBUSxjQUFjLEVBQUUsWUFBWSxPQUFHLEVBQUUsVUFBVSxZQUFXLGdCQUFnQixFQUFFLFVBQVUsU0FBUSxPQUFPLEVBQUUsVUFBVSxxQkFBb0IsY0FBYyxFQUFFLFVBQVUsbUJBQWtCLHFCQUFxQixFQUFFLFNBQVMsTUFBTSxFQUFFLFNBQVMsT0FBRyxTQUFPLENBQUMsQ0FBQztBQUNsUSxVQUFNLFNBQU8sR0FBRyxVQUFVO0FBQzFCLFFBQUkseUJBQVEsRUFBRSxFQUFFLFVBQVUsT0FBRyxFQUFFLGNBQWMsS0FBSyxFQUFFLFFBQVEsWUFBUztBQVh6RTtBQVlNLFVBQUcsQ0FBQyxTQUFTLEtBQUs7QUFBRztBQUFRLFFBQUUsWUFBWSxJQUFJO0FBQUUsYUFBTyxNQUFNO0FBQUUsYUFBTyxTQUFTLEtBQUksRUFBQyxNQUFLLGdCQUFVLENBQUM7QUFDckcsVUFBSTtBQUFDLGNBQU0sSUFBRSxNQUFNLEtBQUssTUFBTSxVQUFTLE1BQU07QUFBRSxlQUFPLE1BQU07QUFBRSxlQUFPLFNBQVMsTUFBSyxFQUFDLE9BQUssT0FBRSxXQUFGLFlBQVUsU0FBUSxDQUFDO0FBQUUsZUFBTyxTQUFTLE9BQU0sRUFBQyxNQUFLLEVBQUUsS0FBSSxDQUFDO0FBQUUsZUFBTyxTQUFTLEtBQUksRUFBQyxNQUFLLGNBQVksRUFBRSxVQUFVLEtBQUssSUFBSSxFQUFDLENBQUM7QUFBRSxlQUFPLFNBQVMsS0FBSSxFQUFDLE1BQUssV0FBUyxFQUFFLEtBQUssS0FBSyxJQUFJLEVBQUMsQ0FBQztBQUFFLGVBQU8sU0FBUyxLQUFJLEVBQUMsTUFBSyxLQUFLLFVBQVUsRUFBRSxLQUFLLEVBQUMsQ0FBQztBQUFFLGNBQU0sVUFBUSxPQUFPLFNBQVMsU0FBUztBQUFFLGdCQUFRLFNBQVMsV0FBVSxFQUFDLE1BQUssUUFBTyxDQUFDO0FBQUUsZ0JBQVEsU0FBUyxPQUFNLEVBQUMsTUFBSyxLQUFLLFVBQVUsRUFBQyxPQUFNLEVBQUUsT0FBTSxZQUFXLEVBQUUsV0FBVSxHQUFFLE1BQUssQ0FBQyxFQUFDLENBQUM7QUFBQSxNQUFFLFNBQ3plLEdBQUU7QUFBQyxlQUFPLE1BQU07QUFBRSxlQUFPLFNBQVMsS0FBSSxFQUFDLE1BQUssT0FBTyxDQUFDLEVBQUMsQ0FBQztBQUFBLE1BQUUsVUFBQztBQUFRLFVBQUUsWUFBWSxLQUFLO0FBQUEsTUFBRTtBQUFBLElBQzlGLENBQUMsQ0FBQztBQUFBLEVBQ0o7QUFBQSxFQUNBLFVBQVM7QUFBQyxTQUFLLFVBQVUsTUFBTTtBQUFBLEVBQUU7QUFDbkM7OztBQ0VBLElBQU0sYUFBYSxvQkFBSSxJQUFJO0FBQUE7QUFBQSxFQUV6QjtBQUFBLEVBQUs7QUFBQSxFQUFNO0FBQUEsRUFBTztBQUFBLEVBQU87QUFBQSxFQUFNO0FBQUEsRUFBTztBQUFBLEVBQU07QUFBQSxFQUFRO0FBQUEsRUFBUTtBQUFBLEVBQVE7QUFBQSxFQUFRO0FBQUEsRUFBUztBQUFBLEVBQ3JGO0FBQUEsRUFBTTtBQUFBLEVBQU87QUFBQSxFQUFPO0FBQUEsRUFBUTtBQUFBLEVBQU07QUFBQSxFQUFRO0FBQUEsRUFBUztBQUFBLEVBQU07QUFBQSxFQUFNO0FBQUEsRUFBTTtBQUFBLEVBQU07QUFBQSxFQUFNO0FBQUEsRUFBTTtBQUFBLEVBQ3ZGO0FBQUEsRUFBUTtBQUFBLEVBQVM7QUFBQSxFQUFNO0FBQUEsRUFBUTtBQUFBLEVBQVE7QUFBQSxFQUFNO0FBQUEsRUFBTztBQUFBLEVBQU07QUFBQSxFQUFLO0FBQUEsRUFBTztBQUFBLEVBQU07QUFBQSxFQUFPO0FBQUEsRUFDbkY7QUFBQSxFQUFNO0FBQUEsRUFBUTtBQUFBLEVBQU87QUFBQSxFQUFPO0FBQUEsRUFBTTtBQUFBLEVBQU07QUFBQSxFQUFRO0FBQUEsRUFBUztBQUFBLEVBQVE7QUFBQSxFQUFRO0FBQUEsRUFBUztBQUFBLEVBQ2xGO0FBQUEsRUFBTztBQUFBLEVBQU07QUFBQSxFQUFPO0FBQUEsRUFBUTtBQUFBLEVBQU87QUFBQSxFQUFRO0FBQUEsRUFBUztBQUFBLEVBQVU7QUFBQSxFQUFTO0FBQUEsRUFBUTtBQUFBLEVBQU87QUFBQTtBQUFBLEVBRXRGO0FBQUEsRUFBSztBQUFBLEVBQUs7QUFBQSxFQUFNO0FBQUEsRUFBTTtBQUFBLEVBQU87QUFBQSxFQUFNO0FBQUEsRUFBTTtBQUFBLEVBQUs7QUFBQSxFQUFLO0FBQUEsRUFBTTtBQUFBLEVBQU87QUFBQSxFQUFLO0FBQUEsRUFBTTtBQUFBLEVBQU87QUFBQSxFQUNsRjtBQUFBLEVBQU87QUFBQSxFQUFPO0FBQUEsRUFBTTtBQUFBLEVBQU07QUFBQSxFQUFNO0FBQUEsRUFBSztBQUFBLEVBQUs7QUFBQSxFQUFNO0FBQUEsRUFBTTtBQUFBLEVBQU07QUFBQSxFQUFNO0FBQUEsRUFBTTtBQUFBLEVBQVU7QUFBQSxFQUNsRjtBQUFBLEVBQU87QUFBQSxFQUFRO0FBQUEsRUFBTztBQUFBLEVBQU07QUFBQSxFQUFRO0FBQUEsRUFBTztBQUFBLEVBQU87QUFBQSxFQUFLO0FBQUEsRUFBTTtBQUFBLEVBQU87QUFBQSxFQUFVO0FBQUEsRUFDOUU7QUFBQSxFQUFRO0FBQUEsRUFBTTtBQUFBLEVBQVM7QUFBQSxFQUFNO0FBQUEsRUFBUTtBQUFBLEVBQU87QUFBQSxFQUFPO0FBQUEsRUFBTTtBQUFBLEVBQVE7QUFBQSxFQUFPO0FBQUEsRUFBUTtBQUFBLEVBQ2hGO0FBQUEsRUFBTztBQUFBLEVBQVU7QUFBQSxFQUFTO0FBQUEsRUFBTTtBQUFBLEVBQU87QUFBQSxFQUFRO0FBQUEsRUFBTztBQUFBLEVBQVM7QUFBQSxFQUFRO0FBQUEsRUFBVTtBQUFBLEVBQ2pGO0FBQUEsRUFBUztBQUFBLEVBQU87QUFBQSxFQUFPO0FBQUEsRUFBTztBQUFBLEVBQVE7QUFBQSxFQUFRO0FBQUEsRUFBTztBQUFBLEVBQU87QUFBQSxFQUFNO0FBQUEsRUFBUTtBQUFBLEVBQU07QUFBQSxFQUNoRjtBQUFBLEVBQVE7QUFBQSxFQUFPO0FBQUEsRUFBUTtBQUFBLEVBQU87QUFBQSxFQUFTO0FBQUEsRUFBUTtBQUFBLEVBQU87QUFBQSxFQUFRO0FBQUEsRUFBUTtBQUFBLEVBQU87QUFBQSxFQUM3RTtBQUFBLEVBQUs7QUFBQSxFQUFTO0FBQUEsRUFBTztBQUFBLEVBQVE7QUFBQSxFQUFRO0FBQUEsRUFBVTtBQUFBLEVBQVM7QUFBQSxFQUFTO0FBQUEsRUFBVTtBQUFBLEVBQzNFO0FBQUEsRUFBUztBQUFBLEVBQVE7QUFBQSxFQUFRO0FBQUEsRUFBUztBQUFBLEVBQU87QUFBQSxFQUFPO0FBQUEsRUFBUztBQUFBLEVBQU87QUFBQSxFQUFXO0FBQUEsRUFBUTtBQUFBLEVBQ25GO0FBQUEsRUFBUztBQUFBLEVBQVE7QUFBQSxFQUFXO0FBQUEsRUFBUztBQUFBLEVBQU87QUFBQSxFQUFXO0FBQUEsRUFBTztBQUFBLEVBQU07QUFBQSxFQUFVO0FBQUEsRUFDOUU7QUFBQSxFQUFTO0FBQUEsRUFBTztBQUFBLEVBQVU7QUFBQSxFQUFPO0FBQUEsRUFBUztBQUFBLEVBQU87QUFBQSxFQUFPO0FBQUEsRUFBTztBQUFBLEVBQVM7QUFBQSxFQUFPO0FBQUEsRUFDL0U7QUFBQSxFQUFTO0FBQUEsRUFBUztBQUFBLEVBQU87QUFBQSxFQUFPO0FBQUEsRUFBTztBQUFBLEVBQVc7QUFBQSxFQUFVO0FBQUEsRUFBUTtBQUFBLEVBQVE7QUFBQSxFQUM1RTtBQUFBLEVBQVU7QUFBQSxFQUFTO0FBQUEsRUFBUTtBQUFBLEVBQU87QUFBQSxFQUFVO0FBQUEsRUFBUztBQUFBLEVBQU07QUFBQSxFQUFTO0FBQUEsRUFBVTtBQUFBLEVBQzlFO0FBQUEsRUFBTztBQUNULENBQUM7QUFFTSxJQUFNLFdBQVc7QUFFakIsU0FBUyxTQUFTLE1BQXdCO0FBQy9DLFFBQU0sTUFBTyxLQUFLLFlBQVksRUFBRSxNQUFNLFFBQVEsS0FBSyxDQUFDO0FBQ3BELFNBQU8sSUFBSSxPQUFPLENBQUMsTUFBTSxFQUFFLFNBQVMsS0FBSyxDQUFDLFdBQVcsSUFBSSxDQUFDLENBQUM7QUFDN0Q7QUFFTyxTQUFTLFNBQVNDLE9BQXNCO0FBQzdDLFFBQU0sT0FBT0EsTUFBSyxNQUFNLEdBQUcsRUFBRSxJQUFJLEtBQUtBO0FBQ3RDLFNBQU8sS0FBSyxRQUFRLFVBQVUsRUFBRTtBQUNsQztBQVFPLFNBQVMsaUJBQWlCLE9BQTRCO0FBQzNELFFBQU0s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QVUsRUFBRSxTQUFTLE9BQU0sTUFBRztBQUFDLFdBQUssT0FBTyxTQUFTLGFBQVc7QUFBRSxZQUFNLEtBQUssT0FBTyxhQUFhO0FBQUEsSUFBRSxDQUFDLENBQUM7QUFDaE0sUUFBSSx5QkFBUSxXQUFXLEVBQ3BCLFFBQVEsa0JBQWtCLEVBQUUsUUFBUSxnRUFBZ0UsRUFDcEc7QUFBQSxNQUFRLENBQUMsVUFDUCxLQUFLLFFBQVEsT0FBSyxZQUFXLE1BQzNCLGVBQWUsUUFBUSxFQUN2QixTQUFTLEtBQUssT0FBTyxTQUFTLFlBQVksRUFDMUMsU0FBUyxPQUFPLFVBQVU7QUFDekIsYUFBSyxPQUFPLFNBQVMsZUFBZTtBQUNwQyxjQUFNLEtBQUssT0FBTyxhQUFhO0FBQUEsTUFDakMsQ0FBQztBQUFBLElBQ0w7QUFBQSxFQUNKO0FBQ0Y7IiwKICAibmFtZXMiOiBbImltcG9ydF9vYnNpZGlhbiIsICJwYXRoIiwgInBhdGgiLCAiZnMiLCAiaW1wb3J0X29ic2lkaWFuIiwgImltcG9ydF9vYnNpZGlhbiIsICJwYXRoIiwgInBhdGgiXQp9Cg==
