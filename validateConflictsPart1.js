import { isStoryModeEnabled } from './storyModeHandler.js';

/**
 * Validates Story Mode, Basic Styles, and Death/Personality logic conflicts.
 */
export function validateConflictsPart1(rawSelectedModifiers) {
  // Normalize modifiers by stripping the randomizer prefix to ensure conflict detection works for How Unfortunate
  const selectedModifiers = rawSelectedModifiers.map(mod => mod.replace(/^RANDOM_MODIFIER_/, ''));
  
  const isInteractive = isStoryModeEnabled();
  const hasHelluva = selectedModifiers.includes("Helluva");
  const hasControlledProfanity = selectedModifiers.includes("Controlled Profanity");
  const hasSchoolPlay = selectedModifiers.includes("School Play");
  const hasGoopy = selectedModifiers.includes("Goopy");
  const hasMutation = selectedModifiers.includes("Mutation");
  const hasKeepAStraightFace = selectedModifiers.includes("Keep A Straight Face");
  const hasJovial = selectedModifiers.includes("Jovial");
  const hasOpposite = selectedModifiers.includes("Opposite");
  const hasCasualGore = selectedModifiers.includes("Casual Gore");
  const hasGorefest = selectedModifiers.includes("Gorefest");
  const hasBloodshed = selectedModifiers.includes("BLOODSHED");
  const hasImmortalsCurse = selectedModifiers.includes("Immortals Curse");
  const hasMortuusVivus = selectedModifiers.includes("Mortuus Vivus");
  const hasOneByOne = selectedModifiers.includes("One By One");
  const hasSoftWenda = selectedModifiers.includes("Soft Wenda");
  const hasYandereTunner = selectedModifiers.includes("Yandere Tunner");
  const hasDarkHumor = selectedModifiers.includes("Dark Humor");
  const hasNoMagic = selectedModifiers.includes("No Magic");
  const hasOopsAllMagic = selectedModifiers.includes("Oops, All Magic!");

  if (hasNoMagic && hasOopsAllMagic) {
      return 'The "No Magic" and "Oops, All Magic!" modifiers are polar opposites and cannot be used together. Please choose only one level of mysticism.';
  }

  // Story Mode Conflicts
  if (isInteractive) {
      const interactiveConflicts = [
          { check: selectedModifiers.includes("For He Had Seen Everything"), name: '"For He Had Seen Everything"' },
          { check: selectedModifiers.includes("Dramatic Reading"), name: '"Dramatic Reading"' },
          { check: selectedModifiers.includes("Our Story"), name: '"Our Story"' },
          { check: selectedModifiers.includes("Me When The Home Is Infact Stuck"), name: '"Me When The Home Is Infact Stuck"' },
          { check: selectedModifiers.includes("Old Times"), name: '"Old Times"' },
          { check: hasSchoolPlay, name: '"School Play"' },
          { check: selectedModifiers.includes("Behind The Scenes"), name: '"Behind The Scenes"' },
          { check: selectedModifiers.includes("Straight To The Point"), name: '"Straight To The Point"' },
          { check: selectedModifiers.includes("Dead Silence"), name: '"Dead Silence"' },
          { check: selectedModifiers.includes("Experimental Mode"), name: '"Experimental Mode"' },
          { check: selectedModifiers.includes("Property Of William"), name: '"Property Of William"' },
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
  if (hasControlledProfanity && hasSchoolPlay) {
    return 'The "Controlled Profanity" and "School Play" modifiers cannot be used together.';
  }
  if (hasHelluva && hasControlledProfanity) {
    return 'The "Helluva" and "Controlled Profanity" modifiers conflict in swearing intensity. Please choose only one.';
  }
  if (hasGoopy && hasMutation) {
    return 'The "Goopy" and "Mutation" modifiers cannot be used together. Please deselect one of them.';
  }
  
  if (hasKeepAStraightFace && hasJovial) {
      return 'The "Keep A Straight Face" and "Jovial" modifiers conflict, as perpetual happiness prevents Gray from keeping a straight face, ending the world instantly. Please deselect one.';
  }
  if (hasKeepAStraightFace && hasOpposite) {
       return 'The "Keep A Straight Face" and "Opposite" modifiers conflict, as personality inversion would likely make Gray happy, ending the world instantly. Please deselect one.';
  }

  // Gore Intensity Conflicts
  const majorGoreModifiers = [
    "Gorefest", "BLOODSHED", "SHREDDER", "Casual Gore", "Brutal AI", "Ruthless AI", 
    "Flesheater", "Nausea", "Intestine Bombs", "Oops", "Silly Simon!", 
    "Crazed Gunman", "What You Deserve", "K.A.T", "Last Man Standing"
  ];

  if (selectedModifiers.includes("Sugarcoated") && selectedModifiers.some(mod => majorGoreModifiers.includes(mod))) {
    return 'The "Sugarcoated" modifier conflicts with all violence and horror modifiers. You cannot be both sickeningly sweet and sickeningly violent at the same time.';
  }

  if (selectedModifiers.includes("Sugarcoated") && (hasHelluva || hasControlledProfanity || hasDarkHumor)) {
    return 'The "Sugarcoated" modifier conflicts with profanity and dark humor modifiers. You cannot be both sickeningly sweet and morbidly cynical at the same time.';
  }

  const highIntensityGore = ["Gorefest", "BLOODSHED", "SHREDDER"];
  const hasOtherHighIntensityGore = selectedModifiers.some(mod => highIntensityGore.includes(mod));
  
  if (hasCasualGore && hasOtherHighIntensityGore) {
    return 'The "Casual Gore" modifier cannot be used with other high-intensity gore modifiers ("Gorefest", "BLOODSHED", "SHREDDER"). Please choose only one.';
  }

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

  return null;
}