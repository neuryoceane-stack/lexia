import type { AiUsageFeature, AiUsageStatus } from "@/lib/db/schema";
import { estimateCostMicroUsd } from "@/lib/ai-pricing";

export type AiTokenUsage = {
  inputTokens: number | null;
  outputTokens: number | null;
};

export type AiUsageDraft = {
  userId: string | null;
  feature: AiUsageFeature;
  model: string;
  status: AiUsageStatus;
  inputTokens: number | null;
  outputTokens: number | null;
  estimatedCostMicroUsd: number | null;
};

type UsageReader<T> = (result: T) => AiTokenUsage;

export type AiUsageDeps = {
  /** Injecté par les tests. En production, l'écriture part après la réponse. */
  record: (draft: AiUsageDraft) => Promise<void>;
};

/**
 * Exécute un appel IA et prépare une ligne d'usage, y compris si l'appel échoue.
 * Une erreur d'enregistrement ne remonte pas : l'appel réussit ou échoue pour lui-même.
 * En erreur, les tokens et le coût restent null (le SDK ne fournit pas l'usage).
 */
export async function withAiUsage<T>(
  input: {
    userId: string | null;
    feature: AiUsageFeature;
    model: string;
    call: () => Promise<T>;
    readUsage?: UsageReader<T>;
  },
  deps?: AiUsageDeps,
): Promise<T> {
  try {
    const result = await input.call();
    const usage = input.readUsage?.(result) ?? { inputTokens: null, outputTokens: null };
    await deliver(draftOf(input, "ok", usage.inputTokens, usage.outputTokens), deps);
    return result;
  } catch (error) {
    await deliver(draftOf(input, "error", null, null), deps);
    throw error;
  }
}

export function readAnthropicTokenUsage(response: unknown): AiTokenUsage {
  const usage = usageRecord(response);
  return {
    inputTokens: asTokenCount(usage?.input_tokens),
    outputTokens: asTokenCount(usage?.output_tokens),
  };
}

export function readOpenAiTokenUsage(response: unknown): AiTokenUsage {
  const usage = usageRecord(response);
  return {
    inputTokens: asTokenCount(usage?.prompt_tokens),
    outputTokens: asTokenCount(usage?.completion_tokens),
  };
}

function draftOf(
  input: { userId: string | null; feature: AiUsageFeature; model: string },
  status: AiUsageStatus,
  inputTokens: number | null,
  outputTokens: number | null,
): AiUsageDraft {
  const tokensIn = status === "error" ? null : inputTokens;
  const tokensOut = status === "error" ? null : outputTokens;
  return {
    userId: input.userId,
    feature: input.feature,
    model: input.model,
    status,
    inputTokens: tokensIn,
    outputTokens: tokensOut,
    estimatedCostMicroUsd:
      status === "error" ? null : estimateCostMicroUsd(input.model, tokensIn, tokensOut),
  };
}

async function deliver(draft: AiUsageDraft, deps: AiUsageDeps | undefined): Promise<void> {
  if (deps) {
    try {
      await deps.record(draft);
    } catch (error) {
      console.error("[ai_usage]", error);
    }
    return;
  }
  const { runAfterResponse } = await import("@/lib/after-response");
  const { persistAiUsage } = await import("@/lib/ai-usage-store");
  runAfterResponse(() => persistAiUsage(draft));
}

function usageRecord(response: unknown): Record<string, unknown> | null {
  if (!response || typeof response !== "object" || !("usage" in response)) return null;
  const usage = (response as { usage?: unknown }).usage;
  if (!usage || typeof usage !== "object") return null;
  return usage as Record<string, unknown>;
}

function asTokenCount(value: unknown): number | null {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) return null;
  return Math.round(value);
}
