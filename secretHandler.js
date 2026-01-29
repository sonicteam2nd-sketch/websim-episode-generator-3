import { allCharactersData, unlockVaultCharacter } from './characterHandler.js';

/**
 * Handles secret click behavior on the main title.
 */
export function setupSecretUnlock(mainTitle) {
    let pPressCount = 0;
    mainTitle.addEventListener('click', (event) => {
        // Only trigger if clicking the first letter "S" (the specific span)
        if (event.target.id === 'secret-trigger') {
            pPressCount++;
            if (pPressCount >= 3) {
                let unlockedCount = 0;
                allCharactersData.forEach(char => {
                    // "Mysterious Book" (character347) is unaffected by the title secret
                    if (char.isVault && char.id !== 'character347') {
                        if (unlockVaultCharacter(char.id)) {
                            unlockedCount++;
                        }
                    }
                });
                const overlay = document.createElement('div');
                overlay.id = 'secret-discovery-overlay';
                overlay.style.cssText = `
                    position: fixed; top: 0; left: 0; width: 100%; height: 100%;
                    background: rgba(0,0,0,0.85); display: flex; justify-content: center;
                    align-items: center; z-index: 10000; animation: fadeIn 0.5s ease;
                `;
                
                const box = document.createElement('div');
                box.style.cssText = `
                    background: ${document.body.classList.contains('dark-mode') ? '#1a1a2e' : '#fff'};
                    color: ${document.body.classList.contains('dark-mode') ? '#e0e0e0' : '#333'};
                    padding: 35px; border-radius: 20px; max-width: 420px; text-align: center;
                    border: 4px solid #4CAF50; box-shadow: 0 15px 50px rgba(0,0,0,0.6);
                    font-family: 'Inter', sans-serif;
                `;

                const title = unlockedCount > 0 ? "Vault Override Successful" : "Security Verified";
                const icon = unlockedCount > 0 ? "🔓" : "🛡️";
                const message = unlockedCount > 0 
                    ? `You've bypassed the standard security protocols! <strong>${unlockedCount}</strong> hidden character entries have been forcibly decrypted and added to your roster.`
                    : "The system is already fully decrypted. All known vault entities are currently accessible in your database.";

                box.innerHTML = `
                    <div style="font-size: 60px; margin-bottom: 20px; filter: drop-shadow(0 0 10px rgba(76, 175, 80, 0.5));">${icon}</div>
                    <h3 style="color: #4CAF50; margin-bottom: 15px; font-size: 1.5em; text-transform: uppercase; letter-spacing: 1px;">${title}</h3>
                    <p style="line-height: 1.6; margin-bottom: 20px; font-size: 1.1em;">
                        ${message}
                    </p>
                    <button id="close-secret-popup" style="
                        background: #4CAF50; color: white; border: none; padding: 12px 25px; 
                        border-radius: 8px; cursor: pointer; font-weight: bold; width: 100%;
                        transition: transform 0.2s, background 0.2s;
                    ">Acknowledge</button>
                `;
                
                overlay.appendChild(box);
                document.body.appendChild(overlay);
                
                const closeBtn = document.getElementById('close-secret-popup');
                closeBtn.addEventListener('mouseover', () => closeBtn.style.background = '#43A047');
                closeBtn.addEventListener('mouseout', () => closeBtn.style.background = '#4CAF50');
                closeBtn.addEventListener('click', () => {
                    overlay.style.opacity = '0';
                    overlay.style.transition = 'opacity 0.3s ease';
                    setTimeout(() => overlay.remove(), 300);
                });

                pPressCount = 0;
            }
        } else {
            pPressCount = 0;
        }
    });
}