import { 
  applySuperxaggerateModifier, 
  applyMildlyInfuriatingModifier, 
  applyWorldwideIrritationModifier, 
  applyFateOfDennysModifier, 
  applyControlledProfanityModifier, 
  applyEgyptianHieroglyphsModifier,
  applySilentSprunksModifier,
  applyUnallowedModifier, 
  applyDarkHumorModifier,
  applyAsdfSprunkiModifier 
} from './modifierEffectsPart16.js';

import { 
  applySuperxaggerateModifierX2, 
  applyMildlyInfuriatingModifierX2, 
  applyWorldwideIrritationModifierX2, 
  applyFateOfDennysModifierX2, 
  applyControlledProfanityModifierX2, 
  applyEgyptianHieroglyphsModifierX2,
  applySilentSprunksModifierX2,
  applyUnallowedModifierX2, 
  applyDarkHumorModifierX2,
  applyAsdfSprunkiModifierX2 
} from './modifierEffectsX2Part3.js';

export const modifierApplicationMapPart9 = {
  "Superxaggerate": (sm, cc, ic, csd, mt) => applySuperxaggerateModifier(sm, cc, ic, mt),
  "SuperxaggerateX2": (sm, cc, ic, csd, x2) => applySuperxaggerateModifierX2(sm, x2),
  "r/mildlyinfuriating": (sm, cc, ic, csd) => applyMildlyInfuriatingModifier(sm),
  "r/mildlyinfuriatingX2": (sm, cc, ic, csd, x2) => applyMildlyInfuriatingModifierX2(sm, x2),
  "Worldwide Irritation": (sm, cc, ic, csd) => applyWorldwideIrritationModifier(sm),
  "Worldwide IrritationX2": (sm, cc, ic, csd, x2) => applyWorldwideIrritationModifierX2(sm, x2),
  "Fate Of Dennys": (sm, cc, ic, csd, mt) => applyFateOfDennysModifier(sm, cc, ic, mt),
  "Fate Of DennysX2": (sm, cc, ic, csd, x2) => applyFateOfDennysModifierX2(sm, x2),
  "Controlled Profanity": (sm, cc, ic, csd) => applyControlledProfanityModifier(sm, cc),
  "Controlled ProfanityX2": (sm, cc, ic, csd, x2) => applyControlledProfanityModifierX2(sm, x2, cc),
  "Egyptian Hieroglyphs": (sm, cc, ic, csd, mt) => applyEgyptianHieroglyphsModifier(sm, cc, ic, mt),
  "Egyptian HieroglyphsX2": (sm, cc, ic, csd, x2) => applyEgyptianHieroglyphsModifierX2(sm, x2),
  "Silent Sprunks": (sm, cc, ic, csd) => applySilentSprunksModifier(sm),
  "Silent SprunksX2": (sm, cc, ic, csd, x2) => applySilentSprunksModifierX2(sm, x2),
  "Unallowed": (sm, cc, ic, csd) => applyUnallowedModifier(sm),
  "UnallowedX2": (sm, cc, ic, csd, x2) => applyUnallowedModifierX2(sm, x2),
  "Dark Humor": (sm, cc, ic, csd) => applyDarkHumorModifier(sm),
  "Dark HumorX2": (sm, cc, ic, csd, x2) => applyDarkHumorModifierX2(sm, x2),
  "ASDFsprunki": (sm, cc, ic, csd) => applyAsdfSprunkiModifier(sm),
  "ASDFsprunkiX2": (sm, cc, ic, csd, x2) => applyAsdfSprunkiModifierX2(sm, x2),
  "That One Scene From That One Movie": (sm, cc, ic, csd, mt) => applyThatOneSceneModifier(sm, cc, ic, mt),
};