export function hedgeAdjust(current, target) {
  const diff = target - current;

  // 🔧 FIX: lower threshold for micro-cap exposure system
  const threshold = 0.001;

  if (Math.abs(diff) < threshold) {
    return { action: "HOLD", size: 0 };
  }

  return {
    action: diff > 0 ? "INCREASE_SHORT" : "DECREASE_SHORT",
    size: Math.abs(diff),
  };
}
