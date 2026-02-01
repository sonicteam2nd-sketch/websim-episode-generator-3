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
        { name: "Fragile Ego", description: "They take every comment as a personal insult, frequently spiraling into dramatic, tearful arguments." },
        { name: "Butterfingers", description: "They are incapable of holding items securely; everything they touch is dropped or fumbled within seconds." },
        { name: "Metal Magnet", description: "They physically attract small metallic objects from the environment, which pelt them painfully throughout the episode." },
        { name: "Vampiric Burn", description: "They experience physical pain and smoking skin whenever they are in direct sunlight or bright light." },
        { name: "Zero Gravity", description: "They are completely weightless; they must be tethered to something or another character to avoid floating away." },
        { name: "Static Discharge", description: "They constantly build up static electricity, painfully shocking themselves and anyone they touch." },
        { name: "Narcolepsy", description: "They have a tendency to fall into a deep, snoring sleep at the most inconvenient or dangerous moments." },
        { name: "Confetti Allergy", description: "Whenever they sneeze, a small but loud explosion of confetti bursts from their face, startling everyone." },
        { name: "Temporal Lag", description: "Their physical actions happen several seconds after they intend, making them appear clumsy and out of sync." },
        { name: "Iron Lung", description: "Their breathing is incredibly loud and mechanical, making stealth impossible and annoying others." }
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
        { name: "Elemental Spark", description: "They can generate small amounts of a random element (fire, ice, or sparks) to solve minor problems." },
        { name: "Omnilingual", description: "They can perfectly understand and speak any language, including those of animals, plants, or machines." },
        { name: "Rallying Cry", description: "Their voice is naturally inspiring; when they speak, all nearby allies receive a boost to their confidence and skill." },
        { name: "Void Storage", description: "They can pull useful, common items out of thin air as if they had a bottomless pocket." },
        { name: "Untouchable", description: "They possess supernatural agility, allowing them to dodge almost any physical attack or trap with ease." },
        { name: "Precognition", description: "They get vague 'flashes' of the immediate future, allowing them to warn others of danger seconds before it happens." },
        { name: "Unyielding", description: "They are completely immune to fear, mind control, or any form of psychological manipulation." },
        { name: "Green Thumb", description: "Plants within their vicinity grow rapidly and can even move slightly to assist them or provide cover." },
        { name: "Gourmet Touch", description: "Any food or drink they touch becomes incredibly delicious and provides a minor healing effect to those who consume it." },
        { name: "Eagle Eye", description: "Their vision is telescopic and perfect, allowing them to see fine details from miles away or in total darkness." }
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
        { name: "Floating Subtitles", description: "Their spoken words manifest as literal, glowing text that floats in the air around them for a few seconds." },
        { name: "Dynamic Soundtrack", description: "Thematic background music plays from an unknown source around them, changing style based on their mood." },
        { name: "Delayed Reaction", description: "They take comically long (sometimes several minutes) to react to physical stimuli or shocking news." },
        { name: "Helium Voice", description: "Their voice becomes extremely high-pitched and squeaky, making serious dialogue sound ridiculous." },
        { name: "Abyssal Voice", description: "Their voice becomes incredibly deep, resonant, and booming, vibrating nearby objects when they speak." },
        { name: "Rhyme Prison", description: "They are physically unable to speak unless their sentences follow a strict AABB rhyme scheme." },
        { name: "Invisibility Ink", description: "Any writing they produce is invisible to everyone except themselves and characters they explicitly choose." },
        { name: "Magnetized Personality", description: "They literally attract small, non-lethal metal objects like paperclips or spoons, which stick to them harmlessly." },
        { name: "Color Palette Swap", description: "Their entire appearance (skin, clothes, hair) cycles through different vibrant color schemes every scene." },
        { name: "SFX Generator", description: "Their physical actions (walking, punching, falling) are accompanied by loud, cartoonish sound effects." }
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