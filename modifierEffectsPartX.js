export function applyDustTunnerModifier(selectedModifiers, checkedCharacters) {
  if (selectedModifiers.includes("DustTunner") && checkedCharacters.includes("Tunner") && checkedCharacters.includes("Wenda")) {
    return ` Tunner is the only character (apart from Wenda) who is fully aware that Wenda is repeatedly killing everyone and then "resetting" the timeline to do it again. Wenda, now acting maliciously, enjoys this cycle and her cruel manipulations. Tunner has endured countless resets, and this cyclical trauma has driven him to the brink of insanity. He has had enough. Before Wenda can execute her next reset, Tunner decides to take matters into his own hands. He will go out and systematically kill every other character himself. Each kill should visibly and tangibly increase Tunner's power, making him stronger and more determined. While killing others (except Wenda), Tunner should feel a slight hint of regret for his actions. This accumulation of power will culminate in a final, climactic confrontation where Tunner faces off against Wenda, aiming to permanently break the loop and end the suffering she has caused him. Describe Tunner's escalating insanity, his ruthless efficiency in eliminating others (interspersed with moments of regret), his growing power, and the epic final battle with Wenda. Wenda should be portrayed as surprised and confused by Tunner's actions and power, as he has defied her expectations. No other characters should be aware of the loop or Wenda's true nature.`;
  }
  return "";
}

export function applyCutawayGagModifier(selectedModifiers) {
  if (selectedModifiers.includes("Remember The Time That...")) {
    return " Integrate Family Guy-esque cutaway gags into the script. These should be short, unrelated comedic flashbacks or scenes triggered by a character's dialogue, often starting with a phrase like 'This reminds me of the time...' or 'It's like that one time...'. The cutaways should be distinct, clearly marked, and provide a humorous, often absurd, diversion before returning to the main scene.";
  }
  return "";
}

