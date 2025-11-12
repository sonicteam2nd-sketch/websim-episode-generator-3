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

// Placeholder imports for Part 4 & 5 (for future use)
import {
// Future non-X2 functions from Part 4 go here
  applyBrokenUpModifier, // New Import
  applyBrutalAIModifier,
  applyBloodmoonModifier,
  applyDeadSilenceModifier,
  applyFURWAKCXModifier,
} from './modifierEffectsPart4.js';

import {
// Future non-X2 functions from Part 5 go here
  applyBoredSmashingModifier,
  applyChickenJockeyModifier, // Import new base modifier
  applySillySimonModifier,
  applyThatPartModifier,
  applySpringExperienceModifier,
  applyLoveIsWrongModifier,
  applyTyrannyModifier,
  apply19thCenturyModifier, // Import new base modifier
} from './modifierEffectsPart5.js';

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
  applyHow2BasicTreatmentModifierX2, // New Import
  applyWeatherConductModifierX2,
  applyChickenJockeyModifierX2, // Import new X2 modifier
} from './modifierEffectsPart3.js';

import {
  applyNoMagicModifier,
  applyPandemicModifier,
  applyHomeStuckModifier,
  applyBygoneGoldenBoyModifier,
  applyHitlistModifier,
  applyOrenVoorheesModifier,
  applyHijackedModifier,
  applyFlesheaterModifier,
  applyNauseaModifier,
} from './modifierEffectsPart6.js';

import {
  applyDustTunnerModifier,
  applyFamilyGuyCutawayModifier,
  applyHow2BasicTreatmentModifier,
  applyHiddenHopeModifier,
  applyWeatherConductModifier,
  applyWrongModifier, // New Import
  applyEpisodeBrudModifier, // New Import
  applyBloodshedModifier, // New Import
  applyUnescapableConsequencesModifier, // New Import
  applyPyromaniaModifier, // New Import
  applyOurStoryModifier, // New Import
  applyMysteriousPitModifier, // New Import
  applyMarketCrashModifier, // New Import
  applyHowUnfortunateModifier, // New Import
} from './modifierEffectsPart7.js';

import { modifiers } from './modifierList.js'; // Import the full modifier list

