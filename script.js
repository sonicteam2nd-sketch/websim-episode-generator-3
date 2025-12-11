import {
  renderCharacters,
  unlockedVaultCharacterIds,
  unlockVaultCharacter,
  allCharactersData,
  addCustomCharacter, // Import new custom character functions
  removeSelectedCustomCharacters // Import new custom character functions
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
import { setupGenerator, setupSaveScript } from './generatorHandler.js';
import { setupOtherProjects } from './otherProjectsHandler.js'; // Import the new handler
// Import the modifiers array (though not directly used here, it's good for consistency if needed later)
import { modifiers } from './modifierList.js';
import { setupStoryModeToggle } from './storyModeHandler.js'; // NEW IMPORT

document.addEventListener('DOMContentLoaded', () => {
  const promptInput = document.getElementById('prompt');
  const generateButton = document.getElementById('generate');
  const outputDiv = document.getElementById('output');
  const lengthSlider = document.getElementById('length-slider');
  const selectAllButton = document.getElementById('select-all-characters');
  const mainTitle = document.getElementById('main-title'); 
  const wordCountDisplay = document.getElementById('word-count-display'); // Get the word count display element
  const saveScriptButton = document.getElementById('save-script'); // Get the new save button
  const loadingOverlay = document.getElementById('loading-overlay'); // Get the loading overlay element

  // Custom character elements
  const customCharacterNameInput = document.getElementById('custom-character-name');
  const customCharacterDescriptionInput = document.getElementById('custom-character-description');
  const addCustomCharacterButton = document.getElementById('add-custom-character');
  const removeSelectedCustomCharactersButton = document.getElementById('remove-selected-custom-characters');
  
  // NEW: Manual length input
  const manualLengthInput = document.getElementById('manual-length-input');

  // Constants for length calculation
  const minWordCount = 50000;
  const maxWordCount = 800000;
  const sliderMax = 100;
  const range = maxWordCount - minWordCount;

  /**
   * Calculates the target word count from the slider value (0-100).
   */
  function calculateWordCountFromSlider(sliderValue) {
    return Math.round(minWordCount + range * (sliderValue / sliderMax));
  }

  /**
   * Calculates the slider value (0-100) from the target word count.
   */
  function calculateSliderFromWordCount(wordCount) {
    const clampedCount = Math.min(maxWordCount, Math.max(minWordCount, wordCount));
    return Math.round(((clampedCount - minWordCount) / range) * sliderMax);
  }

  /**
   * Updates the word count display element.
   */
  function updateWordCountDisplay(wordCount) {
    // Format number with commas for display
    wordCountDisplay.textContent = `(${wordCount.toLocaleString()} Words)`;
  }

  // Initial display of word count based on manual input's default value
  // Ensure the manual input value is respected for initialization (425000 by default in index.html)
  let initialTargetWordCount = parseInt(manualLengthInput.value, 10);
  
  // Ensure the slider is correctly positioned and display is updated
  lengthSlider.value = calculateSliderFromWordCount(initialTargetWordCount);
  updateWordCountDisplay(initialTargetWordCount);

  renderCharacters(); 
  setupDarkMode();
  setupInstructions();
  setupVault();
  setupModifiers(); // This will now dynamically load modifiers
  setupOtherProjects(); // Setup the new other projects menu
  setupStoryModeToggle(); // NEW CALL

  setupGenerator(promptInput, generateButton, outputDiv, lengthSlider, saveScriptButton, manualLengthInput); // Pass new input to generator handler
  setupSaveScript(outputDiv, saveScriptButton);

  // Add event listener to synchronize controls when slider moves
  lengthSlider.addEventListener('input', () => {
    const sliderValue = parseInt(lengthSlider.value, 10);
    const targetWordCount = calculateWordCountFromSlider(sliderValue);
    
    manualLengthInput.value = targetWordCount;
    updateWordCountDisplay(targetWordCount);
  });
  
  // Add event listener to synchronize controls when manual input changes
  manualLengthInput.addEventListener('input', () => {
      let inputValue = parseInt(manualLengthInput.value, 10);
      
      // If input is invalid (NaN), treat it as the minimum possible value temporarily for clamping
      if (isNaN(inputValue)) {
          inputValue = minWordCount;
      }
      
      // Clamp the value
      let clampedValue = Math.min(maxWordCount, Math.max(minWordCount, inputValue));
      
      // If the displayed value is different from the clamped value, update the input field value
      // This helps visually reinforce the min/max limits.
      if (parseInt(manualLengthInput.value, 10) !== clampedValue) {
          manualLengthInput.value = clampedValue;
      }

      // Update slider position and display
      lengthSlider.value = calculateSliderFromWordCount(clampedValue);
      updateWordCountDisplay(clampedValue);
  });

  selectAllButton.addEventListener('click', () => {
      const allCharacterCheckboxes = document.querySelectorAll('input[name="character"]');
      allCharacterCheckboxes.forEach(checkbox => {
          const characterContainer = checkbox.closest('.character-item-container');
          const characterId = checkbox.id; 

          const isVault = characterContainer.dataset.isVault === 'true';
          const isCustom = characterContainer.dataset.isCustom === 'true'; // Check if custom character
          const isUnlocked = unlockedVaultCharacterIds.has(characterId);

          if (characterContainer.style.display !== 'none' && (!isVault || (isVault && isUnlocked))) {
              checkbox.checked = true;
          } else if (isVault && !isUnlocked) {
              checkbox.checked = false;
          }
          // Custom characters are always "unlocked" and selectable if displayed
          if (isCustom && characterContainer.style.display !== 'none') {
              checkbox.checked = true;
          }
      });
  });

  // Custom Character Event Listeners
  addCustomCharacterButton.addEventListener('click', () => {
    const name = customCharacterNameInput.value.trim();
    const description = customCharacterDescriptionInput.value.trim();
    if (addCustomCharacter(name, description)) {
      customCharacterNameInput.value = '';
      customCharacterDescriptionInput.value = '';
    }
  });

  removeSelectedCustomCharactersButton.addEventListener('click', () => {
    removeSelectedCustomCharacters();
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
  
  // Hide loading overlay after initial setup is complete
  if (loadingOverlay) {
      loadingOverlay.style.display = 'none';
  }
});