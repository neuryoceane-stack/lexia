import type { EmptySectionId } from "./creator-sections";

/** Placeholder pour une future section listée dans EMPTY_SECTION_IDS. */
export function EmptySection({ id: _id }: { id: EmptySectionId }) {
  return (
    <section className="rounded-[14px] border border-line bg-surface px-6 py-16 text-center">
      <p className="mt-2 text-sm text-muted">Bientôt disponible</p>
    </section>
  );
}