export function applySMG4Modifier(selectedModifiers) {
  if (selectedModifiers.includes("SMG4 Type Stuff")) {
    return " Style the script like a classic GMod animation (specifically SMG4 style). Narrate actions as if characters are ragdolls with stiff or glitchy movements. Include descriptions of exaggerated, distorted facial expressions, random internet memes or sound effects (e.g., [OOF], [PINGAS], [SCREAMING]), and high-speed, chaotic slapstick comedy. Characters should behave with a certain level of 'stupid' charm and unpredictability.";
  }
  return "";
}

export function applyKindaHomelessModifier(selectedModifiers) {
  if (selectedModifiers.includes("Kinda Homeless")) {
    return " Every single time a character describes or mentions something absolutely terrible happening (e.g., a tragedy, a death, a lost item), their voice MUST suffer a horrid, high-pitched crack mid-sentence. Immediately after the voice crack, at least one nearby character must be described as closing their eyes, having a slight grin, and shaking as they desperately try to hold in their laughter to avoid appearing disrespectful. Another character MUST then notice this and sternly call them out, saying something like 'Hey! Stop laughing, that's incredibly disrespectful!'";
  }
  return "";
}

export function applyImSorryWhatModifier(selectedModifiers) {
  if (selectedModifiers.includes("Im sorry WHAT?")) {
    return " Whenever a character speaks for more than three sentences in a single dialogue block (yapping), the narration must state that a nearby tree (if outdoors) or a potted plant (if indoors) becomes so unbearably bored that it literally pulls its roots out of the ground and walks out of the scene in disgust. This event should be treated as a physical manifestation of how boring the character's speech is.";
  }
  return "";
}

export function applyPrettySolidModifier(selectedModifiers) {
  if (selectedModifiers.includes("Thats Pretty Solid")) {
    return " One major scene in the script MUST be a dedicated stealth section inspired by Metal Gear Solid. During this scene, the characters must sneak past guards or obstacles. Use specific tropes: characters hiding under cardboard boxes, guards having 'vision cones,' and the use of the '!' sound effect/icon appearing over a guard's head if spotted. The tone of this specific scene should shift to be overly tactical and dramatic, with characters whispering into 'Codecs' or earpieces.";
  }
  return "";
}

export function applyMenWeDontKnowModifier(selectedModifiers) {
  if (selectedModifiers.includes("Men, We don't know what we did!")) {
    return " Every single time a Male character tells a Female character that they will 'see them there' or 'see them later' (or any variation of saying goodbye with the intent of meeting again), the female character must unexpectedly and suddenly burst into hysterical tears. Immediately after, she must quickly run away and jump directly through the nearest window, shattering the intact glass as she exits. The male character should be depicted as being extremely confused and bewildered by this sudden reaction. This sequence should be jarring and repetitive if the situation arises multiple times.";
  }
  return "";
}

export function applyShredderModifier(selectedModifiers) {
  if (selectedModifiers.includes("SHREDDER")) {
    return " The entire script is now a relentless, high-intensity 'meat grinder'. Brutality and industrial-scale violence MUST be present in every single scene. Characters are frequently subjected to mechanical, grinding, and crushing injuries as if the environment itself is a giant machine designed to shred flesh. Do not hold back on the graphic, mechanical details of this constant, messy, and loud carnage.";
  }
  return "";
}

export function applyItCantBeThatBadModifier(selectedModifiers) {
  if (selectedModifiers.includes("It Can't Be That Bad")) {
    return " Every time a character eats or tastes something that is burnt, charred, overcooked, rotten, or undercooked, the scene must immediately and jarringly jump-cut to a description of that character being lifted into an ambulance on a stretcher by paramedics. Following this event, that specific character is removed from the narrative and is prohibited from reappearing or being mentioned as active until the very final scene of the script. This effect must trigger consistently every time a character consumes any of these types of food.";
  }
  return "";
}

export function applyHelloHelloStopModifier(selectedModifiers, checkedCharacters, inanimateCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("stop.")) {
    const sentient = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    const manualTarget = modifierTargets['hello-hello-stop'];
    const interrupter = (manualTarget && sentient.includes(manualTarget)) 
        ? manualTarget 
        : (sentient.length > 0 ? sentient[Math.floor(Math.random() * sentient.length)] : "A character");

    return ` At one completely random and unpredictable point in the script, ${interrupter} MUST abruptly enter the scene (even if they weren't previously present or were in a different location) and loudly interrupt whatever is currently happening. Their interruption should be sudden and momentarily derail the flow of the current action or conversation. After the interruption, the scene can either attempt to resume or be permanently changed by the intrusion.`;
  }
  return "";
}

export function applyDontTurnLeftModifier(selectedModifiers) {
  if (selectedModifiers.includes("Don't Turn Left At The Crossroads.")) {
    return " The script MUST begin with every sentient character hearing a mysterious, disembodied voice whisper: 'Don't turn left at the crossroads.' This voice is only heard once and never again. Later in the script, characters MUST encounter a crossroads. If any character ends up disobeying the warning and turns left, the area they enter must immediately become distorted, haunted, or overtly hostile, filled with environmental or supernatural threats.";
  }
  return "";
}

export function applyWheresWalldoModifier(selectedModifiers) {
  if (selectedModifiers.includes("Wheres WALLdo")) {
    return " Architectural instability! Every time a character makes physical contact with a wall (leaning, touching, walking into, or hitting it), that wall must instantly and completely crumple into a pile of fine dust. This effect occurs regardless of the amount of force used. Characters should react with confusion or alarm to the constant destruction of indoor environments.";
  }
  return "";
}

export function applyHaveYouNotHeardModifier(selectedModifiers, checkedCharacters, inanimateCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("Have You Not Heard")) {
    const sentient = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    const manualTarget = modifierTargets['have-you-not-heard'];
    const birdLover = (manualTarget && sentient.includes(manualTarget)) 
        ? manualTarget 
        : (sentient.length > 0 ? sentient[Math.floor(Math.random() * sentient.length)] : "A character");

    return ` A recurring musical gag is active: ${birdLover} is absolutely obsessed with the song "Surfin' Bird" by The Trashmen. At several random points throughout the script, the song must start playing (e.g., from a radio, a character's phone, or even out of thin air). Whenever the song begins, ${birdLover} MUST immediately stop whatever they are doing—regardless of the seriousness of the situation—to sing the lyrics ("A-well-a bird, bird, bird, b-bird's the word...") and perform the specific, manic dance associated with it. The other characters should react with escalating annoyance, confusion, or attempts to stop the music.`;
  }
  return "";
}