import dotenv from "dotenv";
dotenv.config();

export function checkRisk(exposure) {
  const max = parseFloat(process.env.MAX_SOL);

  if (exposure > max) {
    console.log("❌ RISK LIMIT HIT");
    return false;
  }

  return true;
}
