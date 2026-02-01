import { isTrueChaosActive, setTrueChaosActive, isSoloStoryActive, setSoloStoryActive } from './modifierConfig.js';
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