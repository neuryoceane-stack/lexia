import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";
import { paywallDenial } from "@/lib/paywall";
import { parseLinesToItems } from "@/lib/extract";
import { logImportEvent } from "@/lib/product-events";
import { getDocumentProxy, extractText } from "unpdf";
import { logServerError } from "@/lib/server-error-log";

export async function POST(request: Request) {
  const user = await getUser();
  if (!user?.id) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }
  const denied = await paywallDenial(user);
  if (denied) return denied;
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Fichier PDF requis" },
      { status: 400 }
    );
  }
  const file = formData.get("file") ?? formData.get("pdf");
  if (!file || !(file instanceof File)) {
    return NextResponse.json(
      { error: "Envoie un fichier PDF (champ 'file' ou 'pdf')" },
      { status: 400 }
    );
  }
  const buffer = new Uint8Array(await file.arrayBuffer());
  logImportEvent("import_started", user.id, "pdf", "nouvelle_liste");
  let text: string;
  try {
    const pdf = await getDocumentProxy(buffer);
    const result = await extractText(pdf, { mergePages: true });
    const raw = result.text as string | string[];
    text =
      typeof raw === "string"
        ? raw
        : Array.isArray(raw)
          ? raw.join("\n")
          : "";
    await pdf.destroy();
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Erreur lors de la lecture du PDF";
    console.error("PDF extract error:", err);
    logImportEvent("import_failed", user.id, "pdf", "nouvelle_liste");
    logServerError({
      source: "ai",
      route: "/api/extract/pdf",
      method: "POST",
      error: err,
      statusCode: 500,
    });
    return NextResponse.json({ error: message }, { status: 500 });
  }
  const items = parseLinesToItems(text);
  logImportEvent("import_succeeded", user.id, "pdf", "nouvelle_liste");
  return NextResponse.json({ items });
}
