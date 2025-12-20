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
    setIsInteractiveSessionActive, // Import the setter for session status
    isGenerationInProgress, // Import the getter function
    setGenerationInProgress, // Import the setter function for error cleanup
    getNarrativeContentFromHistory
} from './interactiveHandler.js';

let generationInProgress = false; // Internal lock for non-interactive mode
const isInteractiveGenerationInProgress = isGenerationInProgress; // Rename imported getter for clarity in use

/**
 * Sets up the event listener for the script generation button.
 * @param {HTMLTextAreaElement} promptInput - The main prompt textarea element.
 * @param {HTMLTextAreaElement} specificInclusionInput - The specific inclusion textarea element.
 * @param {HTMLButtonElement} generateButton - The generate script button element.
 * @param {HTMLDivElement} outputDiv - The output div element.
 * @param {HTMLInputElement} lengthSlider - The length slider element.
 * @param {HTMLButtonElement} saveScriptButton - The save script button element.
 * @param {HTMLInputElement} manualLengthInput - The manual word count input element.
 */
export function setupGenerator(promptInput, specificInclusionInput, generateButton, outputDiv, lengthSlider, saveScriptButton, manualLengthInput) {
  const loadingOverlay = document.getElementById('loading-overlay');

  generateButton.addEventListener('click', async () => {
    
    // Check global lock first (using locks for both modes)
    if (generationInProgress || isInteractiveGenerationInProgress()) return;
    
    // Lock the generation process for non-interactive mode (default assumption)
    generationInProgress = true; 
    
    // Hide save button initially
    saveScriptButton.style.display = 'none';
    outputDiv.innerHTML = ''; // Clear existing output

    const prompt = promptInput.value;
    const specificInclusion = specificInclusionInput.value; // NEW: Get specific inclusion instruction
    const selectedCharactersData = getSelectedCharactersWithDescriptions();
    const checkedCharacters = selectedCharactersData.map(char => char.name);

    // 1. Determine Target Word Count Range
    // Use the value from the manual input, ensuring it's clamped to bounds
    let targetWordCount = parseInt(manualLengthInput.value, 10);

    const minWordCount = 5000;
    const maxWordCount = 50000;
    
    if (isNaN(targetWordCount) || targetWordCount < minWordCount) {
        targetWordCount = minWordCount;
    } else if (targetWordCount > maxWordCount) {
        targetWordCount = maxWordCount;
    }
    
    // Calculate the range around the input target word count
    // Lowered delta to be proportional to the new max length.
    const rangeDelta = 500;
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
    
    // 2. Handle Werewolf Logic
    let werewolfCharacterName = null;
    const hasWereTrouble = selectedModifiers.includes("Were-trouble");
    if (hasWereTrouble) {
      const nonImmuneSelectedCharacters = checkedCharacters.filter(name => !inanimateCharacters.has(name));

      const promptLower = prompt.toLowerCase();
      // Try finding a character mentioned in the prompt first
      for (const charName of nonImmuneSelectedCharacters) {
        if (promptLower.includes(charName.toLowerCase())) {
          werewolfCharacterName = charName;
          break;
        }
      }

      // If not found in prompt, select randomly
      if (!werewolfCharacterName && nonImmuneSelectedCharacters.length > 0) {
        const randomIndex = Math.floor(Math.random() * nonImmuneSelectedCharacters.length);
        werewolfCharacterName = nonImmuneSelectedCharacters[randomIndex];
      } else if (!werewolfCharacterName && nonImmuneSelectedCharacters.length === 0) {
        outputDiv.textContent = 'The "Were-trouble" modifier is selected, but none of the selected characters can become a werewolf. Please select other characters or uncheck the modifier.';
        generationInProgress = false; // Ensure lock is reset
        return;
      }
    }
    
    // 3. Initialize Interactive Session (if applicable)
    const interactiveSession = initializeInteractiveSession(
        prompt,
        specificInclusion, // NEW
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
         generationInProgress = false; // Safety lock release
         return;
    }
    
    let messagesToSend;
    let isInteractiveMode = interactiveSession.isInteractive;
    let systemMessage;

    if (isInteractiveMode) {
        // Interactive mode handles its own lock via interactiveState/handler
        messagesToSend = interactiveSession.initialMessages;
        systemMessage = interactiveSession.initialMessages[0].content; 
        // We temporarily release the local lock here, as interactiveState will take over
        generationInProgress = false; 
    } else {
        // Standard generation logic
        // If we are starting a non-interactive session, ensure interactive mode flag is reset.
        if (isCurrentSessionInteractive()) {
            setIsInteractiveSessionActive(false);
        }
        
        systemMessage = generateSystemMessage(
            checkedCharacters,
            selectedCharactersData,
            selectedModifiers,
            wordCountRange,
            werewolfCharacterName,
            inanimateCharacters,
            allCapsCharacters,
            prompt,
            specificInclusion, // NEW
            false, 
            storyModeConfigs
        );
         messagesToSend = [{
            role: "system",
            content: systemMessage,
          }, {
            role: "user",
            content: prompt,
          }];
         // Lock remains true, set at the start of the function
    }

    if (!prompt) {
      outputDiv.textContent = 'Please enter a prompt.';
      generationInProgress = false;
      return;
    }

    if (checkedCharacters.length < 2) {
      outputDiv.textContent = 'Please select at least two or more characters.';
      generationInProgress = false;
      return;
    }

    // 4. API Call and Rendering
    outputDiv.textContent = 'Generating...'; 
    loadingOverlay.style.display = 'flex';

    try {
      const response = await websim.chat.completions.create({
        messages: messagesToSend,
        json: isInteractiveMode, 
      })
      const data = response.content;

      loadingOverlay.style.display = 'none';

      if (data) {
        if (isInteractiveMode) {
            // Add initial AI response to history
            conversationHistory.push({ role: "assistant", content: data });

            outputDiv.innerHTML = ''; 
            renderInteractiveStory(outputDiv, data, saveScriptButton, lengthSlider, interactiveSession.storyModeConfigs); 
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
      outputDiv.textContent = 'An error occurred. Please try again.';
    } finally {
        loadingOverlay.style.display = 'none';
        // Release lock for non-interactive mode only
        if (!isInteractiveMode) {
           generationInProgress = false;
        } else {
           // Interactive mode failed during initial call. Release the interactive lock.
           // If the generation succeeded, renderInteractiveStory handles the release.
           // If it failed (or data was null), we must release it here to prevent blocking subsequent attempts.
           setGenerationInProgress(false);
        }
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