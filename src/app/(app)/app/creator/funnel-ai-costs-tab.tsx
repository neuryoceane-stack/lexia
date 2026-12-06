"use client";

import { useCallback, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { AlertTriangle, CircleDollarSign, Sparkles, UserRound } from "lucide-react";
import { formatCount } from "@/lib/cancellation";
import type { CreatorAnalyticsPeriod } from "@/lib/creator-funnel";
import {
  ErrorNote,
  KpiCard,
  LoadingNote,
  cardClass,
  isRecord,
  num,
  outlineButtonClass,
} from "./creator-ui";
import { useCreatorResource } from "./use-creator-resource";

type AiCostsByFeature = {
  feature: string;
  label: string;
  costUsd: number;
  callCount: number;
};

type AiCostsByModel = {
  model: string;
  costUsd: number;
  callCount: number;
};

type AiCostsDailyPoint = {
  day: string;
  costUsd: number;
  callCount: number;
};

type AiCostsView =
  | { kind: "inactive" }
  | {
      kind: "ready";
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

const PERIOD_OPTIONS: { id: CreatorAnalyticsPeriod; label: string }[] = [
  { id: "7", label: "7 jours" },
  { id: "30", label: "30 jours" },
  { id: "tout", label: "Tout" },
];

function parseAiCosts(data: unknown): AiCostsView | null {
  if (!isRecord(data)) return null;
  if (data.collectionInactive === true) return { kind: "inactive" };
  if (data.collectionInactive !== false) return null;
  if (typeof data.periodLabel !== "string") return null;

  const totalCostUsd = num(data.totalCostUsd);
  const totalCalls = num(data.totalCalls);
  const errorCalls = num(data.errorCalls);
  const studentsWithCalls = num(data.studentsWithCalls);
  const averageCostPerStudentUsd =
    data.averageCostPerStudentUsd === null ? null : num(data.averageCostPerStudentUsd);
  if (
    totalCostUsd === null ||
    totalCalls === null ||
    errorCalls === null ||
    studentsWithCalls === null
  ) {
    return null;
  }
  if (data.averageCostPerStudentUsd !== null && averageCostPerStudentUsd === null) return null;
  if (!Array.isArray(data.byFeature) || !Array.isArray(data.byModel) || !Array.isArray(data.daily)) {
    return null;
  }

  const byFeature: AiCostsByFeature[] = [];
  for (const row of data.byFeature) {
    if (!isRecord(row) || typeof row.feature !== "string" || typeof row.label !== "string") return null;
    const costUsd = num(row.costUsd);
    const callCount = num(row.callCount);
    if (costUsd === null || callCount === null) return null;
    byFeature.push({ feature: row.feature, label: row.label, costUsd, callCount });
  }

  const byModel: AiCostsByModel[] = [];
  for (const row of data.byModel) {
    if (!isRecord(row) || typeof row.model !== "string") return null;
    const costUsd = num(row.costUsd);
    const callCount = num(row.callCount);
    if (costUsd === null || callCount === null) return null;
    byModel.push({ model: row.model, costUsd, callCount });
  }

  const daily: AiCostsDailyPoint[] = [];
  for (const row of data.daily) {
    if (!isRecord(row) || typeof row.day !== "string") return null;
    const costUsd = num(row.costUsd);
    const callCount = num(row.callCount);
    if (costUsd === null || callCount === null) return null;
    daily.push({ day: row.day, costUsd, callCount });
  }

  return {
    kind: "ready",
    periodLabel: data.periodLabel,
    totalCostUsd,
    totalCalls,
    errorCalls,
    studentsWithCalls,
    averageCostPerStudentUsd,
    byFeature,
    byModel,
    daily,
  };
}

function formatUsd(amount: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

function formatDayLabel(day: string): string {
  const [year, month, date] = day.split("-").map((part) => Number(part));
  if (!year || !month || !date) return day;
  return new Date(Date.UTC(year, month - 1, date)).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
  });
}

function averageHint(studentsWithCalls: number): string {
  if (studentsWithCalls <= 0) {
    return "Moyenne sur les élèves ayant fait au moins un appel sur la période.";
  }
  return `Moyenne estimée sur ${formatCount(studentsWithCalls)} élève${
    studentsWithCalls > 1 ? "s" : ""
  } ayant fait au moins un appel.`;
}

export function FunnelAiCostsTab() {
  const [period, setPeriod] = useState<CreatorAnalyticsPeriod>("30");

  const buildUrl = useCallback(() => `/api/creator/ai-costs?periode=${period}`, [period]);

  const { data, loading, error } = useCreatorResource(
    buildUrl(),
    parseAiCosts,
    "Impossible de charger les coûts IA.",
  );

  const chartData =
    data?.kind === "ready"
      ? data.daily.map((point) => ({
          ...point,
          label: formatDayLabel(point.day),
        }))
      : [];

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-[28px] leading-tight text-ink">Coûts de l&apos;IA</h2>
        <p className="mt-1 text-sm text-muted">
          Montants en dollars américains, calculés à partir des tokens enregistrés. Les chiffres sont
          indicatifs.
        </p>
      </header>

      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Période des appels IA"
      >
        {PERIOD_OPTIONS.map((option) => {
          const active = period === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => setPeriod(option.id)}
              aria-pressed={active}
              className={
                active
                  ? "inline-flex min-h-11 items-center rounded-full bg-ink px-4 text-sm font-medium text-surface outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
                  : `${outlineButtonClass} min-h-11 px-4`
              }
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {loading && !data ? <LoadingNote>Chargement…</LoadingNote> : null}
      {error && !data ? <ErrorNote>{error}</ErrorNote> : null}

      {data?.kind === "inactive" ? (
        <div className={`${cardClass} px-6 py-14 text-center`}>
          <p className="m-0 text-sm text-muted">Collecte pas encore active</p>
        </div>
      ) : null}

      {data?.kind === "ready" ? (
        <div className="space-y-6">
          {error ? <ErrorNote>{error}</ErrorNote> : null}
          <p className="m-0 text-sm text-muted">{data.periodLabel}</p>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <KpiCard
              icon={CircleDollarSign}
              label="Coût total estimé"
              value={formatUsd(data.totalCostUsd)}
              hint="Appels réussis uniquement"
            />
            <KpiCard icon={Sparkles} label="Appels IA" value={formatCount(data.totalCalls)} />
            <KpiCard
              icon={UserRound}
              label="Coût moyen estimé par élève"
              value={
                data.averageCostPerStudentUsd == null
                  ? "—"
                  : formatUsd(data.averageCostPerStudentUsd)
              }
              hint={averageHint(data.studentsWithCalls)}
            />
            <KpiCard
              icon={AlertTriangle}
              label="Appels en erreur"
              value={formatCount(data.errorCalls)}
              hint="Tokens inconnus : hors coût estimé"
              valueClassName="text-[36px]"
            />
          </div>

          {data.errorCalls > 0 ? (
            <p
              className="m-0 flex items-start gap-2 rounded-[14px] border border-line bg-surface px-4 py-3 text-sm text-muted"
              role="note"
            >
              <AlertTriangle size={16} className="mt-0.5 shrink-0 text-ink" aria-hidden />
              <span>
                Les {formatCount(data.errorCalls)} appel{data.errorCalls > 1 ? "s" : ""} en erreur
                n&apos;ont pas de coût connu : les tokens ne sont pas remontés par l&apos;API et ne
                sont donc pas inclus dans le total estimé.
              </span>
            </p>
          ) : null}

          <section className={`${cardClass} px-5 py-5`}>
            <h3 className="m-0 text-[22px] text-ink">Par fonctionnalité</h3>
            <p className="mt-1 text-sm text-muted">Coût estimé et nombre d&apos;appels</p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[420px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-line text-muted">
                    <th scope="col" className="py-2 pe-4 font-medium">
                      Fonctionnalité
                    </th>
                    <th scope="col" className="py-2 pe-4 font-medium tabular-nums">
                      Coût estimé
                    </th>
                    <th scope="col" className="py-2 font-medium tabular-nums">
                      Appels
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.byFeature.map((row) => (
                    <tr key={row.feature} className="border-b border-line last:border-0">
                      <td className="py-3 pe-4 text-ink">{row.label}</td>
                      <td className="py-3 pe-4 tabular-nums text-ink">{formatUsd(row.costUsd)}</td>
                      <td className="py-3 tabular-nums text-ink">{formatCount(row.callCount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className={`${cardClass} px-5 py-5`}>
            <h3 className="m-0 text-[22px] text-ink">Par modèle</h3>
            <p className="mt-1 text-sm text-muted">Coût estimé des appels réussis</p>
            {data.byModel.length === 0 ? (
              <p className="mt-4 text-sm text-muted">Aucun appel réussi sur cette période.</p>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[420px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-line text-muted">
                      <th scope="col" className="py-2 pe-4 font-medium">
                        Modèle
                      </th>
                      <th scope="col" className="py-2 pe-4 font-medium tabular-nums">
                        Coût estimé
                      </th>
                      <th scope="col" className="py-2 font-medium tabular-nums">
                        Appels réussis
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.byModel.map((row) => (
                      <tr key={row.model} className="border-b border-line last:border-0">
                        <td className="py-3 pe-4 font-mono text-sm text-ink">{row.model}</td>
                        <td className="py-3 pe-4 tabular-nums text-ink">{formatUsd(row.costUsd)}</td>
                        <td className="py-3 tabular-nums text-ink">{formatCount(row.callCount)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          <section className={`${cardClass} px-5 py-5`}>
            <h3 className="m-0 text-[22px] text-ink">Historique journalier</h3>
            <p className="mt-1 text-sm text-muted">Coût estimé par jour (appels réussis)</p>
            {chartData.length === 0 ? (
              <p className="mt-4 text-sm text-muted">Aucun appel sur cette période.</p>
            ) : (
              <>
                <p className="sr-only">
                  {chartData
                    .map((point) => `${point.label} : ${formatUsd(point.costUsd)}`)
                    .join(", ")}
                </p>
                <div className="mt-4 h-[260px] w-full min-w-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                      <CartesianGrid vertical={false} stroke="var(--line)" />
                      <XAxis
                        dataKey="label"
                        tick={{ fontSize: 12, fill: "var(--muted)" }}
                        tickLine={false}
                        axisLine={false}
                        interval="preserveStartEnd"
                        minTickGap={24}
                      />
                      <YAxis
                        tick={{ fontSize: 12, fill: "var(--muted)" }}
                        tickLine={false}
                        axisLine={false}
                        width={56}
                        tickFormatter={(value: number) =>
                          new Intl.NumberFormat("fr-FR", {
                            maximumFractionDigits: Number.isInteger(value) ? 0 : 2,
                          }).format(value)
                        }
                      />
                      <Tooltip
                        formatter={(value, name) => {
                          if (name === "costUsd") return [formatUsd(Number(value)), "Coût estimé"];
                          return [formatCount(Number(value)), "Appels"];
                        }}
                        labelFormatter={(label) => String(label)}
                        contentStyle={{
                          background: "var(--surface)",
                          border: "1px solid var(--line)",
                          borderRadius: 14,
                          color: "var(--ink)",
                          fontSize: 13,
                        }}
                      />
                      <Bar dataKey="costUsd" fill="var(--ink)" radius={[6, 6, 0, 0]} maxBarSize={40} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </>
            )}
          </section>
        </div>
      ) : null}
    </div>
  );
}