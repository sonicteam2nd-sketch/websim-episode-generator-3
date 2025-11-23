/**
 * Validates selected modifiers and returns an error message if any conflicts or requirements are met.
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
  const hasHitlist = selectedModifiers.includes("Hitlist");
  const hasOrenVoorhees = selectedModifiers.includes("Oren Voorhees");
  const hasHijacked = selectedModifiers.includes("Hijacked"); 
  const hasFlesheater = selectedModifiers.includes("Flesheater");
  const hasDustTunner = selectedModifiers.includes("DustTunner");
  const hasWendaSelected = checkedCharacters.includes("Wenda");
  const hasFamilyGuyCutaway = selectedModifiers.includes("Remember The Time That...");
  const hasHiddenHope = selectedModifiers.includes("▇▇▇▇▇▇▇▇");
  const hasBrokenUp = selectedModifiers.includes("Broken Up"); // NEW
  const hasEpisodeBrud = selectedModifiers.includes("Episode Brud"); // NEW
  const hasBloodshed = selectedModifiers.includes("BLOODSHED"); // NEW
  const hasGraveMistake = selectedModifiers.includes("Grave Mistake"); // NEW
  const hasJovial = selectedModifiers.includes("Jovial"); // NEW
  const hasWhiteCoat = selectedModifiers.includes("White Coat"); // NEW
  const hasNeckIsRed = selectedModifiers.includes("Neck is Red"); // NEW
  const hasHaunted = selectedModifiers.includes("Haunted"); // NEW
  const hasAwHuh = selectedModifiers.includes("Aw- HUH?!?"); // NEW
  const hasBadFailsons = selectedModifiers.includes("Bad Failsons"); // NEW
  const hasForHeHadSeenEverything = selectedModifiers.includes("For He Had Seen Everything"); // NEW
  const hasTheFloorIsLava = selectedModifiers.includes("The Floor is Lava");
  const hasInception = selectedModifiers.includes("Inception");
  const hasOurStory = selectedModifiers.includes("Our Story");
  const hasWeGotGhostsInThisHouse = selectedModifiers.includes("WE GOT GHOSTS IN THIS HOUSE"); // NEW

  // Helper character checks
  const hasOrenSelected = checkedCharacters.includes("Oren");
  const hasPinkiSelected = checkedCharacters.includes("Pinki");
  const hasBlackSelected = checkedCharacters.includes("Black"); // Check for Black
  const hasClukrSelected = checkedCharacters.includes("Clukr"); // Check for Clukr
  const hasGarnoldSelected = checkedCharacters.includes("Garnold"); // Check for Garnold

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

  if (hasDeSlangified && !hasOrenSelected) {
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

  // New modifier validation: Oren Voorhees
  if (hasOrenVoorhees && !hasOrenSelected) {
    return 'The "Oren Voorhees" modifier requires "Oren" to be selected. Please select Oren or uncheck the modifier.';
  }

  // New modifier validation: Broken Up
  if (hasBrokenUp && (!hasOrenSelected || !hasPinkiSelected)) {
    return 'The "Broken Up" modifier requires both "Oren" AND "Pinki" to be selected. Please select both characters or uncheck the modifier.';
  }

  // New modifier validation: DustTunner
  if (hasDustTunner && (!hasTunnerSelected || !hasWendaSelected)) {
    return 'The "DustTunner" modifier requires both "Tunner" AND "Wenda" to be selected. Please select both characters or uncheck the modifier.';
  }
  if (hasDustTunner && hasOneByOne) {
    return 'The "DustTunner" and "One by one" modifiers cannot be used together. Please deselect one of them.';
  }

  // New modifier validation: Episode Brud
  if (hasEpisodeBrud && !checkedCharacters.includes("Brud")) {
    return 'The "Episode Brud" modifier requires "Brud" to be selected. Please select Brud or uncheck the modifier.';
  }

  // New modifier validation: Haunted
  if (hasHaunted && !hasBlackSelected) {
    return 'The "Haunted" modifier requires "Black" to be selected. Please select Black or uncheck the modifier.';
  }

  // New modifier validation: Bad Failsons
  if (hasBadFailsons && (!hasClukrSelected || !hasGarnoldSelected)) {
    return 'The "Bad Failsons" modifier requires both "Clukr" AND "Garnold" to be selected. Please select both characters or uncheck the modifier.';
  }
  
  // New modifier validation: Aw- HUH?!? conflicts
  if (hasAwHuh && hasOneByOne) {
    return 'The "Aw- HUH?!?" and "One by one" modifiers cannot be used together, as the former breaks the premise of the latter. Please deselect one of them.';
  }
  if (hasAwHuh && hasDustTunner) {
    return 'The "Aw- HUH?!?" and "DustTunner" modifiers cannot be used together, as the former breaks the premise of the latter. Please deselect one of them.';
  }
  if (hasAwHuh && hasHiddenHope) {
    return 'cannot.change.fate.remove.modifier("Aw- HUH?!?")';
  }

  // New modifier validation: For He Had Seen Everything conflicts
  if (hasForHeHadSeenEverything && hasDramaticReading) {
      return 'The "For He Had Seen Everything" and "Dramatic Reading" modifiers cannot be used together as they conflict in narrative style. Please deselect one of them.';
  }
  if (hasForHeHadSeenEverything && hasSchoolPlay) {
      return 'The "For He Had Seen Everything" and "School Play" modifiers cannot be used together as they conflict in narrative style. Please deselect one of them.';
  }
  if (hasForHeHadSeenEverything && hasOurStory) {
      return 'The "For He Had Seen Everything" and "Our Story" modifiers cannot be used together as they conflict in narrative structure. Please deselect one of them.';
  }
  if (hasForHeHadSeenEverything && hasHomeStuck) {
      return 'The "For He Had Seen Everything" and "Me When The Home Is Infact Stuck" modifiers cannot be used together as they conflict in narrative structure. Please deselect one of them.';
  }
  if (hasForHeHadSeenEverything && hasTheFloorIsLava) {
      return 'The "For He Had Seen Everything" and "The Floor is Lava" modifiers cannot be used together as they conflict in core structure. Please deselect one of them.';
  }
  if (hasForHeHadSeenEverything && hasInception) {
      return 'The "For He Had Seen Everything" and "Inception" modifiers cannot be used together as they conflict in core structure. Please deselect one of them.';
  }
  if (hasForHeHadSeenEverything && hasWeGotGhostsInThisHouse) {
      return 'The "For He Had Seen Everything" and "WE GOT GHOSTS IN THIS HOUSE" modifiers conflict in narrative structure. Please deselect one of them.';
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

  // New modifier validation: WE GOT GHOSTS IN THIS HOUSE conflicts
  if (hasWeGotGhostsInThisHouse && hasGoopy) {
    return 'The "WE GOT GHOSTS IN THIS HOUSE" and "Goopy" modifiers conflict in setting. Please deselect one of them.';
  }
  if (hasWeGotGhostsInThisHouse && hasDeadSilence) {
    return 'The "WE GOT GHOSTS IN THIS HOUSE" and "Dead Silence" modifiers conflict in setting approach. Please deselect one of them.';
  }
  if (hasWeGotGhostsInThisHouse && hasPandemic) {
    return 'The "WE GOT GHOSTS IN THIS HOUSE" and "Pandemic" modifiers conflict in setting approach. Please deselect one of them.';
  }
  if (hasWeGotGhostsInThisHouse && hasHomeStuck) {
    return 'The "WE GOT GHOSTS IN THIS HOUSE" and "Me When The Home Is Infact Stuck" modifiers conflict in narrative structure. Please deselect one of them.';
  }
  if (hasWeGotGhostsInThisHouse && hasOldTimes) {
    return 'The "WE GOT GHOSTS IN THIS HOUSE" and "Old Times" modifiers conflict in setting. Please deselect one of them.';
  }
  if (hasWeGotGhostsInThisHouse && hasSchoolPlay) {
    return 'The "WE GOT GHOSTS IN THIS HOUSE" and "School Play" modifiers conflict in narrative structure. Please deselect one of them.';
  }
  if (hasWeGotGhostsInThisHouse && hasHelluva) {
    return 'The "WE GOT GHOSTS IN THIS HOUSE" and "Helluva" modifiers conflict in tone/setting. Please deselect one of them.';
  }
  if (hasWeGotGhostsInThisHouse && selectedModifiers.includes("You Just Got Coconut Mall'd!")) {
    return 'The "WE GOT GHOSTS IN THIS HOUSE" and "You Just Got Coconut Mall\'d!" modifiers conflict in setting. Please deselect one of them.';
  }
  if (hasWeGotGhostsInThisHouse && selectedModifiers.includes("19th Century")) {
    return 'The "WE GOT GHOSTS IN THIS HOUSE" and "19th Century" modifiers conflict in setting. Please deselect one of them.';
  }
  if (hasWeGotGhostsInThisHouse && hasTheFloorIsLava) {
    return 'The "WE GOT GHOSTS IN THIS HOUSE" and "The Floor is Lava" modifiers conflict in primary environmental hazard. Please deselect one of them.';
  }
  if (hasWeGotGhostsInThisHouse && hasInception) {
    return 'The "WE GOT GHOSTS IN THIS HOUSE" and "Inception" modifiers conflict in core reality premise. Please deselect one of them.';
  }
  if (hasWeGotGhostsInThisHouse && hasOurStory) {
    return 'The "WE GOT GHOSTS IN THIS HOUSE" and "Our Story" modifiers conflict in narrative structure. Please deselect one of them.';
  }

  if (hasHitlist && checkedCharacters.length < 2) {
    return 'The "Hitlist" modifier requires at least two characters to be selected to have a survivor and at least one victim. Please select more characters or uncheck the modifier.';
  }

  // x2 modifier check: requires at least one *general* modifier to be enabled.
  if (hasX2) {
    const generalModifiers = [
      "Gorefest", "Twist Ending", "Mutation", "Swearing", "Bizarre", "Musical",
      "Ruthless AI", "Opposite", "School Play", "Helluva", "Goopy", "Genderbender",
      "Adam Sandler Movie", "Bad AI", "Gray World", "Intestine Bombs", "Fresh Cut",
      "What We Behold", "Straight to the point", "Old Times", "Heartbreak (literally)", "Average Fanstory", "Immortals Curse", "You Just Got Coconut Mall'd!", "Glass Panel", "Rumble", "Behind The Scenes", "Grossout", "Kings Chariot", "Deaths Greeting", "Brutal AI", "Bloodmoon", "Dead Silence", "That Part", "The Spring Experience", "Love Is In The Air? Wrong!", "Tyranny", "No Magic", "Pandemic", "Me When The Home Is Infact Stuck", "Hitlist", "Hijacked", "Flesheater", "Nausea", "Remember The Time That...", "How2Basic Treatment", "▇▇▇▇▇▇▇▇", "Weather Conduct", "Bored Smashing", "CHICKEN JOCKEY!", "19th Century", "WRONG!", "BLOODSHED", "Unescapable Consequences", "Pyromania", "Our Story", "Mysterious pit in the middle of town", "Market Crash", "How Unfortunate", "Fresh servings of SLOP",
      "Grave Mistake", "Jovial", "White Coat", "Neck is Red", "IM OUT OF EGGS", "Good Morning", "Good Night", "Aw- HUH?!?", "The Floor is Lava", "Dramatic Reading", "Pixelated", "Sudden Anime Transformation", "Mumblecore", "Reality Check", "Bad Failsons", "The Uncanny Valley", "Fuzzy Logic", "Inception", "For He Had Seen Everything"
    ]; 
    
    const hasAnyGeneralModifier = selectedModifiers.some(mod => generalModifiers.includes(mod) && mod !== "x2");

    if (!hasAnyGeneralModifier) {
      return 'The "x2" modifier requires at least one other non-character-specific modifier to be enabled. Please select another general modifier or uncheck "x2".';
    }
  }

  return null; // No validation errors
}