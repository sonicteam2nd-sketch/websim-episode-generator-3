import {
  applyGorefestModifier,
  applyMutationModifier,
  applySwearingModifier,
  applyGoopyModifier,
  applyIntestineBombsModifier,
  applyFreshCutModifier,
  applyMortuusVivusModifier,
  applyOopsModifier,
  applyWhatWeBeholdModifier,
  applyOppositeModifier,
  applySchoolPlayModifier,
  applyHelluvaModifier,
  applyMusicalModifier,
  applyGenderbenderModifier,
  applySoftWendaModifier,
  applyLazyTunnerModifier,
  applyAdamSandlerModifier,
  applyBadAIModifier,
  applyGrayWorldModifier,
  applyStraightToThePointModifier,
  applyOldTimesModifier,
} from './modifierEffectsPart1.js';

import {
  applyRustAwayModifier,
  applyHeartbreakModifier,
  applyAverageFanstoryModifier,
  applyRadderModifier,
  applyImmortalsCurseModifier,
  applyCoconutMalldModifier,
  applyGlassPanelModifier,
  applyRumbleModifier,
  applyPinkiwaveModifier,
  applyBehindTheScenesModifier,
  applyGrossoutModifier,
  applyKingsChariotModifier,
  applyOneByOneModifier,
  applyDeathsGreetingModifier,
} from './modifierEffectsPart2.js';

import {
  applyGorefestModifierX2,
  applyMutationModifierX2,
  applySwearingModifierX2,
  applyGoopyModifierX2,
  applyIntestineBombsModifierX2,
  applyFreshCutModifierX2,
  applyWhatWeBeholdModifierX2,
  applyOppositeModifierX2,
  applySchoolPlayModifierX2,
  applyHelluvaModifierX2,
  applyMusicalModifierX2,
  applyGenderbenderModifierX2,
  applyAdamSandlerModifierX2,
  applyBadAIModifierX2,
  applyGrayWorldModifierX2,
  applyOldTimesModifierX2,
  applyRustAwayModifierX2,
  applyHeartbreakModifierX2,
  applyAverageFanstoryModifierX2,
  applyImmortalsCurseModifierX2,
  applyCoconutMalldModifierX2,
  applyGlassPanelModifierX2,
  applyRumbleModifierX2,
  applyKingsChariotModifierX2,
  applyGrossoutModifierX2,
  applyBehindTheScenesModifierX2,
  applyDeathsGreetingModifierX2,
} from './modifierEffectsPart3.js';

import { 
  applyBrutalAIModifier, 
  applyBloodmoonModifier, 
  applyDeadSilenceModifier, 
  applyFURWAKCXModifier, 
  applySillySimonModifier, 
  applyThatPartModifier,
  applySpringExperienceModifier,
  applyLoveIsWrongModifier,
  applyTyrannyModifier,
  applyNoMagicModifier,
  applyPandemicModifier,
  applyHomeStuckModifier,
  applyBygoneGoldenBoyModifier,
  applyHitlistModifier,
  applyOrenVoorheesModifier,
  applyHijackedModifier,
  applyFlesheaterModifier,
  applyNauseaModifier
} from './modifierEffectsPartX.js';

