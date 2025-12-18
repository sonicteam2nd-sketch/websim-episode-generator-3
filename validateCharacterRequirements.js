export function validateCharacterRequirements(selectedModifiers, checkedCharacters) {
  // Helper functions to check if characters are selected
  const hasTunnerSelected = checkedCharacters.includes("Tunner");
  const hasWendaSelected = checkedCharacters.includes("Wenda");
  const hasOrenSelected = checkedCharacters.includes("Oren");
  const hasPinkiSelected = checkedCharacters.includes("Pinki");
  const hasBlackSelected = checkedCharacters.includes("Black");
  const hasClukrSelected = checkedCharacters.includes("Clukr");
  const hasGarnoldSelected = checkedCharacters.includes("Garnold");
  const hasSimonSelected = checkedCharacters.includes("Simon");
  const hasBrudSelected = checkedCharacters.includes("Brud");
  const hasFunBotSelected = checkedCharacters.includes("Fun Bot");
  const hasRaddySelected = checkedCharacters.includes("Raddy");
  const hasJevinSelected = checkedCharacters.includes("Jevin");
  const hasOWAKCXSelected = checkedCharacters.includes("OWAKCX");
  const hasMrTreeSelected = checkedCharacters.includes("Mr. Tree");
  const hasGraySelected = checkedCharacters.includes("Gray"); // Check for Gray
  const hasDurpleSelected = checkedCharacters.includes("Durple"); // Check for Durple

  // Character requirement checks
  if (selectedModifiers.includes("Crazed Gunman") && !hasTunnerSelected) {
    return 'The "Crazed Gunman" modifier requires "Tunner" to be selected. Please select Tunner or uncheck the modifier.';
  }
  if (selectedModifiers.includes("Soft Wenda") && !hasWendaSelected) {
    return 'The "Soft Wenda" modifier requires "Wenda" to be selected. Please select Wenda or uncheck the modifier.';
  }
  if (selectedModifiers.includes("Lazy Tunner") && !hasTunnerSelected) {
    return 'The "Lazy Tunner" modifier requires "Tunner" to be selected. Please select Tunner or uncheck the modifier.';
  }
  if (selectedModifiers.includes("Mortuus Vivus") && !hasJevinSelected) {
    return 'The "Mortuus Vivus" modifier requires "Jevin" to be selected. Please select Jevin or uncheck the modifier.';
  }
  if (selectedModifiers.includes("De-Slangified") && !hasOrenSelected) {
    return 'The "De-Slangified" modifier requires "Oren" to be selected. Please select Oren or uncheck the modifier.';
  }
  if (selectedModifiers.includes("Oops") && !hasBrudSelected) {
    return 'The "Oops" modifier requires "Brud" to be selected. Please select Brud or uncheck the modifier.';
  }
  if (selectedModifiers.includes("Rust Away") && !hasFunBotSelected) {
    return 'The "Rust Away" modifier requires "Fun Bot" to be selected. Please select Fun Bot or uncheck the modifier.';
  }
  if (selectedModifiers.includes("Radder") && !hasRaddySelected) {
    return 'The "Radder" modifier requires "Raddy" to be selected. Please select Raddy or uncheck the modifier.';
  }
  if (selectedModifiers.includes("Pinkiwave") && !hasPinkiSelected) {
    return 'The "Pinkiwave" modifier requires "Pinki" to be selected. Please select Pinki or uncheck the modifier.';
  }
  if (selectedModifiers.includes("One by one") && !hasWendaSelected) {
    return 'The "One by one" modifier requires "Wenda" to be selected. Please select Wenda or uncheck the modifier.';
  }
  if (selectedModifiers.includes("FURWAKCX") && !hasOWAKCXSelected) {
    return 'The "FURWAKCX" modifier requires "OWAKCX" to be selected. Please select OWAKCX or uncheck the modifier.';
  }
  if (selectedModifiers.includes("Silly Simon!") && !hasSimonSelected) {
    return 'The "Silly Simon!" modifier requires "Simon" to be selected. Please select Simon or uncheck the modifier.';
  }
  if (selectedModifiers.includes("Bygone Golden Boy") && !hasGarnoldSelected) {
    return 'The "Bygone Golden Boy" modifier requires "Garnold" to be selected. Please select Garnold or uncheck the modifier.';
  }
  if (selectedModifiers.includes("Oren Voorhees") && !hasOrenSelected) {
    return 'The "Oren Voorhees" modifier requires "Oren" to be selected. Please select Oren or uncheck the modifier.';
  }
  if (selectedModifiers.includes("Broken Up") && (!hasOrenSelected || !hasPinkiSelected)) {
    return 'The "Broken Up" modifier requires both "Oren" AND "Pinki" to be selected. Please select both characters or uncheck the modifier.';
  }
  if (selectedModifiers.includes("DustTunner") && (!hasTunnerSelected || !hasWendaSelected)) {
    return 'The "DustTunner" modifier requires both "Tunner" AND "Wenda" to be selected. Please select both characters or uncheck the modifier.';
  }
  if (selectedModifiers.includes("Episode Brud") && !hasBrudSelected) {
    return 'The "Episode Brud" modifier requires "Brud" to be selected. Please select Brud or uncheck the modifier.';
  }
  if (selectedModifiers.includes("Haunted") && !hasBlackSelected) {
    return 'The "Haunted" modifier requires "Black" to be selected. Please select Black or uncheck the modifier.';
  }
  if (selectedModifiers.includes("Bad Failsons") && (!hasClukrSelected || !hasGarnoldSelected)) {
    return 'The "Bad Failsons" modifier requires both "Clukr" AND "Garnold" to be selected. Please select both characters or uncheck the modifier.';
  }
  if (selectedModifiers.includes("NOOOOOOOO") && !hasMrTreeSelected) {
    return 'The "NOOOOOOOO" modifier requires "Mr. Tree" to be selected. Please select Mr. Tree or uncheck the modifier.';
  }
  if (selectedModifiers.includes("What You Deserve") && (!hasGraySelected || !hasWendaSelected)) {
    return 'The "What You Deserve" modifier requires both "Gray" AND "Wenda" to be selected. Please select both characters or uncheck the modifier.';
  }
  if (selectedModifiers.includes("Deserved Justice") && (!hasGraySelected || !hasWendaSelected || !hasTunnerSelected || !selectedModifiers.includes("What You Deserve"))) {
    let errorMsg = 'The "Deserved Justice" modifier requires "Gray", "Wenda", and "Tunner" to be selected, AND the "What You Deserve" modifier must be active.';
    if (!selectedModifiers.includes("What You Deserve")) {
        errorMsg = 'The "Deserved Justice" modifier requires the "What You Deserve" modifier to be active.';
    } else if (!hasGraySelected || !hasWendaSelected || !hasTunnerSelected) {
         errorMsg = 'The "Deserved Justice" modifier requires "Gray", "Wenda", and "Tunner" to be selected.';
    }
    return errorMsg;
  }
  
  // New Character Requirement Checks
  if (selectedModifiers.includes("Keep A Straight Face") && !hasGraySelected) {
    return 'The "Keep A Straight Face" modifier requires "Gray" to be selected. Please select Gray or uncheck the modifier.';
  }
  if (selectedModifiers.includes("Violet Justice") && !hasDurpleSelected) {
    return 'The "Violet Justice" modifier requires "Durple" to be selected. Please select Durple or uncheck the modifier.';
  }

  // General requirement checks (like counts or combinations)
  if (selectedModifiers.includes("What We Behold") && !selectedModifiers.includes("Gorefest")) {
    return 'The "What We Behold" modifier requires "Gorefest" to be enabled. Please enable Gorefest or uncheck "What We Behold".';
  }
  if (selectedModifiers.includes("Hitlist") && checkedCharacters.length < 2) {
    return 'The "Hitlist" modifier requires at least two characters to be selected to have a survivor and at least one victim. Please select more characters or uncheck the modifier.';
  }

  return null;
}