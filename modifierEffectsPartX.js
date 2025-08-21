export function applyBrutalAIModifier(selectedModifiers) {
    if (selectedModifiers.includes("Brutal AI")) {
      return " The AI will attempt to make the plot exceptionally darker, more grim, and disturbingly violent than usual. Focus on elements of despair, hopelessness, and extreme brutality. This modifier should override any conflicting instructions that would soften the tone or outcome, ensuring a truly grim and intense narrative.";
    }
    return "";
  }

export function applyBloodmoonModifier(selectedModifiers) {
    if (selectedModifiers.includes("Bloodmoon")) {
        return " During the night, the moon will turn blood red. Any characters exposed to the blood-red moon will become extremely hostile and aggressive, noticeable by their completely red eyes. This effect lasts for the entire duration of the night and immediately disappears as soon as daytime hits, returning characters to their normal personalities.";
    }
    return "";
}

export function applyDeadSilenceModifier(selectedModifiers) {
  if (selectedModifiers.includes("Dead Silence")) {
    return " The script's setting and plot should be heavily inspired by 'A Quiet Place.' The environment is inhabited by blind, highly sensitive creatures that hunt anything making noise. Characters must remain as silent as possible to survive. Every sound, no matter how small, has dire consequences and should be emphasized. Dialogue should be minimal and communicated through whispers, gestures, or sign language when absolutely necessary, focusing on the suspense and tension of a world where sound means death.";
  }
  return "";
}

export function applyFURWAKCXModifier(selectedModifiers) {
  if (selectedModifiers.includes("FURWAKCX")) {
    return " OWAKCX will spend the entire script making a fursona. This involves him constantly drawing, sketching, and refining his fursona design, excitedly talking about it or showing progress to other characters who might be confused or react humorously. At the very end of the script, OWAKCX will proudly reveal his finished fursona to everyone. Describe the fursona in detail and the reactions of the characters to it.";
  }
  return "";
}

export function applySillySimonModifier(selectedModifiers, checkedCharacters) {
  if (selectedModifiers.includes("Silly Simon!") && checkedCharacters.includes("Simon")) {
    const nonImmuneCharacters = checkedCharacters.filter(name => name !== "Simon");
    if (nonImmuneCharacters.length > 0) {
      const targetCharacter = nonImmuneCharacters[Math.floor(Math.random() * nonImmuneCharacters.length)];
      return ` Near the end of the script, Simon will commit a very brutal act of cannibalism on another character, specifically ${targetCharacter}, right in front of everyone. Despite the horrifying nature of the act, all other characters will simply laugh it off as if it's a normal, humorous occurrence, showing no shock, disgust, or fear.`;
    } else {
      return ` The "Silly Simon!" modifier is selected, but Simon is the only character or there are no other suitable characters for him to cannibalize. This effect will be ignored.`;
    }
  }
  return "";
}

export function applyThatPartModifier(selectedModifiers) {
  if (selectedModifiers.includes("That Part")) {
    return " The script MUST include a very long and boring filler scene that is completely unrelated to the main plot and serves no purpose other than to be a tedious interlude. This scene should be noticeably lengthy and devoid of any significant action or character development, forcing the reader to endure a mundane and pointless segment.";
  }
  return "";
}

export function applySpringExperienceModifier(selectedModifiers, checkedCharacters, inanimateCharacters) {
  if (selectedModifiers.includes("The Spring Experience")) {
    const sentientCharacters = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentientCharacters.length > 0) {
      return ` Pollen is now everywhere in the environment. Every sentient selected character (${sentientCharacters.join(', ')}) is allergic to this pollen. The severity of their allergy (e.g., mild sniffles, constant sneezing, itchy eyes, severe coughing, hives) should vary for each character and be depicted throughout the script.`;
    } else {
      return ` The "The Spring Experience" modifier is selected, but no sentient characters are present. This effect will be ignored.`;
    }
  }
  return "";
}

export function applyLoveIsWrongModifier(selectedModifiers) {
  if (selectedModifiers.includes("Love Is In The Air? Wrong!")) {
    return " The outside air is replaced with a barely noticeable, safe gas. If this gas comes into contact with any fire source, it will explode, causing everyone in the vicinity to spontaneously combust. Integrate this hidden danger and potential explosion into the plot, perhaps as a dramatic climax or a constant underlying threat.";
  }
  return "";
}

export function applyTyrannyModifier(selectedModifiers, checkedCharacters) {
  if (selectedModifiers.includes("Tyranny")) {
    if (checkedCharacters.length < 2) {
      return ` The "Tyranny" modifier requires at least two characters to be selected for one to become a dictator. This effect will be ignored.`;
    }
    const dictatorCandidate = checkedCharacters[Math.floor(Math.random() * checkedCharacters.length)];
    return ` The character ${dictatorCandidate} will randomly become an oppressive dictator, establishing a tyrannical rule over the other characters. This character will enforce absurd and cruel laws, punishing disobedience harshly, leading to a dystopian setting for the script. The other characters will be oppressed and forced to comply.`;
  }
  return "";
}