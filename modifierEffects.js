import { allCharacters } from './characterHandler.js';
import { modifiers } from './modifierList.js';
import {
  applyGorefestModifierPart2,
  applyMutationModifierPart2,
  applySwearingModifierPart2,
  applyGoopyModifierPart2,
  applyIntestineBombsModifierPart2,
  applyFreshCutModifierPart2,
  applyWhatWeBeholdModifierPart2,
  applyOppositeModifierPart2,
  applySchoolPlayModifierPart2,
  applyHelluvaModifierPart2,
  applyMusicalModifierPart2,
  applyGenderbenderModifierPart2,
  applyAdamSandlerModifierPart2,
  applyBadAIModifierPart2,
  applyGrayWorldModifierPart2,
} from './modifierEffectsPart2.js';
import {
  applyRustAwayModifierPart2,
  applyHeartbreakModifierPart2,
  applyAverageFanstoryModifierPart2,
  applyOldTimesModifierPart3,
  applyImmortalsCurseModifierPart2,
  applyCoconutMalldModifierPart2,
  applyGlassPanelModifierPart2,
  applyRumbleModifierPart2,
} from './modifierEffectsPart3.js';

export function applyGorefestModifier(selectedModifiers) {
  if (selectedModifiers.includes("Gorefest")) {
    return " The script MUST include significant blood, gore, character injury, torture, dismemberment, and explicit, brutal death. Do NOT shy away from depicting these scenes vividly and grotesquely. Characters can be seriously injured or killed in graphic ways.";
  }
  return "";
}

export function applyMutationModifier(selectedModifiers) {
  if (selectedModifiers.includes("Mutation")) {
    return " The setting should be polluted or dangerous, potentially causing characters to mutate. These mutations can become worse or stay the same.";
  }
  return "";
}

export function applySwearingModifier(selectedModifiers) {
  if (selectedModifiers.includes("Swearing")) {
    return " All characters should use actual profanity and strong language frequently and persistently throughout the ENTIRE script. Do not censor the words or use alternative phrasing. Integrate swearing naturally and consistently into their dialogue and reactions, regardless of their usual personality.";
  }
  return "";
}

export function applyGoopyModifier(selectedModifiers) {
  if (selectedModifiers.includes("Goopy")) {
    return " The setting for the entire script MUST be the abandoned, dangerous, and biologically hazardous laboratory from the game CHANGED. The environment should be filled with various goo-like substances, latex creatures, and other unsettling scientific elements characteristic of that game. Characters can get infected and turn into these creatures if they step in the goo, are attacked by the creatures, or through various other methods of exposure to the hazardous environment. Describe the setting and atmosphere vividly to reflect this. Characters might encounter the latex creatures, and the plot should reflect the dangers and mystery of this specific laboratory, including the risk of transformation.";
  }
  return "";
}

export function applyIntestineBombsModifier(selectedModifiers) {
  if (selectedModifiers.includes("Intestine Bombs")) {
    return " Randomly and without apparent cause, ONE selected character should spontaneously explode into a highly graphic and gory mess. This should be a sudden, unexpected event with no build-up, and its effects on other characters should be depicted. This will only happen once per script.";
  }
  return "";
}

export function applyFreshCutModifier(selectedModifiers) {
  if (selectedModifiers.includes("Fresh Cut")) {
    return " At the very end of the episode, a random selected character (who has hair or fur) will be completely shaved bald. Describe this event briefly in the final scene.";
  }
  return "";
}

export function applyMortuusVivusModifier(selectedModifiers, checkedCharacters) {
  if (selectedModifiers.includes("Mortuus Vivus") && checkedCharacters.includes("Jevin")) {
    return " Jevin possesses the ability to revive deceased characters using a satanic ritual. If a character dies in the script, Jevin can perform this ritual to bring them back to life. A revived character will remember the circumstances of their death, unless their death was instant (e.g., a shot to the head or an immediate explosion), in which case they will have no memory of the event. This ability should be integrated into the plot if a character dies and Jevin is present.";
  }
  return "";
}

export function applyOopsModifier(selectedModifiers, checkedCharacters, inanimateCharacters) {
  if (selectedModifiers.includes("Oops") && checkedCharacters.includes("Brud")) {
    const charactersToKill = checkedCharacters.filter(name => name !== "Brud" && !inanimateCharacters.has(name));
    if (charactersToKill.length > 0) {
      const targetCharacter = charactersToKill[Math.floor(Math.random() * charactersToKill.length)];
      return ` In the middle of the script, Brud will accidentally cause the death of another character, specifically ${targetCharacter}. Describe this accidental death in detail.`;
    } else {
      return ` The 'Oops' modifier is selected, but no other suitable character besides Brud can be killed. This effect will be ignored.`;
    }
  }
  return "";
}

export function applyWhatWeBeholdModifier(selectedModifiers) {
  if (selectedModifiers.includes("What We Behold") && selectedModifiers.includes("Gorefest")) {
    return " All characters, regardless of their usual personality or relationships, become completely insane and want to brutally kill each other. They should act deranged, violent, and utterly consumed by homicidal urges towards their fellow characters. This must be the driving force of their actions and dialogue, leading to extreme violence and graphic deaths, as the 'Gorefest' modifier is also active.";
  }
  return "";
}

