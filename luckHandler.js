import { getPlayableCharacters } from './characterHandler.js';
import { LUCK_EFFECTS } from './luckData.js';
import { renderLuckMenuUI } from './luckRenderer.js';

let activeLuck = JSON.parse(localStorage.getItem('activeLuckEffects') || '{}');

// removed constant LUCK_EFFECTS logic (moved to luckData.js)

export function setupLuckMenu() {
    const luckOverlay = document.getElementById('luck-overlay');
    
    // removed internal luckOverlay.innerHTML construction (moved to luckRenderer.js)

    const onRoll = (selectedChar, callback) => {
        if (!selectedChar) {
            alert("Please select a character first!");
            return;
        }

        if (activeLuck[selectedChar]) {
            alert(`${selectedChar} already has an active effect! You must wait until the next generation for it to wear off.`);
            return;
        }

        const categories = ['TAINT', 'BUFF', 'NEUTRALITY'];
        const type = categories[Math.floor(Math.random() * categories.length)];
        const effectPool = LUCK_EFFECTS[type];
        const effectData = effectPool[Math.floor(Math.random() * effectPool.length)];

        activeLuck[selectedChar] = {
            type: type,
            effect: effectData.name,
            description: effectData.description
        };

        localStorage.setItem('activeLuckEffects', JSON.stringify(activeLuck));
        callback(type, effectData);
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

    const luckButton = document.getElementById('luck-button');
    luckButton.addEventListener('click', () => {
        renderLuckMenuUI(luckOverlay, activeLuck, onRoll, onPopulate);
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

    instructions += "\n\n**TEMPORARY STATUS EFFECTS (LUCK SYSTEM):**\nThe following characters are affected by magical buffs, taints, or neutralities for this episode. You MUST incorporate these specific conditions into their behavior and the plot events affecting them:\n";
    
    relevantLuck.forEach(name => {
        const data = currentLuck[name];
        instructions += `- **${name}** is under a **${data.type}** called "${data.effect}": ${data.description}\n`;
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
    localStorage.setItem('activeLuckEffects', JSON.stringify(currentLuck));
    activeLuck = currentLuck;
}