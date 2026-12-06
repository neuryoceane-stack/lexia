/**
 * Entonnoir créateur (K8b) : calculs purs et lecture agrégée.
 * Cohorte = élèves inscrits sur la période ; les jalons métier ne tiennent pas compte de la date du jalon.
 */

import { sql, type SQL } from "drizzle-orm";
import { sharePercent, type Queryable, DAY_MS } from "@/lib/creator-students";
import { isMissingAnalyticsTable } from "@/lib/analytics-tables";

export const CREATOR_ANALYTICS_PERIODS = ["7", "30", "tout"] as const;
export type CreatorAnalyticsPeriod = (typeof CREATOR_ANALYTICS_PERIODS)[number];

export const FUNNEL_STEP_META = [
  { id: "enrolled", label: "Inscrits" },
  { id: "first_list", label: "Première liste créée" },
  { id: "first_revision", label: "Première révision" },
  { id: "weekly_goal_reached", label: "Objectif hebdomadaire atteint" },
  { id: "trial_started", label: "Essai démarré" },
  { id: "subscribed", label: "Abonné" },
] as const;

export type FunnelStepId = (typeof FUNNEL_STEP_META)[number]["id"];

/** Étapes où le taux « depuis l'étape précédente » a du sens (suite linéaire). */
export const FUNNEL_SEQUENTIAL_STEP_IDS: ReadonlySet<FunnelStepId> = new Set([
  "first_list",
  "first_revision",
]);

export type FunnelStep = {
  id: FunnelStepId;
  label: string;
  count: number;
  /** null sauf « Première liste » et « Première révision » (suite linéaire). */
  percentFromPrevious: number | null;
  /** null si la cohorte est vide. */
  percentFromSignup: number | null;
};

export type BillingEventsNote = {
  trialStartedFirstAt: string | null;
  subscribedFirstAt: string | null;
};

export type FunnelReadyResponse = {
  collectionInactive: false;
  period: CreatorAnalyticsPeriod;
  periodLabel: string;
  cohortCount: number;
  steps: FunnelStep[];
  billingEventsNote: BillingEventsNote;
};

export type FunnelResponse = { collectionInactive: true } | FunnelReadyResponse;

export type FunnelRawCounts = {
  enrolled: number;
  firstList: number;
  firstRevision: number;
  weeklyGoalReached: number;
  trialStarted: number;
  subscribed: number;
};

const PERIOD_LABELS: Record<CreatorAnalyticsPeriod, string> = {
  "7": "7 derniers jours (inscriptions)",
  "30": "30 derniers jours (inscriptions)",
  tout: "Toutes les inscriptions",
};

export function parseCreatorAnalyticsPeriod(
  value: string | null | undefined,
): CreatorAnalyticsPeriod | null {
  if (value === "7" || value === "30" || value === "tout") return value;
  return null;
}

export function periodLabel(period: CreatorAnalyticsPeriod): string {
  return PERIOD_LABELS[period];
}

/** Début de fenêtre d'inscription (secondes Unix), ou null pour « tout ». */
export function cohortStartSeconds(period: CreatorAnalyticsPeriod, now: Date): number | null {
  if (period === "tout") return null;
  const days = period === "7" ? 7 : 30;
  return Math.floor((now.getTime() - days * DAY_MS) / 1000);
}

/** Début de fenêtre pour filtrer les événements IA (secondes Unix). */
export function eventsWindowStartSeconds(period: CreatorAnalyticsPeriod, now: Date): number | null {
  return cohortStartSeconds(period, now);
}

export function buildFunnelSteps(counts: FunnelRawCounts): FunnelStep[] {
  const ordered = [
    counts.enrolled,
    counts.firstList,
    counts.firstRevision,
    counts.weeklyGoalReached,
    counts.trialStarted,
    counts.subscribed,
  ];

  return FUNNEL_STEP_META.map((meta, index) => {
    const count = sanitizeCount(ordered[index] ?? 0);
    const previous = index > 0 ? sanitizeCount(ordered[index - 1] ?? 0) : null;
    const percentFromPrevious =
      FUNNEL_SEQUENTIAL_STEP_IDS.has(meta.id) && previous != null
        ? sharePercent(count, previous)
        : null;
    return {
      id: meta.id,
      label: meta.label,
      count,
      percentFromPrevious,
      percentFromSignup: sharePercent(count, counts.enrolled),
    };
  });
}

export function isoFromUnixSeconds(value: unknown): string | null {
  const seconds = coerceUnixSeconds(value);
  if (seconds == null) return null;
  const date = new Date(seconds * 1000);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString();
}

export function buildBillingEventsNote(input: {
  trialStartedFirstAt: unknown;
  subscribedFirstAt: unknown;
}): BillingEventsNote {
  return {
    trialStartedFirstAt: isoFromUnixSeconds(input.trialStartedFirstAt),
    subscribedFirstAt: isoFromUnixSeconds(input.subscribedFirstAt),
  };
}

