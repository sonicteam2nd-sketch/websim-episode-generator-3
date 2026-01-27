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
                    if (char.isVault) {
                        if (unlockVaultCharacter(char.id)) {
                            unlockedCount++;
                        }
                    }
                });
                if (unlockedCount > 0) {
                    alert(`Unlocked ${unlockedCount} new vault characters!`);
                } else {
                    alert('All vault characters were already unlocked!');
                }
                pPressCount = 0;
            }
        } else {
            pPressCount = 0;
        }
    });
}