import { isTrueChaosActive, setTrueChaosActive, isSoloStoryActive, setSoloStoryActive, HIDDEN_HOPE_UNLOCK_KEY } from './modifierConfig.js';
import { isGenerateTitleEnabled, setGenerateTitleEnabled } from './titleToggleHandler.js';
import { makeCollapsible } from './modifierRendererUtils.js';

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
        <div id="dark-mode-config" class="modifier-item" style="margin-bottom: 10px;">
            <input type="checkbox" id="config-dark-mode-toggle">
            <label for="config-dark-mode-toggle">Dark Mode</label>
            <span class="modifier-description">Switches the interface to a darker color palette.</span>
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

    // Dark Mode Logic
    const darkModeToggle = metaSection.querySelector('#config-dark-mode-toggle');
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    darkModeToggle.checked = isDarkMode;

    const DARK_MODE_CLICK_COUNT_KEY = 'darkModeClickCount';
    const REQUIRED_CLICKS = 50;

    darkModeToggle.addEventListener('change', () => {
        const isUnlocked = localStorage.getItem(HIDDEN_HOPE_UNLOCK_KEY) === 'true';
        if (!isUnlocked) {
            let clickCount = parseInt(sessionStorage.getItem(DARK_MODE_CLICK_COUNT_KEY) || '0', 10);
            clickCount++;
            sessionStorage.setItem(DARK_MODE_CLICK_COUNT_KEY, clickCount);

            if (clickCount >= REQUIRED_CLICKS) {
                localStorage.setItem(HIDDEN_HOPE_UNLOCK_KEY, 'true');
                alert("check.modifiers");
                sessionStorage.removeItem(DARK_MODE_CLICK_COUNT_KEY);
            }
        }

        if (darkModeToggle.checked) {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }
        localStorage.setItem('darkMode', darkModeToggle.checked);
    });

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