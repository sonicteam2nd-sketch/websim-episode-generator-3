import {
  getSelectedCharactersWithDescriptions,
  allCharacters,
  inanimateCharacters,
  allCapsCharacters,
  unlockedVaultCharacterIds,
  allCharacterNames
} from './characterHandler.js';
import {
  getSelectedModifiers
} from './modifierHandler.js';

/**
 * Sets up the event listener for the script generation button.
 * @param {HTMLTextAreaElement} promptInput - The prompt textarea element.
 * @param {HTMLButtonElement} generateButton - The generate script button element.
 * @param {HTMLDivElement} outputDiv - The output div element.
 * @param {HTMLInputElement} lengthSlider - The length slider element.
 */
export function setupGenerator(promptInput, generateButton, outputDiv, lengthSlider) {
  generateButton.addEventListener('click', async () => {
    const prompt = promptInput.value;
    const selectedCharactersData = getSelectedCharactersWithDescriptions();
    const checkedCharacters = selectedCharactersData.map(char => char.name);
    const sliderValue = parseInt(lengthSlider.value, 10);

    const minWordCount = 800;
    const maxWordCount = 20000;
    const targetWordCount = minWordCount + (maxWordCount - minWordCount) * (sliderValue / 100);

    const rangeDelta = 200;
    const lowerBound = Math.max(minWordCount, targetWordCount - rangeDelta);
    const upperBound = Math.min(maxWordCount, targetWordCount + rangeDelta);
    const wordCountRange = `${Math.round(lowerBound)}-${Math.round(upperBound)}`;

    const selectedModifiers = getSelectedModifiers();

    const hasHelluva = selectedModifiers.includes("Helluva");
    const hasSchoolPlay = selectedModifiers.includes("School Play");
    const hasSwearing = selectedModifiers.includes("Swearing"); // Check for standalone Swearing modifier
    const hasGoopy = selectedModifiers.includes("Goopy"); // New Goopy modifier
    const hasMutation = selectedModifiers.includes("Mutation"); // Existing Mutation modifier
    const hasGenderbender = selectedModifiers.includes("Genderbender"); // New Genderbender modifier
    const hasSoftWenda = selectedModifiers.includes("Soft Wenda"); // New Soft Wenda modifier
    const hasLazyTunner = selectedModifiers.includes("Lazy Tunner"); // New Lazy Tunner modifier

    if (hasHelluva && hasSchoolPlay) {
      outputDiv.textContent = 'The "Helluva" and "School Play" modifiers cannot be used together. Please deselect one of them.';
      return; 
    }

    if (hasGoopy && hasMutation) {
      outputDiv.textContent = 'The "Goopy" and "Mutation" modifiers cannot be used together. Please deselect one of them.';
      return;
    }

    const hasCrazedGunman = selectedModifiers.includes("Crazed Gunman");
    const hasTunnerSelected = checkedCharacters.includes("Tunner");

    if (hasCrazedGunman && !hasTunnerSelected) {
      outputDiv.textContent = 'The "Crazed Gunman" modifier requires "Tunner" to be selected. Please select Tunner or uncheck the modifier.';
      return; 
    }

    if (hasSoftWenda && !checkedCharacters.includes("Wenda")) {
      outputDiv.textContent = 'The "Soft Wenda" modifier requires "Wenda" to be selected. Please select Wenda or uncheck the modifier.';
      return;
    }

    // New check for Lazy Tunner modifier
    if (hasLazyTunner && !hasTunnerSelected) {
      outputDiv.textContent = 'The "Lazy Tunner" modifier requires "Tunner" to be selected. Please select Tunner or uncheck the modifier.';
      return;
    }

    const hasWereTrouble = selectedModifiers.includes("Were-trouble");
    let werewolfCharacterName = null;

    if (hasWereTrouble) {
      const nonImmuneSelectedCharacters = checkedCharacters.filter(name => !inanimateCharacters.has(name));

      const promptLower = prompt.toLowerCase();
      for (const charName of nonImmuneSelectedCharacters) {
        if (promptLower.includes(charName.toLowerCase())) {
          werewolfCharacterName = charName;
          break; 
        }
      }

      if (!werewolfCharacterName && nonImmuneSelectedCharacters.length > 0) {
        const randomIndex = Math.floor(Math.random() * nonImmuneSelectedCharacters.length);
        werewolfCharacterName = nonImmuneSelectedCharacters[randomIndex];
      } else if (!werewolfCharacterName && nonImmuneSelectedCharacters.length === 0) {
        outputDiv.textContent = 'The "Were-trouble" modifier is selected, but none of the selected characters can become a werewolf. Please select other characters or uncheck the modifier.';
        return; 
      }
    }

    let modifierInstruction = "";

    if (hasCrazedGunman && hasTunnerSelected) {
      modifierInstruction += " The 'Crazed Gunman' modifier is active: Tunner should go completely insane and shoot wildly at anything, acting very unlike his usual character.";
    }
    if (hasWereTrouble && werewolfCharacterName) {
      modifierInstruction += ` The 'Were-trouble' modifier is active: ${werewolfCharacterName} is a werewolf. During the day, they have a visible bite mark. At night, they transform into a dangerous werewolf that can infect others by biting them, turning them into werewolves as well. Integrate this transformation and potential infection into the plot.`;
    } else if (hasWereTrouble && !werewolfCharacterName) {
      modifierInstruction += ` The 'Were-trouble' modifier is active, but no suitable werewolf character was selected. This modifier will be ignored.`;
    }

    const modifiersForInstruction = selectedModifiers.filter(m => {
      // Filter out modifiers handled by specific logic below, including Swearing, as it's now persistent
      // Add 'Goopy', 'Genderbender', 'Soft Wenda', and 'Lazy Tunner' to the filter list as they are now handled by specific logic
      return m !== "Crazed Gunman" && m !== "Were-trouble" && m !== "Opposite" && m !== "School Play" && m !== "Helluva" && m !== "Gorefest" && m !== "Twist Ending" && m !== "Mutation" && m !== "Swearing" && m !== "Bizarre" && m !== "Musical" && m !== "Ruthless AI" && m !== "Goopy" && m !== "Genderbender" && m !== "Soft Wenda" && m !== "Lazy Tunner";
    });
    if (modifiersForInstruction.length > 0) {
      modifierInstruction += ` Incorporate the following general modifiers into the script: ${modifiersForInstruction.join(', ')}.`;
    }

    if (selectedModifiers.includes("Gorefest")) {
      // Updated Gorefest instruction
      modifierInstruction += " The 'Gorefest' modifier is active. The script MUST include significant blood, gore, character injury, torture, dismemberment, and explicit, brutal death. Do NOT shy away from depicting these scenes vividly and gruesomely. Characters can be seriously injured or killed in graphic ways.";
    }
    if (selectedModifiers.includes("Twist Ending")) {
      modifierInstruction += " The 'Twist Ending' modifier means the script must have a surprising and unexpected conclusion.";
    }
    if (hasMutation) { // Check for Mutation as it's now exclusive with Goopy
      modifierInstruction += " The 'Mutation' modifier means the setting should be polluted or dangerous, potentially causing characters to mutate. These mutations can become worse or stay the same.";
    }
    // Make swearing persistent for the entire script if selected
    if (hasSwearing) {
      modifierInstruction += " The 'Swearing' modifier is active. All characters should use actual profanity and strong language frequently and persistently throughout the ENTIRE script. Do not censor the words or use alternative phrasing. Integrate swearing naturally and consistently into their dialogue and reactions, regardless of their usual personality.";
    }
    if (selectedModifiers.includes("Bizarre")) {
      modifierInstruction += " The 'Bizarre' modifier means the script should be styled like an episode of JoJo's Bizarre Adventure, including dramatic poses, intense reactions, unique dialogue pacing, and over-the-top events, while still keeping the core plot.";
    }
    if (selectedModifiers.includes("Musical")) {
      modifierInstruction += " The 'Musical' modifier means characters may spontaneously break into song or musical numbers during the script.";
    }
    if (selectedModifiers.includes("Ruthless AI")) {
      modifierInstruction += " The 'Ruthless AI' modifier is active. Write the script in a darker, more violent, and unpredictable tone, allowing for harsher plot points or character actions than usual.";
    }
    // New Goopy modifier instruction
    if (hasGoopy) {
      modifierInstruction += " The 'Goopy' modifier is active: The setting for the entire script MUST be the abandoned, dangerous, and biologically hazardous laboratory from the game CHANGED. The environment should be filled with various goo-like substances, latex creatures, and other unsettling scientific elements characteristic of that game. Characters can get infected and turn into these creatures if they step in the goo, are attacked by the creatures, or through various other methods of exposure to the hazardous environment. Describe the setting and atmosphere vividly to reflect this. Characters might encounter the latex creatures, and the plot should reflect the dangers and mystery of this specific laboratory, including the risk of transformation.";
    }

    const hasOpposite = selectedModifiers.includes("Opposite");
    let oppositeInstruction = "";
    if (hasOpposite) {
      oppositeInstruction = " The 'Opposite' modifier is active: Invert the personalities, typical behaviors, and relationships of all selected characters for this episode. For example, if a character is usually shy, make them outgoing; if they hate another character, make them friends, and vice versa. Apply this inversion consistently throughout the script.";
    }

    let schoolPlayInstruction = "";
    if (hasSchoolPlay) { 
      const selectedInanimateCharacters = checkedCharacters.filter(name => inanimateCharacters.has(name));
      let decorationInstruction = "";
      if (selectedInanimateCharacters.length > 0) {
        decorationInstruction = ` Note that the following selected characters are inanimate and should be treated as stage decorations or background elements in the school play, not as active characters with dialogue or movement: ${selectedInanimateCharacters.join(', ')}.`;
      }
      schoolPlayInstruction = ` The 'School Play' modifier is active: Style the script like a script for a school play. This includes using simplified language, clear and sometimes overly-explicit stage directions (e.g., [Character Name] ENTERS LEFT, [Character Name] EXITS RIGHT), and basic scene changes. Keep the tone generally straightforward, like something children might perform. Scene descriptions should be simple and functional.${decorationInstruction}`;
    }

    let helluvaInstruction = "";
    if (hasHelluva) { 
      // Make Helluva swearing persistent for the entire script
      helluvaInstruction = " The 'Helluva' modifier is active: Style the script like an episode of Hazbin Hotel or Helluva Boss. This includes a comedic tone, potentially dark humor, irreverent situations, frequent, unfiltered, and strong swearing from ALL characters (regardless of their normal personality), and inappropriate jokes. Do not shy away from profanity; use it liberally and consistently from all characters throughout the ENTIRE script.";
    }

    let genderbenderInstruction = "";
    if (hasGenderbender) {
        genderbenderInstruction = " The 'Genderbender' modifier is active: For all selected characters, swap their apparent gender. If a character is typically male, portray them as female, and vice versa. For characters with unspecified or ambiguous genders (e.g., 'it/its' or 'they/them' pronouns), keep their gender identity the same but make their mannerisms, speech, or appearance slightly more feminine. Ensure this gender swap affects their interactions and dialogue appropriately without changing their core personality or relationships, unless implied by the gender swap itself (e.g., a typically masculine character acting more feminine, or a feminine character acting more masculine after the swap).";
    }

    let softWendaInstruction = "";
    if (hasSoftWenda && checkedCharacters.includes("Wenda")) {
      softWendaInstruction = " The 'Soft Wenda' modifier is active: Wenda's personality is COMPLETELY disregarded from her description. Instead, she is a sweet, cuddly, and affectionate character, acting very soft and gentle in all interactions. Do not include her usual 'rude and arrogant' traits.";
    }

    let lazyTunnerInstruction = "";
    if (hasLazyTunner && checkedCharacters.includes("Tunner")) {
      lazyTunnerInstruction = " The 'Lazy Tunner' modifier is active: Tunner's personality is COMPLETELY disregarded from his description. Instead, he is a very lazy and irresponsible sheriff who usually sleeps, even when danger is present. He should be depicted as constantly napping or trying to avoid work, acting completely unlike a stereotypical sheriff.";
    }

    if (!prompt) {
      outputDiv.textContent = 'Please enter a prompt.';
      return;
    }

    if (checkedCharacters.length < 2) {
      outputDiv.textContent = 'Please select at least two or more characters.';
      return;
    }

    outputDiv.textContent = 'Generating...';

    const selectedCharacterDescriptions = selectedCharactersData.map(character => {
      // If Soft Wenda is active, override Wenda's description
      if (hasSoftWenda && character.name === "Wenda") {
        return `Wenda: A sweet, cuddly, and affectionate character, acting very soft and gentle in all interactions. (she/her)`;
      }
      // If Lazy Tunner is active, override Tunner's description
      if (hasLazyTunner && character.name === "Tunner") {
        return `Tunner: A very lazy and irresponsible sheriff who usually sleeps, even when danger is present. He constantly naps or tries to avoid work, acting completely unlike a stereotypical sheriff. (he/him)`;
      }
      return `${character.name}: ${character.description}`;
    }).join('; '); // Use semicolon to separate descriptions for clarity

    let selectedCharacterRelationships = "";
    const allCharacterMap = new Map(allCharacters.map(char => [char.name, char.description]));
    const selectedCharacterNamesSet = new Set(checkedCharacters);

    for (const char1Name of checkedCharacters) {
      const description = allCharacterMap.get(char1Name);
      if (description) { 
        // Check for relationships with other *selected* characters within their description
        for (const char2Name of checkedCharacters) { // Iterate only through selected characters
          if (char1Name !== char2Name && description.includes(char2Name)) {
            selectedCharacterRelationships += `${char1Name}'s description mentions ${char2Name}. `;
          }
        }
      }
    }

    const selectedAllCapsCharacters = checkedCharacters.filter(name => allCapsCharacters.has(name));
    let allCapsInstruction = "";
    if (selectedAllCapsCharacters.length > 0) {
      allCapsInstruction = ` IMPORTANT: The following selected characters MUST speak in ALL CAPS throughout the script, unless a modifier (like 'Opposite' or 'School Play') or the user's prompt explicitly requires otherwise: ${selectedAllCapsCharacters.join(', ')}.`;
    }

    const systemMessage = `You are a script writer for an episode. Your primary goal is to write a coherent and engaging script based on the user's prompt, incorporating the selected characters and modifiers. Write a script including scene headings, character names, and dialog. Ensure the plot and character interactions make sense within the context of the characters' personalities and descriptions, and the user's prompt. Aim for around ${wordCountRange} words. The script should be formatted for easy reading, minimize the use of asterisks or other distracting characters and focus on clean presentation. Avoid using HTML tags like <center> or other formatting tags. Get straight to the script without including extra stuff like the episode's title and setting description. Divide the script into distinct scenes with clear, descriptive scene headings.
    
    The following characters MUST appear in the script. Use their names exactly as spelled here: ${checkedCharacters.join(', ')}. You MUST NOT include any other characters in the script, unless the user's prompt explicitly requests additional generic characters (e.g., 'a crowd of civilians', 'some background scientists'). If the user's prompt does not specify additional generic characters, DO NOT invent or include any characters beyond the selected ones. Even if a character is mentioned in the description of a selected character, DO NOT include them in the script unless they are also one of the required characters listed above or explicitly requested as a generic background element in the prompt.
    
    Use the provided descriptions as a strong guide for character personalities, typical behaviors, and relationships. For characters with multiple traits, prioritize their most prominent or frequently mentioned traits in dialogue and actions, but feel free to incorporate other, less prominent traits in specific scenarios or for comedic effect, ensuring the character remains consistent overall. Highlight key traits from their descriptions where relevant to the plot.
    
    Here are the descriptions for the characters involved: ${selectedCharacterDescriptions}.
    
    Here are notable relationships between selected characters based on their descriptions: ${selectedCharacterRelationships.trim() || 'None mentioned.'}
    
    Additional Instructions and Modifiers to incorporate:
    ${allCapsInstruction}${modifierInstruction}${oppositeInstruction}${schoolPlayInstruction}${helluvaInstruction}${genderbenderInstruction}${softWendaInstruction}${lazyTunnerInstruction}
    
    Begin the script now:`;

    try {
      const response = await websim.chat.completions.create({
        messages: [{
          role: "system",
          content: systemMessage,
        }, {
          role: "user",
          content: prompt,
        }, ],
      })
      const data = response.content;

      if (data) {
        outputDiv.innerHTML = data;
      } else {
        outputDiv.textContent = 'Error generating script. Please try again.';
      }
    } catch (error) {
      console.error('Error:', error);
      outputDiv.textContent = 'An error occurred. Please try again.';
    }
  });
}