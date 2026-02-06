import {
  applyAuraFarmingModifier,
  applyINeedItModifier,
  applyBrickByBrickModifier
} from './modifierEffectsPart17.js';

export const modifierApplicationMapPart10 = {
  "Aura Farming": (sm, cc, ic, csd, mt) => applyAuraFarmingModifier(sm, cc, ic, mt),
  "I NEED IT": (sm, cc, ic, csd) => applyINeedItModifier(sm),
  "Brick By Brick": (sm, cc, ic, csd) => applyBrickByBrickModifier(sm),
};