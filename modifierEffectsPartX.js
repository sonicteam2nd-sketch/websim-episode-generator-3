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
      const charactersToDie = [...sentientCharacters];
      const survivorIndex = Math.floor(Math.random() * charactersToDie.length);
      const survivor = charactersToDie.splice(survivorIndex, 1)[0];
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
    return " At one point in the script, Oren will drown in a lake in a gruesome and impactful scene. Much, much later in the script, he will rise again from the lake, but he will now be a mute, relentlessly violent serial killer wearing a hockey mask, akin to Jason Voorhees. He should have an insatiable urge to kill, and his actions should be terrifying and unstoppable. He will not speak, only act with brutal efficiency.";
  }
  return "";
}

export function applyHijackedModifier(selectedModifiers) {
  if (selectedModifiers.includes("Hijacked")) {
    return " In the exact middle of the script, the episode will be abruptly hijacked by an entirely random, nonsensical, and unpredictable event or scene. This hijacking can depict literally anything, from a sudden musical number by aliens to a commercial break for a bizarre product, or a fourth-wall-breaking intervention. The hijacking should be brief and jarring. Immediately in the next scene after the hijacking, the script must return to its original plot and tone as if nothing happened, with no further mention or explanation of the hijacking.";
  }
  return "";
}

export function applyFlesheaterModifier(selectedModifiers) {
  if (selectedModifiers.includes("Flesheater")) {
    return " A flesh-eating parasite is present in the script's story. This parasite will infect characters, slowly and gruesomely consuming their flesh, leading to visible decay and agonizing death. The infection can spread through contact or consumption of infected material. Describe the progression of the infection and its horrific effects in vivid detail, emphasizing body horror and desperation. The parasite is highly resilient and difficult to eradicate.";
  }
  return "";
}

export function applyNauseaModifier(selectedModifiers) {
  if (selectedModifiers.includes("Nausea")) {
    return " The script will be a relentless body horror-filled mess, focusing on grotesque physical transformations, extreme discomfort, and repulsive biological details without holding back. Characters might experience spontaneous, agonizing changes to their bodies, internal organs becoming external, skin peeling, fluids oozing, or limbs contorting unnaturally. Emphasize the visceral, sickening, and disturbing aspects of these transformations and the characters' reactions of horror and pain. The world itself may also show signs of biological decay and unnatural growths.";
  }
  return "";
}

export function applyDustTunnerModifier(selectedModifiers, checkedCharacters) {
  if (selectedModifiers.includes("DustTunner") && checkedCharacters.includes("Tunner") && checkedCharacters.includes("Wenda")) {
    return ` Tunner is the only character (apart from Wenda) who is fully aware that Wenda is repeatedly killing everyone and then "resetting" the timeline to do it again. Wenda, now acting maliciously, enjoys this cycle and her cruel manipulations. Tunner has endured countless resets, and this cyclical trauma has driven him to the brink of insanity. He has had enough. Before Wenda can execute her next reset, Tunner decides to take matters into his own hands. He will go out and systematically kill every other character himself. Each kill should visibly and tangibly increase Tunner's power, making him stronger and more determined. While killing others (except Wenda), Tunner should feel a slight hint of regret for his actions. This accumulation of power will culminate in a final, climactic confrontation where Tunner faces off against Wenda, aiming to permanently break the loop and end the suffering she has caused him. Describe Tunner's escalating insanity, his ruthless efficiency in eliminating others (interspersed with moments of regret), his growing power, and the epic final battle with Wenda. Wenda should be portrayed as surprised and confused by Tunner's actions and power, as he has defied her expectations. No other characters should be aware of the loop or Wenda's true nature.`;
  }
  return "";
}

export function applyFamilyGuyCutawayModifier(selectedModifiers) {
  if (selectedModifiers.includes("Remember The Time That...")) {
    return " Introduce Family Guy-esque cutaway gags into the script. These should be short, completely unrelated, and often absurd comedic flashbacks or hypothetical scenarios. A cutaway gag is usually triggered by a character's dialogue, where a specific phrase or idea sparks a character (or sometimes the narration) to say 'Oh, that reminds me of the time when...' or 'It's like that time...' and then immediately cut to a brief, self-contained scene that has no bearing on the main plot but provides a quick laugh. These gags should be distinct scenes, clearly marked as CUTAWAY, and then return immediately to the main scene.";
  }
  return "";
}

export function applyHow2BasicTreatmentModifier(selectedModifiers) {
  if (selectedModifiers.includes("How2Basic Treatment")) {
    return " Every time a character mentions the word 'egg', 'eggshell', 'omelet', or any other word directly referring to eggs, a completely random character will immediately have a raw egg violently thrown directly at them. Describe the messy aftermath and the target's reaction.";
  }
  return "";
}

export function applyHiddenHopeModifier(selectedModifiers) {
  if (selectedModifiers.includes("▇▇▇▇▇▇▇▇")) {
    return ` The structure and tone of the script MUST follow these four quarters precisely:
    1. **First Quarter:** The script plays out normally, as usual, following the prompt and character personalities.
    2. **Second Quarter:** The script introduces slight grammatical errors, and characters begin to act uncanny. They should start to overuse punctuation (e.g., repeating ?, !, or . multiple times) in their dialogue and movements should be described as janky or unnatural.
    3. **Third Quarter:** The sky stays permanently pitch black, but characters should not acknowledge or notice this change in the environment. Halfway through this quarter, the characters' bodies begin to show visible signs of rot and decay (e.g., skin discoloration, visible decomposition), yet they still pay no mind to their deteriorating state.
    4. **Fourth Quarter:** The script completely abandons the original episode concept/plot line. After a brief transition marked by a black screen or simple scene break, the scene depicts ALL selected characters standing together, staring into space. They must not say a single word or make any sound whatsoever. They will then slowly start to rot and decay even more intensely, until nothing of them remains. After they are all completely gone, the script immediately comes to a close with a final fade to black followed only by the words "END.".`;
  }
  return "";
}

export function applyWeatherConductModifier(selectedModifiers) {
  if (selectedModifiers.includes("Weather Conduct")) {
    return " The weather in the setting goes completely crazy. This means frequent, sudden, and extreme changes, such as lightning storms followed immediately by tropical heat, raining bizarre objects (like fish or small appliances), impossible weather phenomena (like purple snow or localized anti-gravity wind), or microclimates changing every few minutes. Ensure the environment is highly unstable and unpredictable due to this chaotic weather.";
  }
  return "";
}

export function apply19thCenturyModifier(selectedModifiers) {
  if (selectedModifiers.includes("19th Century")) {
    return " The script must strictly adhere to a 19th-century setting (1800-1899). Prohibit the mentioning or inclusion of any modern technology (cell phones, cars, computers, advanced robotics, modern media), slang, or contemporary cultural references. Language, setting, and plot elements should be consistent with this era, focusing on historical or fictional elements appropriate for the 1800s.";
  }
  return "";
}