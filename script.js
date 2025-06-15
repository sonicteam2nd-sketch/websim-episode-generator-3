import mainCharacters from 'mainCharacters';
import otherCharacters from 'otherCharacters';
import katsCharacters from 'katsCharacters';
import {
  renderCharacters,
  getSelectedCharactersWithDescriptions,
  allCharacters,
  unlockedVaultCharacterIds, // Import the set of unlocked vault characters
} from './characterHandler.js';
import {
  setupDarkMode
} from './darkMode.js';
import {
  setupInstructions
} from './instructions.js';
import {
  setupVault
} from './vaultHandler.js';
import {
  setupModifiers,
  getSelectedModifiers
} from './modifierHandler.js';

// List of characters considered 'inanimate' or non-interactive for certain modifiers
const inanimateCharacters = new Set([
    "Mr. Sun",
    "Mr. Tree",
    "Fun Bot", // Machine
    "Mr. Fun Computer", // Computer/Machine
    "Voided Creature", // Pixel mass
    "Lihyty", // Machine
    "Geo", // Object without face/speech
    "A Flower", // Plant/Object
    "Lobotomy Man", // Figure that just appears
    "GGGreg", // Realistic figure that just stares
    "Grassbrick", // Made of bricks, can't move
    "Delicious Pie", // Object
     "Imperfect Clone", // Always hangs, doesn't interact much
     "Subject 101" // Suffering husk, unlikely to interact
]);

// List of characters whose descriptions indicate they speak in ALL CAPS
const allCapsCharacters = new Set([
    "ACID",
    "OWAKCX",
    "Draker",
]);

