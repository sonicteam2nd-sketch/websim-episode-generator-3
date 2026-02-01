import { getPlayableCharacters } from './characterHandler.js';

const LUCK_EFFECTS = {
    TAINT: [
        { name: "Glass Bones", description: "They are extremely fragile; any minor physical contact causes them immense pain or injury." },
        { name: "Social Pariah", description: "Every other character finds them inexplicably repulsive or annoying, avoiding them or being rude." },
        { name: "The Jinx", description: "They accidentally cause disasters for themselves and anyone they try to help." },
        { name: "Cloud of Gloom", description: "They are followed by a literal small rain cloud that dampens their spirit and makes them fail at tasks." },
        { name: "Mute Curse", description: "They are completely unable to speak for the entire episode, forced to use gestures that others might misunderstand." },
        { name: "Wild Curse", description: "They transform into a random animal for the entire episode, though they retain their normal personality and ability to speak English." },
        { name: "Pocket Sand", description: "They constantly find sand in their eyes and pockets, causing them to stumble or miss obvious details." },
        { name: "Heavy Heart", description: "They feel physically heavy, moving at half speed and struggling to perform even basic physical tasks." },
        { name: "Bad Luck Magnet", description: "Misfortune follows them; inanimate objects are more likely to fall on or break near them." },
        { name: "Hiccup Plague", description: "They suffer from loud, uncontrollable hiccups that interrupt their every sentence." },
        { name: "Irony Mark", description: "Whatever they explicitly try to achieve, the exact opposite outcome occurs through a series of accidents." },
        { name: "Paper Skin", description: "Their skin becomes as fragile as paper; even a stiff breeze or a coarse fabric feels like a sharp blade." },
        { name: "Ghostly Fade", description: "They become semi-transparent and quiet, often being completely ignored or forgotten mid-conversation." },
        { name: "Stinky Aura", description: "They emit a foul odor that is physically repulsive to others, preventing close-range interactions." },
        { name: "Tongue-Tied", description: "They constantly stutter, mispronounce names, and mix up words, making communication frustrating." },
        { name: "Gravity Snail", description: "They move as if they are underwater or in 0.1x speed, making every action agonizingly slow." },
        { name: "Narrative Whiplash", description: "The narration becomes hostile toward them, frequently insulting their appearance or intelligence mid-scene." },
        { name: "Spark Leak", description: "They randomly emit small electrical zaps that annoy or mildly injure any characters they touch." },
        { name: "Fragile Ego", description: "The slightest disagreement or criticism causes them to burst into hysterical tears for the rest of the scene." },
        { name: "Reverse Magnetism", description: "Any metal objects they try to use (keys, tools, weapons) fly out of their hands and away from them." },
        { name: "Verbal Lag", description: "There is a 5-second delay between them opening their mouth and their words actually being heard." },
        { name: "Echo Feet", description: "Every step they take sounds like a massive thunderclap, making stealth impossible and annoying everyone nearby." },
        { name: "Invisibility Glitch", description: "They randomly flicker in and out of existence, often disappearing just as they are about to say something important." },
        { name: "Butterfingers", description: "They are physically incapable of holding any object for more than 10 seconds without dropping it." },
        { name: "Eternal Itch", description: "They suffer from a persistent, invisible itch that prevents them from focusing on any task for long." }
    ],
    BUFF: [
        { name: "Plot Armor", description: "They are impossibly lucky; dangerous situations somehow always resolve in their favor by pure coincidence." },
        { name: "Heroic Might", description: "They possess temporary super-strength and confidence, capable of overcoming any physical obstacle." },
        { name: "Golden Tongue", description: "They are incredibly persuasive; every character they speak to is inclined to agree with or admire them." },
        { name: "Genius Spark", description: "They have a sudden surge of intellect, allowing them to solve the main conflict with ease." },
        { name: "Fortune's Favorite", description: "They constantly find useful items or shortcuts that perfectly suit their needs." },
        { name: "Iron Gut", description: "They are completely immune to poisons, rot, or bad food, capable of eating literally anything without harm." },
        { name: "Super Jump", description: "They can leap incredible heights and distances, landing perfectly every time without injury." },
        { name: "Charismatic Glow", description: "A literal faint gold aura surrounds them, making them appear majestic and trustworthy to all." },
        { name: "Danger Sense", description: "They have a sixth sense for incoming threats, allowing them to dodge attacks they can't even see." },
        { name: "Unstoppable Force", description: "When they move with intent, they cannot be physically blocked; they simply push through obstacles with ease." },
        { name: "Photographic Memory", description: "They remember every detail they've seen or heard perfectly, allowing them to recall vital clues." },
        { name: "Quick Reflexes", description: "Their reaction time is instantaneous, allowing them to catch falling objects or deflect projectiles." },
        { name: "Healing Aura", description: "Their presence slowly heals minor injuries and calms the nerves of characters standing near them." },
        { name: "Master Crafter", description: "They can fix machines or build tools in seconds using whatever scrap is nearby." },
        { name: "Lucky Penny", description: "They possess a magical coin; whenever a situation is 50/50, it always goes in their favor." },
        { name: "Soundwave Mastery", description: "They can manipulate sound with their voice, mimicking any noise or throwing their voice across distances." },
        { name: "Fourth Wall Sight", description: "They are aware they are in a script and will occasionally make meta-comments about the plot or 'the writer'." },
        { name: "Pocket Dimension", description: "Their pockets contain an infinite storage space, allowing them to pull out any mundane but useful item at will." },
        { name: "Flight", description: "They gain the ability to levitate or fly gracefully, moving through the air with ease." },
        { name: "Elemental Resonance", description: "They are completely immune to environmental hazards like fire, freezing cold, or electricity." },
        { name: "Speedster", description: "They can move at blinding speeds, appearing as a blur to others while performing tasks." },
        { name: "Animal Friend", description: "Any animals encountered in the prompt are immediately friendly and will obey their simple commands." },
        { name: "Telepathy", description: "They can hear the internal thoughts of other characters, though it might be overwhelming." },
        { name: "Invincibility", description: "They cannot be physically harmed by weapons, falls, or accidents for the duration of the episode." },
        { name: "Divine Inspiration", description: "They have a direct line to a higher power (or the AI), giving them perfect intuition on what to do next." }
    ],
    NEUTRALITY: [
        { name: "Narrator's Focus", description: "The narration describes their every mundane action in excessive, dramatic detail, though it doesn't change their luck." },
        { name: "Fashion Icon", description: "They are wearing an incredibly elaborate, glowing, and distracting outfit that everyone comments on." },
        { name: "Gravity-Defiant", description: "They are slightly lighter than air, occasionally floating a few inches off the ground or bouncing higher than normal." },
        { name: "Echoing Voice", description: "Their voice boomerangs back at them, causing every line of dialogue to be repeated twice in the script." },
        { name: "Monologue Virus", description: "They have a compulsive need to explain their inner thoughts in long, slightly poetic monologues." },
        { name: "Jazz Hands", description: "They involuntarily strike dramatic poses and use flamboyant hand gestures at the end of every sentence." },
        { name: "Particle Trail", description: "They leave a harmless trail of glowing bubbles or tiny stars behind them as they move." },
        { name: "Black and White", description: "They lose all color, appearing exactly like a character from an old grayscale cartoon." },
        { name: "Spotlight", description: "A mysterious, heavenly spotlight follows them from above, illuminating them even in total darkness." },
        { name: "Narrator Commentary", description: "They can hear the narrator's voice and occasionally argue with it or ask it for clarification." },
        { name: "Third Person", description: "They refer to themselves exclusively in the third person for the duration of the episode." },
        { name: "Opera Singer", description: "Every single line of their dialogue must be sung in a dramatic, operatic style." },
        { name: "Shiny", description: "Their skin/fur becomes highly reflective, acting like a mirror to anyone who looks at them." },
        { name: "Slow Motion", description: "They move and speak as if they are in a slow-motion video, though the world moves at normal speed." },
        { name: "Random Hat", description: "A different, increasingly absurd hat appears on their head every time they enter a new scene." },
        { name: "Comic Sans", description: "All their dialogue is described in the script as being spoken in the Comic Sans font, making them hard to take seriously." },
        { name: "Bouncy", description: "Every time they try to walk, they instead bounce like a high-energy rubber ball." },
        { name: "Background Music", description: "Faint, dramatic orchestral music follows them everywhere, changing tempo based on their mood." },
        { name: "Reverse Colors", description: "Their physical appearance is completely color-inverted, appearing like a photo negative." },
        { name: "Rhyme Scheme", description: "A magical restriction forces them to speak exclusively in rhyming couplets." },
        { name: "Subtitles", description: "Glowing words of whatever they say appear in the air in front of them as they speak." },
        { name: "Tiny Mode", description: "They are suddenly shrunk to 1/4th of their normal size, but retain their normal voice and strength." },
        { name: "Giant Mode", description: "They grow to 4x their normal size, often bumping their head on ceilings and overstepping." },
        { name: "Low-Poly", description: "They appear like a chunky, pixelated 3D model from an early console game." },
        { name: "Glitchy", description: "Their body occasionally jitters or 'teleports' a few inches in a random direction while standing still." }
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
            `;
            luckListDiv.appendChild(item);
        });
    }

    function saveLuck() {
        localStorage.setItem('activeLuckEffects', JSON.stringify(activeLuck));
    }

    function populateLuckDropdown() {
        charSelect.innerHTML = '<option value="">-- Select Character --</option>';
        const playable = getPlayableCharacters();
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

        if (activeLuck[selectedChar]) {
            alert(`${selectedChar} already has an active effect! You must wait until the next generation for it to wear off.`);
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