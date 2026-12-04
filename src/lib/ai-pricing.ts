/**
 * Prix de base, en micro-USD par million de tokens (1 USD = 1 000 000 micro-USD).
 * Dernière vérification : 22 novembre 2026.
 * TODO: à vérifier sur la page tarifs d'Anthropic
 * https://platform.claude.com/docs/en/about-claude/pricing
 *
 * claude-sonnet-4-6 : 3 USD / million en entrée, 15 USD / million en sortie.
 * gpt-4o (tarif standard, hors cache) : 2,50 USD / million en entrée,
 * 10 USD / million en sortie.
 * https://developers.openai.com/api/docs/pricing
 *
 * Les appels de l'app n'utilisent ni le cache de prompt, ni le batch, ni l'inférence
 * géo-restreinte. Seuls les tokens d'entrée et de sortie sont donc tarifés.
 * Un modèle absent de cette table laisse le coût à null.
 */

export type TokenPriceMicroUsdPerMillion = {
  input: number;
  output: number;
};

export const AI_TOKEN_PRICES_MICRO_USD_PER_MILLION: Record<
  string,
  TokenPriceMicroUsdPerMillion
> = {
  "claude-sonnet-4-6": { input: 3_000_000, output: 15_000_000 },
  "gpt-4o": { input: 2_500_000, output: 10_000_000 },
};

/**
 * Coût estimé en micro-USD, arrondi à l'entier le plus proche.
 * Null si le modèle n'a pas de tarif, ou si l'un des compteurs manque.
 */
export function estimateCostMicroUsd(
  model: string,
  inputTokens: number | null,
  outputTokens: number | null,
): number | null {
  const price = AI_TOKEN_PRICES_MICRO_USD_PER_MILLION[model];
  if (!price) return null;
  if (!isTokenCount(inputTokens) || !isTokenCount(outputTokens)) return null;
  const micro =
    (inputTokens * price.input + outputTokens * price.output) / 1_000_000;
  return Math.round(micro);
}

function isTokenCount(value: number | null): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 0;
}
