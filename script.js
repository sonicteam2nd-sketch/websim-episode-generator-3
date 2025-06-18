import mainCharacters from 'mainCharacters';
import otherCharacters from 'otherCharacters';
import katsCharacters from 'katsCharacters';
// removed import { sonicCharacters } from 'vaultCharacters/sonicCharacters';
import { sonicCharactersPart1 } from 'vaultCharacters/sonicCharactersPart1';
import { sonicCharactersPart2 } from 'vaultCharacters/sonicCharactersPart2';
import { ultrakillCharacters } from 'vaultCharacters/ultrakillCharacters';
import { tf2Characters } from 'vaultCharacters/tf2Characters';
import { miscVaultCharacters } from 'vaultCharacters/miscVaultCharacters';
import { otherVaultCharacters } from 'vaultCharacters/otherVaultCharacters';

import {
  renderCharacters,
  getSelectedCharactersWithDescriptions,
  allCharacters,
  unlockedVaultCharacterIds, 
  unlockVaultCharacter, 
  allCharactersData 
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
import { setupGenerator } from './generatorHandler.js'; // Added import for setupGenerator

document.addEventListener('DOMContentLoaded', () => {
  const promptInput = document.getElementById('prompt');
  const generateButton = document.getElementById('generate');
  const outputDiv = document.getElementById('output');
  const lengthSlider = document.getElementById('length-slider');
  const selectAllButton = document.getElementById('select-all-characters');
  const mainTitle = document.getElementById('main-title'); 

  renderCharacters(); 
  setupDarkMode();
  setupInstructions();
  setupVault();
  setupModifiers();

  setupGenerator(promptInput, generateButton, outputDiv, lengthSlider); 

  selectAllButton.addEventListener('click', () => {
      const allCharacterCheckboxes = document.querySelectorAll('input[name="character"]');
      allCharacterCheckboxes.forEach(checkbox => {
          const characterContainer = checkbox.closest('.character-item-container');
          const characterId = checkbox.id; 

          const isVault = characterContainer.dataset.isVault === 'true';
          const isUnlocked = unlockedVaultCharacterIds.has(characterId);

          if (characterContainer.style.display !== 'none' && (!isVault || (isVault && isUnlocked))) {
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
});