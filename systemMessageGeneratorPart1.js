import { modifierApplicationMapPart1 } from './modifierApplicationMapPart1.js';
import { modifierApplicationMapPart2 } from './modifierApplicationMapPart2.js';
import { modifierApplicationMapPart3 } from './modifierApplicationMapPart3.js';
import { modifierApplicationMapPart4 } from './modifierApplicationMapPart4.js';

import { modifiers } from './modifierList.js'; // Import the full modifier list

// Consolidate modifier application logic into a single object for clarity
const modifierApplicationMap = {
  ...modifierApplicationMapPart1,
  ...modifierApplicationMapPart2,
  ...modifierApplicationMapPart3,
  ...modifierApplicationMapPart4,
};

export function getModifierInstructions(selectedModifiers, checkedCharacters, selectedCharactersData, werewolfCharacterName, inanimateCharacters) {
  
  // --- Start of How Unfortunate Logic ---
  let tempSelectedModifiers = [...selectedModifiers];
  
  if (tempSelectedModifiers.includes("How Unfortunate")) {
    const HIDDEN_HOPE_UNLOCK_KEY = 'hiddenHopeUnlocked';
    // Access localStorage directly as this runs in the browser environment
    const isHiddenHopeUnlocked = localStorage.getItem(HIDDEN_HOPE_UNLOCK_KEY) === 'true';
    
    // Define modifiers to exclude from the random pool
    const excludedIds = new Set(tempSelectedModifiers);
    excludedIds.add('x2'); 
    
    // Character-specific or Meta modifiers that shouldn't be randomly activated to avoid validation/logic errors
    const excludedForRandom = new Set([
        "Crazed Gunman", "Soft Wenda", "Lazy Tunner", "Mortuus Vivus", "De-Slangified", 
        "Oops", "Rust Away", "Radder", "Pinkiwave", "One by one", "FURWAKCX", 
        "Silly Simon!", "Bygone Golden Boy", "Oren Voorhees", "Broken Up", "DustTunner", 
        "Episode Brud", "Were-trouble", "How Unfortunate", "Bad Failsons",
        // Also exclude modifiers handled in the special custom logic block (to avoid potential confusion)
        "Twist Ending", "Bizarre", "Ruthless AI", "Me When The Home Is Infact Stuck",
    ]);

    let availableModifiers = modifiers
        .filter(mod => {
            const isSelected = excludedIds.has(mod.name);
            const isExcluded = excludedForRandom.has(mod.name);
            const isHiddenAndLocked = (mod.id === 'modifier-hidden-hope' && !isHiddenHopeUnlocked);
            return !isSelected && !isExcluded && !isHiddenAndLocked;
        })
        .map(mod => mod.name);

    if (availableModifiers.length > 0) {
      const randomIndex = Math.floor(Math.random() * availableModifiers.length);
      const randomlyActivatedModifier = availableModifiers[randomIndex];
      
      // Inject the random modifier into the temporary list for instruction generation
      tempSelectedModifiers.push(randomlyActivatedModifier);
      
      // Use a special marker in the list to identify it later when applying the How Unfortunate instruction
      tempSelectedModifiers.push(`RANDOM_MODIFIER_${randomlyActivatedModifier}`);
    }
  }
  
  const finalSelectedModifiers = tempSelectedModifiers;
  // --- End of How Unfortunate Logic ---
  
  
  let modifierInstructions = "";

  const hasX2 = finalSelectedModifiers.includes("x2");

  // Handle character-specific modifiers directly first, as they often have custom text or conditions
  if (finalSelectedModifiers.includes("Crazed Gunman") && checkedCharacters.includes("Tunner")) {
    modifierInstructions += " Tunner should go completely insane and shoot wildly at anything, acting very unlike his usual character.";
  }
  if (finalSelectedModifiers.includes("Were-trouble")) {
    if (werewolfCharacterName) {
      modifierInstructions += ` One of the selected characters, specifically ${werewolfCharacterName}, is a werewolf. During the day, they have a visible bite mark. At night, they transform into a dangerous werewolf that can infect others by biting them, turning them into werewolves as well. Integrate this transformation and potential infection into the plot.`;
    } else {
      modifierInstructions += ` The 'Were-trouble' effect is selected, but no suitable werewolf character was chosen. This effect will be ignored.`;
    }
  }

  // General modifiers with custom phrasing (not simple append) that don't have an X2 version
  // These are handled separately as their logic is more complex or doesn't fit the X2 pattern.
  // Importantly, these are modifiers that DO NOT have an X2 version defined in modifierEffectsPart3.js
  if (finalSelectedModifiers.includes("Twist Ending")) {
    modifierInstructions += " The script should also incorporate: a surprising and unexpected conclusion.";
  }
  if (finalSelectedModifiers.includes("Bizarre")) {
    modifierInstructions += " The script should also incorporate: styled like an episode of JoJo's Bizarre Adventure, including dramatic poses, intense reactions, unique dialogue pacing, and over-the-top events, while still keeping the core plot.";
  }
  if (finalSelectedModifiers.includes("Ruthless AI")) {
    modifierInstructions += " The script should also incorporate: a darker, more violent, and unpredictable tone, allowing for harsher plot points or character actions than usual.";
  }
  if (finalSelectedModifiers.includes("Me When The Home Is Infact Stuck")) {
    modifierInstructions += " The script should also incorporate: styled like a Homestuck 'Pesterlog' or 'Chit-chat' log. Dialogue should be formatted as [CHARACTER NAME]: [Text color-coded by character]. Actions and descriptions should be provided in parentheses or asterisks, similar to typical Homestuck narration. Use quirky typing quirks for each character if applicable, and maintain a webcomic-like, somewhat meta tone. Characters should refer to 'the game' or 'the session' implying a game-like setting, and use common Homestuck terms like 'Strife', 'Grists', 'Captchalogue', 'Alchemize' naturally. The story should involve puzzles, gaining abilities, and interacting through chat logs.";
  }

  // Iterate through all possible base modifiers (by extracting base names from the map keys)
  const baseModifierNames = new Set(Object.keys(modifierApplicationMap).map(name => name.replace("X2", "")));
  
  // Array to store instructions for random modifier and How Unfortunate itself
  let randomAndUnfortunateInstructions = [];

  for (const baseModifierName of baseModifierNames) {
    if (baseModifierName === "Twist Ending" || baseModifierName === "Bizarre" || baseModifierName === "Ruthless AI" || baseModifierName === "Me When The Home Is Infact Stuck" || baseModifierName === "Crazed Gunman" || baseModifierName === "Were-trouble") {
        // These are handled above or have specific conditions.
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
      instruction = modifierApplicationMap[`${baseModifierName}X2`](finalSelectedModifiers, checkedCharacters, inanimateCharacters, selectedCharactersData, hasX2);
    } else if (hasBaseModifier && modifierApplicationMap[baseModifierName]) {
      instruction = modifierApplicationMap[baseModifierName](finalSelectedModifiers, checkedCharacters, inanimateCharacters, selectedCharactersData);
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