import { allCharacters } from './characterHandler.js';
import { getModifierInstructions } from './systemMessageGeneratorPart1.js';
import { getHeadcanonsForCharacters } from './headcanonHandler.js';
import { getActiveAUInstructions } from './auHandler.js';
import { getLuckInstructions } from './luckHandler.js';
import { formatCharacterDescriptions, formatCharacterRelationships, getAllCapsInstruction } from './systemMessageCharacterPrompt.js';
import { getBaseScriptInstruction, getInteractiveInstruction, getSpecificInclusionInstruction } from './systemMessageInstructionBlocks.js';

// removed internal function extractPronouns() {} 
// removed internal logic for Soft Wenda / Lazy Tunner overrides {}
// removed internal relationship mapping loop {}
// removed long string constants for baseInstruction and interactiveInstruction {}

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
 * @param {string} specificInclusion - Specific content to prioritize in the script.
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
  selectedLocations = [],
  userPrompt,
  specificInclusion,
  isInteractive = false,
  storyModeConfigs = {},
  generateTitle = false
) {
  const modifierInstructions = getModifierInstructions(selectedModifiers, checkedCharacters, selectedCharactersData, werewolfCharacterName, inanimateCharacters);
  const headcanonInstructions = getHeadcanonsForCharacters(checkedCharacters);
  const auInstructions = getActiveAUInstructions();
  const luckInstructions = getLuckInstructions(checkedCharacters);
  
  let locationInstruction = "";
  if (selectedLocations.length > 0) {
      locationInstruction = `\n\n**AVAILABLE LOCATIONS:** The story should primarily utilize or reference the following locations selected by the user:\n${selectedLocations.map(l => `- ${l.name}: ${l.description}`).join('\n')}`;
  }

  const selectedCharacterDescriptions = formatCharacterDescriptions(selectedCharactersData, selectedModifiers);
  const selectedCharacterRelationships = formatCharacterRelationships(checkedCharacters, allCharacters);
  const allCapsInstruction = getAllCapsInstruction(checkedCharacters, allCapsCharacters);

  let segmentLength = 800; // Fixed length for AI reliability and token limits
  if (isInteractive && storyModeConfigs.fullControlEnabled) {
    segmentLength = 350; // Shorter segments for Full Control mode to facilitate granular reactions
  }
  
  let baseInstruction = isInteractive 
    ? getInteractiveInstruction(storyModeConfigs, segmentLength)
    : getBaseScriptInstruction(wordCountRange, generateTitle);

  const specificInclusionInstruction = getSpecificInclusionInstruction(specificInclusion);

  // Determine final instruction based on mode
  let finalInstruction = isInteractive 
      ? `Respond STRICTLY with the required JSON structure to start the story based on the provided prompt:`
      : "Begin the story now. The output MUST be ONLY the raw script text, following the Standard Script Format Requirements:";

  const finalSystemMessage = `${baseInstruction}
  
  The following characters MUST appear in the script. Use their names exactly as spelled here: ${checkedCharacters.join(', ')}. You MUST NOT include any other characters, monsters, or hostile entities in the script, unless the user's prompt explicitly requests additional generic characters. If the user's prompt does not specify additional generic characters, DO NOT invent or include any characters, creatures, or entities beyond the selected ones. All selected characters WILL appear in the script and will not be left out.
  
  All character dialogue MUST be strictly structured as: CHARACTER NAME: Dialogue.
  
  **DIALOGUE VERIFICATION:** You must double-check every line of dialogue to ensure it is being spoken by the correct character. Do not swap roles or have characters act in ways that contradict their names or descriptions.

  Use the provided descriptions as a strong guide for character personalities, typical behaviors, and relationships.
  
  Here are the descriptions for the characters involved: ${selectedCharacterDescriptions}.
  
  Here are notable relationships between selected characters based on their descriptions: ${selectedCharacterRelationships}
  
  Note on Modifiers: If multiple modifier instructions seem to conflict, prioritize the modifier that results in the most dramatic or intense narrative outcome. You are STRICTLY FORBIDDEN from mentioning the names of any modifiers or luck effects in the script text.
  
  Additional Instructions and Modifiers to incorporate:
  ${allCapsInstruction}${modifierInstructions}${headcanonInstructions}${auInstructions}${luckInstructions}${locationInstruction}${specificInclusionInstruction}
  
  ${finalInstruction}`;

  return finalSystemMessage;
}