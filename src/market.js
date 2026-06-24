import axios from "axios";

export async function getSolPrice() {
  try {
    const res = await axios.get(
      "https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd"
    );
    return res.data.solana.usd;
  } catch (e) {
    console.log("Market error:", e.message);
    return null;
  }
}
