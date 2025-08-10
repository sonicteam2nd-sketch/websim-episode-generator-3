import { modifiers } from './modifierList.js';

export function setupModifiers() {
  const modifiersButton = document.getElementById('modifiers-button');
  const modifiersOverlay = document.getElementById('modifiers-overlay');
  const closeModifiersButton = document.getElementById('close-modifiers');
  const modifierSearchBar = document.getElementById('modifier-search-bar');
  const modifiersListDiv = document.getElementById('modifiers-list');

  // Render modifiers dynamically
  modifiers.forEach(modifier => {
    const modifierItem = document.createElement('div');
    modifierItem.classList.add('modifier-item');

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
  });

  modifiersOverlay.addEventListener('click', (event) => {
    if (event.target === modifiersOverlay) {
      modifiersOverlay.style.display = 'none';
    }
  });

  // Add search functionality for modifiers
  modifierSearchBar.addEventListener('input', () => {
    const searchTerm = modifierSearchBar.value.toLowerCase();
    const modifierItems = modifiersListDiv.querySelectorAll('.modifier-item');

    modifierItems.forEach(item => {
      const modifierName = item.querySelector('label').textContent.toLowerCase();
      if (modifierName.includes(searchTerm)) {
        item.style.display = 'flex'; // Show item
      } else {
        item.style.display = 'none'; // Hide item
      }
    });
  });
}

export function getSelectedModifiers() {
  const modifierCheckboxes = document.querySelectorAll('#modifiers-list input[type="checkbox"]');
  return Array.from(modifierCheckboxes)
    .filter(checkbox => checkbox.checked)
    .map(checkbox => checkbox.value);
}