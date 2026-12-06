"use client";

import { useState } from "react";
import { FunnelAiCostsTab } from "./funnel-ai-costs-tab";
import { FunnelEntonnoirTab } from "./funnel-entonnoir-tab";

const FUNNEL_TABS = [
  { id: "entonnoir", label: "Entonnoir" },
  { id: "couts", label: "Coûts de l'IA" },
] as const;

type FunnelTabId = (typeof FUNNEL_TABS)[number]["id"];

/** Routage URL ?onglet=… à l'étape 5. */
export function FunnelSection() {
  const [tab, setTab] = useState<FunnelTabId>("entonnoir");

  return (
    <div>
      <h2 className="sr-only">Entonnoir et coûts</h2>
      <div
        className="mb-6 flex gap-6 overflow-x-auto border-b border-line"
        role="tablist"
        aria-label="Entonnoir et coûts de l'IA"
      >
        {FUNNEL_TABS.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className="inline-flex h-11 shrink-0 items-center outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
            >
              <span
                className={
                  active ? "marker font-medium" : "whitespace-nowrap px-[7px] text-muted"
                }
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {tab === "entonnoir" ? <FunnelEntonnoirTab /> : null}
      {tab === "couts" ? <FunnelAiCostsTab /> : null}
    </div>
  );
}