// Consolidate modifier application logic into a single object for clarity
const modifierApplicationMap = {
  // ModifierEffectsPart1
  "Gorefest": (sm, cc, ic, csd) => applyGorefestModifier(sm),
  "Mutation": (sm, cc, ic, csd) => applyMutationModifier(sm),
  "Swearing": (sm, cc, ic, csd) => applySwearingModifier(sm),
  "Goopy": (sm, cc, ic, csd) => applyGoopyModifier(sm),
  "Intestine Bombs": (sm, cc, ic, csd) => applyIntestineBombsModifier(sm),
  "Fresh Cut": (sm, cc, ic, csd) => applyFreshCutModifier(sm),
  "Mortuus Vivus": (sm, cc, ic, csd) => applyMortuusVivusModifier(sm, cc),
  "Oops": (sm, cc, ic, csd) => applyOopsModifier(sm, cc, ic),
  "What We Behold": (sm, cc, ic, csd) => applyWhatWeBeholdModifier(sm),
  "Opposite": (sm, cc, ic, csd) => applyOppositeModifier(sm),
  "School Play": (sm, cc, ic, csd) => applySchoolPlayModifier(sm, cc, ic),
  "Helluva": (sm, cc, ic, csd) => applyHelluvaModifier(sm),
  "Musical": (sm, cc, ic, csd) => applyMusicalModifier(sm),
  "Genderbender": (sm, cc, ic, csd) => applyGenderbenderModifier(sm),
  "Soft Wenda": (sm, cc, ic, csd) => applySoftWendaModifier(sm, cc),
  "Lazy Tunner": (sm, cc, ic, csd) => applyLazyTunnerModifier(sm, cc),
  "Adam Sandler Movie": (sm, cc, ic, csd) => applyAdamSandlerModifier(sm),
  "Bad AI": (sm, cc, ic, csd) => applyBadAIModifier(sm),
  "Gray World": (sm, cc, ic, csd) => applyGrayWorldModifier(sm, csd),
  "Straight to the point": (sm, cc, ic, csd) => applyStraightToThePointModifier(sm),
  "Old Times": (sm, cc, ic, csd) => applyOldTimesModifier(sm),

  // ModifierEffectsPart2
  "Rust Away": (sm, cc, ic, csd) => applyRustAwayModifier(sm, cc),
  "Heartbreak (literally)": (sm, cc, ic, csd) => applyHeartbreakModifier(sm),
  "Average Fanstory": (sm, cc, ic, csd) => applyAverageFanstoryModifier(sm),
  "Radder": (sm, cc, ic, csd) => applyRadderModifier(sm),
  "Immortals Curse": (sm, cc, ic, csd) => applyImmortalsCurseModifier(sm),
  "You Just Got Coconut Mall'd!": (sm, cc, ic, csd) => applyCoconutMalldModifier(sm),
  "Glass Panel": (sm, cc, ic, csd) => applyGlassPanelModifier(sm),
  "Rumble": (sm, cc, ic, csd) => applyRumbleModifier(sm),
  "Pinkiwave": (sm, cc, ic, csd) => applyPinkiwaveModifier(sm, cc),
  "Behind The Scenes": (sm, cc, ic, csd) => applyBehindTheScenesModifier(sm),
  "Grossout": (sm, cc, ic, csd) => applyGrossoutModifier(sm),
  "Kings Chariot": (sm, cc, ic, csd) => applyKingsChariotModifier(sm),
  "One by one": (sm, cc, ic, csd) => applyOneByOneModifier(sm, cc),
  "Deaths Greeting": (sm, cc, ic, csd) => applyDeathsGreetingModifier(sm),

  // Modifiers from Part 4
  "Broken Up": (sm, cc, ic, csd) => applyBrokenUpModifier(sm),
  "Brutal AI": (sm, cc, ic, csd) => applyBrutalAIModifier(sm),
  "Bloodmoon": (sm, cc, ic, csd) => applyBloodmoonModifier(sm),
  "Dead Silence": (sm, cc, ic, csd) => applyDeadSilenceModifier(sm),
  "FURWAKCX": (sm, cc, ic, csd) => applyFURWAKCXModifier(sm),

  // Modifiers from Part 5
  "Bored Smashing": (sm, cc, ic, csd) => applyBoredSmashingModifier(sm),
  "CHICKEN JOCKEY!": (sm, cc, ic, csd) => applyChickenJockeyModifier(sm), 
  "Silly Simon!": (sm, cc, ic, csd) => applySillySimonModifier(sm, cc),
  "That Part": (sm, cc, ic, csd) => applyThatPartModifier(sm),
  "The Spring Experience": (sm, cc, ic, csd) => applySpringExperienceModifier(sm, cc, ic),
  "Love Is In The Air? Wrong!": (sm, cc, ic, csd) => applyLoveIsWrongModifier(sm),
  "Tyranny": (sm, cc, ic, csd) => applyTyrannyModifier(sm, cc, ic),
  "19th Century": (sm, cc, ic, csd) => apply19thCenturyModifier(sm),

  // Modifiers from Part 6
  "No Magic": (sm, cc, ic, csd) => applyNoMagicModifier(sm),
  "Pandemic": (sm, cc, ic, csd) => applyPandemicModifier(sm),
  "Me When The Home Is Infact Stuck": (sm, cc, ic, csd) => applyHomeStuckModifier(sm),
  "Bygone Golden Boy": (sm, cc, ic, csd) => applyBygoneGoldenBoyModifier(sm, cc),
  "Hitlist": (sm, cc, ic, csd) => applyHitlistModifier(sm, cc, ic),
  "Oren Voorhees": (sm, cc, ic, csd) => applyOrenVoorheesModifier(sm, cc),
  "Hijacked": (sm, cc, ic, csd) => applyHijackedModifier(sm),
  "Flesheater": (sm, cc, ic, csd) => applyFlesheaterModifier(sm),
  "Nausea": (sm, cc, ic, csd) => applyNauseaModifier(sm),

  // Modifiers from Part 7
  "DustTunner": (sm, cc, ic, csd) => applyDustTunnerModifier(sm, cc),
  "Remember The Time That...": (sm, cc, ic, csd) => applyFamilyGuyCutawayModifier(sm),
  "How2Basic Treatment": (sm, cc, ic, csd) => applyHow2BasicTreatmentModifier(sm),
  "▇▇▇▇▇▇▇▇": (sm, cc, ic, csd) => applyHiddenHopeModifier(sm), 
  "Weather Conduct": (sm, cc, ic, csd) => applyWeatherConductModifier(sm),
  "WRONG!": (sm, cc, ic, csd) => applyWrongModifier(sm), // New Modifier
  "Episode Brud": (sm, cc, ic, csd) => applyEpisodeBrudModifier(sm), // New Modifier
  "BLOODSHED": (sm, cc, ic, csd) => applyBloodshedModifier(sm), // New Modifier
  "Unescapable Consequences": (sm, cc, ic, csd) => applyUnescapableConsequencesModifier(sm), // New Modifier
  "Pyromania": (sm, cc, ic, csd) => applyPyromaniaModifier(sm), // New Modifier
  "Our Story": (sm, cc, ic, csd) => applyOurStoryModifier(sm), // New Modifier
  "Mysterious pit in the middle of town": (sm, cc, ic, csd) => applyMysteriousPitModifier(sm), // New Modifier
  "Market Crash": (sm, cc, ic, csd) => applyMarketCrashModifier(sm), // New Modifier
  "How Unfortunate": (sm, cc, ic, csd) => applyHowUnfortunateModifier(sm), // The actual instruction is generated here.

  // X2 Modifiers
  "GorefestX2": (sm, cc, ic, csd, x2) => applyGorefestModifierX2(sm, x2),
  "MutationX2": (sm, cc, ic, csd, x2) => applyMutationModifierX2(sm, x2),
  "SwearingX2": (sm, cc, ic, csd, x2) => applySwearingModifierX2(sm, x2),
  "GoopyX2": (sm, cc, ic, csd, x2) => applyGoopyModifierX2(sm, x2),
  "Intestine BombsX2": (sm, cc, ic, csd, x2) => applyIntestineBombsModifierX2(sm, x2),
  "Fresh CutX2": (sm, cc, ic, csd, x2) => applyFreshCutModifierX2(sm, x2),
  "What We BeholdX2": (sm, cc, ic, csd, x2) => applyWhatWeBeholdModifierX2(sm, x2),
  "OppositeX2": (sm, cc, ic, csd, x2) => applyOppositeModifierX2(sm, x2),
  "School PlayX2": (sm, cc, ic, csd, x2) => applySchoolPlayModifierX2(sm, x2),
  "HelluvaX2": (sm, cc, ic, csd, x2) => applyHelluvaModifierX2(sm, x2),
  "MusicalX2": (sm, cc, ic, csd, x2) => applyMusicalModifierX2(sm, x2),
  "GenderbenderX2": (sm, cc, ic, csd, x2) => applyGenderbenderModifierX2(sm, x2),
  "Adam Sandler MovieX2": (sm, cc, ic, csd, x2) => applyAdamSandlerModifierX2(sm, x2),
  "Bad AIX2": (sm, cc, ic, csd, x2) => applyBadAIModifierX2(sm, x2),
  "Gray WorldX2": (sm, cc, ic, csd, x2) => applyGrayWorldModifierX2(sm, x2),
  "Old TimesX2": (sm, cc, ic, csd, x2) => applyOldTimesModifierX2(sm, x2),
  "Rust AwayX2": (sm, cc, ic, csd, x2) => applyRustAwayModifierX2(sm, x2),
  "Heartbreak (literally)X2": (sm, cc, ic, csd, x2) => applyHeartbreakModifierX2(sm, x2),
  "Average FanstoryX2": (sm, cc, ic, csd, x2) => applyAverageFanstoryModifierX2(sm, x2),
  "Immortals CurseX2": (sm, cc, ic, csd, x2) => applyImmortalsCurseModifierX2(sm, x2),
  "You Just Got Coconut Mall'd!X2": (sm, cc, ic, csd, x2) => applyCoconutMalldModifierX2(sm, x2),
  "Glass PanelX2": (sm, cc, ic, csd, x2) => applyGlassPanelModifierX2(sm, x2),
  "RumbleX2": (sm, cc, ic, csd, x2) => applyRumbleModifierX2(sm, x2),
  "Kings ChariotX2": (sm, cc, ic, csd, x2) => applyKingsChariotModifierX2(sm, x2),
  "GrossoutX2": (sm, cc, ic, csd, x2) => applyGrossoutModifierX2(sm, x2),
  "Behind The ScenesX2": (sm, cc, ic, csd, x2) => applyBehindTheScenesModifierX2(sm, x2),
  "Deaths GreetingX2": (sm, cc, ic, csd, x2) => applyDeathsGreetingModifierX2(sm, x2),
  "How2Basic TreatmentX2": (sm, cc, ic, csd, x2) => applyHow2BasicTreatmentModifierX2(sm, x2), // New X2 modifier
  "Weather ConductX2": (sm, cc, ic, csd, x2) => applyWeatherConductModifierX2(sm, x2), // New X2 modifier
  "CHICKEN JOCKEY!X2": (sm, cc, ic, csd, x2) => applyChickenJockeyModifierX2(sm, x2), // New X2 modifier
};

