import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { loadAiCosts, parseCreatorAnalyticsPeriod } from "@/lib/creator-ai-costs";

export const dynamic = "force-dynamic";

/** Coûts estimés des appels IA. Réservé au rôle créateur. */
export async function GET(request: Request) {
  const user = await getUser();
  if (!user || user.role !== "creator") {
    return NextResponse.json({ error: "Non autorisé" }, { status: 403 });
  }

  const period = parseCreatorAnalyticsPeriod(new URL(request.url).searchParams.get("periode"));
  if (!period) {
    return NextResponse.json({ error: "Période invalide." }, { status: 400 });
  }

  try {
    const payload = await loadAiCosts(db, period);
    return NextResponse.json(payload, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[GET /api/creator/ai-costs]", error);
    return NextResponse.json({ error: "Impossible de charger les coûts IA." }, { status: 500 });
  }
}