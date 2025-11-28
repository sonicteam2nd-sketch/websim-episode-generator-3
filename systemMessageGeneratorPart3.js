import { allCharacters } from './characterHandler.js';
import { getModifierInstructions } from './systemMessageGeneratorPart1.js';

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
  const modifierInstructions = getModifierInstructions(selectedModifiers, checkedCharacters, selectedCharactersData, werewolfCharacterName, inanimateCharacters);

  const selectedCharacterDescriptions = selectedCharactersData.map(character => {
    // Override personality if Soft Wenda or Lazy Tunner is active
    const hasSoftWenda = selectedModifiers.includes("Soft Wenda");
    const hasLazyTunner = selectedModifiers.includes("Lazy Tunner");
    const hasGrayWorld = selectedModifiers.includes("Gray World");
    const hasDeSlangified = selectedModifiers.includes("De-Slangified");
    const hasBrokenUp = selectedModifiers.includes("Broken Up"); // NEW

    const grayCharacter = selectedCharactersData.find(char => char.name === "Gray");

    // Extract pronouns from the original description or use a fallback
    const originalPronounsMatch = character.description.match(/\((.*?)\)/);
    const originalPronouns = originalPronounsMatch ? originalPronounsMatch[0] : '(gender unspecified)';
    
    const isOren = character.name === "Oren";
    const isPinki = character.name === "Pinki";
    
    let descriptionToUse = character.description;

    // 1. Handle full personality overrides (Soft Wenda, Lazy Tunner, Gray World)
    if (hasSoftWenda && character.name === "Wenda") {
      descriptionToUse = `A sweet, cuddly, and affectionate character, acting very soft and gentle in all interactions.`;
      return `${character.name}: ${descriptionToUse} ${originalPronouns}`;
    }
    if (hasLazyTunner && character.name === "Tunner") {
      descriptionToUse = `A very lazy and irresponsible sheriff who usually sleeps, even when danger is present. He constantly naps or tries to avoid work, acting completely unlike a stereotypical sheriff.`;
      return `${character.name}: ${descriptionToUse} ${originalPronouns}`;
    }
    // If "Gray World" is active, apply Gray's personality to all characters *except Gray itself*
    if (hasGrayWorld && grayCharacter && character.name !== "Gray") {
      descriptionToUse = `They have the personality of Gray: very unhappy, rarely smile, and are not depressed.`;
      return `${character.name}: ${descriptionToUse} ${originalPronouns}`;
    }

    // 2. Handle De-Slangified Oren (partial override + relationship status)
    if (isOren && hasDeSlangified) {
      const datingStatus = hasBrokenUp ? 'He is single and no longer dating Pinki.' : 'He is also dating Pinki.';
      descriptionToUse = `A laid-back character who speaks normally, without using any slang. ${datingStatus}`;
      return `${character.name}: ${descriptionToUse} ${originalPronouns}`;
    }
    
    // 3. Handle Broken Up for default Oren/Pinki description where DeSlangified is not active
    if (hasBrokenUp) {
        if (isOren) {
            // Remove the dating part from the default description
            descriptionToUse = descriptionToUse.replace(/He is also dating Pinki\./i, 'He is single and no longer dating Pinki.');
        } else if (isPinki) {
            // Remove the dating part from the default description
            descriptionToUse = descriptionToUse.replace(/She is dating Oren\./i, 'She is single and no longer dating Oren.');
        }
    }

    // 4. Fallback/Default Case
    return `${character.name}: ${descriptionToUse}`;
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

  const systemMessage = `You are a script writer for an episode. Your primary goal is to write a coherent and engaging script based on the user's prompt, incorporating the selected characters and modifiers. While the main focus should remain the user's prompt, you have creative freedom to introduce minor subplots, unexpected elements, or character interactions that might slightly branch away from the core prompt, as long as they ultimately serve the overall narrative and character development. The script should always strive to be entertaining, regardless of the prompt or modifiers. Write a script including scene headings, character names, and dialog. Aim for approximately ${wordCountRange} words as a guideline, but you may go shorter or longer if the narrative absolutely requires it to be complete and well-paced. The script should be formatted for easy reading, minimize the use of asterisks or other distracting characters and focus on clean presentation. Avoid using HTML tags like <center> or other formatting tags. Get straight to the script without including extra stuff like the episode's title and setting description. Divide the script into distinct scenes with clear, descriptive scene headings. The generated script must be complete and conclude naturally, without abruptly cutting off and should always be errorless. Unless explicitly stated by a modifier (e.g., Mortuus Vivus or "Rust Away" or "Immortals Curse" or "Aw- HUH?!?"), if a character dies in the script, they are permanently deceased and should not reappear or be mentioned as alive for the remainder of the script.
  
  The following characters MUST appear in the script. Use their names exactly as spelled here: ${checkedCharacters.join(', ')}. You MUST NOT include any other characters in the script, unless the user's prompt explicitly requests additional generic characters (e.g., 'a crowd of civilians', 'some background scientists'). If the user's prompt does not specify additional generic characters, DO NOT invent or include any characters beyond the selected ones. All selected characters WILL appear in the script and will not be left out. Even if a character is mentioned in the description of a selected character, DO NOT include them in the script unless they are also one of the required characters listed above or explicitly requested as a generic background element in the prompt.
  
  All character dialogue should be structured as: [CHARACTER NAME]: [DIALOGUE].
  
  Use the provided descriptions as a strong guide for character personalities, typical behaviors, and relationships. For characters with multiple traits, prioritize their most prominent or frequently mentioned traits in dialogue and actions, but feel free to incorporate other, less prominent traits in specific scenarios or for comedic effect, ensuring the character remains consistent overall.
  
  Here are the descriptions for the characters involved: ${selectedCharacterDescriptions}.
  
  Here are notable relationships between selected characters based on their descriptions: ${selectedCharacterRelationships.trim() || 'None mentioned.'}
  
  Note on Modifiers: If multiple modifier instructions seem to conflict (e.g., both "Gorefest" and "Jovial" are active), prioritize the modifier that results in the most dramatic or intense narrative outcome, unless one modifier explicitly overrides another (e.g., "Aw- HUH?!?" overrides death permanence).
  
  Additional Instructions and Modifiers to incorporate:
  ${allCapsInstruction}${modifierInstructions}
  
  Begin the script now:`;

  return systemMessage;
}