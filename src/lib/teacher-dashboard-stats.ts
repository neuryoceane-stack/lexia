import { db } from "@/lib/db";
import {
  classLists,
  classMembers,
  classes,
  lists,
  revisions,
  users,
  userProfiles,
  wordFamilies,
  words,
} from "@/lib/db/schema";
import { and, eq, gte, inArray } from "drizzle-orm";
import { classProgressPct } from "@/lib/class-progress";

export type TeacherDashboardStats = {
  firstName: string | null;
  activeClassesCount: number;
  activeStudentsThisWeek: number;
  assignedListsCount: number;
  /** Bannière : null si aucune classe */
  topClassBanner: null | {
    classId: string;
    title: string;
    masteryPct: number;
    masteryDeltaPct: number;
    hasRevisionData: boolean;
  };
  /** Null quand les trois gestes de départ sont faits. */
  startGuide: null | {
    hasClass: boolean;
    hasList: boolean;
    hasStudent: boolean;
    classId: string | null;
  };
};

/**
 * Agrège les métriques du tableau de bord professeur (classes, élèves, révisions).
 */
export async function getTeacherDashboardStats(
  teacherId: string
): Promise<TeacherDashboardStats> {
  const [profile] = await db
    .select({ firstName: userProfiles.firstName })
    .from(userProfiles)
    .where(eq(userProfiles.userId, teacherId))
    .limit(1);

  const [userRow] = await db
    .select({ name: users.name })
    .from(users)
    .where(eq(users.id, teacherId))
    .limit(1);

  const teacherClasses = await db
    .select({ id: classes.id, title: classes.title })
    .from(classes)
    .where(eq(classes.teacherId, teacherId));

  const activeClassesCount = teacherClasses.length;

  const displayFirst =
    profile?.firstName?.trim() ||
    userRow?.name?.trim()?.split(/\s+/)[0] ||
    null;

  const [ownedList] = await db
    .select({ id: lists.id })
    .from(lists)
    .innerJoin(wordFamilies, eq(lists.familyId, wordFamilies.id))
    .where(eq(wordFamilies.userId, teacherId))
    .limit(1);
  const hasList = Boolean(ownedList);

  if (activeClassesCount === 0) {
    return {
      firstName: displayFirst,
      activeClassesCount: 0,
      activeStudentsThisWeek: 0,
      assignedListsCount: 0,
      topClassBanner: null,
      startGuide: {
        hasClass: false,
        hasList,
        hasStudent: false,
        classId: null,
      },
    };
  }

  const classIds = teacherClasses.map((c) => c.id);

  const members = await db
    .select({
      classId: classMembers.classId,
      userId: classMembers.userId,
    })
    .from(classMembers)
    .where(
      and(
        inArray(classMembers.classId, classIds),
        eq(classMembers.status, "accepted")
      )
    );

  const studentUserIds = [...new Set(members.map((m) => m.userId))];

  const classToStudents = new Map<string, Set<string>>();
  for (const m of members) {
    if (!classToStudents.has(m.classId)) {
      classToStudents.set(m.classId, new Set());
    }
    classToStudents.get(m.classId)!.add(m.userId);
  }

  const now = new Date();
  const weekStart = new Date(now);
  weekStart.setDate(weekStart.getDate() - 7);

  let activeStudentsThisWeek = 0;
  if (studentUserIds.length > 0) {
    const activeRows = await db
      .select({ userId: revisions.userId })
      .from(revisions)
      .where(
        and(
          gte(revisions.createdAt, weekStart),
          inArray(revisions.userId, studentUserIds)
        )
      );
    activeStudentsThisWeek = new Set(activeRows.map((r) => r.userId)).size;
  }

  const assignedRows = await db
    .select({ listId: classLists.listId })
    .from(classLists)
    .where(inArray(classLists.classId, classIds));
  const assignedListsCount = new Set(assignedRows.map((r) => r.listId)).size;

  /** Révisions des 7 derniers jours : désignent la classe la plus active. */
  let recentRevisions: { userId: string; createdAt: Date }[] =
    [];
  if (studentUserIds.length > 0) {
    recentRevisions = await db
      .select({
        userId: revisions.userId,
        createdAt: revisions.createdAt,
      })
      .from(revisions)
      .where(
        and(
          gte(revisions.createdAt, weekStart),
          inArray(revisions.userId, studentUserIds)
        )
      );
  }

  let bestClassId: string | null = null;
  let bestActivity = -1;

  for (const c of teacherClasses) {
    let activity = 0;
    const studs = classToStudents.get(c.id);
    if (studs) {
      for (const r of recentRevisions) {
        if (!studs.has(r.userId)) continue;
        if (r.createdAt >= weekStart && r.createdAt <= now) activity += 1;
      }
    }
    if (activity > bestActivity) {
      bestActivity = activity;
      bestClassId = c.id;
    }
  }

  if (!bestClassId && teacherClasses[0]) {
    bestClassId = teacherClasses[0].id;
  }

  const top = teacherClasses.find((c) => c.id === bestClassId) ?? teacherClasses[0];

  /** Progression sur les listes visibles de la classe, aujourd'hui et il y a 7 jours. */
  const topStudentIds = [...(classToStudents.get(top.id) ?? [])];
  const topWords = await db
    .select({ id: words.id })
    .from(words)
    .innerJoin(classLists, eq(classLists.listId, words.listId))
    .where(and(eq(classLists.classId, top.id), eq(classLists.isVisible, true)));
  const topWordIds = topWords.map((w) => w.id);
  const topRevisions =
    topStudentIds.length > 0 && topWordIds.length > 0
      ? await db
          .select({
            userId: revisions.userId,
            wordId: revisions.wordId,
            success: revisions.success,
            createdAt: revisions.createdAt,
          })
          .from(revisions)
          .where(
            and(
              inArray(revisions.userId, topStudentIds),
              inArray(revisions.wordId, topWordIds)
            )
          )
      : [];
  const masteryPct = classProgressPct(topRevisions, topStudentIds, topWordIds);
  const previousPct = classProgressPct(
    topRevisions.filter((r) => r.createdAt < weekStart),
    topStudentIds,
    topWordIds
  );

  const [anyMember] = await db
    .select({ id: classMembers.id })
    .from(classMembers)
    .where(inArray(classMembers.classId, classIds))
    .limit(1);
  const hasStudent = Boolean(anyMember);
  const hasClass = activeClassesCount > 0;
  const guideDone = hasClass && (hasList || assignedListsCount > 0) && hasStudent;

  return {
    firstName: displayFirst,
    activeClassesCount,
    activeStudentsThisWeek,
    assignedListsCount,
    topClassBanner: {
      classId: top.id,
      title: top.title,
      masteryPct,
      masteryDeltaPct: masteryPct - previousPct,
      hasRevisionData: topRevisions.length > 0,
    },
    startGuide: guideDone
      ? null
      : {
          hasClass,
          hasList: hasList || assignedListsCount > 0,
          hasStudent,
          classId: teacherClasses[0]?.id ?? null,
        },
  };
}
