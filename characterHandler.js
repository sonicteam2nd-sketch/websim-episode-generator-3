import mainCharacters from 'mainCharacters';
import otherCharacters from 'otherCharacters'; // Use consolidated file
import { sonicCharactersPart1 } from 'vaultCharacters/sonicCharactersPart1';
import { sonicCharactersPart2 } from 'vaultCharacters/sonicCharactersPart2';
import { ultrakillCharacters } from 'vaultCharacters/ultrakillCharacters';
import { tf2Characters } from 'vaultCharacters/tf2Characters';
import { otherVaultCharacters } from 'vaultCharacters/otherVaultCharacters';
import selfmadeCharacters from 'selfmadeCharacters';

// Load custom characters from localStorage
let customCharacters = JSON.parse(localStorage.getItem('customCharacters') || '[]');

// Use a simple array for all characters data that can be re-populated
let allCharactersData = [];
// Use an object for efficient description lookup
let allCharacterDescriptions = {};
// Use a Set for efficient name lookup
let allCharacterNames = new Set();

// List of characters considered 'inanimate' or non-interactive for certain modifiers
export const inanimateCharacters = new Set([
    "Mr. Sun",
    "THE EPIC SUN",
    "Mr. Tree",
    "Fun Bot", // Machine
    "Mr. Fun Computer", // Computer/Machine
    "Voided Creature", // Pixel mass
    "Lihyty", // Machine
    "Geo", // Object without face/speech
    "A Flower", // Plant/Object
    "Andy", // Flower
    "PlayScreen", // Kiosk/Device
    "Lobotomy Man", // Figure that just appears
    "GGGreg", // Realistic figure that just stares
    "Grassbrick", // Made of bricks, can't move
    "Delicious Pie", // Object
     "Imperfect Clone", // Always hangs, doesn't interact much
     "Subject 101", // Suffering husk, unlikely to interact
     "Jam Bot", // Machine/Robot
     "Waiter Bot", // Machine/Robot
     "Ston", // A literal rock
     "Pillar", // A sentient stone pillar
     "Mysterious Book" // A book
]);

// List of characters whose descriptions indicate they speak in ALL CAPS
export const allCapsCharacters = new Set([
    "OWAKCX",
    "Draker",
    "THE EPIC SUN",
]);

// Manage unlocked vault characters using localStorage
let unlockedVaultCharacterIds = new Set(JSON.parse(localStorage.getItem('unlockedVaultCharacters') || '[]'));

function populateCharacterData() {
    allCharactersData = [
        ...mainCharacters,
        ...otherCharacters, // Use consolidated characters
        ...selfmadeCharacters,
        ...sonicCharactersPart1.map(char => ({...char, isVault: true})),
        ...sonicCharactersPart2.map(char => ({...char, isVault: true})),
        ...ultrakillCharacters.map(char => ({...char, isVault: true})),
        ...tf2Characters.map(char => ({...char, isVault: true})),
        ...otherVaultCharacters.map(char => ({...char, isVault: true})), // Add closing parenthesis here
        ...customCharacters.map(char => ({...char, isCustom: true})) // Mark custom characters
    ];

    allCharacterDescriptions = {}; // Clear and rebuild
    allCharacterNames.clear(); // Clear and rebuild
    allCharactersData.forEach(character => {
      allCharacterDescriptions[character.name] = character.description;
      allCharacterNames.add(character.name);
    });
}

// Initial population of character data
populateCharacterData();

