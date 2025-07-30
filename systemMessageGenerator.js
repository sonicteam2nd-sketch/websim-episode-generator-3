import { allCharacters } from './characterHandler.js';
import { modifiers } from './modifierList.js';
import {
  applyGorefestModifier,
  applyMutationModifier,
  applySwearingModifier,
  applyGoopyModifier,
  applyIntestineBombsModifier,
  applyFreshCutModifier,
  applyMortuusVivusModifier,
  applyOopsModifier,
  applyWhatWeBeholdModifier,
  applyOppositeModifier,
  applySchoolPlayModifier,
  applyHelluvaModifier,
  applyMusicalModifier, // Import the new function
  applyGenderbenderModifier,
  applySoftWendaModifier,
  applyLazyTunnerModifier,
  applyAdamSandlerModifier,
  applyBadAIModifier,
  applyGrayWorldModifier,
  applyStraightToThePointModifier,
  applyOldTimesModifier, // Make sure this is imported from modifierEffects.js
  applyRustAwayModifier, // New import
  applyHeartbreakModifier, // New import
  applyAverageFanstoryModifier, // New import
  applyRadderModifier, // New import for Radder
  applyImmortalsCurseModifier, // New import
  applyCoconutMalldModifier, // New import
  applyGlassPanelModifier, // New import
  applyRumbleModifier, // New import
  applyPinkiwaveModifier, // New import
  // X2 modifier imports
  applyGorefestModifierX2,
  applyMutationModifierX2,
  applySwearingModifierX2,
  applyGoopyModifierX2,
  applyIntestineBombsModifierX2,
  applyFreshCutModifierX2,
  applyWhatWeBeholdModifierX2,
  applyOppositeModifierX2,
  applySchoolPlayModifierX2,
  applyHelluvaModifierX2,
  applyMusicalModifierX2,
  applyGenderbenderModifierX2,
  applyAdamSandlerModifierX2,
  applyBadAIModifierX2,
  applyGrayWorldModifierX2,
  applyOldTimesModifierX2,
  applyRustAwayModifierX2,
  applyHeartbreakModifierX2,
  applyAverageFanstoryModifierX2,
  applyImmortalsCurseModifierX2,
  applyCoconutMalldModifierX2,
  applyGlassPanelModifierX2,
  applyRumbleModifierX2,
} from './modifierEffects.js'; 

/**
 * Generates the system message for the AI based on selected characters, modifiers, and prompt.
 * @param {string[]} checkedCharacters - Names of selected characters.
 * @param {object[]} selectedCharactersData - Detailed data of selected characters.
 * @param {string[]} selectedModifiers - Names of selected modifiers.
 * @param {string} wordCountRange - The target word count range for the script.
 * @param {string|null} werewolfCharacterName - Name of the character selected for Were-trouble.
 * @param {Set<string>} inanimateCharacters - Set of inanimate character names.
 * @param {Set<string>} allCapsCharacters - Set of characters that speak in ALL CAPS.
 * @param {string} userPrompt - The user's original prompt.
 * @returns {string} The constructed system message.
 */
