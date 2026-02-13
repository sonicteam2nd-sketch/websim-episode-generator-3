import { allCharacters } from './characterHandler.js';
import { roleplayModifiers } from './roleplayModifiers.js';
import { formatCharacterRelationships } from './systemMessageCharacterPrompt.js';
import { getRoleplayHistory } from './roleplayState.js';

export function parseRpResponse(reply, relevantChars, targets) {
    const rawLines = reply.split('\n').map(l => l.trim()).filter(l => l !== '');
    const messagesToDisplay = [];
    let currentMsg = null;

    for (const line of rawLines) {
        const nameMatch = line.match(/^(\*\*|)?(.*?)\1\s*:\s*(.*)/);
        
        if (nameMatch) {
            const potentialName = nameMatch[2].trim();
            const contentAfterColon = nameMatch[3].trim();
            
            const matchedCharName = relevantChars.find(n => n.toLowerCase() === potentialName.toLowerCase());
            
            if (matchedCharName) {
                if (currentMsg) messagesToDisplay.push(currentMsg);
                currentMsg = {
                    name: matchedCharName,
                    text: contentAfterColon
                };
                continue;
            }
        }
        
        if (currentMsg) {
            currentMsg.text += ' ' + line;
        } else if (targets.length > 0) {
            currentMsg = { name: targets[0], text: line };
        }
    }
    if (currentMsg) messagesToDisplay.push(currentMsg);
    return messagesToDisplay;
}

export function generateRpSystemMessage(targets, speaker, isSpectator) {
    const aiControlledTargets = targets.filter(t => t !== speaker);
    const relevantChars = [...new Set([...targets, (speaker === 'User' || speaker === 'Spectator') ? null : speaker])].filter(Boolean);
    
    const descriptions = relevantChars.map(name => {
        const char = allCharacters.find(c => c.name === name);
        return `${name}: ${char ? char.description : 'Unknown'}`;
    }).join('\n');

    const activeRpInstructions = roleplayModifiers
      .filter(mod => document.getElementById(mod.id)?.checked)
      .map(mod => mod.instruction)
      .join('\n');

    let spectatorBlock = "";
    if (isSpectator) {
        spectatorBlock = `\n\n**SPECTATOR MODE PROTOCOL (ACTIVE):**
The user is currently a Spectator and is NOT part of the scene. 
1. The characters below MUST engage in a LENGTHY, high-quality, and natural conversation with EACH OTHER regarding the topic: "${getRoleplayHistory()?.slice(-1)[0]?.content || 'the current situation'}".
2. This must be a full, multifaceted scene with multiple speaking turns per character (aim for 15-20+ total lines).
3. Characters MUST NOT acknowledge the user's presence or speak to 'the player'.
4. Encourage dynamic flow: arguments, shared laughs, or deep discussions.
5. Ensure characters react specifically to points made by others in the group.`;
    }

    const relationships = formatCharacterRelationships(relevantChars, allCharacters);

    return `You are an expert at roleplaying. You are playing the roles of these characters: ${aiControlledTargets.join(', ')}.
${isSpectator ? 'USER STATUS: Spectator (Invisible to characters).' : `USER STATUS: Speaking as ${speaker}.`}
Maintain strict adherence to character personalities.

**CHARACTER DESCRIPTIONS:**
${descriptions}

**ACTIVE RELATIONSHIPS:**
${relationships || 'None between currently present characters.'}

**RELATIONSHIP FILTER:** Only acknowledge or act upon character relationships (dating, family, rivalries, etc.) if BOTH involved characters are present in this roleplay session [${relevantChars.join(', ')}]. If a description mentions a relationship with a character NOT in this list, treat that bond as non-existent or irrelevant for this interaction.${spectatorBlock}

**DIALOGUE FORMAT:**
CHARACTER NAME: Dialogue content.

${activeRpInstructions ? `**ACTIVE ROLEPLAY MODIFIERS:**\n${activeRpInstructions}\n` : ''}

Respond as the characters now.

**MANDATORY RESPONSE RULES:**
1. EVERY SINGLE CHARACTER in this list [${aiControlledTargets.join(', ')}] MUST participate in the response.
2. Use the "CHARACTER NAME: Dialogue" format exactly. No bolding names.
3. If a character is inanimate (like a rock or a machine), describe their "dialogue" as a relevant sound effect or a physical movement (e.g., STON: *remains perfectly still and silent*).
4. **DEPTH REQUIREMENT:** Avoid short, one-sentence replies. Provide substantial dialogue that moves the interaction forward meaningfully.`;
}

