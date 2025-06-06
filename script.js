import mainCharacters from 'mainCharacters';
import otherCharacters from 'otherCharacters';
import katsCharacters from 'katsCharacters';
import { renderCharacters, getSelectedCharactersWithDescriptions } from './characterHandler.js';
import { setupDarkMode } from './darkMode.js';
import { setupInstructions } from './instructions.js';

document.addEventListener('DOMContentLoaded', () => {
  const promptInput = document.getElementById('prompt');
  const generateButton = document.getElementById('generate');
  const outputDiv = document.getElementById('output');
  const lengthSlider = document.getElementById('length-slider');

  renderCharacters([...mainCharacters, ...otherCharacters, ...katsCharacters]);
  setupDarkMode();
  setupInstructions();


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
    const allCharacterMap = new Map([...mainCharacters, ...otherCharacters, ...katsCharacters].map(char => [char.name, char.description]));
    const selectedCharacterNamesSet = new Set(checkedCharacters);

    for (const char1Name of checkedCharacters) {
        const description = allCharacterMap.get(char1Name);
        // Check against *all* known character names, but only add relationship if the mentioned character is *also* selected
        for (const char2Name of allCharacterMap.keys()) {
             if (char1Name !== char2Name && description.includes(char2Name) && selectedCharacterNamesSet.has(char2Name)) {
                selectedCharacterRelationships += `${char1Name}'s description mentions ${char2Name}. `;
            }
        }
    }


    try {
      const response = await websim.chat.completions.create({
        messages: [
          {
            role: "system",
            content: `You are a script writer for an episode of Sprunki. Write a script including scene headings, character names, and dialog. Ensure the plot and character interactions are coherent and make sense within the context of the characters' personalities and descriptions, and the user's prompt. Aim for around ${wordCountRange} words. The script should be formatted for easy reading, minimize the use of asterisks or other distracting characters and focus on clean presentation. Avoid using HTML tags like <center> or other formatting tags. Get straight to the script without including extra stuff like the episode's title and setting description. Divide the script into distinct scenes with scene headings. The following characters MUST appear in the script. Use their names exactly as spelled here: ${checkedCharacters.join(', ')}. You MUST NOT include any other characters in the script. Even if a character is mentioned in the description of a selected character, DO NOT include them in the script unless they are also one of the required characters listed above. Make sure to capture each character's unique personality based on the following descriptions. Here are the descriptions for the characters involved: ${selectedCharacterDescriptions}. ${selectedCharacterRelationships.trim()}`,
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