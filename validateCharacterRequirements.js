import { inanimateCharacters } from './characterHandler.js';

/**
 * Validates that all selected modifiers have their required characters selected.
 * @param {string[]} selectedModifiers - Names of selected modifiers.
 * @param {string[]} checkedCharacters - Names of selected characters.
 * @returns {string|null} Error message or null if valid.
 */
export function validateCharacterRequirements(selectedModifiers, checkedCharacters) {
  const hasOrenSelected = checkedCharacters.includes("Oren");
  const hasRaddySelected = checkedCharacters.includes("Raddy");
  const hasClukrSelected = checkedCharacters.includes("Clukr");
  const hasFunBotSelected = checkedCharacters.includes("Fun Bot");
  const hasVineriaSelected = checkedCharacters.includes("Vineria");
  const hasGraySelected = checkedCharacters.includes("Gray");
  const hasBrudSelected = checkedCharacters.includes("Brud");
  const hasGarnoldSelected = checkedCharacters.includes("Garnold");
  const hasOWAKCXSelected = checkedCharacters.includes("OWAKCX");
  const hasSkySelected = checkedCharacters.includes("Sky");
  const hasDurpleSelected = checkedCharacters.includes("Durple");
  const hasMrTreeSelected = checkedCharacters.includes("Mr. Tree");
  const hasSimonSelected = checkedCharacters.includes("Simon");
  const hasTunnerSelected = checkedCharacters.includes("Tunner");
  const hasWendaSelected = checkedCharacters.includes("Wenda");
  const hasPinkiSelected = checkedCharacters.includes("Pinki");
  const hasJevinSelected = checkedCharacters.includes("Jevin");
  const hasBlackSelected = checkedCharacters.includes("Black");

  // Base Requirements
  if (selectedModifiers.includes("Crazed Gunman") && !hasTunnerSelected) {
    return 'The "Crazed Gunman" modifier requires "Tunner" to be selected.';
  }
  if (selectedModifiers.includes("Soft Wenda") && !hasWendaSelected) {
    return 'The "Soft Wenda" modifier requires "Wenda" to be selected.';
  }
  if (selectedModifiers.includes("Lazy Tunner") && !hasTunnerSelected) {
    return 'The "Lazy Tunner" modifier requires "Tunner" to be selected.';
  }
  if (selectedModifiers.includes("Mortuus Vivus") && !hasJevinSelected) {
    return 'The "Mortuus Vivus" modifier requires "Jevin" to be selected.';
  }
  if (selectedModifiers.includes("Oops") && !hasBrudSelected) {
    return 'The "Oops" modifier requires "Brud" to be selected.';
  }
  if (selectedModifiers.includes("De-Slangified") && !hasOrenSelected) {
    return 'The "De-Slangified" modifier requires "Oren" to be selected.';
  }
  if (selectedModifiers.includes("Rust Away") && !hasFunBotSelected) {
    return 'The "Rust Away" modifier requires "Fun Bot" to be selected.';
  }
  if (selectedModifiers.includes("Radder") && !hasRaddySelected) {
    return 'The "Radder" modifier requires "Raddy" to be selected.';
  }
  if (selectedModifiers.includes("Pinkiwave") && !hasPinkiSelected) {
    return 'The "Pinkiwave" modifier requires "Pinki" to be selected.';
  }
  if (selectedModifiers.includes("One By One") && !hasWendaSelected) {
    return 'The "One By One" modifier requires "Wenda" to be selected.';
  }
  if (selectedModifiers.includes("FURWAKCX") && !hasOWAKCXSelected) {
    return 'The "FURWAKCX" modifier requires "OWAKCX" to be selected.';
  }
  if (selectedModifiers.includes("Silly Simon!") && !hasSimonSelected) {
    return 'The "Silly Simon!" modifier requires "Simon" to be selected.';
  }
  if (selectedModifiers.includes("Bygone Golden Boy") && !hasGarnoldSelected) {
    return 'The "Bygone Golden Boy" modifier requires "Garnold" to be selected.';
  }
  if (selectedModifiers.includes("Oren Voorhees") && !hasOrenSelected) {
    return 'The "Oren Voorhees" modifier requires "Oren" to be selected.';
  }
  if (selectedModifiers.includes("Broken Up") && !(hasOrenSelected && hasPinkiSelected)) {
    return 'The "Broken Up" modifier requires both "Oren" and "Pinki" to be selected.';
  }
  if (selectedModifiers.includes("DustTunner") && !(hasTunnerSelected && hasWendaSelected)) {
    return 'The "DustTunner" modifier requires both "Tunner" and "Wenda" to be selected.';
  }
  if (selectedModifiers.includes("Episode Brud") && !hasBrudSelected) {
    return 'The "Episode Brud" modifier requires "Brud" to be selected.';
  }
  if (selectedModifiers.includes("Haunted") && !hasBlackSelected) {
    return 'The "Haunted" modifier requires "Black" to be selected.';
  }
  if (selectedModifiers.includes("Bad Failsons") && !(hasClukrSelected && hasGarnoldSelected)) {
    return 'The "Bad Failsons" modifier requires both "Clukr" and "Garnold" to be selected.';
  }
  if (selectedModifiers.includes("Violet Justice") && !hasDurpleSelected) {
    return 'The "Violet Justice" modifier requires "Durple" to be selected.';
  }
  if (selectedModifiers.includes("What You Deserve") && !(hasGraySelected && hasWendaSelected)) {
    return 'The "What You Deserve" modifier requires both "Gray" and "Wenda" to be selected.';
  }
  if (selectedModifiers.includes("Deserved Justice") && !(selectedModifiers.includes("What You Deserve") && hasGraySelected && hasWendaSelected && hasTunnerSelected)) {
    return 'The "Deserved Justice" modifier requires "What You Deserve", "Gray", "Wenda", and "Tunner" to be selected.';
  }
  if (selectedModifiers.includes("NOOOOOOOO") && !hasMrTreeSelected) {
    return 'The "NOOOOOOOO" modifier requires "Mr. Tree" to be selected.';
  }
  if (selectedModifiers.includes("Keep A Straight Face") && !hasGraySelected) {
    return 'The "Keep A Straight Face" modifier requires "Gray" to be selected.';
  }
  if (selectedModifiers.includes("ParanOren") && !hasOrenSelected) {
    return 'The "ParanOren" modifier requires "Oren" to be selected.';
  }
  if (selectedModifiers.includes("Yandere Tunner") && !(hasTunnerSelected && hasSimonSelected)) {
    return 'The "Yandere Tunner" modifier requires both "Tunner" and "Simon" to be selected.';
  }
  if (selectedModifiers.includes("After All Of The Wasted Years")) {
      const sentientCount = checkedCharacters.filter(name => !inanimateCharacters.has(name)).length;
      if (sentientCount < 2) {
          return 'The "After All Of The Wasted Years" modifier requires at least two sentient characters to be selected.';
      }
  }

  if (selectedModifiers.includes("Skin Bucket")) {
    if (!hasBrudSelected) {
      return 'The "Skin Bucket" modifier requires "Brud" to be selected.';
    }
    const potentialVictims = checkedCharacters.filter(name => name !== "Brud" && !inanimateCharacters.has(name));
    if (potentialVictims.length === 0) {
      return 'The "Skin Bucket" modifier requires at least one other sentient character for Brud to... interact with.';
    }
    const violenceModifiers = ["Gorefest", "BLOODSHED", "Brutal AI", "Ruthless AI", "What We Behold", "BloodshedGorefestCombined", "Casual Gore", "SHREDDER"];
    if (!selectedModifiers.some(mod => violenceModifiers.includes(mod))) {
      return 'The "Skin Bucket" modifier requires a violence modifier to be active (e.g., Gorefest, BLOODSHED, Casual Gore).';
    }
  }

  if (selectedModifiers.includes("CUPCAKES HD")) {
    const sentientCount = checkedCharacters.filter(name => !inanimateCharacters.has(name)).length;
    if (sentientCount < 2) {
        return 'The "CUPCAKES HD" modifier requires at least two sentient characters to be selected.';
    }
  }

  // Requirement for Violence Modifiers
  const violenceModifiers = ["Gorefest", "BLOODSHED", "Brutal AI", "Ruthless AI", "What We Behold", "BloodshedGorefestCombined", "Casual Gore", "SHREDDER"];
  if (selectedModifiers.includes("Last Man Standing") && !selectedModifiers.some(mod => violenceModifiers.includes(mod))) {
    return 'The "Last Man Standing" modifier requires a violence modifier to be active (e.g., Gorefest, BLOODSHED, Casual Gore).';
  }

  // Part 11 Character Requirements
  if (selectedModifiers.includes("Oren's Big Break") && !hasOrenSelected) {
    return 'The "Oren\'s Big Break" modifier requires "Oren" to be selected.';
  }
  if (selectedModifiers.includes("Raddy's Retirement") && !hasRaddySelected) {
    return 'The "Raddy\'s Retirement" modifier requires "Raddy" to be selected.';
  }
  if (selectedModifiers.includes("Clukr's Masterpiece") && !hasClukrSelected) {
    return 'The "Clukr\'s Masterpiece" modifier requires "Clukr" to be selected.';
  }
  if (selectedModifiers.includes("Fun Bot's Error 404") && !hasFunBotSelected) {
    return 'The "Fun Bot\'s Error 404" modifier requires "Fun Bot" to be selected.';
  }
  if (selectedModifiers.includes("Vineria's Overgrowth") && !hasVineriaSelected) {
    return 'The "Vineria\'s Overgrowth" modifier requires "Vineria" to be selected.';
  }
  if (selectedModifiers.includes("Gray's Grayer Day") && !hasGraySelected) {
    return 'The "Gray\'s Grayer Day" modifier requires "Gray" to be selected.';
  }
  if (selectedModifiers.includes("Brud's Bucket List") && !hasBrudSelected) {
    return 'The "Brud\'s Bucket List" modifier requires "Brud" to be selected.';
  }
  if (selectedModifiers.includes("Garnold's Plastic Touch") && !hasGarnoldSelected) {
    return 'The "Garnold\'s Plastic Touch" modifier requires "Garnold" to be selected.';
  }
  if (selectedModifiers.includes("OWAKCX's Quiet Time") && !hasOWAKCXSelected) {
    return 'The "OWAKCX\'s Quiet Time" modifier requires "OWAKCX" to be selected.';
  }
  if (selectedModifiers.includes("Sky's Stuffed Army") && !hasSkySelected) {
    return 'The "Sky\'s Stuffed Army" modifier requires "Sky" to be selected.';
  }
  if (selectedModifiers.includes("Mr. Sun's Day Off") && !checkedCharacters.includes("Mr. Sun")) {
    return 'The "Mr. Sun\'s Day Off" modifier requires "Mr. Sun" to be selected.';
  }
  if (selectedModifiers.includes("Durple's Trumpet Terror") && !hasDurpleSelected) {
    return 'The "Durple\'s Trumpet Terror" modifier requires "Durple" to be selected.';
  }
  if (selectedModifiers.includes("Mr. Tree's Roots") && !hasMrTreeSelected) {
    return 'The "Mr. Tree\'s Roots" modifier requires "Mr. Tree" to be selected.';
  }
  if (selectedModifiers.includes("Simon's Speed Limit") && !hasSimonSelected) {
    return 'The "Simon\'s Speed Limit" modifier requires "Simon" to be selected.';
  }
  if (selectedModifiers.includes("Tunner's Traffic Stop") && !hasTunnerSelected) {
    return 'The "Tunner\'s Traffic Stop" modifier requires "Tunner" to be selected.';
  }
  if (selectedModifiers.includes("The Blue Screen of Death") && !checkedCharacters.includes("Mr. Fun Computer")) {
    return 'The "The Blue Screen of Death" modifier requires "Mr. Fun Computer" to be selected.';
  }
  if (selectedModifiers.includes("Wenda's Purr-suasion") && !hasWendaSelected) {
    return 'The "Wenda\'s Purr-suasion" modifier requires "Wenda" to be selected.';
  }
  if (selectedModifiers.includes("Pinki's Pogo Curse") && !hasPinkiSelected) {
    return 'The "Pinki\'s Pogo Curse" modifier requires "Pinki" to be selected.';
  }
  if (selectedModifiers.includes("Jevin's Unholy Bake-off") && !hasJevinSelected) {
    return 'The "Jevin\'s Unholy Bake-off" modifier requires "Jevin" to be selected.';
  }
  if (selectedModifiers.includes("Black's Grandpa Mode") && !hasBlackSelected) {
    return 'The "Black\'s Grandpa Mode" modifier requires "Black" to be selected.';
  }
  if (selectedModifiers.includes("The Invisible World") && !hasOWAKCXSelected) {
    return 'The "The Invisible World" modifier requires "OWAKCX" to be selected.';
  }

  if (selectedModifiers.includes("Hard Insides") && !(selectedModifiers.includes("Gorefest") || selectedModifiers.includes("BLOODSHED") || selectedModifiers.includes("Casual Gore") || selectedModifiers.includes("SHREDDER"))) {
    return 'The "Hard Insides" modifier requires "Gorefest", "BLOODSHED", "SHREDDER", or "Casual Gore" to be selected.';
  }

  if (selectedModifiers.includes("Five Nights")) {
    const sentientCount = checkedCharacters.filter(name => !inanimateCharacters.has(name)).length;
    if (sentientCount < 6) {
      return 'The "Five Nights" modifier requires at least six sentient characters to be selected (1 Guard, 1 Phone Guy, and 4 Animatronics).';
    }
  }

  if (selectedModifiers.includes("Boiled Fraud")) {
    const sentientCount = checkedCharacters.filter(name => !inanimateCharacters.has(name)).length;
    if (sentientCount < 2) {
      return 'The "Boiled Fraud" modifier requires at least two sentient characters (one to be the lobster and one to boil it).';
    }
  }

  if (selectedModifiers.includes("Fate Of Dennys")) {
    const sentientCount = checkedCharacters.filter(name => !inanimateCharacters.has(name)).length;
    if (sentientCount < 2) {
      return 'The "Fate Of Dennys" modifier requires at least two sentient characters to be selected.';
    }
  }

  if (selectedModifiers.includes("That One Scene From That One Movie")) {
    const sentientCount = checkedCharacters.filter(name => !inanimateCharacters.has(name)).length;
    if (sentientCount < 2) {
      return 'The "That One Scene From That One Movie" modifier requires at least two sentient characters to be selected.';
    }
  }

  if (selectedModifiers.includes("Aura Farming")) {
    const sentientCount = checkedCharacters.filter(name => !inanimateCharacters.has(name)).length;
    if (sentientCount < 1) {
      return 'The "Aura Farming" modifier requires at least one sentient character to be selected.';
    }
  }

  return null;
}