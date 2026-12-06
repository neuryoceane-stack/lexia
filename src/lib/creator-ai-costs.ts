/**
 * Coûts IA créateur (K8b) : agrégations pures et lecture agrégée.
 */

import { sql, type SQL } from "drizzle-orm";
import type { AiUsageFeature } from "@/lib/db/schema";
import { isMissingAnalyticsTable } from "@/lib/analytics-tables";
import {
  cohortStartSeconds,
  eventsWindowStartSeconds,
  periodLabel,
  parseCreatorAnalyticsPeriod,
  type CreatorAnalyticsPeriod,
} from "@/lib/creator-funnel";
import { DAY_MS, type Queryable } from "@/lib/creator-students";

export { parseCreatorAnalyticsPeriod, type CreatorAnalyticsPeriod };

export const FEATURE_DISPLAY: Readonly<
  Record<AiUsageFeature, { label: string; order: number }>
> = {
  ocr_photo: { label: "Photo", order: 0 },
  ocr_pdf: { label: "PDF", order: 1 },
  translate: { label: "Traduction", order: 2 },
  segment: { label: "Segmentation", order: 3 },
  other: { label: "Autre", order: 4 },
};

export type AiCostsByFeature = {
  feature: AiUsageFeature;
  label: string;
  costUsd: number;
  callCount: number;
};

export type AiCostsByModel = {
  model: string;
  costUsd: number;
  callCount: number;
};

export type AiCostsDailyPoint = {
  day: string;
  costUsd: number;
  callCount: number;
};

export type AiCostsReadyResponse = {
  collectionInactive: false;
  period: CreatorAnalyticsPeriod;
  periodLabel: string;
  totalCostUsd: number;
  totalCalls: number;
  errorCalls: number;
  studentsWithCalls: number;
  averageCostPerStudentUsd: number | null;
  byFeature: AiCostsByFeature[];
  byModel: AiCostsByModel[];
  daily: AiCostsDailyPoint[];
};

export type AiCostsResponse = { collectionInactive: true } | AiCostsReadyResponse;

export type AiUsageAggregateRow = {
  feature: string;
  model: string;
  status: string;
  userId: string | null;
  estimatedCostMicroUsd: number | null;
  createdAtSeconds: number;
};

export function microUsdToUsd(micro: number): number {
  if (!Number.isFinite(micro)) return 0;
  return Math.round((micro / 1_000_000) * 100) / 100;
}

export function aggregateAiCosts(
  rows: readonly AiUsageAggregateRow[],
  period: CreatorAnalyticsPeriod,
  now: Date,
): Omit<AiCostsReadyResponse, "collectionInactive"> {
  const totalCalls = rows.length;
  const errorCalls = rows.filter((row) => row.status === "error").length;

  const okRows = rows.filter((row) => row.status === "ok");
  const totalMicro = okRows.reduce(
    (sum, row) => sum + (row.estimatedCostMicroUsd ?? 0),
    0,
  );

  const studentsWithCalls = new Set<string>();
  for (const row of rows) {
    if (row.userId) studentsWithCalls.add(row.userId);
  }

  const averageCostPerStudentUsd =
    studentsWithCalls.size > 0 ? microUsdToUsd(totalMicro / studentsWithCalls.size) : null;

  const byFeature = aggregateByFeature(okRows, rows);
  const byModel = aggregateByModel(okRows);
  const daily = buildDailySeries(rows, period, now);

  return {
    period,
    periodLabel: periodLabel(period),
    totalCostUsd: microUsdToUsd(totalMicro),
    totalCalls,
    errorCalls,
    studentsWithCalls: studentsWithCalls.size,
    averageCostPerStudentUsd,
    byFeature,
    byModel,
    daily,
  };
}

function aggregateByFeature(
  okRows: readonly AiUsageAggregateRow[],
  allRows: readonly AiUsageAggregateRow[],
): AiCostsByFeature[] {
  const costByFeature = new Map<AiUsageFeature, number>();
  const callsByFeature = new Map<AiUsageFeature, number>();

  for (const feature of Object.keys(FEATURE_DISPLAY) as AiUsageFeature[]) {
    costByFeature.set(feature, 0);
    callsByFeature.set(feature, 0);
  }

  for (const row of okRows) {
    const feature = assertFeature(row.feature);
    costByFeature.set(
      feature,
      (costByFeature.get(feature) ?? 0) + (row.estimatedCostMicroUsd ?? 0),
    );
  }
  for (const row of allRows) {
    const feature = assertFeature(row.feature);
    callsByFeature.set(feature, (callsByFeature.get(feature) ?? 0) + 1);
  }

  return (Object.keys(FEATURE_DISPLAY) as AiUsageFeature[])
    .sort((a, b) => FEATURE_DISPLAY[a].order - FEATURE_DISPLAY[b].order)
    .map((feature) => ({
      feature,
      label: FEATURE_DISPLAY[feature].label,
      costUsd: microUsdToUsd(costByFeature.get(feature) ?? 0),
      callCount: callsByFeature.get(feature) ?? 0,
    }));
}

