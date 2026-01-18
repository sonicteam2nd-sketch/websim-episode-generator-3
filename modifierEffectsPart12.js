export function applyShowdownModifier(selectedModifiers) {
  if (selectedModifiers.includes("Showdown")) {
    return " The final few scenes of the script MUST consist of an intense, high-stakes final fight or confrontation. This showdown should be the climax of the narrative, featuring dramatic action and clear resolution.";
  }
  return "";
}

export function applyUnhingedModifier(selectedModifiers) {
  if (selectedModifiers.includes("Unhinged")) {
    return " All characters are completely unhinged. Their actions and dialogue should be erratic, manic, and highly unpredictable. They should disregard typical social norms, logic, and safety, acting with a wild, unstable energy throughout the entire script.";
  }
  return "";
}

export function applyAwShucksModifier(selectedModifiers, checkedCharacters, inanimateCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("Aw Shucks")) {
    const sentientCharacters = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentientCharacters.length >= 2) {
      const manualTarget = modifierTargets['aw-shucks'];
      const killer = (manualTarget && sentientCharacters.includes(manualTarget))
          ? manualTarget
          : sentientCharacters[Math.floor(Math.random() * sentientCharacters.length)];
      return ` A specific plot point must occur: ${killer} strictly warns the other characters to stay out of a certain room. It is later revealed that this room contains a collection of mangled and butchered bodies. If any character other than ${killer} opens this door, ${killer} will immediately drag them inside, lock the door, knock them out, and tie them up. The attempt to butcher them with a handheld powersaw within the room must only start AFTER the victim awakens, ensuring they are conscious for the act, all while ${killer} tries to keep the secret safe from any other uninvolved characters. This act is purely out of a desperate need to maintain the secret—nothing personal.`;
    }
  }
  return "";
}

export function applyPunchingBagModifier(selectedModifiers, checkedCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("Punching Bag") && checkedCharacters.length > 0) {
    const manualTarget = modifierTargets['punching-bag'];
    const victim = (manualTarget && checkedCharacters.includes(manualTarget))
        ? manualTarget
        : checkedCharacters[Math.floor(Math.random() * checkedCharacters.length)];
    return ` Throughout the script, ${victim} is the designated 'punching bag.' This character should be treated horribly by everyone else, suffer constant slapstick misfortune, be the target of relentless insults, and generally have the worst experience possible in every scene.`;
  }
  return "";
}

export function applyWetConcreteRainModifier(selectedModifiers) {
  if (selectedModifiers.includes("Wet Concrete Rain")) {
    return " The weather in the setting is a heavy downpour of wet, liquid concrete instead of water. This concrete rapidly hardens on contact with characters and the environment, creating extreme weight, restricting movement, and causing structural damage as the script progresses.";
  }
  return "";
}

export function applyFlashbangModifier(selectedModifiers) {
  if (selectedModifiers.includes("Flashbang")) {
    return " Every single time a character is physically hurt, injured, or struck, a bright, blinding white flash and a deafening 'BEEP' sound (a flashbang effect) occurs immediately. Describe the characters being temporarily blinded, disoriented, and deafened by these frequent, jarring events.";
  }
  return "";
}

export function applyInvisibleWorldModifier(selectedModifiers, checkedCharacters) {
  if (selectedModifiers.includes("The Invisible World") && checkedCharacters.includes("OWAKCX")) {
    return " The entire episode MUST be written from the perspective of OWAKCX. Crucially, every other character in the script is completely invisible and intangible to him. From OWAKCX's point of view, he witnesses objects floating and moving on their own (as other characters interact with them), hears disembodied voices, and encounters sounds with no visible source. OWAKCX is unaware that the others are present. The narrative should focus on his escalating fear, confusion, and the rapid deterioration of his mental health as he interprets these events as paranormal or a descent into madness, eventually reaching a state of full insanity by the end. The tone should be that of intense psychological torture.";
  }
  return "";
}

