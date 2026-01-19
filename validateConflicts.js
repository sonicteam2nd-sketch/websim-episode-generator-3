import { modifiers } from './modifierList.js';
import { isStoryModeEnabled } from './storyModeHandler.js';

const generalModifiers = modifiers.map(mod => mod.name).filter(name => ![
  "x2", "Crazed Gunman", "Soft Wenda", "Lazy Tunner", "Mortuus Vivus", "De-Slangified", 
  "Oops", "Rust Away", "Radder", "Pinkiwave", "One by one", "FURWAKCX", 
  "Silly Simon!", "Bygone Golden Boy", "Oren Voorhees", "Broken Up", "DustTunner", 
  "Episode Brud", "Haunted", "Bad Failsons"
].includes(name));

export function validateConflicts(selectedModifiers) {
  const hasX2 = selectedModifiers.includes("x2");
  const hasHelluva = selectedModifiers.includes("Helluva");
  const hasSchoolPlay = selectedModifiers.includes("School Play");
  const hasGoopy = selectedModifiers.includes("Goopy");
  const hasMutation = selectedModifiers.includes("Mutation");
  const hasMortuusVivus = selectedModifiers.includes("Mortuus Vivus");
  const hasImmortalsCurse = selectedModifiers.includes("Immortals Curse");
  const hasOneByOne = selectedModifiers.includes("One By One");
  const hasSoftWenda = selectedModifiers.includes("Soft Wenda");
  const hasDustTunner = selectedModifiers.includes("DustTunner");
  const hasHiddenHope = selectedModifiers.includes("▇▇▇▇▇▇▇▇");
  const hasAwHuh = selectedModifiers.includes("Aw- HUH?!?");
  const hasForHeHadSeenEverything = selectedModifiers.includes("For He Had Seen Everything");
  const hasDramaticReading = selectedModifiers.includes("Dramatic Reading");
  const hasOurStory = selectedModifiers.includes("Our Story");
  const hasHomeStuck = selectedModifiers.includes("Me When The Home Is Infact Stuck");
  const hasOldTimes = selectedModifiers.includes("Old Times");
  const hasBehindTheScenes = selectedModifiers.includes("Behind The Scenes");
  const hasBadAI = selectedModifiers.includes("Bad AI");
  const hasAverageFanstory = selectedModifiers.includes("Average Fanstory");
  const hasPandemic = selectedModifiers.includes("Pandemic");
  const hasDeadSilence = selectedModifiers.includes("Dead Silence");
  const hasBrutalAI = selectedModifiers.includes("Brutal AI");
  const hasRuthlessAI = selectedModifiers.includes("Ruthless AI");
  const hasTheFloorIsLava = selectedModifiers.includes("The Floor Is Lava");
  const hasInception = selectedModifiers.includes("Inception");
  const hasWeGotGhostsInThisHouse = selectedModifiers.includes("WE GOT GHOSTS IN THIS HOUSE");
  const hasCoconutMall = selectedModifiers.includes("You Just Got Coconut Mall'd!");
  const has19thCentury = selectedModifiers.includes("19th Century");
  const hasRadioactiveShrimp = selectedModifiers.includes("Radioactive Shrimp From Walmart"); 
  const has8CrazyNights = selectedModifiers.includes("8 Crazy Nights");
  const hasKeepAStraightFace = selectedModifiers.includes("Keep A Straight Face");
  const hasJovial = selectedModifiers.includes("Jovial"); 
  const hasOpposite = selectedModifiers.includes("Opposite"); 
  const hasSurvivalMode = selectedModifiers.includes("Survival Mode"); 
  const hasWetConcreteRain = selectedModifiers.includes("Wet Concrete Rain");
  const hasAwShucks = selectedModifiers.includes("Aw Shucks");
  const hasInvisibleWorld = selectedModifiers.includes("The Invisible World");
  const hasLastManStanding = selectedModifiers.includes("Last Man Standing");
  const hasCasualGore = selectedModifiers.includes("Casual Gore");
  const hasTimesTicking = selectedModifiers.includes("Times Ticking");
  const hasWeekInSprunkville = selectedModifiers.includes("A Week In Sprunkville");
  const hasTwoWeeksInSprunkville = selectedModifiers.includes("Two Weeks In Sprunkville");
  const hasGorefest = selectedModifiers.includes("Gorefest");
  const hasBloodshed = selectedModifiers.includes("BLOODSHED");
  const hasYeahThatsMe = selectedModifiers.includes("Yeah, thats me.");
  const hasHowUnfortunate = selectedModifiers.includes("How Unfortunate");
  const hasSoSoUnfortunate = selectedModifiers.includes("So, So Unfortunate");
  const hasSpread = selectedModifiers.includes("SPREAD");

  const hasExperimentalMode = selectedModifiers.includes("Experimental Mode");
  const hasLessChaotic = selectedModifiers.includes("Less Chaotic");
  const hasUnhinged = selectedModifiers.includes("Unhinged");
  const hasYandereTunner = selectedModifiers.includes("Yandere Tunner");
  const isInteractive = isStoryModeEnabled(); // Check interactive status

  // Story Mode Conflicts
  if (isInteractive) {
      const interactiveConflicts = [
          { check: hasForHeHadSeenEverything, name: '"For He Had Seen Everything"' },
          { check: hasDramaticReading, name: '"Dramatic Reading"' },
          { check: hasOurStory, name: '"Our Story"' },
          { check: hasHomeStuck, name: '"Me When The Home Is Infact Stuck"' },
          { check: hasOldTimes, name: '"Old Times"' },
          { check: hasSchoolPlay, name: '"School Play"' },
          { check: hasBehindTheScenes, name: '"Behind The Scenes"' },
          { check: selectedModifiers.includes("Straight To The Point"), name: '"Straight To The Point"' },
          { check: hasDeadSilence, name: '"Dead Silence"' },
          { check: hasExperimentalMode, name: '"Experimental Mode"' },
      ];

      for (const conflict of interactiveConflicts) {
          if (conflict.check) {
              return `The Story Mode (Interactive) cannot be used with the ${conflict.name} modifier due to incompatible script formats or structure rules. Please disable one or the other.`;
          }
      }
  }

  // Setting/Narrative Style Conflicts
  if (hasHelluva && hasSchoolPlay) {
    return 'The "Helluva" and "School Play" modifiers cannot be used together. Please deselect one of them.';
  }
  if (hasGoopy && hasMutation) {
    return 'The "Goopy" and "Mutation" modifiers cannot be used together. Please deselect one of them.';
  }
  
  // New Conflicts: Keep A Straight Face
  if (hasKeepAStraightFace && hasJovial) {
      return 'The "Keep A Straight Face" and "Jovial" modifiers conflict, as perpetual happiness prevents Gray from keeping a straight face, ending the world instantly. Please deselect one.';
  }
  if (hasKeepAStraightFace && hasOpposite) {
       return 'The "Keep A Straight Face" and "Opposite" modifiers conflict, as personality inversion would likely make Gray happy, ending the world instantly. Please deselect one.';
  }

  // New Conflicts: Radioactive Shrimp
  if (hasRadioactiveShrimp && (hasGoopy || hasCoconutMall || has19thCentury || hasWeGotGhostsInThisHouse || hasSurvivalMode)) {
      return 'The "Radioactive Shrimp From Walmart" modifier conflicts with other major setting/environmental modifiers ("Goopy", "You Just Got Coconut Mall\'d!", "19th Century", "WE GOT GHOSTS IN THIS HOUSE", "Survival Mode"). Please deselect one of them.';
  }

  // New Conflicts: 8 Crazy Nights
  if (has8CrazyNights && (hasOldTimes || has19thCentury || hasPandemic || hasHomeStuck || hasWeGotGhostsInThisHouse || hasSurvivalMode)) {
      return 'The "8 Crazy Nights" modifier conflicts with time/setting modifiers ("Old Times", "19th Century", "Pandemic", "Me When The Home Is Infact Stuck", "WE GOT GHOSTS IN THIS HOUSE", "Survival Mode"). Please deselect one of them.';
  }
  
  // New Conflicts: Survival Mode
  if (hasSurvivalMode && (hasGoopy || hasCoconutMall || has19thCentury || hasWeGotGhostsInThisHouse || hasOldTimes || hasPandemic || hasHomeStuck || hasTheFloorIsLava || hasWetConcreteRain)) {
      return 'The "Survival Mode" modifier conflicts with other major setting/environmental modifiers ("Goopy", "You Just Got Coconut Mall\'d!", "19th Century", "WE GOT GHOSTS IN THIS HOUSE", "Old Times", "Pandemic", "Me When The Home Is Infact Stuck", "The Floor is Lava", "Wet Concrete Rain"). Please deselect one of them.';
  }

  // New Conflicts: Wet Concrete Rain
  if (hasWetConcreteRain && (selectedModifiers.includes("White Coat") || selectedModifiers.includes("Weather Conduct"))) {
    return 'The "Wet Concrete Rain" modifier conflicts with other weather modifiers ("White Coat", "Weather Conduct"). Please deselect one of them.';
  }

  // New Conflicts: Aw Shucks
  if (hasAwShucks && hasJovial) {
    return 'The "Aw Shucks" and "Jovial" modifiers cannot be used together as they conflict in tone and content. Please deselect one of them.';
  }
  if (hasLastManStanding && hasJovial) {
    return 'The "Last Man Standing" and "Jovial" modifiers cannot be used together. Please deselect one of them.';
  }
  if (hasLastManStanding && (hasOneByOne || selectedModifiers.includes("Hitlist"))) {
    return 'The "Last Man Standing" modifier conflicts with other "kill everyone" modifiers ("One by one", "Hitlist"). Please choose only one.';
  }

  // Gore Intensity Conflicts
  if (hasCasualGore && (hasGorefest || hasBloodshed)) {
    return 'The "Casual Gore" modifier cannot be used with "Gorefest" or "BLOODSHED" as they represent conflicting levels of gore intensity. Please choose only one.';
  }

  // Death Logic Conflicts

  // Death Logic Conflicts
  if (hasImmortalsCurse && hasMortuusVivus) {
    return 'The "Immortals Curse" and "Mortuus Vivus" modifiers cannot be used together. Please deselect one of them.';
  }
  if (hasOneByOne && hasSoftWenda) {
    return 'The "One By One" and "Soft Wenda" modifiers cannot be used together. Please deselect one of them.';
  }
  if (hasYandereTunner && selectedModifiers.includes("Lazy Tunner")) {
    return 'The "Yandere Tunner" and "Lazy Tunner" modifiers conflict, as Tunner cannot be both terrifyingly active and lazy. Please deselect one.';
  }
  if (hasYandereTunner && selectedModifiers.includes("Crazed Gunman")) {
    return 'The "Yandere Tunner" and "Crazed Gunman" modifiers conflict, as yandere obsession requires a focused target rather than random shooting. Please deselect one.';
  }

  // Loop/Death Overrides Conflicts
  if (hasAwHuh && hasOneByOne) {
    return 'The "Aw- HUH?!?" and "One By One" modifiers cannot be used together, as the former breaks the premise of the latter. Please deselect one of them.';
  }
  if (hasAwHuh && hasLastManStanding) {
    return 'The "Aw- HUH?!?" and "Last Man Standing" modifiers cannot be used together, as the former breaks the premise of the latter. Please deselect one of them.';
  }
  if (hasAwHuh && hasDustTunner) {
    return 'The "Aw- HUH?!?" and "DustTunner" modifiers cannot be used together, as the former breaks the premise of the latter. Please deselect one of them.';
  }
  if (hasHowUnfortunate && hasSoSoUnfortunate) {
    return 'The "How Unfortunate" and "So, So Unfortunate" modifiers cannot be used together. Please choose only one level of misfortune.';
  }
  if (hasHiddenHope && selectedModifiers.length > 1) {
    return "turn.the.others.off";
  }

  if (hasTimesTicking && (selectedModifiers.includes("▇▇▇▇▇▇▇▇") || selectedModifiers.includes("Mr. Sun's Day Off"))) {
    return 'The "Times Ticking" modifier conflicts with other modifiers that manipulate sky lighting and rot mechanics (e.g., "▇▇▇▇▇▇▇▇", "Mr. Sun\'s Day Off"). Please deselect one.';
  }

  // Time Structure Conflicts
  if (hasWeekInSprunkville && hasTwoWeeksInSprunkville) {
    return 'You cannot select both "A Week In Sprunkville" and "Two Weeks In Sprunkville". Please choose only one timeline.';
  }
  if ((hasWeekInSprunkville || hasTwoWeeksInSprunkville) && (has8CrazyNights || selectedModifiers.includes("It Sure Is High Up Here"))) {
    return 'The week-based timeline modifiers conflict with other fixed-structure modifiers like "8 Crazy Nights" or "It Sure Is High Up Here". Please choose one.';
  }

  // Less Chaotic Conflicts
  if (hasLessChaotic) {
    const chaosConflicts = [
        { check: hasUnhinged, name: '"Unhinged"' },
        { check: hasExperimentalMode, name: '"Experimental Mode"' },
        { check: selectedModifiers.includes("Bizarre"), name: '"Bizarre"' },
        { check: hasBadAI, name: '"Bad AI"' },
        { check: selectedModifiers.includes("Fresh servings of SLOP"), name: '"Fresh servings of SLOP"' },
        { check: selectedModifiers.includes("How2Basic Treatment"), name: '"How2Basic Treatment"' },
        { check: selectedModifiers.includes("Bored Smashing"), name: '"Bored Smashing"' },
        { check: selectedModifiers.includes("Hijacked"), name: '"Hijacked"' },
        { check: selectedModifiers.includes("What"), name: '"What"' },
        { check: selectedModifiers.includes("Remember The Time That..."), name: '"Remember The Time That..."' },
    ];

    for (const conflict of chaosConflicts) {
        if (conflict.check) {
            return `The "Less chaotic" modifier cannot be used with ${conflict.name} as they represent opposing narrative styles. Please deselect one.`;
        }
    }
  }

  // Narrator/Format Conflicts (For He Had Seen Everything)
  if (hasForHeHadSeenEverything && hasDramaticReading) {
      return 'The "For He Had Seen Everything" and "Dramatic Reading" modifiers cannot be used together as they conflict in narrative style. Please deselect one of them.';
  }
  if (hasForHeHadSeenEverything && hasInvisibleWorld) {
      return 'The "For He Had Seen Everything" and "The Invisible World" modifiers cannot be used together as they conflict in narrative perspective. Please deselect one of them.';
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
      return 'The "For He Had Seen Everything" and "The Floor Is Lava" modifiers cannot be used together as they conflict in core structure. Please deselect one of them.';
  }
  if (hasForHeHadSeenEverything && hasInception) {
      return 'The "For He Had Seen Everything" and "Inception" modifiers cannot be used together as they conflict in core structure. Please deselect one of them.';
  }
  if (hasForHeHadSeenEverything && hasWeGotGhostsInThisHouse) {
      return 'The "For He Had Seen Everything" and "WE GOT GHOSTS IN THIS HOUSE" modifiers conflict in narrative structure. Please deselect one of them.';
  }

  // Homestuck Conflicts (Me When The Home Is Infact Stuck)
  const homestuckConflicts = [
      { check: hasSchoolPlay, name: '"School Play"' },
      { check: hasHelluva, name: '"Helluva"' },
      { check: hasOldTimes, name: '"Old Times"' },
      { check: hasBehindTheScenes, name: '"Behind The Scenes"' },
      { check: hasBadAI, name: '"Bad AI"' },
      { check: hasAverageFanstory, name: '"Average Fanstory"' },
      { check: hasPandemic, name: '"Pandemic"' },
      { check: hasDeadSilence, name: '"Dead Silence"' },
      { check: hasBrutalAI, name: '"Brutal AI"' },
      { check: hasRuthlessAI, name: '"Ruthless AI"' },
  ];

  if (hasHomeStuck) {
      for (const conflict of homestuckConflicts) {
          if (conflict.check) {
              return `The "Me When The Home Is Infact Stuck" and ${conflict.name} modifiers cannot be used together. Please deselect one of them.`;
          }
      }
  }

  // Phasmophobia Conflicts (WE GOT GHOSTS IN THIS HOUSE)
  const phasmaConflicts = [
      { check: hasGoopy, name: '"Goopy"' },
      { check: hasDeadSilence, name: '"Dead Silence"' },
      { check: hasPandemic, name: '"Pandemic"' },
      { check: hasHomeStuck, name: '"Me When The Home Is Infact Stuck"' },
      { check: hasOldTimes, name: '"Old Times"' },
      { check: hasSchoolPlay, name: '"School Play"' },
      { check: hasHelluva, name: '"Helluva"' },
      { check: hasCoconutMall, name: '"You Just Got Coconut Mall\'d!""' },
      { check: has19thCentury, name: '"19th Century"' },
      { check: hasTheFloorIsLava, name: '"The Floor Is Lava"' },
      { check: hasInception, name: '"Inception"' },
      { check: hasOurStory, name: '"Our Story"' },
  ];

  if (hasWeGotGhostsInThisHouse) {
      for (const conflict of phasmaConflicts) {
          if (conflict.check) {
              return `The "WE GOT GHOSTS IN THIS HOUSE" and ${conflict.name} modifiers conflict in setting/structure. Please deselect one of them.`;
          }
      }
  }

  // SPREAD Conflicts
  if (hasSpread && (hasGoopy || hasCoconutMall || hasWeGotGhostsInThisHouse)) {
    return 'The "SPREAD" modifier involves leaving the town, which conflicts with modifiers that lock the setting to a laboratory, a mall, or a haunted house. Please deselect one.';
  }

  if (hasYeahThatsMe && (selectedModifiers.includes("Good Morning") || hasWeekInSprunkville || hasTwoWeeksInSprunkville || has8CrazyNights || selectedModifiers.includes("Hidden Hope"))) {
      return 'The "Yeah, thats me." modifier conflicts with other modifiers that strictly control the script\'s opening or chronological structure (e.g., "Good Morning", week-based timelines). Please deselect one.';
  }

  // X2 Validation
  if (hasX2) {
    const hasAnyGeneralModifier = selectedModifiers.some(mod => generalModifiers.includes(mod) && mod !== "x2");

    if (!hasAnyGeneralModifier) {
      return 'The "x2" modifier requires at least one other non-character-specific modifier to be enabled. Please select another general modifier or uncheck "x2".';
    }
  }

  return null;
}