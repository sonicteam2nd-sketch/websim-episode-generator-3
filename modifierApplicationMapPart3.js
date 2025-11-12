import {
  applyDustTunnerModifier, applyFamilyGuyCutawayModifier, applyHow2BasicTreatmentModifier,
  applyHiddenHopeModifier, applyWeatherConductModifier, applyWrongModifier,
  applyEpisodeBrudModifier, applyBloodshedModifier, applyUnescapableConsequencesModifier,
  applyPyromaniaModifier, applyOurStoryModifier, applyMysteriousPitModifier,
  applyMarketCrashModifier, applyHowUnfortunateModifier, applyFreshServingsOfSlopModifier,
} from './modifierEffectsPart7.js';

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
  "Mysterious pit in the middle of town": (sm, cc, ic, csd) => applyMysteriousPitModifier(sm), 
  "Market Crash": (sm, cc, ic, csd) => applyMarketCrashModifier(sm), 
  "How Unfortunate": (sm, cc, ic, csd) => applyHowUnfortunateModifier(sm), 
  "Fresh servings of SLOP": (sm, cc, ic, csd) => applyFreshServingsOfSlopModifier(sm), 
};

