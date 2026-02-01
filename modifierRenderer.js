import { modifiers } from './modifierList.js';
import { getPlayableCharacters } from './characterHandler.js';
import { 
    loadStoryModeConfig, 
    saveStoryModeConfig, 
    loadModifierTargets, 
    saveModifierTargets,
    isTrueChaosActive,
    setTrueChaosActive,
    isSoloStoryActive,
    setSoloStoryActive,
    HIDDEN_HOPE_UNLOCK_KEY,
    HIDDEN_HOPE_MODIFIER_ID
} from './modifierConfig.js';
import { isGenerateTitleEnabled, setGenerateTitleEnabled } from './titleToggleHandler.js';

/**
 * Helper to make a section collapsible
 */
function makeCollapsible(section) {
    const header = section.querySelector('h3');
    if (header) {
        header.addEventListener('click', () => {
            section.classList.toggle('collapsed');
        });
    }
}

/**
 * Renders the meta configuration section (True Chaos, etc).
 */
export function renderMetaConfigs(container) {
    const metaSection = document.createElement('div');
    metaSection.classList.add('modifier-config-section');
    metaSection.innerHTML = `
        <h3>Global Settings</h3>
        <div id="true-chaos-config" class="modifier-item" style="margin-bottom: 15px;">
            <input type="checkbox" id="config-true-chaos-toggle">
            <label for="config-true-chaos-toggle" style="color: #e91e63; font-weight: 900;">TRUE CHAOS</label>
            <span class="modifier-description">Bypasses all modifier conflict checks. Allows you to enable everything at once, regardless of logic or safety.</span>
        </div>
        <div id="title-generation-config" class="modifier-item" style="margin-bottom: 10px;">
            <input type="checkbox" id="config-generate-title-toggle">
            <label for="config-generate-title-toggle">Generate Script Title</label>
            <span class="modifier-description">If enabled, the AI will create a thematic title for your episode at the start of the script.</span>
        </div>
        <div id="solo-story-config" class="modifier-item" style="margin-bottom: 10px;">
            <input type="checkbox" id="config-solo-story-toggle">
            <label for="config-solo-story-toggle">Solo Story</label>
            <span class="modifier-description">Allows you to generate a script with only 1 character active.</span>
        </div>
    `;
    container.appendChild(metaSection);
    makeCollapsible(metaSection);

    const titleToggle = metaSection.querySelector('#config-generate-title-toggle');
    titleToggle.checked = isGenerateTitleEnabled();
    titleToggle.addEventListener('change', () => {
        setGenerateTitleEnabled(titleToggle.checked);
    });

    const soloStoryToggle = metaSection.querySelector('#config-solo-story-toggle');
    soloStoryToggle.checked = isSoloStoryActive();
    soloStoryToggle.addEventListener('change', () => {
        setSoloStoryActive(soloStoryToggle.checked);
    });

    const trueChaosToggle = metaSection.querySelector('#config-true-chaos-toggle');
    trueChaosToggle.checked = isTrueChaosActive();

    trueChaosToggle.addEventListener('change', () => {
        setTrueChaosActive(trueChaosToggle.checked);
        if (trueChaosToggle.checked) {
            console.log("True Chaos initialized. God help us all.");
        }
    });
}

/**
 * Renders the story mode configuration section.
 */
