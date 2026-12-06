/** Minuit heure locale du serveur. Même horloge que l'objectif hebdomadaire affiché. */
export function startOfLocalDay(now: Date): Date {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  return start;
}

/** Lundi 00:00 heure locale du serveur. Même borne que GET /api/weekly-progress. */
export function startOfLocalWeek(now: Date): Date {
  const day = now.getDay();
  const daysFromMonday = day === 0 ? 6 : day - 1;
  const monday = new Date(now);
  monday.setDate(now.getDate() - daysFromMonday);
  monday.setHours(0, 0, 0, 0);
  return monday;
}
