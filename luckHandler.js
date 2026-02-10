import { getPlayableCharacters } from './characterHandler.js';
import { LUCK_EFFECTS } from './luckData.js';
import { renderLuckMenuUI } from './luckRenderer.js';

let activeLuck = JSON.parse(localStorage.getItem('activeLuckEffects') || '{}');
let remainingRolls = parseInt(localStorage.getItem('luckRollsRemaining') ?? '5', 10);

// Store callbacks for UI refreshing
let cachedOnRoll, cachedOnPopulate;

export function setLuckRolls(count) {
    remainingRolls = count;
    localStorage.setItem('luckRollsRemaining', remainingRolls.toString());
}

export function setupLuckMenu() {
    const luckOverlay = document.getElementById('luck-overlay');
    
    const onRoll = (selectedChar, betType, callback) => {
        if (!selectedChar) {
            alert("Please select a character first!");
            return false;
        }

        if (remainingRolls <= 0) {
            alert("No rolls remaining! Generate a script to replenish your luck.");
            return false;
        }

        if (activeLuck[selectedChar]) {
            alert(`${selectedChar} already has an active effect! You must wait until the next generation for it to wear off.`);
            return false;
        }

        const categories = ['TAINT', 'BUFF', 'NEUTRALITY'];
        let type;

        if (betType && betType !== 'NONE') {
            // Weighted roll: 70% chance for the bet category, 15% for each of the other two.
            const roll = Math.random();
            if (roll < 0.7) {
                type = betType;
            } else {
                const remaining = categories.filter(c => c !== betType);
                type = roll < 0.85 ? remaining[0] : remaining[1];
            }
        } else {
            // Standard fair 1/3 distribution
            type = categories[Math.floor(Math.random() * categories.length)];
        }

        const effectPool = LUCK_EFFECTS[type];
        const effectData = effectPool[Math.floor(Math.random() * effectPool.length)];

        activeLuck[selectedChar] = {
            type: type,
            effect: effectData.name,
            description: effectData.description
        };

        remainingRolls--;
        localStorage.setItem('luckRollsRemaining', remainingRolls.toString());
        localStorage.setItem('activeLuckEffects', JSON.stringify(activeLuck));
        callback(type, effectData, remainingRolls);
        return true;
    };

    const onPopulate = (charSelect) => {
        charSelect.innerHTML = '<option value="">-- Select Character --</option>';
        const playable = getPlayableCharacters();
        playable.forEach(char => {
            const opt = document.createElement('option');
            opt.value = char.name;
            opt.textContent = char.name;
            charSelect.appendChild(opt);
        });
    };

    cachedOnRoll = onRoll;
    cachedOnPopulate = onPopulate;

    const luckButton = document.getElementById('luck-button');
    luckButton.addEventListener('click', () => {
        renderLuckMenuUI(luckOverlay, activeLuck, onRoll, onPopulate, remainingRolls);
        luckOverlay.style.display = 'flex';
    });

    luckOverlay.addEventListener('click', (e) => {
        if (e.target === luckOverlay) luckOverlay.style.display = 'none';
    });
}

// removed internal updateActiveLuckUI() {}
// removed internal saveLuck() {}
// removed internal populateLuckDropdown() {}

export function getLuckInstructions(activeCharacterNames) {
    let instructions = "";
    const currentLuck = JSON.parse(localStorage.getItem('activeLuckEffects') || '{}');
    
    const relevantLuck = activeCharacterNames.filter(name => currentLuck[name]);
    if (relevantLuck.length === 0) return "";

    instructions += "\n\n**TEMPORARY STATUS EFFECTS (LUCK SYSTEM):**\nThe following characters are affected by magical buffs, taints, or neutralities for this episode. You MUST incorporate these specific conditions into their behavior and the plot events affecting them. **CRITICAL:** You are strictly forbidden from mentioning the names of these effects (e.g., don't have a character say 'I have Plot Armor') in the script. These are internal narrative directives only.\n";
    
    relevantLuck.forEach(name => {
        const data = currentLuck[name];
        // We omit the name of the effect (data.effect) to prevent the AI from blurting it out
        instructions += `- **${name}** is affected by the following status: ${data.description}\n`;
    });

    return instructions;
}

export function consumeLuckEffects(activeCharacterNames) {
    const currentLuck = JSON.parse(localStorage.getItem('activeLuckEffects') || '{}');
    activeCharacterNames.forEach(name => {
        if (currentLuck[name]) {
            delete currentLuck[name];
        }
    });
    
    // Replenish rolls
    remainingRolls = 5;
    localStorage.setItem('luckRollsRemaining', '5');
    
    localStorage.setItem('activeLuckEffects', JSON.stringify(currentLuck));
    activeLuck = currentLuck;

    // Check if user is currently looking at the Luck Menu
    const luckOverlay = document.getElementById('luck-overlay');
    if (luckOverlay && luckOverlay.style.display === 'flex') {
        import('./luckRenderer.js').then(m => {
            m.showLuckRefreshScreen(luckOverlay, activeLuck, cachedOnRoll, cachedOnPopulate, remainingRolls);
        });
    }
}