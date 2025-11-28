import {
    applyTwistEndingModifier, applyBizarreModifier, applyRuthlessAIModifier,
} from './modifierEffectsPart9.js';

export const modifierApplicationMapPart5 = {
    "Twist Ending": (sm, cc, ic, csd) => applyTwistEndingModifier(sm),
    "Bizarre": (sm, cc, ic, csd) => applyBizarreModifier(sm),
    "Ruthless AI": (sm, cc, ic, csd) => applyRuthlessAIModifier(sm),
};

