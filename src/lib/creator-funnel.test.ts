import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import {
  buildBillingEventsNote,
  buildFunnelSteps,
  cohortStartSeconds,
  loadFunnel,
  parseCreatorAnalyticsPeriod,
} from "./creator-funnel";
import { DAY_MS } from "./creator-students";

const NOW = new Date("2026-11-03T12:00:00.000Z");

describe("parseCreatorAnalyticsPeriod", () => {
  it("accepte 7, 30 et tout", () => {
    assert.equal(parseCreatorAnalyticsPeriod("7"), "7");
    assert.equal(parseCreatorAnalyticsPeriod("30"), "30");
    assert.equal(parseCreatorAnalyticsPeriod("tout"), "tout");
    assert.equal(parseCreatorAnalyticsPeriod("14"), null);
    assert.equal(parseCreatorAnalyticsPeriod(null), null);
  });
});

describe("buildFunnelSteps", () => {
  it("calcule les pourcentages sans division par zéro", () => {
    const steps = buildFunnelSteps({
      enrolled: 0,
      firstList: 0,
      firstRevision: 0,
      weeklyGoalReached: 0,
      trialStarted: 0,
      subscribed: 0,
    });
    assert.equal(steps.length, 6);
    assert.equal(steps[0]?.percentFromPrevious, null);
    assert.equal(steps[0]?.percentFromSignup, null);
    assert.equal(steps[1]?.percentFromPrevious, null);
  });

  it("enchaîne les taux depuis l'inscription et l'étape précédente", () => {
    const steps = buildFunnelSteps({
      enrolled: 100,
      firstList: 40,
      firstRevision: 20,
      weeklyGoalReached: 10,
      trialStarted: 5,
      subscribed: 2,
    });
    assert.equal(steps[0]?.count, 100);
    assert.equal(steps[0]?.percentFromSignup, 100);
    assert.equal(steps[1]?.percentFromPrevious, 40);
    assert.equal(steps[1]?.percentFromSignup, 40);
    assert.equal(steps[2]?.percentFromPrevious, 50);
    assert.equal(steps[3]?.percentFromPrevious, null);
    assert.equal(steps[3]?.percentFromSignup, 10);
    assert.equal(steps[4]?.percentFromPrevious, null);
    assert.equal(steps[5]?.percentFromPrevious, null);
    assert.equal(steps[5]?.percentFromSignup, 2);
  });
});

describe("buildBillingEventsNote", () => {
  it("convertit les premiers événements en ISO", () => {
    const note = buildBillingEventsNote({
      trialStartedFirstAt: 1_700_000_000,
      subscribedFirstAt: null,
    });
    assert.equal(note.trialStartedFirstAt, new Date(1_700_000_000 * 1000).toISOString());
    assert.equal(note.subscribedFirstAt, null);
  });
});

const SCHEMA = `
CREATE TABLE users (
  id TEXT PRIMARY KEY,
  role TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE TABLE word_families (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL
);
CREATE TABLE lists (
  id TEXT PRIMARY KEY,
  family_id TEXT NOT NULL,
  source TEXT NOT NULL
);
CREATE TABLE revisions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE TABLE product_events (
  id TEXT PRIMARY KEY,
  user_id TEXT,
  name TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
`;

function unix(date: Date): number {
  return Math.floor(date.getTime() / 1000);
}

function memoryDb() {
  const sqlite = new Database(":memory:");
  sqlite.exec(SCHEMA);
  return { sqlite, database: drizzle(sqlite) };
}

describe("loadFunnel", () => {
  it("restreint la cohorte à la période et exclut les listes shop", async () => {
    const { sqlite, database } = memoryDb();
    const recent = new Date(NOW.getTime() - 2 * DAY_MS);
    const old = new Date(NOW.getTime() - 20 * DAY_MS);

    sqlite
      .prepare("INSERT INTO users (id, role, created_at) VALUES (?, 'student', ?)")
      .run("u-new", unix(recent));
    sqlite
      .prepare("INSERT INTO users (id, role, created_at) VALUES (?, 'student', ?)")
      .run("u-old", unix(old));
    sqlite.prepare("INSERT INTO word_families (id, user_id) VALUES ('f1', 'u-new')").run();
    sqlite
      .prepare("INSERT INTO lists (id, family_id, source) VALUES ('l-shop', 'f1', 'shop')")
      .run();
    sqlite.prepare("INSERT INTO word_families (id, user_id) VALUES ('f2', 'u-new')").run();
    sqlite
      .prepare("INSERT INTO lists (id, family_id, source) VALUES ('l-manual', 'f2', 'manual')")
      .run();
    sqlite
      .prepare("INSERT INTO revisions (id, user_id, created_at) VALUES ('r1', 'u-new', ?)")
      .run(unix(recent));
    sqlite
      .prepare(
        "INSERT INTO product_events (id, user_id, name, created_at) VALUES ('p1', 'u-new', 'weekly_goal_reached', ?)",
      )
      .run(unix(recent));

    const response = await loadFunnel(database, "7", NOW);
    assert.equal(response.collectionInactive, false);
    if (response.collectionInactive) return;
    assert.equal(response.cohortCount, 1);
    assert.equal(response.steps[0]?.count, 1);
    assert.equal(response.steps[1]?.count, 1);
    assert.equal(response.steps[2]?.count, 1);
    assert.equal(response.steps[3]?.count, 1);
  });

  it("signale une collecte inactive si product_events est absente", async () => {
    const sqlite = new Database(":memory:");
    sqlite.exec(`
      CREATE TABLE users (id TEXT PRIMARY KEY, role TEXT NOT NULL, created_at INTEGER NOT NULL);
      CREATE TABLE word_families (id TEXT PRIMARY KEY, user_id TEXT NOT NULL);
      CREATE TABLE lists (id TEXT PRIMARY KEY, family_id TEXT NOT NULL, source TEXT NOT NULL);
      CREATE TABLE revisions (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, created_at INTEGER NOT NULL);
    `);
    const database = drizzle(sqlite);
    const response = await loadFunnel(database, "tout", NOW);
    assert.deepEqual(response, { collectionInactive: true });
  });

  it("calcule le début de cohorte sur 30 jours", () => {
    const start = cohortStartSeconds("30", NOW);
    assert.equal(start, unix(new Date(NOW.getTime() - 30 * DAY_MS)));
  });
});