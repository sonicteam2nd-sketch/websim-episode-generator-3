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