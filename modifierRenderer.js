import { loadStoryModeConfig } from './modifierConfig.js';
import { renderMetaConfigs } from './modifierRendererMeta.js';
import { renderStoryModeConfigs } from './modifierRendererStory.js';
import { renderModifierTargetConfigs } from './modifierRendererOverrides.js';
import { renderModifiersList } from './modifierRendererList.js';

// removed function makeCollapsible() {}
// removed function renderMetaConfigs() {}
// removed function renderStoryModeConfigs() {}
// removed function renderModifierTargetConfigs() {}

/**
 * Renders the full list of modifiers based on search term.
 * Main entry point for the modifiers menu UI.
 */
export function renderModifiers(container, searchTerm = '') {
    container.innerHTML = '';
    
    if (searchTerm === '') {
        renderMetaConfigs(container);
        renderStoryModeConfigs(container, loadStoryModeConfig());
        renderModifierTargetConfigs(container);
    }
    
    renderModifiersList(container, searchTerm);
}