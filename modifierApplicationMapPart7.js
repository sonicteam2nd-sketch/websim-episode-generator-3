import {
  applyShowdownModifier,
  applyUnhingedModifier,
  applyAwShucksModifier,
  applyPunchingBagModifier,
  applyWetConcreteRainModifier,
  applyFlashbangModifier,
  applyInvisibleWorldModifier,
  applyJobModifier,
  applyLastManStandingModifier,
  applyHardInsidesModifier,
  applyCasualGoreModifier,
} from './modifierEffectsPart12.js';

import {
  applyTimesTickingModifier,
  applyExperimentalModeModifier,
  applyDefinedModifier,
  applyLessChaoticModifier,
  applyLovesickModifier,
  applyWeekInSprunkvilleModifier,
  applyTwoWeeksInSprunkvilleModifier,
  applyTwoFacedModifier,
  applyShockingBatterModifier,
  applyRememberMeModifier,
  applyParanOrenModifier,
  applyBackAt87Modifier,
  applySummerCarModifier,
  applySpreadModifier
} from './modifierEffectsPart13.js';

import {
  applyTimesTickingModifierX2,
  applyCasualGoreModifierX2,
  applyExperimentalModeModifierX2,
  applyDefinedModifierX2
} from './modifierEffectsX2Part3.js';

export const modifierApplicationMapPart7 = {
  "Showdown": (sm, cc, ic, csd) => applyShowdownModifier(sm),
  "Unhinged": (sm, cc, ic, csd) => applyUnhingedModifier(sm),
  "Aw Shucks": (sm, cc, ic, csd, mt) => applyAwShucksModifier(sm, cc, ic, mt),
  "Punching Bag": (sm, cc, ic, csd, mt) => applyPunchingBagModifier(sm, cc, mt),
  "Wet Concrete Rain": (sm, cc, ic, csd) => applyWetConcreteRainModifier(sm),
  "Flashbang": (sm, cc, ic, csd) => applyFlashbangModifier(sm),
  "The Invisible World": (sm, cc, ic, csd) => applyInvisibleWorldModifier(sm, cc),
  "J*b": (sm, cc, ic, csd) => applyJobModifier(sm),
  "Last Man Standing": (sm, cc, ic, csd, mt) => applyLastManStandingModifier(sm, cc, ic, mt),
  "Hard Insides": (sm, cc, ic, csd) => applyHardInsidesModifier(sm),
  "Casual Gore": (sm, cc, ic, csd) => applyCasualGoreModifier(sm),
  "Casual GoreX2": (sm, cc, ic, csd, x2) => applyCasualGoreModifierX2(sm, x2),
  "Times Ticking": (sm, cc, ic, csd) => applyTimesTickingModifier(sm, cc, ic),
  "Times TickingX2": (sm, cc, ic, csd, x2) => applyTimesTickingModifierX2(sm, x2),
  "Experimental Mode": (sm, cc, ic, csd) => applyExperimentalModeModifier(sm),
  "Experimental ModeX2": (sm, cc, ic, csd, x2) => applyExperimentalModeModifierX2(sm, x2),
  "Defined": (sm, cc, ic, csd) => applyDefinedModifier(sm),
  "DefinedX2": (sm, cc, ic, csd, x2) => applyDefinedModifierX2(sm, x2),
  "Less Chaotic": (sm, cc, ic, csd) => applyLessChaoticModifier(sm),
  "Lovesick": (sm, cc, ic, csd, mt) => applyLovesickModifier(sm, cc, ic, mt),
  "A Week In Sprunkville": (sm, cc, ic, csd) => applyWeekInSprunkvilleModifier(sm),
  "Two Weeks In Sprunkville": (sm, cc, ic, csd) => applyTwoWeeksInSprunkvilleModifier(sm),
  "TwoFaced": (sm, cc, ic, csd) => applyTwoFacedModifier(sm),
  "Shocking Batter": (sm, cc, ic, csd) => applyShockingBatterModifier(sm),
  "Remember Me": (sm, cc, ic, csd, mt) => applyRememberMeModifier(sm, cc, ic, mt),
  "ParanOren": (sm, cc, ic, csd) => applyParanOrenModifier(sm, cc),
  "Back at '87": (sm, cc, ic, csd, mt) => applyBackAt87Modifier(sm, cc, ic, mt),
  "Summer Car": (sm, cc, ic, csd) => applySummerCarModifier(sm),
  "SPREAD": (sm, cc, ic, csd, mt) => applySpreadModifier(sm, cc, ic, mt),
};