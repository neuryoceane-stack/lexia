import "server-only";

import { after } from "next/server";

/**
 * Lance un travail après l'envoi de la réponse.
 * L'échec du travail, ou l'impossibilité de le planifier, ne remonte pas à l'élève.
 */
export function runAfterResponse(task: () => Promise<void>): void {
  const guarded = () =>
    task().catch((error) => {
      console.error("[analytics]", error);
    });
  try {
    after(guarded);
  } catch (error) {
    console.error("[analytics] planification", error);
    void guarded();
  }
}
