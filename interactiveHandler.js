import { 
    getConversationHistory, 
    pushToConversationHistory, 
    popConversationHistory, 
    isGenerationInProgress, 
    setGenerationInProgress, 
    isInteractiveSessionActive,
    setIsInteractiveSessionActive,
    clearConversationHistory // NEW IMPORT
} from './interactiveState.js';
import { 
    getNarrativeContentFromHistory,
    initializeInteractiveSession
} from './interactiveNarrative.js';
import { 
    updateSystemMessageForDeaths 
} from './interactiveDeathHandler.js';
import { 
    renderInteractiveStory 
} from './interactiveRenderer.js';
import { getStoryModeConfigs } from './modifierHandler.js'; // Added missing import for configs


// Export necessary state references/getters for generatorHandler.js and setupSaveScript
export { 
    getConversationHistory, // Export the getter function
    pushToConversationHistory, // Export the push function
    isInteractiveSessionActive as isCurrentSessionInteractive,
    setIsInteractiveSessionActive, // Export the setter function for session status
    isGenerationInProgress, // Export the getter function
    setGenerationInProgress, // Export the setter function for lock cleanup
    getNarrativeContentFromHistory, 
    initializeInteractiveSession, 
    renderInteractiveStory,
    clearConversationHistory // NEW EXPORT
};


/**
 * Utility to extract JSON from a string that might contain markdown or preamble.
 */
function extractJson(str) {
    const start = str.indexOf('{');
    const end = str.lastIndexOf('}');
    if (start !== -1 && end !== -1 && end >= start) {
        return str.substring(start, end + 1);
    }
    return str.trim();
}

/**
 * Handles a user selection in the interactive story.
 */