export function renderStoryModeConfigs(container, configs) {
    const configSection = document.createElement('div');
    configSection.classList.add('modifier-config-section');
    configSection.innerHTML = `
        <h3>Story Mode Configs</h3>
        <p style="font-size: 0.9em; margin-bottom: 10px; color: #777;">Note: These settings only apply when Story Mode (Interactive) is enabled on the main page.</p>
        <div id="playable-character-config" class="modifier-item" style="margin-bottom: 10px;">
            <input type="checkbox" id="config-playable-char-toggle">
            <label for="config-playable-char-toggle">Specific Playable Character</label>
        </div>
        <div id="playable-character-dropdown-container" style="margin-left: 30px; margin-bottom: 15px; display: none; width: calc(100% - 30px);">
             <p style="font-size: 0.9em; margin-bottom: 5px;">Select Character (Must be Active in Main List):</p>
             <select id="config-playable-char-select" style="padding: 8px; border-radius: 6px; width: 100%; box-sizing: border-box; background-color: #fff; border: 1px solid #ccc; color: #333;">
                 <option value="">-- None Selected --</option>
             </select>
        </div>
        <div id="number-of-choices-config" style="margin-top: 15px; margin-bottom: 15px;">
            <p style="font-size: 0.9em; margin-bottom: 5px;">Number Of Choices: <span id="choice-count-display">${configs.numberOfChoices}</span></p>
            <input type="range" id="config-choice-count-slider" min="2" max="8" value="${configs.numberOfChoices}" style="width: 100%;">
        </div>
        <div id="custom-choice-config" class="modifier-item" style="margin-bottom: 10px;">
            <input type="checkbox" id="config-custom-choice-toggle">
            <label for="config-custom-choice-toggle">Enable Custom Choice</label>
            <span class="modifier-description">Adds an extra option allowing you to type your own action or dialogue.</span>
        </div>
    `;
    container.appendChild(configSection);
    makeCollapsible(configSection);

    const selectBox = configSection.querySelector('#config-playable-char-select');
    if (selectBox && document.body.classList.contains('dark-mode')) {
        selectBox.style.backgroundColor = '#3a3a4c';
        selectBox.style.borderColor = '#555';
        selectBox.style.color = '#eee';
    }

    const playableCharToggle = configSection.querySelector('#config-playable-char-toggle');
    const playableCharContainer = configSection.querySelector('#playable-character-dropdown-container');
    const playableCharSelect = configSection.querySelector('#config-playable-char-select');
    const choiceCountSlider = configSection.querySelector('#config-choice-count-slider');
    const choiceCountDisplay = configSection.querySelector('#choice-count-display');
    const customChoiceToggle = configSection.querySelector('#config-custom-choice-toggle');

    const playableCharacters = getPlayableCharacters();
    playableCharacters.forEach(char => {
        const option = document.createElement('option');
        option.value = char.name;
        option.textContent = char.name;
        playableCharSelect.appendChild(option);
    });

    playableCharToggle.checked = configs.playableCharacterEnabled;
    playableCharSelect.value = configs.playableCharacterName || '';
    customChoiceToggle.checked = configs.customChoiceEnabled;

    if (configs.playableCharacterEnabled) {
        playableCharContainer.style.display = 'block';
    }

    const updateConfig = () => saveStoryModeConfig(configs);

    playableCharToggle.addEventListener('change', () => {
        configs.playableCharacterEnabled = playableCharToggle.checked;
        playableCharContainer.style.display = playableCharToggle.checked ? 'block' : 'none';
        if (playableCharToggle.checked && !configs.playableCharacterName && playableCharacters.length > 0) {
            configs.playableCharacterName = playableCharSelect.value || playableCharacters[0].name;
            playableCharSelect.value = configs.playableCharacterName;
        }
        updateConfig();
    });

    playableCharSelect.addEventListener('change', () => {
        configs.playableCharacterName = playableCharSelect.value || null;
        if (configs.playableCharacterName) {
             configs.playableCharacterEnabled = true;
             playableCharToggle.checked = true;
             playableCharContainer.style.display = 'block';
        } else {
            configs.playableCharacterEnabled = false;
            playableCharToggle.checked = false;
            playableCharContainer.style.display = 'none';
        }
        updateConfig();
    });

    choiceCountSlider.addEventListener('input', () => {
        configs.numberOfChoices = parseInt(choiceCountSlider.value, 10);
        choiceCountDisplay.textContent = configs.numberOfChoices;
        updateConfig();
    });

    customChoiceToggle.addEventListener('change', () => {
        configs.customChoiceEnabled = customChoiceToggle.checked;
        updateConfig();
    });
}

/**
 * Renders the modifier target assignments section.
 */
