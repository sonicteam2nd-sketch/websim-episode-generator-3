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
  const hasRustAway = selectedModifiers.includes("Rust Away");
  const hasRadder = selectedModifiers.includes("Radder");
  const hasImmortalsCurse = selectedModifiers.includes("Immortals Curse");
  const hasRumble = selectedModifiers.includes("Rumble");
  const hasGlassPanel = selectedModifiers.includes("Glass Panel");
  const hasPinkiwave = selectedModifiers.includes("Pinkiwave");
  const hasBehindTheScenes = selectedModifiers.includes("Behind The Scenes");
  const hasGrossout = selectedModifiers.includes("Grossout");
  const hasKingsChariot = selectedModifiers.includes("Kings Chariot");
  const hasOneByOne = selectedModifiers.includes("One by one");
  const hasDeathsGreeting = selectedModifiers.includes("Deaths Greeting");
  const hasBrutalAI = selectedModifiers.includes("Brutal AI");
  const hasBloodmoon = selectedModifiers.includes("Bloodmoon");
  const hasFURWAKCX = selectedModifiers.includes("FURWAKCX");
  const hasSillySimon = selectedModifiers.includes("Silly Simon!");
  const hasSpringExperience = selectedModifiers.includes("The Spring Experience");
  const hasLoveIsWrong = selectedModifiers.includes("Love Is In The Air? Wrong!");
  const hasPandemic = selectedModifiers.includes("Pandemic");
  const hasHomeStuck = selectedModifiers.includes("Me When The Home Is Infact Stuck");
  const hasOldTimes = selectedModifiers.includes("Old Times");
  const hasBadAI = selectedModifiers.includes("Bad AI");
  const hasAverageFanstory = selectedModifiers.includes("Average Fanstory");
  const hasDeadSilence = selectedModifiers.includes("Dead Silence");
  const hasRuthlessAI = selectedModifiers.includes("Ruthless AI");
  const hasBygoneGoldenBoy = selectedModifiers.includes("Bygone Golden Boy");
  const hasHitlist = selectedModifiers.includes("Hitlist"); // New modifier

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

  // New modifier validation: FURWAKCX
  if (hasFURWAKCX && !checkedCharacters.includes("OWAKCX")) {
    return 'The "FURWAKCX" modifier requires "OWAKCX" to be selected. Please select OWAKCX or uncheck the modifier.';
  }

  // New modifier validation: Silly Simon!
  if (hasSillySimon && !checkedCharacters.includes("Simon")) {
    return 'The "Silly Simon!" modifier requires "Simon" to be selected. Please select Simon or uncheck the modifier.';
  }

  // New modifier validation: Bygone Golden Boy
  if (hasBygoneGoldenBoy && !checkedCharacters.includes("Garnold")) {
    return 'The "Bygone Golden Boy" modifier requires "Garnold" to be selected. Please select Garnold or uncheck the modifier.';
  }

  // Homestuck modifier conflict checks
  if (hasHomeStuck && hasSchoolPlay) {
    return 'The "Me When The Home Is Infact Stuck" and "School Play" modifiers cannot be used together. Please deselect one of them.';
  }
  if (hasHomeStuck && hasHelluva) {
    return 'The "Me When The Home Is Infact Stuck" and "Helluva" modifiers cannot be used together. Please deselect one of them.';
  }
  if (hasHomeStuck && hasOldTimes) {
    return 'The "Me When The Home Is Infact Stuck" and "Old Times" modifiers cannot be used together. Please deselect one of them.';
  }
  if (hasHomeStuck && hasBehindTheScenes) {
    return 'The "Me When The Home Is Infact Stuck" and "Behind The Scenes" modifiers cannot be used together. Please deselect one of them.';
  }
  if (hasHomeStuck && hasBadAI) {
    return 'The "Me When The Home Is Infact Stuck" and "Bad AI" modifiers cannot be used together. Please deselect one of them.';
  }
  if (hasHomeStuck && hasAverageFanstory) {
    return 'The "Me When The Home Is Infact Stuck" and "Average Fanstory" modifiers cannot be used together. Please deselect one of them.';
  }
  if (hasHomeStuck && hasPandemic) {
    return 'The "Me When The Home Is Infact Stuck" and "Pandemic" modifiers cannot be used together. Please deselect one of them.';
  }
  if (hasHomeStuck && hasDeadSilence) {
    return 'The "Me When The Home Is Infact Stuck" and "Dead Silence" modifiers cannot be used together. Please deselect one of them.';
  }
  if (hasHomeStuck && hasBrutalAI) {
    return 'The "Me When The Home Is Infact Stuck" and "Brutal AI" modifiers cannot be used together. Please deselect one of them.';
  }
  if (hasHomeStuck && hasRuthlessAI) {
    return 'The "Me When The Home Is Infact Stuck" and "Ruthless AI" modifiers cannot be used together. Please deselect one of them.';
  }

  // Hitlist modifier validation
  if (hasHitlist && checkedCharacters.length < 2) {
    return 'The "Hitlist" modifier requires at least two characters to be selected to have a target and a survivor.';
  }
  if (hasHitlist && hasImmortalsCurse) {
    return 'The "Hitlist" and "Immortals Curse" modifiers cannot be used together as they conflict on character death mechanics. Please deselect one of them.';
  }
  if (hasHitlist && hasMortuusVivus) {
    return 'The "Hitlist" and "Mortuus Vivus" modifiers cannot be used together as they conflict on character death mechanics. Please deselect one of them.';
  }
  if (hasHitlist && hasOneByOne) {
    return 'The "Hitlist" and "One by one" modifiers cannot be used together as they both dictate character deaths. Please deselect one of them.';
  }
  if (hasHitlist && hasDeathsGreeting) {
    return 'The "Hitlist" and "Deaths Greeting" modifiers cannot be used together as they both dictate character deaths. Please deselect one of them.';
  }
  if (hasHitlist && hasOops) {
    return 'The "Hitlist" and "Oops" modifiers cannot be used together as they both dictate character deaths. Please deselect one of them.';
  }
  if (hasHitlist && hasBygoneGoldenBoy) {
    return 'The "Hitlist" and "Bygone Golden Boy" modifiers cannot be used together as they both dictate character deaths. Please deselect one of them.';
  }
  if (hasHitlist && hasWhatWeBehold) {
    return 'The "Hitlist" and "What We Behold" modifiers cannot be used together as they conflict on character death mechanics. Please deselect one of them.';
  }
  if (hasHitlist && hasRustAway) {
    return 'The "Hitlist" and "Rust Away" modifiers cannot be used together as they conflict on character death mechanics. Please deselect one of them.';
  }
  if (hasHitlist && hasHeartbreak) {
    return 'The "Hitlist" and "Heartbreak (literally)" modifiers cannot be used together as they conflict on character death mechanics. Please deselect one of them.';
  }

  // x2 modifier check: requires at least one *general* modifier to be enabled.
  if (hasX2) {
    const generalModifiers = [
      "Gorefest", "Twist Ending", "Mutation", "Swearing", "Bizarre", "Musical",
      "Ruthless AI", "Opposite", "School Play", "Helluva", "Goopy", "Genderbender",
      "Adam Sandler Movie", "Bad AI", "Gray World", "Intestine Bombs", "Fresh Cut",
      "What We Behold", "Straight to the point", "Old Times", "Heartbreak (literally)", "Average Fanstory", "Radder", "Immortals Curse", "You Just Got Coconut Mall'd!", "Glass Panel", "Rumble", "Pinkiwave", "Behind The Scenes", "Grossout", "Kings Chariot", "Deaths Greeting", "Brutal AI", "Bloodmoon", "Dead Silence", "FURWAKCX", "Silly Simon!", "The Spring Experience", "Love Is In The Air? Wrong!", "Pandemic", "Me When The Home Is Infact Stuck", "Bygone Golden Boy", "Hitlist"
    ]; 
    
    const hasAnyGeneralModifier = selectedModifiers.some(mod => generalModifiers.includes(mod) && mod !== "x2");

    if (!hasAnyGeneralModifier) {
      return 'The "x2" modifier requires at least one other non-character-specific modifier to be enabled. Please select another general modifier or uncheck "x2".';
    }
  }

  return null; // No validation errors
}