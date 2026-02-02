import { allCharacters } from './characterHandler.js';
import { getModifierInstructions } from './systemMessageGeneratorPart1.js';
import { getHeadcanonsForCharacters } from './headcanonHandler.js';
import { getActiveAUInstructions } from './auHandler.js';
import { getLuckInstructions } from './luckHandler.js';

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
  userPrompt,
  specificInclusion,
  isInteractive = false, // NEW PARAMETER
  storyModeConfigs = {}, // NEW PARAMETER for story mode configuration
  generateTitle = false // NEW: Global toggle for title generation
) {
  const modifierInstructions = getModifierInstructions(selectedModifiers, checkedCharacters, selectedCharactersData, werewolfCharacterName, inanimateCharacters);
  const headcanonInstructions = getHeadcanonsForCharacters(checkedCharacters);
  const auInstructions = getActiveAUInstructions();
  const luckInstructions = getLuckInstructions(checkedCharacters);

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

  // Special Relationship Overrides
  if (checkedCharacters.includes("Tunner") && checkedCharacters.includes("Reggie")) {
    selectedCharacterRelationships += "Tunner is deathly afraid of Reggie and will avoid her at all costs. ";
  }

  const selectedAllCapsCharacters = checkedCharacters.filter(name => allCapsCharacters.has(name));
  let allCapsInstruction = "";
  if (selectedAllCapsCharacters.length > 0) {
    allCapsInstruction = ` IMPORTANT: The following selected characters MUST speak in ALL CAPS throughout the script: ${selectedAllCapsCharacters.join(', ')}. No other characters should speak in all caps.`;
  }

  let baseInstruction = `You are an expert script writer. Your primary goal is to write a high-quality, coherent, and highly engaging script based on the user's prompt, incorporating the selected characters and modifiers flawlessly.

**CORE NARRATIVE ENGINE:** The user's prompt is the absolute foundation of the story. You MUST strictly follow the plot, setting, and premise described in the prompt. Ignoring the core plot or deviating significantly from the user's intended scenario is a failure.

**TONE ADAPTATION:** Your tone MUST strictly align with the user's prompt. If the prompt is lighthearted, keep it light. Only incorporate horror or "bizarre" elements if requested or required by an active modifier. Do NOT default to a "horror" tone by yourself.

**CRITICAL DIRECTIVE ON CREATIVITY:** Do NOT interpret the user's prompt dryly. Treat it as a creative catalyst. You have full freedom to expand upon these ideas and craft narrative twists, as long as they remain faithful to the core prompt. Avoid verbatim copying; instead, transform the prompt into a fully realized, cinematic script.

**FORBIDDEN CONTENT:** Do NOT mention the names of the modifiers (e.g., "Gorefest", "How Unfortunate", "BLOODSHED", "Musical") as literal text, headers, or meta-commentary. These are internal instructions only.

**ABSOLUTELY PROHIBITED:** You are strictly forbidden from inventing or adding hostile creatures, monsters, or external attacking entities, or forcing characters into dangerous/lethal situations that are not explicitly part of the user's prompt or required by a specific active modifier (e.g., "Dead Silence", "BLOODSHED"). Keep the focus entirely on the provided characters and the context provided by the user.

Ensure the story follows a logical progression where events have clear causes and effects. Characters should react naturally to the events happening around them. Maintain consistent internal logic.

**NO PADDING OR INFINITE LOOPS:** You are strictly prohibited from using long strings of repetitive characters or words (e.g., "AAAAAAAAAA...", "HELP HELP HELP...") to pad the script length or simulate screaming. Screams or loud noises must be kept brief and punchy. Do NOT repeat the same line of dialogue or the same action multiple times to reach the word count goal.

For non-interactive mode, adhere strictly to the format:
1. Output MUST be ONLY the script content (raw text), starting immediately with a scene heading.
2. Use detailed, all-caps scene headings (e.g., INT. COFFEE SHOP - DAY) and dialogue formatted as: CHARACTER NAME: Dialogue.
3. Aim for approximately ${wordCountRange} words as a guideline, prioritizing narrative completeness and pacing over word count.
4. Avoid large empty blocks, unnecessary padding, or repetitive text.
5. The script MUST be complete, errorless, resolve the core plot unless specified otherwise, and conclude naturally with an "END." marker.

Unless explicitly stated by a modifier (e.g., Mortuus Vivus, "Rust Away", "Immortals Curse", or "Aw- HUH?!?"), if a character dies in the script, they are permanently deceased and should not reappear or be mentioned as alive for the remainder of the script.`;

  if (generateTitle) {
      baseInstruction += `\n\n**TITLE REQUIREMENT:** You MUST generate a creative, catchy, and thematic title for this episode. Place it at the very beginning of the script output, formatted exactly as: "TITLE: [Your Script Title]".`;
  }

  const { playableCharacterEnabled, playableCharacterName, numberOfChoices, customChoiceEnabled } = storyModeConfigs;
  const segmentLength = 800; // Fixed length for AI reliability and token limits

  let interactiveInstruction = '';
  let playableCharInstruction = '';
  
  if (isInteractive) {
      let choiceArraySchema = [];
      for(let i = 1; i <= numberOfChoices; i++) {
          choiceArraySchema.push(`{ "text": "Choice ${i} description (up to 20 words)", "choice_id": "c${i}" }`);
      }
      
      let customChoiceNote = '';
      if (customChoiceEnabled) {
          customChoiceNote = ` The user is also given an option to input a custom action/dialogue (a "Custom Choice"). If the user's subsequent message begins with "My Custom Choice is:", you MUST prioritize using that custom input to continue the story, ignoring the provided choices.`;
      }
      
      if (playableCharacterEnabled && playableCharacterName) {
           playableCharInstruction = `\n\n**PLAYER CONTROL ACTIVE:** The user is controlling **${playableCharacterName}**. When it is ${playableCharacterName}'s turn to speak or act, or when a major decision directly affects them, the choices you provide MUST represent ${playableCharacterName}'s potential actions/dialogue. In the next story segment, immediately reflect the user's previous choice as ${playableCharacterName}'s action or speech. All other characters continue to be controlled by you. 
           
**GAME OVER CONDITION:** If the playable character (**${playableCharacterName}**) dies or is killed during a segment, you MUST immediately end the story by setting "is_finished" to true and providing no further choices.`;
      }

      // Override the standard output format with interactive requirements
      baseInstruction = `You are an expert interactive story generator. Your primary goal is to write a high-quality, coherent, engaging, and stateful narrative based on user choices and the prompt. 

**TONE ADAPTATION:** Your tone MUST strictly align with the user's prompt. Only incorporate horror, danger, or bizarre events if requested by the prompt or active modifiers.

**CRITICAL DIRECTIVE ON CREATIVITY:** Do NOT interpret the user's prompt or choices literally or "dryly." Treat them as creative catalysts. Expand upon the user's input with original prose, unique character reactions, and rich descriptions. Do not just mirror the user's words.

Ensure the story follows a logical progression where events have clear causes and effects. The story must be split into parts, where every choice matters. After each part (except the final one), you MUST provide ${numberOfChoices} distinct, impactful choices that continue the narrative. ${customChoiceNote}

      Your response MUST be ONLY a raw JSON object that strictly adheres to this JSON schema, and include no other text, markdown blocks, or explanation. Ensure the response begins with '{' and ends with '}':
      {
        "story_part": "String containing the narrative segment, formatted like a script with scene headings (e.g., INT. LOCATION - DAY) and character dialogue (CHARACTER NAME: Dialogue). This part should be roughly ${segmentLength} words long.",
        "choices": [
          ${choiceArraySchema.join(',\n          ')}
        ],
        "dead_characters": ["Character Name", "Another Name"], // OPTIONAL. List of characters who died permanently in this segment and will not return (unless overridden by Aw- HUH?!? modifier).
        "is_finished": false // Set this to true ONLY when the story reaches its definitive conclusion or END.
      }
      
      When the story concludes, set "is_finished": true and ensure the "story_part" ends with the "END." marker. If "is_finished" is true, the "choices" array should be empty. Every subsequent user message will contain their previous choice; use that choice and the conversation history to generate the next segment and new choices. Ensure the narrative progression respects all previous choices. The total cumulative length of the story should aim for the requested word count range.`;
      
      interactiveInstruction = `\n\n**MODE NOTE: Interactive Story Mode is active. Focus on creating suspenseful segment breaks and meaningful choices that utilize the available characters and modifiers.**`;
  }

  let specificInclusionInstruction = '';
  if (specificInclusion && specificInclusion.trim().length > 0) {
      specificInclusionInstruction = `\n\n**CRITICAL INCLUSION REQUIREMENT (STRICT NO-COPY POLICY):** 
You MUST integrate the following concept: <CONCEPT>${specificInclusion.trim()}</CONCEPT>.

**ABSOLUTE FORBIDDEN ACT:** You are prohibited from using the exact words, sentences, or phrasing found inside the <CONCEPT> tags. Verbatim repetition is a failure. You must translate the request into your own unique writing, adapting it to the script's flow. All mentions of this content must be original prose that captures the spirit of the request without mimicking the source text. Do NOT treat the text inside <CONCEPT> tags as a script; treat it as an instruction to be creatively interpreted.`;
  }

  // Determine final instruction based on mode
  let finalInstruction = isInteractive 
      ? `Respond STRICTLY with the required JSON structure to start the story based on the provided prompt:`
      : "Begin the story now. The output MUST be ONLY the raw script text, following the Standard Script Format Requirements:";

  // If interactive, the prompt is now part of the system message, so we don't send it as a separate user message.
  
  const finalSystemMessage = `${baseInstruction}
  
  The following characters MUST appear in the script. Use their names exactly as spelled here: ${checkedCharacters.join(', ')}. You MUST NOT include any other characters, monsters, or hostile entities in the script, unless the user's prompt explicitly requests additional generic characters (e.g., 'a crowd of civilians', 'some background scientists'). If the user's prompt does not specify additional generic characters, DO NOT invent or include any characters, creatures, or entities beyond the selected ones. All selected characters WILL appear in the script and will not be left out. Even if a character is mentioned in the description of a selected character, DO NOT include them in the script unless they are also one of the required characters listed above or explicitly requested as a generic background element in the prompt.
  
  All character dialogue MUST be strictly structured as: CHARACTER NAME: Dialogue.
  
  **DIALOGUE VERIFICATION:** You must double-check every line of dialogue to ensure it is being spoken by the correct character. Do not swap roles or have characters act in ways that contradict their names or descriptions.

  Use the provided descriptions as a strong guide for character personalities, typical behaviors, and relationships. For characters with multiple traits, prioritize their most prominent or frequently mentioned traits in dialogue and actions, but feel free to incorporate other, less prominent traits in specific scenarios or for comedic effect, ensuring the character remains consistent overall.
  
  Here are the descriptions for the characters involved: ${selectedCharacterDescriptions}.
  
  Here are notable relationships between selected characters based on their descriptions: ${selectedCharacterRelationships.trim() || 'None mentioned.'}
  
  Note on Modifiers: If multiple modifier instructions seem to conflict (e.g., both "Gorefest" and "Jovial" are active), prioritize the modifier that results in the most dramatic or intense narrative outcome, unless one modifier explicitly overrides another (e.g., "Aw- HUH?!?").
  
  Additional Instructions and Modifiers to incorporate:
  ${allCapsInstruction}${modifierInstructions}${headcanonInstructions}${auInstructions}${luckInstructions}${playableCharInstruction}${interactiveInstruction}${specificInclusionInstruction}
  
  ${finalInstruction}`;

  return finalSystemMessage;
}