function createCharacterRow(character) {
  const container = document.createElement('div');
  container.classList.add('character-item-container');
  // Add data attribute to indicate if it's a vault character and if unlocked
  container.dataset.isVault = character.isVault ? 'true' : 'false';
  container.dataset.isCustom = character.isCustom ? 'true' : 'false'; // Add for custom characters
  container.dataset.isUnlocked = (character.isVault && unlockedVaultCharacterIds.has(character.id)) ? 'true' : (!character.isVault ? 'true' : 'false'); // True for non-vault or unlocked vault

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

const SECTION_CONFIG = [
  { id: 'characters', title: 'Characters', section: 'main' },
  { id: 'characters-from-other-mods', title: 'Miscellaneous Characters', section: 'other' },
  { id: 'characters-selfmade', title: "RBF's Characters", section: 'selfmade' },
  { id: 'characters-vault', title: 'Vault Characters', section: 'vault', isVault: true },
  { id: 'characters-custom', title: 'Custom Characters', section: 'custom', isCustom: true }
];

function createSectionContainer(config) {
  const section = document.createElement('div');
  section.className = 'character-section';
  section.id = config.id;
  
  const h2 = document.createElement('h2');
  h2.textContent = config.title;
  
  const search = document.createElement('input');
  search.type = 'text';
  search.className = 'search-bar';
  search.placeholder = `Search ${config.title.toLowerCase()}...`;
  
  const buttonContainer = document.createElement('div');
  buttonContainer.className = 'section-buttons-container';

  const selectAll = document.createElement('button');
  selectAll.className = 'select-all-section';
  selectAll.dataset.section = config.id;
  selectAll.textContent = 'Select All';

  const unselectAll = document.createElement('button');
  unselectAll.className = 'unselect-all-section';
  unselectAll.dataset.section = config.id;
  unselectAll.textContent = 'Unselect All';

  buttonContainer.appendChild(selectAll);
  buttonContainer.appendChild(unselectAll);
  
  const list = document.createElement('div');
  list.className = 'character-list';
  list.id = `list-${config.id}`;

  section.appendChild(h2);
  section.appendChild(search);
  section.appendChild(buttonContainer);

  if (config.isCustom) {
    const inputGroup = document.createElement('div');
    inputGroup.className = 'custom-character-input';
    inputGroup.innerHTML = `
      <input type="text" id="custom-character-name" placeholder="Character Name">
      <textarea id="custom-character-description" placeholder="Character Description..."></textarea>
      <button id="add-custom-character">Add Custom Character</button>
      <button id="remove-selected-custom-characters">Remove Selected Custom Characters</button>
      <div class="custom-import-export-controls" style="margin-top: 10px; display: flex; gap: 10px;">
        <button id="export-custom-characters" style="flex: 1; font-size: 14px; padding: 10px;">Export (.json)</button>
        <button id="import-custom-characters-trigger" style="flex: 1; font-size: 14px; padding: 10px;">Import (.json)</button>
        <input type="file" id="import-custom-characters-file" accept=".json" style="display: none;">
      </div>
    `;
    section.appendChild(inputGroup);
  }

  section.appendChild(list);
  return section;
}

export function renderCharacters() {
  const container = document.getElementById('character-sections-container');
  if (!container.children.length) {
    SECTION_CONFIG.forEach(conf => container.appendChild(createSectionContainer(conf)));
  }

  const checkedCheckboxes = document.querySelectorAll('input[name="character"]:checked');
  const checkedNames = new Set(Array.from(checkedCheckboxes).map(cb => cb.value));

  const listMap = {};
  SECTION_CONFIG.forEach(conf => {
    const el = document.getElementById(`list-${conf.id}`);
    el.innerHTML = '';
    listMap[conf.section] = el;
  });

  let vaultCharactersRendered = false;

  allCharactersData.forEach(character => {
    if (!character.isVault || unlockedVaultCharacterIds.has(character.id)) {
      const element = createCharacterRow(character);
      const checkbox = element.querySelector('input[type="checkbox"]');
      if (checkedNames.has(character.name)) checkbox.checked = true;

      const targetList = listMap[character.section];
      if (targetList) targetList.appendChild(element);
      if (character.section === 'vault') vaultCharactersRendered = true;
    }
  });

  // Handle Vault Placeholder
  const vaultList = document.getElementById('list-characters-vault');
  if (!vaultCharactersRendered) {
    const p = document.createElement('p');
    p.className = 'placeholder-text';
    p.textContent = 'Enter Vault Codes to unlock new characters!';
    vaultList.appendChild(p);
  }

  // Event Listeners for new elements
  document.querySelectorAll('.character-section h2').forEach(header => {
    if (!header._hasListener) {
      header.addEventListener('click', () => header.parentNode.classList.toggle('collapsed'));
      header._hasListener = true;
    }
  });

  document.querySelectorAll('.search-bar').forEach(searchBar => {
    if (!searchBar._hasListener) {
      searchBar.addEventListener('input', () => {
        const term = searchBar.value.toLowerCase();
        const list = searchBar.closest('.character-section').querySelector('.character-list');
        list.querySelectorAll('.character-item-container').forEach(item => {
          const name = item.querySelector('label').textContent.toLowerCase();
          item.style.display = name.includes(term) ? '' : 'none';
        });
      });
      searchBar._hasListener = true;
    }
  });
}

// New function to unlock a vault character
export function unlockVaultCharacter(characterId) {
    if (!unlockedVaultCharacterIds.has(characterId)) {
        unlockedVaultCharacterIds.add(characterId);
        localStorage.setItem('unlockedVaultCharacters', JSON.stringify(Array.from(unlockedVaultCharacterIds)));
        renderCharacters(); // Re-render to show the new character
        return true; // Indicate success
    }
    return false; // Indicate character was already unlocked
}

// Function to relock all vault characters
export function lockAllVaultCharacters() {
    unlockedVaultCharacterIds.clear();
    localStorage.removeItem('unlockedVaultCharacters');
    renderCharacters();
}

// Custom Character Functions
export function addCustomCharacter(name, description) {
  if (!name || !description) {
    alert('Both name and description are required for a custom character.');
    return false;
  }
  if (allCharacterNames.has(name)) {
    alert(`A character named "${name}" already exists. Please choose a unique name.`);
    return false;
  }

  const newId = `customCharacter${Date.now()}`; // Unique ID for custom characters
  const newCharacter = {
    id: newId,
    name: name,
    description: description,
    section: "custom",
    isCustom: true
  };

  customCharacters.push(newCharacter);
  localStorage.setItem('customCharacters', JSON.stringify(customCharacters));
  // Rebuild allCharactersData and related sets
  populateCharacterData(); // Call the function to re-populate
  renderCharacters();
  return true;
}

export function removeSelectedCustomCharacters() {
  const checkboxes = document.querySelectorAll('#list-characters-custom input[type="checkbox"]:checked');
  if (checkboxes.length === 0) {
    alert('No custom characters selected for removal.');
    return;
  }

  const confirmRemoval = confirm(`Are you sure you want to remove ${checkboxes.length} selected custom character(s)?`);
  if (!confirmRemoval) {
    return; // User cancelled the removal
  }

  const idsToRemove = new Set(Array.from(checkboxes).map(cb => cb.id));
  customCharacters = customCharacters.filter(char => !idsToRemove.has(char.id));
  localStorage.setItem('customCharacters', JSON.stringify(customCharacters));
  // Rebuild allCharactersData and related sets
  populateCharacterData(); // Call the function to re-populate
  renderCharacters();
}

export function exportCustomCharacters() {
    if (customCharacters.length === 0) {
        alert("No custom characters to export.");
        return;
    }
    const dataStr = JSON.stringify(customCharacters, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sprunki_custom_characters_${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
}

export function importCustomCharacters(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const imported = JSON.parse(e.target.result);
            if (!Array.isArray(imported)) throw new Error("Invalid format");
            
            const validNewChars = imported.filter(char => {
                if (!char.name || !char.description) return false;
                if (allCharacterNames.has(char.name)) {
                    console.warn(`Skipping import of "${char.name}" as it already exists.`);
                    return false;
                }
                return true;
            }).map(char => ({
                ...char,
                id: `customCharacter${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
                section: "custom",
                isCustom: true
            }));

            if (validNewChars.length === 0) {
                alert("No new or valid custom characters found in the file (names might conflict with existing ones).");
                return;
            }

            if (confirm(`Import ${validNewChars.length} characters?`)) {
                customCharacters = [...customCharacters, ...validNewChars];
                localStorage.setItem('customCharacters', JSON.stringify(customCharacters));
                populateCharacterData();
                renderCharacters();
                alert(`Successfully imported ${validNewChars.length} characters!`);
            }
        } catch (err) {
            alert("Error importing characters: Make sure the file is a valid JSON list.");
            console.error(err);
        }
    };
    reader.readAsText(file);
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

// Export all characters data (includes vault characters with isVault flag)
export { allCharactersData as allCharacters };
// Export unlockedVaultCharacterIds set
export { unlockedVaultCharacterIds };
// Export the set of all character names
export { allCharacterNames };
// Export allCharactersData for the secret unlock button
export { allCharactersData };

/**
 * Returns a list of all currently available (unlocked & non-inanimate) characters.
 */
export function getPlayableCharacters() {
    // Filter to include only sentient and UNLOCKED characters
    const unlockedCharacters = allCharactersData.filter(char =>
        !char.isVault || unlockedVaultCharacterIds.has(char.id)
    );

    // Then filter out inanimate ones
    return unlockedCharacters.filter(char => !inanimateCharacters.has(char.name));
}