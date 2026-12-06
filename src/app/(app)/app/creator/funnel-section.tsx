import Link from "next/link";
import { FUNNEL_TABS, creatorHref, type FunnelTabId } from "./creator-sections";
import { FunnelAiCostsTab } from "./funnel-ai-costs-tab";
import { FunnelEntonnoirTab } from "./funnel-entonnoir-tab";

export function FunnelSection({ onglet }: { onglet: FunnelTabId }) {
  return (
    <div>
      <h2 className="sr-only">Entonnoir et coûts</h2>
      <div
        className="mb-6 flex gap-6 overflow-x-auto border-b border-line"
        role="tablist"
        aria-label="Entonnoir et coûts de l'IA"
      >
        {FUNNEL_TABS.map((tab) => {
          const active = tab.id === onglet;
          return (
            <Link
              key={tab.id}
              href={creatorHref("funnel", tab.id)}
              role="tab"
              aria-selected={active}
              className="inline-flex h-11 shrink-0 items-center no-underline outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
            >
              <span
                className={
                  active ? "marker font-medium" : "whitespace-nowrap px-[7px] text-muted"
                }
              >
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>

      {onglet === "entonnoir" ? <FunnelEntonnoirTab /> : null}
      {onglet === "couts" ? <FunnelAiCostsTab /> : null}
    </div>
  );
}