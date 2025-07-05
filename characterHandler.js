import mainCharacters from 'mainCharacters';
import otherCharacters from 'otherCharacters';
import katsCharacters from 'katsCharacters';
import { sonicCharactersPart1 } from 'vaultCharacters/sonicCharactersPart1';
import { sonicCharactersPart2 } from 'vaultCharacters/sonicCharactersPart2';
import { ultrakillCharacters } from 'vaultCharacters/ultrakillCharacters';
import { tf2Characters } from 'vaultCharacters/tf2Characters';
import { otherVaultCharacters } from 'vaultCharacters/other-vault-characters.js';
import selfmadeCharacters from 'selfmadeCharacters';

// Get custom characters from localStorage
let customCharacters = JSON.parse(localStorage.getItem('customCharacters')) || [];

// Combine all characters, marking vault characters and custom characters
let allCharactersData = [
  ...mainCharacters,
  ...otherCharacters,
  ...selfmadeCharacters,
  ...katsCharacters,
  ...sonicCharactersPart1.map(char => ({...char, isVault: true})),
  ...sonicCharactersPart2.map(char => ({...char, isVault: true})),
  ...ultrakillCharacters.map(char => ({...char, isVault: true}))),
  ...tf2Characters.map(char => ({...char, isVault: true}))),
  ...otherVaultCharacters.map(char => ({...char, isVault: true}))),
  ...customCharacters.map(char => ({...char, isCustom: true})) // Mark custom characters
];

const allCharacterDescriptions = {};
const allCharacterNames = new Set(); // Use a Set for efficient name lookup
allCharactersData.forEach(character => {
  allCharacterDescriptions[character.name] = character.description;
  allCharacterNames.add(character.name);
});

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
     "Subject 101" // Suffering husk, unlikely to interact
]);

// List of characters whose descriptions indicate they speak in ALL CAPS
export const allCapsCharacters = new Set([
    "ACID",
    "OWAKCX",
    "Draker",
]);

// Manage unlocked vault characters using localStorage
let unlockedVaultCharacterIds = new Set(JSON.parse(localStorage.getItem('unlockedVaultCharacters') || '[]'));

