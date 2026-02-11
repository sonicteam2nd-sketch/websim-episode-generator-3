/**
 * Formats detailed character descriptions, handling personality overrides from modifiers.
 */
export function formatCharacterDescriptions(selectedCharactersData, selectedModifiers) {
  return selectedCharactersData.map(character => {
    const hasSoftWenda = selectedModifiers.includes("Soft Wenda");
    const hasLazyTunner = selectedModifiers.includes("Lazy Tunner");
    const hasGrayWorld = selectedModifiers.includes("Gray World");
    const hasDeSlangified = selectedModifiers.includes("De-Slangified");
    const hasBrokenUp = selectedModifiers.includes("Broken Up");

    const grayCharacter = selectedCharactersData.find(char => char.name === "Gray");

    const originalPronounsMatch = character.description.match(/\((.*?)\)/);
    const originalPronouns = originalPronounsMatch ? originalPronounsMatch[0] : '(gender unspecified)';
    
    const isOren = character.name === "Oren";
    const isPinki = character.name === "Pinki";
    
    let descriptionToUse = character.description;

    if (hasSoftWenda && character.name === "Wenda") {
      descriptionToUse = `A sweet, cuddly, and affectionate character, acting very soft and gentle in all interactions.`;
      return `${character.name}: ${descriptionToUse} ${originalPronouns}`;
    }
    if (hasLazyTunner && character.name === "Tunner") {
      descriptionToUse = `A very lazy and irresponsible sheriff who usually sleeps, even when danger is present. He constantly naps or tries to avoid work, acting completely unlike a stereotypical sheriff.`;
      return `${character.name}: ${descriptionToUse} ${originalPronouns}`;
    }
    if (hasGrayWorld && grayCharacter && character.name !== "Gray") {
      descriptionToUse = `They have the personality of Gray: very unhappy, rarely smile, and are not depressed.`;
      return `${character.name}: ${descriptionToUse} ${originalPronouns}`;
    }

    if (isOren && hasDeSlangified) {
      const datingStatus = hasBrokenUp ? 'He is single and no longer dating Pinki.' : 'He is also dating Pinki.';
      descriptionToUse = `A laid-back character who speaks normally, without using any slang. ${datingStatus}`;
      return `${character.name}: ${descriptionToUse} ${originalPronouns}`;
    }
    
    if (hasBrokenUp) {
        if (isOren) {
            descriptionToUse = descriptionToUse.replace(/He is also dating Pinki\./i, 'He is single and no longer dating Pinki.');
        } else if (isPinki) {
            descriptionToUse = descriptionToUse.replace(/She is dating Oren\./i, 'She is single and no longer dating Oren.');
        }
    }

    return `${character.name}: ${descriptionToUse}`;
  }).join('; ');
}

/**
 * Formats noted relationships between characters based on their descriptions.
 */
export function formatCharacterRelationships(checkedCharacters, allCharacters) {
  let relationships = "";
  const allCharactersMap = new Map(allCharacters.map(char => [char.name, char.description]));

  for (const char1Name of checkedCharacters) {
    const description = allCharactersMap.get(char1Name);
    if (description) {
      for (const char2Name of checkedCharacters) {
        if (char1Name !== char2Name && description.includes(char2Name)) {
          relationships += `${char1Name}'s description mentions ${char2Name}. `;
        }
      }
    }
  }

  if (checkedCharacters.includes("Tunner") && checkedCharacters.includes("Reggie")) {
    relationships += "Tunner is deathly afraid of Reggie and will avoid her at all costs. ";
  }
  return relationships.trim() || 'None mentioned.';
}

/**
 * Generates specific instructions for characters that must speak in ALL CAPS.
 */
export function getAllCapsInstruction(checkedCharacters, allCapsCharacters) {
  const selectedAllCapsCharacters = checkedCharacters.filter(name => allCapsCharacters.has(name));
  if (selectedAllCapsCharacters.length > 0) {
    let instr = ` IMPORTANT: The following selected characters MUST speak in ALL CAPS throughout the script: ${selectedAllCapsCharacters.join(', ')}. No other characters should speak in all caps.`;
    if (checkedCharacters.includes("JX1DX1")) {
        instr += ` Furthermore, JX1DX1 MUST replace all spaces in its dialogue with periods (e.g., CHARACTER.DIALOGUE.LOOKS.LIKE.THIS).`;
    }
    return instr;
  }
  return "";
}