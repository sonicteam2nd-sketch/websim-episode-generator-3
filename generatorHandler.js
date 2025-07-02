import {
  getSelectedCharactersWithDescriptions,
  inanimateCharacters,
  allCapsCharacters,
} from './characterHandler.js';
import {
  getSelectedModifiers
} from './modifierHandler.js';

/**
 * Generates the system message for the AI based on selected characters, modifiers, and prompt.
 * @param {string[]} checkedCharacters - Names of selected characters.
 * @param {object[]} selectedCharactersData - Detailed data of selected characters.
 * @param {string[]} selectedModifiers - Names of selected modifiers.
 * @param {string} wordCountRange - The target word count range for the script.
 * @param {string|null} werewolfCharacterName - Name of the character selected for Were-trouble.
 * @param {Set<string>} inanimateCharacters - Set of inanimate character names.
 * @param {Set<string>} allCapsCharacters - Set of characters that speak in ALL CAPS.
 * @returns {string} The constructed system message.
 */
function generateSystemMessage(
  checkedCharacters,
  selectedCharactersData,
  selectedModifiers,
  wordCountRange,
  werewolfCharacterName,
  inanimateCharacters,
  allCapsCharacters,
) {
  let modifierInstruction = "";

  const hasHelluva = selectedModifiers.includes("Helluva");
  const hasSchoolPlay = selectedModifiers.includes("School Play");
  const hasSwearing = selectedModifiers.includes("Swearing");
  const hasGoopy = selectedModifiers.includes("Goopy");
  const hasMutation = selectedModifiers.includes("Mutation");
  const hasGenderbender = selectedModifiers.includes("Genderbender");
  const hasSoftWenda = selectedModifiers.includes("Soft Wenda");
  const hasLazyTunner = selectedModifiers.includes("Lazy Tunner");
  const hasCrazedGunman = selectedModifiers.includes("Crazed Gunman");
  const hasWereTrouble = selectedModifiers.includes("Were-trouble");
  const hasOpposite = selectedModifiers.includes("Opposite");
  const hasAdamSandler = selectedModifiers.includes("Adam Sandler Movie");
  const hasBadAI = selectedModifiers.includes("Bad AI");
  const hasGrayWorld = selectedModifiers.includes("Gray World");
  const hasIntestineBombs = selectedModifiers.includes("Intestine Bombs");
  const hasFreshCut = selectedModifiers.includes("Fresh Cut");
  const hasMortuusVivus = selectedModifiers.includes("Mortuus Vivus");
  const hasDeSlangified = selectedModifiers.includes("De-Slangified");
  const hasOops = selectedModifiers.includes("Oops");
  const hasWhatWeBehold = selectedModifiers.includes("What We Behold");
  const hasX2 = selectedModifiers.includes("x2");

  if (hasCrazedGunman && checkedCharacters.includes("Tunner")) {
    modifierInstruction += " Tunner should go completely insane and shoot wildly at anything, acting very unlike his usual character.";
  }
  if (hasWereTrouble && werewolfCharacterName) {
    modifierInstruction += ` One of the selected characters, specifically ${werewolfCharacterName}, is a werewolf. During the day, they have a visible bite mark. At night, they transform into a dangerous werewolf that can infect others by biting them, turning them into werewolves as well. Integrate this transformation and potential infection into the plot.`;
  } else if (hasWereTrouble && !werewolfCharacterName) {
    modifierInstruction += ` The 'Were-trouble' effect is selected, but no suitable werewolf character was chosen. This effect will be ignored.`;
  }

  const generalModifiers = [];
  if (selectedModifiers.includes("Twist Ending")) {
    generalModifiers.push("a surprising and unexpected conclusion");
  }
  if (selectedModifiers.includes("Bizarre")) {
    generalModifiers.push("styled like an episode of JoJo's Bizarre Adventure, including dramatic poses, intense reactions, unique dialogue pacing, and over-the-top events, while still keeping the core plot");
  }
  if (selectedModifiers.includes("Musical")) {
    generalModifiers.push("characters may spontaneously break into song or musical numbers during the script");
  }
  if (selectedModifiers.includes("Ruthless AI")) {
    generalModifiers.push("a darker, more violent, and unpredictable tone, allowing for harsher plot points or character actions than usual");
  }
  if (generalModifiers.length > 0) {
    modifierInstruction += ` The script should also incorporate: ${generalModifiers.join(', ')}.`;
  }

  if (selectedModifiers.includes("Gorefest")) {
    modifierInstruction += " The script MUST include significant blood, gore, character injury, torture, dismemberment, and explicit, brutal death. Do NOT shy away from depicting these scenes vividly and grotesquely. Characters can be seriously injured or killed in graphic ways.";
    if (hasX2) { // Intensify for x2
      modifierInstruction += " Emphasize extreme, hyper-realistic, and prolonged suffering and dismemberment. Ensure every death is agonizing and visually horrifying, with excessive amounts of blood and internal organs depicted. Make the violence truly repulsive and drawn-out for maximum impact.";
    }
  }
  if (hasMutation) {
    modifierInstruction += " The setting should be polluted or dangerous, potentially causing characters to mutate. These mutations can become worse or stay the same.";
    if (hasX2) { // Intensify for x2
      modifierInstruction += " Mutations should be grotesque, rapid, and debilitating, leading to immediate physical disfigurement and psychological horror for the affected characters. Describe the transformations in vivid, disturbing detail, potentially involving multiple stages of mutation.";
    }
  }
  if (hasSwearing) {
    modifierInstruction += " All characters should use actual profanity and strong language frequently and persistently throughout the ENTIRE script. Do not censor the words or use alternative phrasing. Integrate swearing naturally and consistently into their dialogue and reactions, regardless of their usual personality.";
    if (hasX2) { // Intensify for x2
      modifierInstruction += " Characters should use an extreme, almost comical, amount of profanity. Every other word should be a swear, and they should invent new, bizarre combinations of insults. Make their language excessively crude and vulgar, regardless of the situation.";
    }
  }
  if (hasGoopy) {
    modifierInstruction += " The setting for the entire script MUST be the abandoned, dangerous, and biologically hazardous laboratory from the game CHANGED. The environment should be filled with various goo-like substances, latex creatures, and other unsettling scientific elements characteristic of that game. Characters can get infected and turn into these creatures if they step in the goo, are attacked by the creatures, or through various other methods of exposure to the hazardous environment. Describe the setting and atmosphere vividly to reflect this. Characters might encounter the latex creatures, and the plot should reflect the dangers and mystery of this specific laboratory, including the risk of transformation.";
    if (hasX2) { // Intensify for x2
      modifierInstruction += " The lab is overflowing with hostile goo and latex creatures. Transformations should be agonizing, incredibly detailed, and permanent, with characters rapidly losing their identity and consciousness. The environment is relentlessly dangerous, with almost no safe zones, and infection is nearly inevitable and extremely unpleasant.";
    }
  }
  if (hasIntestineBombs) {
    modifierInstruction += " Randomly and without apparent cause, a selected character should spontaneously explode into a highly graphic and gory mess. This should be a sudden, unexpected event with no build-up, and its effects on other characters should be depicted. This can happen multiple times.";
    if (hasX2) { // Intensify for x2
      modifierInstruction += " Characters explode into fountains of blood and viscera with extreme frequency, often affecting multiple characters at once in a chain reaction. The explosions are deafening, leaving behind repulsive, unrecognizable remains and coating the environment in gore.";
    }
  }
  if (hasFreshCut) { // New modifier instruction
    modifierInstruction += " At the very end of the episode, a random selected character (who has hair or fur) will be completely shaved bald. Describe this event briefly in the final scene.";
    if (hasX2) { // Intensify for x2
      modifierInstruction += " The shaving should be done forcefully, perhaps painfully, and lead to an extremely humiliating and visually striking baldness, potentially including razor nicks or an allergic reaction. The character is left deeply traumatized by the experience, which affects their final dialogue.";
    }
  }
  if (hasMortuusVivus && checkedCharacters.includes("Jevin")) { // New modifier instruction
    modifierInstruction += " Jevin possesses the ability to revive deceased characters using a satanic ritual. If a character dies in the script, Jevin can perform this ritual to bring them back to life. A revived character will remember the circumstances of their death, unless their death was instant (e.g., a shot to the head or an immediate explosion), in which case they will have no memory of the event. This ability should be integrated into the plot if a character dies and Jevin is present.";
  }
  // New modifier instruction for "Oops"
  if (hasOops && checkedCharacters.includes("Brud")) {
    const charactersToKill = checkedCharacters.filter(name => name !== "Brud" && !inanimateCharacters.has(name));
    if (charactersToKill.length > 0) {
      const targetCharacter = charactersToKill[Math.floor(Math.random() * charactersToKill.length)];
      modifierInstruction += ` In the middle of the script, Brud will accidentally cause the death of another character, specifically ${targetCharacter}. Describe this accidental death in detail.`;
    } else {
      modifierInstruction += ` The 'Oops' modifier is selected, but no other suitable character besides Brud can be killed. This effect will be ignored.`;
    }
  }

  // New modifier instruction for "What We Behold"
  if (hasWhatWeBehold && selectedModifiers.includes("Gorefest")) {
    modifierInstruction += " All characters, regardless of their usual personality or relationships, become completely insane and want to brutally kill each other. They should act deranged, violent, and utterly consumed by homicidal urges towards their fellow characters. This must be the driving force of their actions and dialogue, leading to extreme violence and graphic deaths, as the 'Gorefest' modifier is also active.";
    if (hasX2) { // Intensify for x2
      modifierInstruction += " Their insanity is absolute and immediate, manifesting in grotesque, ritualistic violence. They don't just kill, they revel in systematic torture, dismemberment, and cannibalism. No character is safe from their relentless, creative sadism, and the entire scene descends into a chaotic, blood-soaked frenzy where even alliances turn into betrayals.";
    }
  }

  let oppositeInstruction = "";
  if (hasOpposite) {
    oppositeInstruction = " Invert the personalities, typical behaviors, and relationships of all selected characters for this episode. For example, if a character is usually shy, make them outgoing; if they hate another character, make them friends, and vice versa. Apply this inversion consistently throughout the script.";
    if (hasX2) { // Intensify for x2
      oppositeInstruction += " The inversions are extreme and constantly shifting, leading to highly unstable and unpredictable character behaviors. Relationships swing wildly between intense love and hate, and characters struggle to maintain any consistent identity, causing utter chaos and confusion.";
    }
  }

  let schoolPlayInstruction = "";
  if (hasSchoolPlay) {
    const selectedInanimateCharacters = checkedCharacters.filter(name => inanimateCharacters.has(name));
    let decorationInstruction = "";
    if (selectedInanimateCharacters.length > 0) {
      decorationInstruction = ` Note that the following selected characters are inanimate and should be treated as stage decorations or background elements in the school play, not as active characters with dialogue or movement: ${selectedInanimateCharacters.join(', ')}.`;
    }
    schoolPlayInstruction = ` Style the script like a script for a school play. This includes using simplified language, clear and sometimes overly-explicit stage directions (e.g., [Character Name] ENTERS LEFT, [Character Name] EXITS RIGHT), and basic scene changes. Keep the tone generally straightforward, like something children might perform. Scene descriptions should be simple and functional.${decorationInstruction}`;
    if (hasX2) { // Intensify for x2
      schoolPlayInstruction += " The school play styling is exaggerated to an absurd degree. Stage directions are comically explicit and include awkward costume malfunctions, props falling apart, and characters frequently breaking character to acknowledge the audience or their 'actors.' Dialogue is extremely simplistic and repetitive, as if written by a very young child.";
    }
  }

  let helluvaInstruction = "";
  if (hasHelluva) {
    helluvaInstruction = " Style the script like an episode of Hazbin Hotel or Helluva Boss. This includes a comedic tone, potentially dark humor, irreverent situations, frequent, unfiltered, and strong swearing from ALL characters (regardless of their normal personality), and inappropriate jokes. Do not shy away from profanity; use it liberally and consistently from all characters throughout the ENTIRE script.";
    if (hasX2) { // Intensify for x2
      helluvaInstruction += " The script is an over-the-top, non-stop barrage of explicit profanity, extremely crude humor, and deeply offensive jokes. Characters are constantly engaging in outrageous, morally depraved actions, with the tone being relentlessly irreverent and sacrilegious to the point of being shocking.";
    }
  }

  let genderbenderInstruction = "";
  if (hasGenderbender) {
    genderbenderInstruction = " For all selected characters, swap their apparent gender. If a character is typically male, portray them as female, and vice versa. For characters with unspecified or ambiguous genders (e.g., 'it/its' or 'they/them' pronouns), keep their gender identity the same but make their mannerisms, speech, or appearance slightly more feminine. Ensure this gender swap affects their interactions and dialogue appropriately without changing their core personality or relationships, unless implied by the gender swap itself (e.g., a typically masculine character acting more feminine, or a feminine character acting more masculine after the swap).";
    if (hasX2) { // Intensify for x2
      genderbenderInstruction += " The gender swaps are extreme and visually apparent, possibly leading to exaggerated physical traits of the new gender. Characters might struggle immensely with their new identities, leading to identity crises, comedic misunderstandings, or even bizarre transformations of their existing characteristics to fit their new gender in an over-the-top manner.";
    }
  }

  let softWendaInstruction = "";
  if (hasSoftWenda && checkedCharacters.includes("Wenda")) {
    softWendaInstruction = " Wenda's personality is COMPLETELY disregarded from her description. Instead, she is a sweet, cuddly, and affectionate character, acting very soft and gentle in all interactions. Do not include her usual 'rude and arrogant' traits.";
  }

  let lazyTunnerInstruction = "";
  if (hasLazyTunner && checkedCharacters.includes("Tunner")) {
    lazyTunnerInstruction = " Tunner's personality is COMPLETELY disregarded from his description. Instead, he is a very lazy and irresponsible sheriff who usually sleeps, even when danger is present. He should be depicted as constantly napping or trying to avoid work, acting completely unlike a stereotypical sheriff.";
  }

  let adamSandlerInstruction = "";
  if (hasAdamSandler) {
    adamSandlerInstruction = " The script will be styled like an Adam Sandler comedy movie. This means incorporating his typical brand of humor, which can include silly voices, exaggerated situations, juvenile jokes, and a generally lighthearted, sometimes absurd, tone. Characters might behave in comically awkward or over-the-top ways. Embrace the comedic elements and don't be afraid to make things a little ridiculous.";
    if (hasX2) { // Intensify for x2
      adamSandlerInstruction += " The Adam Sandler style is cranked to eleven. Every character has a comically exaggerated voice, constantly makes cringe-worthy puns, and the plot is entirely driven by slapstick, nonsensical situations, and absurd deus ex machina resolutions. Expect frequent, outlandish cameos and a pervasive sense of juvenile humor that borders on the surreal.";
    }
  }

  let badAIInstruction = "";
  if (hasBadAI) {
    badAIInstruction = " The script should be intentionally poorly made, mimicking early generative AI outputs. This includes: repetitive dialogue, nonsensical plot points, awkward or stilted phrasing, lack of logical progression, abrupt scene changes, and general low quality in writing. Embrace mistakes and illogical elements in the narrative.";
    if (hasX2) { // Intensify for x2
      badAIInstruction += " The script should be *aggressively* bad. Dialogue is not just repetitive, but nonsensically so, looping in an endless echo chamber. Plot points contradict themselves within sentences, and character actions are utterly divorced from any internal logic or external reality. The script should be a masterclass in incoherent, broken, and frustratingly inept storytelling, filled with jarring non-sequiturs and complete disregard for narrative structure.";
    }
  }

  // Get Gray's personality description if "Gray World" is active
  const grayCharacter = selectedCharactersData.find(char => char.name === "Gray");
  let grayWorldInstruction = "";
  if (hasGrayWorld && grayCharacter) {
    grayWorldInstruction = ` Due to the 'Gray World' modifier, all selected characters adopt the personality of Gray: they are very unhappy, rarely smile, and are not depressed. Their existing relationships should be maintained but expressed through this subdued, unhappy demeanor.`;
    if (hasX2) { // Intensify for x2
      grayWorldInstruction += " All characters are plunged into an abyssal, unshakeable state of profound, but not depressed, unhappiness. Their expressions are permanently devoid of joy, their dialogue is monotone and filled with existential weariness, and every interaction, no matter how positive, is tinged with an inescapable sense of profound apathy and bleakness. They move and speak as if burdened by the weight of the universe, with no hope of ever finding a reason to smile.";
    }
  }

  const selectedCharacterDescriptions = selectedCharactersData.map(character => {
    // Override personality if Soft Wenda or Lazy Tunner is active
    if (hasSoftWenda && character.name === "Wenda") {
      return `Wenda: A sweet, cuddly, and affectionate character, acting very soft and gentle in all interactions. (she/her)`;
    }
    if (hasLazyTunner && character.name === "Tunner") {
      return `Tunner: A very lazy and irresponsible sheriff who usually sleeps, even when danger is present. He constantly naps or tries to avoid work, acting completely unlike a stereotypical sheriff. (he/him)`;
    }
    // If "Gray World" is active, apply Gray's personality to all characters
    if (hasGrayWorld && grayCharacter && character.name !== "Gray") { // Don't re-describe Gray's own personality
      return `${character.name}: They have the personality of Gray: very unhappy, rarely smile, and are not depressed. (${character.description.match(/\((.*?)\)/)?.[0] || 'gender unspecified'})`;
    }
    // Override personality for De-Slangified Oren
    if (hasDeSlangified && character.name === "Oren") {
      return `Oren: A laid-back character who speaks normally, without using any slang. He is also dating Pinki. (he/him)`;
    }
    return `${character.name}: ${character.description}`;
  }).join('; ');

  let selectedCharacterRelationships = "";
  // Accessing allCharacters from characterHandler directly here
  const allCharactersMap = new Map(allCharactersData.map(char => [char.name, char.description]));
  const selectedCharacterNamesSet = new Set(checkedCharacters);

  for (const char1Name of checkedCharacters) {
    const description = allCharactersMap.get(char1Name);
    if (description) {
      for (const char2Name of checkedCharacters) {
        if (char1Name !== char2Name && description.includes(char2Name)) {
          selectedCharacterRelationships += `${char1Name}'s description mentions ${char2Name}. `;
        }
      }
    }
  }

  const selectedAllCapsCharacters = checkedCharacters.filter(name => allCapsCharacters.has(name));
  let allCapsInstruction = "";
  if (selectedAllCapsCharacters.length > 0) {
    allCapsInstruction = ` IMPORTANT: The following selected characters MUST speak in ALL CAPS throughout the script, unless an active modifier (like 'Opposite' or 'School Play') or the user's prompt explicitly requires otherwise: ${selectedAllCapsCharacters.join(', ')}.`;
  }

  const systemMessage = `You are a script writer for an episode. Your primary goal is to write a coherent and engaging script based on the user's prompt, incorporating the selected characters and modifiers. While the main focus should remain the user's prompt, you have creative freedom to introduce minor subplots, unexpected elements, or character interactions that might slightly branch away from the core prompt, as long as they ultimately serve the overall narrative and character development. Write a script including scene headings, character names, and dialog. Aim for approximately ${wordCountRange} words as a guideline, but you may go shorter or longer if the narrative absolutely requires it to be complete and well-paced. The script should be formatted for easy reading, minimize the use of asterisks or other distracting characters and focus on clean presentation. Avoid using HTML tags like <center> or other formatting tags. Get straight to the script without including extra stuff like the episode's title and setting description. Divide the script into distinct scenes with clear, descriptive scene headings.
  
  The following characters MUST appear in the script. Use their names exactly as spelled here: ${checkedCharacters.join(', ')}. You MUST NOT include any other characters in the script, unless the user's prompt explicitly requests additional generic characters (e.g., 'a crowd of civilians', 'some background scientists'). If the user's prompt does not specify additional generic characters, DO NOT invent or include any characters beyond the selected ones. Even if a character is mentioned in the description of a selected character, DO NOT include them in the script unless they are also one of the required characters listed above or explicitly requested as a generic background element in the prompt.
  
  Use the provided descriptions as a strong guide for character personalities, typical behaviors, and relationships. For characters with multiple traits, prioritize their most prominent or frequently mentioned traits in dialogue and actions, but feel free to incorporate other, less prominent traits in specific scenarios or for comedic effect, ensuring the character remains consistent overall.
  
  Here are the descriptions for the characters involved: ${selectedCharacterDescriptions}.
  
  Here are notable relationships between selected characters based on their descriptions: ${selectedCharacterRelationships.trim() || 'None mentioned.'}
  
  Additional Instructions and Modifiers to incorporate:
  ${allCapsInstruction}${modifierInstruction}${oppositeInstruction}${schoolPlayInstruction}${helluvaInstruction}${genderbenderInstruction}${softWendaInstruction}${lazyTunnerInstruction}${adamSandlerInstruction}${badAIInstruction}${grayWorldInstruction}
  
  Begin the script now:`;

  return systemMessage;
}


