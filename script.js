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
import {
    setupGenerator // Import the new generator setup function
} from './generatorHandler.js';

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
  // Get core UI elements needed for generator setup
  const promptInput = document.getElementById('prompt');
  const generateButton = document.getElementById('generate');
  const outputDiv = document.getElementById('output');
  const lengthSlider = document.getElementById('length-slider');
  const selectAllButton = document.getElementById('select-all-characters');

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
});