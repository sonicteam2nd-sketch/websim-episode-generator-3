import { modifiers } from './modifierList.js';

export function setupModifiers() {
  const modifiersButton = document.getElementById('modifiers-button');
  const modifiersOverlay = document.getElementById('modifiers-overlay');
  const closeModifiersButton = document.getElementById('close-modifiers');
  const modifiersListDiv = document.getElementById('modifiers-list');
  const modifiersSearchInput = document.getElementById('modifiers-search'); // Get the new search input

  // Render modifiers dynamically
  modifiers.forEach(modifier => {
    const modifierItem = document.createElement('div');
    modifierItem.classList.add('modifier-item');
    modifierItem.dataset.modifierName = modifier.name.toLowerCase(); // Add data attribute for search

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = modifier.id;
    checkbox.name = 'modifier';
    checkbox.value = modifier.name;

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
  });

  // Modifiers functionality
  modifiersButton.addEventListener('click', () => {
    modifiersOverlay.style.display = 'flex';
  });

  closeModifiersButton.addEventListener('click', () => {
    modifiersOverlay.style.display = 'none';
    modifiersSearchInput.value = ''; // Clear search on close
    filterModifiers(''); // Reset filter on close
  });

  modifiersOverlay.addEventListener('click', (event) => {
    if (event.target === modifiersOverlay) {
      modifiersOverlay.style.display = 'none';
      modifiersSearchInput.value = ''; // Clear search on close
      filterModifiers(''); // Reset filter on close
    }
  });

  // Search functionality for modifiers
  modifiersSearchInput.addEventListener('input', (event) => {
    const searchTerm = event.target.value.toLowerCase();
    filterModifiers(searchTerm);
  });

  function filterModifiers(searchTerm) {
    const allModifierItems = modifiersListDiv.querySelectorAll('.modifier-item');
    allModifierItems.forEach(item => {
      const modifierName = item.dataset.modifierName;
      if (modifierName.includes(searchTerm)) {
        item.style.display = 'flex'; // Show item
      } else {
        item.style.display = 'none'; // Hide item
      }
    });
  }
}

export function getSelectedModifiers() {
  const modifierCheckboxes = document.querySelectorAll('#modifiers-list input[type="checkbox"]');
  return Array.from(modifierCheckboxes)
    .filter(checkbox => checkbox.checked)
    .map(checkbox => checkbox.value);
}