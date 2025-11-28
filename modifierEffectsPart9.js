export function applyTwistEndingModifier(selectedModifiers) {
  if (selectedModifiers.includes("Twist Ending")) {
    return " The script should also incorporate: a surprising and unexpected conclusion.";
  }
  return "";
}

export function applyBizarreModifier(selectedModifiers) {
  if (selectedModifiers.includes("Bizarre")) {
    return " The script should also incorporate: styled like an episode of JoJo's Bizarre Adventure, including dramatic poses, intense reactions, unique dialogue pacing, and over-the-top events, while still keeping the core plot.";
  }
  return "";
}

export function applyRuthlessAIModifier(selectedModifiers) {
  if (selectedModifiers.includes("Ruthless AI")) {
    return " The script should also incorporate: a darker, more violent, and unpredictable tone, allowing for harsher plot points or character actions than usual.";
  }
  return "";
}

