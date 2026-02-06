export function applySuperxaggerateModifier(selectedModifiers, checkedCharacters, inanimateCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("Superxaggerate")) {
    const sentient = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentient.length >= 2) {
      const manualChar1 = modifierTargets['superxaggerate-char1'];
      const char1 = (manualChar1 && sentient.includes(manualChar1)) 
          ? manualChar1 
          : sentient[Math.floor(Math.random() * sentient.length)];
      
      const remaining = sentient.filter(n => n !== char1);
      const manualChar2 = modifierTargets['superxaggerate-char2'];
      const char2 = (manualChar2 && remaining.includes(manualChar2)) 
          ? manualChar2 
          : (remaining.length > 0 ? remaining[Math.floor(Math.random() * remaining.length)] : sentient[0]);

      return ` At least one major situation in the script MUST include ${char1} and ${char2}. During this interaction, ${char1} must incredibly and absurdly exaggerate the current circumstances or a minor event, treating it with extreme hyperbole (e.g., treating a stubbed toe like a fatal battlefield wound). ${char2} should react to this massive overreaction with confusion or attempt to ground the conversation.`;
    }
  }
  return "";
}

export function applyMildlyInfuriatingModifier(selectedModifiers) {
  if (selectedModifiers.includes("r/mildlyinfuriating")) {
    return " The narrative engine is fueled by petty annoyance: every plot beat or interaction must be the result of a minor, avoidable mistake (e.g., leaving a door slightly ajar, forgetting a name, a typo on a sign). Crucially, every character involved in the scene—except the one who made the mistake—must become 'mildly infuriated.' They should express this through passive-aggressive comments, deep sighs, and visible irritation, maintaining a tone of constant, low-level frustration throughout the script.";
  }
  return "";
}

export function applyWorldwideIrritationModifier(selectedModifiers) {
  if (selectedModifiers.includes("Worldwide Irritation")) {
    return " Global Temper Shortage: Every single character, regardless of their normal temperament, is now extremely easy to irritate. They should snap at minor inconveniences, argue over trivial matters, and maintain a sharp, cranky, or impatient tone in all their dialogue. This pervasive irritability should lead to frequent, low-stakes conflicts throughout the script.";
  }
  return "";
}

export function applyFateOfDennysModifier(selectedModifiers, checkedCharacters, inanimateCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("Fate Of Dennys")) {
    const sentient = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentient.length >= 2) {
      const manualChar1 = modifierTargets['fate-dennys-char1'];
      const char1 = (manualChar1 && sentient.includes(manualChar1)) 
          ? manualChar1 
          : sentient[Math.floor(Math.random() * sentient.length)];
      
      const remaining = sentient.filter(n => n !== char1);
      const manualChar2 = modifierTargets['fate-dennys-char2'];
      const char2 = (manualChar2 && remaining.includes(manualChar2)) 
          ? manualChar2 
          : (remaining.length > 0 ? remaining[Math.floor(Math.random() * remaining.length)] : sentient[0]);

      return ` EXACT NARRATIVE REQUIREMENT: The 10th scene of this script MUST take place inside a Denny's restaurant. In this scene, a character named Richard (who is a normal sized, sentient green egg held by ${char2}) is present. The following specific interaction MUST occur verbatim:
${char1}: ${char2.toUpperCase()}, THAT GREEN EGG IS VOLATILE! THE FATE OF DENNYS RESTS IN YOUR HANDS!
${char2}: (Starts to tear up) I don't care what they say, Richard. We've been through so much together and you'll always be my best friend.
RICHARD: Do you have ham
${char2}: No...
Immediately following this line, the Denny's MUST explode and combust in a massive, fiery disaster that destroys the building and potentially kills characters present. This scene must be treated with high dramatic weight despite its absurdity. Ensure that this entire interaction is integrated seamlessly into the story, with proper buildup that makes it feel like it truly belongs in the narrative context.`;
    }
  }
  return "";
}

export function applySugarcoatedModifier(selectedModifiers) {
  if (selectedModifiers.includes("Sugarcoated")) {
    return " The script is under a 'Sugarcoat' protocol. ABSOLUTELY NO violence, negativity, or even mild discomfort is allowed. Any potential conflict must be instantly resolved by characters hugging, sharing candy, or singing about friendship. Descriptions must be excessively colorful, sweet-smelling, and sickeningly wholesome. If a character was about to be hurt, they instead trip into a pile of soft marshmallows or are given a giant lollipop as a distraction. The tone is aggressively safe and bubbly.";
  }
  return "";
}

export function applyControlledProfanityModifier(selectedModifiers, checkedCharacters) {
  if (selectedModifiers.includes("Controlled Profanity")) {
    const hasSky = checkedCharacters.includes("Sky");
    const hasAzuri = checkedCharacters.includes("Azuri");
    let protectiveRule = "";
    
    if (hasSky || hasAzuri) {
      const names = [hasSky ? "Sky" : null, hasAzuri ? "Azuri" : null].filter(Boolean).join(" and ");
      protectiveRule = ` However, ${names} ${hasSky && hasAzuri ? "are" : "is"} strictly prohibited from swearing under any circumstances. Furthermore, all other characters must consciously and strictly avoid using any profanity whenever ${names} ${hasSky && hasAzuri ? "are" : "is"} present in the same scene or conversation, returning to their swearing habits only when the ${hasSky && hasAzuri ? "two are" : "character is"} no longer in the vicinity.`;
    }

    return ` The script utilizes 'Controlled Profanity': characters should use moderate profanity and crude language naturally throughout their dialogue.${protectiveRule}`;
  }
  return "";
}

