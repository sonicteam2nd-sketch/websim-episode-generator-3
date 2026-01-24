export function applyParanOrenModifier(selectedModifiers, checkedCharacters) {
  if (selectedModifiers.includes("ParanOren") && checkedCharacters.includes("Oren")) {
    return " Oren, and ONLY Oren, is being continuously stalked and pursued by an untalking green figure only he is able to see. Any other character cannot see or interact with this figure, and it is physically incapable of interacting with anyone but Oren. While this figure is excruciatingly slow, if it were to even slightly touch Oren, he will immediately have a seizure. The figure hates direct eye contact, and will speed up a bit if Oren were to stare at it for too long.";
  }
  return "";
}

export function applyBackAt87Modifier(selectedModifiers, checkedCharacters, inanimateCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("Back at '87")) {
    const sentient = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentient.length > 0) {
      const manualTarget = modifierTargets['back-87'];
      const victim = (manualTarget && sentient.includes(manualTarget)) ? manualTarget : sentient[Math.floor(Math.random() * sentient.length)];
      return ` A shocking and gruesome event must occur: ${victim} will be violently bitten directly on their frontal lobe. This injury is not fatal but causes immediate and permanent brain damage. For the entire remainder of the script, ${victim}'s speech patterns, intelligence, and behavior must be drastically and tragically altered to reflect this severe neurological trauma.`;
    }
  }
  return "";
}

export function applySummerCarModifier(selectedModifiers) {
  if (selectedModifiers.includes("Summer Car")) {
    return " A 'My Summer Car' style death system is in effect: every single time a character dies or is killed, you MUST immediately insert a stylized 'NEWSPAPER' break in the script. This newspaper section must contain: 1. A few random, humorous, or bizarre advertisements for local services or products. 2. A headline describing the death. 3. A detailed visual description of a photograph showing the aftermath or the moment of death. 4. Beneath the photo description, the text: '[CHARACTER NAME] HAS DIED TO [CAUSE OF DEATH]'. This newspaper section should be clearly delimited from the rest of the scene.";
  }
  return "";
}

export function applySpreadModifier(selectedModifiers, checkedCharacters, inanimateCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("SPREAD")) {
    const sentientChars = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    const manualTarget = modifierTargets['spread-victim'];
    const firstVictim = (manualTarget && sentientChars.includes(manualTarget)) 
        ? manualTarget 
        : (sentientChars.length > 0 ? sentientChars[Math.floor(Math.random() * sentientChars.length)] : "A character");

    return ` The "SPREAD" event must occur precisely as follows:
1. **At the 25% (Quarter) point:** A giant, weird-looking tree manifests out of nowhere in the center of town. Characters MUST notice and comment on its sudden, inexplicable appearance, though it remains inert for now.
2. **At the 50% (Halfway) point:** ${firstVictim} begins to undergo a horrific and agonizing transformation, their skin and limbs slowly turning into solid wood. Shortly after, a few other random characters suffer the same wooden fate.
3. **The Escape:** Realizing the tree's radius is the source of the "spread," the remaining survivors MUST make the difficult decision to abandon their wooden friends and flee the town. This abandonment should be depicted as traumatic.
4. **Conclusion:** Once safely outside the town's limits, the survivors must resume the original plot from where it was interrupted, though they are now visibly traumatized and saddened by the loss of their companions. The wooden characters are permanently removed from the story.`;
  }
  return "";
}

export function applyYandereTunnerModifier(selectedModifiers, checkedCharacters) {
  if (selectedModifiers.includes("Yandere Tunner") && checkedCharacters.includes("Tunner") && checkedCharacters.includes("Simon")) {
    const target = "Simon";

    return ` Tunner's personality is COMPLETELY DISREGARDED. He is now a terrifyingly obsessive "Yandere" character specifically focused on ${target}. Tunner stalks ${target} from the shadows, collects items ${target} has touched, and displays extreme, violent jealousy toward anyone who interacts with ${target}. He will go to any length—including kidnapping, threats, or murder—to ensure ${target} stays by his side forever and that no one else can have him. ${target} should feel increasingly unsettled or endangered by Tunner's suffocating and unhinged attention.`;
  }
  return "";
}

