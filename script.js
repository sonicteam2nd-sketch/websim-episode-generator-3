import {
  renderCharacters,
  addCustomCharacter,
  removeSelectedCustomCharacters,
  exportCustomCharacters,
  importCustomCharacters
} from './characterHandler.js';
import { setupDarkMode } from './darkMode.js';
import { setupInstructions } from './instructions.js';
import { setupVault } from './vaultHandler.js';
import { setupModifiers } from './modifierHandler.js';
import { setupGenerator, setupSaveScript } from './generatorHandler.js';
import { setupOtherProjects } from './otherProjectsHandler.js';
import { setupHeadcanons } from './headcanonHandler.js';
import { setupAUs } from './auHandler.js';
import { setupStoryModeToggle } from './storyModeHandler.js';
import { setupLengthControls } from './lengthControlHandler.js';
import { setupSelectionButtons } from './selectionHandler.js';
import { setupSuperRandomizer } from './randomizerHandler.js';
import { setupSecretUnlock } from './secretHandler.js';
import { setupLuckMenu } from './luckHandler.js';
import { setupEffectsView } from './effectsViewHandler.js';
import { renderLocations } from './locationHandler.js';

document.addEventListener('DOMContentLoaded', () => {
  const promptInput = document.getElementById('prompt');
  const specificInclusionInput = document.getElementById('specific-inclusion-prompt');
  const generateButton = document.getElementById('generate');
  const superRandomizerButton = document.getElementById('super-randomizer');
  const outputDiv = document.getElementById('output');
  const lengthSlider = document.getElementById('length-slider');
  const selectAllButton = document.getElementById('select-all-characters');
  const deselectAllButton = document.getElementById('deselect-all-characters');
  const mainTitle = document.getElementById('main-title');
  const wordCountDisplay = document.getElementById('word-count-display');
  const saveScriptButton = document.getElementById('save-script');
  const loadingOverlay = document.getElementById('loading-overlay');
  const manualLengthInput = document.getElementById('manual-length-input');

  const minWordCount = 5000;
  const maxWordCount = 500000;

  // removed function getRandomInt(min, max) {}
  // removed function calculateWordCountFromSlider(sliderValue) {}
  // removed function calculateSliderFromWordCount(wordCount) {}
  // removed function updateWordCountDisplay(wordCount) {}

  try {
    renderCharacters();
    renderLocations();
    setupDarkMode();
    setupInstructions();
    setupVault();
    setupModifiers();
    setupOtherProjects();
    setupHeadcanons();
    setupAUs();
    setupStoryModeToggle();
    setupLuckMenu();
    setupEffectsView();

    setupLengthControls(lengthSlider, manualLengthInput, wordCountDisplay, minWordCount, maxWordCount);
    setupSelectionButtons(selectAllButton, deselectAllButton);
    
    // Internal helper for randomizer's slider sync
    const calculateSliderFromWordCount = (wordCount) => {
        const range = maxWordCount - minWordCount;
        const clampedCount = Math.min(maxWordCount, Math.max(minWordCount, wordCount));
        return Math.round(((clampedCount - minWordCount) / range) * 100);
    };
    const updateWordCountDisplayFunc = (wordCount) => {
        wordCountDisplay.textContent = `(${wordCount.toLocaleString()} Words)`;
    };

    setupSuperRandomizer(superRandomizerButton, promptInput, manualLengthInput, lengthSlider, updateWordCountDisplayFunc, calculateSliderFromWordCount, minWordCount, maxWordCount);
    setupSecretUnlock(mainTitle);

    const customCharacterNameInput = document.getElementById('custom-character-name');
    const customCharacterDescriptionInput = document.getElementById('custom-character-description');
    const addCustomCharacterButton = document.getElementById('add-custom-character');
    const removeSelectedCustomCharactersButton = document.getElementById('remove-selected-custom-characters');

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

    const exportCustomButton = document.getElementById('export-custom-characters');
    const importCustomTrigger = document.getElementById('import-custom-characters-trigger');
    const importCustomFile = document.getElementById('import-custom-characters-file');

    if (exportCustomButton) {
        exportCustomButton.addEventListener('click', exportCustomCharacters);
    }
    if (importCustomTrigger && importCustomFile) {
        importCustomTrigger.addEventListener('click', () => importCustomFile.click());
        importCustomFile.addEventListener('change', (e) => {
            importCustomCharacters(e.target.files[0]);
            importCustomFile.value = ''; // Reset input
        });
    }

    setupGenerator(promptInput, specificInclusionInput, generateButton, outputDiv, lengthSlider, saveScriptButton, manualLengthInput);
    setupSaveScript(outputDiv, saveScriptButton);
  } catch (e) {
    console.error("Setup error:", e);
  }

  // removed lengthSlider.addEventListener('input', ...) {}
  // removed manualLengthInput.addEventListener('input', ...) {}
  // removed const handleSelectAllAction = (checkboxes) => {}
  // removed selectAllButton.addEventListener('click', ...) {}
  // removed deselectAllButton.addEventListener('click', ...) {}
  // removed document.querySelectorAll('.select-all-section').forEach(...) {}
  // removed document.querySelectorAll('.unselect-all-section').forEach(...) {}
  // removed function randomizeCharacters() {}
  // removed function randomizeModifiers() {}
  // removed function randomizeStoryMode() {}
  // removed function randomizePrompt() {}
  // removed function randomizeLength() {}
  // removed superRandomizerButton.addEventListener('click', ...) {}
  // removed mainTitle.addEventListener('click', ...) {}

  if (loadingOverlay) {
    loadingOverlay.style.display = 'none';
  }
});