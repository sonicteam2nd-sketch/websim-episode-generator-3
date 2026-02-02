import {
  applySMG4Modifier,
  applyKindaHomelessModifier,
  applyImSorryWhatModifier,
  applyPrettySolidModifier,
  applyMenWeDontKnowModifier,
  applyShredderModifier,
  applyItCantBeThatBadModifier,
  applyHelloHelloStopModifier,
  applyDontTurnLeftModifier,
  applyWheresWalldoModifier,
  applyHaveYouNotHeardModifier
} from './modifierEffectsPart15.js';

import { applySugarcoatedModifier } from './modifierEffectsPart16.js';
import { applyShredderModifierX2, applySugarcoatedModifierX2 } from './modifierEffectsX2Part3.js';

export const modifierApplicationMapPart8 = {
  "SMG4 Type Stuff": (sm, cc, ic, csd) => applySMG4Modifier(sm),
  "Kinda Homeless": (sm, cc, ic, csd) => applyKindaHomelessModifier(sm),
  "Im sorry WHAT?": (sm, cc, ic, csd) => applyImSorryWhatModifier(sm),
  "Thats Pretty Solid": (sm, cc, ic, csd) => applyPrettySolidModifier(sm),
  "Men, We don't know what we did!": (sm, cc, ic, csd) => applyMenWeDontKnowModifier(sm),
  "SHREDDER": (sm, cc, ic, csd) => applyShredderModifier(sm),
  "SHREDDERX2": (sm, cc, ic, csd, x2) => applyShredderModifierX2(sm, x2),
  "It Can't Be That Bad": (sm, cc, ic, csd) => applyItCantBeThatBadModifier(sm),
  "stop.": (sm, cc, ic, csd, mt) => applyHelloHelloStopModifier(sm, cc, ic, mt),
  "Wheres WALLdo": (sm, cc, ic, csd) => applyWheresWalldoModifier(sm),
  "Don't Turn Left At The Crossroads.": (sm, cc, ic, csd) => applyDontTurnLeftModifier(sm),
  "Have You Not Heard": (sm, cc, ic, csd, mt) => applyHaveYouNotHeardModifier(sm, cc, ic, mt),
  "Sugarcoated": (sm, cc, ic, csd) => applySugarcoatedModifier(sm),
  "SugarcoatedX2": (sm, cc, ic, csd, x2) => applySugarcoatedModifierX2(sm, x2),
};