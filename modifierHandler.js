import { modifiers } from './modifierList.js';
import { allCharacters, inanimateCharacters, getSelectedCharactersWithDescriptions, unlockedVaultCharacterIds } from './characterHandler.js';

// Define the unlock key and modifier ID for the hidden feature
const HIDDEN_HOPE_UNLOCK_KEY = 'hiddenHopeUnlocked';
const HIDDEN_HOPE_MODIFIER_ID = 'modifier-hidden-hope';
const STORY_MODE_CONFIG_KEY = 'storyModeConfigs';
const MODIFIER_TARGETS_KEY = 'modifierTargets';

// Load initial configuration from local storage
export function loadStoryModeConfig() {
    const defaultConfigs = {
        playableCharacterEnabled: false,
        playableCharacterName: null,
        numberOfChoices: 2, // Default value
        customChoiceEnabled: false // NEW default
    };
    const stored = localStorage.getItem(STORY_MODE_CONFIG_KEY);
    return stored ? { ...defaultConfigs, ...JSON.parse(stored) } : defaultConfigs;
}

export function saveStoryModeConfig(config) {
    localStorage.setItem(STORY_MODE_CONFIG_KEY, JSON.stringify(config));
}

export function loadModifierTargets() {
    const stored = localStorage.getItem(MODIFIER_TARGETS_KEY);
    return stored ? JSON.parse(stored) : {};
}

export function saveModifierTargets(targets) {
    localStorage.setItem(MODIFIER_TARGETS_KEY, JSON.stringify(targets));
}

function getPlayableCharacters() {
    // Filter to include only sentient and UNLOCKED characters
    const unlockedCharacters = allCharacters.filter(char => 
        !char.isVault || unlockedVaultCharacterIds.has(char.id)
    );
    
    // Then filter out inanimate ones
    return unlockedCharacters.filter(char => !inanimateCharacters.has(char.name));
}

