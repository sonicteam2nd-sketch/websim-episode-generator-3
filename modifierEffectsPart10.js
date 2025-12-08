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

export function applyWhatYouDeserveModifier(selectedModifiers, checkedCharacters) {
  // Only apply if Deserved Justice is NOT active, otherwise Deserved Justice provides the main instruction for this subplot.
  if (selectedModifiers.includes("What You Deserve") && checkedCharacters.includes("Gray") && checkedCharacters.includes("Wenda") && !selectedModifiers.includes("Deserved Justice")) {
    return ` A major subplot must be introduced where Gray, acting uncharacteristically malicious and cruel (despite his description stating he is not depressed), announces he is making soup for everyone. A few hours after this announcement, Gray will break into Wenda's house, kidnap her, and subject her to graphic, detailed torture while relentlessly hurling HARSH, specific insults at her. This torture sequence should be extensive and last for multiple scenes as Gray gets bored very slowly. He will then gruesomely kill her, grind her body into the soup, and leave a detailed sticky note on Wenda's door, feigning it as a note from Wenda stating she moved away permanently to prevent suspicion. In the scene immediately following, Gray serves the Wenda-soup to the other unsuspecting characters, who all praise it as the best soup they have ever tasted. Gray MUST NOT be caught or suspected by anyone.`;
  }
  return "";
}

export function applyDeservedJusticeModifier(selectedModifiers, checkedCharacters) {
  // Note: Validation ensures "What You Deserve" is also selected if this is active.
  if (selectedModifiers.includes("Deserved Justice") && selectedModifiers.includes("What You Deserve") && checkedCharacters.includes("Gray") && checkedCharacters.includes("Wenda") && checkedCharacters.includes("Tunner")) {
    // We explicitly state the base plot of 'What You Deserve' must happen first, then the override kicks in.
    return ` The subplot involving Gray kidnapping, torturing, killing Wenda, grinding her into soup, and leaving the fake note MUST occur first (as described in "What You Deserve", minus the part where Gray is not caught). Then, when Gray serves the soup, Tunner MUST make a credible excuse to leave, taking his untouched bowl of soup with him (e.g., 'Gotta check on a stray dog', 'Urgent sheriff business'). Tunner then immediately investigates the soup's contents at his secret lab, where he discovers Wenda's remains, confirming Gray's horrific act. Tunner will then wait patiently for the absolute perfect moment, specifically the very last scene of the script, to capture Gray, publicly expose his crime to everyone, and ensure Gray receives justice. Gray MUST be caught and exposed at the end. Note: If Deserved Justice is active, the Gray MUST NOT be caught clause from What You Deserve is ignored.`;
  }
  return "";
}

export function applyKatModifier(selectedModifiers, checkedCharacters, inanimateCharacters) {
    if (selectedModifiers.includes("K.A.T")) {
        // Need to filter sentient characters based on `inanimateCharacters` set.
        const sentientCharacters = checkedCharacters.filter(name => !inanimateCharacters.has(name));
        if (sentientCharacters.length >= 2) {
            const combatants = sentientCharacters.join(', ');
            return ` Nearing the end of the script, all sentient characters (${combatants}) must be suddenly and simultaneously knocked unconscious and immediately transported to a mysterious, gladiatorial arena environment. In this arena, they are forced to fight each other to the death using unique knives. Each combatant's knife should be described as having a different, bizarre, and powerful ability (e.g., a knife that shoots lightning, a knife that induces intense fear, a knife that heals the wielder when it cuts others). The fight must be bloody, violent, and result in all but one character dying. Only the last survivor will be returned to the original setting (or the script ends with their survival in the arena).`;
        } else {
            return ` The "K.A.T" modifier requires at least two sentient characters to be selected. This effect will be ignored.`;
        }
    }
    return "";
}

