import mainCharacters from 'mainCharacters';
import otherCharacters from 'otherCharacters';
import katsCharacters from 'katsCharacters';

const allCharacters = [...mainCharacters, ...otherCharacters, ...katsCharacters];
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
  const searchBars = document.querySelectorAll('.search-bar');

  characters.forEach(character => {
    const characterElement = createCharacterRow(character);
    if (character.section === 'main') {
      characterList.appendChild(characterElement);
    } else if (character.section === 'other') {
      characterListOther.appendChild(characterElement);
    } else if (character.section === 'KATS') {
      characterListKats.appendChild(characterElement);
    }
  });

  document.querySelectorAll('.character-section h2').forEach(header => {
    header.addEventListener('click', () => {
      header.parentNode.classList.toggle('collapsed');
    });
  });

  searchBars.forEach(searchBar => {
    searchBar.addEventListener('input', () => {
      const searchTerm = searchBar.value.toLowerCase();
      const characterListDiv = searchBar.nextElementSibling;
      const characterItems = characterListDiv.querySelectorAll('.character-item-container');

      characterItems.forEach(item => {
        const characterName = item.querySelector('label').textContent.toLowerCase();
        if (characterName.includes(searchTerm)) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

export function getSelectedCharactersWithDescriptions() {
  const checkedCheckboxes = document.querySelectorAll('input[name="character"]:checked');
  const selectedCharacters = Array.from(checkedCheckboxes).map(checkbox => {
    const name = checkbox.value;
    const description = allCharacterDescriptions[name] || 'No description available.'; 
    return { name, description };
  });
  return selectedCharacters;
}