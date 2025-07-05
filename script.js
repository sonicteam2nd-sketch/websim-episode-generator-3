import {
  renderCharacters,
  unlockedVaultCharacterIds,
  unlockVaultCharacter,
  allCharactersData,
  addCustomCharacter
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
  setupModifiers
} from './modifierHandler.js';
import { setupGenerator } from './generatorHandler.js';
// Import the modifiers array (though not directly used here, it's good for consistency if needed later)
import { modifiers } from './modifierList.js';

document.addEventListener('DOMContentLoaded', () => {
  const promptInput = document.getElementById('prompt');
  const generateButton = document.getElementById('generate');
  const outputDiv = document.getElementById('output');
  const lengthSlider = document.getElementById('length-slider');
  const selectAllButton = document.getElementById('select-all-characters');
  const mainTitle = document.getElementById('main-title'); 
  const wordCountDisplay = document.getElementById('word-count-display'); // Get the word count display element

  const createCharacterButton = document.getElementById('create-character-button');
  const createCharacterOverlay = document.getElementById('create-character-overlay');
  const closeCreateCharacterButton = document.getElementById('close-create-character');
  const newCharacterForm = document.getElementById('new-character-form');
  const createCharacterMessage = document.getElementById('create-character-message');

  // Initial display of word count based on slider's default value
  const minWordCount = 800;
  const maxWordCount = 40000;
  const initialSliderValue = parseInt(lengthSlider.value, 10);
  const initialTargetWordCount = Math.round(minWordCount + (maxWordCount - minWordCount) * (initialSliderValue / 40000));
  wordCountDisplay.textContent = `(${initialTargetWordCount} Words)`;

  renderCharacters(); 
  setupDarkMode();
  setupInstructions();
  setupVault();
  setupModifiers(); // This will now dynamically load modifiers

  setupGenerator(promptInput, generateButton, outputDiv, lengthSlider); 

  // Add event listener to update word count display when slider moves
  lengthSlider.addEventListener('input', () => {
    const sliderValue = parseInt(lengthSlider.value, 10);
    const targetWordCount = Math.round(minWordCount + (maxWordCount - minWordCount) * (sliderValue / 40000));
    wordCountDisplay.textContent = `(${targetWordCount} Words)`;
  });

  selectAllButton.addEventListener('click', () => {
      const allCharacterCheckboxes = document.querySelectorAll('input[name="character"]');
      allCharacterCheckboxes.forEach(checkbox => {
          const characterContainer = checkbox.closest('.character-item-container');
          const characterId = checkbox.id; 

          const isVault = characterContainer.dataset.isVault === 'true';
          const isUnlocked = unlockedVaultCharacterIds.has(characterId);
          const isCustom = characterContainer.dataset.isCustom === 'true'; // Check if it's a custom character

          // Select if visible AND (not vault OR (vault AND unlocked)) OR is custom
          if (characterContainer.style.display !== 'none' && (!isVault || (isVault && isUnlocked) || isCustom)) {
              checkbox.checked = true;
          } else if (isVault && !isUnlocked) {
              checkbox.checked = false;
          }
      });
  });

  let pPressCount = 0;
  mainTitle.addEventListener('click', (event) => {
    if (event.target.textContent.startsWith('S')) { 
      pPressCount++;
      if (pPressCount >= 3) {
        let unlockedCount = 0;
        allCharactersData.forEach(char => {
          if (char.isVault) {
            if (unlockVaultCharacter(char.id)) { 
              unlockedCount++;
            }
          }
        });
        if (unlockedCount > 0) {
          alert(`Unlocked ${unlockedCount} new vault characters!`);
        } else {
          alert('All vault characters were already unlocked!');
        }
        pPressCount = 0; 
      }
    } else {
      pPressCount = 0; 
    }
  });

  // Create Character functionality
  createCharacterButton.addEventListener('click', () => {
    createCharacterOverlay.style.display = 'flex';
    newCharacterForm.reset(); // Clear form on open
    createCharacterMessage.textContent = ''; // Clear message
  });

  closeCreateCharacterButton.addEventListener('click', () => {
    createCharacterOverlay.style.display = 'none';
  });

  createCharacterOverlay.addEventListener('click', (event) => {
    if (event.target === createCharacterOverlay) {
      createCharacterOverlay.style.display = 'none';
    }
  });

  newCharacterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('new-character-name').value.trim();
    const description = document.getElementById('new-character-description').value.trim();
    const pronouns = document.getElementById('new-character-pronouns').value.trim();

    if (name && description && pronouns) {
      const result = addCustomCharacter(name, description, pronouns);
      createCharacterMessage.textContent = result.message;
      if (result.success) {
        newCharacterForm.reset(); // Clear the form on success
      }
    } else {
      createCharacterMessage.textContent = 'Please fill in all fields.';
      createCharacterMessage.style.color = 'red';
    }
  });
});