export function applySkinningModifier(selectedModifiers, checkedCharacters, inanimateCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("The Skinning")) {
    const sentientChars = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentientChars.length > 0) {
      const manualTarget = modifierTargets['skinning-victim'];
      const victim = (manualTarget && sentientChars.includes(manualTarget)) 
          ? manualTarget 
          : sentientChars[Math.floor(Math.random() * sentientChars.length)];

      return ` Precisely at the 75% point (the three-quarter mark) of the script, a horrific event must occur: ${victim}'s skin is suddenly and magically removed in its entirety. This process is instantaneous and extremely graphic. ${victim} MUST remain alive and conscious, forced to spend the entire remainder of the script in this raw, skinless, and agonizing state. Other characters should react with appropriate horror, and ${victim}'s dialogue and actions should reflect their intense physical suffering.`;
    }
  }
  return "";
}

export function applyYeahThatsMeModifier(selectedModifiers, checkedCharacters, inanimateCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("Yeah, thats me.")) {
    const sentientChars = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentientChars.length > 0) {
      const manualTarget = modifierTargets['yeah-thats-me'];
      const narrator = (manualTarget && sentientChars.includes(manualTarget)) 
          ? manualTarget 
          : sentientChars[Math.floor(Math.random() * sentientChars.length)];

      return ` The script MUST follow a specific non-linear opening structure:
1. **The Hook:** Start immediately with an "INT. ??? - ???" scene showing an extremely chaotic, dangerous, or absurd situation already at its peak, involving ${narrator}.
2. **The Freeze:** At the height of the tension, the action must 'freeze'. ${narrator} then narrates directly to the audience: "Yep, that's me. You're probably wondering how I got in this situation. Well, here's how it started."
3. **The Reset:** The script then transitions to "INT. [ACTUAL START LOCATION] - [ACTUAL START TIME]" and continues the story normally.
4. **The Payoff:** The exact chaotic scene depicted in the opening MUST occur again, naturally and with full buildup, much later in the script (near the very end), providing context for the cold open.`;
    }
  }
  return "";
}

export function applyAfterAllOfTheWastedYearsModifier(selectedModifiers, checkedCharacters, inanimateCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("After All Of The Wasted Years")) {
    const sentient = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentient.length >= 2) {
      const manualSubject = modifierTargets['wasted-years-subject'];
      const subject = (manualSubject && sentient.includes(manualSubject)) ? manualSubject : sentient[Math.floor(Math.random() * sentient.length)];
      
      const remaining = sentient.filter(n => n !== subject);
      const manualObject = modifierTargets['wasted-years-object'];
      const object = (manualObject && remaining.includes(manualObject)) ? manualObject : remaining[Math.floor(Math.random() * remaining.length)];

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

      return ` A horrific "CUPCAKES HD" event MUST occur: 
1. **The Invitation:** ${baker} will cheerfully ask ${victim} to come over and help bake cupcakes. ${victim} must accept and arrive at ${baker}'s house.
2. **The Ambush:** Immediately upon entry, ${baker} knocks ${victim} unconscious before they can react.
3. **The Harvest:** ${victim} awakens restrained and immobile. ${baker}, while acting completely innocent and saying cheerful, wholesome things (without showing any hint of madness or anger), uses a chainsaw to slowly slice off ${victim}'s limbs while they are still alive. This process must be depicted as lengthy and agonizing.
4. **The End:** Still maintaining a sweet, innocent tone, ${baker} finally saws directly into ${victim}'s chest, causing them to succumb to their injuries.
5. **The Sale:** ${baker} bakes the remains into cupcakes and successfully sells them at a local stand. ${baker} MUST NOT break character or get caught. Describe the contrast between ${baker}'s pleasant words and the graphic, chainsaw-based carnage.`;
    }
  }
  return "";
}

export function applyUghModifier(selectedModifiers) {
  if (selectedModifiers.includes("Ugh")) {
    return " Style the entire script like an edgy early-2000s Newgrounds flash animation. This involves: crude, irreverent humor; sudden bursts of hyper-violence; character movements described as 'choppy,' 'stiff,' or 'tweened'; and sound effects explicitly described as low-bitrate digital files (e.g., [SQUISH.WAV], [TANK_EXPLOSION.MP3]). The tone should be cynical and fast-paced, occasionally incorporating classic Flash culture tropes like the Newgrounds Tank, simplistic gradient backgrounds, or a 'Loading' screen gag. Characters should act with a specific brand of early-web 'randomness' and occasional fourth-wall-breaking cynicism.";
  }
  return "";
}

