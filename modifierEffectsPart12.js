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

export function applyTimesTickingModifier(selectedModifiers, checkedCharacters, inanimateCharacters) {
  if (selectedModifiers.includes("Times Ticking")) {
    const sentientCharacters = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentientCharacters.length > 0) {
      return ` A temporal curse is active: every single time a character mentions anything related to time or a clock (e.g., 'time', 'clock', 'minutes', 'seconds', 'late', 'hour', 'fast', 'slow', 'wait'), a loud, echoed 'BONG' sound must play in the narration. After exactly three such triggers, the 'Times Ticking' sequence MUST occur: the sky instantly plunges into total darkness, and the 'BONG' sound repeats relentlessly. One random character will start to violently shake and scream in intense, escalating agony as they begin to ROT ALIVE. Describe the gruesome process as their flesh decays and peels away until only a skeleton remains. After the sequence concludes, the sky returns to its previous state, but the damage remains permanent; the character is NOT restored, and there is no reset. This cycle can and should repeat multiple times if time-related words (like 'time' or 'clock') continue to be mentioned.`;
    }
  }
  return "";
}

export function applyExperimentalModeModifier(selectedModifiers) {
  if (selectedModifiers.includes("Experimental Mode")) {
    return " The AI is encouraged to deviate significantly from traditional script-writing norms. This includes using non-linear timelines, abstract descriptions, sudden shifts in perspective, and experimental formatting (such as incorporating poems, lists, or fragmented thoughts within the script). The narrative structure should be unconventional, avant-garde, and highly unpredictable, pushing the boundaries of the medium.";
  }
  return "";
}

export function applyDefinedModifier(selectedModifiers) {
  if (selectedModifiers.includes("Defined")) {
    return " Intellectual rigor! Every time a character uses a word with 4 or more syllables (e.g., 'unfortunate', 'experimental', 'catastrophic'), they MUST immediately stop talking and provide a short, completely incorrect, and absurdly confident definition of that word before continuing their sentence. They should act like they are teaching the other characters something valuable.";
  }
  return "";
}

export function applyLessChaoticModifier(selectedModifiers) {
  if (selectedModifiers.includes("Less Chaotic")) {
    return " The AI must strictly avoid introducing random, unrealistic, or uncalled-for chaotic events that do not serve the logical progression of the plot. Ensure every event has a clear cause and effect within the established world, focusing on a more grounded narrative and avoiding 'random' humor or nonsensical interruptions.";
  }
  return "";
}

export function applyLovesickModifier(selectedModifiers, checkedCharacters, inanimateCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("Lovesick")) {
    const sentient = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentient.length >= 2) {
      const manualSubject = modifierTargets['lovesick-subject'];
      const subject = (manualSubject && sentient.includes(manualSubject)) ? manualSubject : sentient[Math.floor(Math.random() * sentient.length)];
      
      const remaining = sentient.filter(n => n !== subject);
      const manualObject = modifierTargets['lovesick-object'];
      const object = (manualObject && remaining.includes(manualObject)) ? manualObject : remaining[Math.floor(Math.random() * remaining.length)];

      return ` A psychological ailment is present: ${subject} is profoundly "Lovesick" for ${object}. This is an intense, obsessive infatuation that causes ${subject} to feel physically nauseous, shaky, and faint when ${object} is near or mentioned. ${subject} will act with desperate, clingy, and potentially erratic behavior to earn ${object}'s affection or simply be in their presence, often ignoring their own safety or common sense.`;
    }
  }
  return "";
}

export function applyWeekInSprunkvilleModifier(selectedModifiers) {
  if (selectedModifiers.includes("A Week In Sprunkville")) {
    return " The script MUST be structured as a sequence of five distinct days: Monday, Tuesday, Wednesday, Thursday, and Friday. Each day should be clearly labeled with a scene heading or title card, showing a progressive narrative that spans the entire work week.";
  }
  return "";
}

