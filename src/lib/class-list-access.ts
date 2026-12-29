import { and, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { classLists, classMembers, lists, wordFamilies, words } from "@/lib/db/schema";

/**
 * Listes visibles d'une classe dont l'élève est membre accepté.
 * Ne sélectionne pas visible_from ni due_date : ces colonnes ne sont pas sur Turso.
 */
export async function visibleClassListsForStudent(
  userId: string
): Promise<Array<{ listId: string; addedAt: Date }>> {
  const rows = await db
    .select({ listId: classLists.listId, addedAt: classLists.addedAt })
    .from(classLists)
    .innerJoin(
      classMembers,
      and(
        eq(classMembers.classId, classLists.classId),
        eq(classMembers.userId, userId),
        eq(classMembers.status, "accepted")
      )
    )
    .where(eq(classLists.isVisible, true));

  /** Une liste partagée dans deux classes n'apparaît qu'une fois, à sa date la plus récente. */
  const byList = new Map<string, Date>();
  for (const row of rows) {
    const known = byList.get(row.listId);
    if (!known || row.addedAt > known) byList.set(row.listId, row.addedAt);
  }
  return [...byList].map(([listId, addedAt]) => ({ listId, addedAt }));
}

export async function visibleClassListIdsForStudent(userId: string): Promise<string[]> {
  return (await visibleClassListsForStudent(userId)).map((row) => row.listId);
}

/** Mot de sa bibliothèque, ou mot d'une liste de classe visible. */
export async function userCanReviseWord(userId: string, wordId: string): Promise<boolean> {
  const [owned] = await db
    .select({ id: words.id })
    .from(words)
    .innerJoin(lists, eq(words.listId, lists.id))
    .innerJoin(wordFamilies, eq(lists.familyId, wordFamilies.id))
    .where(and(eq(words.id, wordId), eq(wordFamilies.userId, userId)))
    .limit(1);
  if (owned) return true;

  const [shared] = await db
    .select({ id: words.id })
    .from(words)
    .innerJoin(
      classLists,
      and(eq(classLists.listId, words.listId), eq(classLists.isVisible, true))
    )
    .innerJoin(
      classMembers,
      and(
        eq(classMembers.classId, classLists.classId),
        eq(classMembers.userId, userId),
        eq(classMembers.status, "accepted")
      )
    )
    .where(eq(words.id, wordId))
    .limit(1);

  return Boolean(shared);
}
