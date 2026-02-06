/**
 * Validates Environmental, Timeline, and Tone/Behavior conflicts.
 */
export function validateConflictsPart2(selectedModifiers) {
  const hasRadioactiveShrimp = selectedModifiers.includes("Radioactive Shrimp From Walmart");
  const hasSurvivalMode = selectedModifiers.includes("Survival Mode");
  const hasGoopy = selectedModifiers.includes("Goopy");
  const hasCoconutMall = selectedModifiers.includes("You Just Got Coconut Mall'd!");
  const has19thCentury = selectedModifiers.includes("19th Century");
  const hasWeGotGhostsInThisHouse = selectedModifiers.includes("WE GOT GHOSTS IN THIS HOUSE");
  const hasOldTimes = selectedModifiers.includes("Old Times");
  const hasPandemic = selectedModifiers.includes("Pandemic");
  const hasHomeStuck = selectedModifiers.includes("Me When The Home Is Infact Stuck");
  const hasTheFloorIsLava = selectedModifiers.includes("The Floor Is Lava");
  const hasWetConcreteRain = selectedModifiers.includes("Wet Concrete Rain");
  const has8CrazyNights = selectedModifiers.includes("8 Crazy Nights");
  const hasWeekInSprunkville = selectedModifiers.includes("A Week In Sprunkville");
  const hasTwoWeeksInSprunkville = selectedModifiers.includes("Two Weeks In Sprunkville");
  const hasSpread = selectedModifiers.includes("SPREAD");
  const hasYeahThatsMe = selectedModifiers.includes("Yeah, thats me.");
  const hasJovial = selectedModifiers.includes("Jovial");
  const hasAwShucks = selectedModifiers.includes("Aw Shucks");
  const hasLastManStanding = selectedModifiers.includes("Last Man Standing");
  const hasWastedYears = selectedModifiers.includes("After All Of The Wasted Years");
  const hasLovesick = selectedModifiers.includes("Lovesick");
  const hasWorldwideIrritation = selectedModifiers.includes("Worldwide Irritation");
  const hasSilentSprunks = selectedModifiers.includes("Silent Sprunks");
  const hasThatOneScene = selectedModifiers.includes("That One Scene From That One Movie");

  // Environmental Conflicts
  if (hasRadioactiveShrimp && (hasGoopy || hasCoconutMall || has19thCentury || hasWeGotGhostsInThisHouse || hasSurvivalMode || hasSilentSprunks)) {
      return 'The "Radioactive Shrimp From Walmart" modifier conflicts with other major setting/environmental modifiers ("Goopy", "You Just Got Coconut Mall\'d!", "19th Century", "WE GOT GHOSTS IN THIS HOUSE", "Survival Mode", "Silent Sprunks"). Please deselect one of them.';
  }

  if (hasSurvivalMode && (hasGoopy || hasCoconutMall || has19thCentury || hasWeGotGhostsInThisHouse || hasOldTimes || hasPandemic || hasHomeStuck || hasTheFloorIsLava || hasWetConcreteRain || hasSilentSprunks)) {
      return 'The "Survival Mode" modifier conflicts with other major setting/environmental modifiers ("Goopy", "You Just Got Coconut Mall\'d!", "19th Century", "WE GOT GHOSTS IN THIS HOUSE", "Old Times", "Pandemic", "Me When The Home Is Infact Stuck", "The Floor is Lava", "Wet Concrete Rain", "Silent Sprunks"). Please deselect one of them.';
  }

  if (hasSilentSprunks && (hasGoopy || hasCoconutMall || has19thCentury || hasWeGotGhostsInThisHouse || hasOldTimes || hasPandemic || hasHomeStuck || hasTheFloorIsLava || hasWetConcreteRain)) {
    return 'The "Silent Sprunks" modifier conflicts with other environment-locking modifiers. Please choose only one setting overhaul.';
  }

  if (hasWetConcreteRain && (selectedModifiers.includes("White Coat") || selectedModifiers.includes("Weather Conduct"))) {
    return 'The "Wet Concrete Rain" modifier conflicts with other weather modifiers ("White Coat", "Weather Conduct"). Please deselect one of them.';
  }

  // Timeline/Chronological Conflicts
  if (has8CrazyNights && (hasOldTimes || has19thCentury || hasPandemic || hasHomeStuck || hasWeGotGhostsInThisHouse || hasSurvivalMode)) {
      return 'The "8 Crazy Nights" modifier conflicts with time/setting modifiers ("Old Times", "19th Century", "Pandemic", "Me When The Home Is Infact Stuck", "WE GOT GHOSTS IN THIS HOUSE", "Survival Mode"). Please deselect one of them.';
  }

  if (hasWeekInSprunkville && hasTwoWeeksInSprunkville) {
    return 'You cannot select both "A Week In Sprunkville" and "Two Weeks In Sprunkville". Please choose only one timeline.';
  }
  if ((hasWeekInSprunkville || hasTwoWeeksInSprunkville) && (has8CrazyNights || selectedModifiers.includes("It Sure Is High Up Here"))) {
    return 'The week-based timeline modifiers conflict with other fixed-structure modifiers like "8 Crazy Nights" or "It Sure Is High Up Here". Please choose one.';
  }

  if (hasSpread && (hasGoopy || hasCoconutMall || hasWeGotGhostsInThisHouse)) {
    return 'The "SPREAD" modifier involves leaving the town, which conflicts with modifiers that lock the setting to a laboratory, a mall, or a haunted house. Please deselect one.';
  }

  if (hasYeahThatsMe && (selectedModifiers.includes("Good Morning") || hasWeekInSprunkville || hasTwoWeeksInSprunkville || has8CrazyNights || selectedModifiers.includes("Hidden Hope"))) {
      return 'The "Yeah, thats me." modifier conflicts with other modifiers that strictly control the script\'s opening or chronological structure (e.g., "Good Morning", week-based timelines). Please deselect one.';
  }

  if (hasThatOneScene && (hasSilentSprunks || selectedModifiers.includes("Hijacked") || selectedModifiers.includes("Bygone Golden Boy"))) {
    return 'The "That One Scene From That One Movie" modifier conflicts with other modifiers that occur precisely at the halfway point (e.g., "Silent Sprunks", "Hijacked", "Bygone Golden Boy"). Please choose only one middle-of-script event.';
  }

  // Tone/High-level behavior conflicts
  if (hasAwShucks && hasJovial) {
    return 'The "Aw Shucks" and "Jovial" modifiers cannot be used together as they conflict in tone and content. Please deselect one of them.';
  }
  if (hasLastManStanding && hasJovial) {
    return 'The "Last Man Standing" and "Jovial" modifiers cannot be used together. Please deselect one of them.';
  }

  if (hasWorldwideIrritation && hasJovial) {
    return 'The "Worldwide Irritation" and "Jovial" modifiers cannot be used together as they represent opposite emotional states.';
  }
  if (hasLastManStanding && (selectedModifiers.includes("One By One") || selectedModifiers.includes("Hitlist"))) {
    return 'The "Last Man Standing" modifier conflicts with other "kill everyone" modifiers ("One by one", "Hitlist"). Please choose only one.';
  }

  if (hasWastedYears && hasLovesick) {
    return 'The "After All Of The Wasted Years" and "Lovesick" modifiers conflict in narrative focus. Please choose only one obsession modifier.';
  }

  if (selectedModifiers.includes("CUPCAKES HD") && selectedModifiers.includes("What You Deserve")) {
    return 'The "CUPCAKES HD" and "What You Deserve" modifiers conflict as they both involve turning characters into food products. Please choose only one.';
  }

  return null;
}