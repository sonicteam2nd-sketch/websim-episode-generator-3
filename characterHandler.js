import mainCharacters from 'mainCharacters';
import otherCharacters from 'otherCharacters'; // Use consolidated file
import katsCharacters from 'katsCharacters';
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
    "Mr. Tree",
    "Fun Bot", // Machine
    "Mr. Fun Computer", // Computer/Machine
    "Voided Creature", // Pixel mass
    "Lihyty", // Machine
    "Geo", // Object without face/speech
    "A Flower", // Plant/Object
    "Lobotomy Man", // Figure that just appears
    "GGGreg", // Realistic figure that just stares
    "Grassbrick", // Made of bricks, can't move
    "Delicious Pie", // Object
     "Imperfect Clone", // Always hangs, doesn't interact much
     "Subject 101", // Suffering husk, unlikely to interact
     "Jam Bot", // Machine/Robot
     "Waiter Bot" // Machine/Robot
]);

// List of characters whose descriptions indicate they speak in ALL CAPS
export const allCapsCharacters = new Set([
    "ACID",
    "OWAKCX",
    "Draker",
]);

// Manage unlocked vault characters using localStorage
let unlockedVaultCharacterIds = new Set(JSON.parse(localStorage.getItem('unlockedVaultCharacters') || '[]'));

function populateCharacterData() {
    allCharactersData = [
        ...mainCharacters,
        ...otherCharacters, // Use consolidated characters
        ...selfmadeCharacters,
        ...katsCharacters,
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

export function renderCharacters() {
  // Save the currently selected character names to restore them after re-rendering
  const checkedCheckboxes = document.querySelectorAll('input[name="character"]:checked');
  const checkedNames = new Set(Array.from(checkedCheckboxes).map(cb => cb.value));

  const characterList = document.getElementById('character-list');
  const characterListOther = document.getElementById('character-list-other');
  const characterListKats = document.getElementById('character-list-kats');
  const characterListSelfmade = document.getElementById('character-list-selfmade'); // Get the selfmade list element
  const characterListVault = document.getElementById('character-list-vault'); // Get the vault list element
  const characterListCustom = document.getElementById('character-list-custom'); // Get the custom list element

  const searchBars = document.querySelectorAll('.search-bar');

  // Clear existing lists
  characterList.innerHTML = '';
  characterListOther.innerHTML = '';
  characterListKats.innerHTML = '';
  characterListSelfmade.innerHTML = ''; // Clear selfmade list
  characterListVault.innerHTML = ''; // Clear vault list to re-render unlocked ones
  characterListCustom.innerHTML = ''; // Clear custom list

  let vaultCharactersRendered = false;
  let customCharactersRendered = false;

  allCharactersData.forEach(character => {
    // Only render characters that are not vault characters, or are unlocked vault characters
    if (!character.isVault || unlockedVaultCharacterIds.has(character.id)) {
      const characterElement = createCharacterRow(character);
      
      // Restore checked state if the character was previously selected
      const checkbox = characterElement.querySelector('input[type="checkbox"]');
      if (checkedNames.has(character.name)) {
        checkbox.checked = true;
      }

      if (character.section === 'main') {
        characterList.appendChild(characterElement);
      } else if (character.section === 'other') {
        characterListOther.appendChild(characterElement);
      } else if (character.section === 'selfmade') { // Render selfmade characters
        characterListSelfmade.appendChild(characterElement);
      } else if (character.section === 'KATS') {
        characterListKats.appendChild(characterElement);
      } else if (character.section === 'vault' && character.isVault && unlockedVaultCharacterIds.has(character.id)) {
         characterListVault.appendChild(characterElement);
         vaultCharactersRendered = true; // Mark that at least one vault character was rendered
      } else if (character.section === 'custom') { // Render custom characters
        characterListCustom.appendChild(characterElement);
        customCharactersRendered = true;
      }
    }
  });

   // Manage the placeholder text in the vault section
   const vaultPlaceholder = characterListVault.querySelector('.placeholder-text');
   if (vaultCharactersRendered) {
       if (vaultPlaceholder) vaultPlaceholder.style.display = 'none';
       // If placeholder doesn't exist but characters are rendered, do nothing.
   } else {
       // If no vault characters are unlocked and rendered, add the placeholder if it's not there
       if (!vaultPlaceholder) {
           const placeholderElement = document.createElement('p');
           placeholderElement.classList.add('placeholder-text');
           // Updated placeholder text
           placeholderElement.textContent = 'When you type in certain Vault Codes, you will get new characters to use in your script!';
           characterListVault.appendChild(placeholderElement);
       } else {
            // Updated placeholder text if element already exists
            vaultPlaceholder.textContent = 'When you type in certain Vault Codes, you will get new characters to use in your script!';
            vaultPlaceholder.style.display = ''; // Ensure placeholder is visible if no vault characters rendered
       }
   }

   // Manage placeholder text for custom characters (if needed, currently no explicit placeholder, but good to keep in mind)
   if (!customCharactersRendered && characterListCustom.children.length === 0) {
        // You could add a placeholder here if you wanted, e.g.:
        // const placeholderElement = document.createElement('p');
        // placeholderElement.classList.add('placeholder-text');
        // placeholderElement.textContent = 'No custom characters added yet. Use the input fields above to create one!';
        // characterListCustom.appendChild(placeholderElement);
   }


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

       // Initialize the section as expanded by default (remove 'collapsed' class if present)
       // You can change this to `header.parentNode.classList.add('collapsed');`
       // if you want them to start minimized.
       header.parentNode.classList.remove('collapsed'); // Ensure it starts expanded
  });


  searchBars.forEach(searchBar => {
       // Remove existing listener if any
       const oldListener = searchBar._searchListener;
       if (oldListener) {
           searchBar.removeEventListener('input', oldListener);
       }

       const newListener = () => {
            const searchTerm = searchBar.value.toLowerCase();
            // For custom characters, the structure is slightly different, it's next-next-sibling (div.custom-character-input then div.character-list)
            const targetListDiv = searchBar.closest('.character-section').querySelector('.character-list');

            const characterItems = targetListDiv.querySelectorAll('.character-item-container');
            const vaultPlaceholderText = targetListDiv.querySelector('.placeholder-text'); // Get placeholder specifically for vault

            let anyMatch = false;
            characterItems.forEach(item => {
                const characterName = item.querySelector('label').textContent.toLowerCase();
                if (characterName.includes(searchTerm)) {
                    item.style.display = '';
                    anyMatch = true; // Found at least one match
                } else {
                    item.style.display = 'none';
                }
            });

             // Hide/show placeholder text for the vault section based on search *and* whether characters were rendered
             if (searchBar.closest('#characters-vault')) {
                 if (vaultPlaceholderText) {
                     // If searching (searchTerm is not empty), hide the placeholder always.
                     // If not searching (searchTerm is empty) AND no characters were initially rendered, show placeholder.
                     if (searchTerm.length > 0) {
                         vaultPlaceholderText.style.display = 'none'; // Hide placeholder while searching
                     } else {
                         if (!vaultCharactersRendered) { // Only show if no vault characters were rendered at all
                            vaultPlaceholderText.style.display = '';
                         } else {
                             vaultPlaceholderText.style.display = 'none'; // Hide if characters *were* rendered
                         }
                     }
                 }
             }
       };
       searchBar.addEventListener('input', newListener);
       searchBar._searchListener = newListener; // Store the new listener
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
  const checkboxes = document.querySelectorAll('#character-list-custom input[type="checkbox"]:checked');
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