export function getModifierInstructions(selectedModifiers, checkedCharacters, selectedCharactersData, werewolfCharacterName, inanimateCharacters) {
  
  // --- Start of How Unfortunate Logic ---
  let tempSelectedModifiers = [...selectedModifiers];
  
  if (tempSelectedModifiers.includes("How Unfortunate")) {
    const HIDDEN_HOPE_UNLOCK_KEY = 'hiddenHopeUnlocked';
    // Access localStorage directly as this runs in the browser environment
    const isHiddenHopeUnlocked = localStorage.getItem(HIDDEN_HOPE_UNLOCK_KEY) === 'true';
    
    // Define modifiers to exclude from the random pool
    const excludedIds = new Set(tempSelectedModifiers);
    excludedIds.add('x2'); 
    
    // Character-specific or Meta modifiers that shouldn't be randomly activated to avoid validation/logic errors
    const excludedForRandom = new Set([
        "Crazed Gunman", "Soft Wenda", "Lazy Tunner", "Mortuus Vivus", "De-Slangified", 
        "Oops", "Rust Away", "Radder", "Pinkiwave", "One by one", "FURWAKCX", 
        "Silly Simon!", "Bygone Golden Boy", "Oren Voorhees", "Broken Up", "DustTunner", 
        "Episode Brud", "Were-trouble", "How Unfortunate", 
        // Also exclude modifiers handled in the special custom logic block (to avoid potential confusion)
        "Twist Ending", "Bizarre", "Ruthless AI", "Me When The Home Is Infact Stuck",
    ]);

    let availableModifiers = modifiers
        .filter(mod => {
            const isSelected = excludedIds.has(mod.name);
            const isExcluded = excludedForRandom.has(mod.name);
            const isHiddenAndLocked = (mod.id === 'modifier-hidden-hope' && !isHiddenHopeUnlocked);
            return !isSelected && !isExcluded && !isHiddenAndLocked;
        })
        .map(mod => mod.name);

    if (availableModifiers.length > 0) {
      const randomIndex = Math.floor(Math.random() * availableModifiers.length);
      const randomlyActivatedModifier = availableModifiers[randomIndex];
      
      // Inject the random modifier into the temporary list for instruction generation
      tempSelectedModifiers.push(randomlyActivatedModifier);
      
      // Use a special marker in the list to identify it later when applying the How Unfortunate instruction
      tempSelectedModifiers.push(`RANDOM_MODIFIER_${randomlyActivatedModifier}`);
    }
  }
  
  const finalSelectedModifiers = tempSelectedModifiers;
  // --- End of How Unfortunate Logic ---
  
  
  let modifierInstructions = "";

  const hasX2 = finalSelectedModifiers.includes("x2");

  // Handle character-specific modifiers directly first, as they often have custom text or conditions
  if (finalSelectedModifiers.includes("Crazed Gunman") && checkedCharacters.includes("Tunner")) {
    modifierInstructions += " Tunner should go completely insane and shoot wildly at anything, acting very unlike his usual character.";
  }
  if (finalSelectedModifiers.includes("Were-trouble")) {
    if (werewolfCharacterName) {
      modifierInstructions += ` One of the selected characters, specifically ${werewolfCharacterName}, is a werewolf. During the day, they have a visible bite mark. At night, they transform into a dangerous werewolf that can infect others by biting them, turning them into werewolves as well. Integrate this transformation and potential infection into the plot.`;
    } else {
      modifierInstructions += ` The 'Were-trouble' effect is selected, but no suitable werewolf character was chosen. This effect will be ignored.`;
    }
  }

  // General modifiers with custom phrasing (not simple append) that don't have an X2 version
  // These are handled separately as their logic is more complex or doesn't fit the X2 pattern.
  // Importantly, these are modifiers that DO NOT have an X2 version defined in modifierEffectsPart3.js
  if (finalSelectedModifiers.includes("Twist Ending")) {
    modifierInstructions += " The script should also incorporate: a surprising and unexpected conclusion.";
  }
  if (finalSelectedModifiers.includes("Bizarre")) {
    modifierInstructions += " The script should also incorporate: styled like an episode of JoJo's Bizarre Adventure, including dramatic poses, intense reactions, unique dialogue pacing, and over-the-top events, while still keeping the core plot.";
  }
  if (finalSelectedModifiers.includes("Ruthless AI")) {
    modifierInstructions += " The script should also incorporate: a darker, more violent, and unpredictable tone, allowing for harsher plot points or character actions than usual.";
  }
  if (finalSelectedModifiers.includes("Me When The Home Is Infact Stuck")) {
    modifierInstructions += " The script should also incorporate: styled like a Homestuck 'Pesterlog' or 'Chit-chat' log. Dialogue should be formatted as [CHARACTER NAME]: [Text color-coded by character]. Actions and descriptions should be provided in parentheses or asterisks, similar to typical Homestuck narration. Use quirky typing quirks for each character if applicable, and maintain a webcomic-like, somewhat meta tone. Characters should refer to 'the game' or 'the session' implying a game-like setting, and use common Homestuck terms like 'Strife', 'Grists', 'Captchalogue', 'Alchemize' naturally. The story should involve puzzles, gaining abilities, and interacting through chat logs.";
  }

  // Iterate through all possible base modifiers (by extracting base names from the map keys)
  const baseModifierNames = new Set(Object.keys(modifierApplicationMap).map(name => name.replace("X2", "")));
  
  // Array to store instructions for random modifier and How Unfortunate itself
  let randomAndUnfortunateInstructions = [];

  for (const baseModifierName of baseModifierNames) {
    if (baseModifierName === "Twist Ending" || baseModifierName === "Bizarre" || baseModifierName === "Ruthless AI" || baseModifierName === "Me When The Home Is Infact Stuck" || baseModifierName === "Crazed Gunman" || baseModifierName === "Were-trouble") {
        // These are handled above or have specific conditions.
        continue;
    }

    const hasBaseModifier = finalSelectedModifiers.includes(baseModifierName) || finalSelectedModifiers.includes(`RANDOM_MODIFIER_${baseModifierName}`);
    const hasX2Version = hasX2 && finalSelectedModifiers.includes(baseModifierName);
    const isRandomlyActivated = finalSelectedModifiers.includes(`RANDOM_MODIFIER_${baseModifierName}`);
    const isHowUnfortunate = baseModifierName === "How Unfortunate";

    if (!hasBaseModifier && !hasX2Version && !isHowUnfortunate) {
        continue;
    }

    let instruction = '';

    if (hasX2Version && modifierApplicationMap[`${baseModifierName}X2`]) {
      instruction = modifierApplicationMap[`${baseModifierName}X2`](finalSelectedModifiers, checkedCharacters, inanimateCharacters, selectedCharactersData, hasX2);
    } else if (hasBaseModifier && modifierApplicationMap[baseModifierName]) {
      instruction = modifierApplicationMap[baseModifierName](finalSelectedModifiers, checkedCharacters, inanimateCharacters, selectedCharactersData);
    }

    if (instruction) {
      if (isHowUnfortunate || isRandomlyActivated) {
          randomAndUnfortunateInstructions.push(instruction);
      } else {
          // Normal modifier instruction
          modifierInstructions += instruction;
      }
    }
  }

  // Append the How Unfortunate instruction block last, if present
  if (randomAndUnfortunateInstructions.length > 0) {
      modifierInstructions += randomAndUnfortunateInstructions.join('');
  }


  return modifierInstructions;
}