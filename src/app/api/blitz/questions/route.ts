import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { wordFamilies, lists, words, revisions } from "@/lib/db/schema";
import { eq, desc, inArray, or } from "drizzle-orm";
import {
  visibleClassListIdsForStudent,
} from "@/lib/class-list-access";
import { filterReadableWordsForFreemiumRevision } from "@/lib/student-entitlement";

const BLITZ_MINIMUM_WORDS = 8;
const BLITZ_MAX_WORDS = 40;
const CHOICE_COUNT = 3;

type StudentWord = {
  id: string;
  term: string;
  definition: string;
};

type BlitzQuestion = {
  wordId: string;
  prompt: string;
  choices: string[];
  correctIndex: number;
};

function shuffleInPlace<T>(items: T[]): void {
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
}

function buildWrongDefinitions(
  correctDefinition: string,
  pool: StudentWord[],
  excludeWordId: string,
): string[] | null {
  const distinct = [
    ...new Set(
      pool
        .filter((w) => w.id !== excludeWordId)
        .map((w) => w.definition)
        .filter((definition) => definition !== correctDefinition),
    ),
  ];
  if (distinct.length < CHOICE_COUNT - 1) {
    return null;
  }
  shuffleInPlace(distinct);
  return distinct.slice(0, CHOICE_COUNT - 1);
}

function buildQuestion(word: StudentWord, allWords: StudentWord[]): BlitzQuestion | null {
  const wrong = buildWrongDefinitions(word.definition, allWords, word.id);
  if (!wrong) {
    return null;
  }
  const choices = [word.definition, ...wrong];
  shuffleInPlace(choices);
  const correctIndex = choices.indexOf(word.definition);
  if (correctIndex === -1) {
    return null;
  }
  return {
    wordId: word.id,
    prompt: word.term,
    choices,
    correctIndex,
  };
}

function selectWordsForBlitz(
  allWords: StudentWord[],
  latestNextReviewAt: Map<string, Date>,
  now: Date,
): StudentWord[] {
  const dueWords = allWords
    .filter((w) => {
      const nextReviewAt = latestNextReviewAt.get(w.id);
      if (!nextReviewAt) return true;
      return nextReviewAt <= now;
    })
    .sort((a, b) => {
      const aDate = latestNextReviewAt.get(a.id)?.getTime() ?? 0;
      const bDate = latestNextReviewAt.get(b.id)?.getTime() ?? 0;
      return aDate - bDate;
    });

  const dueIds = new Set(dueWords.map((w) => w.id));
  const fillerPool = allWords.filter((w) => !dueIds.has(w.id));
  shuffleInPlace(fillerPool);

  const selected: StudentWord[] = [];
  for (const word of dueWords) {
    if (selected.length >= BLITZ_MAX_WORDS) break;
    selected.push(word);
  }
  for (const word of fillerPool) {
    if (selected.length >= BLITZ_MAX_WORDS) break;
    selected.push(word);
  }
  return selected;
}

/**
 * GET /api/blitz/questions
 * Mots priorisés (à réviser puis aléatoire), format QCM term → 3 définitions.
 * Lecture seule.
 */
export async function GET() {
  const user = await getUser();
  if (!user?.id) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const userId = user.id;
  const classListIds = await visibleClassListIdsForStudent(userId);
  const readableLists =
    classListIds.length > 0
      ? or(eq(wordFamilies.userId, userId), inArray(lists.id, classListIds))
      : eq(wordFamilies.userId, userId);

  const allUserWordsRaw = await db
    .select({
      id: words.id,
      term: words.term,
      definition: words.definition,
      ownerUserId: wordFamilies.userId,
      source: lists.source,
    })
    .from(words)
    .innerJoin(lists, eq(words.listId, lists.id))
    .innerJoin(wordFamilies, eq(lists.familyId, wordFamilies.id))
    .where(readableLists);

  const allUserWords = await filterReadableWordsForFreemiumRevision(
    user,
    allUserWordsRaw,
  );

  if (allUserWords.length < BLITZ_MINIMUM_WORDS) {
    return NextResponse.json({
      questions: [],
      reason: "not_enough_words",
      minimum: BLITZ_MINIMUM_WORDS,
    });
  }

  const studentWords: StudentWord[] = allUserWords.map((w) => ({
    id: w.id,
    term: w.term,
    definition: w.definition,
  }));

  const allRevs = await db
    .select({
      wordId: revisions.wordId,
      nextReviewAt: revisions.nextReviewAt,
      createdAt: revisions.createdAt,
    })
    .from(revisions)
    .where(eq(revisions.userId, userId))
    .orderBy(desc(revisions.createdAt));

  const latestByWord = new Map<string, Date>();
  for (const revision of allRevs) {
    if (!latestByWord.has(revision.wordId)) {
      latestByWord.set(revision.wordId, revision.nextReviewAt);
    }
  }

  const selectedWords = selectWordsForBlitz(
    studentWords,
    latestByWord,
    new Date(),
  );

  const questions: BlitzQuestion[] = [];
  for (const word of selectedWords) {
    const question = buildQuestion(word, studentWords);
    if (question) {
      questions.push(question);
    }
  }

  if (questions.length < BLITZ_MINIMUM_WORDS) {
    return NextResponse.json({
      questions: [],
      reason: "not_enough_words",
      minimum: BLITZ_MINIMUM_WORDS,
    });
  }

  return NextResponse.json({ questions });
}