document.addEventListener('DOMContentLoaded', () => {
  const promptInput = document.getElementById('prompt');
  const generateButton = document.getElementById('generate');
  const outputDiv = document.getElementById('output');
  const lengthSlider = document.getElementById('length-slider');
  const selectAllButton = document.getElementById('select-all-characters'); // Get the new button

  // Initial render of characters (renderCharacters now handles vault unlock state)
  renderCharacters();
  setupDarkMode();
  setupInstructions();
  setupVault();
  setupModifiers();

  // Add event listener for the new button
  selectAllButton.addEventListener('click', () => {
      const allCharacterCheckboxes = document.querySelectorAll('input[name="character"]');
      allCharacterCheckboxes.forEach(checkbox => {
          const characterContainer = checkbox.closest('.character-item-container');
          const characterId = checkbox.id; // Get the character ID from the checkbox element

          // Check if the character container is visible and if it's NOT a locked vault character
          // We can check if it's a vault character and *not* in the unlocked set
          const isVault = characterContainer.dataset.isVault === 'true';
          const isUnlocked = unlockedVaultCharacterIds.has(characterId); // Check against the imported set

          if (characterContainer.style.display !== 'none' && (!isVault || (isVault && isUnlocked))) {
              checkbox.checked = true;
          } else if (isVault && !isUnlocked) {
              // This is a locked vault character, explicitly ensure it's unchecked
              checkbox.checked = false;
          }
          // If display is 'none', it's hidden by search, so we don't change its state.
      });
  });

  generateButton.addEventListener('click', async () => {
    const prompt = promptInput.value;
    const selectedCharactersData = getSelectedCharactersWithDescriptions();
    const checkedCharacters = selectedCharactersData.map(char => char.name);
    const sliderValue = parseInt(lengthSlider.value, 10);

    const minWordCount = 800;
    const maxWordCount = 4000;
    const targetWordCount = minWordCount + (maxWordCount - minWordCount) * (sliderValue / 100);

    const rangeDelta = 200;
    const lowerBound = Math.max(minWordCount, targetWordCount - rangeDelta);
    const upperBound = Math.min(maxWordCount, targetWordCount + rangeDelta);

    const wordCountRange = `${Math.round(lowerBound)}-${Math.round(upperBound)}`;

    // Get selected modifiers using the new function
    const selectedModifiers = getSelectedModifiers();

    // --- Modifier Conflict Check: Helluva and School Play ---
    const hasHelluva = selectedModifiers.includes("Helluva");
    const hasSchoolPlay = selectedModifiers.includes("School Play");

    if (hasHelluva && hasSchoolPlay) {
        outputDiv.textContent = 'The "Helluva" and "School Play" modifiers cannot be used together. Please deselect one of them.';
        return; // Stop generation if conflict exists
    }
    // --------------------------------------------------------


    // --- Modifier Check: Crazed Gunman requires Tunner ---
    const hasCrazedGunman = selectedModifiers.includes("Crazed Gunman");
    const hasTunnerSelected = checkedCharacters.includes("Tunner");

    if (hasCrazedGunman && !hasTunnerSelected) {
        outputDiv.textContent = 'The "Crazed Gunman" modifier requires "Tunner" to be selected. Please select Tunner or uncheck the modifier.';
        return; // Stop generation if requirement not met
    }
    // -------------------------------------------------------

    // --- Modifier Logic: Were-trouble ---
    const hasWereTrouble = selectedModifiers.includes("Were-trouble");
    let werewolfCharacterName = null;

    if (hasWereTrouble) {
        // Filter out characters immune to Were-trouble from the selected list
        const nonImmuneSelectedCharacters = checkedCharacters.filter(name => !inanimateCharacters.has(name)); // Use inanimateCharacters set

        // 1. Check if a specific non-immune selected character is mentioned in the prompt
        const promptLower = prompt.toLowerCase();
        for (const charName of nonImmuneSelectedCharacters) {
            // Simple check for the character name in the prompt
            if (promptLower.includes(charName.toLowerCase())) {
                werewolfCharacterName = charName;
                break; // Found the character mentioned in the prompt, use this one
            }
        }

        // 2. If no specific character was found in the prompt, choose a random one
        if (!werewolfCharacterName && nonImmuneSelectedCharacters.length > 0) {
            const randomIndex = Math.floor(Math.random() * nonImmuneSelectedCharacters.length);
            werewolfCharacterName = nonImmuneSelectedCharacters[randomIndex];
        } else if (!werewolfCharacterName && nonImmuneSelectedCharacters.length === 0) {
             // If Were-trouble is selected but only immune characters are present
             outputDiv.textContent = 'The "Were-trouble" modifier is selected, but none of the selected characters can become a werewolf. Please select other characters or uncheck the modifier.';
             return; // Stop generation if requirement not met
        }
    }
    // --------------------------------------

     // --- Modifier Logic: Opposite ---
     const hasOpposite = selectedModifiers.includes("Opposite");
     let oppositeInstruction = "";
     if (hasOpposite) {
         oppositeInstruction = " The 'Opposite' modifier is active: Invert the personalities, typical behaviors, and relationships of all selected characters for this episode. For example, if a character is usually shy, make them outgoing; if they hate another character, make them friends, and vice versa. Apply this inversion consistently throughout the script.";
     }
     // --------------------------------

     // --- Modifier Logic: School Play ---
     // This logic is now conditional based on the Helluva modifier check above
     let schoolPlayInstruction = "";
     if (hasSchoolPlay) { // Only apply if School Play is selected and not in conflict with Helluva
         // Identify selected inanimate characters for the school play context
         const selectedInanimateCharacters = checkedCharacters.filter(name => inanimateCharacters.has(name));
         let decorationInstruction = "";
         if (selectedInanimateCharacters.length > 0) {
             decorationInstruction = ` Note that the following selected characters are inanimate and should be treated as stage decorations or background elements in the school play, not as active characters with dialogue or movement: ${selectedInanimateCharacters.join(', ')}.`;
         }
         schoolPlayInstruction = ` The 'School Play' modifier is active: Style the script like a script for a school play. This includes using simplified language, clear and sometimes overly-explicit stage directions (e.g., [Character Name] ENTERS LEFT, [Character Name] EXITS RIGHT), and basic scene changes. Keep the tone generally straightforward, like something children might perform. Scene descriptions should be simple and functional.${decorationInstruction}`;
     }
     // ----------------------------------


    // --- Modifier Logic: Helluva ---
    // This logic is now conditional based on the conflict check above
    let helluvaInstruction = "";
    if (hasHelluva) { // Only apply if Helluva is selected and not in conflict with School Play
        // Note: The swearing aspect is covered by the main 'Swearing' instruction, which is also included.
        helluvaInstruction = " The 'Helluva' modifier is active: Style the script like an episode of Hazbin Hotel or Helluva Boss. This includes a comedic tone, potentially dark humor, irreverent situations, and frequent, unfiltered swearing (as reinforced by the 'Swearing' modifier instruction). Incorporate over-the-top reactions and dialogue common in these shows.";
    }
    // -------------------------------


    let modifierInstruction = "";
    if (selectedModifiers.length > 0) {
        // Filter out Crazed Gunman, Opposite, School Play, and Helluva for the main instruction list as they have specific instructions
        const modifiersForInstruction = selectedModifiers.filter(m => {
             if (m === "Crazed Gunman" && !hasTunnerSelected) return false; // Remove if Tunner not selected
             if (m === "Opposite") return false; // Opposite instruction is handled separately below
             if (m === "School Play") return false; // School Play instruction is handled separately below
             if (m === "Helluva") return false; // Helluva instruction is handled separately below
             return true;
        });

        if (modifiersForInstruction.length > 0) {
             modifierInstruction = ` Incorporate the following modifiers into the script: ${modifiersForInstruction.join(', ')}.`;
        }

        // Add specific instructions based on modifiers (handled separately for clarity and order)
        if (selectedModifiers.includes("Gorefest")) {
             modifierInstruction += " The 'Gorefest' modifier means the script should include significant blood, gore, character injury, and potentially death.";
        }
         if (selectedModifiers.includes("Twist Ending")) {
             modifierInstruction += " The 'Twist Ending' modifier means the script must have a surprising and unexpected conclusion.";
        }
         if (selectedModifiers.includes("Mutation")) {
             modifierInstruction += " The 'Mutation' modifier means the setting should be polluted or dangerous, potentially causing characters to mutate. These mutations can become worse or stay the same.";
        }
         if (selectedModifiers.includes("Swearing")) {
             // Updated instruction for unfiltered swearing
             modifierInstruction += " The 'Swearing' modifier is active. Characters are strongly encouraged to use actual profanity and strong language, including common swear words, throughout the script. Do not censor the words or use alternative phrasing. Integrate swearing naturally into their dialogue and reactions frequently.";
        }
         if (selectedModifiers.includes("Bizarre")) {
             modifierInstruction += " The 'Bizarre' modifier means the script should be styled like an episode of JoJo's Bizarre Adventure, including dramatic poses, intense reactions, unique dialogue pacing, and over-the-top events, while still keeping the core plot.";
        }
        if (selectedModifiers.includes("Musical")) {
            modifierInstruction += " The 'Musical' modifier means characters may spontaneously break into song or musical numbers during the script.";
        }
        // Add specific instruction for Crazed Gunman *only if both modifier and Tunner are selected*
        if (hasCrazedGunman && hasTunnerSelected) {
             modifierInstruction += " The 'Crazed Gunman' modifier is active: Tunner should go completely insane and shoot wildly at anything, acting very unlike his usual character.";
        }
         // Add specific instruction for Were-trouble *if active* and a werewolf character was determined
        if (hasWereTrouble && werewolfCharacterName) {
             modifierInstruction += ` The 'Were-trouble' modifier is active: ${werewolfCharacterName} is a werewolf. During the day, they have a visible bite mark. At night, they transform into a dangerous werewolf that can infect others by biting them. Integrate this transformation and potential infection into the plot.`;
        } else if (hasWereTrouble && !werewolfCharacterName) {
             // This case should ideally not be hit due to the check above, but as a fallback:
             modifierInstruction += ` The 'Were-trouble' modifier is active, but no suitable werewolf character was selected. This modifier will be ignored.`;
        }
        // Add specific instruction for Ruthless AI
         if (selectedModifiers.includes("Ruthless AI")) {
             modifierInstruction += " The 'Ruthless AI' modifier is active. Write the script in a darker, more violent, and unpredictable tone, allowing for harsher plot points or character actions than usual.";
         }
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
      return `${character.name}: ${character.description}`;
    }).join(', ');

    // Reconstruct relationships string based *only* on selected characters
    let selectedCharacterRelationships = "";
    // Use the imported allCharacters array for the map
    const allCharacterMap = new Map(allCharacters.map(char => [char.name, char.description]));
    const selectedCharacterNamesSet = new Set(checkedCharacters);

    for (const char1Name of checkedCharacters) {
      const description = allCharacterMap.get(char1Name);
      if (description) { // Ensure description exists
        // Check against *all* known character names, but only add relationship if the mentioned character is *also* selected
        for (const char2Name of allCharacterMap.keys()) {
          if (char1Name !== char2Name && description.includes(char2Name) && selectedCharacterNamesSet.has(char2Name)) {
            selectedCharacterRelationships += `${char1Name}'s description mentions ${char2Name}. `;
          }
        }
      }
    }

    // Explicit instruction for ALL CAPS characters
    const selectedAllCapsCharacters = checkedCharacters.filter(name => allCapsCharacters.has(name));
    let allCapsInstruction = "";
    if (selectedAllCapsCharacters.length > 0) {
        allCapsInstruction = ` IMPORTANT: The following selected characters MUST speak in ALL CAPS throughout the script, unless a modifier (like 'Opposite' or 'School Play') or the user's prompt explicitly requires otherwise: ${selectedAllCapsCharacters.join(', ')}.`;
    }

    try {
      const response = await websim.chat.completions.create({
        messages: [
          {
            role: "system",
            content: `You are a script writer for an episode of Sprunki. Your primary goal is to write a coherent and engaging script based on the user's prompt, incorporating the selected characters and modifiers. Write a script including scene headings, character names, and dialog. Ensure the plot and character interactions make sense within the context of the characters' personalities and descriptions, and the user's prompt. Aim for around ${wordCountRange} words. The script should be formatted for easy reading, minimize the use of asterisks or other distracting characters and focus on clean presentation. Avoid using HTML tags like <center> or other formatting tags. Get straight to the script without including extra stuff like the episode's title and setting description. Divide the script into distinct scenes with scene headings. The following characters MUST appear in the script. Use their names exactly as spelled here: ${checkedCharacters.join(', ')}. You MUST NOT include any other characters in the script. Even if a character is mentioned in the description of a selected character, DO NOT include them in the script unless they are also one of the required characters listed above. Use the provided descriptions as a guide for character personalities, but allow for some narrative flexibility and don't feel obligated to highlight every single trait in every scene. Focus on capturing their general essence while telling an engaging story.${allCapsInstruction} Here are the descriptions for the characters involved: ${selectedCharacterDescriptions}. ${selectedCharacterRelationships.trim()}${modifierInstruction}${oppositeInstruction}${schoolPlayInstruction}${helluvaInstruction}`,
          },
          {
            role: "user",
            content: prompt,
          },
        ],
      })
      const data = response.content;

      if (data) {
        outputDiv.textContent = data;
      } else {
        outputDiv.textContent = 'Error generating script. Please try again.';
      }
    } catch (error) {
      console.error('Error:', error);
      outputDiv.textContent = 'An error occurred. Please try again.';
    }
  });
});