function aggregateByModel(okRows: readonly AiUsageAggregateRow[]): AiCostsByModel[] {
  const micro = new Map<string, number>();
  const calls = new Map<string, number>();
  for (const row of okRows) {
    const model = row.model.trim() || "inconnu";
    micro.set(model, (micro.get(model) ?? 0) + (row.estimatedCostMicroUsd ?? 0));
    calls.set(model, (calls.get(model) ?? 0) + 1);
  }
  return [...micro.entries()]
    .map(([model, costMicro]) => ({
      model,
      costUsd: microUsdToUsd(costMicro),
      callCount: calls.get(model) ?? 0,
    }))
    .sort((a, b) => b.costUsd - a.costUsd || b.callCount - a.callCount);
}

/** Jours calendaires UTC, coût des appels ok uniquement. */
export function buildDailySeries(
  rows: readonly AiUsageAggregateRow[],
  period: CreatorAnalyticsPeriod,
  now: Date,
): AiCostsDailyPoint[] {
  const costByDay = new Map<string, number>();
  const callsByDay = new Map<string, number>();

  for (const row of rows) {
    const day = utcDayKey(row.createdAtSeconds);
    callsByDay.set(day, (callsByDay.get(day) ?? 0) + 1);
    if (row.status === "ok") {
      costByDay.set(day, (costByDay.get(day) ?? 0) + (row.estimatedCostMicroUsd ?? 0));
    }
  }

  const days = enumerateDaysInPeriod(period, now, [...callsByDay.keys()]);
  return days.map((day) => ({
    day,
    costUsd: microUsdToUsd(costByDay.get(day) ?? 0),
    callCount: callsByDay.get(day) ?? 0,
  }));
}

export function utcDayKey(unixSeconds: number): string {
  const date = new Date(unixSeconds * 1000);
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function enumerateDaysInPeriod(
  period: CreatorAnalyticsPeriod,
  now: Date,
  eventDays: readonly string[],
): string[] {
  if (period === "tout") {
    const unique = [...new Set(eventDays)].sort();
    return unique;
  }
  const start = cohortStartSeconds(period, now);
  if (start == null) return [];
  const out: string[] = [];
  const cursor = new Date(start * 1000);
  cursor.setUTCHours(0, 0, 0, 0);
  const end = new Date(now);
  end.setUTCHours(0, 0, 0, 0);
  while (cursor.getTime() <= end.getTime()) {
    out.push(utcDayKey(Math.floor(cursor.getTime() / 1000)));
    cursor.setUTCDate(cursor.getUTCDate() + 1);
  }
  return out;
}

function assertFeature(value: string): AiUsageFeature {
  if (value in FEATURE_DISPLAY) return value as AiUsageFeature;
  return "other";
}

async function rowsOf<T>(database: Queryable, query: SQL): Promise<T[]> {
  const result = await database.all<T>(query);
  if (!Array.isArray(result)) throw new Error("Réponse SQL inattendue");
  return result;
}

function windowFilter(startSeconds: number | null): SQL {
  if (startSeconds == null) return sql`1 = 1`;
  return sql`created_at >= ${startSeconds}`;
}

async function loadAiUsageRows(
  database: Queryable,
  startSeconds: number | null,
): Promise<AiUsageAggregateRow[]> {
  const rows = await rowsOf<{
    feature: unknown;
    model: unknown;
    status: unknown;
    user_id: unknown;
    estimated_cost_micro_usd: unknown;
    created_at: unknown;
  }>(
    database,
    sql`
      SELECT
        feature,
        model,
        status,
        user_id,
        estimated_cost_micro_usd,
        created_at
      FROM ai_usage_events
      WHERE ${windowFilter(startSeconds)}
    `,
  );

  return rows.map((row) => ({
    feature: readString(row.feature, "feature"),
    model: readString(row.model, "model"),
    status: readString(row.status, "status"),
    userId: readNullableString(row.user_id),
    estimatedCostMicroUsd: readNullableMicro(row.estimated_cost_micro_usd),
    createdAtSeconds: readUnix(row.created_at, "created_at"),
  }));
}

function readString(value: unknown, label: string): string {
  if (typeof value !== "string" || value.length === 0) {
    throw new Error(`Champ invalide (${label})`);
  }
  return value;
}

function readNullableString(value: unknown): string | null {
  if (value == null) return null;
  if (typeof value !== "string") throw new Error("Identifiant invalide");
  return value;
}

function readNullableMicro(value: unknown): number | null {
  if (value == null) return null;
  if (typeof value === "bigint") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

function readUnix(value: unknown, label: string): number {
  if (value == null) throw new Error(`Horodatage manquant (${label})`);
  if (typeof value === "bigint") {
    const parsed = Number(value);
    if (!Number.isFinite(parsed)) throw new Error(`Horodatage invalide (${label})`);
    return parsed;
  }
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    if (!Number.isFinite(parsed)) throw new Error(`Horodatage invalide (${label})`);
    return parsed;
  }
  throw new Error(`Horodatage invalide (${label})`);
}

export async function loadAiCosts(
  database: Queryable,
  period: CreatorAnalyticsPeriod,
  now = new Date(),
): Promise<AiCostsResponse> {
  const startSeconds = eventsWindowStartSeconds(period, now);
  try {
    const rows = await loadAiUsageRows(database, startSeconds);
    return { collectionInactive: false, ...aggregateAiCosts(rows, period, now) };
  } catch (error) {
    if (isMissingAnalyticsTable(error)) {
      return { collectionInactive: true };
    }
    throw error;
  }
}