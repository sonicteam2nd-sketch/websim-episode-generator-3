import { getPlayableCharacters } from './characterHandler.js';
import { modifiers } from './modifierList.js';
import { loadStoryModeConfig, saveStoryModeConfig } from './modifierHandler.js';

/**
 * Handles the "Super Randomizer" logic.
 */
export function setupSuperRandomizer(button, promptInput, manualLengthInput, lengthSlider, updateWordCountDisplay, calculateSliderFromWordCount, minWordCount, maxWordCount) {
    const randomPrompts = [
        "The characters discover a portal to a dimension made entirely of sentient gelatin.",
        "A mandatory fun day is enforced by an unstoppable robot programmed for maximum joy.",
        "Someone accidentally drinks an anti-gravity potion and floats away forever.",
        "The entire episode is a highly meta musical about the struggle of episodic writing.",
        "A massive, ancient entity awakens beneath the town because someone forgot to pay their electricity bill.",
        "The characters must survive a massive food fight organized by a disgruntled cafeteria worker.",
        "A character attempts to teach everyone how to knit, with catastrophic results.",
        "A rogue time machine sends everyone back to the Jurassic period, but they only brought snacks.",
        "They all wake up miniaturized inside a discarded soda can, which is now being pursued by a curious insect.",
        "The main group is forced to star in a low-budget, poorly dubbed martial arts film to pay off a debt.",
    ];

    function getRandomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function getRandomElement(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }

    function randomizeCharacters() {
        const playableCharacters = getPlayableCharacters();
        const minChars = 2;
        // Cap random characters to 30 to prevent massive token overhead and AI confusion
        const maxChars = Math.min(30, playableCharacters.length);
        const targetCount = getRandomInt(minChars, maxChars);

        document.querySelectorAll('input[name="character"]').forEach(checkbox => {
            checkbox.checked = false;
        });

        const shuffledCharacters = [...playableCharacters].sort(() => 0.5 - Math.random());
        const selected = shuffledCharacters.slice(0, targetCount);

        selected.forEach(char => {
            const checkbox = document.getElementById(char.id);
            if (checkbox) checkbox.checked = true;
        });
    }

    function randomizeModifiers() {
        const excludedModifiers = new Set([
            "x2", "Crazed Gunman", "Soft Wenda", "Lazy Tunner", "Mortuus Vivus", "De-Slangified",
            "Oops", "Rust Away", "Radder", "Pinkiwave", "One by one", "FURWAKCX",
            "Silly Simon!", "Bygone Golden Boy", "Oren Voorhees", "Broken Up", "DustTunner",
            "Episode Brud", "Haunted", "Bad Failsons", "Deserved Justice", "What You Deserve",
            "NOOOOOOOO", "K.A.T"
        ]);
        
        const generalModifiers = modifiers.filter(mod => !excludedModifiers.has(mod.name));
        modifiers.forEach(mod => localStorage.removeItem(mod.id));

        const targetCount = getRandomInt(0, 5);
        const shuffled = [...generalModifiers].sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, targetCount);

        if (selected.length > 0 && Math.random() < 0.1) {
            const x2Mod = modifiers.find(m => m.name === "x2");
            if (x2Mod) localStorage.setItem(x2Mod.id, 'true');
        }

        selected.forEach(mod => localStorage.setItem(mod.id, 'true'));
    }

    function randomizeStoryMode() {
        const storyModeCheckbox = document.getElementById('story-mode-checkbox');
        const shouldBeInteractive = Math.random() < 0.5;
        storyModeCheckbox.checked = shouldBeInteractive;
        localStorage.setItem('storyModeActive', shouldBeInteractive);
        
        const configs = loadStoryModeConfig();
        if (shouldBeInteractive) {
            const playableCharacters = getPlayableCharacters();
            configs.playableCharacterEnabled = Math.random() < 0.5;
            const randomChar = getRandomElement(playableCharacters);
            if (configs.playableCharacterEnabled && randomChar) {
                configs.playableCharacterName = randomChar.name;
            } else {
                configs.playableCharacterEnabled = false;
                configs.playableCharacterName = null;
            }
            configs.numberOfChoices = getRandomInt(2, 6);
            configs.customChoiceEnabled = Math.random() < 0.5;
        } else {
            configs.playableCharacterEnabled = false;
        }
        saveStoryModeConfig(configs);
    }

    button.addEventListener('click', () => {
        promptInput.value = getRandomElement(randomPrompts);
        
        const targetWordCount = getRandomInt(minWordCount, maxWordCount);
        manualLengthInput.value = targetWordCount;
        lengthSlider.value = calculateSliderFromWordCount(targetWordCount);
        updateWordCountDisplay(targetWordCount);

        randomizeCharacters();
        randomizeStoryMode();
        randomizeModifiers();

        document.querySelectorAll('.character-section .search-bar').forEach(sb => sb.value = '');
        document.querySelectorAll('.character-section.collapsed').forEach(s => s.classList.remove('collapsed'));
        document.querySelectorAll('.character-section .character-list').forEach(list => {
            list.querySelectorAll('.character-item-container').forEach(item => item.style.display = '');
            const placeholder = list.querySelector('.placeholder-text');
            if (placeholder) placeholder.style.display = 'none';
        });

        alert("Everything has been randomized!");
    });
}