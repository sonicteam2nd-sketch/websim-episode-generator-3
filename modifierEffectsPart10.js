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

export function applyNoooooooModifier(selectedModifiers, checkedCharacters) {
  if (selectedModifiers.includes("NOOOOOOOO") && checkedCharacters.includes("Mr. Tree")) {
    const nonImmuneCharacters = checkedCharacters.filter(name => name !== "Mr. Tree");
    if (nonImmuneCharacters.length > 0) {
        const randomCharacter = nonImmuneCharacters[Math.floor(Math.random() * nonImmuneCharacters.length)];
        // Define a set of random, mundane reasons
        const reasons = [
            "because the character needed wood to build a surprisingly complex birdhouse.",
            "because the tree was blocking the character's view of a really good TV show on the horizon.",
            "to make room for a new, inexplicably large hot tub.",
            "due to an unfortunate incident involving a very small dog and a surprisingly sharp axe.",
            "because the character thought it looked vaguely threatening.",
            "for lumber to construct a mediocre shelf.",
            "because the character mistakenly believed the tree was sentient and owed them money."
        ];
        const randomReason = reasons[Math.floor(Math.random() * reasons.length)];

        return ` The beloved character Mr. Tree will be tragically and inevitably cut down by ${randomCharacter} for a random reason: ${randomReason} This event must be depicted as irreversible and can happen at any time in the script, though it should be impactful.`;
    } else {
        return " The 'NOOOOOOOO' modifier is selected, but Mr. Tree is the only character selected. This effect will be ignored.";
    }
  }
  return "";
}