export function renderModifierTargetConfigs(container) {
    const targets = loadModifierTargets();
    const playableCharacters = getPlayableCharacters();
    
    const targetSection = document.createElement('div');
    targetSection.classList.add('modifier-config-section');
    targetSection.innerHTML = `
        <h3>Modifier Overrides</h3>
        <p style="font-size: 0.9em; margin-bottom: 15px; color: #777;">Assign specific characters or outcomes to specific roles.</p>
        <div id="modifier-targets-container" style="display: flex; flex-direction: column; gap: 12px;">
        </div>
    `;
    
    const targetsContainer = targetSection.querySelector('#modifier-targets-container');
    const targetableModifiers = [
        { id: 'were-trouble', name: 'Were-Trouble', label: 'Who becomes the werewolf?' },
        { id: 'intestine-bombs', name: 'Intestine Bombs', label: 'Who explodes?' },
        { id: 'punching-bag', name: 'Punching Bag', label: 'Who is the victim?' },
        { id: 'aw-shucks', name: 'Aw Shucks', label: 'Who is the killer?' },
        { id: 'tyranny', name: 'Tyranny', label: 'Who is the tyrant?' },
        { id: 'last-man-standing-killer', name: 'Last Man Standing', label: 'Who is the killer?' },
        { id: 'last-man-standing-survivor', name: 'Last Man Standing', label: 'Who is the lone survivor?' },
        { id: 'last-man-standing-outcome', name: 'Last Man Standing', label: 'What is the outcome?', options: ['Survivor Wins', 'Killer Wins'] },
        { id: 'hitlist', name: 'Hitlist', label: 'Who is the sole survivor?' },
        { id: 'oops', name: 'Oops', label: 'Who gets accidentally killed?' },
        { id: 'silly-simon', name: 'Silly Simon!', label: 'Who gets eaten?' },
        { id: 'lovesick-subject', name: 'Lovesick', label: 'Who is the lovesick one?' },
        { id: 'lovesick-object', name: 'Lovesick', label: 'Who are they obsessed with?' },
        { id: 'remember-me', name: 'Remember Me', label: 'Who gets crushed by the bell?' },
        { id: 'back-87', name: "Back at '87", label: 'Who gets bitten?' },
        { id: 'spread-victim', name: 'SPREAD', label: 'Who is the first wooden victim?' },
        { id: 'yeah-thats-me', name: 'Yeah, thats me.', label: 'Who is the narrator?' },
        { id: 'skinning-victim', name: 'The Skinning', label: 'Who gets skinned?' },
        { id: 'wasted-years-subject', name: 'After All Of The Wasted Years', label: 'Who is obsessed (burnt eye)?' },
        { id: 'wasted-years-object', name: 'After All Of The Wasted Years', label: 'Who is the target of obsession?' },
        { id: 'cupcakes-hd-baker', name: 'CUPCAKES HD', label: 'Who is the "Innocent" Baker?' },
        { id: 'cupcakes-hd-victim', name: 'CUPCAKES HD', label: 'Who is the Victim?' },
        { id: 'five-nights-guard', name: 'Five Nights', label: 'Who is the Night Guard?' },
        { id: 'five-nights-phone', name: 'Five Nights', label: 'Who is the Phone Guy?' },
        { id: 'five-nights-animatronic1', name: 'Five Nights', label: 'Animatronic 1' },
        { id: 'five-nights-animatronic2', name: 'Five Nights', label: 'Animatronic 2' },
        { id: 'five-nights-animatronic3', name: 'Five Nights', label: 'Animatronic 3' },
        { id: 'five-nights-animatronic4', name: 'Five Nights', label: 'Animatronic 4' },
        { id: 'boiled-fraud', name: 'Boiled Fraud', label: 'Who is the lobster?' },
        { id: 'hello-hello-stop', name: 'stop.', label: 'Who is the interrupter?' },
        { id: 'have-you-not-heard', name: 'Have You Not Heard', label: 'Who loves the Bird?' },
        { id: 'superxaggerate-char1', name: 'Superxaggerate', label: 'Who is the exaggerator?' },
        { id: 'superxaggerate-char2', name: 'Superxaggerate', label: 'Who is the witness?' },
        { id: 'fate-dennys-char1', name: 'Fate Of Dennys', label: 'Character 1 (The Warner)' },
        { id: 'fate-dennys-char2', name: 'Fate Of Dennys', label: 'Character 2 (The Friend)' },
        { id: 'egyptian-hieroglyphs-char', name: 'Egyptian Hieroglyphs', label: 'Who speaks in symbols?' }
    ];

    targetableModifiers.forEach(m => {
        const row = document.createElement('div');
        row.style.display = 'flex';
        row.style.flexDirection = 'column';
        row.style.gap = '4px';
        
        const label = document.createElement('label');
        label.style.fontSize = '0.85em';
        label.style.fontWeight = 'bold';
        label.textContent = `${m.name}: ${m.label}`;
        
        const select = document.createElement('select');
        select.style.padding = '6px';
        select.style.borderRadius = '6px';
        select.style.fontSize = '0.9em';
        select.style.backgroundColor = document.body.classList.contains('dark-mode') ? '#3a3a4c' : '#fff';
        select.style.color = document.body.classList.contains('dark-mode') ? '#eee' : '#333';
        select.style.border = '1px solid #ccc';
        
        const defaultOption = document.createElement('option');
        defaultOption.value = "";
        defaultOption.textContent = "🎲 Random Selection";
        select.appendChild(defaultOption);
        
        if (m.options) {
            m.options.forEach(optVal => {
                const opt = document.createElement('option');
                opt.value = optVal;
                opt.textContent = optVal;
                if (targets[m.id] === optVal) opt.selected = true;
                select.appendChild(opt);
            });
        } else {
            playableCharacters.forEach(char => {
                const opt = document.createElement('option');
                opt.value = char.name;
                opt.textContent = char.name;
                if (targets[m.id] === char.name) opt.selected = true;
                select.appendChild(opt);
            });
        }
        
        select.addEventListener('change', () => {
            const currentTargets = loadModifierTargets();
            if (select.value === "") {
                delete currentTargets[m.id];
            } else {
                currentTargets[m.id] = select.value;
            }
            saveModifierTargets(currentTargets);
        });
        
        row.appendChild(label);
        row.appendChild(select);
        targetsContainer.appendChild(row);
    });

    container.appendChild(targetSection);
    makeCollapsible(targetSection);
}