export function applyEgyptianHieroglyphsModifier(selectedModifiers, checkedCharacters, inanimateCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("Egyptian Hieroglyphs")) {
    const sentient = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentient.length > 0) {
      const manualTarget = modifierTargets['egyptian-hieroglyphs-char'];
      const victim = (manualTarget && sentient.includes(manualTarget)) 
          ? manualTarget 
          : sentient[Math.floor(Math.random() * sentient.length)];
      return ` Ancient Curse: ${victim} is completely incapable of speaking any modern language. Every single line of dialogue for ${victim} MUST be written exclusively using authentic Egyptian Hieroglyphs (e.g., 𓎼𓋴𓉔𓋴𓎼𓂧𓉔𓏏𓂋𓄿). Do not provide translations in the script; the other characters should react with confusion or attempt to decipher the symbols based on ${victim}'s gestures and tone.`;
    }
  }
  return "";
}

export function applySilentSprunksModifier(selectedModifiers) {
  if (selectedModifiers.includes("Silent Sprunks")) {
    return " Precisely at the 50% mark of the script, the environment MUST undergo a horrifying transformation: the world is suddenly engulfed in a thick, impenetrable white fog. Shortly after, a loud, distant siren blares, and the 'Otherworld' transition occurs—walls bleed, environments become rusted metal and chain-link fences, and the atmosphere becomes oppressive and decay-filled. From this point on, characters must carry pocket radios that emit loud, jarring static whenever a hostile manifestation (a monster representing a character's internal guilt or trauma) is nearby. The script should focus on psychological horror and the characters confronting their darkest secrets in this nightmare realm.";
  }
  return "";
}

export function applyUnallowedModifier(selectedModifiers) {
  if (selectedModifiers.includes("Unallowed")) {
    return " Meta-Constraint 'Unallowed' is Active: Periodically throughout the script, a character must attempt to perform an action, start a conversation, or pursue a goal that is entirely unrelated to the current plot or prompt (e.g., wanting to go buy milk during a life-or-death battle). However, the narration MUST immediately and explicitly intervene, stating that the action is 'unallowed,' 'forbidden by the narrative,' or 'not in the script.' The plot must then forcibly and jarringly redirect the character back to the original story path, potentially through an impossible coincidence, a sudden shift in focus, or a character simply snapping out of it. CRITICAL: The narrative MUST continue after the intervention; do NOT end the script or session because of an unallowed action. You are strictly prohibited from terminating the story early just because characters are acting 'off-script'.";
  }
  return "";
}

export function applyDarkHumorModifier(selectedModifiers) {
  if (selectedModifiers.includes("Dark Humor")) {
    return " The script should be infused with Dark Humor: characters must frequently make morbid, cynical, or black comedy jokes, especially when facing danger, death, or tragedy. They should treat horrific events with a sense of grim irony or inappropriate wit, maintaining a bleakly comedic tone even in the darkest moments.";
  }
  return "";
}

export function applyAsdfSprunkiModifier(selectedModifiers) {
  if (selectedModifiers.includes("ASDFsprunki")) {
    return " The 'ASDFsprunki' protocol is active: At random, unpredictable intervals, a character MUST suddenly perform or trigger a classic asdfmovie-style gag that is completely unrelated to the current scene (e.g., a character suddenly says 'I like trains' followed by a full-sized locomotive immediately plowing through the scene and hitting a character, or someone puts down a 'Mine Turtle' that says 'Hello!', or the 'It's Muffin Time' song briefly plays). These gags should be brief, jarring, and immediately followed by the story resuming as if nothing happened.";
  }
  return "";
}

export function applyThatOneSceneModifier(selectedModifiers, checkedCharacters, inanimateCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("That One Scene From That One Movie")) {
    const sentient = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentient.length >= 2) {
      const getRole = (targetKey, pool) => {
        const manual = modifierTargets[targetKey];
        if (manual && pool.includes(manual)) return manual;
        return pool[Math.floor(Math.random() * pool.length)];
      };

      const mufasa = getRole('that-one-scene-mufasa', sentient);
      let pool = sentient.filter(n => n !== mufasa);
      const scar = getRole('that-one-scene-scar', pool);
      
      let simbaPart = "";
      const remaining = pool.filter(n => n !== scar);
      if (remaining.length > 0) {
        const simba = getRole('that-one-scene-simba', remaining);
        simbaPart = ` Beneath the cliff, ${simba} witnesses the event and MUST scream "NOOOOOOOOOOO!" as ${mufasa} falls.`;
      }

      return ` EXACT NARRATIVE REQUIREMENT: At the halfway mark of the script, the story MUST pause for a 1-to-1 recreation of Mufasa's death scene. 1. The environment becomes a steep, treacherous cliff during a chaotic event (e.g., a stampede or storm). 2. ${mufasa} is seen desperately clinging to the edge of the cliff. 3. ${scar} stands above ${mufasa}, looking down with cold indifference. 4. The following dialogue MUST occur verbatim:
${mufasa}: ${scar}! Brother! Help me!
${scar}: (Leans in, digging claws into ${mufasa}'s hands, whispering) Long live the king.
5. ${scar} then violently throws ${mufasa} off the cliff to their certain death.${simbaPart} After this scene, the original plot must resume immediately, though the characters involved (if they survived) should be impacted by what happened.`;
    }
  }
  return "";
}