import { modifierApplicationMapPart1 } from './modifierApplicationMapPart1.js';
import { modifierApplicationMapPart2 } from './modifierApplicationMapPart2.js';
import { modifierApplicationMapPart3 } from './modifierApplicationMapPart3.js';
import { modifierApplicationMapPart4 } from './modifierApplicationMapPart4.js';
import { modifierApplicationMapPart5 } from './modifierApplicationMapPart5.js';
import { modifierApplicationMapPart6 } from './modifierApplicationMapPart6.js'; // Import new map part
import { modifierApplicationMapPart7 } from './modifierApplicationMapPart7.js';
import { modifierApplicationMapPart8 } from './modifierApplicationMapPart8.js';
import { modifierApplicationMapPart9 } from './modifierApplicationMapPart9.js';
import { modifierApplicationMapPart10 } from './modifierApplicationMapPart10.js';

import { modifiers } from './modifierList.js'; // Import the full modifier list
import { validateConflicts } from './validateConflicts.js';
import { loadModifierTargets } from './modifierConfig.js';
import { applySynergies } from './modifierSynergies.js';

// Consolidate modifier application logic into a single object for clarity
const modifierApplicationMap = {
  ...modifierApplicationMapPart1,
  ...modifierApplicationMapPart2,
  ...modifierApplicationMapPart3,
  ...modifierApplicationMapPart4,
  ...modifierApplicationMapPart5,
  ...modifierApplicationMapPart6, // Add new map part
  ...modifierApplicationMapPart7,
  ...modifierApplicationMapPart8,
  ...modifierApplicationMapPart9,
  ...modifierApplicationMapPart10,
};

