import {
  applyDustTunnerModifier, applyFamilyGuyCutawayModifier, applyHow2BasicTreatmentModifier,
  applyHiddenHopeModifier, applyWeatherConductModifier, applyWrongModifier,
  applyEpisodeBrudModifier, applyBloodshedModifier, applyUnescapableConsequencesModifier,
  applyPyromaniaModifier, applyOurStoryModifier, applyMysteriousPitModifier,
  applyMarketCrashModifier, applyHowUnfortunateModifier, applyFreshServingsOfSlopModifier,
  applyGraveMistakeModifier, applyJovialModifier, applyWhiteCoatModifier, 
  applyNeckIsRedModifier, applyHauntedModifier, applyImOutOfEggsModifier, applyGoodMorningModifier,
  applyGoodNightModifier, applyAwHuhModifier, applyWhatModifier,
  applyBloodshedGorefestCombinedModifier,
} from './modifierEffectsPart7.js';

import {
  applyHow2BasicTreatmentModifierX2, applyWeatherConductModifierX2, 
  applyChickenJockeyModifierX2, applyFreshServingsOfSlopModifierX2,
  applyGraveMistakeModifierX2, applyJovialModifierX2, applyWhiteCoatModifierX2, 
  applyNeckIsRedModifierX2, applyGoodMorningModifierX2, applyImOutOfEggsModifierX2, 
  applyGoodNightModifierX2,
} from './modifierEffectsX2Part2.js';

export const modifierApplicationMapPart3 = {
  // Modifiers from Part 7
  "DustTunner": (sm, cc, ic, csd) => applyDustTunnerModifier(sm, cc),
  "Remember The Time That...": (sm, cc, ic, csd) => applyFamilyGuyCutawayModifier(sm),
  "How2Basic Treatment": (sm, cc, ic, csd) => applyHow2BasicTreatmentModifier(sm),
  "▇▇▇▇▇▇▇▇": (sm, cc, ic, csd) => applyHiddenHopeModifier(sm), 
  "Weather Conduct": (sm, cc, ic, csd) => applyWeatherConductModifier(sm),
  "WRONG!": (sm, cc, ic, csd) => applyWrongModifier(sm), 
  "Episode Brud": (sm, cc, ic, csd) => applyEpisodeBrudModifier(sm),
  "BLOODSHED": (sm, cc, ic, csd) => applyBloodshedModifier(sm), 
  "Unescapable Consequences": (sm, cc, ic, csd) => applyUnescapableConsequencesModifier(sm), 
  "Pyromania": (sm, cc, ic, csd) => applyPyromaniaModifier(sm), 
  "Our Story": (sm, cc, ic, csd) => applyOurStoryModifier(sm), 
  "Mysterious Pit In The Middle Of Town": (sm, cc, ic, csd) => applyMysteriousPitModifier(sm), 
  "Market Crash": (sm, cc, ic, csd) => applyMarketCrashModifier(sm), 
  "How Unfortunate": (sm, cc, ic, csd) => applyHowUnfortunateModifier(sm),
  "So, So Unfortunate": (sm, cc, ic, csd) => applyHowUnfortunateModifier(sm),
  "Fresh Servings Of SLOP": (sm, cc, ic, csd) => applyFreshServingsOfSlopModifier(sm), 
  "Grave Mistake": (sm, cc, ic, csd) => applyGraveMistakeModifier(sm), 
  "Jovial": (sm, cc, ic, csd) => applyJovialModifier(sm), 
  "White Coat": (sm, cc, ic, csd) => applyWhiteCoatModifier(sm), 
  "Neck Is Red": (sm, cc, ic, csd) => applyNeckIsRedModifier(sm), 
  "Haunted": (sm, cc, ic, csd) => applyHauntedModifier(sm, cc), 
  "IM OUT OF EGGS": (sm, cc, ic, csd) => applyImOutOfEggsModifier(sm), 
  "Good Morning": (sm, cc, ic, csd) => applyGoodMorningModifier(sm),
  "Good Night": (sm, cc, ic, csd) => applyGoodNightModifier(sm),
  "Aw- HUH?!?": (sm, cc, ic, csd) => applyAwHuhModifier(sm),
  "What": (sm, cc, ic, csd) => applyWhatModifier(sm),

  // New combined modifier mapping
  "BloodshedGorefestCombined": (sm, cc, ic, csd) => applyBloodshedGorefestCombinedModifier(sm),

  // X2 Modifiers for Part 7 effects (from Part 3)
  "How2Basic TreatmentX2": (sm, cc, ic, csd, x2) => applyHow2BasicTreatmentModifierX2(sm, x2), 
  "Weather ConductX2": (sm, cc, ic, csd, x2) => applyWeatherConductModifierX2(sm, x2), 
  "CHICKEN JOCKEY!X2": (sm, cc, ic, csd, x2) => applyChickenJockeyModifierX2(sm, x2), 
  "Fresh Servings Of SLOPX2": (sm, cc, ic, csd, x2) => applyFreshServingsOfSlopModifierX2(sm, x2),
  "Grave MistakeX2": (sm, cc, ic, csd, x2) => applyGraveMistakeModifierX2(sm, x2),
  "JovialX2": (sm, cc, ic, csd, x2) => applyJovialModifierX2(sm, x2),
  "White CoatX2": (sm, cc, ic, csd, x2) => applyWhiteCoatModifierX2(sm, x2),
  "Neck Is RedX2": (sm, cc, ic, csd, x2) => applyNeckIsRedModifierX2(sm, x2),
  "Good MorningX2": (sm, cc, ic, csd, x2) => applyGoodMorningModifierX2(sm, x2),
  "IM OUT OF EGGSX2": (sm, cc, ic, csd, x2) => applyImOutOfEggsModifierX2(sm, x2),
  "Good NightX2": (sm, cc, ic, csd, x2) => applyGoodNightModifierX2(sm, x2),
};