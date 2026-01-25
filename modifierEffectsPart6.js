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

export function applyHitlistModifier(selectedModifiers, checkedCharacters, inanimateCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("Hitlist")) {
    const sentientCharacters = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentientCharacters.length >= 2) {
      const manualSurvivor = modifierTargets['hitlist'];
      const charactersToDie = [...sentientCharacters];
      
      let survivor;
      if (manualSurvivor && sentientCharacters.includes(manualSurvivor)) {
          survivor = manualSurvivor;
          const index = charactersToDie.indexOf(survivor);
          if (index > -1) charactersToDie.splice(index, 1);
      } else {
          const survivorIndex = Math.floor(Math.random() * charactersToDie.length);
          survivor = charactersToDie.splice(survivorIndex, 1)[0];
      }
      
      const victims = charactersToDie.join(', ');
      return ` An offscreen sniper is present. This sniper will systematically and without fail eliminate all selected sentient characters except for one. The survivor will be ${survivor}. The other characters (${victims}) will be killed throughout the script in brutal and graphic ways by this unseen sniper, leading to a grim and suspenseful narrative where only ${survivor} remains at the end. The sniper's actions are precise and unavoidable, leaving no hope for the victims.`;
    } else {
      return ` The "Hitlist" modifier requires at least two sentient characters to be selected. This effect will be ignored.`;
    }
  }
  return "";
}

export function applyOrenVoorheesModifier(selectedModifiers, checkedCharacters) {
  if (selectedModifiers.includes("Oren Voorhees") && checkedCharacters.includes("Oren")) {
    return ` At one point in the script, Oren will drown in a lake in a gruesome and impactful scene. Much, much later in the script, he will rise again from the lake, but he will now be a mute, relentlessly violent serial killer wearing a hockey mask, akin to Jason Voorhees. He should have an insatiable urge to kill, and his actions should be terrifying and unstoppable. He will not speak, only act with brutal efficiency.`;
  }
  return "";
}

export function applyHijackedModifier(selectedModifiers) {
  if (selectedModifiers.includes("Hijacked")) {
    return ` In the exact middle of the script, the episode will be abruptly hijacked by an entirely random, nonsensical, and unpredictable event or scene. This hijacking can depict literally anything, from a sudden musical number by aliens to a commercial break for a bizarre product, or a fourth-wall-breaking intervention. The hijacking should be brief and jarring. Immediately in the next scene after the hijacking, the script must return to its original plot and tone as if nothing happened, with no further mention or explanation of the hijacking.`;
  }
  return "";
}

export function applyFlesheaterModifier(selectedModifiers) {
  if (selectedModifiers.includes("Flesheater")) {
    return ` A flesh-eating parasite is present in the script's story. This parasite will latch onto characters, slowly and gruesomely consuming their flesh while they remain alive, leading to visible tissue loss and agonizing physical suffering. Crucially, this is NOT a zombie-like infection; the parasite simply consumes its host, and characters do NOT reanimate or display any zombie-like behaviors at any point. The focus is on the biological horror of the consumption itself. Describe the progression and its horrific effects in vivid detail. The parasite is highly resilient and difficult to eradicate.`;
  }
  return "";
}

export function applyNauseaModifier(selectedModifiers) {
  if (selectedModifiers.includes("Nausea")) {
    return ` The script will be a relentless body horror-filled mess, focusing on grotesque physical transformations, extreme discomfort, and repulsive biological details without holding back. Characters might experience spontaneous, agonizing changes to their bodies, internal organs becoming external, skin peeling, fluids oozing, or limbs contorting unnaturally. Emphasize the visceral, sickening, and disturbing aspects of these transformations and the characters' reactions of horror and pain. The world itself may also show signs of biological decay and unnatural growths.`;
  }
  return "";
}