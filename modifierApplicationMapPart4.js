import {
    applyTheFloorIsLavaModifier, applyDramaticReadingModifier, applyPixelatedModifier,
    applySuddenAnimeTransformationModifier, applyMumblecoreModifier, applyRealityCheckModifier,
    applyBadFailsonsModifier, applyUncannyValleyModifier, applyFuzzyLogicModifier,
    applyInceptionModifier, applyForHeHadSeenEverythingModifier,
    applyWeGotGhostsInThisHouseModifier,
} from './modifierEffectsPart8.js';

// No X2 versions planned for now, just adding the base modifiers.

export const modifierApplicationMapPart4 = {
    // Modifiers from Part 8
    "The Floor is Lava": (sm, cc, ic, csd) => applyTheFloorIsLavaModifier(sm),
    "Dramatic Reading": (sm, cc, ic, csd) => applyDramaticReadingModifier(sm),
    "Pixelated": (sm, cc, ic, csd) => applyPixelatedModifier(sm),
    "Sudden Anime Transformation": (sm, cc, ic, csd) => applySuddenAnimeTransformationModifier(sm),
    "Mumblecore": (sm, cc, ic, csd) => applyMumblecoreModifier(sm),
    "Reality Check": (sm, cc, ic, csd) => applyRealityCheckModifier(sm),
    "Bad Failsons": (sm, cc, ic, csd) => applyBadFailsonsModifier(sm, cc),
    "The Uncanny Valley": (sm, cc, ic, csd) => applyUncannyValleyModifier(sm),
    "Fuzzy Logic": (sm, cc, ic, csd) => applyFuzzyLogicModifier(sm),
    "Inception": (sm, cc, ic, csd) => applyInceptionModifier(sm),
    "For He Had Seen Everything": (sm, cc, ic, csd) => applyForHeHadSeenEverythingModifier(sm),
    "WE GOT GHOSTS IN THIS HOUSE": (sm, cc, ic, csd) => applyWeGotGhostsInThisHouseModifier(sm),
};