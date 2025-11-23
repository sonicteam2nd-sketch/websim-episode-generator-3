export function applyTheFloorIsLavaModifier(selectedModifiers) {
    if (selectedModifiers.includes("The Floor is Lava")) {
        return " The floor of the environment is literally composed of molten lava. Characters MUST constantly find ways to move across elevated surfaces, furniture, or use ingenious methods to avoid touching the ground, which results in instant, gruesome death. This creates intense environmental tension.";
    }
    return "";
}

export function applyDramaticReadingModifier(selectedModifiers) {
    if (selectedModifiers.includes("Dramatic Reading")) {
        return " The script must be narrated throughout by a hyper-serious, overly dramatic third-person narrator who describes every single detail—including subtle facial expressions, internal thoughts, and the precise delivery of every line of dialogue—with excessive flair and seriousness, akin to a theatrical stage reading.";
    }
    return "";
}

export function applyPixelatedModifier(selectedModifiers) {
    if (selectedModifiers.includes("Pixelated")) {
        return " All characters, objects, and environments are described as being low-resolution, blocky, and heavily pixelated, resembling 8-bit or retro video game graphics. Movements should be described as chunky or sprite-like, and background elements should appear conspicuously tile-based.";
    }
    return "";
}

export function applySuddenAnimeTransformationModifier(selectedModifiers) {
    if (selectedModifiers.includes("Sudden Anime Transformation")) {
        return " Every time a character faces a significant challenge, conflict, or emotional turning point, the narrative must pause for a sudden, lengthy, and unnecessarily detailed anime-style transformation sequence, complete with soaring music, shimmering lights, dramatic poses, and excessive internal monologue about their new power or resolve, before immediately returning to the plot.";
    }
    return "";
}

export function applyMumblecoreModifier(selectedModifiers) {
    if (selectedModifiers.includes("Mumblecore")) {
        return " All character dialogue must be subdued, quiet, and mumbled, making communication difficult. The script should emphasize awkward silences, mundane daily actions, and realistic conversational stumbling, focusing on understated character dynamics.";
    }
    return "";
}

export function applyRealityCheckModifier(selectedModifiers) {
    if (selectedModifiers.includes("Reality Check")) {
        return " If the plot relies on any physics-defying, magical, or absurd event, a scientist, doctor, or expert character (either a selected one or a temporary, random specialist) MUST abruptly appear and deliver a long, detailed, and pedantic scientific explanation as to why the event is physically or biologically impossible, briefly halting the plot before the narrative continues, usually with the characters ignoring the explanation.";
    }
    return "";
}

export function applyBadFailsonsModifier(selectedModifiers, checkedCharacters) {
    if (selectedModifiers.includes("Bad Failsons") && checkedCharacters.includes("Clukr") && checkedCharacters.includes("Garnold")) {
        // Create a non-Fun Bot/Mr. Fun Computer machine
        return " Clukr and Garnold's newest invention, a 'Super Auto-Cleaner 9000' (or similar, non-sentient machine they built), malfunctions catastrophically in the middle of the script, causing extensive, unpredictable havoc and damage (e.g., sucking up vital plot elements, filling the area with soap, short-circuiting everything). The plot must revolve around the consequences of this specific, non-Fun Bot/Mr. Fun Computer machine's disastrous failure.";
    }
    return "";
}

export function applyUncannyValleyModifier(selectedModifiers) {
    if (selectedModifiers.includes("The Uncanny Valley")) {
        return " All characters are described as looking unsettlingly similar to humans but slightly wrong in ways that cause constant subconscious discomfort (e.g., their skin is perfectly smooth and waxy, their eyes are too wide and unblinking, their movements are stiff and robotic). The atmosphere should be subtly unsettling and unnatural due to their appearance.";
    }
    return "";
}

export function applyFuzzyLogicModifier(selectedModifiers) {
    if (selectedModifiers.includes("Fuzzy Logic")) {
        return " Every character decision, action, and internal motivation must be based on deeply flawed, contradictory, or nonsensical logic. Characters should argue based on arbitrary rules and proceed with actions that make no sense to achieve goals they vaguely recall, ensuring the plot spirals into increasing absurdity and confusion due to irrational behavior.";
    }
    return "";
}

export function applyInceptionModifier(selectedModifiers) {
    if (selectedModifiers.includes("Inception")) {
        return " The script frequently incorporates dream logic and reality bending elements (e.g., environments shifting, time slowing/speeding up, objects behaving unnaturally, characters questioning reality). The narrative should constantly suggest the characters might be stuck within multiple, confusing layers of dreams, making it difficult to discern what is real and what is illusion.";
    }
    return "";
}

export function applyForHeHadSeenEverythingModifier(selectedModifiers) {
    if (selectedModifiers.includes("For He Had Seen Everything")) {
        return " The entire script must be narrated by a single, formal, third-person narrator (similar to the Thomas the Tank Engine narrator). This narrator MUST speak all character dialogue instead of the characters speaking themselves, and also describe all actions, thoughts, and emotions. The format should be: NARRATOR: [Description of action, scene, or dialogue spoken for the character]. Character names should only appear when the narrator is referencing them. Dialogue should be integrated naturally into the narrator's prose.";
    }
    return "";
}

export function applyWeGotGhostsInThisHouseModifier(selectedModifiers) {
    if (selectedModifiers.includes("WE GOT GHOSTS IN THIS HOUSE")) {
        return " The entire script takes place within the universe of Phasmophobia. The selected characters are now ghost hunters (or are forced into the role) tasked with investigating a dark, haunted location (e.g., a farmhouse, asylum, school). The narrative must strictly adhere to Phasmophobia elements: characters use ghost hunting equipment (Spirit Box, EMF Reader, Thermometer, Camera, Crucifixes, Smudge Sticks), attempt to identify a specific ghost type (e.g., Phantom, Demon, Oni, Banshee) based on gathered evidence, manage sanity levels, and deal with the threat of the ghost initiating a hunt. The atmosphere must be tense, focused on stealth, and highly suspenseful.";
    }
    return "";
}