export function applyTwoWeeksInSprunkvilleModifier(selectedModifiers) {
  if (selectedModifiers.includes("Two Weeks In Sprunkville")) {
    return " The script's timeline is expanded to cover 14 consecutive days. You must depict or mention the events of two full weeks, including the weekends (Saturday and Sunday). Use frequent time-skips and clear day markers to show the progression of the plot across this extended period.";
  }
  return "";
}

export function applyTwoFacedModifier(selectedModifiers) {
  if (selectedModifiers.includes("TwoFaced")) {
    return " Every character is gripped by extreme indecision. Before a character performs any significant action or speaks an important line, the narration MUST describe them flipping a coin. If the coin lands on 'Heads', they proceed. If the coin lands on 'Tails', they MUST immediately stop what they are doing, refuse to act, or simply stand in awkward silence for that beat. This mechanic applies to EVERY character consistently.";
  }
  return "";
}

export function applyShockingBatterModifier(selectedModifiers) {
  if (selectedModifiers.includes("Shocking Batter")) {
    return " Every single character in the script is equipped with a high-voltage electronic stun baton (stunstick). They carry these weapons openly and are extremely prone to using them on each other or the environment at the slightest provocation, resulting in frequent scenes of characters being incapacitated by electric shocks and the sound of crackling electricity.";
  }
  return "";
}

export function applyRememberMeModifier(selectedModifiers, checkedCharacters, inanimateCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("Remember Me")) {
    const sentient = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentient.length > 0) {
      const manualTarget = modifierTargets['remember-me'];
      const victim = (manualTarget && sentient.includes(manualTarget)) ? manualTarget : sentient[Math.floor(Math.random() * sentient.length)];
      return ` A sudden and lethal event MUST occur during the latter half of the script: with absolutely zero narrative buildup, warning, or foreshadowing, a massive, heavy bronze bell will fall from the sky and instantly crush ${victim} to death. The scene should transition from normal interaction to the sudden impact of the bell immediately, and the remaining characters should react to the absurdity and lethality of the event.`;
    }
  }
  return "";
}

export function applyParanOrenModifier(selectedModifiers, checkedCharacters) {
  if (selectedModifiers.includes("ParanOren") && checkedCharacters.includes("Oren")) {
    return " Oren, and ONLY Oren, is being continuously stalked and pursued by an untalking green figure only he is able to see. Any other character cannot see this figure. While this figure is excruciatingly slow, if it were to even slightly touch Oren, he will immediately have a seizure. The figure hates direct eye contact, and will speed up a bit if Oren were to stare at it for too long.";
  }
  return "";
}

export function applyBackAt87Modifier(selectedModifiers, checkedCharacters, inanimateCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("Back at '87")) {
    const sentient = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentient.length > 0) {
      const manualTarget = modifierTargets['back-87'];
      const victim = (manualTarget && sentient.includes(manualTarget)) ? manualTarget : sentient[Math.floor(Math.random() * sentient.length)];
      return ` A shocking and gruesome event must occur: ${victim} will be violently bitten directly on their frontal lobe. This injury is not fatal but causes immediate and permanent brain damage. For the entire remainder of the script, ${victim}'s speech patterns, intelligence, and behavior must be drastically and tragically altered to reflect this severe neurological trauma.`;
    }
  }
  return "";
}

export function applySummerCarModifier(selectedModifiers) {
  if (selectedModifiers.includes("Summer Car")) {
    return " A 'My Summer Car' style death system is in effect: every single time a character dies or is killed, you MUST immediately insert a stylized 'NEWSPAPER' break in the script. This newspaper section must contain: 1. A few random, humorous, or bizarre advertisements for local services or products. 2. A headline describing the death. 3. A detailed visual description of a photograph showing the aftermath or the moment of death. 4. Beneath the photo description, the text: '[CHARACTER NAME] HAS DIED TO [CAUSE OF DEATH]'. This newspaper section should be clearly delimited from the rest of the scene.";
  }
  return "";
}