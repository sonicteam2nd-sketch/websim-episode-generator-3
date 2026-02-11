import {
  getSelectedCharactersWithDescriptions,
  inanimateCharacters,
  allCapsCharacters,
} from './characterHandler.js';
import {
  getSelectedModifiers,
  getStoryModeConfigs,
  isSoloStoryActive,
} from './modifierHandler.js';
import { validateModifiers } from './modifierValidation.js';
import { isStoryModeEnabled } from './storyModeHandler.js';
import { isGenerateTitleEnabled } from './titleToggleHandler.js';

// New import for system message generation
import { generateSystemMessage } from './systemMessageGeneratorPart3.js';
import { verifyAndRefineScript } from './scriptValidator.js';
// Import interactive logic from the new file
import { consumeLuckEffects, getLuckInstructions } from './luckHandler.js';
import { snapshotUsedEffects } from './effectsViewHandler.js';
import { getSelectedLocations } from './locationHandler.js';
import { 
    initializeInteractiveSession, 
    renderInteractiveStory, 
    isCurrentSessionInteractive,
    setIsInteractiveSessionActive, // Import the setter for session status
    isGenerationInProgress, // Import the getter function
    setGenerationInProgress, // Import the setter function for error cleanup
    getNarrativeContentFromHistory,
    clearConversationHistory, // NEW IMPORT for state cleanup
    getConversationHistory, // NEW IMPORT for history
    pushToConversationHistory // NEW IMPORT for history modification
} from './interactiveHandler.js';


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
  generateButton.addEventListener('click', async () => {
    // Check global lock
    if (isGenerationInProgress()) return;

    // Lock the generation process
    setGenerationInProgress(true);

    try {
      // Disable action buttons initially
      saveScriptButton.disabled = true;
      const toggleOriginalButton = document.getElementById('toggle-original-script');
      if (toggleOriginalButton) toggleOriginalButton.disabled = true;
      const viewEffectsBtn = document.getElementById('view-effects-btn');
      if (viewEffectsBtn) viewEffectsBtn.disabled = true;
      
      outputDiv.innerHTML = ''; // Clear existing output

      const prompt = promptInput.value;
      const specificInclusion = specificInclusionInput.value; // NEW: Get specific inclusion instruction

      if (!prompt) {
        outputDiv.textContent = 'Please enter a prompt.';
        return;
      }

      const selectedCharactersData = getSelectedCharactersWithDescriptions();
      const checkedCharacters = selectedCharactersData.map(char => char.name);

      const minRequired = isSoloStoryActive() ? 1 : 2;
      if (checkedCharacters.length < minRequired) {
        outputDiv.textContent = minRequired === 1 
            ? 'Please select at least one character.' 
            : 'Please select at least two or more characters.';
        return;
      }

      // 1. Determine Target Word Count Range
      let targetWordCount = parseInt(manualLengthInput.value, 10);
      const minWordCount = 5000;
      const maxWordCount = 500000;

      if (isNaN(targetWordCount) || targetWordCount < minWordCount) {
        targetWordCount = minWordCount;
      } else if (targetWordCount > maxWordCount) {
        targetWordCount = maxWordCount;
      }

      const rangeDelta = 250;
      // Cap single-pass generation to 4000 words to prevent token limit truncation errors
      // Note: For non-interactive, the AI is told to hit this target exactly.
      // Fix contradictory word count range logic
      let lowerBound, upperBound;
      if (isStoryModeEnabled()) {
        lowerBound = Math.max(minWordCount, targetWordCount - rangeDelta);
        upperBound = Math.min(maxWordCount, targetWordCount + rangeDelta);
      } else {
        // Cap single-pass generation to a safe LLM limit (~3.5k words) to prevent truncation/errors
        const effectiveTarget = Math.min(targetWordCount, 3500);
        upperBound = effectiveTarget;
        // Ensure lowerBound is always logically smaller than upperBound
        lowerBound = Math.max(1000, effectiveTarget - 1000);
      }
      const wordCountRange = `${Math.round(lowerBound)} to ${Math.round(upperBound)}`;

      const selectedModifiers = getSelectedModifiers();
      const storyModeConfigs = getStoryModeConfigs();
      const selectedLocations = getSelectedLocations();

      // Snapshot effects before they are consumed/changed
      const currentLuck = JSON.parse(localStorage.getItem('activeLuckEffects') || '{}');
      // Only snapshot luck for characters actually present in the generation
      const relevantLuck = {};
      checkedCharacters.forEach(name => {
          if (currentLuck[name]) relevantLuck[name] = currentLuck[name];
      });
      snapshotUsedEffects(selectedModifiers, relevantLuck);

      const validationError = validateModifiers(selectedModifiers, checkedCharacters);
      if (validationError) {
        outputDiv.textContent = validationError;
        setGenerationInProgress(false);
        return;
      }

      // Check for characters with luck effects that aren't selected
      const luckCharNames = Object.keys(currentLuck);
      const missingLuckChars = luckCharNames.filter(name => !checkedCharacters.includes(name));
      if (missingLuckChars.length > 0) {
          const proceed = confirm(`Warning: The following characters have active Luck effects but are not selected: ${missingLuckChars.join(', ')}. They will not appear and their effects will be wasted. Proceed anyway?`);
          if (!proceed) {
              setGenerationInProgress(false);
              return;
          }
      }

      // 2. Handle Werewolf Logic
      let werewolfCharacterName = null;
      const hasWereTrouble = selectedModifiers.includes("Were-Trouble");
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
          outputDiv.textContent = 'The "Were-trouble" modifier is selected, but none of the selected characters can become a werewolf.';
          return;
        }
      }

      // 3. Initialize Interactive Session (if applicable)
      const interactiveSession = initializeInteractiveSession(
        prompt,
        specificInclusion,
        checkedCharacters,
        selectedCharactersData,
        selectedModifiers,
        wordCountRange,
        werewolfCharacterName,
        inanimateCharacters,
        allCapsCharacters,
        selectedLocations
      );

      if (interactiveSession.error) {
        outputDiv.textContent = interactiveSession.error;
        return;
      }

      let messagesToSend;
      let isInteractiveMode = interactiveSession.isInteractive;
      let systemMessage;

      if (isInteractiveMode) {
        messagesToSend = interactiveSession.initialMessages;
        systemMessage = interactiveSession.initialMessages[0].content;
      } else {
        if (isCurrentSessionInteractive()) {
          setIsInteractiveSessionActive(false);
          clearConversationHistory();
        }

        systemMessage = generateSystemMessage(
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
          false,
          storyModeConfigs,
          isGenerateTitleEnabled()
        );
        messagesToSend = [{
          role: "system",
          content: systemMessage,
        }, {
          role: "user",
          content: prompt,
        }];
      }

      // 4. API Call and Rendering
      outputDiv.textContent = 'Generating...';

      const modelSelect = document.getElementById('model-select');
      const selectedModel = modelSelect ? modelSelect.value : 'gpt-4o';

      const response = await websim.chat.completions.create({
        messages: messagesToSend,
        json: isInteractiveMode,
        model: selectedModel
      });

      const data = response.content;

      if (data) {
        if (isInteractiveMode) {
          pushToConversationHistory({ role: "assistant", content: data });
          outputDiv.innerHTML = '';
          // Toggle button remains disabled in story mode as it doesn't apply
          const renderSuccess = renderInteractiveStory(outputDiv, data, saveScriptButton, lengthSlider, interactiveSession.storyModeConfigs, selectedModel);
          if (renderSuccess) {
            if (viewEffectsBtn) viewEffectsBtn.disabled = false;
            consumeLuckEffects(checkedCharacters);
          }
        } else {
          // Perform verification pass for non-interactive scripts
          outputDiv.textContent = 'Verifying script quality...';
          const luckInstructionsForValidator = getLuckInstructions(checkedCharacters);
          let finalScript = await verifyAndRefineScript(data, checkedCharacters, selectedModifiers, prompt, specificInclusion, luckInstructionsForValidator);
          
          // Safety Fallback: If validator returns a suspiciously tiny script (like just "END.") 
          // while the original was substantial, ignore the validator's output to prevent content loss.
          if (finalScript.trim().length < 50 && data.trim().length > 200 && finalScript.trim() !== "[REWRITE_REQUIRED]") {
              console.warn("Validator returned near-empty script. Using raw generation instead.");
              finalScript = data;
          }

          // Handle Full Rewrite Logic
          if (finalScript.trim() === "[REWRITE_REQUIRED]") {
            outputDiv.textContent = 'Prompt mismatch detected! Fully rewriting script with stricter alignment...';
            
            // Intensify the system message for the second attempt
            const strictSystemMessage = "STRICT PROMPT ADHERENCE ENFORCED: " + systemMessage;
            
            const secondPassResponse = await websim.chat.completions.create({
              messages: [{ role: "system", content: strictSystemMessage }, { role: "user", content: prompt }],
              model: selectedModel
            });
            
            const secondPassData = secondPassResponse.content;
            outputDiv.textContent = 'Verifying rewritten script quality...';
            finalScript = await verifyAndRefineScript(secondPassData, checkedCharacters, selectedModifiers, prompt, specificInclusion, luckInstructionsForValidator);
            
            // If it fails a second time, we just accept the second pass as-is to avoid infinite loops, 
            // but usually the strict reminder fixes it.
            if (finalScript.trim() === "[REWRITE_REQUIRED]") {
               finalScript = secondPassData;
            }
          }

          let showingOriginal = false;
          outputDiv.innerHTML = `<pre>${finalScript}</pre>`;
          saveScriptButton.disabled = false;
          
          if (toggleOriginalButton) {
            toggleOriginalButton.disabled = false;
            toggleOriginalButton.textContent = 'Show Pre-Review Script';
            toggleOriginalButton.style.backgroundColor = '#795548';

            // Clean up old listener by cloning
            const newButton = toggleOriginalButton.cloneNode(true);
            toggleOriginalButton.parentNode.replaceChild(newButton, toggleOriginalButton);
            
            newButton.addEventListener('click', () => {
              showingOriginal = !showingOriginal;
              if (showingOriginal) {
                outputDiv.innerHTML = `<pre>${data}</pre>`;
                newButton.textContent = 'Show Verified Script';
                newButton.style.backgroundColor = '#4CAF50';
              } else {
                outputDiv.innerHTML = `<pre>${finalScript}</pre>`;
                newButton.textContent = 'Show Pre-Review Script';
                newButton.style.backgroundColor = '#795548';
              }
            });
          }
          if (viewEffectsBtn) viewEffectsBtn.disabled = false;
          consumeLuckEffects(checkedCharacters);
        }
      } else {
        outputDiv.textContent = 'Error generating script (empty response). Please try again.';
      }
    } catch (error) {
      console.error('Error:', error);
      outputDiv.textContent = 'An error occurred during generation. Please try again.';
    } finally {
      setGenerationInProgress(false);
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
    
    if (isCurrentSessionInteractive() && getConversationHistory().length > 1) {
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