export function getModifierInstructions(selectedModifiers, checkedCharacters, selectedCharactersData, werewolfCharacterName, inanimateCharacters) {
    let modifierInstructions = "";

    // Determine active modifiers using their helper functions
    const hasHelluva = selectedModifiers.includes("Helluva");
    const hasSchoolPlay = selectedModifiers.includes("School Play");
    const hasSwearing = selectedModifiers.includes("Swearing");
    const hasGoopy = selectedModifiers.includes("Goopy");
    const hasMutation = selectedModifiers.includes("Mutation");
    const hasMusical = selectedModifiers.includes("Musical");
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
    const hasDeSlangified = selectedModifiers.includes("De-Slangified");
    const hasOops = selectedModifiers.includes("Oops");
    const hasWhatWeBehold = selectedModifiers.includes("What We Behold");
    const hasX2 = selectedModifiers.includes("x2");
    const hasStraightToThePoint = selectedModifiers.includes("Straight to the point");
    const hasOldTimes = selectedModifiers.includes("Old Times");
    const hasRustAway = selectedModifiers.includes("Rust Away");
    const hasHeartbreak = selectedModifiers.includes("Heartbreak (literally)");
    const hasAverageFanstory = selectedModifiers.includes("Average Fanstory");
    const hasRadder = selectedModifiers.includes("Radder");
    const hasImmortalsCurse = selectedModifiers.includes("Immortals Curse");
    const hasCoconutMalld = selectedModifiers.includes("You Just Got Coconut Mall'd!");
    const hasGlassPanel = selectedModifiers.includes("Glass Panel");
    const hasRumble = selectedModifiers.includes("Rumble");
    const hasPinkiwave = selectedModifiers.includes("Pinkiwave");
    const hasBehindTheScenes = selectedModifiers.includes("Behind The Scenes");
    const hasGrossout = selectedModifiers.includes("Grossout");
    const hasKingsChariot = selectedModifiers.includes("Kings Chariot");
    const hasOneByOne = selectedModifiers.includes("One by one");
    const hasDeathsGreeting = selectedModifiers.includes("Deaths Greeting");
    const hasBrutalAI = selectedModifiers.includes("Brutal AI");
    const hasBloodmoon = selectedModifiers.includes("Bloodmoon");
    const hasDeadSilence = selectedModifiers.includes("Dead Silence");
    const hasFURWAKCX = selectedModifiers.includes("FURWAKCX");
    const hasSillySimon = selectedModifiers.includes("Silly Simon!");
    const hasThatPart = selectedModifiers.includes("That Part");
    const hasSpringExperience = selectedModifiers.includes("The Spring Experience");
    const hasLoveIsWrong = selectedModifiers.includes("Love Is In The Air? Wrong!");
    const hasTyranny = selectedModifiers.includes("Tyranny");
    const hasNoMagic = selectedModifiers.includes("No Magic");
    const hasPandemic = selectedModifiers.includes("Pandemic");
    const hasHomeStuck = selectedModifiers.includes("Me When The Home Is Infact Stuck");
    const hasBygoneGoldenBoy = selectedModifiers.includes("Bygone Golden Boy");
    const hasHitlist = selectedModifiers.includes("Hitlist");
    const hasOrenVoorhees = selectedModifiers.includes("Oren Voorhees");
    const hasHijacked = selectedModifiers.includes("Hijacked");
    const hasFlesheater = selectedModifiers.includes("Flesheater");
    const hasNausea = selectedModifiers.includes("Nausea");

    // Apply character-specific modifier instructions
    if (hasCrazedGunman && checkedCharacters.includes("Tunner")) {
        modifierInstructions += " Tunner should go completely insane and shoot wildly at anything, acting very unlike his usual character.";
    }
    if (hasWereTrouble && werewolfCharacterName) {
        modifierInstructions += ` One of the selected characters, specifically ${werewolfCharacterName}, is a werewolf. During the day, they have a visible bite mark. At night, they transform into a dangerous werewolf that can infect others by biting them, turning them into werewolves as well. Integrate this transformation and potential infection into the plot.`;
    } else if (hasWereTrouble && !werewolfCharacterName) {
        modifierInstructions += ` The 'Were-trouble' effect is selected, but no suitable werewolf character was chosen. This effect will be ignored.`;
    }
    if (hasRadder && checkedCharacters.includes("Raddy")) {
        modifierInstructions += " Raddy will get progressively angrier and angrier as the script goes on, eventually getting so angry that he freaks out and potentially causes trouble for other characters.";
    }
    if (hasOneByOne && checkedCharacters.includes("Wenda")) {
        modifierInstructions += ` Wenda will kill every other selected character, one by one, in no particular order. She cannot be defeated or stopped. This should be a major plot point or the central conflict.`;
    }
    // New modifier instruction: FURWAKCX
    if (hasFURWAKCX && checkedCharacters.includes("OWAKCX")) {
      modifierInstructions += " OWAKCX will spend the entire script making a fursona. This involves him constantly drawing, sketching, and refining his fursona design, excitedly talking about it or showing progress to other characters who might be confused or react humorously. At the very end of the script, OWAKCX will proudly reveal his finished fursona to everyone. Describe the fursona in detail and the reactions of the characters to it.";
    }
    // New modifier instruction: Silly Simon!
    if (hasSillySimon && checkedCharacters.includes("Simon")) {
      modifierInstructions += applySillySimonModifier(selectedModifiers, checkedCharacters);
    }
    // New modifier instruction: The Spring Experience
    if (hasSpringExperience) {
      modifierInstructions += applySpringExperienceModifier(selectedModifiers, checkedCharacters, inanimateCharacters);
    }
    // New modifier instruction: Love Is In The Air? Wrong!
    if (hasLoveIsWrong) {
      modifierInstructions += applyLoveIsWrongModifier(selectedModifiers);
    }
    // New modifier instruction: Tyranny
    if (hasTyranny) {
      modifierInstructions += applyTyrannyModifier(selectedModifiers, checkedCharacters, inanimateCharacters);
    }
    // New modifier instruction: Bygone Golden Boy
    if (hasBygoneGoldenBoy && checkedCharacters.includes("Garnold")) {
      modifierInstructions += applyBygoneGoldenBoyModifier(selectedModifiers, checkedCharacters);
    }
    // New modifier instruction: Hitlist
    if (hasHitlist) {
      modifierInstructions += applyHitlistModifier(selectedModifiers, checkedCharacters, inanimateCharacters);
    }
    // New modifier instruction: Oren Voorhees
    if (hasOrenVoorhees && checkedCharacters.includes("Oren")) {
      modifierInstructions += applyOrenVoorheesModifier(selectedModifiers, checkedCharacters);
    } else if (hasOrenVoorhees && !checkedCharacters.includes("Oren")) {
      modifierInstructions += ` The 'Oren Voorhees' modifier is selected, but Oren is not present. This effect will be ignored.`;
    }
    // New modifier instruction: Hijacked
    if (hasHijacked) {
      modifierInstructions += applyHijackedModifier(selectedModifiers);
    }

    const generalModifiers = [];
    if (selectedModifiers.includes("Twist Ending")) {
        generalModifiers.push("a surprising and unexpected conclusion");
    }
    if (selectedModifiers.includes("Bizarre")) {
        generalModifiers.push("styled like an episode of JoJo's Bizarre Adventure, including dramatic poses, intense reactions, unique dialogue pacing, and over-the-top events, while still keeping the core plot");
    }
    if (selectedModifiers.includes("Ruthless AI")) {
        generalModifiers.push("a darker, more violent, and unpredictable tone, allowing for harsher plot points or character actions than usual");
    }
    // New modifier instruction for Homestuck:
    if (hasHomeStuck) {
      generalModifiers.push("styled like a Homestuck 'Pesterlog' or 'Chit-chat' log. Dialogue should be formatted as [CHARACTER NAME]: [Text color-coded by character]. Actions and descriptions should be provided in parentheses or asterisks, similar to typical Homestuck narration. Use quirky typing quirks for each character if applicable, and maintain a webcomic-like, somewhat meta tone. Characters should refer to 'the game' or 'the session' implying a game-like setting, and use common Homestuck terms like 'Strife', 'Grists', 'Captchalogue', 'Alchemize' naturally. The story should involve puzzles, gaining abilities, and interacting through chat logs.");
    }

    if (generalModifiers.length > 0) {
        modifierInstructions += ` The script should also incorporate: ${generalModifiers.join(', ')}.`;
    }

    // Apply regular modifier instructions
    modifierInstructions += applyGorefestModifier(selectedModifiers);
    modifierInstructions += applyMutationModifier(selectedModifiers);
    modifierInstructions += applySwearingModifier(selectedModifiers);
    modifierInstructions += applyGoopyModifier(selectedModifiers);
    modifierInstructions += applyIntestineBombsModifier(selectedModifiers);
    modifierInstructions += applyFreshCutModifier(selectedModifiers);
    modifierInstructions += applyMortuusVivusModifier(selectedModifiers, checkedCharacters);
    modifierInstructions += applyOopsModifier(selectedModifiers, checkedCharacters, inanimateCharacters);
    modifierInstructions += applyWhatWeBeholdModifier(selectedModifiers);
    modifierInstructions += applyOppositeModifier(selectedModifiers);
    modifierInstructions += applySchoolPlayModifier(selectedModifiers, checkedCharacters, inanimateCharacters);
    modifierInstructions += applyHelluvaModifier(selectedModifiers);
    modifierInstructions += applyMusicalModifier(selectedModifiers);
    modifierInstructions += applyGenderbenderModifier(selectedModifiers);
    modifierInstructions += applySoftWendaModifier(selectedModifiers, checkedCharacters);
    modifierInstructions += applyLazyTunnerModifier(selectedModifiers, checkedCharacters);
    modifierInstructions += applyAdamSandlerModifier(selectedModifiers);
    modifierInstructions += applyBadAIModifier(selectedModifiers);
    modifierInstructions += applyGrayWorldModifier(selectedModifiers, selectedCharactersData);
    modifierInstructions += applyStraightToThePointModifier(selectedModifiers);
    modifierInstructions += applyOldTimesModifier(selectedModifiers);
    modifierInstructions += applyRustAwayModifier(selectedModifiers, checkedCharacters);
    modifierInstructions += applyHeartbreakModifier(selectedModifiers);
    modifierInstructions += applyAverageFanstoryModifier(selectedModifiers);
    modifierInstructions += applyRadderModifier(selectedModifiers);
    modifierInstructions += applyImmortalsCurseModifier(selectedModifiers);
    modifierInstructions += applyCoconutMalldModifier(selectedModifiers);
    modifierInstructions += applyGlassPanelModifier(selectedModifiers);
    modifierInstructions += applyRumbleModifier(selectedModifiers);
    modifierInstructions += applyPinkiwaveModifier(selectedModifiers, checkedCharacters);
    modifierInstructions += applyBehindTheScenesModifier(selectedModifiers);
    modifierInstructions += applyGrossoutModifier(selectedModifiers);
    modifierInstructions += applyKingsChariotModifier(selectedModifiers);
    modifierInstructions += applyOneByOneModifier(selectedModifiers, checkedCharacters);
    modifierInstructions += applyDeathsGreetingModifier(selectedModifiers);
    modifierInstructions += applyBrutalAIModifier(selectedModifiers);
    modifierInstructions += applyBloodmoonModifier(selectedModifiers);
    modifierInstructions += applyDeadSilenceModifier(selectedModifiers);
    modifierInstructions += applyThatPartModifier(selectedModifiers);
    modifierInstructions += applyNoMagicModifier(selectedModifiers);
    modifierInstructions += applyPandemicModifier(selectedModifiers);
    modifierInstructions += applyHomeStuckModifier(selectedModifiers);
    modifierInstructions += applyOrenVoorheesModifier(selectedModifiers, checkedCharacters);
    modifierInstructions += applyFlesheaterModifier(selectedModifiers);
    modifierInstructions += applyNauseaModifier(selectedModifiers);

    // Apply X2 modifier instructions if hasX2 is true
    if (hasX2) {
        modifierInstructions += applyGorefestModifierX2(selectedModifiers, hasX2);
        modifierInstructions += applyMutationModifierX2(selectedModifiers, hasX2);
        modifierInstructions += applySwearingModifierX2(selectedModifiers, hasX2);
        modifierInstructions += applyGoopyModifierX2(selectedModifiers, hasX2);
        modifierInstructions += applyIntestineBombsModifierX2(selectedModifiers, hasX2);
        modifierInstructions += applyFreshCutModifierX2(selectedModifiers, hasX2);
        modifierInstructions += applyWhatWeBeholdModifierX2(selectedModifiers, hasX2);
        modifierInstructions += applyOppositeModifierX2(selectedModifiers, hasX2);
        modifierInstructions += applySchoolPlayModifierX2(selectedModifiers, hasX2);
        modifierInstructions += applyHelluvaModifierX2(selectedModifiers, hasX2);
        modifierInstructions += applyMusicalModifierX2(selectedModifiers, hasX2);
        modifierInstructions += applyGenderbenderModifierX2(selectedModifiers, hasX2);
        modifierInstructions += applyAdamSandlerModifierX2(selectedModifiers, hasX2);
        modifierInstructions += applyBadAIModifierX2(selectedModifiers, hasX2);
        modifierInstructions += applyGrayWorldModifierX2(selectedModifiers, hasX2);
        modifierInstructions += applyOldTimesModifierX2(selectedModifiers, hasX2);
        modifierInstructions += applyRustAwayModifierX2(selectedModifiers, hasX2);
        modifierInstructions += applyHeartbreakModifierX2(selectedModifiers, hasX2);
        modifierInstructions += applyAverageFanstoryModifierX2(selectedModifiers, hasX2);
        modifierInstructions += applyImmortalsCurseModifierX2(selectedModifiers, hasX2);
        modifierInstructions += applyCoconutMalldModifierX2(selectedModifiers, hasX2);
        modifierInstructions += applyGlassPanelModifierX2(selectedModifiers, hasX2);
        modifierInstructions += applyRumbleModifierX2(selectedModifiers, hasX2);
        modifierInstructions += applyKingsChariotModifierX2(selectedModifiers, hasX2);
        modifierInstructions += applyGrossoutModifierX2(selectedModifiers, hasX2);
        modifierInstructions += applyBehindTheScenesModifierX2(selectedModifiers, hasX2);
        modifierInstructions += applyDeathsGreetingModifierX2(selectedModifiers, hasX2);
    }

    return modifierInstructions;
}