export async function handleChoice(choiceText, outputDiv, saveButton, lengthSlider, model = "gpt-4o") {
    if (isGenerationInProgress()) return;
    setGenerationInProgress(true);

    const conversationHistory = getConversationHistory();

    // 1. Remove any previous retry button/error messages before proceeding
    outputDiv.querySelectorAll('.retry-container').forEach(c => c.remove());

    // Visually disable all choice buttons (and custom input/button if they exist)
    outputDiv.querySelectorAll('.choice-button, #custom-choice-input, #custom-choice-input + button').forEach(el => {
        el.disabled = true;
        el.style.opacity = 0.5;
    });

    // 2. Display user choice in UI
    if (!choiceText.startsWith("My Custom Choice is:")) {
        outputDiv.innerHTML += `<p class="user-choice-display"><strong>> You chose: ${choiceText}</strong></p>`;
    } else {
        const choiceMatch = choiceText.match(/^My Custom Choice is: "(.*)"$/);
        const displayChoice = choiceMatch ? choiceMatch[1] : choiceText;
        outputDiv.innerHTML += `<p class="user-choice-display"><strong>> You chose (Custom): ${displayChoice}</strong></p>`;
    }

    outputDiv.scrollTop = outputDiv.scrollHeight;

    // 3. Prepare message content and add to history
    const messageContent = choiceText.startsWith("My Custom Choice is:") ? choiceText : `My choice is: "${choiceText}". Continue the story.`;

    // We push the user choice optimistically, and remove it on API failure.
    pushToConversationHistory({
        role: "user",
        content: messageContent,
    });

    // Temporary loading indicator below the last action
    const loadingIndicator = document.createElement('p');
    loadingIndicator.textContent = "Continuing story...";
    loadingIndicator.style.fontWeight = 'bold';
    loadingIndicator.id = 'story-loading-indicator';
    outputDiv.appendChild(loadingIndicator);
    outputDiv.scrollTop = outputDiv.scrollHeight;

    const systemMessage = conversationHistory[0].content;
    // Only send the last 10 messages of history (EXCLUDING the system message at index 0 to avoid duplication)
    const historyToSend = conversationHistory.slice(1).slice(-10);

    try {
        const response = await websim.chat.completions.create({
            messages: [{ role: "system", content: systemMessage }, ...historyToSend],
            json: true,
            model: model
        });

        // 4. Success: Clean up and render next part
        if (document.getElementById('story-loading-indicator')) {
            document.getElementById('story-loading-indicator').remove();
        }

        // Remove the user choice display, as the new story part will render below
        outputDiv.querySelectorAll('.user-choice-display').forEach(el => el.remove());

        const data = response.content;

        // Add AI response to history
        pushToConversationHistory({ role: "assistant", content: data });

        let jsonResponse;
        try {
            jsonResponse = JSON.parse(extractJson(data));
        } catch (e) {
            throw new Error("Failed to parse interactive JSON response for state update.");
        }
        
        const deceasedNames = jsonResponse.dead_characters || [];
        
        // NEW: Update system message if characters died. This MUST happen before rendering the next choices.
        updateSystemMessageForDeaths(deceasedNames, outputDiv);

        const currentConfigs = getStoryModeConfigs();
        renderInteractiveStory(outputDiv, data, saveButton, lengthSlider, currentConfigs, model);
    } catch (error) {
        console.error('Error continuing interactive story:', error);

        // 5. Failure: Clean up, display error, and show retry button
        if (document.getElementById('story-loading-indicator')) {
            document.getElementById('story-loading-indicator').remove();
        }

        // Crucially, remove the user message from history if the API call failed,
        // so when we retry, we don't duplicate the user prompt.
        // The last item added was the user message.
        if (conversationHistory.length > 1 && conversationHistory[conversationHistory.length - 1].role === 'user') {
            popConversationHistory();
        }

        // Remove the temporary choice display
        outputDiv.querySelectorAll('.user-choice-display').forEach(el => el.remove());

        const retryContainer = document.createElement('div');
        retryContainer.classList.add('retry-container');
        retryContainer.style.marginTop = '15px';
        retryContainer.style.paddingTop = '10px';
        retryContainer.style.borderTop = '2px solid #d32f2f'; // Use a prominent red border
        retryContainer.style.backgroundColor = 'rgba(211, 47, 47, 0.1)';
        retryContainer.style.borderRadius = '8px';
        retryContainer.style.padding = '15px';

        // Match background style based on dark mode
        if (document.body.classList.contains('dark-mode')) {
            retryContainer.style.backgroundColor = 'rgba(139, 0, 0, 0.4)';
            retryContainer.style.borderTopColor = '#e57373';
        }

        const errorMessage = document.createElement('p');
        errorMessage.innerHTML = '<strong>[COMMUNICATION ERROR: Could not continue the story.]</strong>';
        errorMessage.style.color = '#d32f2f';
        if (document.body.classList.contains('dark-mode')) {
            errorMessage.style.color = '#e57373';
        }
        retryContainer.appendChild(errorMessage);

        const retryButton = document.createElement('button');
        retryButton.textContent = 'Retry Last Action';
        retryButton.classList.add('choice-button'); // Use existing button style
        retryButton.style.backgroundColor = '#d32f2f'; // Red color
        retryButton.style.marginTop = '10px';
        retryButton.style.width = '100%';

        // We use an internal function to retry the choice
        retryButton.addEventListener('click', () => {
            // We manually remove elements that might persist if handleChoice fails again immediately.
            outputDiv.querySelectorAll('.interactive-choices, .retry-container, .user-choice-display').forEach(el => el.remove());

            // Re-enable generation lock and attempt the last choice again
            handleChoice(choiceText, outputDiv, saveButton, lengthSlider, model);
        });

        retryContainer.appendChild(retryButton);
        outputDiv.appendChild(retryContainer);

        setGenerationInProgress(false);

        outputDiv.scrollTop = outputDiv.scrollHeight;

        // Ensure buttons in the failed interaction area are not active/visible
        outputDiv.querySelectorAll('.interactive-choices').forEach(c => c.remove());
    }
}