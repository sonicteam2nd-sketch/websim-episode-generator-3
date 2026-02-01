import { renderModifiers } from './modifierRenderer.js';
import { 
    loadStoryModeConfig, 
    saveStoryModeConfig, 
    loadModifierTargets, 
    saveModifierTargets, 
    getSelectedModifiers, 
    getStoryModeConfigs,
    isSoloStoryActive
} from './modifierConfig.js';

// Re-export for external module compatibility
export { 
    loadStoryModeConfig, 
    saveStoryModeConfig, 
    loadModifierTargets, 
    saveModifierTargets, 
    getSelectedModifiers, 
    getStoryModeConfigs,
    isSoloStoryActive
};

// removed function loadStoryModeConfig() {}
// removed function saveStoryModeConfig() {}
// removed function loadModifierTargets() {}
// removed function saveModifierTargets() {}
// removed function getPlayableCharacters() {}
// removed function renderStoryModeConfigs() {}
// removed function renderModifierTargetConfigs() {}
// removed function renderModifiers() {}
// removed function getSelectedModifiers() {}
// removed function getStoryModeConfigs() {}

export function setupModifiers() {
  const modifiersOverlay = document.getElementById('modifiers-overlay');
  
  modifiersOverlay.innerHTML = `
    <div id="modifiers-box">
      <button id="close-modifiers">&times;</button>
      <h2>Modifiers</h2>
      <p>Toggle different effects to change the script:</p>
      <input type="text" id="modifier-search-bar" placeholder="Search modifiers...">
      <div id="modifiers-list"></div>
    </div>
  `;

  const modifiersButton = document.getElementById('modifiers-button');
  const closeModifiersButton = document.getElementById('close-modifiers');
  const modifiersListDiv = document.getElementById('modifiers-list');
  const modifierSearchBar = document.getElementById('modifier-search-bar');

  renderModifiers(modifiersListDiv);

  modifiersButton.addEventListener('click', () => {
    modifiersOverlay.style.display = 'flex';
    renderModifiers(modifiersListDiv, modifierSearchBar.value); 
    
    const selectBox = document.getElementById('config-playable-char-select');
    if (selectBox) {
        if (document.body.classList.contains('dark-mode')) {
            selectBox.style.backgroundColor = '#3a3a4c';
            selectBox.style.borderColor = '#555';
            selectBox.style.color = '#eee';
        } else {
            selectBox.style.backgroundColor = '#fff';
            selectBox.style.borderColor = '#ccc';
            selectBox.style.color = '#333';
        }
    }
  });

  closeModifiersButton.addEventListener('click', () => {
    modifiersOverlay.style.display = 'none';
  });

  modifiersOverlay.addEventListener('click', (event) => {
    if (event.target === modifiersOverlay) {
      modifiersOverlay.style.display = 'none';
    }
  });

  modifierSearchBar.addEventListener('input', () => {
    renderModifiers(modifiersListDiv, modifierSearchBar.value);
  });
}