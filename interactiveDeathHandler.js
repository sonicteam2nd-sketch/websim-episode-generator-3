import { getConversationHistory, setConversationHistory } from './interactiveState.js';

/**
 * Updates the system message (first entry in history) to permanently exclude deceased characters.
 * @param {string[]} deceasedNames - Array of characters who died permanently.
 * @param {object} outputDiv - The output div element for displaying feedback.
 */
export function updateSystemMessageForDeaths(deceasedNames, outputDiv) {
    const conversationHistory = getConversationHistory();
    if (deceasedNames.length === 0 || conversationHistory.length === 0 || conversationHistory[0].role !== 'system') return;

    let systemMessage = conversationHistory[0].content;
    let charactersRemoved = 0;

    // Check if the death permanence is overridden by the Aw- HUH?!? modifier
    if (systemMessage.includes("The 'Aw- HUH?!?' effect is active. If any character dies or is killed, they must revive")) {
        // Death is not permanent, do nothing to the system message.
        return;
    }

    deceasedNames.forEach(deadCharName => {
        // 1. Remove from the "MUST appear" list
        // Note: The list ends before the literal string ". You MUST NOT include any other characters"
        const charListRegex = /The following characters MUST appear in the script\. Use their names exactly as spelled here: (.*?)\. You MUST NOT include/s;
        const match1 = systemMessage.match(charListRegex);

        if (match1 && match1[1]) {
            const originalListContent = match1[1];
            // Split, trim, filter, remove dead character
            const currentList = originalListContent.trim().split(/,\\s*/).map(name => name.trim()).filter(name => name && name !== deadCharName);

            // Check if the character was actually in the list before replacement
            if (originalListContent.includes(deadCharName)) {
                const newList = currentList.join(', ');
                // Replace the original list content with the new list
                systemMessage = systemMessage.replace(originalListContent, newList); 
                charactersRemoved++;
            }
        }

        // 2. Remove description from the "Here are the descriptions" list
        // The description block ends before "\n\nHere are notable relationships"
        const descSectionRegex = /(Here are the descriptions for the characters involved: )(.+?)(\\n\\nHere are notable relationships)/s;
        const descMatch = systemMessage.match(descSectionRegex);

        if (descMatch) {
            let descriptionsBlock = descMatch[2].trim();
            const originalDescriptionsBlock = descriptionsBlock;

            const escapedName = deadCharName.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&');

            // Pattern to remove: " *Name: anything, followed by '; ' or end of block."
            // We ensure that we only remove if the name is found in the block to avoid needless replacement.
            if (descriptionsBlock.includes(`${deadCharName}:`)) {
                 let removalPattern = new RegExp(` *${escapedName}:.*?(?:; |$)`, 's');
                 let newDescriptionsBlock = descriptionsBlock.replace(removalPattern, '');

                 // Clean up any double spaces, leading/trailing semicolons, or extra whitespace introduced by removal
                 newDescriptionsBlock = newDescriptionsBlock.replace(/; ; /g, '; ').trim();
                 if (newDescriptionsBlock.startsWith('; ')) {
                     newDescriptionsBlock = newDescriptionsBlock.substring(2).trim();
                 }
                 if (newDescriptionsBlock.endsWith(';')) {
                     newDescriptionsBlock = newDescriptionsBlock.substring(0, newDescriptionsBlock.length - 1).trim();
                 }

                 // Replace the original description block content in the system message
                 systemMessage = systemMessage.replace(originalDescriptionsBlock, newDescriptionsBlock);
            }
        }
    });

    // Display a note to the user in the output div (not stored in history)
    if (charactersRemoved > 0) {
        outputDiv.innerHTML += `<p style=\"color: #d32f2f; font-weight: bold; margin-top: 10px;\">[NARRATIVE UPDATE: ${deceasedNames.join(', ')} died and will be permanently removed from the story.]</p>`;
    }

    // Update the system message in the history
    conversationHistory[0].content = systemMessage;
    setConversationHistory(conversationHistory); // Update state
}