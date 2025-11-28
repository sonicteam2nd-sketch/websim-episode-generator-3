export function applyAreYouKiddingMeModifier(selectedModifiers) {
  if (selectedModifiers.includes("Are You Kidding Me?")) {
    return " The primary conflict of the story must be resolved in the most inconvenient, frustratingly mundane, or intensely anticlimactic way possible. This resolution should arrive suddenly and without satisfying payoff, maximizing reader annoyance or confusion.";
  }
  return "";
}

