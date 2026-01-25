import {
  renderCharacters,
  unlockedVaultCharacterIds,
  unlockVaultCharacter,
  allCharactersData,
  addCustomCharacter, // Import new custom character functions
  removeSelectedCustomCharacters, // Import new custom character functions
  inanimateCharacters, // Import inanimate characters set
  getPlayableCharacters // Import function to get playable characters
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
import { setupHeadcanons } from './headcanonHandler.js';
import { modifiers } from './modifierList.js';
import { loadStoryModeConfig, saveStoryModeConfig } from './modifierHandler.js';
import { setupStoryModeToggle, isStoryModeEnabled } from './storyModeHandler.js'; // NEW IMPORT

document.addEventListener('DOMContentLoaded', () => {
  const promptInput = document.getElementById('prompt');
  const specificInclusionInput = document.getElementById('specific-inclusion-prompt'); // NEW
  const generateButton = document.getElementById('generate');
  const superRandomizerButton = document.getElementById('super-randomizer');
  const outputDiv = document.getElementById('output');
  const lengthSlider = document.getElementById('length-slider');
  const selectAllButton = document.getElementById('select-all-characters');
  const deselectAllButton = document.getElementById('deselect-all-characters');
  const mainTitle = document.getElementById('main-title');
  const wordCountDisplay = document.getElementById('word-count-display'); // Get the word count display element
  const saveScriptButton = document.getElementById('save-script'); // Get the new save button
  const loadingOverlay = document.getElementById('loading-overlay'); // Get the loading overlay element

  // NEW: Manual length input
  const manualLengthInput = document.getElementById('manual-length-input');

  // Constants for length calculation
  // Adjusted to a more realistic range for single LLM generation calls
  const minWordCount = 5000;
  const maxWordCount = 500000; 
  const sliderMax = 100;
  const range = maxWordCount - minWordCount;

  // Helper for generating random integer within range
  function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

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
  // Ensure the manual input value is respected for initialization (27500 by default in index.html)
  let initialTargetWordCount = parseInt(manualLengthInput.value, 10);
  
  // Sanity clamp the initial value
  initialTargetWordCount = Math.min(maxWordCount, Math.max(minWordCount, initialTargetWordCount));

  // Ensure the slider is correctly positioned and display is updated
  lengthSlider.value = calculateSliderFromWordCount(initialTargetWordCount);
  updateWordCountDisplay(initialTargetWordCount);

  try {
    renderCharacters(); 
    setupDarkMode();
    setupInstructions();
    setupVault();
    setupModifiers(); 
    setupOtherProjects();
    setupHeadcanons();
    setupStoryModeToggle();

    // Query elements created by renderCharacters()
    const customCharacterNameInput = document.getElementById('custom-character-name');
    const customCharacterDescriptionInput = document.getElementById('custom-character-description');
    const addCustomCharacterButton = document.getElementById('add-custom-character');
    const removeSelectedCustomCharactersButton = document.getElementById('remove-selected-custom-characters');

    // Add listeners only if elements exist
    if (addCustomCharacterButton && customCharacterNameInput && customCharacterDescriptionInput) {
        addCustomCharacterButton.addEventListener('click', () => {
            const name = customCharacterNameInput.value.trim();
            const description = customCharacterDescriptionInput.value.trim();
            if (addCustomCharacter(name, description)) {
                customCharacterNameInput.value = '';
                customCharacterDescriptionInput.value = '';
            }
        });
    }

    if (removeSelectedCustomCharactersButton) {
        removeSelectedCustomCharactersButton.addEventListener('click', () => {
            removeSelectedCustomCharacters();
        });
    }

    setupGenerator(promptInput, specificInclusionInput, generateButton, outputDiv, lengthSlider, saveScriptButton, manualLengthInput);
    setupSaveScript(outputDiv, saveScriptButton);
  } catch (e) {
    console.error("Setup error:", e);
  }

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

  const handleSelectAllAction = (checkboxes) => {
      checkboxes.forEach(checkbox => {
          const characterContainer = checkbox.closest('.character-item-container');
          if (!characterContainer) return;

          const characterId = checkbox.id; 

          const isVault = characterContainer.dataset.isVault === 'true';
          const isCustom = characterContainer.dataset.isCustom === 'true';
          const isUnlocked = unlockedVaultCharacterIds.has(characterId);

          if (characterContainer.style.display !== 'none' && (!isVault || (isVault && isUnlocked))) {
              checkbox.checked = true;
          } else if (isVault && !isUnlocked) {
              checkbox.checked = false;
          }
          if (isCustom && characterContainer.style.display !== 'none') {
              checkbox.checked = true;
          }
      });
  };

  selectAllButton.addEventListener('click', () => {
      const allCharacterCheckboxes = document.querySelectorAll('input[name="character"]');
      handleSelectAllAction(allCharacterCheckboxes);
  });

  deselectAllButton.addEventListener('click', () => {
      const allCharacterCheckboxes = document.querySelectorAll('input[name="character"]');
      allCharacterCheckboxes.forEach(checkbox => {
          checkbox.checked = false;
      });
  });

  // Handle individual section select-all buttons
  document.querySelectorAll('.select-all-section').forEach(btn => {
      btn.addEventListener('click', (e) => {
          e.stopPropagation(); // Prevent the section from collapsing
          const sectionId = btn.dataset.section;
          const sectionElement = document.getElementById(sectionId);
          if (sectionElement) {
              const sectionCheckboxes = sectionElement.querySelectorAll('input[name="character"]');
              handleSelectAllAction(sectionCheckboxes);
          }
      });
  });

  // Handle individual section unselect-all buttons
  document.querySelectorAll('.unselect-all-section').forEach(btn => {
      btn.addEventListener('click', (e) => {
          e.stopPropagation(); // Prevent the section from collapsing
          const sectionId = btn.dataset.section;
          const sectionElement = document.getElementById(sectionId);
          if (sectionElement) {
              const sectionCheckboxes = sectionElement.querySelectorAll('input[name="character"]');
              sectionCheckboxes.forEach(checkbox => {
                  checkbox.checked = false;
              });
          }
      });
  });



  // ===================================
  // Super Randomizer Logic
  // ===================================

  // Sample random prompts
  const randomPrompts = [
      "The characters discover a portal to a dimension made entirely of sentient gelatin.",
      "A mandatory fun day is enforced by an unstoppable robot programmed for maximum joy.",
      "Someone accidentally drinks an anti-gravity potion and floats away forever.",
      "The entire episode is a highly meta musical about the struggle of episodic writing.",
      "A massive, ancient entity awakens beneath the town because someone forgot to pay their electricity bill.",
      "The characters must survive a massive food fight organized by a disgruntled cafeteria worker.",
      "A character attempts to teach everyone how to knit, with catastrophic results.",
      "A rogue time machine sends everyone back to the Jurassic period, but they only brought snacks.",
      "They all wake up miniaturized inside a discarded soda can, which is now being pursued by a curious insect.",
      "The main group is forced to star in a low-budget, poorly dubbed martial arts film to pay off a debt.",
  ];
  
  // Helper to get a random element from an array
  function getRandomElement(arr) {
      if (!arr || arr.length === 0) return null;
      return arr[Math.floor(Math.random() * arr.length)];
  }

  // Function to handle character selection randomization
  function randomizeCharacters() {
      const playableCharacters = getPlayableCharacters();
      const minChars = 2; // Minimum required characters
      // Increased max selection limit for randomization
      const maxChars = Math.min(130, playableCharacters.length); // Adjusted max limit
      const targetCount = getRandomInt(minChars, maxChars);
      
      // 1. Deselect all first
      document.querySelectorAll('input[name="character"]').forEach(checkbox => {
          checkbox.checked = false;
      });

      // 2. Shuffle and select unique characters
      const shuffledCharacters = playableCharacters.sort(() => 0.5 - Math.random());
      const selectedForRandomization = shuffledCharacters.slice(0, targetCount);

      // 3. Check the selected ones
      selectedForRandomization.forEach(char => {
          const checkbox = document.getElementById(char.id);
          if (checkbox) {
              checkbox.checked = true;
          }
      });
  }

  // Function to handle modifier randomization
  function randomizeModifiers() {
      // Character-specific/dependent modifiers to avoid auto-selecting during randomization
      const excludedModifiers = new Set([
           "x2", "Crazed Gunman", "Soft Wenda", "Lazy Tunner", "Mortuus Vivus", "De-Slangified",
           "Oops", "Rust Away", "Radder", "Pinkiwave", "One by one", "FURWAKCX",
           "Silly Simon!", "Bygone Golden Boy", "Oren Voorhees", "Broken Up", "DustTunner",
           "Episode Brud", "Haunted", "Bad Failsons", "Deserved Justice", "What You Deserve",
           "NOOOOOOOO", "K.A.T" // Too complex/dependent
      ]);
      
      const generalModifiers = modifiers.filter(mod => !excludedModifiers.has(mod.name));
      
      // 1. Clear all modifier localStorage states
      modifiers.forEach(mod => {
          localStorage.removeItem(mod.id);
      });

      // 2. Select a random count (0-5)
      const targetCount = getRandomInt(0, 5);
      const shuffledModifiers = generalModifiers.sort(() => 0.5 - Math.random());
      const selectedForRandomization = shuffledModifiers.slice(0, targetCount); // These are the full modifier objects
      
      // 3. Handle x2 randomization (10% chance if any other modifier is selected)
      if (selectedForRandomization.length > 0 && Math.random() < 0.1) {
          const x2Mod = modifiers.find(m => m.name === "x2");
          if (x2Mod) {
              localStorage.setItem(x2Mod.id, 'true');
          }
      }

      // 4. Save the selected modifiers to localStorage
      selectedForRandomization.forEach(mod => {
          localStorage.setItem(mod.id, 'true');
      });
  }

  // Function to handle story mode randomization and configs
  function randomizeStoryMode() {
      const storyModeCheckbox = document.getElementById('story-mode-checkbox');
      const shouldBeInteractive = Math.random() < 0.5; // 50% chance

      storyModeCheckbox.checked = shouldBeInteractive;
      localStorage.setItem('storyModeActive', shouldBeInteractive);
      
      const configs = loadStoryModeConfig();
      
      if (shouldBeInteractive) {
          // Randomize configs
          const playableCharacters = getPlayableCharacters();
          
          // a) Playable Character Toggle (50% chance to enable)
          configs.playableCharacterEnabled = Math.random() < 0.5;
          
          const randomChar = getRandomElement(playableCharacters);
          if (configs.playableCharacterEnabled && randomChar) {
              configs.playableCharacterName = randomChar.name;
          } else {
              configs.playableCharacterEnabled = false;
              configs.playableCharacterName = null;
          }
          
          // b) Number of Choices (2 to 6)
          configs.numberOfChoices = getRandomInt(2, 6);
          
          // c) Custom Choice Toggle (50% chance to enable)
          configs.customChoiceEnabled = Math.random() < 0.5;
      } else {
          // If Story Mode is off, ensure configs are nominally off too (though they persist)
           configs.playableCharacterEnabled = false;
      }

      saveStoryModeConfig(configs);
  }
  
  // Function to handle prompt randomization
  function randomizePrompt() {
      promptInput.value = getRandomElement(randomPrompts);
  }
  
  // Function to handle length randomization
  function randomizeLength() {
      const targetWordCount = getRandomInt(minWordCount, maxWordCount);
      manualLengthInput.value = targetWordCount;
      lengthSlider.value = calculateSliderFromWordCount(targetWordCount);
      updateWordCountDisplay(targetWordCount);
  }
  
  superRandomizerButton.addEventListener('click', () => {
      // 1. Randomize Prompt
      randomizePrompt();
      
      // 2. Randomize Length
      randomizeLength();
      
      // 3. Randomize Characters 
      randomizeCharacters();
      
      // 4. Randomize Story Mode and Configs
      randomizeStoryMode();

      // 5. Randomize Modifiers
      randomizeModifiers();
      
      // Visual feedback and ensure UI reflects new state without clearing selections
      
      // 1. Clear all search bars
      document.querySelectorAll('.character-section .search-bar').forEach(searchBar => {
          searchBar.value = '';
      });
      // 2. Ensure all sections are expanded
      document.querySelectorAll('.character-section.collapsed').forEach(section => {
          section.classList.remove('collapsed');
      });

      // 3. Manually reset visibility for all character containers (clearing previous search filters)
      document.querySelectorAll('.character-section .character-list').forEach(list => {
          list.querySelectorAll('.character-item-container').forEach(item => {
              item.style.display = ''; // Make all items visible
          });
          // Also hide vault placeholder if characters might be visible (safe assumption after randomization)
           const vaultPlaceholder = list.querySelector('.placeholder-text');
           if (vaultPlaceholder) {
               vaultPlaceholder.style.display = 'none';
           }
      });
      
      // Alert ensures the user knows the state is updated and gives feedback
      alert("Everything has been randomized! Check your selections, modifiers, and the Story Mode toggle.");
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