import mainCharacters from 'mainCharacters';
import otherCharacters from 'otherCharacters';
import katsCharacters from 'katsCharacters';
import {
  renderCharacters,
  getSelectedCharactersWithDescriptions,
  allCharacters,
  unlockVaultCharacter
} from './characterHandler.js'; // Import unlockVaultCharacter
import {
  setupDarkMode
} from './darkMode.js';
import {
  setupInstructions
} from './instructions.js';

document.addEventListener('DOMContentLoaded', () => {
  const promptInput = document.getElementById('prompt');
  const generateButton = document.getElementById('generate');
  const outputDiv = document.getElementById('output');
  const lengthSlider = document.getElementById('length-slider');

  // Vault elements
  const vaultButton = document.getElementById('vault-button');
  const vaultOverlay = document.getElementById('vault-overlay');
  const closeVaultButton = document.getElementById('close-vault');
  const vaultCodeInput = document.getElementById('vault-code-input');
  const vaultSubmitButton = document.getElementById('vault-submit');
  const vaultMessageDiv = document.getElementById('vault-message');

  // Modifiers elements
  const modifiersButton = document.getElementById('modifiers-button');
  const modifiersOverlay = document.getElementById('modifiers-overlay');
  const closeModifiersButton = document.getElementById('close-modifiers');
  const modifierCheckboxes = document.querySelectorAll('#modifiers-list input[type="checkbox"]');

  // Initial render of characters (renderCharacters now handles vault unlock state)
  renderCharacters();
  setupDarkMode();
  setupInstructions();

  // Vault functionality
  vaultButton.addEventListener('click', () => {
    vaultOverlay.style.display = 'flex';
    vaultMessageDiv.textContent = ''; // Clear previous messages
  });

  closeVaultButton.addEventListener('click', () => {
    vaultOverlay.style.display = 'none';
    vaultCodeInput.value = ''; // Clear input on close
    vaultMessageDiv.textContent = ''; // Clear message on close
  });

  vaultOverlay.addEventListener('click', (event) => {
    if (event.target === vaultOverlay) {
      vaultOverlay.style.display = 'none';
      vaultCodeInput.value = ''; // Clear input on close
      vaultMessageDiv.textContent = ''; // Clear message on close
    }
  });

  vaultSubmitButton.addEventListener('click', () => {
    const code = vaultCodeInput.value.trim().toLowerCase();
    const body = document.body;
    vaultMessageDiv.textContent = ''; // Clear previous message

    switch (code) {
      case 'redtime':
        body.classList.add('red-mode');
        // Keep existing dark-mode class if present
        if (body.classList.contains('dark-mode')) {
          body.classList.add('dark-mode');
        }
        vaultMessageDiv.textContent = 'Applied "Red Time"!';
        break;
      case 'changeitback':
        body.classList.remove('red-mode');
        vaultMessageDiv.textContent = 'Changed background back!';
        break;
      case 'landwoman': // Vault code for Landwoman
        const unlockedLandwoman = unlockVaultCharacter('character100'); // Unlock Landwoman (ID: character100)
        if (unlockedLandwoman) {
          vaultMessageDiv.textContent = 'Vault character "Landwoman" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Landwoman" was already unlocked.';
        }
        break;
      case 'crashout': // New vault code case for Crashout
        const unlockedCrashout = unlockVaultCharacter('character101'); // Unlock Crashout (ID: character101)
        if (unlockedCrashout) {
          vaultMessageDiv.textContent = 'Vault character "Crashout" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Crashout" was already unlocked.';
        }
        break;
      case 'riseandshine': // New vault code case for Gordon Freeman
        const unlockedGordon = unlockVaultCharacter('character102'); // Unlock Gordon Freeman (ID: character102)
        if (unlockedGordon) {
          vaultMessageDiv.textContent = 'Vault character "Gordon Freeman" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Gordon Freeman" was already unlocked.';
        }
        break;
      case 'supermarvinlogan': // New vault code case for Brooklyn Guy
        const unlockedBrooklynGuy = unlockVaultCharacter('character103'); // Unlock Brooklyn Guy (ID: character103)
        if (unlockedBrooklynGuy) {
          vaultMessageDiv.textContent = 'Vault character "Brooklyn Guy" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Brooklyn Guy" was already unlocked.';
        }
        break;
      case 'questionmark': // New vault code case for Quie
        const unlockedQuie = unlockVaultCharacter('character104'); // Unlock Quie (ID: character104)
        if (unlockedQuie) {
          vaultMessageDiv.textContent = 'Vault character "Quie" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Quie" was already unlocked.';
        }
        break;
      case 'meettheengineer': // New vault code case for Engineer
        const unlockedEngineer = unlockVaultCharacter('character105'); // Unlock Engineer (ID: character105)
        if (unlockedEngineer) {
          vaultMessageDiv.textContent = 'Vault character "Engineer" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Engineer" was already unlocked.';
        }
        break;
      case 'meetthesoldier': // New vault code case for Soldier
        const unlockedSoldier = unlockVaultCharacter('character106'); // Unlock Soldier (ID: character106)
        if (unlockedSoldier) {
          vaultMessageDiv.textContent = 'Vault character "Soldier" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Soldier" was already unlocked.';
        }
        break;
      case 'meetthescout': // New vault code case for Scout
        const unlockedScout = unlockVaultCharacter('character107'); // Unlock Scout (ID: character107)
        if (unlockedScout) {
          vaultMessageDiv.textContent = 'Vault character "Scout" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Scout" was already unlocked.';
        }
        break;
      case 'thinker': // New vault code case for The Intrusive Thoughts
        const unlockedIntrusiveThoughts = unlockVaultCharacter('character108'); // Unlock The Intrusive Thoughts (ID: character108)
        if (unlockedIntrusiveThoughts) {
          vaultMessageDiv.textContent = 'Vault character "The Intrusive Thoughts" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "The Intrusive Thoughts" was already unlocked.';
        }
        break;
      case 'meetthesniper': // New vault code case for Sniper
        const unlockedSniper = unlockVaultCharacter('character109'); // Unlock Sniper (ID: character109)
        if (unlockedSniper) {
          vaultMessageDiv.textContent = 'Vault character "Sniper" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Sniper" was already unlocked.';
        }
        break;
      case 'meetthespy': // New vault code case for Spy
        const unlockedSpy = unlockVaultCharacter('character110'); // Unlock Spy (ID: character110)
        if (unlockedSpy) {
          vaultMessageDiv.textContent = 'Vault character "Spy" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Spy" was already unlocked.';
        }
        break;
      case 'meetthepyro': // New vault code case for Pyro
        const unlockedPyro = unlockVaultCharacter('character111'); // Unlock Pyro (ID: character111)
        if (unlockedPyro) {
          vaultMessageDiv.textContent = 'Vault character "Pyro" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Pyro" was already unlocked.';
        }
        break;
      case 'meetthedemoman': // New vault code case for Demoman
        const unlockedDemoman = unlockVaultCharacter('character112'); // Unlock Demoman (ID: character112)
        if (unlockedDemoman) {
          vaultMessageDiv.textContent = 'Vault character "Demoman" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Demoman" was already unlocked.';
        }
        break;
      case 'ketchup': // New vault code case for Sans
        const unlockedSans = unlockVaultCharacter('character113'); // Unlock Sans (ID: character113)
        if (unlockedSans) {
          vaultMessageDiv.textContent = 'Vault character "Sans" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Sans" was already unlocked.';
        }
        break;
      case 'yummy': // New vault code case for Delicious Pie
        const unlockedPie = unlockVaultCharacter('character114'); // Unlock Delicious Pie (ID: character114)
        if (unlockedPie) {
          vaultMessageDiv.textContent = 'Vault character "Delicious Pie" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Delicious Pie" was already unlocked.';
        }
        break;
      case 'noregrets': // New vault code case for Postal Dude
        const unlockedPostalDude = unlockVaultCharacter('character115'); // Unlock Postal Dude (ID: character115)
        if (unlockedPostalDude) {
          vaultMessageDiv.textContent = 'Vault character "Postal Dude" unlocked!';
        } else {
          vaultMessageDiv.textContent = 'Vault character "Postal Dude" was already unlocked.';
        }
        break;
      default:
        vaultMessageDiv.textContent = 'Invalid code.';
        break;
    }
    // Optionally clear input after successful entry (or specific entries)
    if (code === 'redtime' || code === 'changeitback' || code === 'landwoman' || code === 'crashout' || code === 'riseandshine' || code === 'supermarvinlogan' || code === 'questionmark' || code === 'meettheengineer' || code === 'meetthesoldier' || code === 'meetthescout' || code === 'thinker' || code === 'meetthesniper' || code === 'meetthespy' || code === 'meetthepyro' || code === 'meetthedemoman' || code === 'ketchup' || code === 'yummy' || code === 'noregrets') {
      // Don't clear input immediately if the user might want to enter another code
      // vaultCodeInput.value = '';
    }
  });

  // Modifiers functionality
  modifiersButton.addEventListener('click', () => {
    modifiersOverlay.style.display = 'flex';
  });

  closeModifiersButton.addEventListener('click', () => {
    modifiersOverlay.style.display = 'none';
  });

  modifiersOverlay.addEventListener('click', (event) => {
    if (event.target === modifiersOverlay) {
      modifiersOverlay.style.display = 'none';
    }
  });

  generateButton.addEventListener('click', async () => {
    const prompt = promptInput.value;
    const selectedCharactersData = getSelectedCharactersWithDescriptions();
    const checkedCharacters = selectedCharactersData.map(char => char.name);
    const sliderValue = parseInt(lengthSlider.value, 10);

    const minWordCount = 800;
    const maxWordCount = 4000;
    const targetWordCount = minWordCount + (maxWordCount - minWordCount) * (sliderValue / 100);

    const rangeDelta = 200;
    const lowerBound = Math.max(minWordCount, targetWordCount - rangeDelta);
    const upperBound = Math.min(maxWordCount, targetWordCount + rangeDelta);

    const wordCountRange = `${Math.round(lowerBound)}-${Math.round(upperBound)}`;

    // Get selected modifiers
    const selectedModifiers = Array.from(modifierCheckboxes)
      .filter(checkbox => checkbox.checked)
      .map(checkbox => checkbox.value);

    let modifierInstruction = "";
    if (selectedModifiers.length > 0) {
        modifierInstruction = ` Incorporate the following modifiers into the script: ${selectedModifiers.join(', ')}.`;
        // Add specific instructions based on modifiers
        if (selectedModifiers.includes("Gorefest")) {
             modifierInstruction += " The 'Gorefest' modifier means the script should include significant blood, gore, character injury, and potentially death.";
        }
         if (selectedModifiers.includes("Twist Ending")) {
             modifierInstruction += " The 'Twist Ending' modifier means the script must have a surprising and unexpected conclusion.";
        }
         if (selectedModifiers.includes("Mutation")) {
             modifierInstruction += " The 'Mutation' modifier means the setting should be polluted or dangerous, potentially causing characters to mutate. These mutations can become worse or stay the same.";
        }
         if (selectedModifiers.includes("Profanity")) {
             modifierInstruction += " The 'Profanity' modifier means characters should use profanity or strong language where appropriate.";
        }
         if (selectedModifiers.includes("Bizarre")) {
             modifierInstruction += " The 'Bizarre' modifier means the script should be styled like an episode of JoJo's Bizarre Adventure, including dramatic poses, intense reactions, unique dialogue pacing, and over-the-top events, while still keeping the core plot.";
        }
    }

    if (!prompt) {
      outputDiv.textContent = 'Please enter a prompt.';
      return;
    }

    if (checkedCharacters.length < 2) {
      outputDiv.textContent = 'Please select at least two or more characters.';
      return;
    }

    outputDiv.textContent = 'Generating...';

    const selectedCharacterDescriptions = selectedCharactersData.map(character => {
      return `${character.name}: ${character.description}`;
    }).join(', ');

    // Reconstruct relationships string based *only* on selected characters
    let selectedCharacterRelationships = "";
    // Use the imported allCharacters array for the map
    const allCharacterMap = new Map(allCharacters.map(char => [char.name, char.description]));
    const selectedCharacterNamesSet = new Set(checkedCharacters);

    for (const char1Name of checkedCharacters) {
      const description = allCharacterMap.get(char1Name);
      if (description) { // Ensure description exists
        // Check against *all* known character names, but only add relationship if the mentioned character is *also* selected
        for (const char2Name of allCharacterMap.keys()) {
          if (char1Name !== char2Name && description.includes(char2Name) && selectedCharacterNamesSet.has(char2Name)) {
            selectedCharacterRelationships += `${char1Name}'s description mentions ${char2Name}. `;
          }
        }
      }
    }

    try {
      const response = await websim.chat.completions.create({
        messages: [
          {
            role: "system",
            content: `You are a script writer for an episode of Sprunki. Write a script including scene headings, character names, and dialog. Ensure the plot and character interactions are coherent and make sense within the context of the characters' personalities and descriptions, and the user's prompt.${modifierInstruction} Aim for around ${wordCountRange} words. The script should be formatted for easy reading, minimize the use of asterisks or other distracting characters and focus on clean presentation. Avoid using HTML tags like <center> or other formatting tags. Get straight to the script without including extra stuff like the episode's title and setting description. Divide the script into distinct scenes with scene headings. The following characters MUST appear in the script. Use their names exactly as spelled here: ${checkedCharacters.join(', ')}. You MUST NOT include any other characters in the script. Even if a character is mentioned in the description of a selected character, DO NOT include them in the script unless they are also one of the required characters listed above. Use the provided descriptions as a guide for character personalities, but allow for some narrative flexibility and don't feel obligated to highlight every single trait in every scene. Focus on capturing their general essence while telling an engaging story. Here are the descriptions for the characters involved: ${selectedCharacterDescriptions}. ${selectedCharacterRelationships.trim()}`,
          },
          {
            role: "user",
            content: prompt,
          },
        ],
      })
      const data = response.content;

      if (data) {
        outputDiv.textContent = data;
      } else {
        outputDiv.textContent = 'Error generating script. Please try again.';
      }
    } catch (error) {
      console.error('Error:', error);
      outputDiv.textContent = 'An error occurred. Please try again.';
    }
  });
});