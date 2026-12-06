import { NextRequest, NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { wordFamilies, lists, words, revisions } from "@/lib/db/schema";
import { eq, desc, inArray, or } from "drizzle-orm";
import {
  visibleClassListIdsForStudent,
} from "@/lib/class-list-access";
import { filterReadableWordsForFreemiumRevision } from "@/lib/student-entitlement";
import {
  detectLanguage,
  detectListLanguages,
  KNOWN_LANGUAGE_CODES,
} from "@/lib/language";

const BLITZ_MINIMUM_WORDS = 8;
const BLITZ_MAX_WORDS = 40;
const CHOICE_COUNT = 3;
const FRENCH_LANG = "fra";
const MAX_EXCLUDE_IDS = 200;

type StudentWord = {
  id: string;
  listId: string;
  term: string;
  definition: string;
};

type ListBlitzDirection = {
  /** Côté français affiché en question ; null = terme → définition (comportement historique). */
  frenchSide: "term" | "definition" | null;
  /** Langue du côté réponse (traduction attendue). */
  answerLang: string;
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

function wordSideText(word: StudentWord, side: "term" | "definition"): string {
  return side === "term" ? word.term : word.definition;
}

function answerSideForList(direction: ListBlitzDirection): "term" | "definition" {
  if (direction.frenchSide === "definition") return "term";
  if (direction.frenchSide === "term") return "definition";
  return "definition";
}

function parseExcludeIds(raw: string | null): Set<string> {
  const ids = new Set<string>();
  if (!raw?.trim()) return ids;
  for (const part of raw.split(",")) {
    const id = part.trim();
    if (!id) continue;
    ids.add(id);
    if (ids.size >= MAX_EXCLUDE_IDS) break;
  }
  return ids;
}

function resolveLangForSide(
  detectedPrimary: string,
  listWords: StudentWord[],
  side: "term" | "definition",
): string {
  if (
    detectedPrimary &&
    detectedPrimary !== "und" &&
    KNOWN_LANGUAGE_CODES.has(detectedPrimary)
  ) {
    return detectedPrimary;
  }
  for (const listWord of listWords) {
    const fromText = detectLanguage(wordSideText(listWord, side));
    if (fromText && KNOWN_LANGUAGE_CODES.has(fromText)) {
      return fromText;
    }
  }
  return "";
}

function buildListBlitzDirections(
  allWords: StudentWord[],
): Map<string, ListBlitzDirection> {
  const wordsByList = new Map<string, StudentWord[]>();
  for (const word of allWords) {
    const listWords = wordsByList.get(word.listId) ?? [];
    listWords.push(word);
    wordsByList.set(word.listId, listWords);
  }

  const directions = new Map<string, ListBlitzDirection>();

  for (const [listId, listWords] of wordsByList) {
    const detected = detectListLanguages(
      listWords.map((w) => w.term),
      listWords.map((w) => w.definition),
    );

    const termIsFrench = detected.termLang === FRENCH_LANG;
    const defIsFrench = detected.defLang === FRENCH_LANG;

    if (termIsFrench && !defIsFrench) {
      directions.set(listId, {
        frenchSide: "term",
        answerLang: resolveLangForSide(
          detected.defLang,
          listWords,
          "definition",
        ),
      });
    } else if (defIsFrench && !termIsFrench) {
      directions.set(listId, {
        frenchSide: "definition",
        answerLang: resolveLangForSide(detected.termLang, listWords, "term"),
      });
    } else {
      directions.set(listId, {
        frenchSide: null,
        answerLang: resolveLangForSide(
          detected.defLang,
          listWords,
          "definition",
        ),
      });
    }
  }

  return directions;
}

function getPromptAndAnswer(
  word: StudentWord,
  direction: ListBlitzDirection,
): { prompt: string; answer: string; answerSide: "term" | "definition" } {
  const answerSide = answerSideForList(direction);
  if (direction.frenchSide === "definition") {
    return {
      prompt: word.definition,
      answer: word.term,
      answerSide,
    };
  }
  return {
    prompt: word.term,
    answer: word.definition,
    answerSide,
  };
}

function distinctWrongAnswers(
  candidates: StudentWord[],
  answerTextFor: (candidate: StudentWord) => string,
  correctAnswer: string,
  exclude: Set<string>,
): string[] {
  const distinct: string[] = [];
  for (const candidate of candidates) {
    const text = answerTextFor(candidate);
    if (text === correctAnswer) continue;
    if (exclude.has(text)) continue;
    exclude.add(text);
    distinct.push(text);
  }
  return distinct;
}

function buildWrongAnswers(
  word: StudentWord,
  answerSide: "term" | "definition",
  correctAnswer: string,
  allWords: StudentWord[],
  listDirections: Map<string, ListBlitzDirection>,
): string[] | null {
  const listDirection = listDirections.get(word.listId) ?? {
    frenchSide: null,
    answerLang: "",
  };
  const questionAnswerLang = listDirection.answerLang;

  const sameListAnswerText = (candidate: StudentWord) =>
    wordSideText(candidate, answerSide);

  const sameListWords = allWords.filter(
    (candidate) => candidate.id !== word.id && candidate.listId === word.listId,
  );

  const sameLangOtherListWords = allWords.filter((candidate) => {
    if (candidate.id === word.id || candidate.listId === word.listId) {
      return false;
    }
    if (!questionAnswerLang) {
      return false;
    }
    const otherDirection = listDirections.get(candidate.listId);
    if (!otherDirection?.answerLang) {
      return false;
    }
    return otherDirection.answerLang === questionAnswerLang;
  });

  shuffleInPlace(sameLangOtherListWords);

  const used = new Set<string>();
  const wrong: string[] = [];
  const sameListPool = distinctWrongAnswers(
    sameListWords,
    sameListAnswerText,
    correctAnswer,
    used,
  );
  shuffleInPlace(sameListPool);
  wrong.push(...sameListPool.slice(0, CHOICE_COUNT - 1));

  if (wrong.length < CHOICE_COUNT - 1) {
    const otherListAnswerText = (candidate: StudentWord) => {
      const dir = listDirections.get(candidate.listId) ?? {
        frenchSide: null,
        answerLang: "",
      };
      return wordSideText(candidate, answerSideForList(dir));
    };
    const otherListPool = distinctWrongAnswers(
      sameLangOtherListWords,
      otherListAnswerText,
      correctAnswer,
      used,
    );
    wrong.push(...otherListPool.slice(0, CHOICE_COUNT - 1 - wrong.length));
  }

  if (wrong.length < CHOICE_COUNT - 1) {
    return null;
  }
  return wrong.slice(0, CHOICE_COUNT - 1);
}

function buildQuestion(
  word: StudentWord,
  allWords: StudentWord[],
  listDirections: Map<string, ListBlitzDirection>,
): BlitzQuestion | null {
  const direction = listDirections.get(word.listId) ?? {
    frenchSide: null,
    answerLang: "",
  };
  const { prompt, answer, answerSide } = getPromptAndAnswer(word, direction);
  const wrong = buildWrongAnswers(
    word,
    answerSide,
    answer,
    allWords,
    listDirections,
  );
  if (!wrong) {
    return null;
  }
  const choices = [answer, ...wrong];
  shuffleInPlace(choices);
  const correctIndex = choices.indexOf(answer);
  if (correctIndex === -1) {
    return null;
  }
  return {
    wordId: word.id,
    prompt,
    choices,
    correctIndex,
  };
}

function selectWordsForBlitz(
  allWords: StudentWord[],
  latestNextReviewAt: Map<string, Date>,
  now: Date,
  excludeIds: Set<string>,
): StudentWord[] {
  let pool = allWords;
  if (excludeIds.size > 0) {
    const filtered = allWords.filter((w) => !excludeIds.has(w.id));
    if (filtered.length >= BLITZ_MINIMUM_WORDS) {
      pool = filtered;
    }
  }

  const dueWords = pool.filter((w) => {
    const nextReviewAt = latestNextReviewAt.get(w.id);
    if (!nextReviewAt) return true;
    return nextReviewAt <= now;
  });
  shuffleInPlace(dueWords);

  const dueIds = new Set(dueWords.map((w) => w.id));
  const fillerPool = pool.filter((w) => !dueIds.has(w.id));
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
 * Mots priorisés (à réviser mélangés puis aléatoire), QCM français → traduction.
 * Paramètre optionnel : exclude (ids de mots séparés par des virgules, max 200).
 * Lecture seule.
 */
export async function GET(request: NextRequest) {
  const user = await getUser();
  if (!user?.id) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const excludeIds = parseExcludeIds(
    request.nextUrl.searchParams.get("exclude"),
  );

  const userId = user.id;
  const classListIds = await visibleClassListIdsForStudent(userId);
  const readableLists =
    classListIds.length > 0
      ? or(eq(wordFamilies.userId, userId), inArray(lists.id, classListIds))
      : eq(wordFamilies.userId, userId);

  const allUserWordsRaw = await db
    .select({
      id: words.id,
      listId: words.listId,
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
    listId: w.listId,
    term: w.term,
    definition: w.definition,
  }));

  const listDirections = buildListBlitzDirections(studentWords);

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
    excludeIds,
  );

  const questions: BlitzQuestion[] = [];
  for (const word of selectedWords) {
    const question = buildQuestion(word, studentWords, listDirections);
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