import {
  getSelectedCharactersWithDescriptions,
  inanimateCharacters,
  allCapsCharacters,
} from './characterHandler.js';
import {
  getSelectedModifiers
} from './modifierHandler.js';
import { generateSystemMessage } from './systemMessageGenerator.js';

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
    const maxWordCount = 40000;
    // Adjust targetWordCount calculation to scale more aggressively towards max
    // The previous prompt had the slider maxed at 50, now the max is 40000, so sliderValue needs to be divided by 400 to scale from 0-100 instead of 0-40000.
    // Ensure that the base multiplier for `sliderValue` is 100 to account for the range of the slider itself (0-100), not the arbitrary max_tokens it aims for.
    // To fix this, we should interpret the sliderValue as a percentage (0-100) of the full range (0-40000).
    const targetWordCount = minWordCount + (maxWordCount - minWordCount) * (sliderValue / 40000); // Changed to divide by slider max (40000)
    const rangeDelta = 1000; // Increased range delta for more flexibility to meet the target
    const lowerBound = Math.max(minWordCount, targetWordCount - rangeDelta);
    const upperBound = Math.min(maxWordCount, targetWordCount + rangeDelta);
    const wordCountRange = `${Math.round(lowerBound)}-${Math.round(upperBound)}`;

    const selectedModifiers = getSelectedModifiers();

    const hasHelluva = selectedModifiers.includes("Helluva");
    const hasSchoolPlay = selectedModifiers.includes("School Play");
    const hasGoopy = selectedModifiers.includes("Goopy");
    const hasMutation = selectedModifiers.includes("Mutation");
    const hasCrazedGunman = selectedModifiers.includes("Crazed Gunman");
    const hasTunnerSelected = checkedCharacters.includes("Tunner");
    const hasSoftWenda = selectedModifiers.includes("Soft Wenda");
    const hasLazyTunner = selectedModifiers.includes("Lazy Tunner");
    const hasWereTrouble = selectedModifiers.includes("Were-trouble");
    const hasAdamSandler = selectedModifiers.includes("Adam Sandler Movie");
    const hasBadAI = selectedModifiers.includes("Bad AI");
    const hasGrayWorld = selectedModifiers.includes("Gray World"); // New modifier check
    const hasIntestineBombs = selectedModifiers.includes("Intestine Bombs"); // New modifier check
    const hasFreshCut = selectedModifiers.includes("Fresh Cut"); // New modifier check
    const hasMortuusVivus = selectedModifiers.includes("Mortuus Vivus"); // New modifier check
    const hasDeSlangified = selectedModifiers.includes("De-Slangified"); // New modifier check
    const hasOops = selectedModifiers.includes("Oops"); // New modifier check
    const hasWhatWeBehold = selectedModifiers.includes("What We Behold"); // New modifier check
    const hasX2 = selectedModifiers.includes("x2"); // New modifier check

    if (hasHelluva && hasSchoolPlay) {
      outputDiv.textContent = 'The "Helluva" and "School Play" modifiers cannot be used together. Please deselect one of them.';
      return;
    }

    if (hasGoopy && hasMutation) {
      outputDiv.textContent = 'The "Goopy" and "Mutation" modifiers cannot be used together. Please deselect one of them.';
      return;
    }

    if (hasCrazedGunman && !hasTunnerSelected) {
      outputDiv.textContent = 'The "Crazed Gunman" modifier requires "Tunner" to be selected. Please select Tunner or uncheck the modifier.';
      return;
    }

    if (hasSoftWenda && !checkedCharacters.includes("Wenda")) {
      outputDiv.textContent = 'The "Soft Wenda" modifier requires "Wenda" to be selected. Please select Wenda or uncheck the modifier.';
      return;
    }

    if (hasLazyTunner && !hasTunnerSelected) {
      outputDiv.textContent = 'The "Lazy Tunner" modifier requires "Tunner" to be selected. Please select Tunner or uncheck the modifier.';
      return;
    }

    if (hasMortuusVivus && !checkedCharacters.includes("Jevin")) {
        outputDiv.textContent = 'The "Mortuus Vivus" modifier requires "Jevin" to be selected. Please select Jevin or uncheck the modifier.';
        return;
    }

    if (hasDeSlangified && !checkedCharacters.includes("Oren")) {
        outputDiv.textContent = 'The "De-Slangified" modifier requires "Oren" to be selected. Please select Oren or uncheck the modifier.';
        return;
    }

    // New modifier check for "Oops"
    if (hasOops && !checkedCharacters.includes("Brud")) {
        outputDiv.textContent = 'The "Oops" modifier requires "Brud" to be selected. Please select Brud or uncheck the modifier.';
        return;
    }
    
    // New modifier check for "What We Behold"
    if (hasWhatWeBehold && !selectedModifiers.includes("Gorefest")) {
        outputDiv.textContent = 'The "What We Behold" modifier requires "Gorefest" to be enabled. Please enable Gorefest or uncheck "What We Behold".';
        return;
    }

    // x2 modifier check
    if (hasX2) {
      const otherModifiers = selectedModifiers.filter(mod => mod !== "x2");
      const characterSpecificModifiers = ["Crazed Gunman", "Soft Wenda", "Lazy Tunner", "Mortuus Vivus", "De-Slangified", "Oops"];
      const applicableModifiers = otherModifiers.filter(mod => !characterSpecificModifiers.includes(mod));

      if (applicableModifiers.length === 0) {
        outputDiv.textContent = 'The "x2" modifier requires at least one other non-character-specific modifier to be enabled. Please select another general modifier or uncheck "x2".';
        return;
      }
    }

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

    if (!prompt) {
      outputDiv.textContent = 'Please enter a prompt.';
      return;
    }

    if (checkedCharacters.length < 2) {
      outputDiv.textContent = 'Please select at least two or more characters.';
      return;
    }

    outputDiv.textContent = 'Generating...';

    const systemMessage = generateSystemMessage(
      checkedCharacters,
      selectedCharactersData,
      selectedModifiers,
      wordCountRange,
      werewolfCharacterName,
      inanimateCharacters,
      allCapsCharacters,
      hasBadAI,
      hasIntestineBombs,
      hasFreshCut, // Pass the new modifier state
      hasMortuusVivus, // Pass the new modifier state
      hasDeSlangified, // Pass the new modifier state
      hasOops, // Pass the new modifier state
      hasWhatWeBehold, // Pass the new modifier state
      hasX2, // Pass the new modifier state
    );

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