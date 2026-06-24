export async function executeTrade(action, size) {
  // SAFE MODE: NO REAL BLOCKCHAIN TX
  console.log("[EXECUTOR - SAFE MODE]");
  console.log("Action:", action);
  console.log("Size:", size);
  console.log("Status: SIMULATED ONLY (no funds touched)");

  return {
    success: true,
    simulated: true,
    action,
    size,
  };
}