export function applyOppositeModifier(selectedModifiers) {
  if (selectedModifiers.includes("Opposite")) {
    return " Invert the personalities, typical behaviors, and relationships of all selected characters for this episode. For example, if a character is usually shy, make them outgoing; if they hate another character, make them friends, and vice versa. Apply this inversion consistently throughout the script.";
  }
  return "";
}

export function applySchoolPlayModifier(selectedModifiers, checkedCharacters, inanimateCharacters) {
  if (selectedModifiers.includes("School Play")) {
    const selectedInanimateCharacters = checkedCharacters.filter(name => inanimateCharacters.has(name));
    let decorationInstruction = "";
    if (selectedInanimateCharacters.length > 0) {
      decorationInstruction = ` Note that the following selected characters are inanimate and should be treated as stage decorations or background elements in the school play, not as active characters with dialogue or movement: ${selectedInanimateCharacters.join(', ')}.`;
    }
    return ` Style the script like a script for a school play. This includes using simplified language, clear and sometimes overly-explicit stage directions (e.g., [Character Name] ENTERS LEFT, [Character Name] EXITS RIGHT), and basic scene changes. Keep the tone generally straightforward, like something children might perform. Scene descriptions should be simple and functional.${decorationInstruction}`;
  }
  return "";
}

export function applyHelluvaModifier(selectedModifiers) {
  if (selectedModifiers.includes("Helluva")) {
    return " Style the script like an episode of Hazbin Hotel or Helluva Boss. This includes a comedic tone, potentially dark humor, irreverent situations, frequent, unfiltered, and strong swearing from ALL characters (regardless of their normal personality), and inappropriate jokes. Do not shy away from profanity; use it liberally and consistently from all characters throughout the ENTIRE script.";
  }
  return "";
}

export function applyMusicalModifier(selectedModifiers) {
  if (selectedModifiers.includes("Musical")) {
    return " Characters may spontaneously break into song or musical numbers during the script. These musical numbers should be KINDA LENGTHY, containing multiple verses and a chorus, and should advance the plot or reveal character emotions significantly.";
  }
  return "";
}

export function applyGenderbenderModifier(selectedModifiers) {
  if (selectedModifiers.includes("Genderbender")) {
    return " For all selected characters, swap their apparent gender. If a character is typically male, portray them as female, and vice versa. For characters with unspecified or ambiguous genders (e.g., 'it/its' or 'they/them' pronouns), keep their gender identity the same but make their mannerisms, speech, or appearance slightly more feminine. Ensure this gender swap affects their interactions and dialogue appropriately without changing their core personality or relationships, unless implied by the gender swap itself (e.g., a typically masculine character acting more feminine, or a feminine character acting more masculine after the swap).";
  }
  return "";
}

export function applySoftWendaModifier(selectedModifiers, checkedCharacters) {
  if (selectedModifiers.includes("Soft Wenda") && checkedCharacters.includes("Wenda")) {
    return " Wenda's personality is COMPLETELY disregarded from her description. Instead, she is a sweet, cuddly, and affectionate character, acting very soft and gentle in all interactions. Do not include her usual 'rude and arrogant' traits.";
  }
  return "";
}

export function applyLazyTunnerModifier(selectedModifiers, checkedCharacters) {
  if (selectedModifiers.includes("Lazy Tunner") && checkedCharacters.includes("Tunner")) {
    return " Tunner's personality is COMPLETELY disregarded from his description. Instead, he is a very lazy and irresponsible sheriff who usually sleeps, even when danger is present. He constantly naps or tries to avoid work, acting completely unlike a stereotypical sheriff.";
  }
  return "";
}

export function applyAdamSandlerModifier(selectedModifiers) {
  if (selectedModifiers.includes("Adam Sandler Movie")) {
    return " The script will be styled like an Adam Sandler comedy movie. This means incorporating his typical brand of humor, which can include silly voices, exaggerated situations, juvenile jokes, and a generally lighthearted, sometimes absurd, tone. Characters might behave in comically awkward or over-the-top ways. Embrace the comedic elements and don't be afraid to make things a little ridiculous.";
  }
  return "";
}

export function applyBadAIModifier(selectedModifiers) {
  if (selectedModifiers.includes("Bad AI")) {
    return " The script should be intentionally poorly made, mimicking early generative AI outputs. This includes: repetitive dialogue, nonsensical plot points, awkward or stilted phrasing, lack of logical progression, abrupt scene changes, and general low quality in writing. Embrace mistakes and illogical elements in the narrative.";
  }
  return "";
}

export function applyGrayWorldModifier(selectedModifiers, selectedCharactersData) {
  if (selectedModifiers.includes("Gray World")) {
    const grayCharacter = selectedCharactersData.find(char => char.name === "Gray");
    if (grayCharacter) {
      return ` Due to the 'Gray World' modifier, all selected characters adopt the personality of Gray: they are very unhappy, rarely smile, and are not depressed. Their existing relationships should be maintained but expressed through this subdued, unhappy demeanor.`;
    }
  }
  return "";
}

