import { getPlayableCharacters } from './characterHandler.js';

const LUCK_EFFECTS = {
    TAINT: [
        { name: "Glass Bones", description: "They are extremely fragile; any minor physical contact causes them immense pain or injury." },
        { name: "Social Pariah", description: "Every other character finds them inexplicably repulsive or annoying, avoiding them or being rude." },
        { name: "The Jinx", description: "They accidentally cause disasters for themselves and anyone they try to help." },
        { name: "Cloud of Gloom", description: "They are followed by a literal small rain cloud that dampens their spirit and makes them fail at tasks." },
        { name: "Mute Curse", description: "They are completely unable to speak for the entire episode, forced to use gestures that others might misunderstand." }
    ],
    BUFF: [
        { name: "Plot Armor", description: "They are impossibly lucky; dangerous situations somehow always resolve in their favor by pure coincidence." },
        { name: "Heroic Might", description: "They possess temporary super-strength and confidence, capable of overcoming any physical obstacle." },
        { name: "Golden Tongue", description: "They are incredibly persuasive; every character they speak to is inclined to agree with or admire them." },
        { name: "Genius Spark", description: "They have a sudden surge of intellect, allowing them to solve the main conflict with ease." },
        { name: "Fortune's Favorite", description: "They constantly find useful items or shortcuts that perfectly suit their needs." }
    ],
    NEUTRALITY: [
        { name: "Narrator's Focus", description: "The narration describes their every mundane action in excessive, dramatic detail, though it doesn't change their luck." },
        { name: "Fashion Icon", description: "They are wearing an incredibly elaborate, glowing, and distracting outfit that everyone comments on." },
        { name: "Gravity-Defiant", description: "They are slightly lighter than air, occasionally floating a few inches off the ground or bouncing higher than normal." },
        { name: "Echoing Voice", description: "Their voice boomerangs back at them, causing every line of dialogue to be repeated twice in the script." },
        { name: "Monologue Virus", description: "They have a compulsive need to explain their inner thoughts in long, slightly poetic monologues." }
    ]
};

let activeLuck = JSON.parse(localStorage.getItem('activeLuckEffects') || '{}');

