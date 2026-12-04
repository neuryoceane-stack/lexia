import "server-only";

import { db } from "@/lib/db";
import { aiUsageEvents } from "@/lib/db/schema";
import { isMissingAnalyticsTable } from "@/lib/analytics-tables";
import type { AiUsageDraft } from "@/lib/ai-usage";

export async function persistAiUsage(draft: AiUsageDraft): Promise<void> {
  try {
    await db.insert(aiUsageEvents).values({
      id: crypto.randomUUID(),
      userId: draft.userId || null,
      feature: draft.feature,
      model: draft.model,
      inputTokens: draft.inputTokens,
      outputTokens: draft.outputTokens,
      estimatedCostMicroUsd: draft.estimatedCostMicroUsd,
      status: draft.status,
      createdAt: new Date(),
    });
  } catch (error) {
    if (isMissingAnalyticsTable(error)) return;
    console.error("[ai_usage]", error);
  }
}
