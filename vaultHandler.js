import { unlockVaultCharacter } from './characterHandler.js';

export function setupVault() {
  const vaultButton = document.getElementById('vault-button');
  const vaultOverlay = document.getElementById('vault-overlay');
  const closeVaultButton = document.getElementById('close-vault');
  const vaultCodeInput = document.getElementById('vault-code-input');
  const vaultSubmitButton = document.getElementById('vault-submit');
  const vaultMessageDiv = document.getElementById('vault-message');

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

    switch (code) {
      case 'redtime':
        body.classList.add('red-mode');
        // Keep existing dark-mode class if present
        if (body.classList.contains('dark-mode')) {
          body.classList.add('dark-mode');
        }
        vaultMessageDiv.textContent = 'Applied "Red Time"!';
        break;
      case 'changeitback':
        body.classList.remove('red-mode');
        body.classList.remove('upside-down-mode'); // Also remove upside-down class
        vaultMessageDiv.textContent = 'Changed background back!';
        break;
      case 'dinnerbone': // New code for upside down
        body.classList.add('upside-down-mode');
        vaultMessageDiv.textContent = 'Flipped the site upside down!';
        break;
      case 'landwoman': // Vault code for Landwoman
        const unlockedLandwoman = unlockVaultCharacter('character100'); // Unlock Landwoman (ID: character100)
        if (unlockedLandwoman) {
          vaultMessageDiv.textContent = 'Vault character "Landwoman" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Landwoman" was already unlocked.';
        }
        break;
      case 'crashout': // New vault code case for Crashout
        const unlockedCrashout = unlockVaultCharacter('character101'); // Unlock Crashout (ID: character101)
        if (unlockedCrashout) {
          vaultMessageDiv.textContent = 'Vault character "Crashout" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Crashout" was already unlocked.';
        }
        break;
      case 'riseandshine': // New vault code case for Gordon Freeman
        const unlockedGordon = unlockVaultCharacter('character102'); // Unlock Gordon Freeman (ID: character102)
        if (unlockedGordon) {
          vaultMessageDiv.textContent = 'Vault character "Gordon Freeman" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Gordon Freeman" was already unlocked.';
        }
        break;
      case 'supermarvinlogan': // New vault code case for Brooklyn Guy
        const unlockedBrooklynGuy = unlockVaultCharacter('character103'); // Unlock Brooklyn Guy (ID: character103)
        if (unlockedBrooklynGuy) {
          vaultMessageDiv.textContent = 'Vault character "Brooklyn Guy" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Brooklyn Guy" was already unlocked.';
        }
        break;
      case 'questionmark': // New vault code case for Quie
        const unlockedQuie = unlockVaultCharacter('character104'); // Unlock Quie (ID: character104)
        if (unlockedQuie) {
          vaultMessageDiv.textContent = 'Vault character "Quie" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Quie" was already unlocked.';
        }
        break;
      case 'meettheengineer': // New vault code case for Engineer
        const unlockedEngineer = unlockVaultCharacter('character105'); // Unlock Engineer (ID: character105)
        if (unlockedEngineer) {
          vaultMessageDiv.textContent = 'Vault character "Engineer" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Engineer" was already unlocked.';
        }
        break;
      case 'meetthesoldier': // New vault code case for Soldier
        const unlockedSoldier = unlockVaultCharacter('character106'); // Unlock Soldier (ID: character106)
        if (unlockedSoldier) {
          vaultMessageDiv.textContent = 'Vault character "Soldier" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Soldier" was already unlocked.';
        }
        break;
      case 'meetthescout': // New vault code case for Scout
        const unlockedScout = unlockVaultCharacter('character107'); // Unlock Scout (ID: character107)
        if (unlockedScout) {
          vaultMessageDiv.textContent = 'Vault character "Scout" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Scout" was already unlocked.';
        }
        break;
      case 'thinker': // New vault code case for The Intrusive Thoughts
        const unlockedIntrusiveThoughts = unlockVaultCharacter('character108'); // Unlock The Intrusive Thoughts (ID: character108)
        if (unlockedIntrusiveThoughts) {
          vaultMessageDiv.textContent = 'Vault character "The Intrusive Thoughts" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "The Intrusive Thoughts" was already unlocked.';
        }
        break;
      case 'meetthesniper': // New vault code case for Sniper
        const unlockedSniper = unlockVaultCharacter('character109'); // Unlock Sniper (ID: character109)
        if (unlockedSniper) {
          vaultMessageDiv.textContent = 'Vault character "Sniper" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Sniper" was already unlocked.';
        }
        break;
      case 'meetthespy': // New vault code case for Spy
        const unlockedSpy = unlockVaultCharacter('character110'); // Unlock Spy (ID: character110)
        if (unlockedSpy) {
          vaultMessageDiv.textContent = 'Vault character "Spy" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Spy" was already unlocked.';
        }
        break;
      case 'meetthepyro': // New vault code case for Pyro
        const unlockedPyro = unlockVaultCharacter('character111'); // Unlock Pyro (ID: character111)
        if (unlockedPyro) {
          vaultMessageDiv.textContent = 'Vault character "Pyro" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Pyro" was already unlocked.';
        }
        break;
      case 'meetthedemoman': // New vault code case for Demoman
        const unlockedDemoman = unlockVaultCharacter('character112'); // Unlock Demoman (ID: character112)
        if (unlockedDemoman) {
          vaultMessageDiv.textContent = 'Vault character "Demoman" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Demoman" was already unlocked.';
        }
        break;
      case 'ketchup': // New vault code case for Sans
        const unlockedSans = unlockVaultCharacter('character113'); // Unlock Sans (ID: character113)
        if (unlockedSans) {
          vaultMessageDiv.textContent = 'Vault character "Sans" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Sans" was already unlocked.';
        }
        break;
      case 'yummy': // New vault code case for Delicious Pie
        const unlockedPie = unlockVaultCharacter('character114'); // Unlock Delicious Pie (ID: character114)
        if (unlockedPie) {
          vaultMessageDiv.textContent = 'Vault character "Delicious Pie" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Delicious Pie" was already unlocked.';
        }
        break;
      case 'noregrets': // New vault code case for Postal Dude
        const unlockedPostalDude = unlockVaultCharacter('character115'); // Unlock Postal Dude (ID: character115)
        if (unlockedPostalDude) {
          vaultMessageDiv.textContent = 'Vault character "Postal Dude" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Postal Dude" was already unlocked.';
        }
        break;
      case 'bsoda': // New vault code for Baldi
        const unlockedBaldi = unlockVaultCharacter('character116'); // Unlock Baldi (ID: character116)
        if (unlockedBaldi) {
          vaultMessageDiv.textContent = 'Vault character "Baldi" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Baldi" was already unlocked.';
        }
        break;
      default:
        vaultMessageDiv.textContent = 'Invalid code.';
        break;
    }
    // Optionally clear input after successful entry (or specific entries)
    if (code === 'redtime' || code === 'changeitback' || code === 'dinnerbone' || code === 'landwoman' || code === 'crashout' || code === 'riseandshine' || code === 'supermarvinlogan' || code === 'questionmark' || code === 'meettheengineer' || code === 'meetthesoldier' || code === 'meetthescout' || code === 'thinker' || code === 'meetthesniper' || code === 'meetthespy' || code === 'meetthepyro' || code === 'meetthedemoman' || code === 'ketchup' || code === 'yummy' || code === 'noregrets' || code === 'bsoda') {
      vaultCodeInput.value = '';
    }
  });
}