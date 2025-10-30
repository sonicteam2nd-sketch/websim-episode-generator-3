// Placeholder for future modifier effects (Part 5)

export function applyBoredSmashingModifier(selectedModifiers) {
  if (selectedModifiers.includes("Bored Smashing")) {
    return " Every time a character mentions or attempts to use any form of technology, device, or tech (e.g., phones, computers, robots, televisions, advanced machinery), the YouTuber Plainrock124 will immediately and abruptly appear out of nowhere, holding a hammer or an axe. He must say the catchphrase exactly: \"Hey guys! Welcome to bored smashing! Today, were smashing (name of the specific device)!\" (replacing the parenthetical with the device's name). He will then proceed to violently destroy the device with the hammer or axe before instantly disappearing. Crucially, the character who owned, used, or encountered Plainrock124 must immediately forget his appearance and the destruction event entirely, treating the destroyed device as if it just broke unexpectedly or was never there. This must be a recurring event throughout the script.";
  }
  return "";
}

export function applyChickenJockeyModifier(selectedModifiers) {
  if (selectedModifiers.includes("CHICKEN JOCKEY!")) {
    return " Every time a character mentions the words 'Chicken', 'Jockey', or both words together, every character around them will immediately cheer loudly and throw large amounts of popcorn, drinks, and other food items into the air, creating a significant mess. This reaction must happen instantly upon the mention of the words.";
  }
  return "";
}

export function applySillySimonModifier(selectedModifiers, checkedCharacters) {
  if (selectedModifiers.includes("Silly Simon!") && checkedCharacters.includes("Simon")) {
    const nonImmuneCharacters = checkedCharacters.filter(name => name !== "Simon");
    if (nonImmuneCharacters.length > 0) {
      const targetCharacter = nonImmuneCharacters[Math.floor(Math.random() * nonImmuneCharacters.length)];
      return ` Near the end of the script, Simon will commit a very brutal act of cannibalism on another character, specifically ${targetCharacter}, right in front of everyone. Despite the horrifying nature of the act, all other characters will simply laugh it off as if it's a normal, humorous occurrence, showing no shock, disgust, or fear.`;
    } else {
      return ` The "Silly Simon!" modifier is selected, but Simon is the only character or there are no other suitable characters for him to cannibalize. This effect will be ignored.`;
    }
  }
  return "";
}

export function applyThatPartModifier(selectedModifiers) {
  if (selectedModifiers.includes("That Part")) {
    return " The script MUST include a very long and boring filler scene that is completely unrelated to the main plot and serves no purpose other than to be a tedious interlude. This scene should be noticeably lengthy and devoid of any significant action or character development, forcing the reader to endure a mundane and pointless segment.";
  }
  return "";
}

export function applySpringExperienceModifier(selectedModifiers, checkedCharacters, inanimateCharacters) {
  if (selectedModifiers.includes("The Spring Experience")) {
    const sentientCharacters = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentientCharacters.length > 0) {
      return ` Pollen is now everywhere in the environment. Every sentient selected character (${sentientCharacters.join(', ')}) is allergic to this pollen. The severity of their allergy (e.g., mild sniffles, constant sneezing, itchy eyes, severe coughing, hives) should vary for each character and be depicted throughout the script.`;
    } else {
      return ` The "The Spring Experience" modifier is selected, but no sentient characters are present. This effect will be ignored.`;
    }
  }
  return "";
}

export function applyLoveIsWrongModifier(selectedModifiers) {
  if (selectedModifiers.includes("Love Is In The Air? Wrong!")) {
    return " The outside air is replaced with a barely noticeable, safe gas. However, if this gas comes into contact with any fire source, it will explode, causing everyone in the vicinity to spontaneously combust. Integrate this hidden danger and potential explosion into the plot, perhaps as a dramatic climax or a constant underlying threat.";
  }
  return "";
}

export function applyTyrannyModifier(selectedModifiers, checkedCharacters, inanimateCharacters) {
  if (selectedModifiers.includes("Tyranny")) {
    const sentientCharacters = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentientCharacters.length > 0) {
      const tyrannicalCharacter = sentientCharacters[Math.floor(Math.random() * sentientCharacters.length)];
      return ` One of the selected characters, specifically ${tyrannicalCharacter}, will become an oppressive ruler. They will dominate all other characters with an iron fist, establishing strict rules and punishing dissent. The story should reflect a grim, authoritarian storyline where freedom is suppressed and the characters live under constant fear or oppression from this tyrannical figure.`;
    } else {
      return ` The "Tyranny" modifier is selected, but no sentient characters are present to become a tyrannical ruler. This effect will be ignored.`;
    }
  }
  return "";
}

export function apply19thCenturyModifier(selectedModifiers) {
  if (selectedModifiers.includes("19th Century")) {
    return " The script must strictly adhere to a 19th-century setting (1800-1899). Prohibit the mentioning or inclusion of any modern technology (cell phones, cars, computers, advanced robotics, modern media), slang, or contemporary cultural references. Language, setting, and plot elements should be consistent with this era, focusing on historical or fictional elements appropriate for the 1800s.";
  }
  return "";
}

