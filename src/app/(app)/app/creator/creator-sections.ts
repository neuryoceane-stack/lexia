/**
 * Espace créateur (mission K1).
 *
 * La section active vient de l'URL (`/app/creator?section=…`) pour que le lien
 * soit partageable et que le bouton Retour du navigateur fonctionne.
 * `onglet` sert à Élèves (`liste`, `usage`, `etablissements`) et à Entonnoir et coûts
 * (`entonnoir`, `couts`).
 *
 * Correspondance avec les données déjà affichées :
 * - overview  → analytics (GET /api/creator/analytics)
 * - funnel   → entonnoir (GET /api/creator/funnel) et coûts IA (GET /api/creator/ai-costs).
 *              Collecte K8a (ai_usage_events, product_events). Première liste hors lists.source = shop.
 *              Première révision = premier enregistrement dans revisions.
 * - health    → feedbacks (GET et PATCH /api/creator/feedbacks)
 * - finance   → finance (GET /api/creator/finance), alertes comprises
 * - shop      → boutique ( /api/creator/shop ). La visibilité en lot rappelle ce PATCH, un pack à la fois.
 *               Le contenu (words_json) se lit à l'ouverture : GET /api/creator/shop/[id].
 * - students  → liste, usage (lecture seule) et onglet Établissements
 * - pilot → professeurs du pilote (users, classes, revisions, revision_sessions)
 * - churn    → désabonnements (GET /api/creator/churn)
 * - promo → codes promo (GET, POST /api/creator/promo, PATCH /api/creator/promo/[id])
 * - announcements → annonces (GET, POST /api/creator/announcements, PATCH et DELETE /api/creator/announcements/[id])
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

/** Sections encore sans écran dédié. */
export const EMPTY_SECTION_IDS = [] as const;
export type EmptySectionId = (typeof EMPTY_SECTION_IDS)[number];

/** Ajouter un objet ici pour exposer un nouvel onglet dans Élèves. */
export const STUDENT_TABS = [
  { id: "liste", label: "Liste des élèves" },
  { id: "usage", label: "Usage de l'app" },
  { id: "etablissements", label: "Établissements" },
] as const;

export type StudentTabId = (typeof STUDENT_TABS)[number]["id"];

export const FUNNEL_TABS = [
  { id: "entonnoir", label: "Entonnoir" },
  { id: "couts", label: "Coûts de l'IA" },
] as const;

export type FunnelTabId = (typeof FUNNEL_TABS)[number]["id"];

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

export function parseFunnelTab(value: string | undefined): FunnelTabId {
  if (value && FUNNEL_TABS.some((tab) => tab.id === value)) {
    return value as FunnelTabId;
  }
  return FUNNEL_TABS[0].id;
}

function isStudentTabId(value: string): value is StudentTabId {
  return STUDENT_TABS.some((tab) => tab.id === value);
}

function isFunnelTabId(value: string): value is FunnelTabId {
  return FUNNEL_TABS.some((tab) => tab.id === value);
}

export function creatorHref(
  section: CreatorSectionId,
  onglet?: StudentTabId | FunnelTabId,
): string {
  const params = new URLSearchParams();
  if (section !== "overview") params.set("section", section);
  if (section === "students" && onglet && isStudentTabId(onglet) && onglet !== STUDENT_TABS[0].id) {
    params.set("onglet", onglet);
  }
  if (section === "funnel" && onglet && isFunnelTabId(onglet) && onglet !== FUNNEL_TABS[0].id) {
    params.set("onglet", onglet);
  }
  const query = params.toString();
  return query ? `/app/creator?${query}` : "/app/creator";
}