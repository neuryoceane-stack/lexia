import assert from "node:assert/strict";
import { describe, it } from "node:test";
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import {
  aggregateAiCosts,
  buildDailySeries,
  enumerateDaysInPeriod,
  loadAiCosts,
  microUsdToUsd,
  utcDayKey,
} from "./creator-ai-costs";
import { DAY_MS } from "./creator-students";

const NOW = new Date("2026-11-03T12:00:00.000Z");

describe("microUsdToUsd", () => {
  it("arrondit à deux décimales", () => {
    assert.equal(microUsdToUsd(1_234_567), 1.23);
    assert.equal(microUsdToUsd(10_000), 0.01);
    assert.equal(microUsdToUsd(0), 0);
  });
});

describe("aggregateAiCosts", () => {
  const rows = [
    {
      feature: "ocr_photo",
      model: "claude-sonnet-4-6",
      status: "ok",
      userId: "u1",
      estimatedCostMicroUsd: 1_000_000,
      createdAtSeconds: 1_700_000_000,
    },
    {
      feature: "translate",
      model: "gpt-4o",
      status: "ok",
      userId: "u1",
      estimatedCostMicroUsd: 500_000,
      createdAtSeconds: 1_700_000_100,
    },
    {
      feature: "ocr_pdf",
      model: "gpt-4o",
      status: "error",
      userId: "u2",
      estimatedCostMicroUsd: null,
      createdAtSeconds: 1_700_000_200,
    },
    {
      feature: "unknown",
      model: "gpt-4o",
      status: "ok",
      userId: "u2",
      estimatedCostMicroUsd: 250_000,
      createdAtSeconds: 1_700_000_300,
    },
  ] as const;

  it("regroupe coûts, modèles et élèves actifs", () => {
    const data = aggregateAiCosts(rows, "tout", NOW);
    assert.equal(data.totalCostUsd, 1.75);
    assert.equal(data.totalCalls, 4);
    assert.equal(data.errorCalls, 1);
    assert.equal(data.studentsWithCalls, 2);
    assert.equal(data.averageCostPerStudentUsd, 0.88);
    const photo = data.byFeature.find((row) => row.feature === "ocr_photo");
    assert.equal(photo?.costUsd, 1);
    assert.equal(photo?.callCount, 1);
    const other = data.byFeature.find((row) => row.feature === "other");
    assert.equal(other?.costUsd, 0.25);
    assert.equal(other?.callCount, 1);
    assert.ok(data.byModel.some((row) => row.model === "claude-sonnet-4-6"));
  });

  it("laisse la moyenne à null sans élève identifié", () => {
    const data = aggregateAiCosts(
      [
        {
          feature: "other",
          model: "gpt-4o",
          status: "ok",
          userId: null,
          estimatedCostMicroUsd: 1_000,
          createdAtSeconds: 1_700_000_000,
        },
      ],
      "tout",
      NOW,
    );
    assert.equal(data.studentsWithCalls, 0);
    assert.equal(data.averageCostPerStudentUsd, null);
  });
});

describe("buildDailySeries", () => {
  it("remplit les jours sur une fenêtre de 7 jours", () => {
    const recent = Math.floor((NOW.getTime() - 2 * DAY_MS) / 1000);
    const daily = buildDailySeries(
      [
        {
          feature: "translate",
          model: "gpt-4o",
          status: "ok",
          userId: "u1",
          estimatedCostMicroUsd: 100_000,
          createdAtSeconds: recent,
        },
      ],
      "7",
      NOW,
    );
    assert.ok(daily.length >= 3);
    const hit = daily.find((row) => row.day === utcDayKey(recent));
    assert.equal(hit?.costUsd, 0.1);
    assert.equal(hit?.callCount, 1);
    const empty = daily.find((row) => row.callCount === 0);
    assert.equal(empty?.costUsd, 0);
  });
});

describe("enumerateDaysInPeriod", () => {
  it("ne liste que les jours avec événements en mode tout", () => {
    const days = enumerateDaysInPeriod("tout", NOW, ["2026-01-01", "2026-03-01"]);
    assert.deepEqual(days, ["2026-01-01", "2026-03-01"]);
  });
});

describe("loadAiCosts", () => {
  it("retourne collectionInactive si la table est absente", async () => {
    const sqlite = new Database(":memory:");
    sqlite.exec("CREATE TABLE users (id TEXT PRIMARY KEY)");
    const database = drizzle(sqlite);
    const response = await loadAiCosts(database, "7", NOW);
    assert.deepEqual(response, { collectionInactive: true });
  });

  it("filtre les événements par période", async () => {
    const sqlite = new Database(":memory:");
    sqlite.exec(`
      CREATE TABLE ai_usage_events (
        id TEXT PRIMARY KEY,
        user_id TEXT,
        feature TEXT NOT NULL,
        model TEXT NOT NULL,
        status TEXT NOT NULL,
        estimated_cost_micro_usd INTEGER,
        created_at INTEGER NOT NULL
      );
    `);
    const recent = Math.floor((NOW.getTime() - DAY_MS) / 1000);
    const old = Math.floor((NOW.getTime() - 40 * DAY_MS) / 1000);
    sqlite
      .prepare(
        `INSERT INTO ai_usage_events
          (id, user_id, feature, model, status, estimated_cost_micro_usd, created_at)
         VALUES ('a1', 'u1', 'translate', 'gpt-4o', 'ok', 1000000, ?)`,
      )
      .run(recent);
    sqlite
      .prepare(
        `INSERT INTO ai_usage_events
          (id, user_id, feature, model, status, estimated_cost_micro_usd, created_at)
         VALUES ('a2', 'u1', 'translate', 'gpt-4o', 'ok', 2000000, ?)`,
      )
      .run(old);

    const database = drizzle(sqlite);
    const week = await loadAiCosts(database, "7", NOW);
    assert.equal(week.collectionInactive, false);
    if (week.collectionInactive) return;
    assert.equal(week.totalCalls, 1);
    assert.equal(week.totalCostUsd, 1);

    const all = await loadAiCosts(database, "tout", NOW);
    if (all.collectionInactive) return;
    assert.equal(all.totalCalls, 2);
    assert.equal(all.totalCostUsd, 3);
  });
});