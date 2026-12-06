import assert from "node:assert/strict";
import { test } from "node:test";
import { isMissingAnalyticsTable } from "./analytics-tables";
import { startOfLocalWeek } from "./local-calendar";
import {
  acceptOnce,
  billingMilestoneFromStripeEvent,
  crossesWeeklyGoal,
  serializeEventProps,
  shouldRecordDaily,
} from "./product-event-rules";
import { USAGE_EVENTS_SCHEMA_SQL } from "./usage-events-sql";

test("login et paywall : une fois par jour local, de nouveau le lendemain", () => {
  const morning = new Date(2026, 10, 22, 8, 15, 0);
  const evening = new Date(2026, 10, 22, 23, 40, 0);
  const nextMorning = new Date(2026, 10, 23, 0, 5, 0);
  assert.equal(shouldRecordDaily(null, morning), true);
  assert.equal(shouldRecordDaily(morning, evening), false);
  assert.equal(shouldRecordDaily(evening, nextMorning), true);
});

test("l'objectif hebdomadaire n'est franchi qu'une fois, par la session qui le dépasse", () => {
  assert.equal(
    crossesWeeklyGoal({ goal: 20, weekTotal: 25, wordsInSession: 10, alreadyRecorded: false }),
    true,
  );
  assert.equal(
    crossesWeeklyGoal({ goal: 20, weekTotal: 20, wordsInSession: 20, alreadyRecorded: false }),
    true,
  );
  assert.equal(
    crossesWeeklyGoal({ goal: 20, weekTotal: 30, wordsInSession: 5, alreadyRecorded: false }),
    false,
  );
  assert.equal(
    crossesWeeklyGoal({ goal: 20, weekTotal: 18, wordsInSession: 8, alreadyRecorded: false }),
    false,
  );
  assert.equal(
    crossesWeeklyGoal({ goal: 20, weekTotal: 25, wordsInSession: 10, alreadyRecorded: true }),
    false,
  );
  assert.equal(
    crossesWeeklyGoal({ goal: 20, weekTotal: 10, wordsInSession: 30, alreadyRecorded: false }),
    false,
  );
});

test("la semaine locale commence le lundi", () => {
  const sunday = new Date(2026, 10, 22, 12, 0, 0);
  const monday = startOfLocalWeek(sunday);
  assert.equal(monday.getDay(), 1);
  assert.equal(monday.getDate(), 16);
  assert.equal(monday.getHours(), 0);
});

test("trial_started et subscribed ne sont gardés qu'une fois par élève", () => {
  const trial = billingMilestoneFromStripeEvent({
    eventType: "customer.subscription.created",
    status: "trialing",
    previousStatus: null,
  });
  const stillTrial = billingMilestoneFromStripeEvent({
    eventType: "customer.subscription.updated",
    status: "trialing",
    previousStatus: "past_due",
  });
  const subscribed = billingMilestoneFromStripeEvent({
    eventType: "customer.subscription.updated",
    status: "active",
    previousStatus: "trialing",
  });
  const again = billingMilestoneFromStripeEvent({
    eventType: "customer.subscription.updated",
    status: "active",
    previousStatus: "past_due",
  });

  assert.equal(trial, "trial_started");
  assert.equal(stillTrial, "trial_started");
  assert.equal(subscribed, "subscribed");
  assert.equal(acceptOnce(trial, false), "trial_started");
  assert.equal(acceptOnce(stillTrial, true), null);
  assert.equal(acceptOnce(subscribed, false), "subscribed");
  assert.equal(acceptOnce(again, true), null);
});

test("un webhook sans changement de statut ne crée pas de jalon", () => {
  assert.equal(
    billingMilestoneFromStripeEvent({
      eventType: "customer.subscription.created",
      status: "active",
      previousStatus: null,
    }),
    "subscribed",
  );
  assert.equal(
    billingMilestoneFromStripeEvent({
      eventType: "customer.subscription.updated",
      status: "active",
      previousStatus: "active",
    }),
    null,
  );
  assert.equal(
    billingMilestoneFromStripeEvent({
      eventType: "customer.subscription.updated",
      status: "active",
      previousStatus: null,
    }),
    null,
  );
  assert.equal(
    billingMilestoneFromStripeEvent({
      eventType: "customer.subscription.deleted",
      status: "canceled",
      previousStatus: "active",
    }),
    null,
  );
  assert.equal(
    billingMilestoneFromStripeEvent({
      eventType: "invoice.payment_failed",
      status: "past_due",
      previousStatus: "active",
    }),
    null,
  );
});

test("les props écartent le contenu long et restent sous 500 caractères", () => {
  assert.equal(
    serializeEventProps({ mode: "photo", surface: "nouvelle_liste" }),
    '{"mode":"photo","surface":"nouvelle_liste"}',
  );
  assert.equal(
    serializeEventProps({ plan: "annual", packCount: 4, language: "eng" }),
    '{"plan":"annual","packCount":4,"language":"eng"}',
  );
  assert.equal(serializeEventProps({ term: "x".repeat(41) }), null);
  const bulky: Record<string, unknown> = {};
  for (let i = 0; i < 30; i += 1) bulky[`k${i}`] = "x".repeat(40);
  assert.equal(serializeEventProps(bulky), null);
});

test("l'absence des tables d'analytics est reconnue, pas une autre table", () => {
  const missing = new Error("insert failed");
  missing.cause = new Error("SQLITE_ERROR: no such table: product_events");
  assert.equal(isMissingAnalyticsTable(missing), true);
  assert.equal(isMissingAnalyticsTable(new Error("no such table: ai_usage_events")), true);
  assert.equal(isMissingAnalyticsTable(new Error("no such table: users")), false);
});

test("le SQL crée les deux tables et les index demandés", () => {
  for (const statement of [
    "CREATE TABLE IF NOT EXISTS ai_usage_events",
    "CREATE INDEX IF NOT EXISTS ai_usage_events_created_at_idx ON ai_usage_events (created_at)",
    "CREATE INDEX IF NOT EXISTS ai_usage_events_user_created_idx ON ai_usage_events (user_id, created_at)",
    "CREATE TABLE IF NOT EXISTS product_events",
    "CREATE INDEX IF NOT EXISTS product_events_name_created_idx ON product_events (name, created_at)",
    "CREATE INDEX IF NOT EXISTS product_events_user_created_idx ON product_events (user_id, created_at)",
    "ON DELETE SET NULL",
  ]) {
    assert.ok(USAGE_EVENTS_SCHEMA_SQL.includes(statement), statement);
  }
});
