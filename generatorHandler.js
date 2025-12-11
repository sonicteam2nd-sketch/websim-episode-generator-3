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
function renderInteractiveStory(outputDiv, data, saveButton, lengthSlider) {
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

    // Remove any previous choices
    outputDiv.querySelectorAll('.interactive-choices').forEach(c => c.remove());
    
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

    outputDiv.appendChild(choicesDiv);
    generationInProgress = false;
}

/**
 * Handles a user selection in the interactive story.
 */
async function handleChoice(choiceText, outputDiv, saveButton, lengthSlider) {
    if (generationInProgress) return;
    generationInProgress = true;
    
    // Visually disable all choice buttons
    outputDiv.querySelectorAll('.choice-button').forEach(btn => {
        btn.disabled = true;
        btn.style.opacity = 0.5;
    });
    
    // Append the user's choice to the displayed story output
    outputDiv.innerHTML += `<p><strong>> You chose: ${choiceText}</strong></p>`;
    outputDiv.scrollTop = outputDiv.scrollHeight;

    // Add the user's choice to history
    conversationHistory.push({
        role: "user",
        content: `My choice is: "${choiceText}". Continue the story.`,
    });
    
    // Temporary loading indicator below the last action
    const loadingIndicator = document.createElement('p');
    loadingIndicator.textContent = "Continuing story...";
    loadingIndicator.style.fontWeight = 'bold';
    loadingIndicator.id = 'story-loading-indicator';
    outputDiv.appendChild(loadingIndicator);
    outputDiv.scrollTop = outputDiv.scrollHeight;


    const systemMessage = conversationHistory[0].content; // The initial system message remains the same
    // Only send the last 10 messages of history + system message
    const historyToSend = conversationHistory.slice(-10); 

    try {
        const response = await websim.chat.completions.create({
            messages: [{ role: "system", content: systemMessage }, ...historyToSend],
            json: true,
        });

        // Remove loading indicator
        if(document.getElementById('story-loading-indicator')) {
             document.getElementById('story-loading-indicator').remove();
        }
        
        const data = response.content;
        
        // Add AI response to history
        conversationHistory.push({ role: "assistant", content: data });

        renderInteractiveStory(outputDiv, data, saveButton, lengthSlider);

    } catch (error) {
        console.error('Error continuing interactive story:', error);
        if(document.getElementById('story-loading-indicator')) {
             document.getElementById('story-loading-indicator').remove();
        }
        outputDiv.innerHTML += `<p><strong>[COMMUNICATION ERROR: Could not continue the story. Try re-generating the entire episode.]</strong></p>`;
        generationInProgress = false;
        // Re-enable buttons if possible, or mark as failed
        outputDiv.querySelectorAll('.choice-button').forEach(btn => {
            btn.disabled = false;
            btn.style.opacity = 1.0;
        });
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
            renderInteractiveStory(outputDiv, data, saveScriptButton, lengthSlider);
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