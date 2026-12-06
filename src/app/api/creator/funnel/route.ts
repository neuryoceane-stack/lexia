import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { loadFunnel, parseCreatorAnalyticsPeriod } from "@/lib/creator-funnel";

export const dynamic = "force-dynamic";

/** Entonnoir d'inscription → abonnement. Réservé au rôle créateur. */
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
    const payload = await loadFunnel(db, period);
    return NextResponse.json(payload, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("[GET /api/creator/funnel]", error);
    return NextResponse.json({ error: "Impossible de charger l'entonnoir." }, { status: 500 });
  }
}