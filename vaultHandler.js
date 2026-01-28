import { unlockVaultCharacter, lockAllVaultCharacters } from './characterHandler.js';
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
  const codesPaper = document.getElementById('vault-codes-paper');

  const PAPER_KEY = 'vault_codes_paper_found';

  // Handle Paper Logic
  const checkPaperState = () => {
    const isFound = localStorage.getItem(PAPER_KEY) === 'true';
    if (isFound) {
      if (codesPaper) codesPaper.style.display = 'none';
      if (vaultCodesSection) vaultCodesSection.style.display = 'block';
    } else {
      if (codesPaper) codesPaper.style.display = 'block';
      if (vaultCodesSection) vaultCodesSection.style.display = 'none';
    }
  };

  if (codesPaper) {
    codesPaper.addEventListener('click', () => {
      localStorage.setItem(PAPER_KEY, 'true');
      
      // Create a unique, narrative-driven message overlay
      const overlay = document.createElement('div');
      overlay.id = 'paper-discovery-overlay';
      overlay.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(0,0,0,0.8); display: flex; justify-content: center;
        align-items: center; z-index: 9999; animation: fadeIn 0.4s ease;
      `;
      
      const box = document.createElement('div');
      box.style.cssText = `
        background: ${document.body.classList.contains('dark-mode') ? '#2b2b3a' : '#fff'};
        color: ${document.body.classList.contains('dark-mode') ? '#eee' : '#333'};
        padding: 30px; border-radius: 15px; max-width: 400px; text-align: center;
        border: 4px solid #4CAF50; box-shadow: 0 10px 40px rgba(0,0,0,0.5);
      `;
      
      box.innerHTML = `
        <div style="font-size: 50px; margin-bottom: 15px;">📜</div>
        <h3 style="color: #4CAF50; margin-bottom: 10px;">Archive Memo Found</h3>
        <p style="font-style: italic; line-height: 1.6;">
          "The ink is faded, and the edges are singed, but the writing is clear. You've uncovered the 'Keys of the Unseen'—a list of phrases intended to break the seals of the Vault."
        </p>
        <p style="margin-top: 15px; font-weight: bold; color: #4CAF50;">Check the 'Known Codes' in your Vault menu!</p>
        <button id="close-paper-discovery" style="margin-top: 20px; width: 100%;">Understood</button>
      `;
      
      overlay.appendChild(box);
      document.body.appendChild(overlay);
      
      document.getElementById('close-paper-discovery').addEventListener('click', () => {
        overlay.style.opacity = '0';
        setTimeout(() => overlay.remove(), 300);
      });

      checkPaperState();
    });
  }

  checkPaperState();

  // Map codes to character ID arrays for easier management
  const vaultCodes = {
    'redtime': { type: 'effect', description: 'Changes the background to a red gradient.', action: (body) => {
        body.classList.add('red-mode');
        if (body.classList.contains('dark-mode')) {
          body.classList.add('dark-mode'); // Re-add dark-mode if present to ensure proper layering
        }
        return 'Applied "Red Time"!';
    }},
    'changeitback': { type: 'effect', description: 'Resets the background to its original state.', action: (body) => {
        body.classList.remove('red-mode', 'upside-down-mode', 'rainbow-mode', 'classic-mode');
        return 'Changed background back!';
    }},
    'dinnerbone': { type: 'effect', description: 'Flips the entire website upside down.', action: (body) => {
        body.classList.add('upside-down-mode');
        return 'Flipped the site upside down!';
    }},
    'idontwantthemanymore': { type: 'effect', description: 'Locks all currently unlocked Vault characters.', action: (body) => {
        lockAllVaultCharacters();
        return 'All vault characters have been locked.';
    }},
    'classic': { type: 'effect', description: 'Applies a classic-style orange gradient background.', action: (body) => {
        body.classList.add('classic-mode');
        return 'Applied "Classic Mode"!';
    }},
    'ilovedisco': { type: 'effect', description: 'Activates an animated rainbow background (Epilepsy Warning).', action: (body) => {
        const confirmDisco = confirm('WARNING: Activating "ilovedisco" mode may cause potential epilepsy. Are you sure you want to proceed?');
        if (confirmDisco) {
          body.classList.add('rainbow-mode');
          return 'Time to get funky!';
        } else {
          return 'Rainbow mode not activated.';
        }
    }},
    'riseandshine': { type: 'character', ids: ["character102"], name: "Gordon Freeman" },
    'supermarvinlogan': { type: 'character', ids: ["character103"], name: "Brooklyn Guy" },
    'questionmark': { type: 'character', ids: ["character104"], name: "Quie" },
    'meettheengineer': { type: 'character', ids: ["character105"], name: "Engineer" },
    'meetthesoldier': { type: 'character', ids: ["character106"], name: "Soldier" },
    'meetthescout': { type: 'character', ids: ["character107"], name: "Scout" },
    'thinker': { type: 'character', ids: ["character108"], name: "The Intrusive Thoughts" },
    'meetthesniper': { type: 'character', ids: ["character109"], name: "Sniper" },
    'meetthespy': { type: 'character', ids: ["character110"], name: "Spy" },
    'meetthepyro': { type: 'character', ids: ["character111"], name: "Pyro" },
    'meetthedemoman': { type: 'character', ids: ["character112"], name: "Demoman" },
    'ketchup': { type: 'character', ids: ["character113"], name: "Sans" },
    'yummy': { type: 'character', ids: ["character114"], name: "Delicious Pie" },
    'noregerts': { type: 'character', ids: ["character115"], name: "Postal Dude" },
    'bsoda': { type: 'character', ids: ["character116"], name: "Baldi" },
    'judgement': { type: 'character', ids: ultrakillCharacters.map(char => char.id), name: "Ultrakill", description: "Unlocks the entire Ultrakill cast (28 characters)." },
    'getfunky': { type: 'character', ids: ["character145"], name: "nyankobflol", description: "Unlocks nyankobflol." },
    'supersonic': { type: 'character', ids: [...sonicCharactersPart1, ...sonicCharactersPart2].map(char => char.id), name: "Sonic", description: "Unlocks a massive collection of 119 characters from across the Sonic franchise." },
    'meettheteam': { type: 'character', ids: tf2Characters.map(char => char.id), name: "TF2", description: "Unlocks all 9 Team Fortress 2 mercenaries." },
    'misc': { type: 'character', ids: otherVaultCharacters.map(char => char.id), name: "Miscellaneous", description: "Unlocks various extra characters from the vault." },
    'meettheheavy': { type: 'character', ids: ["character146"], name: "Heavy", description: "Unlocks the Heavy from TF2." },
    'meetthemedic': { type: 'character', ids: ["character147"], name: "Medic", description: "Unlocks the Medic from TF2." },
    'jackiesbox': { type: 'character', ids: ["character267"], name: "The Mimic (FNAF)", description: "Unlocks The Mimic." },
    'hoptothemoon': { type: 'character', ids: ["character268"], name: "Hoppy Hopscotch", description: "Unlocks Hoppy Hopscotch." },
    'meltaway': { type: 'character', ids: ["character269"], name: "Melt", description: "Unlocks Melt." },
    'purehatred': { type: 'character', ids: ["character270"], name: "1x1x1x1", description: "Unlocks the 1x1x1x1 entity." },
    'deepsleep': { type: 'character', ids: ["character273"], name: "Catnap", description: "Unlocks Catnap." }, 
    'shadowsdietwice': { type: 'character', ids: ["character274"], name: "Two Time", description: "Unlocks Two Time." }, 
    'r/conservative': { type: 'character', ids: ["character275"], name: "500 Reddit Users", description: "Unlocks the 500 Reddit Users collective." },
    'ahhfreshmeat': { type: 'character', ids: ["character276"], name: "Pursuer", description: "Unlocks the Pursuer." },
    'ermactually': { type: 'character', ids: ["character277"], name: "A Quarter Of Twitters Userbase", description: "Unlocks a quarter of Twitter's userbase." },
    'toocoolforu': { type: 'character', ids: ["character278", "character279"], name: "the Hacker & the Kid", description: "Unlocks c00lkidd and 007n7." },
    'greatestofall': { type: 'character', ids: ["character281"], name: "Simon Smoke", description: "Unlocks the egocentric dragon Simon Smoke." },
  };

  // Render known codes
  function renderKnownCodes() {
    vaultCodesListDiv.innerHTML = ''; // Clear existing list
    Object.keys(vaultCodes).forEach(code => {
      const codeInfo = vaultCodes[code];
      const p = document.createElement('p');
      let displayText = `<strong>${code}</strong>`;
      
      if (codeInfo.description) {
        displayText += ` - <em>${codeInfo.description}</em>`;
      } else if (codeInfo.type === 'character' && codeInfo.name) {
        displayText += ` - <em>Unlocks ${codeInfo.name}</em>`;
      }
      
      p.innerHTML = displayText;
      vaultCodesListDiv.appendChild(p);
    });

    // Add hint for hidden modifier if not unlocked
    const isHiddenHopeUnlocked = localStorage.getItem('hiddenHopeUnlocked') === 'true';
    
    if (!isHiddenHopeUnlocked) {
        const hintP = document.createElement('p');
        // Hint text: "fifty times. dark toggle."
        hintP.textContent = "Hint: Fifty clicks on the 🌙 toggle."; 
        hintP.style.marginTop = '50px'; 
        hintP.style.fontSize = '0.8em';
        hintP.style.fontStyle = 'normal';
        hintP.style.opacity = '0.5';
        vaultCodesListDiv.appendChild(hintP);
    }
  }

  // Set initial state of the toggle button and section visibility
  if (vaultCodesSection.classList.contains('collapsed')) {
    toggleVaultCodesButton.textContent = 'Known Codes ▼';
  } else {
    toggleVaultCodesButton.textContent = 'Known Codes ▲';
  }

  renderKnownCodes();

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

    const codeInfo = vaultCodes[code];

    let message = 'Invalid code.';

    if (codeInfo) {
      if (codeInfo.type === 'effect') {
        message = codeInfo.action(body);
      } else if (codeInfo.type === 'character') {
        let newlyUnlockedCount = 0;
        codeInfo.ids.forEach(charId => {
          const unlocked = unlockVaultCharacter(charId);
          if (unlocked) {
            newlyUnlockedCount++;
          }
        });
        if (newlyUnlockedCount === codeInfo.ids.length) {
          message = `Unlocked all ${codeInfo.ids.length} ${codeInfo.name} characters!`;
        } else if (newlyUnlockedCount > 0) {
          const totalCharacters = codeInfo.ids.length;
          message = `Unlocked ${newlyUnlockedCount} new ${codeInfo.name} characters. ${totalCharacters - newlyUnlockedCount} were already unlocked.`;
        } else {
          message = `All ${codeInfo.ids.length} ${codeInfo.name} characters were already unlocked.`;
        }
      }
    }
    
    vaultMessageDiv.textContent = message;

    // Optionally clear input after successful entry (or specific entries)
    if (message !== 'Invalid code.' && message !== 'Rainbow mode not activated.') {
      vaultCodeInput.value = '';
    }
  });
}