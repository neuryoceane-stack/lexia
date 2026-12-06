"use client";

import { useCallback, useState } from "react";
import { Users } from "lucide-react";
import { formatCount } from "@/lib/cancellation";
import type { CreatorAnalyticsPeriod } from "@/lib/creator-funnel";
import {
  ErrorNote,
  LoadingNote,
  cardClass,
  formatPreciseFr,
  isRecord,
  num,
  outlineButtonClass,
} from "./creator-ui";
import { useCreatorResource } from "./use-creator-resource";

type FunnelStep = {
  id: string;
  label: string;
  count: number;
  percentFromPrevious: number | null;
  percentFromSignup: number | null;
};

type FunnelView =
  | { kind: "inactive" }
  | {
      kind: "ready";
      periodLabel: string;
      cohortCount: number;
      steps: FunnelStep[];
      billingEventsNote: {
        trialStartedFirstAt: string | null;
        subscribedFirstAt: string | null;
      };
    };

const PERIOD_OPTIONS: { id: CreatorAnalyticsPeriod; label: string }[] = [
  { id: "7", label: "7 jours" },
  { id: "30", label: "30 jours" },
  { id: "tout", label: "Tout" },
];

function parseFunnel(data: unknown): FunnelView | null {
  if (!isRecord(data)) return null;
  if (data.collectionInactive === true) return { kind: "inactive" };
  if (data.collectionInactive !== false) return null;
  if (typeof data.periodLabel !== "string" || !Array.isArray(data.steps)) return null;
  if (!isRecord(data.billingEventsNote)) return null;

  const cohortCount = num(data.cohortCount);
  if (cohortCount === null) return null;

  const steps: FunnelStep[] = [];
  for (const row of data.steps) {
    if (!isRecord(row) || typeof row.id !== "string" || typeof row.label !== "string") return null;
    const count = num(row.count);
    const percentFromPrevious =
      row.percentFromPrevious === null ? null : num(row.percentFromPrevious);
    const percentFromSignup = row.percentFromSignup === null ? null : num(row.percentFromSignup);
    if (count === null) return null;
    if (row.percentFromPrevious !== null && percentFromPrevious === null) return null;
    if (row.percentFromSignup !== null && percentFromSignup === null) return null;
    steps.push({
      id: row.id,
      label: row.label,
      count,
      percentFromPrevious,
      percentFromSignup,
    });
  }

  const note = data.billingEventsNote;
  const trialStartedFirstAt =
    note.trialStartedFirstAt === null
      ? null
      : typeof note.trialStartedFirstAt === "string"
        ? note.trialStartedFirstAt
        : null;
  const subscribedFirstAt =
    note.subscribedFirstAt === null
      ? null
      : typeof note.subscribedFirstAt === "string"
        ? note.subscribedFirstAt
        : null;
  if (note.trialStartedFirstAt !== null && trialStartedFirstAt === null) return null;
  if (note.subscribedFirstAt !== null && subscribedFirstAt === null) return null;

  return {
    kind: "ready",
    periodLabel: data.periodLabel,
    cohortCount,
    steps,
    billingEventsNote: { trialStartedFirstAt, subscribedFirstAt },
  };
}

function formatPercent(value: number | null): string {
  if (value === null) return "—";
  return `${new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 0 }).format(value)} %`;
}

function billingNoteLine(iso: string | null): string {
  if (!iso) return "aucun pour l'instant";
  return formatPreciseFr(iso);
}

export function FunnelEntonnoirTab() {
  const [period, setPeriod] = useState<CreatorAnalyticsPeriod>("30");

  const buildUrl = useCallback(() => `/api/creator/funnel?periode=${period}`, [period]);

  const { data, loading, error } = useCreatorResource(
    buildUrl(),
    parseFunnel,
    "Impossible de charger l'entonnoir.",
  );

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-[28px] leading-tight text-ink">Entonnoir</h2>
        <p className="mt-1 text-sm text-muted">
          Cohorte : élèves inscrits sur la période choisie. Les jalons peuvent être atteints plus tard.
        </p>
      </header>

      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Période d'inscription de la cohorte"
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
        <div className="space-y-4">
          {error ? <ErrorNote>{error}</ErrorNote> : null}
          <p className="m-0 text-sm text-muted">{data.periodLabel}</p>

          {data.cohortCount === 0 ? (
            <div className={`${cardClass} px-6 py-14 text-center`}>
              <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-line text-ink">
                <Users size={22} strokeWidth={1.75} aria-hidden />
              </span>
              <p className="mt-4 text-sm text-muted">Aucun élève inscrit sur cette période.</p>
            </div>
          ) : (
            <ol className="m-0 flex list-none flex-col gap-3 p-0">
              {data.steps.map((step, index) => {
                const widthFromSignup =
                  step.percentFromSignup != null && data.cohortCount > 0
                    ? Math.max(8, step.percentFromSignup)
                    : 8;
                return (
                  <li key={step.id} className={`${cardClass} px-5 py-4`}>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="m-0 text-xs font-medium uppercase tracking-wide text-muted">
                          Étape {index + 1}
                        </p>
                        <h3 className="m-0 mt-1 text-lg font-medium text-ink">{step.label}</h3>
                      </div>
                      <p className="m-0 font-heading text-[32px] leading-none tabular-nums text-ink">
                        {formatCount(step.count)}
                      </p>
                    </div>
                    <div
                      className="mt-4 h-2 overflow-hidden rounded-full bg-page"
                      role="presentation"
                      aria-hidden
                    >
                      <div
                        className="h-full rounded-full bg-mark"
                        style={{ width: `${widthFromSignup}%` }}
                      />
                    </div>
                    <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                      {step.percentFromPrevious != null ? (
                        <div>
                          <dt className="text-muted">Depuis l&apos;étape précédente</dt>
                          <dd className="m-0 font-medium tabular-nums text-ink">
                            {formatPercent(step.percentFromPrevious)}
                          </dd>
                        </div>
                      ) : null}
                      <div className={step.percentFromPrevious != null ? undefined : "sm:col-span-2"}>
                        <dt className="text-muted">Depuis l&apos;inscription</dt>
                        <dd className="m-0 font-medium tabular-nums text-ink">
                          {formatPercent(step.percentFromSignup)}
                        </dd>
                      </div>
                    </dl>
                  </li>
                );
              })}
            </ol>
          )}

          <p className="m-0 text-xs text-muted">
            Les événements « Essai démarré » et « Abonné » ne sont enregistrés que depuis la
            collecte produit : premier essai le{" "}
            <span className="text-ink">
              {billingNoteLine(data.billingEventsNote.trialStartedFirstAt)}
            </span>
            , premier abonnement le{" "}
            <span className="text-ink">
              {billingNoteLine(data.billingEventsNote.subscribedFirstAt)}
            </span>
            .
          </p>
        </div>
      ) : null}
    </div>
  );
}