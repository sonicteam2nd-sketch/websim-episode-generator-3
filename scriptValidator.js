/**
 * Uses a second AI pass to verify the quality, completeness, and formatting of the generated script.
 * @param {string} script - The raw script generated in the first pass.
 * @param {string[]} characters - List of required characters.
 * @param {string[]} modifiers - List of active modifiers.
 * @returns {Promise<string>} The verified and potentially polished script.
 */
export async function verifyAndRefineScript(script, characters, modifiers, prompt = "", specificInclusion = "", luckInstructions = "") {
  let specificInclusionCheck = "";
  if (specificInclusion && specificInclusion.trim() !== "") {
    specificInclusionCheck = `\n9. **Specific Inclusion Check:** The user requested the following specific content: "${specificInclusion.trim()}". Verify that this content is integrated naturally into the narrative and that the AI did NOT copy the text verbatim, but instead interpreted it creatively. If it's missing or copied verbatim, rewrite the relevant sections to integrate it properly.`;
  }

  let luckCheck = "";
  if (luckInstructions && luckInstructions.trim() !== "") {
      luckCheck = `\n10. **Luck Effect Verification:** The following characters have special status effects: ${luckInstructions}. You MUST verify that these characters are present in the script and that their specific Buff, Taint, or Neutrality is clearly driving their behavior or the plot events around them. If the first pass ignored these effects, rewrite the scenes to incorporate them correctly.`;
  }

  try {
    const completion = await websim.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `You are a Script Quality Supervisor. Your task is to review the provided script and ensure it meets high standards:
1. **Completeness:** Does the story have a beginning, middle, and end? Does it conclude with "END."?
2. **Formatting:** Is it in the correct "CHARACTER NAME: Dialogue" format? Are scene headings used correctly?
3. **Character Integrity & Dialogue Accuracy:** Are all required characters (${characters.join(', ')}) present and acting according to their established personalities? Crucially, verify that every line of dialogue is correctly attributed to the right character—no character should speak as another, and names must be spelled exactly as provided.
4. **Modifier Adherence:** Are the requested modifiers (${modifiers.join(', ')}) correctly applied and influential?
5. **No Truncation:** Ensure the script wasn't cut off mid-sentence.
6. **Grammar & Coherence:** Ensure every line of dialogue and narration makes sense, flows logically, and is grammatically correct. Fix any typos or awkward phrasing.
7. **Modifier Name Stripping:** ABSOLUTELY REMOVE any literal mentions of modifier names (like "Gorefest:", "BLOODSHED:", or "[How Unfortunate Active]") if the first pass accidentally included them as headers or labels. The script should be seamless and immersive.
8. **Correct Character Names (UNACCEPTABLE TYPOS):** You MUST verify that every single character name from the enabled list (${characters.join(', ')}) is spelled exactly correct throughout the entire script. Even a singular typo in a character's name is UNACCEPTABLE. Be extremely meticulous about this.
11. **Tone and Safety Check:** Ensure the AI did NOT force characters into dangerous situations if the user's prompt was peaceful (unless a danger-based modifier is active). If the AI added unsolicited danger, remove those elements.
12. **PROMPT ALIGNMENT (CRITICAL):** The original user prompt was: "${prompt}". Verify that the script actually follows this plot. If the first pass went off the rails or ignored the prompt, rewrite the affected scenes to bring the story back to the user's original premise.${specificInclusionCheck}${luckCheck}

If the script is already excellent and perfectly follows the prompt, return it exactly as it is. 
If it is incomplete or has formatting errors, fix it and complete the story. 
Respond ONLY with the final, polished raw script text. No commentary.`
        },
        {
          role: "user",
          content: script
        }
      ]
    });

    return completion.content || script;
  } catch (error) {
    console.error("Script verification failed:", error);
    return script; // Fallback to original if verification fails
  }
}