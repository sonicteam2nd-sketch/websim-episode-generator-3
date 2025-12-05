export function applyAreYouKiddingMeModifier(selectedModifiers) {
  if (selectedModifiers.includes("Are You Kidding Me?")) {
    return " The primary conflict of the story must be resolved in the most inconvenient, frustratingly mundane, or intensely anticlimactic way possible. This resolution should arrive suddenly and without satisfying payoff, maximizing reader annoyance or confusion.";
  }
  return "";
}

export function applyRetirementHomeModifier(selectedModifiers) {
  if (selectedModifiers.includes("Retirement Home")) {
    return " Every selected character is now aged up significantly, with the majority of them being elderly (e.g., 75+ years old). Their dialogue and actions must reflect this age: they should move slower, complain about aches and pains, tell long irrelevant stories from the past, use outdated slang, and generally behave like seniors, while retaining their core personalities and relationships.";
  }
  return "";
}

export function applyGourdfestModifier(selectedModifiers) {
  if (selectedModifiers.includes("Gourdfest")) {
    return " The script environment must be permeated by countless pumpkins, gourds, and squash growing everywhere—on walls, floors, ceilings, and characters. Integrate this pervasive presence of gourds into scene descriptions and obstacles.";
  }
  return "";
}

export function applyHeyGuysItsMeCharlieModifier(selectedModifiers) {
  if (selectedModifiers.includes("Hey Guys Its Me Charlie")) {
    return " When any character dies in the script, their body must immediately crumble into dust or sand shortly after death, leaving behind no physical remains other than this fine particulate matter. This effect should be noted in the description of any death event.";
  }
  return "";
}

