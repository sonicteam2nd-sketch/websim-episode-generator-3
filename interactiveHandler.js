import { isStoryModeEnabled } from './storyModeHandler.js';
import { getStoryModeConfigs } from './modifierHandler.js';
import { generateSystemMessage } from './systemMessageGeneratorPart3.js';

let conversationHistory = [];
let generationInProgress = false;
let isCurrentSessionInteractive = false;

// Export state and setup helpers
export { conversationHistory, isCurrentSessionInteractive, generationInProgress, getNarrativeContentFromHistory };

/**
 * Reconstructs the full narrative from the conversation history,
 * stripping out system messages, user choices, and extracting only the story parts.
 * @returns {string} The reconstructed full script text.
 */
export function getNarrativeContentFromHistory() {
    let fullScript = "";
    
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
 * Updates the system message (first entry in history) to permanently exclude deceased characters.
 * @param {string[]} deceasedNames - Array of characters who died permanently.
 * @param {object} outputDiv - The output div element for displaying feedback.
 */
function updateSystemMessageForDeaths(deceasedNames, outputDiv) {
    if (deceasedNames.length === 0 || conversationHistory.length === 0 || conversationHistory[0].role !== 'system') return;

    let systemMessage = conversationHistory[0].content;
    let charactersRemoved = 0;
    
    // Check if the death permanence is overridden by the Aw- HUH?!? modifier
    if (systemMessage.includes("The 'Aw- HUH?!?' effect is active. If any character dies or is killed, they must revive")) {
        // Death is not permanent, do nothing to the system message.
        return;
    }

    deceasedNames.forEach(deadCharName => {
        // 1. Remove from the "MUST appear" list
        // Note: The list ends before the literal string ". You MUST NOT include any other characters"
        const charListRegex = /The following characters MUST appear in the script\. Use their names exactly as spelled here: (.*?)\. You MUST NOT include/s;
        const match1 = systemMessage.match(charListRegex);

        if (match1 && match1[1]) {
            const originalListContent = match1[1];
            // Split, trim, filter, remove dead character
            const currentList = originalListContent.trim().split(/,\s*/).map(name => name.trim()).filter(name => name && name !== deadCharName);
            
            // Check if the character was actually in the list before replacement
            if (originalListContent.includes(deadCharName)) {
                const newList = currentList.join(', ');
                
                // Replace the original list content with the new list
                systemMessage = systemMessage.replace(originalListContent, newList); 
                charactersRemoved++;
            }
        }

        // 2. Remove description from the "Here are the descriptions" list
        // The description block ends before "\n\nHere are notable relationships"
        const descSectionRegex = /(Here are the descriptions for the characters involved: )(.+?)(\n\nHere are notable relationships)/s;
        const descMatch = systemMessage.match(descSectionRegex);
        
        if (descMatch) {
            let descriptionsBlock = descMatch[2].trim();
            const originalDescriptionsBlock = descriptionsBlock;
            
            const escapedName = deadCharName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            
            // Pattern to remove: " *Name: anything, followed by '; ' or end of block."
            // We ensure that we only remove if the name is found in the block to avoid needless replacement.
            if (descriptionsBlock.includes(`${deadCharName}:`)) {
                 let removalPattern = new RegExp(` *${escapedName}:.*?(?:; |$)`, 's');
                 let newDescriptionsBlock = descriptionsBlock.replace(removalPattern, '');

                 // Clean up any double spaces, leading/trailing semicolons, or extra whitespace introduced by removal
                 newDescriptionsBlock = newDescriptionsBlock.replace(/; ; /g, '; ').trim();
                 if (newDescriptionsBlock.startsWith('; ')) {
                     newDescriptionsBlock = newDescriptionsBlock.substring(2).trim();
                 }
                 if (newDescriptionsBlock.endsWith(';')) {
                     newDescriptionsBlock = newDescriptionsBlock.substring(0, newDescriptionsBlock.length - 1).trim();
                 }
                 
                 // Replace the original description block content in the system message
                 systemMessage = systemMessage.replace(originalDescriptionsBlock, newDescriptionsBlock);
            }
        }
    });

    // Display a note to the user in the output div (not stored in history)
    if (charactersRemoved > 0) {
        outputDiv.innerHTML += `<p style="color: #d32f2f; font-weight: bold; margin-top: 10px;">[NARRATIVE UPDATE: ${deceasedNames.join(', ')} died and will be permanently removed from the story.]</p>`;
    }
    
    // Update the system message in the history
    conversationHistory[0].content = systemMessage;
}


/**
 * Initializes the interactive session state and generates the system message.
 * @returns {object} Session data or error object.
 */
export function initializeInteractiveSession(prompt, checkedCharacters, selectedCharactersData, selectedModifiers, wordCountRange, werewolfCharacterName, inanimateCharacters, allCapsCharacters) {
    if (generationInProgress) return { error: "Generation already in progress." };

    isCurrentSessionInteractive = isStoryModeEnabled();

    if (!isCurrentSessionInteractive) {
        // If not interactive, just return control to generatorHandler
        return { isInteractive: false };
    }

    // Reset interaction state
    conversationHistory = [];
    generationInProgress = true;

    const storyModeConfigs = getStoryModeConfigs();

    const systemMessage = generateSystemMessage(
        checkedCharacters,
        selectedCharactersData,
        selectedModifiers,
        wordCountRange,
        werewolfCharacterName,
        inanimateCharacters,
        allCapsCharacters,
        prompt,
        true, // isInteractive = true
        storyModeConfigs
    );

    // Store initial system message in history
    conversationHistory.push({ role: "system", content: systemMessage });

    return {
        isInteractive: true,
        initialMessages: [
            { role: "system", content: systemMessage },
            { role: "user", content: prompt },
        ],
        storyModeConfigs: storyModeConfigs,
    };
}

/**
 * Handles a user selection in the interactive story.
 */
async function handleChoice(choiceText, outputDiv, saveButton, lengthSlider) {
    if (generationInProgress) return;
    generationInProgress = true;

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
    conversationHistory.push({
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
    // Only send the last 10 messages of history (which includes the new user message) + system message
    const historyToSend = conversationHistory.slice(-10);

    try {
        const response = await websim.chat.completions.create({
            messages: [{ role: "system", content: systemMessage }, ...historyToSend],
            json: true,
        });

        // 4. Success: Clean up and render next part
        if (document.getElementById('story-loading-indicator')) {
            document.getElementById('story-loading-indicator').remove();
        }

        // Remove the user choice display, as the new story part will render below
        outputDiv.querySelectorAll('.user-choice-display').forEach(el => el.remove());

        const data = response.content;

        // Add AI response to history
        conversationHistory.push({ role: "assistant", content: data });

        let jsonResponse;
        try {
            jsonResponse = JSON.parse(data.trim());
        } catch (e) {
            throw new Error("Failed to parse interactive JSON response for state update.");
        }
        
        const deceasedNames = jsonResponse.dead_characters || [];
        
        // NEW: Update system message if characters died. This MUST happen before rendering the next choices.
        updateSystemMessageForDeaths(deceasedNames, outputDiv);

        const currentConfigs = getStoryModeConfigs();
        renderInteractiveStory(outputDiv, data, saveButton, lengthSlider, currentConfigs);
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
            conversationHistory.pop();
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
            handleChoice(choiceText, outputDiv, saveButton, lengthSlider);
        });

        retryContainer.appendChild(retryButton);
        outputDiv.appendChild(retryContainer);

        generationInProgress = false;

        outputDiv.scrollTop = outputDiv.scrollHeight;

        // Ensure buttons in the failed interaction area are not active/visible
        outputDiv.querySelectorAll('.interactive-choices').forEach(c => c.remove());
    }
}

/**
 * Handles rendering the story part and setting up choice buttons.
 */
export function renderInteractiveStory(outputDiv, data, saveButton, lengthSlider, storyModeConfigs) {
    let storyPart;
    let choices;
    let isFinished;

    try {
        const jsonResponse = JSON.parse(data.trim());
        storyPart = jsonResponse.story_part;
        choices = jsonResponse.choices;
        isFinished = jsonResponse.is_finished;
    } catch (e) {
        console.error("Failed to parse interactive JSON response:", e, data);
        outputDiv.innerHTML += `<p><strong>[GENERATION ERROR: Failed to parse interactive story segment. Please try re-generating.]</strong></p>`;
        outputDiv.innerHTML += `<pre style="font-size: 0.7em; opacity: 0.5;">Raw response: ${data}</pre>`;
        generationInProgress = false;
        return;
    }

    // Append the story part to the output
    const storySegmentDiv = document.createElement('div');
    storySegmentDiv.innerHTML = `<pre>${storyPart}</pre>`; // Use pre tag to preserve formatting/whitespace from AI script structure
    outputDiv.appendChild(storySegmentDiv);

    // Remove any previous choices and retry buttons
    outputDiv.querySelectorAll('.interactive-choices, .retry-container').forEach(c => c.remove());

    // Auto-scroll to the bottom of the content
    outputDiv.scrollTop = outputDiv.scrollHeight;

    if (isFinished) {
        outputDiv.innerHTML += `<p><strong>--- END OF INTERACTIVE STORY ---</strong></p>`;
        generationInProgress = false;
        saveButton.style.display = 'block';
        return;
    }

    // Render choices
    const choicesDiv = document.createElement('div');
    choicesDiv.classList.add('interactive-choices');

    choices.forEach(choice => {
        const button = document.createElement('button');
        button.classList.add('choice-button');
        button.textContent = choice.text;
        button.dataset.choiceId = choice.choice_id;

        button.addEventListener('click', () => handleChoice(choice.text, outputDiv, saveButton, lengthSlider));
        choicesDiv.appendChild(button);
    });

    // --- Custom Choice Implementation ---
    if (storyModeConfigs.customChoiceEnabled) {
        const customChoiceContainer = document.createElement('div');
        customChoiceContainer.style.marginTop = '15px';

        const inputField = document.createElement('textarea');
        inputField.id = 'custom-choice-input';
        inputField.placeholder = storyModeConfigs.playableCharacterEnabled && storyModeConfigs.playableCharacterName
            ? `What should ${storyModeConfigs.playableCharacterName} say or do? (e.g., "I shout 'Surprise!' and jump out.")`
            : `Enter your custom choice here...`;
        inputField.style.width = '100%';
        inputField.style.height = '60px';
        inputField.style.marginBottom = '10px';
        inputField.style.padding = '10px';
        inputField.style.fontSize = '1em';
        inputField.style.borderRadius = '8px';
        inputField.style.boxSizing = 'border-box';

        // Check for dark mode to style the textarea correctly
        if (document.body.classList.contains('dark-mode')) {
            inputField.style.backgroundColor = '#2b2b3a';
            inputField.style.color = '#e0e0e0';
            inputField.style.borderColor = '#444';
        } else {
            inputField.style.backgroundColor = '#fff';
            inputField.style.color = '#333';
            inputField.style.borderColor = '#ccc';
        }

        const submitCustomButton = document.createElement('button');
        submitCustomButton.classList.add('choice-button');
        submitCustomButton.textContent = 'Submit Custom Choice';
        submitCustomButton.style.backgroundColor = '#FFC107'; // A distinct color
        submitCustomButton.style.color = '#1a1a1a';

        submitCustomButton.addEventListener('click', () => {
            const customText = inputField.value.trim();
            if (customText) {
                // Prepend custom marker for the AI system message
                const choiceMarker = `My Custom Choice is: "${customText}"`;
                handleChoice(choiceMarker, outputDiv, saveButton, lengthSlider);
            } else {
                alert("Please enter a custom choice.");
            }
        });

        customChoiceContainer.appendChild(inputField);
        customChoiceContainer.appendChild(submitCustomButton);
        choicesDiv.appendChild(customChoiceContainer);
    }
    // --- End Custom Choice Implementation ---

    outputDiv.appendChild(choicesDiv);
    generationInProgress = false;
}