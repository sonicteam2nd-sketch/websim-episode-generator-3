import {
    applyAreYouKiddingMeModifier,
    applyRetirementHomeModifier,
    applyGourdfestModifier,
    applyHeyGuysItsMeCharlieModifier,
    applyNoooooooModifier,
    applyWhatYouDeserveModifier,
    applyDeservedJusticeModifier, // Import new modifier effect
    applyKatModifier, // Import new modifier effect
    applyKeepAStraightFaceModifier,
    applyRadioactiveShrimpModifier,
    apply8CrazyNightsModifier,
    applyVioletJusticeModifier,
    applyItSureIsHighUpHereModifier,
    applySurvivalModeModifier,
    applyRunningOutOfIdeasModifier,
    applyDefinitelyRunningOutOfIdeasModifier,
    applyThatsNoCandyModifier,
} from './modifierEffectsPart10.js';

import {
    applyOrenBreakModifier,
    applyRaddyRetirementModifier,
    applyClukrMasterpieceModifier,
    applyFunBotErrorModifier,
    applyVineriaOvergrowthModifier,
    applyGrayGrayerModifier,
    applyBrudBucketListModifier,
    applyGarnoldPlasticModifier,
    applyOwakcxQuietModifier,
    applySkyArmyModifier,
    applyMrSunVacationModifier,
    applyDurpleTrumpetModifier,
    applyTreeRootsModifier,
    applySimonSpeedLimitModifier,
    applyTunnerTrafficModifier,
    applyComputerBSODModifier,
    applyWendaPersuasionModifier,
    applyPinkiPogoModifier,
    applyJevinBakeoffModifier,
    applyBlackGrandpaModifier,
} from './modifierEffectsPart11.js';

import {
    applyAreYouKiddingMeModifierX2,
    applyRetirementHomeModifierX2,
    applyGourdfestModifierX2,
    applyHeyGuysItsMeCharlieModifierX2,
    applyRunningOutOfIdeasModifierX2,
    applyDefinitelyRunningOutOfIdeasModifierX2,
} from './modifierEffectsX2Part3.js';

export const modifierApplicationMapPart6 = {
    "Are You Kidding Me?": (sm, cc, ic, csd) => applyAreYouKiddingMeModifier(sm),
    "Retirement Home": (sm, cc, ic, csd) => applyRetirementHomeModifier(sm),
    "Gourdfest": (sm, cc, ic, csd) => applyGourdfestModifier(sm),
    "Yo Guys Its Me Charlie": (sm, cc, ic, csd) => applyHeyGuysItsMeCharlieModifier(sm),
    "NOOOOOOOO": (sm, cc, ic, csd) => applyNoooooooModifier(sm, cc),
    "What You Deserve": (sm, cc, ic, csd) => applyWhatYouDeserveModifier(sm, cc),
    "Deserved Justice": (sm, cc, ic, csd) => applyDeservedJusticeModifier(sm, cc), // Add mapping for new modifier
    "K.A.T": (sm, cc, ic, csd) => applyKatModifier(sm, cc, ic),
    
    // New Modifiers from Part 10
    "Keep A Straight Face": (sm, cc, ic, csd) => applyKeepAStraightFaceModifier(sm, cc),
    "Radioactive Shrimp From Walmart": (sm, cc, ic, csd) => applyRadioactiveShrimpModifier(sm),
    "8 Crazy Nights": (sm, cc, ic, csd) => apply8CrazyNightsModifier(sm),
    "Violet Justice": (sm, cc, ic, csd) => applyVioletJusticeModifier(sm, cc),
    "It Sure Is High Up Here": (sm, cc, ic, csd) => applyItSureIsHighUpHereModifier(sm),
    "Survival Mode": (sm, cc, ic, csd) => applySurvivalModeModifier(sm),
    "You can tell im running out of ideas": (sm, cc, ic, csd) => applyRunningOutOfIdeasModifier(sm),
    "Yeah im definitely running out of ideas": (sm, cc, ic, csd) => applyDefinitelyRunningOutOfIdeasModifier(sm),
    "Thats No Candy": (sm, cc, ic, csd) => applyThatsNoCandyModifier(sm),

    // Modifiers from Part 11 (Character Specific)
    "Oren's Big Break": (sm, cc, ic, csd) => applyOrenBreakModifier(sm, cc),
    "Raddy's Retirement": (sm, cc, ic, csd) => applyRaddyRetirementModifier(sm, cc),
    "Clukr's Masterpiece": (sm, cc, ic, csd) => applyClukrMasterpieceModifier(sm, cc),
    "Fun Bot's Error 404": (sm, cc, ic, csd) => applyFunBotErrorModifier(sm, cc),
    "Vineria's Overgrowth": (sm, cc, ic, csd) => applyVineriaOvergrowthModifier(sm, cc),
    "Gray's Grayer Day": (sm, cc, ic, csd) => applyGrayGrayerModifier(sm, cc),
    "Brud's Bucket List": (sm, cc, ic, csd) => applyBrudBucketListModifier(sm, cc),
    "Garnold's Plastic Touch": (sm, cc, ic, csd) => applyGarnoldPlasticModifier(sm, cc),
    "OWAKCX's Quiet Time": (sm, cc, ic, csd) => applyOwakcxQuietModifier(sm, cc),
    "Sky's Stuffed Army": (sm, cc, ic, csd) => applySkyArmyModifier(sm, cc),
    "Mr. Sun's Day Off": (sm, cc, ic, csd) => applyMrSunVacationModifier(sm, cc),
    "Durple's Trumpet Terror": (sm, cc, ic, csd) => applyDurpleTrumpetModifier(sm, cc),
    "Mr. Tree's Roots": (sm, cc, ic, csd) => applyTreeRootsModifier(sm, cc),
    "Simon's Speed Limit": (sm, cc, ic, csd) => applySimonSpeedLimitModifier(sm, cc),
    "Tunner's Traffic Stop": (sm, cc, ic, csd) => applyTunnerTrafficModifier(sm, cc),
    "The Blue Screen of Death": (sm, cc, ic, csd) => applyComputerBSODModifier(sm, cc),
    "Wenda's Purr-suasion": (sm, cc, ic, csd) => applyWendaPersuasionModifier(sm, cc),
    "Pinki's Pogo Curse": (sm, cc, ic, csd) => applyPinkiPogoModifier(sm, cc),
    "Jevin's Unholy Bake-off": (sm, cc, ic, csd) => applyJevinBakeoffModifier(sm, cc),
    "Black's Grandpa Mode": (sm, cc, ic, csd) => applyBlackGrandpaModifier(sm, cc),
    
    // X2 Modifiers for Part 10 effects
    "Are You Kidding Me?X2": (sm, cc, ic, csd, x2) => applyAreYouKiddingMeModifierX2(sm, x2),
    "Retirement HomeX2": (sm, cc, ic, csd, x2) => applyRetirementHomeModifierX2(sm, x2),
    "GourdfestX2": (sm, cc, ic, csd, x2) => applyGourdfestModifierX2(sm, x2),
    "Yo Guys Its Me CharlieX2": (sm, cc, ic, csd, x2) => applyHeyGuysItsMeCharlieModifierX2(sm, x2),
    "You can tell im running out of ideasX2": (sm, cc, ic, csd, x2) => applyRunningOutOfIdeasModifierX2(sm, x2),
    "Yeah im definitely running out of ideasX2": (sm, cc, ic, csd, x2) => applyDefinitelyRunningOutOfIdeasModifierX2(sm, x2),
};

