export function applyOldTimesModifierPart3(hasX2) {
    if (hasX2) {
      return " The silent film styling is incredibly exaggerated and almost unreadable. Title cards are extremely long and overly dramatic, character expressions are distorted, and the pacing is agonizingly slow, with frequent, prolonged musical cues interrupting the flow.";
    }
    return "";
  }

  export function applyOldTimesModifier(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Old Times")) {
    let instruction = " Style the script like a 1910s silent film. This means: use title cards for dialogue, actions, and scene transitions (e.g., '[TITLE CARD: A GENTLEMAN\'S DILEMMA]'). Character expressions and actions should be exaggerated. Dialogue should be very formal and dramatic. Sound effects or music should be suggested rather than explicitly described (e.g., '[A mournful violin plays]'). The pacing should be slower, allowing for visual storytelling.";
    instruction += applyOldTimesModifierPart3(hasX2);
    return instruction;
  }
  return "";
}

export function applyRustAwayModifierPart2(hasX2) {
  if (hasX2) {
    return " Fun Bot's rust accelerates violently, causing visible structural collapse, sparks, and painful-sounding malfunctions, leading to a truly devastating and irreversible demise. Its last attempts at communication are garbled, sorrowful, and possibly involve a final, desperate plea for existence before it completely shuts down forever.";
  }
  return "";
}

export function applyHeartbreakModifierPart2(hasX2) {
  if (hasX2) {
    return " The heart attack is immediate, agonizing, and grotesquely detailed, perhaps with visible physical distress before death. The emotional trigger is minimal, causing even slight frustration or sadness to be fatal, leading to a highly unstable and dangerous environment for all characters.";
  }
  return "";
}

export function applyAverageFanstoryModifierPart2(hasX2) {
  if (hasX2) {
    return " The fanfiction elements are highly self-indulgent and absurd. Edginess is over-the-top, with characters having increasingly ridiculous and contradictory dark backstories. Plot twists are completely nonsensical and frequent, often serving no purpose. Author's notes appear almost constantly, interjecting with personal opinions, irrelevant anecdotes, or direct appeals to the reader. The writing quality is consistently poor, with grammar and spelling errors throughout.";
  }
  return "";
}

export function applyImmortalsCurseModifierPart2(hasX2) {
  if (hasX2) {
    return " The injuries become even more horrific and prolonged, with characters visibly suffering in extreme detail but unable to die. Describe their unending agony and disfigurement in visceral terms, highlighting the absolute despair of their inescapable pain.";
  }
  return "";
}

export function applyCoconutMallModifier(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("You Just Got Coconut Mall'd!")) {
    let instruction = " The entire setting for the script MUST be an absolutely MASSIVE, sprawling mall, akin to 'Coconut Mall'. This mall contains literally EVERYTHING imaginable: from mundane stores to fantastical realms, impossible architecture, and bizarre attractions. Characters can find anything they need or desire within its endless confines. Describe the environment with a sense of overwhelming, whimsical abundance and surreal vastness. The plot should take full advantage of this absurdly comprehensive mall setting.";
    if (hasX2) {
      instruction += " The mall's surreal nature is amplified to an extreme degree. It's a chaotic, mind-bending labyrinth where physics are optional, stores defy logic, and the scale is truly cosmic. Characters might encounter impossible entities, time distortions, or entire civilizations living within its various absurd sectors. The mall is not just massive; it's a reality-bending entity that constantly surprises and disorients.";
    }
    return instruction;
  }
  return "";
}