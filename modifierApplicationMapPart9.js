import { applySuperxaggerateModifier, applyMildlyInfuriatingModifier, applyWorldwideIrritationModifier } from './modifierEffectsPart16.js';

export const modifierApplicationMapPart9 = {
  "Superxaggerate": (sm, cc, ic, csd, mt) => applySuperxaggerateModifier(sm, cc, ic, mt),
  "r/mildlyinfuriating": (sm, cc, ic, csd) => applyMildlyInfuriatingModifier(sm),
  "Worldwide Irritation": (sm, cc, ic, csd) => applyWorldwideIrritationModifier(sm),
};