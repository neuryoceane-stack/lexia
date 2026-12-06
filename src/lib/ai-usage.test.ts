import assert from "node:assert/strict";
import { test } from "node:test";
import { estimateCostMicroUsd } from "./ai-pricing";
import { readAnthropicTokenUsage, readOpenAiTokenUsage, withAiUsage } from "./ai-usage";
import type { AiUsageDraft } from "./ai-usage";

test("le coût Sonnet 4.6 est 3 USD et 15 USD par million de tokens", () => {
  assert.equal(estimateCostMicroUsd("claude-sonnet-4-6", 1_000_000, 0), 3_000_000);
  assert.equal(estimateCostMicroUsd("claude-sonnet-4-6", 0, 1_000_000), 15_000_000);
  assert.equal(estimateCostMicroUsd("claude-sonnet-4-6", 1_000, 2), 3_000 + 30);
});

test("le coût gpt-4o est 2,50 USD et 10 USD par million de tokens", () => {
  assert.equal(estimateCostMicroUsd("gpt-4o", 1_000_000, 0), 2_500_000);
  assert.equal(estimateCostMicroUsd("gpt-4o", 0, 1_000_000), 10_000_000);
  assert.equal(estimateCostMicroUsd("gpt-4o", 1, 0), 3);
  assert.equal(estimateCostMicroUsd("gpt-4o", 1, 1), 13);
});

test("un modèle ou un compteur inconnu laisse le coût à null", () => {
  assert.equal(estimateCostMicroUsd("claude-sonnet-5", 10, 10), null);
  assert.equal(estimateCostMicroUsd("claude-sonnet-4-6", null, 10), null);
  assert.equal(estimateCostMicroUsd("claude-sonnet-4-6", 10, null), null);
  assert.equal(estimateCostMicroUsd("gpt-4o", -1, 1), null);
});

test("withAiUsage enregistre les tokens et le coût quand l'appel réussit", async () => {
  const rows: AiUsageDraft[] = [];
  const result = await withAiUsage(
    {
      userId: "eleve-1",
      feature: "translate",
      model: "claude-sonnet-4-6",
      readUsage: readAnthropicTokenUsage,
      call: async () => ({ usage: { input_tokens: 1000, output_tokens: 20 }, text: "ok" }),
    },
    {
      record: async (row) => {
        rows.push(row);
      },
    },
  );
  assert.equal(result.text, "ok");
  assert.equal(rows.length, 1);
  assert.equal(rows[0]?.status, "ok");
  assert.equal(rows[0]?.inputTokens, 1000);
  assert.equal(rows[0]?.outputTokens, 20);
  assert.equal(rows[0]?.estimatedCostMicroUsd, 3_000 + 300);
});

test("un échec d'appel enregistre status error et des tokens null, puis relance l'erreur", async () => {
  const rows: AiUsageDraft[] = [];
  await assert.rejects(
    () =>
      withAiUsage(
        {
          userId: "eleve-1",
          feature: "ocr_photo",
          model: "claude-sonnet-4-6",
          readUsage: readAnthropicTokenUsage,
          call: async () => {
            throw new Error("anthropic down");
          },
        },
        {
          record: async (row) => {
            rows.push(row);
          },
        },
      ),
    /anthropic down/,
  );
  assert.equal(rows.length, 1);
  assert.equal(rows[0]?.status, "error");
  assert.equal(rows[0]?.inputTokens, null);
  assert.equal(rows[0]?.outputTokens, null);
  assert.equal(rows[0]?.estimatedCostMicroUsd, null);
});

test("une erreur d'enregistrement ne fait pas échouer l'appel", async () => {
  const result = await withAiUsage(
    {
      userId: "eleve-1",
      feature: "segment",
      model: "claude-sonnet-4-6",
      call: async () => "réponse",
    },
    {
      record: async () => {
        throw new Error("no such table: ai_usage_events");
      },
    },
  );
  assert.equal(result, "réponse");
});

test("gpt-4o sans usage exposé garde les tokens à null", async () => {
  const rows: AiUsageDraft[] = [];
  await withAiUsage(
    {
      userId: "eleve-1",
      feature: "ocr_photo",
      model: "gpt-4o",
      readUsage: readOpenAiTokenUsage,
      call: async () => ({ choices: [{ message: { content: "texte" } }] }),
    },
    {
      record: async (row) => {
        rows.push(row);
      },
    },
  );
  assert.equal(rows[0]?.model, "gpt-4o");
  assert.equal(rows[0]?.inputTokens, null);
  assert.equal(rows[0]?.outputTokens, null);
  assert.equal(rows[0]?.estimatedCostMicroUsd, null);
});

test("gpt-4o lit prompt_tokens et completion_tokens", () => {
  assert.deepEqual(
    readOpenAiTokenUsage({ usage: { prompt_tokens: 12, completion_tokens: 4 } }),
    { inputTokens: 12, outputTokens: 4 },
  );
});
