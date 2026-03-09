/**
 * Calcule le score basé sur le pourcentage d'erreur.
 * Score max : 5000 points.
 * Le score diminue linéairement et vaut 0 si l'erreur >= 100%.
 */
export function calculateScore(estimatedPrice: number, realPrice: number): number {
  if (estimatedPrice < 0) return 0;
  
  const errorRatio = Math.abs(estimatedPrice - realPrice) / realPrice;
  const score = Math.floor(5000 * (1 - errorRatio));
  
  return Math.max(0, score);
}
