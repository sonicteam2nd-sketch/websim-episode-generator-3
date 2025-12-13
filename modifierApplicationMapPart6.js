import {
    applyAreYouKiddingMeModifier,
    applyRetirementHomeModifier,
    applyGourdfestModifier,
    applyHeyGuysItsMeCharlieModifier,
    applyNoooooooModifier,
    applyWhatYouDeserveModifier,
    applyDeservedJusticeModifier, // Import new modifier effect
    applyKatModifier, // Import new modifier effect
} from './modifierEffectsPart10.js';

import {
    applyAreYouKiddingMeModifierX2,
    applyRetirementHomeModifierX2,
    applyGourdfestModifierX2,
    applyHeyGuysItsMeCharlieModifierX2,
} from './modifierEffectsX2Part3.js';

export const modifierApplicationMapPart6 = {
    "Are You Kidding Me?": (sm, cc, ic, csd) => applyAreYouKiddingMeModifier(sm),
    "Retirement Home": (sm, cc, ic, csd) => applyRetirementHomeModifier(sm),
    "Gourdfest": (sm, cc, ic, csd) => applyGourdfestModifier(sm),
    "Hey Guys Its Me Charlie": (sm, cc, ic, csd) => applyHeyGuysItsMeCharlieModifier(sm),
    "NOOOOOOOO": (sm, cc, ic, csd) => applyNoooooooModifier(sm, cc),
    "What You Deserve": (sm, cc, ic, csd) => applyWhatYouDeserveModifier(sm, cc),
    "Deserved Justice": (sm, cc, ic, csd) => applyDeservedJusticeModifier(sm, cc), // Add mapping for new modifier
    "K.A.T": (sm, cc, ic, csd) => applyKatModifier(sm, cc, ic),
    
    // X2 Modifiers for Part 10 effects
    "Are You Kidding Me?X2": (sm, cc, ic, csd, x2) => applyAreYouKiddingMeModifierX2(sm, x2),
    "Retirement HomeX2": (sm, cc, ic, csd, x2) => applyRetirementHomeModifierX2(sm, x2),
    "GourdfestX2": (sm, cc, ic, csd, x2) => applyGourdfestModifierX2(sm, x2),
    "Hey Guys Its Me CharlieX2": (sm, cc, ic, csd, x2) => applyHeyGuysItsMeCharlieModifierX2(sm, x2),
};

