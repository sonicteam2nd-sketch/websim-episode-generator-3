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
// Import interactive logic from the new file
import { 
    initializeInteractiveSession, 
    renderInteractiveStory, 
    conversationHistory, // Import state references
    isCurrentSessionInteractive,
    generationInProgress as interactiveGenerationInProgress,
    getNarrativeContentFromHistory
} from './interactiveHandler.js';

let generationInProgress = false;

/**
 * Sets up the event listener for the script generation button.
 * @param {HTMLTextAreaElement} promptInput - The prompt textarea element.
 * @param {HTMLButtonElement} generateButton - The generate script button element.
 * @param {HTMLDivElement} outputDiv - The output div element.
 * @param {HTMLInputElement} lengthSlider - The length slider element.
 * @param {HTMLButtonElement} saveScriptButton - The save script button element.
 * @param {HTMLInputElement} manualLengthInput - The manual word count input element.
 */
export function setupGenerator(promptInput, generateButton, outputDiv, lengthSlider, saveScriptButton, manualLengthInput) {
  const loadingOverlay = document.getElementById('loading-overlay');

  generateButton.addEventListener('click', async () => {
    // Reset interaction state handled by calling initializeInteractiveSession if active
    
    // Hide save button initially
    saveScriptButton.style.display = 'none';
    outputDiv.innerHTML = ''; // Clear existing output

    const prompt = promptInput.value;
    const selectedCharactersData = getSelectedCharactersWithDescriptions();
    const checkedCharacters = selectedCharactersData.map(char => char.name);

    // Use the value from the manual input, ensuring it's clamped to bounds
    let targetWordCount = parseInt(manualLengthInput.value, 10);

    const minWordCount = 50000;
    const maxWordCount = 800000;
    
    if (isNaN(targetWordCount) || targetWordCount < minWordCount) {
        targetWordCount = minWordCount;
    } else if (targetWordCount > maxWordCount) {
        targetWordCount = maxWordCount;
    }
    
    // Calculate the range around the input target word count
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
    
    // Determine Mode and Prepare System Message
    const interactiveSession = initializeInteractiveSession(
        prompt,
        checkedCharacters,
        selectedCharactersData,
        selectedModifiers,
        wordCountRange,
        werewolfCharacterName,
        inanimateCharacters,
        allCapsCharacters
    );

    if (interactiveSession.error) {
         outputDiv.textContent = interactiveSession.error;
         return;
    }
    
    let messagesToSend;
    let isInteractiveMode;
    let systemMessage;

    if (interactiveSession.isInteractive) {
        isInteractiveMode = true;
        messagesToSend = interactiveSession.initialMessages;
        // Lock management is now handled inside interactiveHandler
        systemMessage = interactiveSession.initialMessages[0].content; // Store system message for context display if needed
    } else {
        isInteractiveMode = false;
        // For non-interactive mode, generate the system message directly for the API call
        systemMessage = generateSystemMessage(
            checkedCharacters,
            selectedCharactersData,
            selectedModifiers,
            wordCountRange,
            werewolfCharacterName,
            inanimateCharacters,
            allCapsCharacters,
            prompt,
            false, // isInteractive = false
            storyModeConfigs
        );
         messagesToSend = [{
            role: "system",
            content: systemMessage,
          }, {
            role: "user",
            content: prompt,
          }];
         // Set local lock for non-interactive mode
         generationInProgress = true; 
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
    // generationInProgress = true; // Lock set above for non-interactive mode

    try {
      const response = await websim.chat.completions.create({
        messages: messagesToSend,
        json: isInteractiveMode, // Request JSON if interactive
      })
      const data = response.content;

      // Release lock for non-interactive mode only; interactive lock managed in interactiveHandler
      if (!isInteractiveMode) {
         generationInProgress = false; 
      }

      if (data) {
        if (isInteractiveMode) {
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
      // Ensure local lock is released if non-interactive mode failed
      if (!isInteractiveMode) {
        generationInProgress = false;
      }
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
    let scriptContent;
    
    if (isCurrentSessionInteractive && conversationHistory.length > 1) {
        // If interactive mode was used and finished, reconstruct the clean script from history.
        scriptContent = getNarrativeContentFromHistory();
    } else {
        // For non-interactive mode, use the direct text content (which should be clean <pre> data).
        scriptContent = outputDiv.textContent;
    }
    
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