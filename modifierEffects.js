import { allCharacters } from './characterHandler.js';
import { modifiers } from './modifierList.js';

export function applyGorefestModifier(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Gorefest")) {
    let instruction = " The script MUST include significant blood, gore, character injury, torture, dismemberment, and explicit, brutal death. Do NOT shy away from depicting these scenes vividly and grotesquely. Characters can be seriously injured or killed in graphic ways.";
    if (hasX2) {
      instruction += " Emphasize extreme, hyper-realistic, and prolonged suffering and dismemberment. Ensure every death is agonizing and visually horrifying, with excessive amounts of blood and internal organs depicted. Make the violence truly repulsive and drawn-out for maximum impact.";
    }
    return instruction;
  }
  return "";
}

export function applyMutationModifier(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Mutation")) {
    let instruction = " The setting should be polluted or dangerous, potentially causing characters to mutate. These mutations can become worse or stay the same.";
    if (hasX2) {
      instruction += " Mutations should be grotesque, rapid, and debilitating, leading to immediate physical disfigurement and psychological horror for the affected characters. Describe the transformations in vivid, disturbing detail, potentially involving multiple stages of mutation.";
    }
    return instruction;
  }
  return "";
}

export function applySwearingModifier(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Swearing")) {
    let instruction = " All characters should use actual profanity and strong language frequently and persistently throughout the ENTIRE script. Do not censor the words or use alternative phrasing. Integrate swearing naturally and consistently into their dialogue and reactions, regardless of their usual personality.";
    if (hasX2) {
      instruction += " Characters should use an extreme, almost comical, amount of profanity. Every other word should be a swear, and they should invent new, bizarre combinations of insults. Make their language excessively crude and vulgar, regardless of the situation.";
    }
    return instruction;
  }
  return "";
}

export function applyGoopyModifier(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Goopy")) {
    let instruction = " The setting for the entire script MUST be the abandoned, dangerous, and biologically hazardous laboratory from the game CHANGED. The environment should be filled with various goo-like substances, latex creatures, and other unsettling scientific elements characteristic of that game. Characters can get infected and turn into these creatures if they step in the goo, are attacked by the creatures, or through various other methods of exposure to the hazardous environment. Describe the setting and atmosphere vividly to reflect this. Characters might encounter the latex creatures, and the plot should reflect the dangers and mystery of this specific laboratory, including the risk of transformation.";
    if (hasX2) {
      instruction += " The lab is overflowing with hostile goo and latex creatures. Transformations should be agonizing, incredibly detailed, and permanent, with characters rapidly losing their identity and consciousness. The environment is relentlessly dangerous, with almost no safe zones, and infection is nearly inevitable and extremely unpleasant.";
    }
    return instruction;
  }
  return "";
}

export function applyIntestineBombsModifier(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Intestine Bombs")) {
    let instruction = " Randomly and without apparent cause, a selected character should spontaneously explode into a highly graphic and gory mess. This should be a sudden, unexpected event with no build-up, and its effects on other characters should be depicted. This can happen multiple times.";
    if (hasX2) {
      instruction += " Characters explode into fountains of blood and viscera with extreme frequency, often affecting multiple characters at once in a chain reaction. The explosions are deafening, leaving behind repulsive, unrecognizable remains and coating the environment in gore.";
    }
    return instruction;
  }
  return "";
}

