import mainCharacters from 'mainCharacters';
import otherCharacters from 'otherCharacters';
import katsCharacters from 'katsCharacters';
import vaultCharacters from 'vaultCharacters'; // Make sure this import is correct
import {
  renderCharacters,
  getSelectedCharactersWithDescriptions,
  allCharacters,
  unlockedVaultCharacterIds, // Import the set of unlocked vault characters
  unlockVaultCharacter, // Import unlockVaultCharacter
  allCharactersData // Import allCharactersData to iterate through all characters for unlock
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
import {
    setupGenerator // Import the new generator setup function
} from './generatorHandler.js';

// These lists are now defined and exported in characterHandler.js

document.addEventListener('DOMContentLoaded', () => {
  // Get core UI elements needed for generator setup
  const promptInput = document.getElementById('prompt');
  const generateButton = document.getElementById('generate');
  const outputDiv = document.getElementById('output');
  const lengthSlider = document.getElementById('length-slider');
  const selectAllButton = document.getElementById('select-all-characters');
  const mainTitle = document.getElementById('main-title'); // Get the main title element

  // Initial rendering and setup functions
  renderCharacters(); // Render characters based on unlock status
  setupDarkMode();
  setupInstructions();
  setupVault();
  setupModifiers();

  // Setup the main script generation logic
  setupGenerator(promptInput, generateButton, outputDiv, lengthSlider); // Pass necessary elements to the generator handler

  // Add event listener for the "Select All Characters" button
  // This listener remains in script.js as it interacts directly with character checkboxes
  selectAllButton.addEventListener('click', () => {
      const allCharacterCheckboxes = document.querySelectorAll('input[name="character"]');
      allCharacterCheckboxes.forEach(checkbox => {
          const characterContainer = checkbox.closest('.character-item-container');
          const characterId = checkbox.id; // Get the character ID from the checkbox element

          // Check if the character container is visible and if it's NOT a locked vault character
          // We can check if it's a vault character and *not* in the unlocked set
          const isVault = characterContainer.dataset.isVault === 'true';
          // Check against the imported set of unlocked vault characters
          const isUnlocked = unlockedVaultCharacterIds.has(characterId);

          if (characterContainer.style.display !== 'none' && (!isVault || (isVault && isUnlocked))) {
              checkbox.checked = true;
          } else if (isVault && !isUnlocked) {
              // This is a locked vault character, explicitly ensure it's unchecked
              checkbox.checked = false;
          }
          // If display is 'none', it's hidden by search, so we don't change its state.
      });
  });

  // Secret button logic for unlocking all vault characters
  let pPressCount = 0;
  mainTitle.addEventListener('click', (event) => {
    // Check if the target is the "S" in "Sprunki"
    if (event.target.textContent.startsWith('S')) { // A simple way to check if it's the title element
      pPressCount++;
      if (pPressCount >= 3) {
        let unlockedCount = 0;
        allCharactersData.forEach(char => {
          if (char.isVault) {
            if (unlockVaultCharacter(char.id)) { // Call the unlock function
              unlockedCount++;
            }
          }
        });
        if (unlockedCount > 0) {
          alert(`Unlocked ${unlockedCount} new vault characters!`);
        } else {
          alert('All vault characters were already unlocked!');
        }
        pPressCount = 0; // Reset count after activation
      }
    } else {
      pPressCount = 0; // Reset if clicks are not on the "S"
    }
  });
});