function renderStoryModeConfigs(modifiersListDiv, configs) {
    // 1. Create the new subsection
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
            <input type="range" id="config-choice-count-slider" min="2" max="6" value="${configs.numberOfChoices}" style="width: 100%;">
        </div>
        <div id="custom-choice-config" class="modifier-item" style="margin-bottom: 10px;">
            <input type="checkbox" id="config-custom-choice-toggle">
            <label for="config-custom-choice-toggle">Enable Custom Choice</label>
            <span class="modifier-description">Adds an extra option allowing you to type your own action or dialogue, alongside the standard choices provided by the AI. This lets you guide the story in an unpredictable way.</span>
        </div>
    `;
    modifiersListDiv.appendChild(configSection);

    // Dark mode colors for the select box
    const selectBox = configSection.querySelector('#config-playable-char-select');
    if (document.body.classList.contains('dark-mode')) {
        selectBox.style.backgroundColor = '#3a3a4c';
        selectBox.style.borderColor = '#555';
        selectBox.style.color = '#eee';
    }

    // 2. Populate Dropdown and setup elements
    const playableCharToggle = configSection.querySelector('#config-playable-char-toggle');
    const playableCharContainer = configSection.querySelector('#playable-character-dropdown-container');
    const playableCharSelect = configSection.querySelector('#config-playable-char-select');
    const choiceCountSlider = configSection.querySelector('#config-choice-count-slider');
    const choiceCountDisplay = configSection.querySelector('#choice-count-display');

    // NEW: Get Custom Choice Toggle element
    const customChoiceToggle = configSection.querySelector('#config-custom-choice-toggle');

    // Populate the dropdown with ALL sentient characters
    const playableCharacters = getPlayableCharacters();
    playableCharacters.forEach(char => {
        const option = document.createElement('option');
        option.value = char.name;
        option.textContent = char.name;
        playableCharSelect.appendChild(option);
    });

    // Set initial state from configs
    playableCharToggle.checked = configs.playableCharacterEnabled;
    playableCharSelect.value = configs.playableCharacterName || '';

    // NEW: Set initial state for custom choice toggle
    customChoiceToggle.checked = configs.customChoiceEnabled;

    if (configs.playableCharacterEnabled) {
        playableCharContainer.style.display = 'block';
    }

    // 3. Add Event Listeners for persistence and UI changes

    const updateConfig = () => {
        saveStoryModeConfig(configs);
    };

    // Toggle Listener
    playableCharToggle.addEventListener('change', () => {
        configs.playableCharacterEnabled = playableCharToggle.checked;
        playableCharContainer.style.display = playableCharToggle.checked ? 'block' : 'none';
        
        // If disabled, clear the selected character name visually, but keep it in storage until next selection
        if (!playableCharToggle.checked) {
            // Note: We keep the name in storage to remember last selection, but disable the feature logic
        } else {
            // If enabled, ensure we select the default if none is chosen
            if (!configs.playableCharacterName && playableCharacters.length > 0) {
                 configs.playableCharacterName = playableCharSelect.value || playableCharacters[0].name;
                 playableCharSelect.value = configs.playableCharacterName;
            } else if (playableCharSelect.value === "") {
                 configs.playableCharacterName = null;
            } else {
                 configs.playableCharacterName = playableCharSelect.value;
            }
        }
        updateConfig();
    });

    // Dropdown Listener
    playableCharSelect.addEventListener('change', () => {
        configs.playableCharacterName = playableCharSelect.value || null;
        // If a character is selected, ensure the toggle is on
        if (configs.playableCharacterName) {
             configs.playableCharacterEnabled = true;
             playableCharToggle.checked = true;
             playableCharContainer.style.display = 'block';
        } else {
            // If "-- None Selected --" is chosen, disable the toggle and feature
            configs.playableCharacterEnabled = false;
            playableCharToggle.checked = false;
            playableCharContainer.style.display = 'none';
        }
        updateConfig();
    });

    // Slider Listener
    choiceCountSlider.addEventListener('input', () => {
        configs.numberOfChoices = parseInt(choiceCountSlider.value, 10);
        choiceCountDisplay.textContent = configs.numberOfChoices;
        updateConfig();
    });

    // NEW: Custom Choice Toggle Listener
    customChoiceToggle.addEventListener('change', () => {
        configs.customChoiceEnabled = customChoiceToggle.checked;
        updateConfig();
    });
}

function renderModifierTargetConfigs(modifiersListDiv) {
    const targets = loadModifierTargets();
    const playableCharacters = getPlayableCharacters();
    
    const targetSection = document.createElement('div');
    targetSection.classList.add('modifier-config-section');
    targetSection.innerHTML = `
        <h3>Modifier Target Assignments</h3>
        <p style="font-size: 0.9em; margin-bottom: 15px; color: #777;">Assign specific characters to be the "targets" or "protagonists" of specific modifiers. If left at "Random", the AI will choose automatically.</p>
        <div id="modifier-targets-container" style="display: flex; flex-direction: column; gap: 12px;">
        </div>
    `;
    
    const container = targetSection.querySelector('#modifier-targets-container');
    
    const targetableModifiers = [
        { id: 'were-trouble', name: 'Were-trouble', label: 'Who becomes the werewolf?' },
        { id: 'punching-bag', name: 'Punching Bag', label: 'Who is the victim?' },
        { id: 'aw-shucks', name: 'Aw Shucks', label: 'Who is the killer?' },
        { id: 'tyranny', name: 'Tyranny', label: 'Who is the tyrant?' },
        { id: 'last-man-standing-killer', name: 'Last Man Standing', label: 'Who is the killer?' },
        { id: 'last-man-standing-survivor', name: 'Last Man Standing', label: 'Who is the lone survivor?' },
        { id: 'hitlist', name: 'Hitlist', label: 'Who is the sole survivor?' },
        { id: 'oops', name: 'Oops', label: 'Who gets accidentally killed?' },
        { id: 'silly-simon', name: 'Silly Simon!', label: 'Who gets eaten?' }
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
        
        playableCharacters.forEach(char => {
            const opt = document.createElement('option');
            opt.value = char.name;
            opt.textContent = char.name;
            if (targets[m.id] === char.name) opt.selected = true;
            select.appendChild(opt);
        });
        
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
        container.appendChild(row);
    });

    modifiersListDiv.appendChild(targetSection);
}

export function setupModifiers() {
  const modifiersButton = document.getElementById('modifiers-button');
  const modifiersOverlay = document.getElementById('modifiers-overlay');
  const closeModifiersButton = document.getElementById('close-modifiers');
  const modifiersListDiv = document.getElementById('modifiers-list');
  const modifierSearchBar = document.getElementById('modifier-search-bar'); // Get the new search bar

  // Render modifiers dynamically
  function renderModifiers(searchTerm = '') {
    modifiersListDiv.innerHTML = ''; // Clear existing list
    const lowerCaseSearchTerm = searchTerm.toLowerCase();
    
    // Load config state
    const storyModeConfigs = loadStoryModeConfig();
    
    // Render story mode configs first if no search term is active
    if (searchTerm === '') {
         renderStoryModeConfigs(modifiersListDiv, storyModeConfigs);
         renderModifierTargetConfigs(modifiersListDiv);
    }
    
    // --- Start: General Modifiers Subsection ---
    const generalModifiersSection = document.createElement('div');
    generalModifiersSection.classList.add('modifier-config-section');
    
    if (searchTerm === '') {
        // Only show header and description if not actively searching
        generalModifiersSection.innerHTML = `
            <h3>General Modifiers</h3>
            <p style="font-size: 0.9em; margin-bottom: 5px; color: #777;">Enable these to drastically shift the script's tone, setting, or logic. You can combine multiple modifiers for chaotic results.</p>
            <p style="font-size: 0.85em; margin-bottom: 15px; color: #999; font-style: italic;">Tip: Modifiers labeled with "X2" are special intensifiers that only activate if the main "x2" modifier is also enabled.</p>
        `;
    }
    
    const innerListContainer = document.createElement('div');
    innerListContainer.id = 'general-modifiers-list-inner';
    innerListContainer.style.display = 'flex';
    innerListContainer.style.flexDirection = 'column';
    innerListContainer.style.gap = '10px';

    generalModifiersSection.appendChild(innerListContainer);
    modifiersListDiv.appendChild(generalModifiersSection);
    
    const isHiddenHopeUnlocked = localStorage.getItem(HIDDEN_HOPE_UNLOCK_KEY) === 'true';

    let hiddenHopeElement = null;

    modifiers.forEach(modifier => {
      // Check if the modifier is the hidden one and if it's locked
      const isHiddenModifier = modifier.id === HIDDEN_HOPE_MODIFIER_ID;
      if (isHiddenModifier && !isHiddenHopeUnlocked) {
          // If it's the hidden modifier and not unlocked, skip rendering
          return;
      }
      
      // Only render modifiers that match the search term or if search term is empty
      if (modifier.name.toLowerCase().includes(lowerCaseSearchTerm) || modifier.description.toLowerCase().includes(lowerCaseSearchTerm)) {
        const modifierItem = document.createElement('div');
        modifierItem.classList.add('modifier-item');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = modifier.id;
        checkbox.name = 'modifier';
        checkbox.value = modifier.name;

        // Persist checkbox state if previously checked
        const isChecked = localStorage.getItem(modifier.id) === 'true';
        checkbox.checked = isChecked;

        // Add event listener to save state
        checkbox.addEventListener('change', () => {
          localStorage.setItem(modifier.id, checkbox.checked);
        });

        const label = document.createElement('label');
        label.setAttribute('for', modifier.id);
        label.textContent = modifier.name;

        const description = document.createElement('span');
        description.classList.add('modifier-description');
        description.textContent = modifier.description;

        modifierItem.appendChild(checkbox);
        modifierItem.appendChild(label);
        modifierItem.appendChild(description);

        if (isHiddenModifier) {
            hiddenHopeElement = modifierItem;
        } else {
            innerListContainer.appendChild(modifierItem); // Append to the inner list container
        }
      }
    });

    // Always append the hope modifier to the end of the general modifiers list if it's unlocked and matches search
    if (hiddenHopeElement) {
        innerListContainer.appendChild(hiddenHopeElement);
    }
  }

  // Initial render
  renderModifiers();

  // Modifiers functionality
  modifiersButton.addEventListener('click', () => {
    modifiersOverlay.style.display = 'flex';
    // Re-render modifiers to reflect any search or state changes when opening
    renderModifiers(modifierSearchBar.value); 
    // Manual adjustment for select box dark mode if needed
    const selectBox = document.getElementById('config-playable-char-select');
    if (selectBox) {
        if (document.body.classList.contains('dark-mode')) {
            selectBox.style.backgroundColor = '#3a3a4c';
            selectBox.style.borderColor = '#555';
            selectBox.style.color = '#eee';
        } else {
            selectBox.style.backgroundColor = '#fff';
            selectBox.style.borderColor = '#ccc';
            selectBox.style.color = '#333';
        }
    }
  });

  closeModifiersButton.addEventListener('click', () => {
    modifiersOverlay.style.display = 'none';
  });

  modifiersOverlay.addEventListener('click', (event) => {
    if (event.target === modifiersOverlay) {
      modifiersOverlay.style.display = 'none';
    }
  });

  // Add event listener for the search bar
  modifierSearchBar.addEventListener('input', () => {
    renderModifiers(modifierSearchBar.value);
  });
}

export function getSelectedModifiers() {
  // Retrieve selected modifiers from localStorage
  const selected = [];
  modifiers.forEach(modifier => {
    if (localStorage.getItem(modifier.id) === 'true') {
      selected.push(modifier.name);
    }
  });
  return selected;
}

export function getStoryModeConfigs() {
    const configs = loadStoryModeConfig();
    
    // Check if the selected playable character is actually selected in the main character list
    const currentlySelectedCharacters = getSelectedCharactersWithDescriptions().map(c => c.name);
    
    if (configs.playableCharacterEnabled && configs.playableCharacterName) {
        if (!currentlySelectedCharacters.includes(configs.playableCharacterName)) {
            // If the selected character is not active in the main interface, disable the feature.
            return { 
                ...configs, 
                playableCharacterEnabled: false, 
                warning: `Playable character "${configs.playableCharacterName}" is not currently selected on the main page. Disabling player control for this run.` 
            };
        }
        
        // Final sanity check: Ensure the selected playable character is sentient
        const sentientCharacters = getPlayableCharacters().map(c => c.name);
        if (!sentientCharacters.includes(configs.playableCharacterName)) {
             return { 
                ...configs, 
                playableCharacterEnabled: false, 
                warning: `Playable character "${configs.playableCharacterName}" is inanimate and cannot be controlled. Disabling player control for this run.` 
            };
        }
    }

    return configs;
}