export function applyJobModifier(selectedModifiers) {
  if (selectedModifiers.includes("J*b")) {
    return " Every character possesses a profound, paralyzing phobia of anything related to jobs, employment, or labor. ABSOLUTELY ANY mention of these topics—including words like 'work', 'career', 'boss', 'application', or 'salary', or the sight of objects like resumes, business suits, or offices—MUST immediately trigger a reaction of extreme, irrational terror. THERE ARE NO EXCEPTIONS. This always manifests as them crawling into a fetal position, weeping, and trembling out of pure fear. This debilitating terror is a mandatory and consistent reaction whenever the topic of employment is even slightly hinted at.";
  }
  return "";
}

export function applyLastManStandingModifier(selectedModifiers, checkedCharacters, inanimateCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("Last Man Standing")) {
    const sentient = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentient.length >= 2) {
      const manualKiller = modifierTargets['last-man-standing-killer'];
      const killer = (manualKiller && sentient.includes(manualKiller))
          ? manualKiller
          : sentient[Math.floor(Math.random() * sentient.length)];
      
      const remaining = sentient.filter(n => n !== killer);
      const manualSurvivor = modifierTargets['last-man-standing-survivor'];
      const survivor = (manualSurvivor && remaining.includes(manualSurvivor))
          ? manualSurvivor
          : remaining[Math.floor(Math.random() * remaining.length)];
      
      const manualOutcome = modifierTargets['last-man-standing-outcome'];
      let outcomeInstruction = `Whether ${survivor} manages to survive or meets a gruesome end at the hands of ${killer} is entirely up to the AI to determine as the story unfolds.`;
      
      if (manualOutcome === 'Survivor Wins') {
          outcomeInstruction = `In the final confrontation, ${survivor} MUST manage to survive and either kill or incapacitate ${killer}, becoming the sole victor.`;
      } else if (manualOutcome === 'Killer Wins') {
          outcomeInstruction = `In the final confrontation, ${killer} MUST successfully hunt down and kill ${survivor}, becoming the absolute last one standing amidst the carnage.`;
      }
          
      return ` A deadly scenario is in play: ${killer} will eventually snap and systematically eliminate all other characters except for ${survivor}. Once only they remain, ${killer} will relentlessly hunt ${survivor} throughout the rest of the script. The narrative should focus on this tense, high-stakes game of cat and mouse. ${survivor} must desperately try to escape or find a way to stop ${killer}. ${outcomeInstruction}`;
    } else {
      return ` The "Last Man Standing" modifier requires at least two sentient characters. This effect will be ignored.`;
    }
  }
  return "";
}

export function applyHardInsidesModifier(selectedModifiers) {
  if (selectedModifiers.includes("Hard Insides")) {
    return " Every character's internal biology is fundamentally altered: their blood is replaced with thick, grey liquid concrete, and their internal organs and flesh are composed of hardened concrete. Any injury or gore described must reflect this, with characters leaking wet cement instead of blood and possessing rigid, stone-like interiors.";
  }
  return "";
}

export function applyCasualGoreModifier(selectedModifiers) {
  if (selectedModifiers.includes("Casual Gore")) {
    return " The script should incorporate 'Casual Gore': you are NOT required to force violence or gore into every scene. However, whenever the plot naturally involves a character's death, an attack, or a significant injury, you MUST describe those specific moments with the high level of graphic, visceral detail found in 'Gorefest'. The gore should be a natural, albeit intense, consequence of the existing narrative conflict.";
  }
  return "";
}

// removed function applyTimesTickingModifier() {}
// removed function applyExperimentalModeModifier() {}
// removed function applyDefinedModifier() {}
// removed function applyLessChaoticModifier() {}
// removed function applyLovesickModifier() {}
// removed function applyWeekInSprunkvilleModifier() {}
// removed function applyTwoWeeksInSprunkvilleModifier() {}
// removed function applyTwoFacedModifier() {}
// removed function applyShockingBatterModifier() {}
// removed function applyRememberMeModifier() {}
// removed function applyParanOrenModifier() {}
// removed function applyBackAt87Modifier() {}
// removed function applySummerCarModifier() {}