import { NextRequest, NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import {
  buildBlitzQuestionsForUser,
  normalizeBlitzLangParam,
  parseExcludeIds,
} from "@/lib/blitz-pool.server";

/**
 * GET /api/blitz/questions
 * Mots priorisés (à réviser mélangés puis aléatoire), QCM français → traduction.
 * Paramètres optionnels :
 * - exclude (ids de mots séparés par des virgules, max 200)
 * - lang (code ISO 639-3 : ne garde que les mots dont le côté étranger correspond)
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
  const langParam = request.nextUrl.searchParams.get("lang");
  const lang = langParam ? normalizeBlitzLangParam(langParam) : null;
  if (langParam?.trim() && !lang) {
    return NextResponse.json({ error: "Langue invalide" }, { status: 400 });
  }

  const result = await buildBlitzQuestionsForUser(user, {
    excludeIds,
    lang,
  });

  if ("error" in result) {
    return NextResponse.json({ error: "Langue invalide" }, { status: 400 });
  }

  if ("reason" in result) {
    return NextResponse.json({
      questions: [],
      reason: result.reason,
      minimum: result.minimum,
    });
  }

  return NextResponse.json({ questions: result.questions });
}