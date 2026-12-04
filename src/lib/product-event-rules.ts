import { startOfLocalDay } from "@/lib/local-calendar";

export const PRODUCT_EVENT_PROPS_MAX_CHARS = 500;

const PROP_KEY = /^[a-zA-Z][a-zA-Z0-9_]{0,40}$/;
const PROP_STRING_MAX = 40;

export type BillingMilestoneName = "trial_started" | "subscribed";

/** Une ligne déjà présente bloque un second enregistrement du même fait. */
export function acceptOnce<T extends string>(
  name: T | null,
  alreadyRecorded: boolean,
): T | null {
  if (!name || alreadyRecorded) return null;
  return name;
}

/**
 * Une fois par jour local : pas de ligne, ou la précédente est avant aujourd'hui.
 */
export function shouldRecordDaily(previousAt: Date | null, now: Date): boolean {
  if (!previousAt) return true;
  if (Number.isNaN(previousAt.getTime()) || Number.isNaN(now.getTime())) return false;
  return startOfLocalDay(previousAt).getTime() < startOfLocalDay(now).getTime();
}

/**
 * Premier franchissement de l'objectif sur la semaine en cours.
 * `weekTotal` inclut déjà les mots de la session qui vient d'être enregistrée.
 * Une session hors de cette somme (débutée avant lundi) ne compte pas.
 */
export function crossesWeeklyGoal(input: {
  goal: number;
  weekTotal: number;
  wordsInSession: number;
  alreadyRecorded: boolean;
}): boolean {
  if (input.alreadyRecorded) return false;
  if (!Number.isInteger(input.goal) || input.goal <= 0) return false;
  if (!Number.isInteger(input.wordsInSession) || input.wordsInSession <= 0) return false;
  if (!Number.isInteger(input.weekTotal) || input.weekTotal < 0) return false;
  const before = input.weekTotal - input.wordsInSession;
  if (before < 0) return false;
  return before < input.goal && input.weekTotal >= input.goal;
}

/**
 * Passage à trialing ou à active. Les mises à jour sans changement de statut
 * ne comptent pas. L'unicité par élève est appliquée au moment de l'écriture.
 */
export function billingMilestoneFromStripeEvent(input: {
  eventType: string;
  status: string;
  previousStatus: string | null;
}): BillingMilestoneName | null {
  if (input.status !== "trialing" && input.status !== "active") return null;
  if (input.eventType === "customer.subscription.created") {
    return input.status === "trialing" ? "trial_started" : "subscribed";
  }
  if (input.eventType !== "customer.subscription.updated") return null;
  if (!input.previousStatus || input.previousStatus === input.status) return null;
  return input.status === "trialing" ? "trial_started" : "subscribed";
}

/**
 * JSON court et plat. Les chaînes longues (contenu d'élève) sont écartées.
 * Au-delà de 500 caractères, les props sont omises.
 */
export function serializeEventProps(
  props: Record<string, unknown> | undefined,
): string | null {
  if (!props) return null;
  const clean: Record<string, string | number | boolean | null> = {};
  for (const [key, value] of Object.entries(props)) {
    if (!PROP_KEY.test(key)) continue;
    if (typeof value === "string") {
      if (value.length === 0 || value.length > PROP_STRING_MAX) continue;
      clean[key] = value;
    } else if (typeof value === "number" && Number.isFinite(value)) {
      clean[key] = value;
    } else if (typeof value === "boolean" || value === null) {
      clean[key] = value;
    }
  }
  if (Object.keys(clean).length === 0) return null;
  const json = JSON.stringify(clean);
  if (json.length > PRODUCT_EVENT_PROPS_MAX_CHARS) return null;
  return json;
}