function createCharacterRow(character) {
  const container = document.createElement('div');
  container.classList.add('character-item-container');
  // Add data attribute to indicate if it's a vault character and if unlocked
  container.dataset.isVault = character.isVault ? 'true' : 'false';
  container.dataset.isUnlocked = (character.isVault && unlockedVaultCharacterIds.has(character.id)) ? 'true' : (!character.isVault ? 'true' : 'false'); // True for non-vault or unlocked vault
  container.dataset.isCustom = character.isCustom ? 'true' : 'false';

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
  const characterList = document.getElementById('character-list');
  const characterListOther = document.getElementById('character-list-other');
  const characterListKats = document.getElementById('character-list-kats');
  const characterListSelfmade = document.getElementById('character-list-selfmade'); // Get the selfmade list element
  const characterListVault = document.getElementById('character-list-vault'); // Get the vault list element

  const searchBars = document.querySelectorAll('.search-bar');

  // Clear existing lists
  characterList.innerHTML = '';
  characterListOther.innerHTML = '';
  characterListKats.innerHTML = '';
  characterListSelfmade.innerHTML = ''; // Clear selfmade list
  characterListVault.innerHTML = ''; // Clear vault list to re-render unlocked ones

  let vaultCharactersRendered = false;
  let selfmadeCharactersRendered = false; // Track if any selfmade characters are rendered

  // Re-generate allCharactersData to include the latest custom characters
  customCharacters = JSON.parse(localStorage.getItem('customCharacters')) || [];
  allCharactersData = [
    ...mainCharacters,
    ...otherCharacters,
    ...selfmadeCharacters,
    ...katsCharacters,
    ...sonicCharactersPart1.map(char => ({...char, isVault: true}))),
    ...sonicCharactersPart2.map(char => ({...char, isVault: true}))),
    ...ultrakillCharacters.map(char => ({...char, isVault: true}))),
    ...tf2Characters.map(char => ({...char, isVault: true}))),
    ...otherVaultCharacters.map(char => ({...char, isVault: true}))),
    ...customCharacters.map(char => ({...char, isCustom: true}))
  ];
    // Update descriptions and names map with newly added custom characters
  allCharactersData.forEach(character => {
    allCharacterDescriptions[character.name] = character.description;
    allCharacterNames.add(character.name);
  });

  allCharactersData.forEach(character => {
    // Only render characters that are not vault characters, or are unlocked vault characters
    if (!character.isVault || unlockedVaultCharacterIds.has(character.id)) {
      const characterElement = createCharacterRow(character);
      if (character.section === 'main') {
        characterList.appendChild(characterElement);
      } else if (character.section === 'other') {
        characterListOther.appendChild(characterElement);
      } else if (character.section === 'selfmade') { // Render selfmade characters
        characterListSelfmade.appendChild(characterElement);
        selfmadeCharactersRendered = true;
      } else if (character.section === 'KATS') {
        characterListKats.appendChild(characterElement);
      } else if (character.section === 'vault' && character.isVault && unlockedVaultCharacterIds.has(character.id)) {
         characterListVault.appendChild(characterElement);
         vaultCharactersRendered = true; // Mark that at least one vault character was rendered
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

  // Manage placeholder for Selfmade characters (including custom ones)
  const selfmadePlaceholder = characterListSelfmade.querySelector('.placeholder-text');
  if (selfmadeCharactersRendered || customCharacters.length > 0) {
      if (selfmadePlaceholder) selfmadePlaceholder.style.display = 'none';
  } else {
      if (!selfmadePlaceholder) {
          const placeholderElement = document.createElement('p');
          placeholderElement.classList.add('placeholder-text');
          placeholderElement.textContent = 'Create your own characters using the "➕" button!';
          characterListSelfmade.appendChild(placeholderElement);
      } else {
          selfmadePlaceholder.textContent = 'Create your own characters using the "➕" button!';
          selfmadePlaceholder.style.display = '';
      }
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
            const vaultPlaceholderText = characterListDiv.querySelector('.placeholder-text'); // Get placeholder specifically for vault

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
                     // If searching (searchTerm is not empty) AND no characters matched, hide the placeholder
                     // If not searching (searchTerm is empty) AND no actual vault characters were initially rendered, show the placeholder
                     if (searchTerm.length > 0) {
                         vaultPlaceholderText.style.display = 'none'; // Hide placeholder while searching
                     } else {
                         // If search term is empty, show placeholder only if no characters were rendered in the first place
                         // Check if vaultCharactersRendered is true
                         if (!vaultCharactersRendered) {
                            vaultPlaceholderText.style.display = ''; // Show if no vault characters were initially rendered
                         } else {
                             vaultPlaceholderText.style.display = 'none'; // Hide if characters *were* rendered
                         }
                     }
                 }
             } else if (searchBar.closest('#characters-selfmade')) {
                 const currentSelfmadePlaceholder = characterListSelfmade.querySelector('.placeholder-text');
                 if (currentSelfmadePlaceholder) {
                     if (searchTerm.length > 0) {
                         currentSelfmadePlaceholder.style.display = 'none'; // Hide while searching
                     } else {
                         if (!selfmadeCharactersRendered && customCharacters.length === 0) {
                             currentSelfmadePlaceholder.style.display = ''; // Show if no selfmade/custom characters were rendered
                         } else {
                             currentSelfmadePlaceholder.style.display = 'none'; // Hide if characters were rendered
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

export function addCustomCharacter(name, description, pronouns) {
    const newCharacter = {
        id: `custom-${Date.now()}`, // Unique ID for custom characters
        name: name,
        description: `${description} (${pronouns})`,
        section: "selfmade", // Custom characters go into the selfmade section
        isCustom: true // Mark as custom
    };

    // Check for duplicate name
    if (allCharacterNames.has(name)) {
        return { success: false, message: "A character with this name already exists. Please choose a different name." };
    }

    customCharacters.push(newCharacter);
    localStorage.setItem('customCharacters', JSON.stringify(customCharacters));
    
    // Update the in-memory allCharactersData and maps
    allCharactersData.push(newCharacter);
    allCharacterDescriptions[newCharacter.name] = newCharacter.description;
    allCharacterNames.add(newCharacter.name);

    renderCharacters(); // Re-render the character list to include the new character
    return { success: true, message: `"${name}" added successfully!` };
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