import { unlockVaultCharacter, lockAllVaultCharacters, allCharactersData, unlockedVaultCharacterIds } from './characterHandler.js';
import { vaultCodes } from './vaultCodes.js';

export function setupVault() {
  const vaultOverlay = document.getElementById('vault-overlay');
  
  vaultOverlay.innerHTML = `
      <div id="vault-box">
          <button id="close-vault">&times;</button>
          <h2>The Vault</h2>
          <p>Enter a secret code:</p>
          <input type="text" id="vault-code-input" placeholder="Enter code here...">
          <button id="vault-submit">Submit Code</button>
          <div id="vault-message"></div>
          <div id="vault-codes-section" class="collapsed">
              <h3 id="toggle-vault-codes">Known Codes ▼</h3>
              <div id="vault-codes-list"></div>
          </div>
      </div>
  `;

  const vaultButton = document.getElementById('vault-button');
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

  // removed static vaultCodes object {}

  // Render known codes
  function renderKnownCodes() {
    vaultCodesListDiv.innerHTML = ''; 

    // Logic for Mysterious Book requirement
    const vaultChars = allCharactersData.filter(c => c.isVault && c.id !== 'character347');
    const allOthersUnlocked = vaultChars.length > 0 && vaultChars.every(c => unlockedVaultCharacterIds.has(c.id));

    Object.keys(vaultCodes).forEach(code => {
      // Hide crypticwriting unless all others are unlocked
      if (code === 'crypticwriting' && !allOthersUnlocked) return;

      const codeInfo = vaultCodes[code];
      const p = document.createElement('p');
      let displayText = `<strong>${code}</strong>`;
      
      // Suppression for crypticwriting to keep it descriptionless
      if (code !== 'crypticwriting') {
        if (codeInfo.description) {
          displayText += ` - <em>${codeInfo.description}</em>`;
        } else if (codeInfo.type === 'character' && codeInfo.name) {
          displayText += ` - <em>Unlocks ${codeInfo.name}</em>`;
        }
      }
      
      p.innerHTML = displayText;
      vaultCodesListDiv.appendChild(p);
    });

    const isHiddenHopeUnlocked = localStorage.getItem('hiddenHopeUnlocked') === 'true';
    if (!isHiddenHopeUnlocked) {
        const hintP = document.createElement('p');
        hintP.textContent = "Hint: Fifty clicks on the Dark Mode toggle in Global Settings."; 
        hintP.style.marginTop = '1000px'; 
        hintP.style.fontSize = '0.8em';
        hintP.style.fontStyle = 'normal';
        hintP.style.opacity = '0.5';
        vaultCodesListDiv.appendChild(hintP);
    }
  }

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
    renderKnownCodes(); // Refresh list to check for newly usable secret codes
    vaultOverlay.style.display = 'flex';
    vaultMessageDiv.textContent = ''; 
  });

  closeVaultButton.addEventListener('click', () => {
    vaultOverlay.style.display = 'none';
    vaultCodeInput.value = ''; 
    vaultMessageDiv.textContent = ''; 
  });

  vaultOverlay.addEventListener('click', (event) => {
    if (event.target === vaultOverlay) {
      vaultOverlay.style.display = 'none';
      vaultCodeInput.value = ''; 
      vaultMessageDiv.textContent = ''; 
    }
  });

  vaultSubmitButton.addEventListener('click', () => {
    const code = vaultCodeInput.value.trim().toLowerCase();
    const body = document.body;
    vaultMessageDiv.textContent = ''; 

    const codeInfo = vaultCodes[code];

    // Logic for Mysterious Book requirement
    const vaultChars = allCharactersData.filter(c => c.isVault && c.id !== 'character347');
    const allOthersUnlocked = vaultChars.length > 0 && vaultChars.every(c => unlockedVaultCharacterIds.has(c.id));

    let message = 'Invalid code.';

    if (codeInfo) {
      if (code === 'crypticwriting' && !allOthersUnlocked) {
        vaultMessageDiv.textContent = "Don't skip ahead.";
        return;
      }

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

        if (newlyUnlockedCount > 0) {
          if (codeInfo.unlockMessage && newlyUnlockedCount === codeInfo.ids.length) {
            message = codeInfo.unlockMessage;
          } else {
            const genericSuccess = [
              `Access granted. ${codeInfo.name} has joined the roster.`,
              `The archives have opened! ${newlyUnlockedCount} new ${codeInfo.name} entry discovered.`,
              `Something new has been unearthed... It's ${codeInfo.name}!`,
              `Unlocked ${newlyUnlockedCount} ${codeInfo.name} characters. Get funky!`,
              `Signal received. ${codeInfo.name} is now available.`
            ];
            message = genericSuccess[Math.floor(Math.random() * genericSuccess.length)];
          }
        } else {
          const alreadyUnlocked = [
            `You've already uncovered the secrets of ${codeInfo.name}.`,
            `${codeInfo.name} is already here. No need to double dip!`,
            `The vault stays shut. ${codeInfo.name} was already free.`,
            `Archives show ${codeInfo.name} is already in the database.`
          ];
          message = alreadyUnlocked[Math.floor(Math.random() * alreadyUnlocked.length)];
        }
      }
    }
    
    vaultMessageDiv.textContent = message;

    if (message !== 'Invalid code.' && message !== 'Rainbow mode not activated.') {
      vaultCodeInput.value = '';
      renderKnownCodes(); // Refresh list immediately after a successful unlock
    }
  });
}