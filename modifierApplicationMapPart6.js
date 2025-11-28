import {
    applyAreYouKiddingMeModifier,
    applyRetirementHomeModifier,
} from './modifierEffectsPart10.js';

export const modifierApplicationMapPart6 = {
    "Are You Kidding Me?": (sm, cc, ic, csd) => applyAreYouKiddingMeModifier(sm),
    "Retirement Home": (sm, cc, ic, csd) => applyRetirementHomeModifier(sm),
};

