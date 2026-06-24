import bs58 from "bs58";
import { Keypair } from "@solana/web3.js";
import dotenv from "dotenv";

dotenv.config();

export function loadWallet() {
  const secret = bs58.decode(process.env.PRIVATE_KEY);
  return Keypair.fromSecretKey(secret);
}
