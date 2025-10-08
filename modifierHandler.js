import { modifiers } from './modifierList.js';

// Define the unlock key and modifier ID for the hidden feature
const HIDDEN_HOPE_UNLOCK_KEY = 'hiddenHopeUnlocked';
const HIDDEN_HOPE_MODIFIER_ID = 'modifier-hidden-hope';

export function setupModifiers() {
  const modifiersButton = document.getElementById('modifiers-button');
  const modifiersOverlay = document.getElementById('modifiers-overlay');
  const closeModifiersButton = document.getElementById('close-modifiers');
  const modifiersListDiv = document.getElementById('modifiers-list');
  const modifierSearchBar = document.getElementById('modifier-search-bar'); // Get the new search bar

  // Render modifiers dynamically
  function renderModifiers(searchTerm = '') {
    modifiersListDiv.innerHTML = ''; // Clear existing list
    const lowerCaseSearchTerm = searchTerm.toLowerCase();
    
    const isHiddenHopeUnlocked = localStorage.getItem(HIDDEN_HOPE_UNLOCK_KEY) === 'true';

    modifiers.forEach(modifier => {
      // Check if the modifier is the hidden one and if it's locked
      const isHiddenModifier = modifier.id === HIDDEN_HOPE_MODIFIER_ID;
      if (isHiddenModifier && !isHiddenHopeUnlocked) {
          // If it's the hidden modifier and not unlocked, skip rendering
          return;
      }
      
      // Only render modifiers that match the search term or if search term is empty
      if (modifier.name.toLowerCase().includes(lowerCaseSearchTerm) || modifier.description.toLowerCase().includes(lowerCaseSearchTerm)) {
        const modifierItem = document.createElement('div');
        modifierItem.classList.add('modifier-item');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = modifier.id;
        checkbox.name = 'modifier';
        checkbox.value = modifier.name;

        // Persist checkbox state if previously checked
        const isChecked = localStorage.getItem(modifier.id) === 'true';
        checkbox.checked = isChecked;

        // Add event listener to save state
        checkbox.addEventListener('change', () => {
          localStorage.setItem(modifier.id, checkbox.checked);
        });

        const label = document.createElement('label');
        label.setAttribute('for', modifier.id);
        label.textContent = modifier.name;

        const description = document.createElement('span');
        description.classList.add('modifier-description');
        description.textContent = modifier.description;

        modifierItem.appendChild(checkbox);
        modifierItem.appendChild(label);
        modifierItem.appendChild(description);

        modifiersListDiv.appendChild(modifierItem);
      }
    });
  }

  // Initial render
  renderModifiers();

  // Modifiers functionality
  modifiersButton.addEventListener('click', () => {
    modifiersOverlay.style.display = 'flex';
    // Re-render modifiers to reflect any search or state changes when opening
    renderModifiers(modifierSearchBar.value); 
  });

  closeModifiersButton.addEventListener('click', () => {
    modifiersOverlay.style.display = 'none';
  });

  modifiersOverlay.addEventListener('click', (event) => {
    if (event.target === modifiersOverlay) {
      modifiersOverlay.style.display = 'none';
    }
  });

  // Add event listener for the search bar
  modifierSearchBar.addEventListener('input', () => {
    renderModifiers(modifierSearchBar.value);
  });
}

export function getSelectedModifiers() {
  // Retrieve selected modifiers from localStorage
  const selected = [];
  modifiers.forEach(modifier => {
    if (localStorage.getItem(modifier.id) === 'true') {
      selected.push(modifier.name);
    }
  });
  return selected;
}