export function applyFreshCutModifier(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Fresh Cut")) {
    let instruction = " At the very end of the episode, a random selected character (who has hair or fur) will be completely shaved bald. Describe this event briefly in the final scene.";
    if (hasX2) {
      instruction += " The shaving should be done forcefully, perhaps painfully, and lead to an extremely humiliating and visually striking baldness, potentially including razor nicks or an allergic reaction. The character is left deeply traumatized by the experience, which affects their final dialogue.";
    }
    return instruction;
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

export function applyWhatWeBeholdModifier(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("What We Behold") && selectedModifiers.includes("Gorefest")) {
    let instruction = " All characters, regardless of their usual personality or relationships, become completely insane and want to brutally kill each other. They should act deranged, violent, and utterly consumed by homicidal urges towards their fellow characters. This must be the driving force of their actions and dialogue, leading to extreme violence and graphic deaths, as the 'Gorefest' modifier is also active.";
    if (hasX2) {
      instruction += " Their insanity is absolute and immediate, manifesting in grotesque, ritualistic violence. They don't just kill, they revel in systematic torture, dismemberment, and cannibalism. No character is safe from their relentless, creative sadism, and the entire scene descends into a chaotic, blood-soaked frenzy where even alliances turn into betrayals.";
    }
    return instruction;
  }
  return "";
}

export function applyOppositeModifier(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Opposite")) {
    let instruction = " Invert the personalities, typical behaviors, and relationships of all selected characters for this episode. For example, if a character is usually shy, make them outgoing; if they hate another character, make them friends, and vice versa. Apply this inversion consistently throughout the script.";
    if (hasX2) {
      instruction += " The inversions are extreme and constantly shifting, leading to highly unstable and unpredictable character behaviors. Relationships swing wildly between intense love and hate, and characters struggle to maintain any consistent identity, causing utter chaos and confusion.";
    }
    return instruction;
  }
  return "";
}

export function applySchoolPlayModifier(selectedModifiers, checkedCharacters, inanimateCharacters, hasX2) {
  if (selectedModifiers.includes("School Play")) {
    const selectedInanimateCharacters = checkedCharacters.filter(name => inanimateCharacters.has(name));
    let decorationInstruction = "";
    if (selectedInanimateCharacters.length > 0) {
      decorationInstruction = ` Note that the following selected characters are inanimate and should be treated as stage decorations or background elements in the school play, not as active characters with dialogue or movement: ${selectedInanimateCharacters.join(', ')}.`;
    }
    let instruction = ` Style the script like a script for a school play. This includes using simplified language, clear and sometimes overly-explicit stage directions (e.g., [Character Name] ENTERS LEFT, [Character Name] EXITS RIGHT), and basic scene changes. Keep the tone generally straightforward, like something children might perform. Scene descriptions should be simple and functional.${decorationInstruction}`;
    if (hasX2) {
      instruction += " The school play styling is exaggerated to an absurd degree. Stage directions are comically explicit and include awkward costume malfunctions, props falling apart, and characters frequently breaking character to acknowledge the audience or their 'actors.' Dialogue is extremely simplistic and repetitive, as if written by a very young child.";
    }
    return instruction;
  }
  return "";
}

export function applyHelluvaModifier(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Helluva")) {
    let instruction = " Style the script like an episode of Hazbin Hotel or Helluva Boss. This includes a comedic tone, potentially dark humor, irreverent situations, frequent, unfiltered, and strong swearing from ALL characters (regardless of their normal personality), and inappropriate jokes. Do not shy away from profanity; use it liberally and consistently from all characters throughout the ENTIRE script.";
    if (hasX2) {
      instruction += " The script is an over-the-top, non-stop barrage of explicit profanity, extremely crude humor, and deeply offensive jokes. Characters are constantly engaging in outrageous, morally depraved actions, with the tone being relentlessly irreverent and sacrilegious to the point of being shocking.";
    }
    return instruction;
  }
  return "";
}

export function applyMusicalModifier(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Musical")) {
    let instruction = " Characters may spontaneously break into song or musical numbers during the script. These musical numbers should be KINDA LENGTHY, containing multiple verses and a chorus, and should advance the plot or reveal character emotions significantly.";
    if (hasX2) {
      instruction += " The musical numbers are elaborate, exceptionally long, and frequent, resembling full-blown Broadway productions. Characters burst into song at every opportunity, sometimes mid-sentence, with complex choreography implied and lyrics that become increasingly convoluted or self-referential.";
    }
    return instruction;
  }
  return "";
}

