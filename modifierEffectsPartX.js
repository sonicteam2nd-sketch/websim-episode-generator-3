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

