import { afterEach, describe, expect, it, vi } from "vitest";
import { resolveContextLimits } from "../../packages/config/src/context-limits.js";
import { parseConfig } from "../../packages/config/src/schema.js";
import { anthropicThinking, modelCapabilities, providerTuningErrors, providerTuningLabel, reasoningEfforts } from "../../packages/config/src/provider-models.js";
import { mapResponsesApiResponse, mapResponsesInput, reasoningPayload, temperatureForModel } from "../../packages/providers-openai-shared/src/index.js";
import { OpenAIProviderAdapter } from "../../packages/providers-openai/src/index.js";
import { AnthropicProviderAdapter } from "../../packages/providers-anthropic/src/index.js";
import { CodexProviderAdapter } from "../../packages/providers-codex/src/index.js";
import { AzureFoundryProviderAdapter } from "../../packages/providers-azure-foundry/src/index.js";
import { createDefaultConfigObject } from "../../apps/openassist-cli/src/lib/config-edit.js";
import { preserveReasoningMode } from "../../apps/openassist-cli/src/lib/setup-quickstart.js";
import { promptAnthropicWorkspaceId, promptAnthropicOutputLimit, promptAnthropicThinking, promptReasoningMode, type PromptAdapter } from "../../apps/openassist-cli/src/lib/setup-wizard.js";
import type { ChatRequest } from "../../packages/core-types/src/provider.js";

const request: ChatRequest = { sessionId: "telegram:test", model: "gpt-6-sol", messages: [{ role: "system", content: "runtime guidance" }, { role: "user", content: "hello" }], tools: [{ name: "fs.read", description: "read", inputSchema: { type: "object", properties: {} } }], metadata: {}, temperature: 0.5 };
const auth = { providerId: "test", apiKey: "dummy-test-key" };
const json = (body: object) => new Response(JSON.stringify(body), { headers: { "content-type": "application/json" } });
const anthropicStream = (content: object[]) => new Response([
  { type: "message_start", message: { id: "reply", type: "message", role: "assistant", model: "claude-opus-5-5", content: [], stop_reason: null, usage: { input_tokens: 1, output_tokens: 0 } } },
  ...content.flatMap((block, index) => [{ type: "content_block_start", index, content_block: block }, { type: "content_block_stop", index }]),
  { type: "message_delta", delta: { stop_reason: "end_turn", stop_sequence: null }, usage: { output_tokens: 1 } },
  { type: "message_stop" }
].map(event => `event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`).join(""), { headers: { "content-type": "text/event-stream" } });
const openaiReply = { id: "r", output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: "hello" }] }], usage: { input_tokens: 1, output_tokens: 1 } };
afterEach(() => vi.restoreAllMocks());

