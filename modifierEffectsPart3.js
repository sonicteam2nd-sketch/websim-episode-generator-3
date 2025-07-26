export function applyOldTimesModifierPart3(hasX2) {
    if (hasX2) {
      // The "Old Times" modifier doesn't really have an x2 version that makes sense
      // based on its current description. If an x2 were to be added, it would
      // likely involve making the silent film aspects even more exaggerated.
      // For now, we return an empty string as x2 doesn't apply a further layer.
      return " This modifier does not have an x2 effect. The silent film styling is already at its maximum effect.";
    }
    return "";
  }

  export function applyOldTimesModifier(selectedModifiers) {
  if (selectedModifiers.includes("Old Times")) {
    return " Style the script like a 1910s silent film. This means: use title cards for dialogue, actions, and scene transitions (e.g., '[TITLE CARD: A GENTLEMAN\'S DILEMMA]'). Character expressions and actions should be exaggerated. Dialogue should be very formal and dramatic. Sound effects or music should be suggested rather than explicitly described (e.g., '[A mournful violin plays]'). The pacing should be slower, allowing for visual storytelling.";
  }
  return "";
}