export function setupLuckMenu() {
    const luckOverlay = document.getElementById('luck-overlay');
    luckOverlay.innerHTML = `
        <div id="luck-box" style="width: 100%; max-width: 450px;">
            <button id="close-luck" class="close-overlay" style="position: absolute; top: 10px; right: 15px; background: none; border: none; font-size: 30px; cursor: pointer; color: #555;">&times;</button>
            <h2 style="color: #4CAF50; border-bottom: 2px solid #4CAF50; padding-bottom: 5px; margin-bottom: 20px;">Luck Menu</h2>
            <p>Roll the dice for a character to give them a temporary status effect for the next generation.</p>
            
            <div class="luck-input-group" style="display: flex; flex-direction: column; gap: 15px; margin-bottom: 25px;">
                <select id="luck-char-select" style="padding: 12px; border-radius: 8px; border: 1px solid #ccc; font-size: 16px;"></select>
                <div id="dice-roll-container" style="display: flex; justify-content: center; align-items: center; gap: 20px;">
                    <div id="roll-dice-btn" style="font-size: 60px; cursor: pointer; transition: transform 0.2s; user-select: none;">🎲</div>
                    <div id="roll-result" style="flex-grow: 1; min-height: 60px; display: flex; flex-direction: column; justify-content: center;">
                        <span style="color: #888; font-style: italic;">Select a character and roll...</span>
                    </div>
                </div>
            </div>

            <h3 style="font-size: 1.1em; margin-bottom: 10px; color: #4CAF50;">Active Effects</h3>
            <div id="active-luck-list" style="max-height: 200px; overflow-y: auto; display: flex; flex-direction: column; gap: 8px;"></div>
        </div>
    `;

    const luckButton = document.getElementById('luck-button');
    const closeLuckButton = document.getElementById('close-luck');
    const charSelect = document.getElementById('luck-char-select');
    const rollBtn = document.getElementById('roll-dice-btn');
    const resultDiv = document.getElementById('roll-result');
    const luckListDiv = document.getElementById('active-luck-list');

    function updateActiveLuckUI() {
        luckListDiv.innerHTML = '';
        const entries = Object.entries(activeLuck);
        if (entries.length === 0) {
            luckListDiv.innerHTML = '<p style="color: #999; font-size: 0.9em; font-style: italic;">No active luck effects.</p>';
            return;
        }

        entries.forEach(([charName, data]) => {
            const item = document.createElement('div');
            const color = data.type === 'BUFF' ? '#4CAF50' : (data.type === 'TAINT' ? '#d32f2f' : '#2196F3');
            item.style.cssText = `padding: 10px; background: rgba(0,0,0,0.05); border-radius: 6px; border-left: 4px solid ${color}; display: flex; justify-content: space-between; align-items: center;`;
            item.innerHTML = `
                <div>
                    <strong style="color: ${color}">${charName}</strong>: ${data.effect}
                    <div style="font-size: 0.8em; color: #666;">${data.description}</div>
                </div>
                <button class="remove-luck" data-char="${charName}" style="background: none; border: none; color: #d32f2f; cursor: pointer; font-weight: bold; font-size: 18px; padding: 0 5px;">&times;</button>
            `;
            item.querySelector('.remove-luck').addEventListener('click', () => {
                delete activeLuck[charName];
                saveLuck();
                updateActiveLuckUI();
            });
            luckListDiv.appendChild(item);
        });
    }

    function saveLuck() {
        localStorage.setItem('activeLuckEffects', JSON.stringify(activeLuck));
    }

    function populateLuckDropdown() {
        charSelect.innerHTML = '<option value="">-- Select Character --</option>';
        const playable = getPlayableCharacters().sort((a, b) => a.name.localeCompare(b.name));
        playable.forEach(char => {
            const opt = document.createElement('option');
            opt.value = char.name;
            opt.textContent = char.name;
            charSelect.appendChild(opt);
        });
    }

    rollBtn.addEventListener('click', () => {
        const selectedChar = charSelect.value;
        if (!selectedChar) {
            alert("Please select a character first!");
            return;
        }

        rollBtn.style.transform = 'rotate(360deg)';
        setTimeout(() => rollBtn.style.transform = 'rotate(0deg)', 200);

        const categories = ['TAINT', 'BUFF', 'NEUTRALITY'];
        const type = categories[Math.floor(Math.random() * categories.length)];
        const effectPool = LUCK_EFFECTS[type];
        const effectData = effectPool[Math.floor(Math.random() * effectPool.length)];

        activeLuck[selectedChar] = {
            type: type,
            effect: effectData.name,
            description: effectData.description
        };

        const color = type === 'BUFF' ? '#4CAF50' : (type === 'TAINT' ? '#d32f2f' : '#2196F3');
        resultDiv.innerHTML = `
            <span style="font-weight: bold; color: ${color}">${type}: ${effectData.name}</span>
            <span style="font-size: 0.85em; color: #555;">${effectData.description}</span>
        `;

        saveLuck();
        updateActiveLuckUI();
    });

    luckButton.addEventListener('click', () => {
        populateLuckDropdown();
        updateActiveLuckUI();
        luckOverlay.style.display = 'flex';
        
        // Handle dark mode for luck box
        const luckBox = document.getElementById('luck-box');
        if (document.body.classList.contains('dark-mode')) {
            luckBox.style.backgroundColor = '#1a1a1a';
            luckBox.style.color = '#e0e0e0';
            charSelect.style.backgroundColor = '#2b2b3a';
            charSelect.style.color = '#eee';
            charSelect.style.borderColor = '#555';
        } else {
            luckBox.style.backgroundColor = '#f9f9f9';
            luckBox.style.color = '#1a1a1a';
            charSelect.style.backgroundColor = '#fff';
            charSelect.style.color = '#333';
            charSelect.style.borderColor = '#ccc';
        }
    });

    closeLuckButton.addEventListener('click', () => luckOverlay.style.display = 'none');
    luckOverlay.addEventListener('click', (e) => {
        if (e.target === luckOverlay) luckOverlay.style.display = 'none';
    });
}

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