export function applyGenderbenderModifier(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Genderbender")) {
    let instruction = " For all selected characters, swap their apparent gender. If a character is typically male, portray them as female, and vice versa. For characters with unspecified or ambiguous genders (e.g., 'it/its' or 'they/them' pronouns), keep their gender identity the same but make their mannerisms, speech, or appearance slightly more feminine. Ensure this gender swap affects their interactions and dialogue appropriately without changing their core personality or relationships, unless implied by the gender swap itself (e.g., a typically masculine character acting more feminine, or a feminine character acting more masculine after the swap).";
    if (hasX2) {
      instruction += " The gender swaps are extreme and visually apparent, possibly leading to exaggerated physical traits of the new gender. Characters might struggle immensely with their new identities, leading to identity crises, comedic misunderstandings, or even bizarre transformations of their existing characteristics to fit their new gender in an over-the-top manner.";
    }
    return instruction;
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
    return " Tunner's personality is COMPLETELY disregarded from his description. Instead, he is a very lazy and irresponsible sheriff who usually sleeps, even when danger is present. He should be depicted as constantly napping or trying to avoid work, acting completely unlike a stereotypical sheriff.";
  }
  return "";
}

export function applyAdamSandlerModifier(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Adam Sandler Movie")) {
    let instruction = " The script will be styled like an Adam Sandler comedy movie. This means incorporating his typical brand of humor, which can include silly voices, exaggerated situations, juvenile jokes, and a generally lighthearted, sometimes absurd, tone. Characters might behave in comically awkward or over-the-top ways. Embrace the comedic elements and don't be afraid to make things a little ridiculous.";
    if (hasX2) {
      instruction += " The Adam Sandler style is cranked to eleven. Every character has a comically exaggerated voice, constantly makes cringe-worthy puns, and the plot is entirely driven by slapstick, nonsensical situations, and absurd deus ex machina resolutions. Expect frequent, outlandish cameos and a pervasive sense of juvenile humor that borders on the surreal.";
    }
    return instruction;
  }
  return "";
}

export function applyBadAIModifier(selectedModifiers, hasX2) {
  if (selectedModifiers.includes("Bad AI")) {
    let instruction = " The script should be intentionally poorly made, mimicking early generative AI outputs. This includes: repetitive dialogue, nonsensical plot points, awkward or stilted phrasing, lack of logical progression, abrupt scene changes, and general low quality in writing. Embrace mistakes and illogical elements in the narrative.";
    if (hasX2) {
      instruction += " The script should be *aggressively* bad. Dialogue is not just repetitive, but nonsensically so, looping in an endless echo chamber. Plot points contradict themselves within sentences, and character actions are utterly divorced from any internal logic or external reality. The script should be a masterclass in incoherent, broken, and frustratingly inept storytelling, filled with jarring non-sequiturs and complete disregard for narrative structure.";
    }
    return instruction;
  }
  return "";
}

export function applyGrayWorldModifier(selectedModifiers, selectedCharactersData, hasX2) {
  if (selectedModifiers.includes("Gray World")) {
    const grayCharacter = selectedCharactersData.find(char => char.name === "Gray");
    if (grayCharacter) {
      let instruction = ` Due to the 'Gray World' modifier, all selected characters adopt the personality of Gray: they are very unhappy, rarely smile, and are not depressed. Their existing relationships should be maintained but expressed through this subdued, unhappy demeanor.`;
      if (hasX2) {
        instruction += " All characters are plunged into an abyssal, unshakeable state of profound, but not depressed, unhappiness. Their expressions are permanently devoid of joy, their dialogue is monotone and filled with existential weariness, and every interaction, no matter how positive, is tinged with an inescapable sense of profound apathy and bleakness. They move and speak as if burdened by the weight of the universe, with no hope of ever finding a reason to smile.";
      }
      return instruction;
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