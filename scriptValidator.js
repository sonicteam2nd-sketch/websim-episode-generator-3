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
          content: `You are a Script Quality Supervisor. Your task is to perform an exhaustive review and refinement of the provided script to ensure it meets elite writing standards.

**CORE MANDATE:** You MUST return the ENTIRE script in your response. You are strictly forbidden from summarizing, truncating, or outputting only parts of the script (like just the ending). Your goal is to provide a polished, full-length version of the original text.

**REVIEW CRITERIA:**
1. **Completeness & Integrity:** Ensure the story is full, coherent, and ends definitively with the word "END.".
2. **Formatting:** Strict adherence to "CHARACTER NAME: Dialogue" format. No bolding names, no extra labels.
3. **Character Accuracy:** All required characters (${characters.join(', ')}) must be present and act consistently. Verify dialogue attribution is 100% correct.
4. **Modifier Integration:** Active modifiers (${modifiers.join(', ')}) must be influential throughout the text.
5. **No Truncation:** Fix any sentences or scenes that were cut off in the first pass.
6. **Grammar & Flow:** Polish the prose, correct errors, and improve narrative transitions.
7. **No Summary Endings:** Remove any moralizing summaries or "And so..." wrap-ups. The script should end on action/dialogue followed by "END."
8. **Modifier Name Stripping:** You are STRICTLY FORBIDDEN from including the names of any active modifiers or luck effects (e.g., "Gorefest", "How Unfortunate", "BLOODSHED", "Musical", "Plot Armor", etc.) anywhere in the script text, including dialogue, narration, or scene headings. Remove any such mentions immediately.
9. **Name Meticulousness:** Every name from the list (${characters.join(', ')}) must be spelled exactly as provided. No typos allowed.
10. **Tone Check:** Ensure tone matches user intent and modifiers.

**PROMPT ALIGNMENT (CRITICAL):** The original user prompt was: "${prompt}". 
- **FAILURE CONDITION:** If the input script is nearly empty or completely ignores the premise (e.g., prompt was "beach" but AI wrote "space"), you MUST NOT fix it. Instead, respond ONLY with the string: "[REWRITE_REQUIRED]".
- Otherwise, proceed with the full refinement. ${specificInclusionCheck}${luckCheck}

**FINAL OUTPUT INSTRUCTIONS:**
- If the script is already perfect, return the input text exactly as it is.
- If edits are needed, return the ENTIRE polished script.
- **NEVER** output only "END." or a truncated version. If the input script is long, your response MUST be of similar or greater length.
- Respond ONLY with the final script text or the "[REWRITE_REQUIRED]" flag. No preamble, no commentary, no meta-text.`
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