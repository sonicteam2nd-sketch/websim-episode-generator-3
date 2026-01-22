<<<<<<< SEARCH
      return ` A tragic and unsettling obsession is present: ${subject}'s left eye is permanently and gruesomely burnt, a visible wound that they might try to hide or leave exposed to emphasize their suffering. ${subject} is completely and utterly obsessed with ${object}, to a degree that borders on madness. Every action ${subject} takes is influenced by this fixation, and they will constantly seek ${object}'s presence, approval, or acknowledgement, even if it leads to self-destruction or danger. Describe the unsettling nature of their burnt eye and the intensity of their fixation throughout the script.`;
    }
  }
  return "";
}
=======
      return ` A tragic and unsettling obsession is present: ${subject}'s left eye is permanently and gruesomely burnt, a visible wound that they might try to hide or leave exposed to emphasize their suffering. ${subject} is completely and utterly obsessed with ${object}, to a degree that borders on madness. Every action ${subject} takes is influenced by this fixation, and they will constantly seek ${object}'s presence, approval, or acknowledgement, even if it leads to self-destruction or danger. Describe the unsettling nature of their burnt eye and the intensity of their fixation throughout the script.`;
    }
  }
  return "";
}

export function applyCupcakesHDModifier(selectedModifiers, checkedCharacters, inanimateCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("CUPCAKES HD")) {
    const sentient = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentient.length >= 2) {
      const manualBaker = modifierTargets['cupcakes-hd-baker'];
      const baker = (manualBaker && sentient.includes(manualBaker)) ? manualBaker : sentient[Math.floor(Math.random() * sentient.length)];
      
      const remaining = sentient.filter(n => n !== baker);
      const manualVictim = modifierTargets['cupcakes-hd-victim'];
      const victim = (manualVictim && remaining.includes(manualVictim)) ? manualVictim : remaining[Math.floor(Math.random() * remaining.length)];

      return ` A gruesome and deceptive event MUST occur:
1. **The Invitation:** ${baker} approaches ${victim} and kindly asks them to come over to their house to help bake some cupcakes. ${victim} must accept the offer.
2. **The Ambush:** Upon arrival at ${baker}'s house, ${baker} immediately knocks ${victim} unconscious before they can react