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

export function applyKeepAStraightFaceModifier(selectedModifiers, checkedCharacters) {
    if (selectedModifiers.includes("Keep A Straight Face") && checkedCharacters.includes("Gray")) {
        return ` Gray must maintain his unhappy, straight-faced demeanor. If Gray ever smiles or displays clear joy in the script, the narrative MUST immediately stop, and the final scene must depict the instant, catastrophic, and permanent end of the world/universe due to his smile. Gray cannot be aware of this consequence.`;
    }
    return "";
}

export function applyRadioactiveShrimpModifier(selectedModifiers) {
    if (selectedModifiers.includes("Radioactive Shrimp From Walmart")) {
        return " The environment is infested with giant, glowing, highly aggressive, and mutating radioactive shrimp that originated from a faulty shipment at Walmart. Characters must constantly avoid or fight them. These shrimp can spit acid or explode into green goo.";
    }
    return "";
}

export function apply8CrazyNightsModifier(selectedModifiers) {
    if (selectedModifiers.includes("8 Crazy Nights")) {
        return " The plot takes place over 8 consecutive nights leading up to Christmas. Each night should introduce a new, increasingly bizarre and chaotic holiday-themed disaster or element of pandemonium (e.g., sentient decorations, militarized snowmen, aggressive carolers, Santa going rogue).";
    }
    return "";
}

export function applyVioletJusticeModifier(selectedModifiers, checkedCharacters) {
    if (selectedModifiers.includes("Violet Justice") && checkedCharacters.includes("Durple")) {
        return " Durple WILL commit an act of vigilantism at some point in the script. His actions should be framed as delivering justice, but their ethical alignment (whether they are genuinely helpful or morally questionable/brutal) is up to the narrative to determine.";
    }
    return "";
}

export function applyItSureIsHighUpHereModifier(selectedModifiers) {
    if (selectedModifiers.includes("It Sure Is High Up Here")) {
        return " Scene 5 of the script MUST take place entirely on the top observation deck of the Empire State Building, without any explanation for why the characters are there or how they got there. The script must transition back to the plot naturally after this scene.";
    }
    return "";
}

export function applySurvivalModeModifier(selectedModifiers) {
    if (selectedModifiers.includes("Survival Mode")) {
        return " The script's setting is a grim, post-apocalyptic world infested with dangerous zombies. All characters must focus on survival, which includes managing extremely limited supplies of food and water, frequently looting abandoned buildings for resources, and engaging in combat or stealth to hunt down zombies for necessary resources or protection.";
    }
    return "";
}

export function applyRunningOutOfIdeasModifier(selectedModifiers) {
    if (selectedModifiers.includes("You can tell im running out of ideas")) {
        return " If a character performs any 'bad' or negative action (e.g., lying, stealing, being rude) and is subsequently caught or confronted by another character, they MUST be immediately forced to eat an entire, greasy, piping-hot rotisserie chicken. If the character refuses or hesitates, more chickens are added to their requirement (e.g., 'Now you have to eat TWO!'). The scene cannot naturally progress until the character has consumed the required amount of chicken. This bizarre punishment should be treated as a standard, albeit weird, consequence within the world.";
    }
    return "";
}

export function applyDefinitelyRunningOutOfIdeasModifier(selectedModifiers) {
    if (selectedModifiers.includes("Yeah im definitely running out of ideas")) {
        return " If a character performs a 'good' or positive action (e.g., helping another character, sharing, being kind, solving a problem) and is observed by at least one other character, a loud confetti popper must immediately and unexpectedly blast directly in their face. This should be a recurring, jarring event that interrupts the moment with celebratory chaos.";
    }
    return "";
}

export function applyThatsNoCandyModifier(selectedModifiers) {
    if (selectedModifiers.includes("Thats No Candy")) {
        return " Near the end of the script, it must be revealed that the entire episode and its events were actually an elaborate anti-drug public service announcement (PSA). This reveal should happen suddenly, with a character or narrator addressing the audience directly about the dangers of drugs, often in a stilted or overly serious tone characteristic of such PSAs.";
    }
    return "";
}