export function applyStraightToThePointModifier(selectedModifiers) {
  if (selectedModifiers.includes("Straight to the point")) {
    return " Ensure the script contains absolutely no subplots or diversions. The narrative should proceed directly from the beginning to the end, focusing exclusively on the core prompt and its resolution without any additional side stories or character arcs.";
  }
  return "";
}

export function applyOldTimesModifier(selectedModifiers) {
  if (selectedModifiers.includes("Old Times")) {
    return " Style the script like a 1910s silent film. This means: use title cards for dialogue, actions, and scene transitions (e.g., '[TITLE CARD: A GENTLEMAN\'S DILEMMA]'). Character expressions and actions should be exaggerated. Dialogue should be very formal and dramatic. Sound effects or music should be suggested rather than explicitly described (e.g., '[A mournful violin plays]'). The pacing should be slower, allowing for visual storytelling.";
  }
  return "";
}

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
    return " If any character suffers an injury that would typically be fatal, they do not die. Instead, they remain alive, enduring the full pain and physical consequences of the injury without succumbing. Describe their sustained suffering and resilience to death.";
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

// X2 Modifier Effects
export function applyGorefestModifierX2(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Gorefest") && hasX2) {
    return applyGorefestModifierPart2(hasX2);
  }
  return "";
}

export function applyMutationModifierX2(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Mutation") && hasX2) {
    return applyMutationModifierPart2(hasX2);
  }
  return "";
}

export function applySwearingModifierX2(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Swearing") && hasX2) {
    return applySwearingModifierPart2(hasX2);
  }
  return "";
}

export function applyGoopyModifierX2(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Goopy") && hasX2) {
    return applyGoopyModifierPart2(hasX2);
  }
  return "";
}

export function applyIntestineBombsModifierX2(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Intestine Bombs") && hasX2) {
    return applyIntestineBombsModifierPart2(hasX2);
  }
  return "";
}

export function applyFreshCutModifierX2(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Fresh Cut") && hasX2) {
    return applyFreshCutModifierPart2(hasX2);
  }
  return "";
}

export function applyWhatWeBeholdModifierX2(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("What We Behold") && hasX2) {
    return applyWhatWeBeholdModifierPart2(hasX2);
  }
  return "";
}

export function applyOppositeModifierX2(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Opposite") && hasX2) {
    return applyOppositeModifierPart2(hasX2);
  }
  return "";
}

export function applySchoolPlayModifierX2(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("School Play") && hasX2) {
    return applySchoolPlayModifierPart2(hasX2);
  }
  return "";
}

export function applyHelluvaModifierX2(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Helluva") && hasX2) {
    return applyHelluvaModifierPart2(hasX2);
  }
  return "";
}

export function applyMusicalModifierX2(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Musical") && hasX2) {
    return applyMusicalModifierPart2(hasX2);
  }
  return "";
}

export function applyGenderbenderModifierX2(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Genderbender") && hasX2) {
    return applyGenderbenderModifierPart2(hasX2);
  }
  return "";
}

export function applyAdamSandlerModifierX2(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Adam Sandler Movie") && hasX2) {
    return applyAdamSandlerModifierPart2(hasX2);
  }
  return "";
}

export function applyBadAIModifierX2(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Bad AI") && hasX2) {
    return applyBadAIModifierPart2(hasX2);
  }
  return "";
}

export function applyGrayWorldModifierX2(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Gray World") && hasX2) {
    return applyGrayWorldModifierPart2(hasX2);
  }
  return "";
}

export function applyOldTimesModifierX2(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Old Times") && hasX2) {
    return applyOldTimesModifierPart3(hasX2);
  }
  return "";
}

export function applyRustAwayModifierX2(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Rust Away") && hasX2) {
    return applyRustAwayModifierPart2(hasX2);
  }
  return "";
}

export function applyHeartbreakModifierX2(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Heartbreak (literally)") && hasX2) {
    return applyHeartbreakModifierPart2(hasX2);
  }
  return "";
}

export function applyAverageFanstoryModifierX2(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Average Fanstory") && hasX2) {
    return applyAverageFanstoryModifierPart2(hasX2);
  }
  return "";
}

export function applyImmortalsCurseModifierX2(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Immortals Curse") && hasX2) {
    return applyImmortalsCurseModifierPart2(hasX2);
  }
  return "";
}

export function applyCoconutMalldModifierX2(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("You Just Got Coconut Mall'd!") && hasX2) {
    return applyCoconutMalldModifierPart2(hasX2);
  }
  return "";
}

export function applyGlassPanelModifierX2(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Glass Panel") && hasX2) {
    return applyGlassPanelModifierPart2(hasX2);
  }
  return "";
}

export function applyRumbleModifierX2(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Rumble") && hasX2) {
    return applyRumbleModifierPart2(hasX2);
  }
  return "";
}