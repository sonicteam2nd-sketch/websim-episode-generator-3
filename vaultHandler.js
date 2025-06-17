import { unlockVaultCharacter } from './characterHandler.js';

export function setupVault() {
  const vaultButton = document.getElementById('vault-button');
  const vaultOverlay = document.getElementById('vault-overlay');
  const closeVaultButton = document.getElementById('close-vault');
  const vaultCodeInput = document.getElementById('vault-code-input');
  const vaultSubmitButton = document.getElementById('vault-submit');
  const vaultMessageDiv = document.getElementById('vault-message');

  // List of character IDs for the Ultrakill code (updated with new characters)
  const ultrakillCharacterIds = [
      "character117", // V1
      "character118", // Gabriel, Archangel
      "character119", // King Minos (Corpse)
      "character120", // Minos Prime
      "character121", // Sisyphus Prime
      "character122", // Flesh Prison
      "character123", // Flesh Panopticon
      "character124", // V2
      "character125", // Swordsmachine
      "character126", // Streetcleaner
      "character127", // Malicious Face
      "character128", // Cerberus
      "character129", // Mindflayer
      "character130", // Ferryman
      "character131", // Mysterious Druid Knight (& Owl)
      "character132", // Something Wicked
      "character133", // Filth
      "character134", // Stray
      "character135", // Schism
      "character136", // Virtue
      "character137", // Hideous Mass
      "character138", // Guttertank
      "character139", // Gutterman
      "character140", // Maurice
      "character141", // Leviathan
      "character142", // Siren
      "character143", // Sentry
      "character144", // Insurrectionist
  ];

  // List of character IDs for the Sonic code
  const sonicCharacterIds = [
    "character146", "character147", "character148", "character149", "character150",
    "character151", "character152", "character153", "character154", "character155",
    "character156", "character157", "character158", "character159", "character160",
    "character161", "character162", "character163", "character164", "character165",
    "character166", "character167", "character168", "character169", "character170",
    "character171", "character172", "character173", "character174", "character175",
    "character176", "character177", "character178", "character179", "character180",
    "character181", "character182", "character183", "character184", "character185",
    "character186", "character187", "character188", "character189", "character190",
    "character191", "character192", "character193", "character194", "character195",
    "character196", "character197", "character198", "character199", "character200",
    "character201", "character202", "character203", "character204", "character205",
    "character206", "character207", "character208", "character209", "character210",
    "character211", "character212", "character213", "character214", "character215",
    "character216", "character217", "character218", "character219", "character220",
    "character221", "character222", "character223", "character224", "character225",
    "character226", "character227", "character228", "character229", "character230",
    "character231", "character232", "character233", "character234", "character235",
    "character236", "character237", "character238", "character239", "character240",
    "character241", "character242", "character243", "character244", "character245",
    "character246", "character247", "character248", "character249", "character250",
    "character251", "character252", "character253", "character254", "character255",
    "character256", "character257", "character258", "character259", "character260",
    "character261", "character262", "character263", "character264", "character265",
    "character266"
  ];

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
        message = 'Changed background back!';
        break;
      case 'dinnerbone': // New code for upside down
        body.classList.add('upside-down-mode');
        message = 'Flipped the site upside down!';
        break;
      case 'landwoman': // Vault code for Landwoman
        const unlockedLandwoman = unlockVaultCharacter('character100'); // Unlock Landwoman (ID: character100)
        message = unlockedLandwoman ? 'Vault character "Landwoman" unlocked!' : 'Vault character "Landwoman" was already unlocked.';
        break;
      case 'crashout': // New vault code case for Crashout
        const unlockedCrashout = unlockVaultCharacter('character101'); // Unlock Crashout (ID: character101)
        message = unlockedCrashout ? 'Vault character "Crashout" unlocked!' : 'Vault character "Crashout" was already unlocked.';
        break;
      case 'riseandshine': // New vault code case for Gordon Freeman
        const unlockedGordon = unlockVaultCharacter('character102'); // Unlock Gordon Freeman (ID: character102)
        message = unlockedGordon ? 'Vault character "Gordon Freeman" unlocked!' : 'Vault character "Gordon Freeman" was already unlocked.';
        break;
      case 'supermarvinlogan': // New vault code case for Brooklyn Guy
        const unlockedBrooklynGuy = unlockVaultCharacter('character103'); // Unlock Brooklyn Guy (ID: character103)
        message = unlockedBrooklynGuy ? 'Vault character "Brooklyn Guy" unlocked!' : 'Vault character "Brooklyn Guy" was already unlocked.';
        break;
      case 'questionmark': // New vault code case for Quie
        const unlockedQuie = unlockVaultCharacter('character104'); // Unlock Quie (ID: character104)
        message = unlockedQuie ? 'Vault character "Quie" unlocked!' : 'Vault character "Quie" was already unlocked.';
        break;
      case 'meettheengineer': // New vault code case for Engineer
        const unlockedEngineer = unlockVaultCharacter('character105'); // Unlock Engineer (ID: character105)
        message = unlockedEngineer ? 'Vault character "Engineer" unlocked!' : 'Vault character "Engineer" was already unlocked.';
        break;
      case 'meetthesoldier': // New vault code case for Soldier
        const unlockedSoldier = unlockVaultCharacter('character106'); // Unlock Soldier (ID: character106)
        message = unlockedSoldier ? 'Vault character "Soldier" unlocked!' : 'Vault character "Soldier" was already unlocked.';
        break;
      case 'meetthescout': // New vault code case for Scout
        const unlockedScout = unlockVaultCharacter('character107'); // Unlock Scout (ID: character107)
        message = unlockedScout ? 'Vault character "Scout" unlocked!' : 'Vault character "Scout" was already unlocked.';
        break;
      case 'thinker': // New vault code case for The Intrusive Thoughts
        const unlockedIntrusiveThoughts = unlockVaultCharacter('character108'); // Unlock The Intrusive Thoughts (ID: character108)
        message = unlockedIntrusiveThoughts ? 'Vault character "The Intrusive Thoughts" unlocked!' : 'Vault character "The Intrusive Thoughts" was already unlocked.';
        break;
      case 'meetthesniper': // New vault code case for Sniper
        const unlockedSniper = unlockVaultCharacter('character109'); // Unlock Sniper (ID: character109)
        message = unlockedSniper ? 'Vault character "Sniper" unlocked!' : 'Vault character "Sniper" was already unlocked.';
        break;
      case 'meetthespy': // New vault code case for Spy
        const unlockedSpy = unlockVaultCharacter('character110'); // Unlock Spy (ID: character110)
        message = unlockedSpy ? 'Vault character "Spy" unlocked!' : 'Vault character "Spy" was already unlocked.';
        break;
      case 'meetthepyro': // New vault code case for Pyro
        const unlockedPyro = unlockVaultCharacter('character111'); // Unlock Pyro (ID: character111)
        message = unlockedPyro ? 'Vault character "Pyro" unlocked!' : 'Vault character "Pyro" was already unlocked.';
        break;
      case 'meetthedemoman': // New vault code case for Demoman
        const unlockedDemoman = unlockVaultCharacter('character112'); // Unlock Demoman (ID: character112)
        message = unlockedDemoman ? 'Vault character "Demoman" unlocked!' : 'Vault character "Demoman" was already unlocked.';
        break;
      case 'ketchup': // New vault code case for Sans
        const unlockedSans = unlockVaultCharacter('character113'); // Unlock Sans (ID: character113)
        message = unlockedSans ? 'Vault character "Sans" unlocked!' : 'Vault character "Sans" was already unlocked.';
        break;
      case 'yummy': // New vault code case for Delicious Pie
        const unlockedPie = unlockVaultCharacter('character114'); // Unlock Delicious Pie (ID: character114)
        message = unlockedPie ? 'Vault character "Delicious Pie" unlocked!' : 'Vault character "Delicious Pie" was already unlocked.';
        break;
      case 'noregrets': // New vault code case for Postal Dude
        const unlockedPostalDude = unlockVaultCharacter('character115'); // Unlock Postal Dude (ID: character115)
        message = unlockedPostalDude ? 'Vault character "Postal Dude" unlocked!' : 'Vault character "Postal Dude" was already unlocked.';
        break;
      case 'bsoda': // New vault code for Baldi
        const unlockedBaldi = unlockVaultCharacter('character116'); // Unlock Baldi (ID: character116)
        message = unlockedBaldi ? 'Vault character "Baldi" unlocked!' : 'Vault character "Baldi" was already unlocked.';
        break;
      case 'judgement': // New vault code for Ultrakill cast
        let newlyUnlockedCount = 0;
        ultrakillCharacterIds.forEach(charId => {
            const unlocked = unlockVaultCharacter(charId);
            if (unlocked) {
                newlyUnlockedCount++;
            }
        });
        if (newlyUnlockedCount === ultrakillCharacterIds.length) {
            message = `Unlocked all ${ultrakillCharacterIds.length} Ultrakill characters!`;
        } else if (newlyUnlockedCount > 0) {
            const totalUltrakillCharacters = ultrakillCharacterIds.length;
            message = `Unlocked ${newlyUnlockedCount} new Ultrakill characters. ${totalUltrakillCharacters - newlyUnlockedCount} were already unlocked.`;
        } else {
             message = `All ${ultrakillCharacterIds.length} Ultrakill characters were already unlocked.`;
        }
        break;
      case 'getfunky':
         const unlockedNyankobflol = unlockVaultCharacter('character145'); // Unlock nyankobflol (ID: character145)
         message = unlockedNyankobflol ? 'Vault character "nyankobflol" unlocked!' : 'Vault character "nyankobflol" was already unlocked.';
         break;
      case 'supersonic': // New vault code for the entire Sonic cast
        let newSonicUnlockedCount = 0;
        sonicCharacterIds.forEach(charId => {
            const unlocked = unlockVaultCharacter(charId);
            if (unlocked) {
                newSonicUnlockedCount++;
            }
        });
        if (newSonicUnlockedCount === sonicCharacterIds.length) {
            message = `Unlocked all ${sonicCharacterIds.length} Sonic characters!`;
        } else if (newSonicUnlockedCount > 0) {
            const totalSonicCharacters = sonicCharacterIds.length;
            message = `Unlocked ${newSonicUnlockedCount} new Sonic characters. ${totalSonicCharacters - newSonicUnlockedCount} were already unlocked.`;
        } else {
             message = `All ${sonicCharacterIds.length} Sonic characters were already unlocked.`;
        }
        break;
      default:
         message = 'Invalid code.';
        break;
    }
    // Display the determined message
    vaultMessageDiv.textContent = message;

    // Optionally clear input after successful entry (or specific entries)
    if (message !== 'Invalid code.') {
        vaultCodeInput.value = '';
    }
  });
}