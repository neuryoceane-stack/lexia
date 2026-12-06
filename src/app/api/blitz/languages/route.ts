import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import {
  buildListBlitzDirections,
  listBlitzForeignLanguages,
  loadBlitzStudentWords,
} from "@/lib/blitz-pool.server";

/**
 * GET /api/blitz/languages
 * Langues étrangères pour lesquelles l’élève a au moins 8 mots utilisables (mêmes règles d’accès que les questions).
 */
export async function GET() {
  const user = await getUser();
  if (!user?.id) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const studentWords = await loadBlitzStudentWords(user);
  const listDirections = buildListBlitzDirections(studentWords);
  const languages = listBlitzForeignLanguages(studentWords, listDirections);

  return NextResponse.json({ languages });
}