/**
 * Renders the full list of modifiers based on search term.
 */
export function renderModifiers(container, searchTerm = '') {
    container.innerHTML = '';
    const lowerCaseSearchTerm = searchTerm.toLowerCase();
    
    if (searchTerm === '') {
        renderMetaConfigs(container);
        renderStoryModeConfigs(container, loadStoryModeConfig());
        renderModifierTargetConfigs(container);
    }
    
    const generalModifiersSection = document.createElement('div');
    generalModifiersSection.classList.add('modifier-config-section');
    if (searchTerm === '') {
        generalModifiersSection.innerHTML = `
            <h3>General Modifiers</h3>
            <p style="font-size: 0.9em; margin-bottom: 5px; color: #777;">Enable these to shift the script's tone.</p>
        `;
        makeCollapsible(generalModifiersSection);
    }
    
    const innerListContainer = document.createElement('div');
    innerListContainer.id = 'general-modifiers-list-inner';
    innerListContainer.style.display = 'flex';
    innerListContainer.style.flexDirection = 'column';
    innerListContainer.style.gap = '10px';
    generalModifiersSection.appendChild(innerListContainer);
    container.appendChild(generalModifiersSection);
    
    const isHiddenHopeUnlocked = localStorage.getItem(HIDDEN_HOPE_UNLOCK_KEY) === 'true';
    let hiddenHopeElement = null;

    modifiers.forEach(modifier => {
        if (modifier.id === HIDDEN_HOPE_MODIFIER_ID && !isHiddenHopeUnlocked) return;
        
        if (modifier.name.toLowerCase().includes(lowerCaseSearchTerm) || modifier.description.toLowerCase().includes(lowerCaseSearchTerm)) {
            const modifierItem = document.createElement('div');
            modifierItem.classList.add('modifier-item');

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.id = modifier.id;
            checkbox.name = 'modifier';
            checkbox.value = modifier.name;
            checkbox.checked = localStorage.getItem(modifier.id) === 'true';
            checkbox.addEventListener('change', () => localStorage.setItem(modifier.id, checkbox.checked));

            const label = document.createElement('label');
            label.setAttribute('for', modifier.id);
            label.textContent = modifier.name;

            const description = document.createElement('span');
            description.classList.add('modifier-description');
            description.textContent = modifier.description;

            modifierItem.appendChild(checkbox);
            modifierItem.appendChild(label);
            modifierItem.appendChild(description);

            if (modifier.id === HIDDEN_HOPE_MODIFIER_ID) {
                hiddenHopeElement = modifierItem;
            } else {
                innerListContainer.appendChild(modifierItem);
            }
        }
    });

    if (hiddenHopeElement) innerListContainer.appendChild(hiddenHopeElement);
}