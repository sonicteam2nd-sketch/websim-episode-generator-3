export function applyRustAwayModifier(selectedModifiers, checkedCharacters) {
    if (selectedModifiers.includes("Rust Away") && checkedCharacters.includes("Fun Bot")) {
      return " Fun Bot will progressively rust throughout the script, leading to its permanent death and malfunction by the end. There is no way to save Fun Bot from this fate; its deterioration is irreversible and should be depicted as such.";
    }
    return "";
  }
  
  export function applyHeartbreakModifier(selectedModifiers) {
    if (selectedModifiers.includes("Heartbreak (literally)")) {
      return " If any character becomes very upset (e.g., sad, angry, frustrated), they will immediately suffer a fatal heart attack and die on the spot. This death should be sudden and directly caused by their intense emotional state.";
    }
    return "";
  }
  
  export function applyAverageFanstoryModifier(selectedModifiers) {
    if (selectedModifiers.includes("Average Fanstory")) {
      return " Style the script like a fanfiction written by a teenager, including edgy moments, weird plot twists, dramatic and perhaps overly emotional dialogue, and occasional fourth-wall breaks or author's notes. The quality of writing might also fluctuate, mimicking amateur work.";
    }
    return "";
  }
  
  export function applyRadderModifier(selectedModifiers) {
    if (selectedModifiers.includes("Radder")) {
      return " Raddy will get progressively angrier and angrier as the script goes on, eventually getting so angry that he freaks out and potentially causes trouble for other characters.";
    }
    return "";
  }
  
  export function applyImmortalsCurseModifier(selectedModifiers) {
    if (selectedModifiers.includes("Immortals Curse")) {
      return " The entire concept of death is removed from the narrative. If any character suffers an injury that would typically be fatal, they do not die. Instead, they remain alive, enduring the full pain and physical consequences of the injury without succumbing. Describe their sustained suffering and resilience to death.";
    }
    return "";
  }
  
  export function applyCoconutMalldModifier(selectedModifiers) {
    if (selectedModifiers.includes("You Just Got Coconut Mall'd!")) {
      return " The entire setting for the script is an absolutely MASSIVE mall. This mall has quite literally EVERYTHING one could imagine: stores, attractions, food courts, unique and bizarre shops, even entire ecosystems. Integrate this diverse and expansive mall setting into the narrative, making use of its varied environments.";
    }
    return "";
  }
  
  export function applyGlassPanelModifier(selectedModifiers) {
    if (selectedModifiers.includes("Glass Panel")) {
      return " Every character is physically fragile. This means that any injury that would normally be minor should instead be depicted as major, causing significant pain, lasting damage, or even immediately incapacitating the character. Simple falls, bumps, or minor blows should result in severe consequences.";
    }
    return "";
  }
  
  export function applyRumbleModifier(selectedModifiers) {
    if (selectedModifiers.includes("Rumble")) {
      return " Include a very lengthy, action-filled, and awesome fight scene somewhere in the script. This fight scene can occur at any point in the narrative (beginning, middle, or end). Describe the action vividly and dynamically, making it a highlight of the script.";
    }
    return "";
  }
  
  export function applyPinkiwaveModifier(selectedModifiers, checkedCharacters) {
    if (selectedModifiers.includes("Pinkiwave") && checkedCharacters.includes("Pinki")) {
      return " There are now 20 identical Pinkis present in the script. They all behave like the original Pinki.";
    }
    return "";
  }
  
  export function applyBehindTheScenesModifier(selectedModifiers) {
    if (selectedModifiers.includes("Behind The Scenes")) {
      return " At the very end of the script, it must be revealed that the entire episode was just people acting in a recording studio. This reveal should happen suddenly after the 'episode' concludes, showing the 'actors' breaking character, the studio environment, and possibly a director or crew. The reveal should be concise, appearing only at the conclusion.";
    }
    return "";
  }

  export function applyGrossoutModifier(selectedModifiers) {
    if (selectedModifiers.includes("Grossout")) {
      return " Include very disgusting and uncomfortable moments in the script. This can involve vivid descriptions of bodily fluids, unsanitary conditions, repulsive textures, unpleasant odors, and generally squicky or nauseating details. Ensure these moments evoke a strong sense of revulsion.";
    }
    return "";
  }

  export function applyKingsChariotModifier(selectedModifiers) {
    if (selectedModifiers.includes("Kings Chariot")) {
      return " At some point in the script, at least one character MUST hit a deer with their truck. This event can occur at any time in the narrative.";
    }
    return "";
  }

  export function applyOneByOneModifier(selectedModifiers, checkedCharacters) {
    if (selectedModifiers.includes("One by one") && checkedCharacters.includes("Wenda")) {
      const otherCharacters = checkedCharacters.filter(name => name !== "Wenda");
      if (otherCharacters.length > 0) {
        return ` Wenda will systematically kill every other selected character one by one. The order of killings is not predetermined. Wenda cannot be defeated or stopped by any means; she is an unstoppable force in this script. Ensure the deaths are impactful and her unstoppable nature is clear.`;
      } else {
        return ` The 'One by one' modifier is selected, but Wenda is the only character or there are no other suitable characters to kill. This effect will be ignored.`;
      }
    }
    return "";
  }

  export function applyDeathsGreetingModifier(selectedModifiers) {
    if (selectedModifiers.includes("Deaths Greeting")) {
      return " If any character says a greeting word (e.g., 'hello', 'hi', 'hey', 'good morning', 'greetings', 'howdy', 'what's up', 'yo', 'sup'), a firing squad will immediately and without warning appear and gun them down. This death should be sudden, brutal, and graphic, serving as an immediate consequence of their greeting.";
    }
    return "";
  }