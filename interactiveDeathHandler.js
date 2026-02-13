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
    if (systemMessage.includes("If any character dies or is killed, they must revive or return to the plot later as if nothing detrimental happened to them")) {
        // Death is not permanent, do nothing to the system message.
        return;
    }

    deceasedNames.forEach(deadCharName => {
        // 1. Remove from the "MUST appear" list
        // Find: (The following characters MUST appear in the script. Use their names exactly as spelled here: )(.+?)(. You MUST NOT include)
        const charListRegex = /(The following characters MUST appear in the script\. Use their names exactly as spelled here: )([\s\S]+?)(\. You MUST NOT include)/s;
        const match1 = systemMessage.match(charListRegex);

        if (match1 && match1[2]) { // match1[2] is the list content
            const listPrefix = match1[1];
            const originalListContent = match1[2];
            const listSuffix = match1[3];
            
            // Split, trim, filter, remove dead character
            const namesArray = originalListContent.trim().split(/,\s*/);
            const currentList = namesArray.filter(name => name && name.trim() !== deadCharName);

            // Check if the character was actually in the list before replacement
            if (namesArray.includes(deadCharName)) {
                const newList = currentList.join(', ');
                
                // Construct the new list string, ensuring it fits back cleanly
                const newFullListString = listPrefix + newList + listSuffix;
                
                // Replace the entire block found by match1
                systemMessage = systemMessage.replace(match1[0], newFullListString); 
                charactersRemoved++;
            }
        }

        // 2. Remove description from the "Here are the descriptions" list
        // Find: (Here are the descriptions for the characters involved: )(.+?)(\n\nHere are notable relationships)
        // Using \s* and \n\n to capture the section boundaries correctly for template literal output
        const descSectionRegex = /(Here are the descriptions for the characters involved: )\s*([\s\S]+?)\s*(\n\nHere are notable relationships)/;
        const descMatch = systemMessage.match(descSectionRegex);

        if (descMatch) {
            const descPrefix = descMatch[1];
            let descriptionsBlock = descMatch[2].trim();
            const descSuffix = descMatch[3];
            
            const originalDescriptionsBlock = descriptionsBlock;

            const escapedName = deadCharName.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\$&');

            // Pattern to remove: " *Name: anything, followed by '; ' or end of block."
            if (descriptionsBlock.includes(`${deadCharName}:`)) {
                 // 1. Remove the target entry: Name: Description... up to next separator or end.
                 // Use a greedy match for content to ensure the whole description is captured.
                 let removalPattern = new RegExp(`\\s*${escapedName}:.*?(?:;\\s*|$)`, 's');
                 let newDescriptionsBlock = descriptionsBlock.replace(removalPattern, '');

                 // 2. Clean up resulting orphaned separators and whitespace.
                 newDescriptionsBlock = newDescriptionsBlock.replace(/; ; /g, '; ').trim();
                 // Collapse multiple semicolons
                 newDescriptionsBlock = newDescriptionsBlock.replace(/;\s*;/g, ';').trim();
                 
                 // Remove leading semicolon/space if one was orphaned at the start
                 if (newDescriptionsBlock.startsWith('; ')) {
                     newDescriptionsBlock = newDescriptionsBlock.substring(2).trim();
                 }

                 // Remove trailing semicolon if one remains
                 if (newDescriptionsBlock.endsWith(';')) {
                     newDescriptionsBlock = newDescriptionsBlock.substring(0, newDescriptionsBlock.length - 1).trim();
                 }

                 // Handle empty block case
                 if (newDescriptionsBlock.length === 0) {
                     newDescriptionsBlock = 'None.';
                 }
                 
                 // Only proceed if a substantial change occurred
                 if (newDescriptionsBlock !== originalDescriptionsBlock) {
                     
                     // Reconstruct the full block string
                     const newFullDescString = descPrefix + newDescriptionsBlock + descSuffix;
                     
                     // Replace the original match (which included prefix and suffix) with the new string
                     systemMessage = systemMessage.replace(descMatch[0], newFullDescString);
                 }
            }
        }
        
        // 3. Remove from the "Here are notable relationships" block
        const relationshipsRegex = /(Here are notable relationships between selected characters based on their descriptions: )([\s\S]+?)(\s*Additional Instructions and Modifiers to incorporate:)/;
        const relMatch = systemMessage.match(relationshipsRegex);

        if (relMatch) {
            const relPrefix = relMatch[1];
            let relationshipsBlock = relMatch[2].trim();
            const relSuffix = relMatch[3];
            
            const originalRelationshipsBlock = relationshipsBlock;
            
            // Need to use the escaped name from step 2 for safety
            const escapedNameForRelationships = deadCharName.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\$&');

            // Pattern to remove relationship sentences explicitly mentioning the dead character's mention of another character.
            // A relationship sentence ends with a period followed by a space, or the end of the block.
            // We use a non-greedy match.
            const deathPhrase = new RegExp(`${escapedNameForRelationships}'s description mentions.*?(?:\\. |$)`, 'gi');
            relationshipsBlock = relationshipsBlock.replace(deathPhrase, '').trim();

            // Clean up residual commas, periods, and excessive whitespace after removal
            relationshipsBlock = relationshipsBlock.replace(/\s*,\s*/g, ', ').trim();
            relationshipsBlock = relationshipsBlock.replace(/\s*\.\s*/g, '. ').trim();
            relationshipsBlock = relationshipsBlock.replace(/  +/g, ' ').trim();
            
            // Clean up leading/trailing orphaned periods or commas
            relationshipsBlock = relationshipsBlock.replace(/^[\s\.,]+/, '').trim();
            relationshipsBlock = relationshipsBlock.replace(/[\s\.,]+$/, '').trim();
            
            // If the block is empty now, replace with 'None mentioned.'
             if (relationshipsBlock === '' || relationshipsBlock === '.') {
                relationshipsBlock = 'None mentioned.';
            }

            if (relationshipsBlock !== originalRelationshipsBlock) {
                const newFullRelString = relPrefix + relationshipsBlock + relSuffix;
                // Replace the original match (which included prefix and suffix) with the new string
                systemMessage = systemMessage.replace(relMatch[0], newFullRelString);
            }
        }
        
    });

    // Final clean up of multiple newlines/whitespace that might have resulted from removals
    systemMessage = systemMessage.replace(/\n\s*\n/g, '\n\n').trim();
    
    // Display a note to the user in the output div (not stored in history)
    if (charactersRemoved > 0) {
        outputDiv.innerHTML += `<p style=\"color: #d32f2f; font-weight: bold; margin-top: 10px;\">[NARRATIVE UPDATE: ${deceasedNames.join(', ')} died and will be permanently removed from the story.]</p>`;
    }

    // Update the system message in the history
    conversationHistory[0].content = systemMessage;
    setConversationHistory(conversationHistory); // Update state
}