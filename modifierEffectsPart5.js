export function applySillySimonModifier(selectedModifiers, checkedCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("Silly Simon!") && checkedCharacters.includes("Simon")) {
    const nonImmuneCharacters = checkedCharacters.filter(name => name !== "Simon");
    if (nonImmuneCharacters.length > 0) {
      const manualTarget = modifierTargets['silly-simon'];
      const targetCharacter = (manualTarget && nonImmuneCharacters.includes(manualTarget)) 
          ? manualTarget 
          : nonImmuneCharacters[Math.floor(Math.random() * nonImmuneCharacters.length)];
      return ` Near the end of the script, Simon will commit a very brutal act of cannibalism on ${targetCharacter} in front of everyone. Despite the horrific nature of the act, everyone present will simply laugh it off and treat it as a silly, harmless joke.`;
    }
  }
  return "";
}

export function applyBoredSmashingModifier(selectedModifiers) {
  if (selectedModifiers.includes("Bored Smashing")) {
    return " Every time a character mentions or uses any form of technology (e.g., phone, computer, tablet, remote control), the YouTuber Plainrock124 will instantly and unexpectedly appear. He will proceed to violently and thoroughly destroy the device while filming it, then disappear as quickly as he arrived. The character who owned the device will have no memory of Plainrock124 appearing, only that their technology is now inexplicably smashed.";
  }
  return "";
}

export function applyChickenJockeyModifier(selectedModifiers) {
  if (selectedModifiers.includes("CHICKEN JOCKEY!")) {
    return " Every time a character says the words 'Chicken', 'Jockey', or both words together, every character around them will immediately cheer loudly and throw large amounts of popcorn, soda, and various other food items into the air. This creates a massive, chaotic mess that must be described in the scene.";
  }
  return "";
}

export function applyThatPartModifier(selectedModifiers) {
  if (selectedModifiers.includes("That Part")) {
    return " Somewhere in the middle of the script, include a very boring and exceptionally long scene where a character performs a completely mundane task (e.g., staring at a wall, counting ceiling tiles, slowly peeling a sticker) in real-time. This scene should have absolutely nothing to do with the main plot and serve only as a lengthy diversion.";
  }
  return "";
}

export function applySpringExperienceModifier(selectedModifiers, checkedCharacters, inanimateCharacters) {
  if (selectedModifiers.includes("The Spring Experience")) {
    const sentientCharacters = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentientCharacters.length > 0) {
        return " The environment is overwhelmed with thick, yellow pollen. Every sentient character is highly allergic to it, leading to constant sneezing, watery eyes, and discomfort. The severity of the allergic reaction can vary between characters, with some being more incapacitated than others.";
    }
  }
  return "";
}

export function applyLoveIsWrongModifier(selectedModifiers) {
  if (selectedModifiers.includes("Love Is In The Air? Wrong!")) {
    return " The outside air has been completely replaced with a barely noticeable, technically safe gas. However, this gas is extremely volatile. If it comes into contact with even the smallest flame or spark, it will cause an immediate and massive explosion, causing everyone in the vicinity to spontaneously and violently combust.";
  }
  return "";
}

export function applyTyrannyModifier(selectedModifiers, checkedCharacters, inanimateCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("Tyranny")) {
    const sentientCharacters = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentientCharacters.length > 1) {
      const manualTarget = modifierTargets['tyranny'];
      const tyrant = (manualTarget && sentientCharacters.includes(manualTarget)) 
          ? manualTarget 
          : sentientCharacters[Math.floor(Math.random() * sentientCharacters.length)];
      return ` In this episode, ${tyrant} becomes a ruthless and oppressive tyrant. They must dominate all other characters with an iron fist, enforcing bizarre and strict rules, and punishing any dissent. The narrative should focus on the grim reality of living under ${tyrant}'s authoritarian rule and the other characters' fear or resistance.`;
    }
  }
  return "";
}

export function apply19thCenturyModifier(selectedModifiers) {
  if (selectedModifiers.includes("19th Century")) {
    return " The script is set in the 19th century (1800-1899). Do NOT mention any modern technology, slang, or contemporary cultural references. Use language, social norms, and descriptions appropriate for that time period (e.g., horse-drawn carriages, telegrams, formal address).";
  }
  return "";
}