function sanitizeCount(value: number | undefined): number {
  if (value == null || !Number.isFinite(value) || value < 0) return 0;
  return Math.trunc(value);
}

function coerceUnixSeconds(value: unknown): number | null {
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

function readCount(value: unknown, label: string): number {
  const parsed = coerceUnixSeconds(value);
  if (parsed == null || !Number.isInteger(parsed) || parsed < 0) {
    throw new Error(`Compteur entonnoir invalide (${label})`);
  }
  return parsed;
}

async function rowsOf<T>(database: Queryable, query: SQL): Promise<T[]> {
  const result = await database.all<T>(query);
  if (!Array.isArray(result)) throw new Error("Réponse SQL inattendue");
  return result;
}

function cohortFilter(startSeconds: number | null): SQL {
  if (startSeconds == null) return sql`1 = 1`;
  return sql`u.created_at >= ${startSeconds}`;
}

async function loadFunnelCounts(
  database: Queryable,
  startSeconds: number | null,
): Promise<FunnelRawCounts> {
  const [row] = await rowsOf<{
    enrolled: unknown;
    first_list: unknown;
    first_revision: unknown;
    weekly_goal_reached: unknown;
    trial_started: unknown;
    subscribed: unknown;
  }>(
    database,
    sql`
      WITH cohort AS (
        SELECT u.id AS id
        FROM users u
        WHERE u.role = 'student' AND ${cohortFilter(startSeconds)}
      )
      SELECT
        (SELECT COUNT(*) FROM cohort) AS enrolled,
        (
          SELECT COUNT(DISTINCT c.id)
          FROM cohort c
          WHERE EXISTS (
            SELECT 1
            FROM word_families wf
            INNER JOIN lists l ON l.family_id = wf.id
            WHERE wf.user_id = c.id AND l.source != 'shop'
          )
        ) AS first_list,
        (
          SELECT COUNT(DISTINCT c.id)
          FROM cohort c
          WHERE EXISTS (
            SELECT 1 FROM revisions r WHERE r.user_id = c.id
          )
        ) AS first_revision,
        (
          SELECT COUNT(DISTINCT c.id)
          FROM cohort c
          WHERE EXISTS (
            SELECT 1
            FROM product_events pe
            WHERE pe.user_id = c.id AND pe.name = 'weekly_goal_reached'
          )
        ) AS weekly_goal_reached,
        (
          SELECT COUNT(DISTINCT c.id)
          FROM cohort c
          WHERE EXISTS (
            SELECT 1
            FROM product_events pe
            WHERE pe.user_id = c.id AND pe.name = 'trial_started'
          )
        ) AS trial_started,
        (
          SELECT COUNT(DISTINCT c.id)
          FROM cohort c
          WHERE EXISTS (
            SELECT 1
            FROM product_events pe
            WHERE pe.user_id = c.id AND pe.name = 'subscribed'
          )
        ) AS subscribed
    `,
  );

  if (!row) {
    return {
      enrolled: 0,
      firstList: 0,
      firstRevision: 0,
      weeklyGoalReached: 0,
      trialStarted: 0,
      subscribed: 0,
    };
  }

  return {
    enrolled: readCount(row.enrolled, "enrolled"),
    firstList: readCount(row.first_list, "first_list"),
    firstRevision: readCount(row.first_revision, "first_revision"),
    weeklyGoalReached: readCount(row.weekly_goal_reached, "weekly_goal_reached"),
    trialStarted: readCount(row.trial_started, "trial_started"),
    subscribed: readCount(row.subscribed, "subscribed"),
  };
}

async function loadBillingFirstEvents(database: Queryable): Promise<BillingEventsNote> {
  const [row] = await rowsOf<{
    trial_started_first: unknown;
    subscribed_first: unknown;
  }>(
    database,
    sql`
      SELECT
        (SELECT MIN(created_at) FROM product_events WHERE name = 'trial_started') AS trial_started_first,
        (SELECT MIN(created_at) FROM product_events WHERE name = 'subscribed') AS subscribed_first
    `,
  );
  return buildBillingEventsNote({
    trialStartedFirstAt: row?.trial_started_first ?? null,
    subscribedFirstAt: row?.subscribed_first ?? null,
  });
}

export async function loadFunnel(
  database: Queryable,
  period: CreatorAnalyticsPeriod,
  now = new Date(),
): Promise<FunnelResponse> {
  const startSeconds = cohortStartSeconds(period, now);
  try {
    const [counts, billingEventsNote] = await Promise.all([
      loadFunnelCounts(database, startSeconds),
      loadBillingFirstEvents(database),
    ]);
    const steps = buildFunnelSteps(counts);
    return {
      collectionInactive: false,
      period,
      periodLabel: periodLabel(period),
      cohortCount: counts.enrolled,
      steps,
      billingEventsNote,
    };
  } catch (error) {
    if (isMissingAnalyticsTable(error)) {
      return { collectionInactive: true };
    }
    throw error;
  }
}