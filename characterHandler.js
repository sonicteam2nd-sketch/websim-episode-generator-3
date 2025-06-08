import mainCharacters from 'mainCharacters';
import otherCharacters from 'otherCharacters';
import katsCharacters from 'katsCharacters';

const allCharacters = [...mainCharacters, ...otherCharacters, ...katsCharacters]; // Vault characters will be added here dynamically later
const allCharacterDescriptions = {};
const allCharacterNames = new Set();
allCharacters.forEach(character => {
  allCharacterDescriptions[character.name] = character.description;
  allCharacterNames.add(character.name);
});

function createCharacterRow(character) {
  const container = document.createElement('div');
  container.classList.add('character-item-container');

  const characterRow = document.createElement('div');
  characterRow.classList.add('character-row');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.id = character.id;
  checkbox.name = 'character';
  checkbox.value = character.name;

  const label = document.createElement('label');
  label.setAttribute('for', character.id);
  label.textContent = character.name;

  const description = document.createElement('div');
  description.classList.add('character-description');
  description.textContent = character.description;

  characterRow.appendChild(checkbox);
  characterRow.appendChild(label);

  container.appendChild(characterRow);
  container.appendChild(description);

  return container;
}

export function renderCharacters(characters) {
  const characterList = document.getElementById('character-list');
  const characterListOther = document.getElementById('character-list-other');
  const characterListKats = document.getElementById('character-list-kats');
  // const characterListVault = document.getElementById('character-list-vault'); // Not needed yet, placeholder text is in HTML

  const searchBars = document.querySelectorAll('.search-bar');

  // Clear existing lists (useful if characters are added dynamically later)
  characterList.innerHTML = '';
  characterListOther.innerHTML = '';
  characterListKats.innerHTML = '';
  // characterListVault.innerHTML = ''; // Keep the placeholder text initially

  characters.forEach(character => {
    const characterElement = createCharacterRow(character);
    if (character.section === 'main') {
      characterList.appendChild(characterElement);
    } else if (character.section === 'other') {
      characterListOther.appendChild(characterElement);
    } else if (character.section === 'KATS') {
      characterListKats.appendChild(characterElement);
    }
    // No characters for 'vault' section to render initially
  });

  // Re-attach or ensure listeners are attached to headers for collapsing
  document.querySelectorAll('.character-section h2').forEach(header => {
      // Remove existing listener if any, before adding a new one
      const oldListener = header._collapseListener; // Use a custom property to store listener
       if (oldListener) {
           header.removeEventListener('click', oldListener);
       }
       const newListener = () => {
            header.parentNode.classList.toggle('collapsed');
       };
       header.addEventListener('click', newListener);
       header._collapseListener = newListener; // Store the new listener
  });


  searchBars.forEach(searchBar => {
       // Remove existing listener if any
       const oldListener = searchBar._searchListener;
       if (oldListener) {
           searchBar.removeEventListener('input', oldListener);
       }

       const newListener = () => {
            const searchTerm = searchBar.value.toLowerCase();
            const characterListDiv = searchBar.nextElementSibling; // This gets the .character-list div
            const characterItems = characterListDiv.querySelectorAll('.character-item-container');

            characterItems.forEach(item => {
                const characterName = item.querySelector('label').textContent.toLowerCase();
                if (characterName.includes(searchTerm)) {
                    item.style.display = '';
                } else {
                    item.style.display = 'none';
                }
            });

            // Hide the placeholder text if anything is typed in the vault search bar
            if (searchBar.closest('#characters-vault')) {
                const placeholder = characterListDiv.querySelector('.placeholder-text');
                 if (placeholder) {
                     if (searchTerm.length > 0) {
                        placeholder.style.display = 'none';
                     } else {
                         // Only show placeholder if the search term is empty AND there are no *actual* characters rendered (currently always the case)
                         const actualCharacters = characterListDiv.querySelectorAll('.character-item-container');
                         if (actualCharacters.length === 0) {
                             placeholder.style.display = '';
                         }
                     }
                 }
            }
       };
       searchBar.addEventListener('input', newListener);
       searchBar._searchListener = newListener; // Store the new listener
    });
}

export function getSelectedCharactersWithDescriptions() {
  const checkedCheckboxes = document.querySelectorAll('input[name="character"]:checked');
  const selectedCharacters = Array.from(checkedCheckboxes).map(checkbox => {
    const name = checkbox.value;
    // Use the global allCharacterDescriptions map which includes all characters
    const description = allCharacterDescriptions[name] || 'No description available.';
    return { name, description };
  });
  return selectedCharacters;
}

// Export all characters for use in script.js (especially for relationships)
export { allCharacters };