export function applySuperxaggerateModifier(selectedModifiers, checkedCharacters, inanimateCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("Superxaggerate")) {
    const sentient = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentient.length >= 2) {
      const manualChar1 = modifierTargets['superxaggerate-char1'];
      const char1 = (manualChar1 && sentient.includes(manualChar1)) 
          ? manualChar1 
          : sentient[Math.floor(Math.random() * sentient.length)];
      
      const remaining = sentient.filter(n => n !== char1);
      const manualChar2 = modifierTargets['superxaggerate-char2'];
      const char2 = (manualChar2 && remaining.includes(manualChar2)) 
          ? manualChar2 
          : (remaining.length > 0 ? remaining[Math.floor(Math.random() * remaining.length)] : sentient[0]);

      return ` At least one major situation in the script MUST include ${char1} and ${char2}. During this interaction, ${char1} must incredibly and absurdly exaggerate the current circumstances or a minor event, treating it with extreme hyperbole (e.g., treating a stubbed toe like a fatal battlefield wound). ${char2} should react to this massive overreaction with confusion or attempt to ground the conversation.`;
    }
  }
  return "";
}

export function applyMildlyInfuriatingModifier(selectedModifiers) {
  if (selectedModifiers.includes("r/mildlyinfuriating")) {
    return " The narrative engine is fueled by petty annoyance: every plot beat or interaction must be the result of a minor, avoidable mistake (e.g., leaving a door slightly ajar, forgetting a name, a typo on a sign). Crucially, every character involved in the scene—except the one who made the mistake—must become 'mildly infuriated.' They should express this through passive-aggressive comments, deep sighs, and visible irritation, maintaining a tone of constant, low-level frustration throughout the script.";
  }
  return "";
}

export function applyWorldwideIrritationModifier(selectedModifiers) {
  if (selectedModifiers.includes("Worldwide Irritation")) {
    return " Global Temper Shortage: Every single character, regardless of their normal temperament, is now extremely easy to irritate. They should snap at minor inconveniences, argue over trivial matters, and maintain a sharp, cranky, or impatient tone in all their dialogue. This pervasive irritability should lead to frequent, low-stakes conflicts throughout the script.";
  }
  return "";
}