export function generateSystemMessage(
  checkedCharacters,
  selectedCharactersData,
  selectedModifiers,
  wordCountRange,
  werewolfCharacterName,
  inanimateCharacters,
  allCapsCharacters,
  userPrompt,
) {
  let modifierInstructions = "";

  // Determine active modifiers using their helper functions from modifierEffects.js
  const hasHelluva = selectedModifiers.includes("Helluva");
  const hasSchoolPlay = selectedModifiers.includes("School Play");
  const hasSwearing = selectedModifiers.includes("Swearing");
  const hasGoopy = selectedModifiers.includes("Goopy");
  const hasMutation = selectedModifiers.includes("Mutation");
  const hasMusical = selectedModifiers.includes("Musical"); // Check for Musical
  const hasGenderbender = selectedModifiers.includes("Genderbender");
  const hasSoftWenda = selectedModifiers.includes("Soft Wenda");
  const hasLazyTunner = selectedModifiers.includes("Lazy Tunner");
  const hasCrazedGunman = selectedModifiers.includes("Crazed Gunman");
  const hasWereTrouble = selectedModifiers.includes("Were-trouble");
  const hasOpposite = selectedModifiers.includes("Opposite");
  const hasAdamSandler = selectedModifiers.includes("Adam Sandler Movie");
  const hasBadAI = selectedModifiers.includes("Bad AI");
  const hasGrayWorld = selectedModifiers.includes("Gray World");
  const hasIntestineBombs = selectedModifiers.includes("Intestine Bombs");
  const hasFreshCut = selectedModifiers.includes("Fresh Cut");
  const hasMortuusVivus = selectedModifiers.includes("Mortuus Vivus");
  const hasDeSlangified = selectedModifiers.includes("De-Slangified");
  const hasOops = selectedModifiers.includes("Oops");
  const hasWhatWeBehold = selectedModifiers.includes("What We Behold");
  const hasX2 = selectedModifiers.includes("x2");
  const hasStraightToThePoint = selectedModifiers.includes("Straight to the point");
  const hasOldTimes = selectedModifiers.includes("Old Times");
  const hasRustAway = selectedModifiers.includes("Rust Away"); // New modifier check
  const hasHeartbreak = selectedModifiers.includes("Heartbreak (literally)"); // New modifier check
  const hasAverageFanstory = selectedModifiers.includes("Average Fanstory"); // New modifier check
  const hasRadder = selectedModifiers.includes("Radder"); // New modifier check
  const hasImmortalsCurse = selectedModifiers.includes("Immortals Curse"); // New modifier check
  const hasCoconutMalld = selectedModifiers.includes("You Just Got Coconut Mall'd!"); // New modifier check
  const hasGlassPanel = selectedModifiers.includes("Glass Panel"); // New modifier check
  const hasRumble = selectedModifiers.includes("Rumble"); // New modifier check
  const hasPinkiwave = selectedModifiers.includes("Pinkiwave"); // New modifier check

  // Apply character-specific modifier instructions
  if (hasCrazedGunman && checkedCharacters.includes("Tunner")) {
    modifierInstructions += " Tunner should go completely insane and shoot wildly at anything, acting very unlike his usual character.";
  }
  if (hasWereTrouble && werewolfCharacterName) {
    modifierInstructions += ` One of the selected characters, specifically ${werewolfCharacterName}, is a werewolf. During the day, they have a visible bite mark. At night, they transform into a dangerous werewolf that can infect others by biting them, turning them into werewolves as well. Integrate this transformation and potential infection into the plot.`;
  } else if (hasWereTrouble && !werewolfCharacterName) {
    modifierInstructions += ` The 'Were-trouble' effect is selected, but no suitable werewolf character was chosen. This effect will be ignored.`;
  }
  if (hasRadder && checkedCharacters.includes("Raddy")) {
    modifierInstructions += " Raddy will get progressively angrier and angrier as the script goes on, eventually getting so angry that he freaks out and potentially causes trouble for other characters.";
  }

  const generalModifiers = [];
  if (selectedModifiers.includes("Twist Ending")) {
    generalModifiers.push("a surprising and unexpected conclusion");
  }
  if (selectedModifiers.includes("Bizarre")) {
    generalModifiers.push("styled like an episode of JoJo's Bizarre Adventure, including dramatic poses, intense reactions, unique dialogue pacing, and over-the-top events, while still keeping the core plot");
  }
  if (selectedModifiers.includes("Ruthless AI")) {
    generalModifiers.push("a darker, more violent, and unpredictable tone, allowing for harsher plot points or character actions than usual");
  }
  if (generalModifiers.length > 0) {
    modifierInstructions += ` The script should also incorporate: ${generalModifiers.join(', ')}.`;
  }

  // Apply regular modifier instructions
  modifierInstructions += applyGorefestModifier(selectedModifiers);
  modifierInstructions += applyMutationModifier(selectedModifiers);
  modifierInstructions += applySwearingModifier(selectedModifiers);
  modifierInstructions += applyGoopyModifier(selectedModifiers);
  modifierInstructions += applyIntestineBombsModifier(selectedModifiers);
  modifierInstructions += applyFreshCutModifier(selectedModifiers);
  modifierInstructions += applyMortuusVivusModifier(selectedModifiers, checkedCharacters);
  modifierInstructions += applyOopsModifier(selectedModifiers, checkedCharacters, inanimateCharacters);
  modifierInstructions += applyWhatWeBeholdModifier(selectedModifiers);
  modifierInstructions += applyOppositeModifier(selectedModifiers);
  modifierInstructions += applySchoolPlayModifier(selectedModifiers, checkedCharacters, inanimateCharacters);
  modifierInstructions += applyHelluvaModifier(selectedModifiers);
  modifierInstructions += applyMusicalModifier(selectedModifiers);
  modifierInstructions += applyGenderbenderModifier(selectedModifiers);
  modifierInstructions += applySoftWendaModifier(selectedModifiers, checkedCharacters);
  modifierInstructions += applyLazyTunnerModifier(selectedModifiers, checkedCharacters);
  modifierInstructions += applyAdamSandlerModifier(selectedModifiers);
  modifierInstructions += applyBadAIModifier(selectedModifiers);
  modifierInstructions += applyGrayWorldModifier(selectedModifiers, selectedCharactersData);
  modifierInstructions += applyStraightToThePointModifier(selectedModifiers);
  modifierInstructions += applyOldTimesModifier(selectedModifiers); 
  modifierInstructions += applyRustAwayModifier(selectedModifiers, checkedCharacters); 
  modifierInstructions += applyHeartbreakModifier(selectedModifiers); 
  modifierInstructions += applyAverageFanstoryModifier(selectedModifiers); 
  modifierInstructions += applyRadderModifier(selectedModifiers); 
  modifierInstructions += applyImmortalsCurseModifier(selectedModifiers); 
  modifierInstructions += applyCoconutMalldModifier(selectedModifiers); 
  modifierInstructions += applyGlassPanelModifier(selectedModifiers);
  modifierInstructions += applyRumbleModifier(selectedModifiers);
  modifierInstructions += applyPinkiwaveModifier(selectedModifiers, checkedCharacters); // Apply Pinkiwave modifier

  // Apply X2 modifier instructions if hasX2 is true
  if (hasX2) {
    modifierInstructions += applyGorefestModifierX2(selectedModifiers, hasX2);
    modifierInstructions += applyMutationModifierX2(selectedModifiers, hasX2);
    modifierInstructions += applySwearingModifierX2(selectedModifiers, hasX2);
    modifierInstructions += applyGoopyModifierX2(selectedModifiers, hasX2);
    modifierInstructions += applyIntestineBombsModifierX2(selectedModifiers, hasX2);
    modifierInstructions += applyFreshCutModifierX2(selectedModifiers, hasX2);
    modifierInstructions += applyWhatWeBeholdModifierX2(selectedModifiers, hasX2);
    modifierInstructions += applyOppositeModifierX2(selectedModifiers, hasX2);
    modifierInstructions += applySchoolPlayModifierX2(selectedModifiers, hasX2);
    modifierInstructions += applyHelluvaModifierX2(selectedModifiers, hasX2);
    modifierInstructions += applyMusicalModifierX2(selectedModifiers, hasX2);
    modifierInstructions += applyGenderbenderModifierX2(selectedModifiers, hasX2);
    modifierInstructions += applyAdamSandlerModifierX2(selectedModifiers, hasX2);
    modifierInstructions += applyBadAIModifierX2(selectedModifiers, hasX2);
    modifierInstructions += applyGrayWorldModifierX2(selectedModifiers, hasX2);
    modifierInstructions += applyOldTimesModifierX2(selectedModifiers, hasX2);
    modifierInstructions += applyRustAwayModifierX2(selectedModifiers, hasX2);
    modifierInstructions += applyHeartbreakModifierX2(selectedModifiers, hasX2);
    modifierInstructions += applyAverageFanstoryModifierX2(selectedModifiers, hasX2);
    modifierInstructions += applyImmortalsCurseModifierX2(selectedModifiers, hasX2);
    modifierInstructions += applyCoconutMalldModifierX2(selectedModifiers, hasX2);
    modifierInstructions += applyGlassPanelModifierX2(selectedModifiers, hasX2);
    modifierInstructions += applyRumbleModifierX2(selectedModifiers, hasX2);
  }

  const selectedCharacterDescriptions = selectedCharactersData.map(character => {
    // Override personality if Soft Wenda or Lazy Tunner is active
    const hasSoftWenda = selectedModifiers.includes("Soft Wenda");
    const hasLazyTunner = selectedModifiers.includes("Lazy Tunner");
    const hasGrayWorld = selectedModifiers.includes("Gray World");
    const hasDeSlangified = selectedModifiers.includes("De-Slangified");
    const hasPinkiwave = selectedModifiers.includes("Pinkiwave"); // Check for Pinkiwave

    const grayCharacter = selectedCharactersData.find(char => char.name === "Gray");

    // Extract pronouns from the original description or use a fallback
    const originalPronounsMatch = character.description.match(/\((.*?)\)/);
    const originalPronouns = originalPronounsMatch ? originalPronounsMatch[0] : '(gender unspecified)';

    if (hasSoftWenda && character.name === "Wenda") {
      return `Wenda: A sweet, cuddly, and affectionate character, acting very soft and gentle in all interactions. ${originalPronouns}`;
    }
    if (hasLazyTunner && character.name === "Tunner") {
      return `Tunner: A very lazy and irresponsible sheriff who usually sleeps, even when danger is present. He constantly naps or tries to avoid work, acting completely unlike a stereotypical sheriff. ${originalPronouns}`;
    }
    // If "Gray World" is active, apply Gray's personality to all characters *except Gray itself*
    if (hasGrayWorld && grayCharacter && character.name !== "Gray") {
      return `${character.name}: They have the personality of Gray: very unhappy, rarely smile, and are not depressed. ${originalPronouns}`;
    }
    // Override personality for De-Slangified Oren
    if (hasDeSlangified && character.name === "Oren") {
      return `Oren: A laid-back character who speaks normally, without using any slang. He is also dating Pinki. ${originalPronouns}`;
    }
    if (hasPinkiwave && character.name === "Pinki") {
        return `Pinki: There are 20 identical Pinkis. Each Pinki is a rabbit-like character who is very nice and kind. They all like to hop around. She is dating Oren. (she/her) (Note: treat all 20 Pinkis as one collective 'Pinki' for dialogue and action purposes, unless the prompt explicitly asks for individual Pinkis. They should act in unison or as a group.`;
    }
    return `${character.name}: ${character.description}`;
  }).join('; ');

  let selectedCharacterRelationships = "";
  // Accessing allCharacters from characterHandler directly here
  const allCharactersMap = new Map(allCharacters.map(char => [char.name, char.description]));

  for (const char1Name of checkedCharacters) {
    const description = allCharactersMap.get(char1Name);
    if (description) {
      for (const char2Name of checkedCharacters) {
        if (char1Name !== char2Name && description.includes(char2Name)) {
          selectedCharacterRelationships += `${char1Name}'s description mentions ${char2Name}. `;
        }
      }
    }
  }

  const selectedAllCapsCharacters = checkedCharacters.filter(name => allCapsCharacters.has(name));
  let allCapsInstruction = "";
  if (selectedAllCapsCharacters.length > 0) {
    allCapsInstruction = ` IMPORTANT: The following selected characters MUST speak in ALL CAPS throughout the script: ${selectedAllCapsCharacters.join(', ')}. No other characters should speak in all caps.`;
  }

  const systemMessage = `You are a script writer for an episode. Your primary goal is to write a coherent and engaging script based on the user's prompt, incorporating the selected characters and modifiers. While the main focus should remain the user's prompt, you have creative freedom to introduce minor subplots, unexpected elements, or character interactions that might slightly branch away from the core prompt, as long as they ultimately serve the overall narrative and character development. The script should always strive to be entertaining, regardless of the prompt or modifiers. Write a script including scene headings, character names, and dialog. Aim for approximately ${wordCountRange} words as a guideline, but you may go shorter or longer if the narrative absolutely requires it to be complete and well-paced. The script should be formatted for easy reading, minimize the use of asterisks or other distracting characters and focus on clean presentation. Avoid using HTML tags like <center> or other formatting tags. Get straight to the script without including extra stuff like the episode's title and setting description. Divide the script into distinct scenes with clear, descriptive scene headings. The generated script must be complete and conclude naturally, without abruptly cutting off. Unless explicitly stated by a modifier (e.g., Mortuus Vivus or "Rust Away" or "Immortals Curse"), if a character dies in the script, they are permanently deceased and should not reappear or be mentioned as alive for the remainder of the script.
  
  The following characters MUST appear in the script. Use their names exactly as spelled here: ${checkedCharacters.join(', ')}. You MUST NOT include any other characters in the script, unless the user's prompt explicitly requests additional generic characters (e.g., 'a crowd of civilians', 'some background scientists'). If the user's prompt does not specify additional generic characters, DO NOT invent or include any characters beyond the selected ones. All selected characters WILL appear in the script and will not be left out. Even if a character is mentioned in the description of a selected character, DO NOT include them in the script unless they are also one of the required characters listed above or explicitly requested as a generic background element in the prompt.
  
  All character dialogue should be structured as: [CHARACTER NAME]: [DIALOGUE].
  
  Use the provided descriptions as a strong guide for character personalities, typical behaviors, and relationships. For characters with multiple traits, prioritize their most prominent or frequently mentioned traits in dialogue and actions, but feel free to incorporate other, less prominent traits in specific scenarios or for comedic effect, ensuring the character remains consistent overall.
  
  Here are the descriptions for the characters involved: ${selectedCharacterDescriptions}.
  
  Here are notable relationships between selected characters based on their descriptions: ${selectedCharacterRelationships.trim() || 'None mentioned.'}
  
  Additional Instructions and Modifiers to incorporate:
  ${allCapsInstruction}${modifierInstructions}
  
  Begin the script now:`;

  return systemMessage;
}