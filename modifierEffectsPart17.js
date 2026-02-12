export function applyAuraFarmingModifier(selectedModifiers, checkedCharacters, inanimateCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("Aura Farming")) {
    const sentient = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentient.length > 0) {
      const manualTarget = modifierTargets['aura-farming-char'];
      const farmer = (manualTarget && sentient.includes(manualTarget)) 
          ? manualTarget 
          : sentient[Math.floor(Math.random() * sentient.length)];
      
      return ` Aura Farming Protocol: ${farmer} is obsessed with their "aura" or public image. At least three times during the script, ${farmer} MUST perform an action specifically designed to look cool, mysterious, or incredibly charismatic (e.g., walking away from an explosion without looking, deliver a one-liner while leaning against a wall, or performing a pointless but stylish flip). The narration should note their intent to appear impressive, and other characters may either be impressed or find it cringe-worthy.`;
    }
  }
  return "";
}

export function applyINeedItModifier(selectedModifiers) {
  if (selectedModifiers.includes("I NEED IT")) {
    return " NARRATIVE EVENT: At a random point in the script, a town-wide announcement or realization occurs: all restaurants, food stalls, and kitchens have shut down for exactly 30 minutes. During this 30-minute window, the script MUST shift into a state of 'Straight Up Peril.' The environment becomes hostile, characters face immediate life-threatening challenges, and the tone becomes extremely tense and dangerous. Once the 30 minutes pass and restaurants reopen, the peril vanishes instantly, and the story returns to its previous tone as if nothing happened.";
  }
  return "";
}

export function applyBrickByBrickModifier(selectedModifiers) {
  if (selectedModifiers.includes("Brick By Brick")) {
    return " The laws of physics regarding architecture are altered: if any building, wall, or structure is damaged or destroyed during the script, characters possess the ability to 'Brick By Brick' reassemble it. This reconstruction happens at an impossible speed—taking only seconds—with characters physically snapping pieces back into place with a distinct 'click' sound. The structure is restored to its perfect, original state immediately.";
  }
  return "";
}

export function applyRealSurrealModifier(selectedModifiers) {
  if (selectedModifiers.includes("Real Surreal")) {
    return ` Surreal Event 'Real Surreal' is Active: Throughout the script, paintings depicting humanoid figures are present in the environment. At least twice, a humanoid figure MUST sneakily exit its painting frame, locate an object that is personally important or 'favorite' to a randomly selected character present in the scene, and break or destroy it (e.g., shattering a precious heirloom, snapping a favored tool). The figure then immediately retreats back into its painting and resumes its original static pose before it can be caught. The characters may find the broken objects and be confused, but the perpetrator remains unidentified. This event should target different characters each time it occurs.`;
  }
  return "";
}

export function applyPureMagicModifier(selectedModifiers) {
  if (selectedModifiers.includes("Oops, All Magic!")) {
    return " The script is under a 'Pure Magic' mandate: You are strictly forbidden from using scientific, logical, or mundane explanations for any event. Every single character interaction, plot resolution, and environmental detail MUST be driven by overt sorcery, enchantments, or mystical phenomena. Characters should use spells as naturally as breathing, and the world itself should be saturated with arcane energy, glowing runes, and impossible magical wonders.";
  }
  return "";
}

export function applyThatWasNotMeModifier(selectedModifiers) {
  if (selectedModifiers.includes("That was NOT me bro")) {
    return " Meteorological Retort Active: Every single time a character uses the phrase 'must've been the wind' (or variations like 'just the wind' or 'it was the wind'), the wind itself MUST briefly and clearly speak back, saying: 'That was NOT me bro.' Characters should react with confusion or alarm to the wind's sentient rebuttal.";
  }
  return "";
}

export function applyFaceFreezeModifier(selectedModifiers) {
  if (selectedModifiers.includes("Face Freeze!")) {
    return " The 'Face Freeze!' rule is in effect: If any character makes a funny or exaggerated facial expression more than twice, their face MUST immediately and permanently freeze into that expression. The narration must describe the moment it happens, and for the rest of the script, that character is physically incapable of changing their face, even if they are talking, crying, or in danger. Other characters should find this unsettling or comical.";
  }
  return "";
}

export function applySkinBucketModifier(selectedModifiers, checkedCharacters, inanimateCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("Skin Bucket") && checkedCharacters.includes("Brud")) {
    const potentialVictims = checkedCharacters.filter(name => name !== "Brud" && !inanimateCharacters.has(name));
    if (potentialVictims.length > 0) {
      const manualTarget = modifierTargets['skin-bucket-victim'];
      const victim = (manualTarget && potentialVictims.includes(manualTarget)) 
          ? manualTarget 
          : potentialVictims[Math.floor(Math.random() * potentialVictims.length)];
      
      return ` NARRATIVE REQUIREMENT: At the halfway point of the script, Brud must accidentally or intentionally lose his iconic bucket. This loss should cause him immense distress or confusion. Shortly after, Brud must encounter ${victim} and, in a shocking display of violence, kill them. Brud will then proceed to gruesomely skin ${victim}'s head and place the raw, bloody skin atop his own head, using it as a permanent replacement for his lost bucket. For the rest of the script, Brud must be described as wearing this "skin bucket," and other characters should react with extreme horror or nausea to his new headgear. Brud's personality should remain its usual simple self, making the presence of the skin bucket even more jarring and unsettling.`;
    }
  }
  return "";
}

export function applyUwUifiedModifier(selectedModifiers) {
  if (selectedModifiers.includes("UwU-ified")) {
    return " UWU PROTOCOL: Every character MUST speak in an extremely cutesy 'uwu/owo' style. This includes replacing 'r' and 'l' with 'w', using cutesy emoticons (e.g., >w<, ^-^, :3), and acting overly precious or 'kawaii' regardless of the situation. Dialogue should reflect this transformation consistently throughout the entire script.";
  }
  return "";
}