/**
 * Sets up the event listener for the script generation button.
 * @param {HTMLTextAreaElement} promptInput - The prompt textarea element.
 * @param {HTMLButtonElement} generateButton - The generate script button element.
 * @param {HTMLDivElement} outputDiv - The output div element.
 * @param {HTMLInputElement} lengthSlider - The length slider element.
 */
export function setupGenerator(promptInput, generateButton, outputDiv, lengthSlider) {
  generateButton.addEventListener('click', async () => {
    const prompt = promptInput.value;
    const selectedCharactersData = getSelectedCharactersWithDescriptions();
    const checkedCharacters = selectedCharactersData.map(char => char.name);
    const sliderValue = parseInt(lengthSlider.value, 10);

    const minWordCount = 800;
    const maxWordCount = 40000;
    // Adjust targetWordCount calculation to scale more aggressively towards max
    // The previous prompt had the slider maxed at 50, now the max is 40000, so sliderValue needs to be divided by 400 to scale from 0-100 instead of 0-40000.
    // Ensure that the base multiplier for `sliderValue` is 100 to account for the range of the slider itself (0-100), not the arbitrary max_tokens it aims for.
    // To fix this, we should interpret the sliderValue as a percentage (0-100) of the full range (0-40000).
    const targetWordCount = minWordCount + (maxWordCount - minWordCount) * (sliderValue / 40000); // Changed to divide by slider max (40000)
    const rangeDelta = 1000; // Increased range delta for more flexibility to meet the target
    const lowerBound = Math.max(minWordCount, targetWordCount - rangeDelta);
    const upperBound = Math.min(maxWordCount, targetWordCount + rangeDelta);
    const wordCountRange = `${Math.round(lowerBound)}-${Math.round(upperBound)}`;

    const selectedModifiers = getSelectedModifiers();

    const hasHelluva = selectedModifiers.includes("Helluva");
    const hasSchoolPlay = selectedModifiers.includes("School Play");
    const hasGoopy = selectedModifiers.includes("Goopy");
    const hasMutation = selectedModifiers.includes("Mutation");
    const hasCrazedGunman = selectedModifiers.includes("Crazed Gunman");
    const hasTunnerSelected = checkedCharacters.includes("Tunner");
    const hasSoftWenda = selectedModifiers.includes("Soft Wenda");
    const hasLazyTunner = selectedModifiers.includes("Lazy Tunner");
    const hasWereTrouble = selectedModifiers.includes("Were-trouble");
    const hasAdamSandler = selectedModifiers.includes("Adam Sandler Movie");
    const hasBadAI = selectedModifiers.includes("Bad AI");
    const hasGrayWorld = selectedModifiers.includes("Gray World"); // New modifier check
    const hasIntestineBombs = selectedModifiers.includes("Intestine Bombs"); // New modifier check
    const hasFreshCut = selectedModifiers.includes("Fresh Cut"); // New modifier check
    const hasMortuusVivus = selectedModifiers.includes("Mortuus Vivus"); // New modifier check
    const hasDeSlangified = selectedModifiers.includes("De-Slangified"); // New modifier check
    const hasOops = selectedModifiers.includes("Oops"); // New modifier check
    const hasWhatWeBehold = selectedModifiers.includes("What We Behold"); // New modifier check
    const hasX2 = selectedModifiers.includes("x2"); // New modifier check

    if (hasHelluva && hasSchoolPlay) {
      outputDiv.textContent = 'The "Helluva" and "School Play" modifiers cannot be used together. Please deselect one of them.';
      return;
    }

    if (hasGoopy && hasMutation) {
      outputDiv.textContent = 'The "Goopy" and "Mutation" modifiers cannot be used together. Please deselect one of them.';
      return;
    }

    if (hasCrazedGunman && !hasTunnerSelected) {
      outputDiv.textContent = 'The "Crazed Gunman" modifier requires "Tunner" to be selected. Please select Tunner or uncheck the modifier.';
      return;
    }

    if (hasSoftWenda && !checkedCharacters.includes("Wenda")) {
      outputDiv.textContent = 'The "Soft Wenda" modifier requires "Wenda" to be selected. Please select Wenda or uncheck the modifier.';
      return;
    }

    if (hasLazyTunner && !hasTunnerSelected) {
      outputDiv.textContent = 'The "Lazy Tunner" modifier requires "Tunner" to be selected. Please select Tunner or uncheck the modifier.';
      return;
    }

    if (hasMortuusVivus && !checkedCharacters.includes("Jevin")) {
      outputDiv.textContent = 'The "Mortuus Vivus" modifier requires "Jevin" to be selected. Please select Jevin or uncheck the modifier.';
      return;
    }

    if (hasDeSlangified && !checkedCharacters.includes("Oren")) {
      outputDiv.textContent = 'The "De-Slangified" modifier requires "Oren" to be selected. Please select Oren or uncheck the modifier.';
      return;
    }

    // New modifier check for "Oops"
    if (hasOops && !checkedCharacters.includes("Brud")) {
      outputDiv.textContent = 'The "Oops" modifier requires "Brud" to be selected. Please select Brud or uncheck the modifier.';
      return;
    }
    
    // New modifier check for "What We Behold"
    if (hasWhatWeBehold && !selectedModifiers.includes("Gorefest")) {
        outputDiv.textContent = 'The "What We Behold" modifier requires "Gorefest" to be enabled. Please enable Gorefest or uncheck "What We Behold".';
        return;
    }

    // x2 modifier check
    if (hasX2) {
      const otherModifiers = selectedModifiers.filter(mod => mod !== "x2");
      const characterSpecificModifiers = ["Crazed Gunman", "Soft Wenda", "Lazy Tunner", "Mortuus Vivus", "De-Slangified", "Oops"];
      const applicableModifiers = otherModifiers.filter(mod => !characterSpecificModifiers.includes(mod));

      if (applicableModifiers.length === 0) {
        outputDiv.textContent = 'The "x2" modifier requires at least one other non-character-specific modifier to be enabled. Please select another general modifier or uncheck "x2".';
        return;
      }
    }

    let werewolfCharacterName = null;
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
        return;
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

    const systemMessage = generateSystemMessage(
      checkedCharacters,
      selectedCharactersData,
      selectedModifiers,
      wordCountRange,
      werewolfCharacterName,
      inanimateCharacters,
      allCapsCharacters,
    );

    try {
      const response = await websim.chat.completions.create({
        messages: [{
          role: "system",
          content: systemMessage,
        }, {
          role: "user",
          content: prompt,
        }, ],
      })
      const data = response.content;

      if (data) {
        outputDiv.innerHTML = data;
      } else {
        outputDiv.textContent = 'Error generating script. Please try again.';
      }
    } catch (error) {
      console.error('Error:', error);
      outputDiv.textContent = 'An error occurred. Please try again.';
    }
  });
}