export function applyPropertyOfWilliamModifier(selectedModifiers) {
  if (selectedModifiers.includes("Property Of William")) {
    return " The entire script MUST be written in the style of a classic William Shakespeare play. This requires: 1. **Early Modern English:** Use archaic pronouns and verbs (e.g., 'thee', 'thou', 'art', 'hath', 'doth', 'behold'). 2. **Poetic Prose:** Dialogue should be dramatic, using elaborate metaphors, rhythmic patterns (like iambic pentameter where possible), and flowery descriptions. 3. **Theatrical Structure:** Use theatrical scene numbering and stage directions (e.g., [Enter OREN and PINKI], [Exeunt], [Alarum], [Aside]). 4. **Soliloquies:** Characters should occasionally speak their internal thoughts directly to the audience in long, dramatic monologues. Transform the mundane prompt into a grand tragedy or a high-spirited comedy of errors, maintaining a dignified yet theatrical tone throughout.";
  }
  return "";
}

export function applyFiveNightsModifier(selectedModifiers, checkedCharacters, inanimateCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("Five Nights")) {
    const sentient = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentient.length >= 6) {
      // Helper to pick a target or random
      const getRole = (targetKey, pool) => {
        const manual = modifierTargets[targetKey];
        if (manual && pool.includes(manual)) {
          return manual;
        }
        return pool[Math.floor(Math.random() * pool.length)];
      };

      const guard = getRole('five-nights-guard', sentient);
      let remaining = sentient.filter(n => n !== guard);
      
      const phoneGuy = getRole('five-nights-phone', remaining);
      remaining = remaining.filter(n => n !== phoneGuy);

      const animatronics = [];
      for (let i = 1; i <= 4; i++) {
        const char = getRole(`five-nights-animatronic${i}`, remaining);
        animatronics.push(char);
        remaining = remaining.filter(n => n !== char);
      }

      return ` The script is now a Five Nights at Freddy's (FNAF) survival horror story:
1. **The Setting:** A dark, creepy, and dilapidated family pizzeria at midnight.
2. **The Night Guard:** ${guard} is the night security guard, trapped in the office. They must manage limited power, check security cameras, and close blast doors to survive.
3. **The Phone Guy:** ${phoneGuy} provides cryptic, unsettling advice and exposition via recorded phone calls or a flickering monitor at the start of scenes.
4. **The Animatronics:** 
    - ${animatronics[0]}, ${animatronics[1]}, and ${animatronics[2]} are the standard hostile animatronics. They twitch, make mechanical screeches, and slowly close in on ${guard}'s office from various directions.
    - ${animatronics[3]} behaves specifically like Foxy from the first game: they stay hidden behind a curtain in a 'Pirate Cove' area. They are reclusive and only sprint down the hallway at blinding speeds if ${guard} checks (or fails to check) their camera at the wrong frequency. If they reach the door, they will bang on it loudly, significantly draining the office's limited power.
5. **The Atmosphere:** Focus on suspense, jump-scares, flickering lights, and the mechanical, uncanny nature of the animatronic characters. The goal for ${guard} is to survive until 6:00 AM.`;
    }
  }
  return "";
}

export function applyBoiledFraudModifier(selectedModifiers, checkedCharacters, inanimateCharacters, modifierTargets = {}) {
  if (selectedModifiers.includes("Boiled Fraud")) {
    const sentient = checkedCharacters.filter(name => !inanimateCharacters.has(name));
    if (sentient.length >= 2) {
      const manualTarget = modifierTargets['boiled-fraud'];
      const fraud = (manualTarget && sentient.includes(manualTarget)) 
          ? manualTarget 
          : sentient[Math.floor(Math.random() * sentient.length)];
      
      return ` A shocking revelation occurs much later in the script: ${fraud} is suddenly unmasked or revealed to be nothing more than a regular, non-sentient lobster wearing a highly convincing costume. Prior to this moment, there MUST be absolutely no hints, clues, or strange behaviors suggesting ${fraud} is anything other than their normal self. Immediately following the reveal, the other characters must react with swift, collective resolve by bringing out a large pot of water, bringing it to a boil, and promptly boiling the lobster alive. Once the "fraud" has been dealt with, the characters must resume the original plot and tone as if the event was a necessary but minor distraction.`;
    }
  }
  return "";
}