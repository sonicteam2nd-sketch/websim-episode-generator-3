import { modifiers } from './modifierList.js';

/**
 * Validates Format/Perspective and Meta-Logic conflicts.
 */
export function validateConflictsPart3(selectedModifiers) {
  const hasForHeHadSeenEverything = selectedModifiers.includes("For He Had Seen Everything");
  const hasDramaticReading = selectedModifiers.includes("Dramatic Reading");
  const hasInvisibleWorld = selectedModifiers.includes("The Invisible World");
  const hasSchoolPlay = selectedModifiers.includes("School Play");
  const hasOurStory = selectedModifiers.includes("Our Story");
  const hasHomeStuck = selectedModifiers.includes("Me When The Home Is Infact Stuck");
  const hasTheFloorIsLava = selectedModifiers.includes("The Floor Is Lava");
  const hasInception = selectedModifiers.includes("Inception");
  const hasUgh = selectedModifiers.includes("Ugh");
  const hasWilliam = selectedModifiers.includes("Property Of William");
  const hasWeGotGhostsInThisHouse = selectedModifiers.includes("WE GOT GHOSTS IN THIS HOUSE");
  const hasOldTimes = selectedModifiers.includes("Old Times");
  const hasBehindTheScenes = selectedModifiers.includes("Behind The Scenes");
  const hasBadAI = selectedModifiers.includes("Bad AI");
  const hasAverageFanstory = selectedModifiers.includes("Average Fanstory");
  const hasPandemic = selectedModifiers.includes("Pandemic");
  const hasDeadSilence = selectedModifiers.includes("Dead Silence");
  const hasBrutalAI = selectedModifiers.includes("Brutal AI");
  const hasRuthlessAI = selectedModifiers.includes("Ruthless AI");
  const hasAwHuh = selectedModifiers.includes("Aw- HUH?!?");
  const hasHiddenHope = selectedModifiers.includes("▇▇▇▇▇▇▇▇");
  const hasLessChaotic = selectedModifiers.includes("Less Chaotic");
  const hasX2 = selectedModifiers.includes("x2");

  // Format/Perspective Conflicts
  if (hasForHeHadSeenEverything) {
      if (hasDramaticReading) return 'The "For He Had Seen Everything" and "Dramatic Reading" modifiers cannot be used together as they conflict in narrative style. Please deselect one of them.';
      if (hasInvisibleWorld) return 'The "For He Had Seen Everything" and "The Invisible World" modifiers cannot be used together as they conflict in narrative perspective. Please deselect one of them.';
      if (hasSchoolPlay) return 'The "For He Had Seen Everything" and "School Play" modifiers cannot be used together as they conflict in narrative style. Please deselect one of them.';
      if (hasOurStory) return 'The "For He Had Seen Everything" and "Our Story" modifiers cannot be used together as they conflict in narrative structure. Please deselect one of them.';
      if (hasHomeStuck) return 'The "For He Had Seen Everything" and "Me When The Home Is Infact Stuck" modifiers cannot be used together as they conflict in narrative structure. Please deselect one of them.';
      if (hasTheFloorIsLava) return 'The "For He Had Seen Everything" and "The Floor Is Lava" modifiers cannot be used together as they conflict in core structure. Please deselect one of them.';
      if (hasInception) return 'The "For He Had Seen Everything" and "Inception" modifiers cannot be used together as they conflict in core structure. Please deselect one of them.';
      if (hasUgh) return 'The "For He Had Seen Everything" and "Ugh" modifiers cannot be used together due to conflicting narrative formats. Please deselect one of them.';
      if (hasWilliam) return 'The "For He Had Seen Everything" and "Property Of William" modifiers cannot be used together due to conflicting narrative formats. Please deselect one of them.';
      if (hasWeGotGhostsInThisHouse) return 'The "For He Had Seen Everything" and "WE GOT GHOSTS IN THIS HOUSE" modifiers conflict in narrative structure. Please deselect one of them.';
  }

  if (hasHomeStuck) {
      const homestuckConflicts = [
          { check: hasSchoolPlay, name: '"School Play"' },
          { check: selectedModifiers.includes("Helluva"), name: '"Helluva"' },
          { check: hasOldTimes, name: '"Old Times"' },
          { check: hasBehindTheScenes, name: '"Behind The Scenes"' },
          { check: hasBadAI, name: '"Bad AI"' },
          { check: hasAverageFanstory, name: '"Average Fanstory"' },
          { check: hasPandemic, name: '"Pandemic"' },
          { check: hasDeadSilence, name: '"Dead Silence"' },
          { check: hasBrutalAI, name: '"Brutal AI"' },
          { check: hasRuthlessAI, name: '"Ruthless AI"' },
      ];
      for (const conflict of homestuckConflicts) {
          if (conflict.check) return `The "Me When The Home Is Infact Stuck" and ${conflict.name} modifiers cannot be used together. Please deselect one of them.`;
      }
  }

  if (hasUgh) {
    const ughConflicts = [
        { check: hasOldTimes, name: '"Old Times"' },
        { check: hasSchoolPlay, name: '"School Play"' },
        { check: hasOurStory, name: '"Our Story"' },
        { check: hasHomeStuck, name: '"Me When The Home Is Infact Stuck"' },
        { check: hasDramaticReading, name: '"Dramatic Reading"' },
    ];
    for (const conflict of ughConflicts) {
        if (conflict.check) return `The "Ugh" and ${conflict.name} modifiers cannot be used together as they use incompatible visual/narrative styles.`;
    }
  }

  if (hasWilliam) {
    const williamConflicts = [
        { check: hasOldTimes, name: '"Old Times"' },
        { check: hasSchoolPlay, name: '"School Play"' },
        { check: hasOurStory, name: '"Our Story"' },
        { check: hasHomeStuck, name: '"Me When The Home Is Infact Stuck"' },
        { check: hasDramaticReading, name: '"Dramatic Reading"' },
        { check: hasUgh, name: '"Ugh"' },
    ];
    for (const conflict of williamConflicts) {
        if (conflict.check) return `The "Property Of William" and ${conflict.name} modifiers cannot be used together as they use incompatible theatrical/narrative styles.`;
    }
  }

  if (hasWeGotGhostsInThisHouse) {
      const phasmaConflicts = [
          { check: selectedModifiers.includes("Goopy"), name: '"Goopy"' },
          { check: hasDeadSilence, name: '"Dead Silence"' },
          { check: hasPandemic, name: '"Pandemic"' },
          { check: hasHomeStuck, name: '"Me When The Home Is Infact Stuck"' },
          { check: hasOldTimes, name: '"Old Times"' },
          { check: hasSchoolPlay, name: '"School Play"' },
          { check: selectedModifiers.includes("Helluva"), name: '"Helluva"' },
          { check: selectedModifiers.includes("You Just Got Coconut Mall'd!"), name: '"You Just Got Coconut Mall\'d!"' },
          { check: selectedModifiers.includes("19th Century"), name: '"19th Century"' },
          { check: hasTheFloorIsLava, name: '"The Floor Is Lava"' },
          { check: hasInception, name: '"Inception"' },
          { check: hasOurStory, name: '"Our Story"' },
      ];
      for (const conflict of phasmaConflicts) {
          if (conflict.check) return `The "WE GOT GHOSTS IN THIS HOUSE" and ${conflict.name} modifiers conflict in setting/structure. Please deselect one of them.`;
      }
  }

  // Meta-Logic Conflicts
  if (hasAwHuh) {
    if (selectedModifiers.includes("One By One")) return 'The "Aw- HUH?!?" and "One By One" modifiers cannot be used together, as the former breaks the premise of the latter. Please deselect one of them.';
    if (selectedModifiers.includes("Last Man Standing")) return 'The "Aw- HUH?!?" and "Last Man Standing" modifiers cannot be used together, as the former breaks the premise of the latter. Please deselect one of them.';
    if (selectedModifiers.includes("DustTunner")) return 'The "Aw- HUH?!?" and "DustTunner" modifiers cannot be used together, as the former breaks the premise of the latter. Please deselect one of them.';
  }
  
  if (selectedModifiers.includes("How Unfortunate") && selectedModifiers.includes("So, So Unfortunate")) {
    return 'The "How Unfortunate" and "So, So Unfortunate" modifiers cannot be used together. Please choose only one level of misfortune.';
  }
  
  if (hasHiddenHope && selectedModifiers.length > 1) {
    return "turn.the.others.off";
  }

  if (selectedModifiers.includes("Times Ticking") && (hasHiddenHope || selectedModifiers.includes("Mr. Sun's Day Off"))) {
    return 'The "Times Ticking" modifier conflicts with other modifiers that manipulate sky lighting and rot mechanics (e.g., "▇▇▇▇▇▇▇▇", "Mr. Sun\'s Day Off"). Please deselect one.';
  }

  if (hasLessChaotic) {
    const chaosConflicts = [
        { check: selectedModifiers.includes("Unhinged"), name: '"Unhinged"' },
        { check: selectedModifiers.includes("Experimental Mode"), name: '"Experimental Mode"' },
        { check: selectedModifiers.includes("Bizarre"), name: '"Bizarre"' },
        { check: hasBadAI, name: '"Bad AI"' },
        { check: selectedModifiers.includes("Fresh servings of SLOP"), name: '"Fresh servings of SLOP"' },
        { check: selectedModifiers.includes("How2Basic Treatment"), name: '"How2Basic Treatment"' },
        { check: selectedModifiers.includes("Bored Smashing"), name: '"Bored Smashing"' },
        { check: selectedModifiers.includes("Hijacked"), name: '"Hijacked"' },
        { check: selectedModifiers.includes("What"), name: '"What"' },
        { check: selectedModifiers.includes("Remember The Time That..."), name: '"Remember The Time That..."' },
        { check: selectedModifiers.includes("SMG4 Type Stuff"), name: '"SMG4 Type Stuff"' },
        { check: selectedModifiers.includes("Kinda Homeless"), name: '"Kinda Homeless"' },
        { check: selectedModifiers.includes("Im sorry WHAT?"), name: '"Im sorry WHAT?"' },
        { check: selectedModifiers.includes("stop."), name: '"stop."' },
        { check: selectedModifiers.includes("Wheres WALLdo"), name: '"Wheres WALLdo"' },
        { check: selectedModifiers.includes("Don't Turn Left At The Crossroads."), name: '"Don\'t Turn Left At The Crossroads."' },
        { check: selectedModifiers.includes("Superxaggerate"), name: '"Superxaggerate"' },
        { check: selectedModifiers.includes("ASDFsprunki"), name: '"ASDFsprunki"' },
        { check: selectedModifiers.includes("Aura Farming"), name: '"Aura Farming"' },
        { check: selectedModifiers.includes("That One Scene From That One Movie"), name: '"That One Scene From That One Movie"' },
        { check: selectedModifiers.includes("That was NOT me bro"), name: '"That was NOT me bro"' },
        { check: selectedModifiers.includes("I NEED IT"), name: '"I NEED IT"' },
        { check: selectedModifiers.includes("Real Surreal"), name: '"Real Surreal"' },
    ];
    for (const conflict of chaosConflicts) {
        if (conflict.check) return `The "Less chaotic" modifier cannot be used with ${conflict.name} as they represent opposing narrative styles. Please deselect one.`;
    }
  }

  if (hasX2) {
    const excludedFromX2Trigger = [
      "x2", "Crazed Gunman", "Soft Wenda", "Lazy Tunner", "Mortuus Vivus", "De-Slangified", 
      "Oops", "Rust Away", "Radder", "Pinkiwave", "One by one", "FURWAKCX", 
      "Silly Simon!", "Bygone Golden Boy", "Oren Voorhees", "Broken Up", "DustTunner", 
      "Episode Brud", "Haunted", "Bad Failsons"
    ];
    const generalModifierNames = modifiers.map(mod => mod.name).filter(name => !excludedFromX2Trigger.includes(name));
    const hasAnyGeneralModifier = selectedModifiers.some(mod => generalModifierNames.includes(mod));

    if (!hasAnyGeneralModifier) {
      return 'The "x2" modifier requires at least one other non-character-specific modifier to be enabled. Please select another general modifier or uncheck "x2".';
    }
  }

  return null;
}