export function getModifierInstructions(selectedModifiers, checkedCharacters, selectedCharactersData, werewolfCharacterName, inanimateCharacters) {
  
  // --- Start of How Unfortunate Logic ---
  let tempSelectedModifiers = [...selectedModifiers];
  
  const hasHowUnfortunate = tempSelectedModifiers.includes("How Unfortunate");
  const hasSoSoUnfortunate = tempSelectedModifiers.includes("So, So Unfortunate");

  if (hasHowUnfortunate || hasSoSoUnfortunate) {
    const HIDDEN_HOPE_UNLOCK_KEY = 'hiddenHopeUnlocked';
    const isHiddenHopeUnlocked = localStorage.getItem(HIDDEN_HOPE_UNLOCK_KEY) === 'true';
    
    const excludedIds = new Set(tempSelectedModifiers);
    excludedIds.add('x2'); 
    
    const excludedForRandom = new Set([
        "Crazed Gunman", "Soft Wenda", "Lazy Tunner", "Mortuus Vivus", "De-Slangified", 
        "Oops", "Rust Away", "Radder", "Pinkiwave", "One by one", "FURWAKCX", 
        "Silly Simon!", "Bygone Golden Boy", "Oren Voorhees", "Broken Up", "DustTunner", 
        "Episode Brud", "Were-trouble", "How Unfortunate", "So, So Unfortunate", "Bad Failsons",
        "Twist Ending", "Bizarre", "Ruthless AI", "Me When The Home Is Infact Stuck",
        "Grave Mistake", "Yo Guys Its Me Charlie", "K.A.T", "What You Deserve", 
        "Deserved Justice", "NOOOOOOOO", "Aw- HUH?!?", "Immortals Curse", "Casual Gore", "Times Ticking", "Experimental Mode", "Summer Car",
        "After All Of The Wasted Years", "CUPCAKES HD", "Five Nights", "Boiled Fraud",
        "SMG4 Type Stuff", "Kinda Homeless", "Im sorry WHAT?", "Thats Pretty Solid", "It Can't Be That Bad", "stop.",
        "Have You Not Heard", "That One Scene From That One Movie"
    ]);

    let availablePool = modifiers
        .filter(mod => {
            const isSelected = excludedIds.has(mod.name);
            const isExcluded = excludedForRandom.has(mod.name);
            const isHiddenAndLocked = (mod.id === 'modifier-hidden-hope' && !isHiddenHopeUnlocked);
            return !isSelected && !isExcluded && !isHiddenAndLocked;
        })
        .map(mod => mod.name);

    let countToPick = 0;
    if (hasHowUnfortunate) countToPick += 1;
    if (hasSoSoUnfortunate) countToPick += 5;

    for (let i = 0; i < countToPick; i++) {
      // Re-filter the available pool to ensure the candidate doesn't conflict with current selections
      const validPool = availablePool.filter(candidate => {
        // Create a test list including existing manual + already picked random mods
        const testList = [...tempSelectedModifiers, candidate];
        return validateConflicts(testList) === null;
      });

      if (validPool.length > 0) {
        const randomIndex = Math.floor(Math.random() * validPool.length);
        const randomlyActivatedModifier = validPool[randomIndex];
        
        // Remove the chosen one from the availablePool to prevent duplicates in So, So Unfortunate
        const poolIndex = availablePool.indexOf(randomlyActivatedModifier);
        if (poolIndex > -1) availablePool.splice(poolIndex, 1);

        tempSelectedModifiers.push(randomlyActivatedModifier);
        tempSelectedModifiers.push(`RANDOM_MODIFIER_${randomlyActivatedModifier}`);
      }
    }
  }
  
  const finalSelectedModifiers = tempSelectedModifiers;
  // --- End of How Unfortunate Logic ---
  
  const modifierTargets = loadModifierTargets();
  let modifierInstructions = "";

  const hasX2 = finalSelectedModifiers.includes("x2");

  // Handle character-specific modifiers directly first, as they often have custom text or conditions
  if (finalSelectedModifiers.includes("Crazed Gunman") && checkedCharacters.includes("Tunner")) {
    modifierInstructions += " Tunner should go completely insane and shoot wildly at anything, acting very unlike his usual character.";
  }
  if (finalSelectedModifiers.includes("Were-Trouble")) {
    // Check for manual target first
    const manualWerewolf = modifierTargets['were-trouble'];
    const finalWerewolf = (manualWerewolf && checkedCharacters.includes(manualWerewolf)) ? manualWerewolf : werewolfCharacterName;

    if (finalWerewolf) {
      modifierInstructions += ` One of the selected characters, specifically ${finalWerewolf}, is a werewolf. During the day, they have a visible bite mark. At night, they transform into a dangerous werewolf that can infect others by biting them, turning them into werewolves as well. Integrate this transformation and potential infection into the plot.`;
    } else {
      modifierInstructions += ` The 'Were-Trouble' effect is selected, but no suitable werewolf character was chosen. This effect will be ignored.`;
    }
  }

  // --- Start: Synergy Logic ---
  const synergyInstructions = applySynergies(finalSelectedModifiers, checkedCharacters);
  modifierInstructions += synergyInstructions;

  const hasGorefest = finalSelectedModifiers.includes("Gorefest");
  const hasBloodshed = finalSelectedModifiers.includes("BLOODSHED");
  let suppressGoreAndBloodshed = false;

  if (hasGorefest && hasBloodshed) {
    modifierInstructions += modifierApplicationMap["BloodshedGorefestCombined"](finalSelectedModifiers, checkedCharacters, inanimateCharacters, selectedCharactersData);
    suppressGoreAndBloodshed = true;
  }
  // --- End: Synergy Logic ---

  // Iterate through all possible base modifiers (by extracting base names from the map keys)
  const baseModifierNames = new Set(Object.keys(modifierApplicationMap).map(name => name.replace("X2", "")));
  
  // Array to store instructions for random modifier and How Unfortunate itself
  let randomAndUnfortunateInstructions = [];

  for (const baseModifierName of baseModifierNames) {
    if (baseModifierName === "Crazed Gunman" || baseModifierName === "Were-trouble") {
        // These are handled above or have specific conditions.
        continue;
    }
    
    // Suppression check:
    if (suppressGoreAndBloodshed && (baseModifierName === "Gorefest" || baseModifierName === "BLOODSHED" || baseModifierName === "BloodshedGorefestCombined")) {
        continue;
    }
    
    const hasBaseModifier = finalSelectedModifiers.includes(baseModifierName) || finalSelectedModifiers.includes(`RANDOM_MODIFIER_${baseModifierName}`);
    const hasX2Version = hasX2 && finalSelectedModifiers.includes(baseModifierName) && modifierApplicationMap[`${baseModifierName}X2`];
    const isRandomlyActivated = finalSelectedModifiers.includes(`RANDOM_MODIFIER_${baseModifierName}`);
    const isHowUnfortunate = baseModifierName === "How Unfortunate";

    if (!hasBaseModifier && !hasX2Version && !isHowUnfortunate) {
        continue;
    }

    let instruction = '';

    // Prioritize X2 version if available and selected
    if (hasX2Version) {
      // Note: We use the existing logic for the Coconut Mall! name structure since the key is built correctly.
      instruction = modifierApplicationMap[`${baseModifierName}X2`](finalSelectedModifiers, checkedCharacters, inanimateCharacters, selectedCharactersData, hasX2, modifierTargets);
    } else if (hasBaseModifier && modifierApplicationMap[baseModifierName]) {
      instruction = modifierApplicationMap[baseModifierName](finalSelectedModifiers, checkedCharacters, inanimateCharacters, selectedCharactersData, modifierTargets);
    }

    if (instruction) {
      if (isHowUnfortunate || isRandomlyActivated) {
          randomAndUnfortunateInstructions.push(instruction);
      } else {
          // Normal modifier instruction
          modifierInstructions += instruction;
      }
    }
  }

  // Append the How Unfortunate instruction block last, if present
  if (randomAndUnfortunateInstructions.length > 0) {
      modifierInstructions += randomAndUnfortunateInstructions.join('');
  }


  return modifierInstructions;
}