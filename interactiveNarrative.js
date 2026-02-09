import { isStoryModeEnabled } from './storyModeHandler.js';
import { isGenerateTitleEnabled } from './titleToggleHandler.js';
import { getStoryModeConfigs } from './modifierHandler.js';
import { generateSystemMessage } from './systemMessageGeneratorPart3.js';
import { getConversationHistory, setConversationHistory, setIsInteractiveSessionActive, setGenerationInProgress } from './interactiveState.js';

/**
 * Reconstructs the full narrative from the conversation history,
 * stripping out system messages, user choices, and extracting only the story parts.
 * @returns {string} The reconstructed full script text.
 */
export function getNarrativeContentFromHistory() {
    let fullScript = "";
    const conversationHistory = getConversationHistory();

    // Start iterating from index 1 to skip the system message
    for (let i = 1; i < conversationHistory.length; i++) {
        const message = conversationHistory[i];

        if (message.role === 'user') {
            // Skip user input/choices
            continue; 
        }

        if (message.role === 'assistant') {
            try {
                const jsonResponse = JSON.parse(message.content.trim());
                if (jsonResponse.story_part) {
                    fullScript += jsonResponse.story_part + '\n\n';
                }
            } catch (e) {
                // If a message couldn't be parsed, skip it.
                console.warn("Skipping unparseable history entry during save.", e);
            }
        }
    }

    return fullScript.trim();
}

/**
 * Initializes the interactive session state and generates the system message.
 * @returns {object} Session data or error object.
 */
export function initializeInteractiveSession(prompt, specificInclusion, checkedCharacters, selectedCharactersData, selectedModifiers, wordCountRange, werewolfCharacterName, inanimateCharacters, allCapsCharacters, selectedLocations = []) {
    
    const isInteractive = isStoryModeEnabled();

    if (!isInteractive) {
        // If not interactive, just return control to generatorHandler
        return { isInteractive: false };
    }

    if (getConversationHistory().length > 0) {
        // Only reset state if a new generation is explicitly starting, not mid-choice
        setConversationHistory([]);
    }

    // Reset interaction state
    setGenerationInProgress(true);
    setIsInteractiveSessionActive(true);

    const storyModeConfigs = getStoryModeConfigs();

    const systemMessage = generateSystemMessage(
        checkedCharacters,
        selectedCharactersData,
        selectedModifiers,
        wordCountRange,
        werewolfCharacterName,
        inanimateCharacters,
        allCapsCharacters,
        selectedLocations,
        prompt,
        specificInclusion,
        true, // isInteractive = true
        storyModeConfigs,
        isGenerateTitleEnabled()
    );

    // Store initial system and prompt in history to ensure continuity
    const history = [
        { role: "system", content: systemMessage },
        { role: "user", content: prompt }
    ];
    setConversationHistory(history);

    return {
        isInteractive: true,
        initialMessages: history,
        storyModeConfigs: storyModeConfigs,
    };
}