import {
  getSelectedCharactersWithDescriptions,
  inanimateCharacters,
  allCapsCharacters,
} from './characterHandler.js';
import {
  getSelectedModifiers,
  getStoryModeConfigs,
} from './modifierHandler.js';
import { validateModifiers } from './modifierValidation.js';
import { isStoryModeEnabled } from './storyModeHandler.js';

// New import for system message generation
import { generateSystemMessage } from './systemMessageGeneratorPart3.js';

let conversationHistory = [];
let generationInProgress = false;
let isCurrentSessionInteractive = false;

// Define the expected JSON format for interactive mode (Note: Schema structure dynamically adjusted in systemMessageGenerator)
const INTERACTIVE_SCHEMA = {
    story_part: "string",
    choices: [{ text: "string", choice_id: "string" }], // Simplified for logging reference
    is_finished: "boolean"
};

/**
 * Handles rendering the story part and setting up choice buttons.
 */
function renderInteractiveStory(outputDiv, data, saveButton, lengthSlider, storyModeConfigs) {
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
        if(document.getElementById('story-loading-indicator')) {
             document.getElementById('story-loading-indicator').remove();
        }
        
        // Remove the user choice display, as the new story part will render below
        outputDiv.querySelectorAll('.user-choice-display').forEach(el => el.remove());
        
        const data = response.content;
        
        // Add AI response to history
        conversationHistory.push({ role: "assistant", content: data });

        const currentConfigs = getStoryModeConfigs();
        renderInteractiveStory(outputDiv, data, saveButton, lengthSlider, currentConfigs); 

    } catch (error) {
        console.error('Error continuing interactive story:', error);
        
        // 5. Failure: Clean up, display error, and show retry button
        if(document.getElementById('story-loading-indicator')) {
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

        retryButton.addEventListener('click', () => {
             // We don't need to remove the container here, as the successful call to handleChoice will take care of it,
             // but we need to remove all existing choices/retry attempts if they exist.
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
 * Sets up the event listener for the script generation button.
 * @param {HTMLTextAreaElement} promptInput - The prompt textarea element.
 * @param {HTMLButtonElement} generateButton - The generate script button element.
 * @param {HTMLDivElement} outputDiv - The output div element.
 * @param {HTMLInputElement} lengthSlider - The length slider element.
 * @param {HTMLButtonElement} saveScriptButton - The save script button element.
 */
export function setupGenerator(promptInput, generateButton, outputDiv, lengthSlider, saveScriptButton) {
  const loadingOverlay = document.getElementById('loading-overlay');

  generateButton.addEventListener('click', async () => {
    // Reset interaction state
    conversationHistory = [];
    isCurrentSessionInteractive = isStoryModeEnabled();

    // Hide save button initially
    saveScriptButton.style.display = 'none';
    outputDiv.innerHTML = ''; // Clear existing output

    const prompt = promptInput.value;
    const selectedCharactersData = getSelectedCharactersWithDescriptions();
    const checkedCharacters = selectedCharactersData.map(char => char.name);
    const sliderValue = parseInt(lengthSlider.value, 10);

    const minWordCount = 50000;
    const maxWordCount = 800000;
    const sliderMax = 100;
    const rangeWordCount = maxWordCount - minWordCount;

    const targetWordCount = minWordCount + rangeWordCount * (sliderValue / sliderMax);
    const rangeDelta = 2000;
    const lowerBound = Math.max(minWordCount, targetWordCount - rangeDelta);
    const upperBound = Math.min(maxWordCount, targetWordCount + rangeDelta);
    const wordCountRange = `${Math.round(lowerBound)}-${Math.round(upperBound)}`;

    const selectedModifiers = getSelectedModifiers();
    const storyModeConfigs = getStoryModeConfigs(); // Get new configs

    const validationError = validateModifiers(selectedModifiers, checkedCharacters);
    if (validationError) {
      outputDiv.textContent = validationError;
      generationInProgress = false; // Ensure lock is reset
      return;
    }
    
    // Display warning if character control is disabled due to missing selection
    if (isCurrentSessionInteractive && storyModeConfigs.warning) {
        // Since we cleared outputDiv, show the warning first.
        outputDiv.innerHTML = `<p style="color: orange; font-weight: bold;">[WARNING]: ${storyModeConfigs.warning}</p>`;
    }

    let werewolfCharacterName = null;
    const hasWereTrouble = selectedModifiers.includes("Were-trouble");
    if (hasWereTrouble) {
      const nonImmuneSelectedCharacters = checkedCharacters.filter(name => !inanimateCharacters.has(name));

      const promptLower = prompt.toLowerCase();
      for (const charName of nonImmuneSelectedCharacters) {
        if (promptLower.includes(charName.toLowerCase())) {
          werewolfCharacterName = charName;
          break;
        }
      }

      if (!werewolfCharacterName && nonImmuneSelectedCharacters.length > 0) {
        const randomIndex = Math.floor(Math.random() * nonImmuneSelectedCharacters.length);
        werewolfCharacterName = nonImmuneSelectedCharacters[randomIndex];
      } else if (!werewolfCharacterName && nonImmuneSelectedCharacters.length === 0) {
        outputDiv.textContent = 'The "Were-trouble" modifier is selected, but none of the selected characters can become a werewolf. Please select other characters or uncheck the modifier.';
        generationInProgress = false; // Ensure lock is reset
        return;
      }
    }

    if (!prompt) {
      outputDiv.textContent = 'Please enter a prompt.';
      generationInProgress = false; // Ensure lock is reset
      return;
    }

    if (checkedCharacters.length < 2) {
      outputDiv.textContent = 'Please select at least two or more characters.';
      generationInProgress = false; // Ensure lock is reset
      return;
    }

    outputDiv.textContent = 'Generating...'; 
    generationInProgress = true; // Set generation lock

    // Use the new generateSystemMessage function
    const systemMessage = generateSystemMessage(
      checkedCharacters,
      selectedCharactersData,
      selectedModifiers,
      wordCountRange,
      werewolfCharacterName,
      inanimateCharacters,
      allCapsCharacters,
      prompt,
      isCurrentSessionInteractive, // Pass interactive mode status
      storyModeConfigs // Pass configurations
    );
    
    // Store initial system message in history for interactive mode
    if (isCurrentSessionInteractive) {
        // System message goes into history once for the session
        conversationHistory.push({ role: "system", content: systemMessage });
    }

    try {
      const response = await websim.chat.completions.create({
        messages: [{
          role: "system",
          content: systemMessage,
        }, {
          role: "user",
          content: prompt,
        }, ],
        json: isCurrentSessionInteractive, // Request JSON if interactive
      })
      const data = response.content;

      generationInProgress = false; // Release generation lock

      if (data) {
        if (isCurrentSessionInteractive) {
             // Add initial AI response to history
            conversationHistory.push({ role: "assistant", content: data });
            // Clear the temporary 'Generating...' text before rendering the story.
            outputDiv.innerHTML = ''; 
            renderInteractiveStory(outputDiv, data, saveScriptButton, lengthSlider, storyModeConfigs); // PASS CONFIGS
            // In interactive mode, save button is managed by renderInteractiveStory
        } else {
            // Standard script generation
            outputDiv.innerHTML = `<pre>${data}</pre>`;
            saveScriptButton.style.display = 'block';
        }
      } else {
        outputDiv.textContent = 'Error generating script. Please try again.';
      }
    } catch (error) {
      console.error('Error:', error);
      generationInProgress = false;
      outputDiv.textContent = 'An error occurred. Please try again.';
    }
  });
}

/**
 * Sets up the event listener for saving the generated script as a TXT file.
 * @param {HTMLDivElement} outputDiv - The output div element containing the script.
 * @param {HTMLButtonElement} saveScriptButton - The save script button element.
 */
export function setupSaveScript(outputDiv, saveScriptButton) {
  saveScriptButton.addEventListener('click', () => {
    const scriptContent = outputDiv.textContent;
    if (scriptContent && scriptContent !== 'Generating...' && scriptContent !== 'Please enter a prompt.' && scriptContent.trim().length > 0) {
      const blob = new Blob([scriptContent], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'sprunki_episode_script.txt';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } else {
      alert('No script generated yet, or script content is empty/error message.');
    }
  });
}