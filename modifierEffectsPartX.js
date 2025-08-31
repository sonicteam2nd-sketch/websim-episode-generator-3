import { allCharacters } from './characterHandler.js'; // Import allCharacters if needed here too

export function applyBrutalAIModifier(selectedModifiers) {
    if (selectedModifiers.includes("Brutal AI")) {
      return " The AI will attempt to make the plot exceptionally darker, more grim, and disturbingly violent than usual. Focus on elements of despair, hopelessness, and extreme brutality. This modifier should override any conflicting instructions that would soften the tone or outcome, ensuring a truly grim and intense narrative.";
    }
    return "";
  }

export function applyBloodmoonModifier(selectedModifiers) {
    if (selectedModifiers.includes("Bloodmoon")) {
        return " During the night, the moon will turn blood red. Any characters exposed to the blood-red moon will become extremely hostile and aggressive, noticeable by their completely red eyes. This effect lasts for the entire duration of the night and immediately disappears as soon as daytime hits, returning characters to their normal personalities.";
    }
    return "";
}

export function applyDeadSilenceModifier(selectedModifiers) {
  if (selectedModifiers.includes("Dead Silence")) {
    return " The script's setting and plot should be heavily inspired by 'A Quiet Place.' The environment is inhabited by blind, highly sensitive creatures that hunt anything making noise. Characters must remain as silent as possible to survive. Every sound, no matter how small, has dire consequences and should be emphasized. Dialogue should be minimal and communicated through whispers, gestures, or sign language when absolutely necessary, focusing on the suspense and tension of a world where sound means death.";
  }
  return "";
}

export function applyFURWAKCXModifier(selectedModifiers) {
  if (selectedModifiers.includes("FURWAKCX")) {
    return " OWAKCX will spend the entire script making a fursona. This involves him constantly drawing, sketching, and refining his fursona design, excitedly talking about it or showing progress to other characters who might be confused or react humorously. At the very end of the script, OWAKCX will proudly reveal his finished fursona to everyone. Describe the fursona in detail and the reactions of the characters to it.";
  }
  return "";
}

export function applySillySimonModifier(selectedModifiers, checkedCharacters) {
  if (selectedModifiers.includes("Silly Simon!") && checkedCharacters.includes("Simon")) {
    const nonImmuneCharacters = checkedCharacters.filter(name => name !== "Simon");
    if (nonImmuneCharacters.length > 0) {
      const targetCharacter = nonImmuneCharacters[Math.floor(Math.random() * nonImmuneCharacters.length)];
      return ` Near the end of the script, Simon will commit a very brutal act of cannibalism on another character, specifically ${targetCharacter}, right in front of everyone. Despite the horrifying nature of the act, all other characters will simply laugh it off as if it's a normal, humorous occurrence, showing no shock, disgust, or fear.`;
    } else {
      return ` The "Silly Simon!" modifier is selected, but Simon is the only character or there are no other suitable characters for him to cannibalize. This effect will be ignored.`;
    }
  }
  return "";
}

export function applyThatPartModifier(selectedModifiers) {
  if (selectedModifiers.includes("That Part")) {
    return " The script MUST include a very long and boring filler scene that is completely unrelated to the main plot and serves no purpose other than to be a tedious interlude. This scene should be noticeably lengthy and devoid of any significant action or character development, forcing the reader to endure a mundane and pointless segment.";
  }
  return "";
}

export function applySpringExperienceModifier(selectedModifiers, checkedCharacters, inanimateCharacters) {
  if (selectedModifiers.includes("The Spring Experience")) {
    const sentientCharacters = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentientCharacters.length > 0) {
      return ` Pollen is now everywhere in the environment. Every sentient selected character (${sentientCharacters.join(', ')}) is allergic to this pollen. The severity of their allergy (e.g., mild sniffles, constant sneezing, itchy eyes, severe coughing, hives) should vary for each character and be depicted throughout the script.`;
    } else {
      return ` The "The Spring Experience" modifier is selected, but no sentient characters are present. This effect will be ignored.`;
    }
  }
  return "";
}

export function applyLoveIsWrongModifier(selectedModifiers) {
  if (selectedModifiers.includes("Love Is In The Air? Wrong!")) {
    return " The outside air is replaced with a barely noticeable, safe gas. However, if this gas comes into contact with any fire source, it will explode, causing everyone in the vicinity to spontaneously combust. Integrate this hidden danger and potential explosion into the plot, perhaps as a dramatic climax or a constant underlying threat.";
  }
  return "";
}

