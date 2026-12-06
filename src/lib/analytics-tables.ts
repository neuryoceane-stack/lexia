/** Vrai si l'erreur vient de l'absence de ai_usage_events ou product_events. */
export function isMissingAnalyticsTable(error: unknown): boolean {
  const text = error instanceof Error ? error.message : String(error ?? "");
  const cause =
    error instanceof Error && error.cause instanceof Error ? error.cause.message : "";
  const combined = `${text} ${cause}`;
  if (!/no such table/i.test(combined)) return false;
  return /ai_usage_events/i.test(combined) || /product_events/i.test(combined);
}
