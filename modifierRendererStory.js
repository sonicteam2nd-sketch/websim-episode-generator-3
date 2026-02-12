import { saveStoryModeConfig } from './modifierConfig.js';
import { getPlayableCharacters } from './characterHandler.js';
import { makeCollapsible } from './modifierRendererUtils.js';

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
        <div id="full-control-config" class="modifier-item" style="margin-bottom: 10px; border-top: 1px solid rgba(0,0,0,0.1); padding-top: 10px;">
            <input type="checkbox" id="config-full-control-toggle">
            <label for="config-full-control-toggle" style="color: #2196F3; font-weight: bold;">Full Control</label>
            <span class="modifier-description">You have absolute control over your character. The AI is forbidden from writing dialogue or actions for them; they only act when you use a Custom Choice. (Requires Playable Character & Custom Choice)</span>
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
    const fullControlToggle = configSection.querySelector('#config-full-control-toggle');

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
    fullControlToggle.checked = configs.fullControlEnabled;

    const updateFullControlState = () => {
        if (!configs.playableCharacterEnabled || !configs.customChoiceEnabled) {
            fullControlToggle.disabled = true;
            fullControlToggle.checked = false;
            configs.fullControlEnabled = false;
            fullControlToggle.parentElement.style.opacity = '0.5';
        } else {
            fullControlToggle.disabled = false;
            fullControlToggle.parentElement.style.opacity = '1';
        }
    };

    updateFullControlState();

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
        updateFullControlState();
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
        updateFullControlState();
        updateConfig();
    });

    choiceCountSlider.addEventListener('input', () => {
        configs.numberOfChoices = parseInt(choiceCountSlider.value, 10);
        choiceCountDisplay.textContent = configs.numberOfChoices;
        updateConfig();
    });

    customChoiceToggle.addEventListener('change', () => {
        configs.customChoiceEnabled = customChoiceToggle.checked;
        updateFullControlState();
        updateConfig();
    });

    fullControlToggle.addEventListener('change', () => {
        configs.fullControlEnabled = fullControlToggle.checked;
        updateConfig();
    });
}