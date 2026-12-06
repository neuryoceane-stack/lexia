import "server-only";

import { and, desc, eq, gte, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { productEvents, revisionSessions, users } from "@/lib/db/schema";
import { isMissingAnalyticsTable } from "@/lib/analytics-tables";
import { startOfLocalWeek } from "@/lib/local-calendar";
import { runAfterResponse } from "@/lib/after-response";
import {
  acceptOnce,
  billingMilestoneFromStripeEvent,
  crossesWeeklyGoal,
  serializeEventProps,
  shouldRecordDaily,
  type BillingMilestoneName,
} from "@/lib/product-event-rules";

export type ProductEventName =
  | "login_returned"
  | "paywall_viewed"
  | "checkout_started"
  | "shop_checkout_started"
  | "import_started"
  | "import_succeeded"
  | "import_failed"
  | "weekly_goal_reached"
  | BillingMilestoneName;

export type ImportMode = "photo" | "pdf";
export type ImportSurface = "nouvelle_liste" | "mots_sauvages";

/** Écriture non bloquante. Une erreur, ou l'absence de table, n'interrompt pas la requête. */
export function logEvent(
  name: ProductEventName,
  userId: string | null,
  props?: Record<string, unknown>,
): void {
  runAfterResponse(() => insertProductEvent(name, userId, props));
}

export function logImportEvent(
  name: "import_started" | "import_succeeded" | "import_failed",
  userId: string,
  mode: ImportMode,
  surface: ImportSurface,
): void {
  logEvent(name, userId, { mode, surface });
}

/** Une fois par jour local et par élève. */
export function logDailyEvent(name: "login_returned" | "paywall_viewed", userId: string): void {
  runAfterResponse(() => insertDailyEvent(name, userId));
}

/**
 * Premier passage observé à trialing ou à active.
 * Ne lance pas d'exception : le webhook Stripe doit rester intact.
 */
export async function recordBillingMilestone(input: {
  userId: string | null;
  eventType: string;
  status: string;
  previousStatus: string | null;
  plan: "monthly" | "annual" | null;
}): Promise<void> {
  try {
    const milestone = billingMilestoneFromStripeEvent(input);
    if (!milestone || !input.userId || !input.plan) return;
    const name = acceptOnce(milestone, await hasProductEvent(input.userId, milestone));
    if (!name) return;
    await insertProductEvent(name, input.userId, { plan: input.plan });
  } catch (error) {
    if (isMissingAnalyticsTable(error)) return;
    console.error("[product_events]", error);
  }
}

/**
 * Premier franchissement de l'objectif, sur la session qui vient d'être enregistrée.
 * Ne rejoue pas les semaines passées.
 */
export function noteWeeklyGoalCrossing(input: {
  userId: string;
  wordsInSession: number;
}): void {
  if (!Number.isInteger(input.wordsInSession) || input.wordsInSession <= 0) return;
  runAfterResponse(() => insertWeeklyGoalCrossing(input.userId, input.wordsInSession));
}

async function insertDailyEvent(
  name: "login_returned" | "paywall_viewed",
  userId: string,
): Promise<void> {
  try {
    const now = new Date();
    const [previous] = await db
      .select({ createdAt: productEvents.createdAt })
      .from(productEvents)
      .where(and(eq(productEvents.userId, userId), eq(productEvents.name, name)))
      .orderBy(desc(productEvents.createdAt))
      .limit(1);
    const previousAt = previous?.createdAt ?? null;
    if (!shouldRecordDaily(previousAt, now)) return;
    await insertProductEvent(name, userId);
  } catch (error) {
    if (isMissingAnalyticsTable(error)) return;
    console.error("[product_events]", error);
  }
}

async function insertWeeklyGoalCrossing(userId: string, wordsInSession: number): Promise<void> {
  try {
    if (await hasProductEvent(userId, "weekly_goal_reached")) return;

    const [user] = await db
      .select({ weeklyGoal: users.weeklyGoal })
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);
    const goal = user?.weeklyGoal;
    if (typeof goal !== "number") return;

    const monday = startOfLocalWeek(new Date());
    const [sumRow] = await db
      .select({
        total: sql<number>`coalesce(sum(${revisionSessions.wordsSeen}), 0)`.as("total"),
      })
      .from(revisionSessions)
      .where(and(eq(revisionSessions.userId, userId), gte(revisionSessions.startedAt, monday)));
    const weekTotal = Math.round(Number(sumRow?.total ?? 0));
    if (
      !crossesWeeklyGoal({
        goal,
        weekTotal,
        wordsInSession,
        alreadyRecorded: false,
      })
    ) {
      return;
    }
    await insertProductEvent("weekly_goal_reached", userId);
  } catch (error) {
    if (isMissingAnalyticsTable(error)) return;
    console.error("[product_events]", error);
  }
}

async function hasProductEvent(userId: string, name: ProductEventName): Promise<boolean> {
  const [row] = await db
    .select({ id: productEvents.id })
    .from(productEvents)
    .where(and(eq(productEvents.userId, userId), eq(productEvents.name, name)))
    .limit(1);
  return Boolean(row);
}

async function insertProductEvent(
  name: ProductEventName,
  userId: string | null,
  props?: Record<string, unknown>,
): Promise<void> {
  try {
    await db.insert(productEvents).values({
      id: crypto.randomUUID(),
      userId: userId || null,
      name,
      props: serializeEventProps(props),
      createdAt: new Date(),
    });
  } catch (error) {
    if (isMissingAnalyticsTable(error)) return;
    console.error("[product_events]", error);
  }
}
