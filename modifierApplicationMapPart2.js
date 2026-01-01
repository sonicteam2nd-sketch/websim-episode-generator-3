import {
  applyBrokenUpModifier, applyBrutalAIModifier, applyBloodmoonModifier,
  applyDeadSilenceModifier, applyFURWAKCXModifier,
} from './modifierEffectsPart4.js';

import {
  applyBoredSmashingModifier, applyChickenJockeyModifier, applySillySimonModifier,
  applyThatPartModifier, applySpringExperienceModifier, applyLoveIsWrongModifier,
  applyTyrannyModifier, apply19thCenturyModifier,
} from './modifierEffectsPart5.js';

import {
  applyNoMagicModifier, applyPandemicModifier, applyHomeStuckModifier,
  applyBygoneGoldenBoyModifier, applyHitlistModifier, applyOrenVoorheesModifier,
  applyHijackedModifier, applyFlesheaterModifier, applyNauseaModifier,
} from './modifierEffectsPart6.js';

import {
  applyHow2BasicTreatmentModifierX2, applyWeatherConductModifierX2, 
  applyChickenJockeyModifierX2, applyFreshServingsOfSlopModifierX2,
} from './modifierEffectsPart3.js';

export const modifierApplicationMapPart2 = {
  // Modifiers from Part 4
  "Broken Up": (sm, cc, ic, csd) => applyBrokenUpModifier(sm),
  "Brutal AI": (sm, cc, ic, csd) => applyBrutalAIModifier(sm),
  "Bloodmoon": (sm, cc, ic, csd) => applyBloodmoonModifier(sm),
  "Dead Silence": (sm, cc, ic, csd) => applyDeadSilenceModifier(sm),
  "FURWAKCX": (sm, cc, ic, csd) => applyFURWAKCXModifier(sm),

  // Modifiers from Part 5
  "Bored Smashing": (sm, cc, ic, csd) => applyBoredSmashingModifier(sm),
  "CHICKEN JOCKEY!": (sm, cc, ic, csd) => applyChickenJockeyModifier(sm), 
  "Silly Simon!": (sm, cc, ic, csd, mt) => applySillySimonModifier(sm, cc, mt),
  "That Part": (sm, cc, ic, csd) => applyThatPartModifier(sm),
  "The Spring Experience": (sm, cc, ic, csd) => applySpringExperienceModifier(sm, cc, ic),
  "Love Is In The Air? Wrong!": (sm, cc, ic, csd) => applyLoveIsWrongModifier(sm),
  "Tyranny": (sm, cc, ic, csd, mt) => applyTyrannyModifier(sm, cc, ic, mt),
  "19th Century": (sm, cc, ic, csd) => apply19thCenturyModifier(sm),

  // Modifiers from Part 6
  "No Magic": (sm, cc, ic, csd) => applyNoMagicModifier(sm),
  "Pandemic": (sm, cc, ic, csd) => applyPandemicModifier(sm),
  "Me When The Home Is Infact Stuck": (sm, cc, ic, csd) => applyHomeStuckModifier(sm),
  "Bygone Golden Boy": (sm, cc, ic, csd) => applyBygoneGoldenBoyModifier(sm, cc),
  "Hitlist": (sm, cc, ic, csd, mt) => applyHitlistModifier(sm, cc, ic, mt),
  "Oren Voorhees": (sm, cc, ic, csd) => applyOrenVoorheesModifier(sm, cc),
  "Hijacked": (sm, cc, ic, csd) => applyHijackedModifier(sm),
  "Flesheater": (sm, cc, ic, csd) => applyFlesheaterModifier(sm),
  "Nausea": (sm, cc, ic, csd) => applyNauseaModifier(sm),

  // X2 Modifiers for Part 5/7 effects (from Part 3)
  "How2Basic TreatmentX2": (sm, cc, ic, csd, x2) => applyHow2BasicTreatmentModifierX2(sm, x2), 
  "Weather ConductX2": (sm, cc, ic, csd, x2) => applyWeatherConductModifierX2(sm, x2), 
  "CHICKEN JOCKEY!X2": (sm, cc, ic, csd, x2) => applyChickenJockeyModifierX2(sm, x2), 
  "Fresh servings of SLOPX2": (sm, cc, ic, csd, x2) => applyFreshServingsOfSlopModifierX2(sm, x2),
};

