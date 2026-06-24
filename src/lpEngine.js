export function simulateLP(price, config) {
  const { rangeLow, rangeHigh, capital } = config;

  const inRange = price >= rangeLow && price <= rangeHigh;

  let exposureSOL = 0;

  if (inRange) {
    exposureSOL = capital / price;
  }

  return {
    exposureSOL,
    inRange
  };
}
