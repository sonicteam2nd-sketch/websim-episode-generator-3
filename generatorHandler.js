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
    const targetWordCount = minWordCount + (maxWordCount - minWordCount) * (sliderValue / 100);
    const rangeDelta = 500; // Increased range delta for more flexibility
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