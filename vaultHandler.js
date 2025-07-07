import { unlockVaultCharacter } from './characterHandler.js';
import { sonicCharactersPart1 } from './vaultCharacters/sonic-characters-part1.js';
import { sonicCharactersPart2 } from './vaultCharacters/sonic-characters-part2.js';
import { ultrakillCharacters } from './vaultCharacters/ultrakill-characters.js';
import { tf2Characters } from './vaultCharacters/tf2-characters.js';
import { otherVaultCharacters } from './vaultCharacters/other-vault-characters.js';

export function setupVault() {
  const vaultButton = document.getElementById('vault-button');
  const vaultOverlay = document.getElementById('vault-overlay');
  const closeVaultButton = document.getElementById('close-vault');
  const vaultCodeInput = document.getElementById('vault-code-input');
  const vaultSubmitButton = document.getElementById('vault-submit');
  const vaultMessageDiv = document.getElementById('vault-message');
  const toggleVaultCodesButton = document.getElementById('toggle-vault-codes');
  const vaultCodesSection = document.getElementById('vault-codes-section');
  const vaultCodesListDiv = document.getElementById('vault-codes-list');

  // List of character IDs for the Ultrakill code
  const ultrakillCharacterIds = ultrakillCharacters.map(char => char.id);

  // List of character IDs for the Sonic code
  const sonicCharacterIds = [...sonicCharactersPart1, ...sonicCharactersPart2].map(char => char.id);

  // List of character IDs for the TF2 code
  const tf2CharacterIds = tf2Characters.map(char => char.id);

  // Corrected: List of character IDs for other vault characters (formerly "misc" in characterHandler.js)
  const otherVaultCharacterIds = otherVaultCharacters.map(char => char.id);

  // Define known codes and their effects for display
  const knownCodes = [
    { code: 'redtime', description: 'Changes the background to red. (Visual)' },
    { code: 'changeitback', description: 'Resets background and orientation. (Visual)' },
    { code: 'dinnerbone', description: 'Flips the site upside down. (Visual)' },
    { code: 'ilovedisco', description: 'Activates rainbow background. (Visual, Warning)' },
    { code: 'landwoman', description: 'Unlocks Landwoman character.' },
    { code: 'crashout', description: 'Unlocks Crashout character.' },
    { code: 'riseandshine', description: 'Unlocks Gordon Freeman character.' },
    { code: 'supermarvinlogan', description: 'Unlocks Brooklyn Guy character.' },
    { code: 'questionmark', description: 'Unlocks Quie character.' },
    { code: 'meettheengineer', description: 'Unlocks Engineer character.' },
    { code: 'meetthesoldier', description: 'Unlocks Soldier character.' },
    { code: 'meetthescout', description: 'Unlocks Scout character.' },
    { code: 'thinker', description: 'Unlocks The Intrusive Thoughts character.' },
    { code: 'meetthesniper', description: 'Unlocks Sniper character.' },
    { code: 'meetthespy', description: 'Unlocks Spy character.' },
    { code: 'meetthepyro', description: 'Unlocks Pyro character.' },
    { code: 'meetthedemoman', description: 'Unlocks Demoman character.' },
    { code: 'ketchup', description: 'Unlocks Sans character.' },
    { code: 'yummy', description: 'Unlocks Delicious Pie character.' },
    { code: 'noregrets', description: 'Unlocks Postal Dude character.' },
    { code: 'bsoda', description: 'Unlocks Baldi character.' },
    { code: 'judgement', description: 'Unlocks all Ultrakill characters.' },
    { code: 'getfunky', description: 'Unlocks nyankobflol character.' },
    { code: 'supersonic', description: 'Unlocks all Sonic characters.' },
    { code: 'tf2gang', description: 'Unlocks all TF2 characters.' },
    { code: 'misc', description: 'Unlocks all other miscellaneous vault characters.' },
    { code: 'meettheheavy', description: 'Unlocks Heavy character.' },
    { code: 'meetthemedic', description: 'Unlocks Medic character.' },
    { code: 'jackiesbox', description: 'Unlocks The Mimic (FNAF) character.' },
  ];

  // Render known codes
  function renderKnownCodes() {
    vaultCodesListDiv.innerHTML = ''; // Clear existing list
    knownCodes.forEach(item => {
      const p = document.createElement('p');
      p.innerHTML = `<strong>${item.code}</strong>: ${item.description}`;
      vaultCodesListDiv.appendChild(p);
    });
  }

  // Initial render of known codes when setting up vault
  renderKnownCodes();

  // Toggle known codes section
  toggleVaultCodesButton.addEventListener('click', () => {
    vaultCodesSection.classList.toggle('collapsed');
    if (vaultCodesSection.classList.contains('collapsed')) {
      toggleVaultCodesButton.textContent = 'Known Codes ▼';
    } else {
      toggleVaultCodesButton.textContent = 'Known Codes ▲';
    }
  });

  vaultButton.addEventListener('click', () => {
    vaultOverlay.style.display = 'flex';
    vaultMessageDiv.textContent = ''; // Clear previous messages
  });

  closeVaultButton.addEventListener('click', () => {
    vaultOverlay.style.display = 'none';
    vaultCodeInput.value = ''; // Clear input on close
    vaultMessageDiv.textContent = ''; // Clear message on close
  });

  vaultOverlay.addEventListener('click', (event) => {
    if (event.target === vaultOverlay) {
      vaultOverlay.style.display = 'none';
      vaultCodeInput.value = ''; // Clear input on close
      vaultMessageDiv.textContent = ''; // Clear message on close
    }
  });

  vaultSubmitButton.addEventListener('click', () => {
    const code = vaultCodeInput.value.trim().toLowerCase();
    const body = document.body;
    vaultMessageDiv.textContent = ''; // Clear previous message

    let message = 'Invalid code.'; // Default message

    const unlockCharactersInBatch = (characterIds, groupName) => {
        let newlyUnlockedCount = 0;
        characterIds.forEach(charId => {
            const unlocked = unlockVaultCharacter(charId);
            if (unlocked) {
                newlyUnlockedCount++;
            }
        });
        if (newlyUnlockedCount === characterIds.length) {
            return `Unlocked all ${characterIds.length} ${groupName} characters!`;
        } else if (newlyUnlockedCount > 0) {
            const totalCharacters = characterIds.length;
            return `Unlocked ${newlyUnlockedCount} new ${groupName} characters. ${totalCharacters - newlyUnlockedCount} were already unlocked.`;
        } else {
             return `All ${characterIds.length} ${groupName} characters were already unlocked.`;
        }
    };

    switch (code) {
      case 'redtime':
        body.classList.add('red-mode');
        // Keep existing dark-mode class if present
        if (body.classList.contains('dark-mode')) {
          body.classList.add('dark-mode');
        }
        message = 'Applied "Red Time"!';
        break;
      case 'changeitback':
        body.classList.remove('red-mode');
        body.classList.remove('upside-down-mode'); // Also remove upside-down class
        body.classList.remove('rainbow-mode'); // Remove rainbow mode
        message = 'Changed background back!';
        break;
      case 'dinnerbone': // New code for upside down
        body.classList.add('upside-down-mode');
        message = 'Flipped the site upside down!';
        break;
      case 'ilovedisco': // New code for rainbow background
        const confirmDisco = confirm('WARNING: Activating "ilovedisco" mode may cause potential epilepsy. Are you sure you want to proceed?');
        if (confirmDisco) {
          body.classList.add('rainbow-mode');
          message = 'Time to get funky!';
        } else {
          message = 'Rainbow mode not activated.';
        }
        break;
      case 'landwoman': // Vault code for Landwoman
        message = unlockCharactersInBatch(["character100"], "Landwoman");
        break;
      case 'crashout': // New vault code case for Crashout
        message = unlockCharactersInBatch(["character101"], "Crashout");
        break;
      case 'riseandshine': // New vault code case for Gordon Freeman
        message = unlockCharactersInBatch(["character102"], "Gordon Freeman");
        break;
      case 'supermarvinlogan': // New vault code case for Brooklyn Guy
        message = unlockCharactersInBatch(["character103"], "Brooklyn Guy");
        break;
      case 'questionmark': // New vault code case for Quie
        message = unlockCharactersInBatch(["character104"], "Quie");
        break;
      case 'meettheengineer': // New vault code case for Engineer
        message = unlockCharactersInBatch(["character105"], "Engineer");
        break;
      case 'meetthesoldier': // New vault code case for Soldier
        message = unlockCharactersInBatch(["character106"], "Soldier");
        break;
      case 'meetthescout': // New vault code case for Scout
        message = unlockCharactersInBatch(["character107"], "Scout");
        break;
      case 'thinker': // New vault code case for The Intrusive Thoughts
        message = unlockCharactersInBatch(["character108"], "The Intrusive Thoughts");
        break;
      case 'meetthesniper': // New vault code case for Sniper
        message = unlockCharactersInBatch(["character109"], "Sniper");
        break;
      case 'meetthespy': // New vault code case for Spy
        message = unlockCharactersInBatch(["character110"], "Spy");
        break;
      case 'meetthepyro': // New vault code case for Pyro
        message = unlockCharactersInBatch(["character111"], "Pyro");
        break;
      case 'meetthedemoman': // New vault code case for Demoman
        message = unlockCharactersInBatch(["character112"], "Demoman");
        break;
      case 'ketchup': // New vault code for Sans
        message = unlockCharactersInBatch(["character113"], "Sans");
        break;
      case 'yummy': // New vault code case for Delicious Pie
        message = unlockCharactersInBatch(["character114"], "Delicious Pie");
        break;
      case 'noregrets': // New vault code case for Postal Dude
        message = unlockCharactersInBatch(["character115"], "Postal Dude");
        break;
      case 'bsoda': // New vault code for Baldi
        message = unlockCharactersInBatch(["character116"], "Baldi");
        break;
      case 'judgement': // New vault code for Ultrakill cast
        message = unlockCharactersInBatch(ultrakillCharacterIds, "Ultrakill");
        break;
      case 'getfunky':
         message = unlockCharactersInBatch(["character145"], "nyankobflol");
         break;
      case 'supersonic': // New vault code for the entire Sonic cast
        message = unlockCharactersInBatch(sonicCharacterIds, "Sonic");
        break;
      case 'tf2gang': // New code for TF2 characters
        message = unlockCharactersInBatch(tf2CharacterIds, "TF2");
        break;
      case 'misc': // Corrected: New code for other miscellaneous vault characters (using otherVaultCharacterIds)
        message = unlockCharactersInBatch(otherVaultCharacterIds, "Miscellaneous");
        break;
      case 'meettheheavy': // New vault code for Heavy
        message = unlockCharactersInBatch(["character146"], "Heavy");
        break;
      case 'meetthemedic': // New vault code for Medic
        message = unlockCharactersInBatch(["character147"], "Medic");
        break;
      case 'jackiesbox': // New vault code for The Mimic (FNAF)
        message = unlockCharactersInBatch(["character267"], "The Mimic (FNAF)");
        break;
      default:
         message = 'Invalid code.';
        break;
    }
    // Display the determined message
    vaultMessageDiv.textContent = message;

    // Optionally clear input after successful entry (or specific entries)
    if (message !== 'Invalid code.' && message !== 'Rainbow mode not activated.') {
        vaultCodeInput.value = '';
    }
  });
}