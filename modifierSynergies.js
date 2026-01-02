/**
 * Defines unique synergies when specific modifiers are combined.
 */

export function applySynergies(selectedModifiers, checkedCharacters) {
    let synergyInstructions = "";

    const hasGorefest = selectedModifiers.includes("Gorefest");
    const hasMusical = selectedModifiers.includes("Musical");
    const hasPyromania = selectedModifiers.includes("Pyromania");
    const hasWhiteCoat = selectedModifiers.includes("White Coat");
    const has19thCentury = selectedModifiers.includes("19th Century");
    const hasBoredSmashing = selectedModifiers.includes("Bored Smashing");
    const hasSwearing = selectedModifiers.includes("Swearing");
    const hasSchoolPlay = selectedModifiers.includes("School Play");
    const hasDeadSilence = selectedModifiers.includes("Dead Silence");
    const hasFlashbang = selectedModifiers.includes("Flashbang");
    const hasJovial = selectedModifiers.includes("Jovial");
    const hasBloodshed = selectedModifiers.includes("BLOODSHED");

    // 1. Gory Musical
    if (hasGorefest && hasMusical) {
        synergyInstructions += " **SYNERGY (Slasher Musical):** Every musical number MUST be performed during a scene of intense violence or death. The lyrics of the songs should rhythmically describe the injuries occurring, and characters might even use their own blood or screams as part of the musical accompaniment.";
    }

    // 2. Fire & Ice (Pyromania + White Coat)
    if (hasPyromania && hasWhiteCoat) {
        synergyInstructions += " **SYNERGY (Hell Freezes Over):** The fire and snow interact in a bizarre way. The snow is actually hot, falling ash, while the fires emit a supernatural 'freezing flame' that causes instant frostbite instead of burns. Characters must deal with the confusion of this inverted elemental hazard.";
    }

    // 3. The Luddite (19th Century + Bored Smashing)
    if (has19thCentury && hasBoredSmashing) {
        synergyInstructions += " **SYNERGY (The Victorian Smasher):** When Plainrock124 appears to destroy technology, he is dressed in full 19th-century aristocratic attire (top hat, monocle, tailcoat) and uses an ornate, brass-hammer to smash telegraphs, pocket watches, and steam-powered machinery. He disappears with a puff of steam.";
    }

    // 4. The R-Rated Play (Swearing + School Play)
    if (hasSwearing && hasSchoolPlay) {
        synergyInstructions += " **SYNERGY (Potty-Mouthed Production):** The school play script is written as if by children who have just discovered every possible profanity. The swearing should be frequent but often used in slightly incorrect or overly enthusiastic ways within the context of the simple, childish play dialogue.";
    }

    // 5. Echo Location (Dead Silence + Flashbang)
    if (hasDeadSilence && hasFlashbang) {
        synergyInstructions += " **SYNERGY (Sensory Overload):** The blind creatures from 'Dead Silence' are intensely attracted to the high-pitched ringing of the flashbangs. Whenever a flashbang goes off, a creature will immediately rush to the location of the sound, making every injury a double-threat of blindness and predator attraction.";
    }

    // 6. Glee-ful Gore (Jovial + BLOODSHED)
    if (hasJovial && hasBloodshed) {
        synergyInstructions += " **SYNERGY (Happy Tree Style):** The extreme violence of BLOODSHED occurs while characters maintain wide, fixed, and manic grins. They should whistle cheerful tunes while being dismembered or performing acts of brutality, treating the horrific events with a terrifying level of wholesome enthusiasm.";
    }

    return synergyInstructions;
}