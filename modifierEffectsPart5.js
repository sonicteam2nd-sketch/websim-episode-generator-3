export function applyBoredSmashingModifier(selectedModifiers) {
  if (selectedModifiers.includes("Bored Smashing")) {
    return " Every time a character mentions or uses any form of technology (phones, computers, machines), the YouTuber Plainrock124 will abruptly appear, violently destroy the device with a hammer or other tool, and then vanish instantly. The character who owned the device will have no memory of him appearing, only seeing their destroyed tech.";
  }
  return "";
}

export function applyChickenJockeyModifier(selectedModifiers) {
  if (selectedModifiers.includes("CHICKEN JOCKEY!")) {
    return " Whenever a character says the word 'Chicken', 'Jockey', or both, all characters in the vicinity must immediately cheer at the top of their lungs and throw massive amounts of popcorn, soda, and snacks into the air, creating a significant and chaotic mess that the narration should describe.";
  }
  return "";
}

export function applySillySimonModifier(selectedModifiers, checkedCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("Silly Simon!") && checkedCharacters.includes("Simon")) {
    const nonImmuneCharacters = checkedCharacters.filter(name => name !== "Simon");
    if (nonImmuneCharacters.length > 0) {
      const manualTarget = modifierTargets['silly-simon'];
      const targetCharacter = (manualTarget && nonImmuneCharacters.includes(manualTarget)) 
          ? manualTarget 
          : nonImmuneCharacters[Math.floor(Math.random() * nonImmuneCharacters.length)];
      return ` Near the end of the script, Simon will suddenly and brutally commit an act of cannibalism on ${targetCharacter} in full view of the other characters. Shockingly, the other characters should treat this as a joke and just laugh it off, continuing the scene as if nothing horrific happened.`;
    }
  }
  return "";
}

export function applyThatPartModifier(selectedModifiers) {
  if (selectedModifiers.includes("That Part")) {
    return " Somewhere in the middle of the script, include an exceptionally long, tedious, and boring scene (at least 300 words) that has absolutely nothing to do with the main prompt or characters. It should feel like filler content that drags on for too long.";
  }
  return "";
}

export function applySpringExperienceModifier(selectedModifiers, checkedCharacters, inanimateCharacters) {
  if (selectedModifiers.includes("The Spring Experience")) {
    const sentientChars = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentientChars.length > 0) {
        return " The environment is thick with yellow pollen. Every sentient character is suffering from severe allergies. Describe their constant sneezing, watery eyes, and discomfort, which should interfere with their dialogue and actions.";
    }
  }
  return "";
}

export function applyLoveIsWrongModifier(selectedModifiers) {
  if (selectedModifiers.includes("Love Is In The Air? Wrong!")) {
    return " The air is filled with a mysterious, colorless gas that is safe to breathe but highly explosive. If any character uses fire, strikes a match, or creates a spark, the entire area immediately explodes, causing everyone to spontaneously combust and potentially ending the episode in a fiery disaster.";
  }
  return "";
}

export function applyTyrannyModifier(selectedModifiers, checkedCharacters, inanimateCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("Tyranny")) {
    const sentientChars = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentientChars.length > 0) {
      const manualTarget = modifierTargets['tyranny'];
      const tyrant = (manualTarget && sentientChars.includes(manualTarget)) 
          ? manualTarget 
          : sentientChars[Math.floor(Math.random() * sentientChars.length)];
      return ` ${tyrant} has become an absolute, oppressive tyrant. They rule over the other characters with an iron fist, demanding total obedience and punishing any dissent. The plot should revolve around this authoritarian regime and the other characters' reactions to it.`;
    }
  }
  return "";
}

export function apply19thCenturyModifier(selectedModifiers) {
  if (selectedModifiers.includes("19th Century")) {
    return " The script is set in the 1800s. You are strictly forbidden from mentioning modern technology, slang, or culture. Characters should use formal language, wear period-appropriate clothing (like top hats and corsets), and interact with 19th-century elements like horse-drawn carriages and telegrams.";
  }
  return "";
}