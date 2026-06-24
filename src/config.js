import dotenv from "dotenv";
dotenv.config();

export const config = {
  rangeLow: Number(process.env.SOL_RANGE_LOW),
  rangeHigh: Number(process.env.SOL_RANGE_HIGH),
  capital: Number(process.env.CAPITAL_SOL),
  hedgeRatio: Number(process.env.HEDGE_RATIO),
};
