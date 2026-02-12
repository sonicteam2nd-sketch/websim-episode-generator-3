import {
  applyAuraFarmingModifier,
  applyINeedItModifier,
  applyBrickByBrickModifier,
  applyRealSurrealModifier,
  applyPureMagicModifier,
  applyThatWasNotMeModifier,
  applyFaceFreezeModifier,
  applySkinBucketModifier,
  applyUwUifiedModifier
} from './modifierEffectsPart17.js';

import { 
  applyPureMagicModifierX2,
  applyThatWasNotMeModifierX2,
  applyUwUifiedModifierX2
} from './modifierEffectsX2Part3.js';

export const modifierApplicationMapPart10 = {
  "Aura Farming": (sm, cc, ic, csd, mt) => applyAuraFarmingModifier(sm, cc, ic, mt),
  "I NEED IT": (sm, cc, ic, csd) => applyINeedItModifier(sm),
  "Brick By Brick": (sm, cc, ic, csd) => applyBrickByBrickModifier(sm),
  "Real Surreal": (sm, cc, ic, csd, mt) => applyRealSurrealModifier(sm, cc, ic, mt),
  "Oops, All Magic!": (sm, cc, ic, csd) => applyPureMagicModifier(sm),
  "Oops, All Magic!X2": (sm, cc, ic, csd, x2) => applyPureMagicModifierX2(sm, x2),
  "That was NOT me bro": (sm, cc, ic, csd) => applyThatWasNotMeModifier(sm),
  "That was NOT me broX2": (sm, cc, ic, csd, x2) => applyThatWasNotMeModifierX2(sm, x2),
  "Face Freeze!": (sm, cc, ic, csd) => applyFaceFreezeModifier(sm),
  "Skin Bucket": (sm, cc, ic, csd, mt) => applySkinBucketModifier(sm, cc, ic, mt),
  "UwU-ified": (sm, cc, ic, csd) => applyUwUifiedModifier(sm),
  "UwU-ifiedX2": (sm, cc, ic, csd, x2) => applyUwUifiedModifierX2(sm, x2),
};