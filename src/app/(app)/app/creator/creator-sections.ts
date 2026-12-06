/**
 * Espace créateur (mission K1).
 *
 * La section active vient de l'URL (`/app/creator?section=…`) pour que le lien
 * soit partageable et que le bouton Retour du navigateur fonctionne.
 * `onglet` est réservé à Élèves, quand plusieurs onglets existeront.
 *
 * Correspondance avec les données déjà affichées :
 * - overview  → analytics (GET /api/creator/analytics)
 * - health    → feedbacks (GET et PATCH /api/creator/feedbacks)
 * - finance   → finance (GET /api/creator/finance), alertes comprises
 * - shop      → boutique ( /api/creator/shop ). La visibilité en lot rappelle ce PATCH, un pack à la fois.
 *               Le contenu (words_json) se lit à l'ouverture : GET /api/creator/shop/[id].
 * - students  → liste, usage (lecture seule) et onglet Établissements
 * - pilot → professeurs du pilote (users, classes, revisions, revision_sessions)
 * - churn    → désabonnements (GET /api/creator/churn)
 * - promo → codes promo (GET, POST /api/creator/promo, PATCH /api/creator/promo/[id])
 * - announcements → annonces (GET, POST /api/creator/announcements, PATCH et DELETE /api/creator/announcements/[id])
 * - funnel → entonnoir et coûts IA (K8b) : GET /api/creator/funnel et GET /api/creator/ai-costs.
 *   Collecte K8a (ai_usage_events, product_events). La première liste exclut lists.source = "shop".
 *   Première révision = premier enregistrement dans revisions. UI : étapes 3–5.
 */

export const CREATOR_SECTIONS = [
  { id: "overview", label: "Vue d'ensemble" },
  { id: "funnel", label: "Entonnoir et coûts" },
  { id: "students", label: "Élèves" },
  { id: "pilot", label: "Pilote professeurs" },
  { id: "health", label: "Retours et santé" },
  { id: "finance", label: "Finance" },
  { id: "churn", label: "Désabonnements" },
  { id: "shop", label: "Boutique" },
  { id: "promo", label: "Codes promo" },
  { id: "announcements", label: "Annonces" },
] as const;

export type CreatorSectionId = (typeof CREATOR_SECTIONS)[number]["id"];

export const EMPTY_SECTION_IDS = ["funnel"] as const;
export type EmptySectionId = (typeof EMPTY_SECTION_IDS)[number];

/** Ajouter un objet ici pour exposer un nouvel onglet dans Élèves. */
export const STUDENT_TABS = [
  { id: "liste", label: "Liste des élèves" },
  { id: "usage", label: "Usage de l'app" },
  { id: "etablissements", label: "Établissements" },
] as const;

export type StudentTabId = (typeof STUDENT_TABS)[number]["id"];

export function parseCreatorSection(value: string | undefined): CreatorSectionId {
  if (value && CREATOR_SECTIONS.some((section) => section.id === value)) {
    return value as CreatorSectionId;
  }
  return "overview";
}

export function parseStudentTab(value: string | undefined): StudentTabId {
  if (value && STUDENT_TABS.some((tab) => tab.id === value)) {
    return value as StudentTabId;
  }
  return STUDENT_TABS[0].id;
}

export function creatorHref(section: CreatorSectionId, onglet?: StudentTabId): string {
  const params = new URLSearchParams();
  if (section !== "overview") params.set("section", section);
  if (section === "students" && onglet && onglet !== STUDENT_TABS[0].id) {
    params.set("onglet", onglet);
  }
  const query = params.toString();
  return query ? `/app/creator?${query}` : "/app/creator";
}
