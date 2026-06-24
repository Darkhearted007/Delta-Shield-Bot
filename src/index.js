import { getSolPrice } from "./market.js";
import { simulateLP } from "./lpEngine.js";
import { computeStrategy } from "./strategy.js";
import { hedgeAdjust } from "./hedgeEngine.js";
import { openLPPosition } from "./orcaLP.js";
import { openHedge } from "./hedge.js";
import { checkRisk } from "./risk.js";
import { config } from "./config.js";

let hedgePosition = 0;
let lpOpened = false;

console.log("🟡 BALANCED MODE BOT STARTED (0.05 SOL MAX)");

setInterval(async () => {
  const price = await getSolPrice();
  if (!price) return;

  const lp = simulateLP(price, config);
  const strategy = computeStrategy(lp.exposureSOL, hedgePosition);
  const hedge = hedgeAdjust(hedgePosition, strategy.targetHedge);

  const exposure = Math.abs(lp.exposureSOL);

  // 🟢 OPEN LP ONCE
  if (!lpOpened && lp.inRange) {
    if (checkRisk(exposure)) {
      await openLPPosition(0.05);
      lpOpened = true;
    }
  }

  // 🔴 HEDGE LOGIC
  const step = 0.25;

  if (hedge.action === "INCREASE_SHORT") {
    hedgePosition += Math.min(step, hedge.size);

    if (checkRisk(hedgePosition)) {
      await openHedge(hedge.size);
    }
  }

  if (hedge.action === "DECREASE_SHORT") {
    hedgePosition -= Math.min(step, hedge.size);
    await openHedge(-hedge.size);
  }

  console.log("\n========================");
  console.log("PRICE:", price);
  console.log("LP EXPOSURE:", lp.exposureSOL.toFixed(5));
  console.log("HEDGE:", hedgePosition.toFixed(5));
  console.log("TARGET:", strategy.targetHedge.toFixed(5));
  console.log("IN RANGE:", lp.inRange);
  console.log("========================");
}, 15000);
