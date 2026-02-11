import { getPlayableCharacters } from './characterHandler.js';
import { LUCK_EFFECTS } from './luckData.js';
import { renderLuckMenuUI } from './luckRenderer.js';

let activeLuck = JSON.parse(localStorage.getItem('activeLuckEffects') || '{}');
let remainingRolls = parseInt(localStorage.getItem('luckRollsRemaining') ?? '5', 10);
let isJackpotMode = localStorage.getItem('luckJackpotActive') === 'true';

// Store callbacks for UI refreshing
let cachedOnRoll, cachedOnPopulate;

export function setLuckRolls(count) {
    remainingRolls = count;
    localStorage.setItem('luckRollsRemaining', remainingRolls.toString());
}

export function isJackpotActive() {
    return isJackpotMode;
}

export function setJackpotActive(active) {
    isJackpotMode = active;
    localStorage.setItem('luckJackpotActive', active);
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
        
        const getSingleEffect = (bType) => {
            let type;
            if (bType && bType !== 'NONE') {
                const roll = Math.random();
                if (roll < 0.7) {
                    type = bType;
                } else {
                    const remaining = categories.filter(c => c !== bType);
                    type = roll < 0.85 ? remaining[0] : remaining[1];
                }
            } else {
                type = categories[Math.floor(Math.random() * categories.length)];
            }
            const pool = LUCK_EFFECTS[type];
            const data = pool[Math.floor(Math.random() * pool.length)];
            return { type, name: data.name, description: data.description };
        };

        if (isJackpotMode) {
            const results = [];
            const seenNames = new Set();
            while (results.length < 3) {
                const effect = getSingleEffect(betType);
                if (!seenNames.has(effect.name)) {
                    seenNames.add(effect.name);
                    results.push(effect);
                }
            }
            activeLuck[selectedChar] = { isJackpot: true, effects: results };
            
            remainingRolls--;
            localStorage.setItem('luckRollsRemaining', remainingRolls.toString());
            localStorage.setItem('activeLuckEffects', JSON.stringify(activeLuck));
            
            // Callback expects a specific format for the display; for jackpot we send a summary
            callback('JACKPOT', { name: results.map(r => r.name).join(', '), description: 'Triple effects applied!' }, remainingRolls);
        } else {
            const effect = getSingleEffect(betType);
            activeLuck[selectedChar] = {
                type: effect.type,
                effect: effect.name,
                description: effect.description
            };
            remainingRolls--;
            localStorage.setItem('luckRollsRemaining', remainingRolls.toString());
            localStorage.setItem('activeLuckEffects', JSON.stringify(activeLuck));
            callback(effect.type, { name: effect.name, description: effect.description }, remainingRolls);
        }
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
        const onJackpotToggle = (active) => {
            if (active && !isJackpotMode) {
                setJackpotActive(true);
                setLuckRolls(remainingRolls * 2);
            }
        };
        renderLuckMenuUI(luckOverlay, activeLuck, onRoll, onPopulate, remainingRolls, isJackpotMode, onJackpotToggle);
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
        if (data.isJackpot && Array.isArray(data.effects)) {
            data.effects.forEach(eff => {
                instructions += `- **${name}** is affected by the following status: ${eff.description}\n`;
            });
        } else {
            // We omit the name of the effect (data.effect) to prevent the AI from blurting it out
            instructions += `- **${name}** is affected by the following status: ${data.description}\n`;
        }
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
    
    // Reset Jackpot
    setJackpotActive(false);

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