export function applyTyrannyModifier(selectedModifiers, checkedCharacters, inanimateCharacters) {
  if (selectedModifiers.includes("Tyranny")) {
    const sentientCharacters = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentientCharacters.length > 0) {
      const tyrannicalCharacter = sentientCharacters[Math.floor(Math.random() * sentientCharacters.length)];
      return ` One of the selected characters, specifically ${tyrannicalCharacter}, will become an oppressive ruler. They will dominate all other characters with an iron fist, establishing strict rules and punishing dissent. The story should reflect a grim, authoritarian storyline where freedom is suppressed and the characters live under constant fear or oppression from this tyrannical figure.`;
    } else {
      return ` The "Tyranny" modifier is selected, but no sentient characters are present to become a tyrannical ruler. This effect will be ignored.`;
    }
  }
  return "";
}

export function applyNoMagicModifier(selectedModifiers) {
  if (selectedModifiers.includes("No Magic")) {
    return " The script must NOT mention or include any elements of magic, sorcery, witchcraft, supernatural abilities, or any other form of mystical power. Ensure the narrative remains grounded in non-magical explanations and events.";
  }
  return "";
}

export function applyPandemicModifier(selectedModifiers) {
  if (selectedModifiers.includes("Pandemic")) {
    return " All characters are under a strict quarantine. Most, if not all, character interactions should take place via video conference calls (e.g., Zoom, Google Meet), focusing on the challenges and humor of remote communication. Physical interactions should be extremely limited or non-existent due to the quarantine.";
  }
  return "";
}

export function applyHomeStuckModifier(selectedModifiers) {
  if (selectedModifiers.includes("Me When The Home Is Infact Stuck")) {
    return " The script should be styled like a Homestuck 'Pesterlog' or 'Chit-chat' log. Dialogue should be formatted as [CHARACTER NAME]: [Text color-coded by character]. Actions and descriptions should be provided in parentheses or asterisks, similar to typical Homestuck narration. Use quirky typing quirks for each character if applicable, and maintain a webcomic-like, somewhat meta tone. Characters should refer to 'the game' or 'the session' implying a game-like setting, and use common Homestuck terms like 'Strife', 'Grists', 'Captchalogue', 'Alchemize' naturally. The story should involve puzzles, gaining abilities, and interacting through chat logs.";
  }
  return "";
}

export function applyBygoneGoldenBoyModifier(selectedModifiers, checkedCharacters) {
  if (selectedModifiers.includes("Bygone Golden Boy") && checkedCharacters.includes("Garnold")) {
    // Generate a random gibberish name for the replacement character
    const gibberishNames = [
      "Xylos", "Blarp", "Zorp", "Flibble", "Qwerty", "Glarb", "Snork", "Ploof", "Jibber", "Klerk",
      "Vlar", "Mung", "Squib", "Frobnitz", "Glorg", "Wibble", "Zizzle", "Bleep", "Crunk", "Smorb"
    ];
    const newCharacterName = gibberishNames[Math.floor(Math.random() * gibberishNames.length)];

    return ` In the exact halfway point of the script, Garnold will be gruesomely killed off in a shocking and violent manner. Immediately after his death, a newly invented character named "${newCharacterName}" will appear and replace Garnold in the narrative. This new character should have a completely different personality from Garnold, should not speak clearly (perhaps only in grunts, clicks, or very fragmented, nonsensical phrases), and should contribute to the plot in an unpredictable, bizarre, or disruptive way. Garnold is permanently deceased and will not return.`;
  }
  return "";
}

export function applyHitlistModifier(selectedModifiers, checkedCharacters, inanimateCharacters) {
  if (selectedModifiers.includes("Hitlist")) {
    const sentientCharacters = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentientCharacters.length >= 2) {
      // Randomly select one character to be the survivor
      const survivorIndex = Math.floor(Math.random() * sentientCharacters.length);
      const survivor = sentientCharacters[survivorIndex];
      const targets = sentientCharacters.filter(name => name !== survivor);

      return ` An unseen, highly skilled sniper is targeting all selected sentient characters. They will systematically and without fail eliminate every character EXCEPT FOR ${survivor}. The deaths should be sudden, brutal, and graphic, with no possibility of escape or intervention. The sniper's identity remains unknown, and their attacks are precise and unavoidable. The script should focus on the tension and the inevitable demise of the targeted characters, culminating in ${survivor} being the sole survivor.`;
    } else if (sentientCharacters.length === 1) {
      return ` The "Hitlist" modifier is selected, but only one sentient character (${sentientCharacters[0]}) is present. This character will be the sole survivor, and no other characters will be targeted.`;
    } else {
      return ` The "Hitlist" modifier is selected, but no sentient characters are present to be targeted. This effect will be ignored.`;
    }
  }
  return "";
}