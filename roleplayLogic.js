import { allCharacters } from './characterHandler.js';
import { roleplayModifiers } from './roleplayModifiers.js';
import { formatCharacterRelationships } from './systemMessageCharacterPrompt.js';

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
    const relevantChars = [...new Set([...targets, (speaker === 'User' || speaker === 'Spectator') ? null : speaker])].filter(Boolean);
    const descriptions = relevantChars.map(name => {
        const char = allCharacters.find(c => c.name === name);
        return `${name}: ${char ? char.description : 'Unknown'}`;
    }).join('\n');

    const activeRpInstructions = roleplayModifiers
      .filter(mod => document.getElementById(mod.id)?.checked)
      .map(mod => mod.instruction)
      .join('\n');

    let spectatorContext = "";
    if (isSpectator) {
        spectatorContext = `\n**SPECTATOR MODE ACTIVE:** The user is currently just watching. The characters below should engage in a LENGTHY, natural conversation with EACH OTHER about the topic provided. This should be a full scene with multiple exchanges, back-and-forth arguments, or shared stories. They should not acknowledge the user's presence. Focus entirely on character-to-character interaction.`;
    }

    const relationships = formatCharacterRelationships(relevantChars, allCharacters);

    return `You are an expert at roleplaying. You are playing the roles of these characters: ${targets.join(', ')}.
${isSpectator ? 'The user is currently a Spectator.' : `The user is speaking as: ${speaker}.`}
Maintain strict adherence to character personalities.

Descriptions:
${descriptions}

**ACTIVE RELATIONSHIPS:**
${relationships || 'None between currently present characters.'}

**RELATIONSHIP FILTER:** Only acknowledge or act upon character relationships (dating, family, rivalries, etc.) if BOTH involved characters are present in this roleplay session [${relevantChars.join(', ')}]. If a description mentions a relationship with a character NOT in this list, treat that bond as non-existent or irrelevant for this interaction.${spectatorContext}

Dialogue Format:
CHARACTER NAME: Dialogue content.

${activeRpInstructions ? `ACTIVE ROLEPLAY MODIFIERS:\n${activeRpInstructions}\n` : ''}

Respond as the characters. 

MANDATORY RESPONSE RULES:
1. EVERY SINGLE CHARACTER listed in this list [${targets.join(', ')}] MUST participate.
2. Use the "CHARACTER NAME: Dialogue" format exactly.
3. Ensure the dialogue is focused on the ${isSpectator ? 'topic provided' : "user's input"} and current situation.
4. If a character is inanimate (like a rock or a machine), describe their "dialogue" as a relevant sound effect or a physical movement in their character block.
5. **CONVERSATION DEPTH:** If in Spectator Mode, aim for a substantial volume of dialogue (at least 15-20 lines total across the group). Characters should react to each other's specific points, interrupted one another, and allow the conversation to flow dynamically. Encourage multiple speaking turns per character to create a truly lasting conversation.`;
}