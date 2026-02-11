import { isGenerationInProgress, setGenerationInProgress, getConversationHistory, pushToConversationHistory, popConversationHistory, isInteractiveSessionActive } from './interactiveState.js';
import { handleChoice } from './interactiveHandler.js'; 
import { getStoryModeConfigs } from './modifierHandler.js';

/**
 * Handles rendering the story part and setting up choice buttons.
 */
export function renderInteractiveStory(outputDiv, data, saveButton, lengthSlider, storyModeConfigs, model = "gpt-4o") {
    let storyPart;
    let choices;
    let isFinished;

    const extractJson = (str) => {
        const start = str.indexOf('{');
        const end = str.lastIndexOf('}');
        if (start !== -1 && end !== -1 && end >= start) {
            return str.substring(start, end + 1);
        }
        return str.trim();
    };

    let deadCharacters = [];
    try {
        const jsonResponse = JSON.parse(extractJson(data));
        storyPart = jsonResponse.story_part;
        choices = jsonResponse.choices;
        isFinished = jsonResponse.is_finished;
        deadCharacters = jsonResponse.dead_characters || [];
    } catch (e) {
        console.error("Failed to parse interactive JSON response:", e, data);
        outputDiv.innerHTML += `<p><strong>[GENERATION ERROR: Failed to parse interactive story segment. Please try re-generating.]</strong></p>`;
        outputDiv.innerHTML += `<pre style=\"font-size: 0.7em; opacity: 0.5;\">Raw response: ${data}</pre>`;
        setGenerationInProgress(false);
        return false;
    }

    // Append the story part to the output
    const storySegmentDiv = document.createElement('div');
    storySegmentDiv.innerHTML = `<pre>${storyPart}</pre>`; 
    outputDiv.appendChild(storySegmentDiv);

    // Remove any previous choices and retry buttons
    outputDiv.querySelectorAll('.interactive-choices, .retry-container').forEach(c => c.remove());

    // Auto-scroll to the bottom of the content
    outputDiv.scrollTop = outputDiv.scrollHeight;

    if (isFinished) {
        outputDiv.innerHTML += `<p><strong>--- END OF INTERACTIVE STORY ---</strong></p>`;
        setGenerationInProgress(false);
        saveButton.disabled = false;
        return true;
    }

    // Render choices
    const choicesDiv = document.createElement('div');
    choicesDiv.classList.add('interactive-choices');

    choices.forEach(choice => {
        const button = document.createElement('button');
        button.classList.add('choice-button');
        button.textContent = choice.text;
        button.dataset.choiceId = choice.choice_id;

        // Use the imported handleChoice function
        button.addEventListener('click', () => handleChoice(choice.text, outputDiv, saveButton, lengthSlider, model));
        choicesDiv.appendChild(button);
    });

    // --- Custom Choice Implementation ---
    if (storyModeConfigs.customChoiceEnabled) {
        const customChoiceContainer = document.createElement('div');
        customChoiceContainer.style.marginTop = '15px';

        const inputField = document.createElement('textarea');
        inputField.id = 'custom-choice-input';
        inputField.placeholder = storyModeConfigs.playableCharacterEnabled && storyModeConfigs.playableCharacterName
            ? `What should ${storyModeConfigs.playableCharacterName} say or do? (e.g., \"I shout 'Surprise!' and jump out.\")`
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
                const choiceMarker = `My Custom Choice is: \"${customText}\"`;
                handleChoice(choiceMarker, outputDiv, saveButton, lengthSlider, model);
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
    setGenerationInProgress(false);
    return true;
}