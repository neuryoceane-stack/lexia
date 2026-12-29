export type ProgressRevision = {
  userId: string;
  wordId: string;
  success: boolean;
};

/**
 * Progression d'une classe sur un ensemble de mots.
 * Un mot compte pour un élève dès sa première révision réussie, comme dans la
 * bibliothèque de l'élève. Le total porte sur tous les mots et tous les élèves :
 * 1 mot réussi sur 10 donne 10 %, pas 100 %.
 */
export function classProgressPct(
  rows: Iterable<ProgressRevision>,
  studentIds: Iterable<string>,
  wordIds: Iterable<string>
): number {
  const students = new Set(studentIds);
  const words = new Set(wordIds);
  const expected = students.size * words.size;
  if (expected === 0) return 0;

  const learned = new Map<string, Set<string>>();
  for (const row of rows) {
    if (!row.success || !students.has(row.userId) || !words.has(row.wordId)) continue;
    const known = learned.get(row.userId) ?? new Set<string>();
    known.add(row.wordId);
    learned.set(row.userId, known);
  }

  let done = 0;
  for (const known of learned.values()) done += known.size;
  // Arrondi vers le bas : 100 % seulement quand tout est réussi.
  return Math.floor((100 * done) / expected);
}
