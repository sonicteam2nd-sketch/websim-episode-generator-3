/**
 * Validates selected modifiers and returns an error message if any conflicts or requirements are not met.
 * @param {string[]} selectedModifiers - Names of selected modifiers.
 * @param {string[]} checkedCharacters - Names of selected characters.
 * @returns {string|null} An error message if validation fails, otherwise null.
 */
export function validateModifiers(selectedModifiers, checkedCharacters) {
  const hasHelluva = selectedModifiers.includes("Helluva");
  const hasSchoolPlay = selectedModifiers.includes("School Play");
  const hasGoopy = selectedModifiers.includes("Goopy");
  const hasMutation = selectedModifiers.includes("Mutation");
  const hasCrazedGunman = selectedModifiers.includes("Crazed Gunman");
  const hasTunnerSelected = checkedCharacters.includes("Tunner");
  const hasSoftWenda = selectedModifiers.includes("Soft Wenda");
  const hasLazyTunner = selectedModifiers.includes("Lazy Tunner");
  const hasMortuusVivus = selectedModifiers.includes("Mortuus Vivus");
  const hasDeSlangified = selectedModifiers.includes("De-Slangified");
  const hasOops = selectedModifiers.includes("Oops");
  const hasWhatWeBehold = selectedModifiers.includes("What We Behold");
  const hasX2 = selectedModifiers.includes("x2");
  const hasRustAway = selectedModifiers.includes("Rust Away"); // New modifier check
  const hasRadder = selectedModifiers.includes("Radder"); // New modifier check
  const hasImmortalsCurse = selectedModifiers.includes("Immortals Curse"); // New modifier check
  const hasRumble = selectedModifiers.includes("Rumble"); // New modifier check
  const hasGlassPanel = selectedModifiers.includes("Glass Panel"); // New modifier check
  const hasPinkiwave = selectedModifiers.includes("Pinkiwave"); // New modifier check
  const hasBehindTheScenes = selectedModifiers.includes("Behind The Scenes"); // New modifier check
  const hasGrossout = selectedModifiers.includes("Grossout");
  const hasKingsChariot = selectedModifiers.includes("Kings Chariot"); // New modifier check
  const hasOneByOne = selectedModifiers.includes("One by one"); // New modifier check
  const hasDeathsGreeting = selectedModifiers.includes("Deaths Greeting"); // New modifier check
  const hasBrutalAI = selectedModifiers.includes("Brutal AI"); // New modifier check

  if (hasHelluva && hasSchoolPlay) {
    return 'The "Helluva" and "School Play" modifiers cannot be used together. Please deselect one of them.';
  }

  if (hasGoopy && hasMutation) {
    return 'The "Goopy" and "Mutation" modifiers cannot be used together. Please deselect one of them.';
  }

  if (hasCrazedGunman && !hasTunnerSelected) {
    return 'The "Crazed Gunman" modifier requires "Tunner" to be selected. Please select Tunner or uncheck the modifier.';
  }

  if (hasSoftWenda && !checkedCharacters.includes("Wenda")) {
    return 'The "Soft Wenda" modifier requires "Wenda" to be selected. Please select Wenda or uncheck the modifier.';
  }

  if (hasLazyTunner && !hasTunnerSelected) {
    return 'The "Lazy Tunner" modifier requires "Tunner" to be selected. Please select Tunner or uncheck the modifier.';
  }

  if (hasMortuusVivus && !checkedCharacters.includes("Jevin")) {
    return 'The "Mortuus Vivus" modifier requires "Jevin" to be selected. Please select Jevin or uncheck the modifier.';
  }

  if (hasDeSlangified && !checkedCharacters.includes("Oren")) {
    return 'The "De-Slangified" modifier requires "Oren" to be selected. Please select Oren or uncheck the modifier.';
  }

  if (hasOops && !checkedCharacters.includes("Brud")) {
    return 'The "Oops" modifier requires "Brud" to be selected. Please select Brud or uncheck the modifier.';
  }
    
  if (hasWhatWeBehold && !selectedModifiers.includes("Gorefest")) {
    return 'The "What We Behold" modifier requires "Gorefest" to be enabled. Please enable Gorefest or uncheck "What We Behold".';
  }

  // New modifier validation: Rust Away
  if (hasRustAway && !checkedCharacters.includes("Fun Bot")) {
    return 'The "Rust Away" modifier requires "Fun Bot" to be selected. Please select Fun Bot or uncheck the modifier.';
  }

  // New modifier validation: Radder
  if (hasRadder && !checkedCharacters.includes("Raddy")) {
    return 'The "Radder" modifier requires "Raddy" to be selected. Please select Raddy or uncheck the modifier.';
  }

  // New modifier validation: Immortals Curse conflict
  if (hasImmortalsCurse && hasMortuusVivus) {
    return 'The "Immortals Curse" and "Mortuus Vivus" modifiers cannot be used together. Please deselect one of them.';
  }

  // New modifier validation: Pinkiwave
  if (hasPinkiwave && !checkedCharacters.includes("Pinki")) {
    return 'The "Pinkiwave" modifier requires "Pinki" to be selected. Please select Pinki or uncheck the modifier.';
  }

  // New modifier validation: One by one
  if (hasOneByOne && !checkedCharacters.includes("Wenda")) {
    return 'The "One by one" modifier requires "Wenda" to be selected. Please select Wenda or uncheck the modifier.';
  }
  if (hasOneByOne && hasSoftWenda) {
    return 'The "One by one" and "Soft Wenda" modifiers cannot be used together. Please deselect one of them.';
  }

  // x2 modifier check: requires at least one *general* modifier to be enabled.
  if (hasX2) {
    const generalModifiers = [
      "Gorefest", "Twist Ending", "Mutation", "Swearing", "Bizarre", "Musical",
      "Ruthless AI", "Opposite", "School Play", "Helluva", "Goopy", "Genderbender",
      "Adam Sandler Movie", "Bad AI", "Gray World", "Intestine Bombs", "Fresh Cut",
      "What We Behold", "Straight to the point", "Old Times", "Heartbreak (literally)", "Average Fanstory", "Radder", "Immortals Curse", "You Just Got Coconut Mall'd!", "Glass Panel", "Rumble", "Pinkiwave", "Behind The Scenes", "Grossout", "Kings Chariot", "Deaths Greeting", "Brutal AI" // Added new general modifiers
    ]; 
    
    const hasAnyGeneralModifier = selectedModifiers.some(mod => generalModifiers.includes(mod) && mod !== "x2");

    if (!hasAnyGeneralModifier) {
      return 'The "x2" modifier requires at least one other non-character-specific modifier to be enabled. Please select another general modifier or uncheck "x2".';
    }
  }

  return null; // No validation errors
}