describe("Claude Haiku 5.5 integration", () => {
  const model = "claude-haiku-5-5";
  const provider = { id: "test", type: "anthropic" as const, defaultModel: model };

  it("uses verified adaptive/disabled thinking, medium default effort and bounded output", async () => {
    expect(modelCapabilities(model, "anthropic")).toMatchObject({ thinkingModes: ["adaptive", "disabled"], thinkingEfforts: ["low", "medium", "high", "xhigh", "max"], defaultThinking: "adaptive", defaultThinkingEffort: "medium", defaultMaxOutputTokens: 16384, maxOutputTokens: 128000, thinkingPrefixBinding: true, supportsTemperature: false });
    expect(providerTuningLabel(provider)).toContain("medium (provider default)");
    for (const thinkingEffort of ["low", "medium", "high", "xhigh", "max"] as const) expect(providerTuningErrors({ ...provider, thinkingEffort })).toEqual([]);
    expect(providerTuningErrors({ ...provider, thinkingBudgetTokens: 2048 })).not.toEqual([]);
    expect(providerTuningErrors({ ...provider, maxOutputTokens: 128001 })).not.toEqual([]);
    const select = vi.fn().mockResolvedValueOnce("disabled").mockResolvedValueOnce("low");
    expect(await promptAnthropicThinking({ select } as unknown as PromptAdapter, model)).toEqual({ thinkingMode: "disabled", thinkingEffort: "low" });
    expect(select.mock.calls[1][1].map((choice: { value: string }) => choice.value)).toEqual(["default", "low", "medium", "high"]);
    expect(modelCapabilities("claude-haiku-5-5-unverified", "anthropic")).toBeUndefined();
    expect(modelCapabilities("claude-haiku-4-5-20251001", "anthropic")?.thinkingModes).toEqual(["enabled", "disabled"]);
  });

  it("blocks disabled thinking at xhigh/max before transport", async () => {
    const fetch = vi.spyOn(globalThis, "fetch");
    for (const thinkingEffort of ["xhigh", "max"] as const) {
      expect(providerTuningErrors({ ...provider, thinkingMode: "disabled", thinkingEffort })).not.toEqual([]);
      await expect(new AnthropicProviderAdapter({ ...provider, thinkingMode: "disabled", thinkingEffort }).chat({ ...request, model }, auth)).rejects.toThrow("adaptive thinking");
    }
    for (const thinkingEffort of ["low", "medium", "high"] as const) expect(providerTuningErrors({ ...provider, thinkingMode: "disabled", thinkingEffort })).toEqual([]);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("streams default adaptive thinking with prefix binding and omits sampling", async () => {
    const fetch = vi.spyOn(globalThis, "fetch").mockImplementation(async () => anthropicStream([{ type: "text", text: "hello" }]));
    const reply = await new AnthropicProviderAdapter(provider).chat({ ...request, model }, auth);
    expect(reply.output.content).toBe("hello");
    const options = fetch.mock.calls[0][1]!;
    const body = JSON.parse(options.body as string);
    expect(body).toMatchObject({ model, max_tokens: 16384, stream: true, thinking: { type: "adaptive", block_binding: { prefix_mismatch_behavior: "drop_block" } } });
    expect(body).not.toHaveProperty("temperature");
    expect(body).not.toHaveProperty("output_config");
    expect(new Headers(options.headers).get("anthropic-beta")).toContain("thinking-binding-controls-2026-08-01");
  });

  it("removes opaque thinking only when Haiku thinking is disabled, retaining tools and text", async () => {
    const fetch = vi.spyOn(globalThis, "fetch").mockImplementation(async () => anthropicStream([{ type: "text", text: "done" }]));
    const blocks = [{ type: "thinking", thinking: "", signature: "fixture-signature" }, { type: "redacted_thinking", data: "fixture-opaque" }, { type: "text", text: "checking" }, { type: "tool_use", id: "call-1", name: "read_file", input: {} }];
    await new AnthropicProviderAdapter({ ...provider, thinkingMode: "disabled", thinkingEffort: "low" }).chat({ ...request, model, messages: [
      { role: "system", content: "updated guidance" }, { role: "user", content: "check" },
      { role: "assistant", content: "", metadata: { providerReplayKind: "anthropic-content-blocks", providerReplayJson: JSON.stringify(blocks) } },
      { role: "tool", content: "result", toolCallId: "call-1" }
    ] }, auth);
    const options = fetch.mock.calls[0][1]!;
    const body = JSON.parse(options.body as string);
    expect(body.thinking).toEqual({ type: "disabled" });
    expect(body.output_config).toEqual({ effort: "low" });
    expect(body.messages[1].content).toEqual(blocks.slice(2));
    expect(body.messages[2].content[0].tool_use_id).toBe("call-1");
    expect(new Headers(options.headers).has("anthropic-beta")).toBe(false);
  });
});

describe("current GPT-6 routes", () => {
  it.each(["gpt-5.5", "gpt-5.5-2026-04-23", "gpt-5.4-nano", "gpt-5.5-pro", "gpt-5.4-pro", "gpt-5.2-pro", "gpt-5-pro", "o3-pro", "gpt-5.6", "chat-latest", "gpt-daybreak-blue-latest", "gpt-daybreak-red-latest", "gpt-5.6-cyber"])("routes %s to Responses with tools and verified controls", async model => {
    const fetch = vi.spyOn(globalThis, "fetch").mockImplementation(async () => json(openaiReply));
    const effort = reasoningEfforts(model)[0];
    await new OpenAIProviderAdapter({ id: "test", defaultModel: model, reasoningEffort: effort }).chat({ ...request, model }, auth);
    const [url, options] = fetch.mock.calls[0];
    const body = JSON.parse(options?.body as string);
    expect(String(url)).toContain("/responses");
    expect(body.tools[0]).toMatchObject({ type: "function", name: "oa__ZnMucmVhZA" });
    expect(body.reasoning).toEqual(effort ? { effort } : undefined);
    if (["gpt-daybreak-blue-latest", "gpt-daybreak-red-latest", "gpt-5.6-cyber"].includes(model)) expect(body.include).toEqual(["reasoning.encrypted_content"]);
    if ((effort && effort !== "none") || (model !== "chat-latest" && !effort)) expect(body).not.toHaveProperty("temperature");
  });

  it("maps legacy minimal effort without exposing it on modern models", async () => {
    const fetch = vi.spyOn(globalThis, "fetch").mockResolvedValue(json(openaiReply));
    const provider = { id: "test", type: "openai" as const, defaultModel: "gpt-5-mini", reasoningEffort: "minimal" as const };
    expect(providerTuningErrors(provider)).toEqual([]);
    expect(parseConfig({ ...createDefaultConfigObject(), runtime: { ...createDefaultConfigObject().runtime, providers: [provider] } }).runtime.providers[0]).toEqual(provider);
    await new OpenAIProviderAdapter(provider).chat({ ...request, model: "gpt-5-mini" }, auth);
    expect(JSON.parse(fetch.mock.calls[0][1]?.body as string)).toMatchObject({ reasoning: { effort: "minimal" } });
    expect(JSON.parse(fetch.mock.calls[0][1]?.body as string)).not.toHaveProperty("temperature");
    expect(providerTuningErrors({ ...provider, defaultModel: "gpt-6.1-sol" })).not.toEqual([]);
    expect(providerTuningErrors({ ...provider, defaultModel: "gpt-5.5-pro", reasoningEffort: "low" })).not.toEqual([]);
  });

  it.each(["gpt-6.3-astra", "gpt-6.2-astra", "gpt-6.2-sol", "gpt-6.1-terra", "gpt-5.5", "gpt-5.4-nano", "gpt-5.4-pro", "gpt-5-pro", "o3-pro", "gpt-5.3-codex", "gpt-5.1-codex-max"])("maps Azure %s hints while retaining the deployment name", async underlyingModel => {
    const fetch = vi.spyOn(globalThis, "fetch").mockResolvedValue(json(openaiReply));
    const effort = reasoningEfforts(underlyingModel, "azure-foundry")[0];
    await new AzureFoundryProviderAdapter({ id: "test", defaultModel: "deployment", underlyingModel, resourceName: "test", endpointFlavor: "openai-resource", authMode: "api-key", reasoningEffort: effort }).chat({ ...request, model: "deployment" }, auth);
    const body = JSON.parse(fetch.mock.calls[0][1]?.body as string);
    expect(body.model).toBe("deployment");
    expect(body.reasoning).toEqual({ effort });
    expect(String(fetch.mock.calls[0][0])).toContain("/openai/v1/responses");
  });

  it.each(["openai", "anthropic"] as const)("rejects retired %s requests and validation before transport", async route => {
    const fetch = vi.spyOn(globalThis, "fetch");
    const model = route === "openai" ? "gpt-5.2-codex" : "claude-3-7-sonnet-latest";
    const config = { id: "test", defaultModel: model };
    const adapter = route === "openai" ? new OpenAIProviderAdapter(config) : new AnthropicProviderAdapter(config);
    expect((await adapter.validateConfig(config)).valid).toBe(false);
    await expect(adapter.chat({ ...request, model }, auth)).rejects.toThrow("retired");
    expect(fetch).not.toHaveBeenCalled();
  });

  it.each(["openai", "codex", "azure-foundry"])("persists opaque reasoning across a tool turn for %s with default effort", async route => {
    const output = [
      { type: "reasoning", id: "rs_1", summary: [], encrypted_content: "opaque-ciphertext" },
      { type: "message", id: "msg_1", role: "assistant", phase: "commentary", content: [{ type: "output_text", text: "Reading a file", annotations: [] }] },
      { type: "function_call", id: "fc_1", call_id: "tool-1", name: "read", arguments: "{}" }
    ];
    const response = { ...openaiReply, output };
    const fetch = vi.spyOn(globalThis, "fetch").mockImplementation(async () => route === "codex"
      ? new Response(`event: response.completed\ndata: ${JSON.stringify({ type: "response.completed", response })}\n\n`)
      : json(response));
    const makeAdapter = () => route === "codex" ? new CodexProviderAdapter({ id: "test", defaultModel: "gpt-6-sol" })
      : route === "openai" ? new OpenAIProviderAdapter({ id: "test", defaultModel: "gpt-6-sol" })
      : new AzureFoundryProviderAdapter({ id: "test", defaultModel: "deployment", underlyingModel: "gpt-6-sol", resourceName: "test", endpointFlavor: "foundry-resource", authMode: "api-key" });
    const req = { ...request, model: route === "azure-foundry" ? "deployment" : "gpt-6-sol" };
    const first = await makeAdapter().chat(req, auth);
    expect(first.output.content).not.toContain("opaque-ciphertext");
    const persisted = JSON.parse(JSON.stringify(first.output));
    // Runtime persists replay metadata on the first tool-call audit message.
    await makeAdapter().chat({ ...req, messages: [
      { ...persisted, toolCallId: "tool-1", toolName: "read", metadata: { ...persisted.metadata, toolArgumentsJson: "{}" } },
      { role: "assistant", content: "", toolCallId: "tool-1", toolName: "read" },
      { role: "tool", content: "file text", toolCallId: "tool-1" }
    ] }, auth);
    const body = JSON.parse(fetch.mock.calls[1][1]?.body as string);
    expect(body.include).toEqual(["reasoning.encrypted_content"]);
    expect(body.input).toEqual([...output, { type: "function_call_output", call_id: "tool-1", output: "file text" }]);
    expect(body.reasoning).toBeUndefined();
  });

  it("bounds and scopes reasoning replay while retaining normal tool history on fallback", async () => {
    const item = { type: "reasoning", summary: [], encrypted_content: "opaque" };
    const output = mapResponsesApiResponse({ output: [item] }, "openai:a:gpt-6-sol").output;
    expect(await mapResponsesInput([output], "openai:b:gpt-6-sol")).toEqual([{ type: "message", role: "assistant", content: "" }]);
    for (const raw of ["invalid", "[]", JSON.stringify([{ type: "unknown" }]), JSON.stringify(Array(257).fill(item)), JSON.stringify([{ ...item, encrypted_content: "x".repeat(1_048_576) }])]) {
      const message = { ...output, toolCallId: "tool-1", toolName: "read", metadata: { ...output.metadata, providerReplayJson: raw } };
      expect(await mapResponsesInput([message], "openai:a:gpt-6-sol")).toEqual([{ type: "function_call", call_id: "tool-1", name: "read", arguments: "{}" }]);
    }
    expect(mapResponsesApiResponse({ output: [{ ...item, encrypted_content: "x".repeat(1_048_576) }] }, "scope").output.metadata).toBeUndefined();
    expect(await mapResponsesInput([{ role: "user", content: "hello", metadata: output.metadata }], "openai:a:gpt-6-sol")).toEqual([{ type: "message", role: "user", content: "hello" }]);
  });
  it("preserves saved pro mode and requires an explicit reset or compatible model", async () => {
    const confirm = vi.fn().mockResolvedValueOnce(false).mockResolvedValueOnce(true);
    const input = vi.fn().mockResolvedValue("gpt-6-luna");
    const prompts = { confirm, input } as unknown as PromptAdapter;
    expect(await preserveReasoningMode(prompts, "openai", "gpt-6-sol", "pro")).toEqual({ model: "gpt-6-sol", reasoningMode: "pro" });
    expect(await preserveReasoningMode(prompts, "openai", "custom-model", "pro")).toEqual({ model: "gpt-6-luna", reasoningMode: "pro" });
    expect(await preserveReasoningMode(prompts, "azure-foundry", "", "pro")).toEqual({ model: "" });
    expect(confirm.mock.calls.every(call => call[1] === false)).toBe(true);
  });
  it.each(["gpt-6.2-astra", "gpt-6.2-sol", "gpt-6.1-terra", "gpt-6.1-sol", "gpt-6-sol", "gpt-6-luna", "gpt-6-astra"])("maps %s through Responses with model-specific sampling and independent pro mode", async model => {
    const fetch = vi.spyOn(globalThis, "fetch").mockImplementation(async () => json(openaiReply));
    const efforts = reasoningEfforts(model);
    for (const effort of efforts) {
      const adapter = new OpenAIProviderAdapter({ id: "test", defaultModel: model, reasoningEffort: effort, reasoningMode: "pro" });
      await adapter.chat({ ...request, model }, auth);
      const [url, options] = fetch.mock.calls.at(-1)!;
      const body = JSON.parse(options?.body as string);
      expect(String(url)).toContain("/responses");
      expect(body.reasoning).toEqual({ effort, mode: "pro" });
      expect(body.temperature).toBe(effort === "none" ? 0.5 : undefined);
      expect(body.tools[0].type).toBe("function");
    }
    expect(efforts.includes("none")).toBe(!["gpt-6-astra", "gpt-6.1-sol", "gpt-6.2-astra", "gpt-6.2-sol"].includes(model));
    expect(reasoningEfforts(model, "codex")).toEqual(["low", "medium", "high", "xhigh", "max"]);
    expect(modelCapabilities(model, "codex")?.reasoningModes).toBeUndefined();
  });

  it("omits default controls, accepts mode without effort, and rejects unsupported modes", () => {
    expect(reasoningPayload("gpt-6-sol", undefined)).toBeUndefined();
    expect(reasoningPayload("gpt-6-sol", undefined, "openai", "standard")).toEqual({ mode: "standard" });
    expect(temperatureForModel("gpt-6-sol", undefined, 0.4)).toBeUndefined();
    expect(temperatureForModel("custom-model", undefined, 0.4)).toBe(0.4);
    expect(() => reasoningPayload("custom-model", "high", "openai", "pro")).toThrow("verified model");
    expect(() => reasoningPayload("gpt-6-sol", "high", "codex", "pro")).toThrow("reasoning mode");
    for (const provider of [
      { id: "test", type: "openai", defaultModel: "gpt-4o", reasoningMode: "pro" },
      { id: "test", type: "codex", defaultModel: "gpt-6-sol", reasoningMode: "pro" },
      { id: "test", type: "openai", defaultModel: "gpt-6-astra", reasoningEffort: "none" }
    ]) {
      const config = createDefaultConfigObject();
      expect(() => parseConfig({ ...config, runtime: { ...config.runtime, providers: [provider] } })).toThrow();
    }
    expect(providerTuningLabel({ id: "test", type: "openai", defaultModel: "gpt-6-sol", reasoningMode: "pro" })).toContain("mode: pro");
    expect(reasoningPayload("gpt-6-astra", "none", "azure-foundry")).toEqual({ effort: "none" });
    expect(reasoningPayload("gpt-6-astra", "none", "openai")).toBeUndefined();
    expect(temperatureForModel("gpt-6-astra", "none", 0.4, "azure-foundry")).toBe(0.4);
  });

  it("keeps GPT-6.1 Sol default omission and Azure none separate from OpenAI/Codex restrictions", async () => {
    const fetch = vi.spyOn(globalThis, "fetch").mockResolvedValue(json(openaiReply));
    const adapter = new OpenAIProviderAdapter({ id: "test", defaultModel: "gpt-6.1-sol" });
    await adapter.chat({ ...request, model: "gpt-6.1-sol" }, auth);
    const body = JSON.parse(fetch.mock.calls[0][1]?.body as string);
    expect(String(fetch.mock.calls[0][0])).toContain("/responses");
    expect(body).not.toHaveProperty("reasoning");
    expect(body).not.toHaveProperty("temperature");
    for (const type of ["openai", "codex"] as const) {
      const provider = { id: "test", type, defaultModel: "gpt-6.1-sol", reasoningEffort: "none" as const };
      expect(providerTuningErrors(provider)).not.toEqual([]);
      expect(reasoningPayload(provider.defaultModel, "none", type)).toBeUndefined();
    }
    expect(reasoningPayload("gpt-6.1-sol", "none", "azure-foundry")).toEqual({ effort: "none" });
    expect(temperatureForModel("gpt-6.1-sol", "none", 0.4, "azure-foundry")).toBe(0.4);
    expect(temperatureForModel("gpt-6.1-sol", "none", 0.4, "openai")).toBeUndefined();
  });

  it.each(["gpt-6.3-astra", "gpt-6.2-astra", "gpt-6.2-sol", "gpt-6.1-terra", "gpt-6.1-sol", "gpt-6-sol", "gpt-6-luna", "gpt-6-astra"])("preserves Codex streaming and tool contracts for %s", async model => {
    const fetch = vi.spyOn(globalThis, "fetch").mockImplementation(async () => new Response(`event: response.completed\ndata: ${JSON.stringify({ type: "response.completed", response: openaiReply })}\n\n`));
    const adapter = new CodexProviderAdapter({ id: "test", defaultModel: model, reasoningEffort: "max" });
    expect((await adapter.chat({ ...request, model }, auth)).output.content).toBe("hello");
    const options = fetch.mock.calls[0][1]!;
    const body = JSON.parse(options.body as string);
    expect(body).toMatchObject({ model, reasoning: { effort: "max" }, stream: true, store: false, parallel_tool_calls: true, tool_choice: "auto" });
    expect(new Headers(options.headers).get("session_id")).toBe(request.sessionId);
    expect(body.instructions).toContain("runtime guidance");
    expect(body).not.toHaveProperty("temperature");
  });

  it("keeps Astra 6.3 on standard Responses and requires explicit repair of saved Pro mode", async () => {
    const model = "gpt-6.3-astra";
    const confirm = vi.fn().mockResolvedValue(true);
    expect(await preserveReasoningMode({ confirm } as unknown as PromptAdapter, "openai", model, "pro")).toEqual({ model });
    expect(confirm).toHaveBeenCalledWith(expect.stringContaining("Reset reasoning mode"), false);
    const select = vi.fn().mockResolvedValueOnce("default");
    await promptReasoningMode({ select } as unknown as PromptAdapter, "openai", model, "pro");
    expect(select.mock.calls[0][1].map((option: { value: string }) => option.value)).toEqual(["default", "standard"]);
    for (const route of ["openai", "azure-foundry"] as const) {
      expect(() => reasoningPayload(model, "high", route, "pro")).toThrow("reasoning mode");
      expect(reasoningEfforts(model, route)).toEqual(["low", "medium", "high", "xhigh", "max"]);
    }
    const fetch = vi.spyOn(globalThis, "fetch").mockResolvedValue(json(openaiReply));
    await new OpenAIProviderAdapter({ id: "test", defaultModel: model, reasoningEffort: "max" }).chat({ ...request, model }, auth);
    const [url, options] = fetch.mock.calls[0];
    expect(String(url)).toContain("/responses");
    const body = JSON.parse(options?.body as string);
    expect(body.reasoning).toEqual({ effort: "max" });
    expect(body).not.toHaveProperty("temperature");
  });

  it.each(["gpt-6.3-astra", "gpt-6.2-astra", "gpt-6.2-sol", "gpt-6.1-terra"])("bounds %s by exact serving route", defaultModel => {
    const base = { id: "test", defaultModel };
    const expected = { contextWindowTokens: 1050000, maxInputTokens: 922000, reservedOutputTokens: 128000, checkedAt: "2026-12-31" };
    expect(resolveContextLimits({ ...base, type: "openai" })).toMatchObject(expected);
    expect(resolveContextLimits({ ...base, type: "azure-foundry", defaultModel: "deployment", underlyingModel: defaultModel, resourceName: "test", authMode: "api-key", endpointFlavor: "openai-resource" })).toMatchObject(expected);
    expect(resolveContextLimits({ ...base, type: "codex" }).source).toBe("fallback");
    expect(modelCapabilities(defaultModel + "-custom")).toBeUndefined();
    expect(reasoningEfforts(defaultModel, "codex")).not.toContain("none");
  });

  it("offers pro with cost guidance only on verified API routes", async () => {
    const select = vi.fn().mockResolvedValueOnce("pro").mockResolvedValueOnce("default");
    const prompts = { select } as unknown as PromptAdapter;
    expect(await promptReasoningMode(prompts, "openai", "gpt-6-sol")).toBe("pro");
    expect(select.mock.calls[0][1].find((choice: { value: string }) => choice.value === "pro").name).toContain("cost");
    expect(await promptReasoningMode(prompts, "azure-foundry", "gpt-6-luna", "standard")).toBeUndefined();
    expect(select.mock.calls[1][2]).toBe("standard");
    expect(await promptReasoningMode(prompts, "azure-foundry", "deployment-name")).toBeUndefined();
    expect(select).toHaveBeenCalledTimes(2);
  });
});

describe("current Claude thinking", () => {
  it.each(["claude-fable-5", "claude-mythos-5", "claude-opus-4-7", "claude-opus-4-8"])("maps %s without unsupported sampling or prefix-binding controls", async model => {
    const fetch = vi.spyOn(globalThis, "fetch").mockResolvedValue(json({ id: "reply", type: "message", role: "assistant", model, content: [{ type: "text", text: "hello" }], stop_reason: "end_turn", usage: { input_tokens: 1, output_tokens: 1 } }));
    await new AnthropicProviderAdapter({ id: "test", defaultModel: model, thinkingMode: "adaptive", thinkingEffort: "xhigh" }).chat({ ...request, model }, auth);
    const options = fetch.mock.calls[0][1]!;
    const body = JSON.parse(options.body as string);
    expect(body.thinking).toEqual({ type: "adaptive" });
    expect(body.output_config).toEqual({ effort: "xhigh" });
    expect(body).not.toHaveProperty("temperature");
    expect(new Headers(options.headers).get("anthropic-beta")).toBeNull();
    expect(body.max_tokens).toBe(model.includes("opus") ? 4096 : 16384);
  });

  it("validates workspace IDs and supports explicit clearing in setup", async () => {
    const input = vi.fn().mockResolvedValueOnce("invalid workspace").mockResolvedValueOnce(" wrkspc_test123 ").mockResolvedValueOnce("");
    const prompts = { input } as unknown as PromptAdapter;
    expect(await promptAnthropicWorkspaceId(prompts)).toBe("wrkspc_test123");
    expect(await promptAnthropicWorkspaceId(prompts, "wrkspc_test123")).toBeUndefined();
    const config = createDefaultConfigObject();
    const withProvider = (workspaceId: string) => ({ ...config, runtime: { ...config.runtime, providers: [{ id: "test", type: "anthropic", defaultModel: "claude-sonnet-5", workspaceId }] } });
    expect(parseConfig(withProvider("wrkspc_test123")).runtime.providers[0]).toMatchObject({ workspaceId: "wrkspc_test123" });
    expect(() => parseConfig(withProvider("bad\r\nheader"))).toThrow();
  });
  it.each(["claude-opus-5-6", "claude-sonnet-5-6", "claude-fable-5-2", "claude-mythos-5-2", "claude-opus-5-5", "claude-sonnet-5-5", "claude-fable-5-1", "claude-mythos-5-1"])("validates all efforts and supported adaptive thinking for %s", async model => {
    const provider = { id: "test", type: "anthropic" as const, defaultModel: model };
    for (const thinkingEffort of ["low", "medium", "high", "xhigh", "max"] as const) {
      expect(anthropicThinking({ ...provider, thinkingEffort })).toEqual({ output_config: { effort: thinkingEffort } });
    }
    for (const settings of [{ thinkingMode: "disabled" as const }, { thinkingBudgetTokens: 2048 }, { thinkingMode: "enabled" as const, thinkingBudgetTokens: 2048 }]) {
      expect(providerTuningErrors({ ...provider, ...settings })).not.toEqual([]);
    }
    expect(resolveContextLimits(provider)).toMatchObject({ contextWindowTokens: 1000000, reservedOutputTokens: 128000 });
    expect(providerTuningLabel(provider)).toContain(["claude-opus-5-5", "claude-opus-5-6", "claude-sonnet-5-6"].includes(model) ? "medium (provider default)" : "high (provider default)");
    const select = vi.fn().mockResolvedValueOnce("adaptive").mockResolvedValueOnce("max");
    expect(await promptAnthropicThinking({ select } as unknown as PromptAdapter, model)).toEqual({ thinkingMode: "adaptive", thinkingEffort: "max" });
    expect(select.mock.calls[0][1].map((choice: { value: string }) => choice.value)).toEqual(["default", "adaptive"]);
  });

  it.each(["claude-opus-5-6", "claude-sonnet-5-6", "claude-fable-5-2", "claude-mythos-5-2", "claude-opus-5-5", "claude-sonnet-5-5", "claude-fable-5-1", "claude-mythos-5-1"])("replays empty signed thinking and tool results after adapter restart and context changes for %s", async model => {
    const blocks: Array<Record<string, unknown>> = [{ type: "thinking", thinking: "", signature: "opaque-signature" }, { type: "tool_use", id: "tool-1", name: "", input: {} }];
    const fetch = vi.spyOn(globalThis, "fetch").mockImplementation(async (_url, options) => {
      blocks[1].name = JSON.parse(options?.body as string).tools[0].name;
      return anthropicStream(blocks);
    });
    const config = { id: "test", defaultModel: model, thinkingEffort: "max" as const };
    const first = await new AnthropicProviderAdapter(config).chat({ ...request, model }, auth);
    expect(first.output.content).toBe("");
    const persisted = JSON.parse(JSON.stringify(first.output));
    await new AnthropicProviderAdapter(config).chat({ ...request, model, messages: [
      { role: "system", content: "updated bounded guidance after compaction" },
      { role: "user", content: "summary of earlier turns" }, persisted,
      { role: "assistant", content: "", toolCallId: "tool-1", toolName: "fs.read", metadata: { toolArgumentsJson: "{}" } },
      { role: "tool", content: "file content", toolCallId: "tool-1" }
    ] }, auth);
    const options = fetch.mock.calls[1][1]!;
    const body = JSON.parse(options.body as string);
    expect(new Headers(options.headers).get("anthropic-beta")).toContain("thinking-binding-controls-2026-08-01");
    expect(body.thinking).toEqual({ type: "adaptive", block_binding: { prefix_mismatch_behavior: "drop_block" } });
    expect(body.messages.filter((m: { role: string }) => m.role === "assistant")).toEqual([{ role: "assistant", content: blocks }]);
    expect(body.messages.at(-1).content[0]).toMatchObject({ type: "tool_result", tool_use_id: "tool-1", content: "file content" });
    expect(body).not.toHaveProperty("temperature");
    expect(body).not.toHaveProperty("tool_choice");
    expect(body.max_tokens).toBe(16384);
    expect(body.stream).toBe(true);
    expect(body.output_config).toEqual({ effort: "max" });
  });

  it("rejects incompatible thinking before transport and maps explicit output limits", async () => {
    const fetch = vi.spyOn(globalThis, "fetch").mockImplementation(async () => anthropicStream([{ type: "text", text: "hello" }]));
    const model = "claude-opus-5-5";
    await expect(new AnthropicProviderAdapter({ id: "test", defaultModel: model, thinkingMode: "disabled" }).chat({ ...request, model }, auth)).rejects.toThrow("verified support");
    expect(fetch).not.toHaveBeenCalled();
    await new AnthropicProviderAdapter({ id: "test", defaultModel: model, maxOutputTokens: 32000 }).chat({ ...request, model }, auth);
    expect(JSON.parse(fetch.mock.calls[0][1]?.body as string).max_tokens).toBe(32000);
    const input = vi.fn().mockResolvedValueOnce("0").mockResolvedValueOnce("128001").mockResolvedValueOnce("1.5").mockResolvedValueOnce("32000").mockResolvedValueOnce("");
    const prompts = { input } as unknown as PromptAdapter;
    expect(await promptAnthropicOutputLimit(prompts, model, 16000)).toBe(32000);
    expect(await promptAnthropicOutputLimit(prompts, model)).toBeUndefined();
    expect(await promptAnthropicOutputLimit(prompts, "claude-sonnet-4-6")).toBeUndefined();
    expect(providerTuningErrors({ id: "a", type: "anthropic", defaultModel: "claude-sonnet-4-6", thinkingBudgetTokens: 4096, maxOutputTokens: 4096 })).toContain("maxOutputTokens must be greater than thinkingBudgetTokens.");
    expect(providerTuningErrors({ id: "a", type: "anthropic", defaultModel: "claude-haiku-4-5", maxOutputTokens: 128000 })).toContain("Model 'claude-haiku-4-5' supports at most 64000 output tokens.");
  });
});
