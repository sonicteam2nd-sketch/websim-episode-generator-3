export function applyBoredSmashingModifier(selectedModifiers) {
  if (selectedModifiers.includes("Bored Smashing")) {
    return " Every time a character mentions or uses any form of technology (cell phones, computers, robots, etc.), the YouTuber Plainrock124 will suddenly appear, violently destroy the device with a hammer or other tool, and then immediately vanish. The character whose device was destroyed will have no memory of Plainrock124 being there and will simply be confused about why their tech is broken.";
  }
  return "";
}

export function applyChickenJockeyModifier(selectedModifiers) {
  if (selectedModifiers.includes("CHICKEN JOCKEY!")) {
    return " Every time a character says the words 'Chicken', 'Jockey', or both, every character present will immediately cheer at the top of their lungs and throw massive amounts of popcorn, soda, and various food items into the air, creating an absolute mess that must be described.";
  }
  return "";
}

export function applySillySimonModifier(selectedModifiers, checkedCharacters) {
  if (selectedModifiers.includes("Silly Simon!") && checkedCharacters.includes("Simon")) {
    const nonImmuneCharacters = checkedCharacters.filter(name => name !== "Simon");
    if (nonImmuneCharacters.length > 0) {
      const targetCharacter = nonImmuneCharacters[Math.floor(Math.random() * nonImmuneCharacters.length)];
      return ` Near the end of the script, Simon will commit a very brutal act of cannibalism on another character, specifically ${targetCharacter}, right in front of everyone. Despite the horrifying nature of the act, all other characters will simply laugh it off as if it were a harmless prank, and the script continues as if nothing happened.`;
    }
  }
  return "";
}

export function applyThatPartModifier(selectedModifiers) {
  if (selectedModifiers.includes("That Part")) {
    return " Somewhere in the middle of the script, include an exceptionally long, tedious, and boring scene that has absolutely nothing to do with the main plot or the characters' current goals. This scene should drag on with mundane dialogue or repetitive actions before the plot abruptly resumes.";
  }
  return "";
}

export function applySpringExperienceModifier(selectedModifiers, checkedCharacters, inanimateCharacters) {
  if (selectedModifiers.includes("The Spring Experience")) {
    const sentientCharacters = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentientCharacters.length > 0) {
      return ` The environment is filled with an overwhelming amount of floating pollen. Every sentient character is severely allergic to it, constantly sneezing, having itchy eyes, and struggling to speak or act properly. Describe the varying levels of distress this causes for ${sentientCharacters.join(', ')}.`;
    }
  }
  return "";
}

export function applyLoveIsWrongModifier(selectedModifiers) {
  if (selectedModifiers.includes("Love Is In The Air? Wrong!")) {
    return " The air in the setting is replaced with a mysterious, odorless gas. If any character starts a fire, lights a match, or if any explosion occurs, this gas will instantly ignite, causing every single character to spontaneously combust and the entire area to be engulfed in a massive explosion.";
  }
  return "";
}

export function applyTyrannyModifier(selectedModifiers, checkedCharacters, inanimateCharacters) {
  if (selectedModifiers.includes("Tyranny")) {
    const sentientCharacters = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentientCharacters.length >= 2) {
      const tyrant = sentientCharacters[Math.floor(Math.random() * sentientCharacters.length)];
      const subjects = sentientCharacters.filter(name => name !== tyrant).join(', ');
      return ` ${tyrant} has declared themselves the absolute, oppressive ruler of the group. They command ${subjects} with an iron fist, enforcing bizarre and cruel laws, demanding constant praise, and punishing any perceived disobedience with harsh labor or public humiliation. The narrative should reflect this grim, authoritarian atmosphere.`;
    }
  }
  return "";
}

export function apply19thCenturyModifier(selectedModifiers) {
  if (selectedModifiers.includes("19th Century")) {
    return " The entire script must be set strictly in the 19th century (1800-1899). All mentions of modern technology, contemporary slang, and current cultural references are strictly prohibited. Characters must use formal language of that era, and the setting (architecture, transport, clothing) must reflect the 1800s perfectly.";
  }
  return "";
}