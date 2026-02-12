import { modifiers } from './modifierList.js';
import { getSelectedCharactersWithDescriptions, getPlayableCharacters } from './characterHandler.js';

export const HIDDEN_HOPE_UNLOCK_KEY = 'hiddenHopeUnlocked';
export const HIDDEN_HOPE_MODIFIER_ID = 'modifier-hidden-hope';
const STORY_MODE_CONFIG_KEY = 'storyModeConfigs';
const MODIFIER_TARGETS_KEY = 'modifierTargets';
const TRUE_CHAOS_KEY = 'trueChaosActive';
const SOLO_STORY_KEY = 'soloStoryActive';

/**
 * Checks if Solo Story mode is active.
 */
export function isSoloStoryActive() {
    return localStorage.getItem(SOLO_STORY_KEY) === 'true';
}

/**
 * Sets the active state of Solo Story mode.
 */
export function setSoloStoryActive(active) {
    localStorage.setItem(SOLO_STORY_KEY, active);
}

/**
 * Checks if True Chaos mode is active.
 */
export function isTrueChaosActive() {
    return localStorage.getItem(TRUE_CHAOS_KEY) === 'true';
}

/**
 * Sets the active state of True Chaos mode.
 */
export function setTrueChaosActive(active) {
    localStorage.setItem(TRUE_CHAOS_KEY, active);
}

/**
 * Loads story mode configuration from local storage.
 */
export function loadStoryModeConfig() {
    const defaultConfigs = {
        playableCharacterEnabled: false,
        playableCharacterName: null,
        numberOfChoices: 2,
        customChoiceEnabled: false,
        fullControlEnabled: false
    };
    const stored = localStorage.getItem(STORY_MODE_CONFIG_KEY);
    return stored ? { ...defaultConfigs, ...JSON.parse(stored) } : defaultConfigs;
}

/**
 * Saves story mode configuration to local storage.
 */
export function saveStoryModeConfig(config) {
    localStorage.setItem(STORY_MODE_CONFIG_KEY, JSON.stringify(config));
}

/**
 * Loads modifier targets from local storage.
 */
export function loadModifierTargets() {
    const stored = localStorage.getItem(MODIFIER_TARGETS_KEY);
    return stored ? JSON.parse(stored) : {};
}

/**
 * Saves modifier targets to local storage.
 */
export function saveModifierTargets(targets) {
    localStorage.setItem(MODIFIER_TARGETS_KEY, JSON.stringify(targets));
}

/**
 * Gets names of all currently selected modifiers.
 */
export function getSelectedModifiers() {
    const selected = [];
    modifiers.forEach(modifier => {
        if (localStorage.getItem(modifier.id) === 'true') {
            selected.push(modifier.name);
        }
    });
    return selected;
}

/**
 * Validates and returns the current story mode configuration.
 */
export function getStoryModeConfigs() {
    const configs = loadStoryModeConfig();
    const currentlySelectedCharacters = getSelectedCharactersWithDescriptions().map(c => c.name);
    
    if (configs.playableCharacterEnabled && configs.playableCharacterName) {
        if (!currentlySelectedCharacters.includes(configs.playableCharacterName)) {
            return { 
                ...configs, 
                playableCharacterEnabled: false, 
                warning: `Playable character "${configs.playableCharacterName}" is not currently selected.` 
            };
        }
        
        const sentientCharacters = getPlayableCharacters().map(c => c.name);
        if (!sentientCharacters.includes(configs.playableCharacterName)) {
             return { 
                ...configs, 
                playableCharacterEnabled: false, 
                warning: `Playable character "${configs.playableCharacterName}" is inanimate.` 
            };
        }
    }
    return configs;
}