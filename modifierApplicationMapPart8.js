import {
  applySMG4Modifier,
  applyKindaHomelessModifier,
  applyImSorryWhatModifier,
  applyPrettySolidModifier,
  applyMenWeDontKnowModifier
} from './modifierEffectsPart15.js';

export const modifierApplicationMapPart8 = {
  "SMG4 Type Stuff": (sm, cc, ic, csd) => applySMG4Modifier(sm),
  "Kinda Homeless": (sm, cc, ic, csd) => applyKindaHomelessModifier(sm),
  "Im sorry WHAT?": (sm, cc, ic, csd) => applyImSorryWhatModifier(sm),
  "Thats Pretty Solid": (sm, cc, ic, csd) => applyPrettySolidModifier(sm),
  "Men, We don't know what we did!": (sm, cc, ic, csd) => applyMenWeDontKnowModifier(sm),
};