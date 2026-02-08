import {
  applyAuraFarmingModifier,
  applyINeedItModifier,
  applyBrickByBrickModifier,
  applyRealSurrealModifier
} from './modifierEffectsPart17.js';

export const modifierApplicationMapPart10 = {
  "Aura Farming": (sm, cc, ic, csd, mt) => applyAuraFarmingModifier(sm, cc, ic, mt),
  "I NEED IT": (sm, cc, ic, csd) => applyINeedItModifier(sm),
  "Brick By Brick": (sm, cc, ic, csd) => applyBrickByBrickModifier(sm),
  "Real Surreal": (sm, cc, ic, csd, mt) => applyRealSurrealModifier(sm, cc, ic, mt),
};