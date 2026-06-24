export function computeStrategy(lpExposure, hedgeExposure) {
  const targetHedge = lpExposure;

  return {
    targetHedge,
    imbalance: lpExposure - hedgeExposure,
  };
}
