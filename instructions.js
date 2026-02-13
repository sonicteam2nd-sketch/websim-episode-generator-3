export function setupInstructions() {
  const helpButton = document.getElementById('help-button');
  const instructionsOverlay = document.getElementById('instructions-overlay');
  
  instructionsOverlay.innerHTML = '<div id="instructions-box"></div>';
  const instructionsBox = document.getElementById('instructions-box');

  const renderInstructions = () => {
    instructionsBox.innerHTML = `
      <button id="close-instructions">&times;</button>
      <h2>How to Use</h2>
      <p>Welcome to the <strong>Sprunki Episode Generator</strong>! Follow these steps to create your unique scripts.</p>

      <h3 style="color: #4CAF50; border-bottom: 1px solid #ddd; margin-top: 20px;">1. Set Up Your Script</h3>
      <ul>
        <li><strong>Main Prompt:</strong> This is your story foundation. Describe the core plot, setting, and goal (e.g., "The group discovers an abandoned VHS tape that curses them").</li>
        <li><strong>Specific Inclusion:</strong> A powerful tool to force specific events, dialogue, or visual details (e.g., "Ensure Oren mentions his love for orange juice"). The AI is instructed to integrate these creatively, not just copy/paste them.</li>
        <li><strong>Length & Word Count:</strong> Set your target depth. <strong>Short (5k-15k)</strong> is great for quick skits; <strong>Long (100k+)</strong> attempts to create massive, sprawling epics. Note that non-interactive scripts are capped for stability, while Story Mode can go much longer.</li>
        <li><strong>AI Model:</strong> 
          <ul>
            <li><em>Fast:</em> Best for quick testing or simple prompts.</li>
            <li><em>Regular (Default):</em> Great balance of creativity and speed.</li>
            <li><em>Slow (Claude):</em> Highly recommended for complex character interactions and prose quality.</li>
            <li><em>Very Slow (o1):</em> Best for logical consistency in long, complex interactive runs.</li>
          </ul>
        </li>
      </ul>

      <h3 style="color: #4CAF50; border-bottom: 1px solid #ddd; margin-top: 20px;">2. Characters & Locations</h3>
      <p>You must select at least <strong>two</strong> characters to begin.</p>
      <ul>
        <li><strong>Locations:</strong> Select one or more settings to ground your story. From the bustling <em>Sprunkville City</em> to the eerie <em>Trash Town</em> or the neon-lit <em>Abgerny Arcade</em>, these choices help the AI visualize the environment.</li>
        <li><strong>Characters:</strong> Characters from the original Sprunki.</li>
        <li><strong>Miscellaneous Characters:</strong> Characters that are either extras to the original Sprunki, or are from numerous fan content about it, with some being more obscure than others. There are also some others that don't meet the previously mentioned criterias, but are in the section anyway.</li>
        <li><strong>RBF’s Characters:</strong> Characters made by RabieBubFan, the creator of this episode generator!</li>
        <li><strong>Vault Characters:</strong> Characters unlocked by finding some hidden codes. There should be a list somewhere around here…</li>
        <li><strong>Custom Characters:</strong> Characters that YOU can create! Use the <strong>Import/Export</strong> buttons in this section to save your creations to a file or load characters from others.</li>
      </ul>

      <h3 style="color: #4CAF50; border-bottom: 1px solid #ddd; margin-top: 20px;">3. Interactive Story Mode</h3>
      <p>Interactive Mode transforms the generator into a "Choose Your Own Adventure" game, generating the story in 800-word segments.</p>
      <ul>
        <li><strong>Dynamic Context:</strong> Every segment is added to the conversation history (up to 10 turns back), allowing the AI to remember your previous actions.</li>
        <li><strong>Death & Persistence:</strong> If the AI marks a character as "deceased" in its response, they are <strong>permanently removed</strong> from the required character list in the next segment.</li>
        <li><strong>Game Over:</strong> If you use "Specific Playable Character" and your chosen character dies, the run ends immediately!</li>
      </ul>

      <h3 style="color: #4CAF50; border-bottom: 1px solid #ddd; margin-top: 20px;">4. Roleplay (💬)</h3>
      <p>The Roleplay menu allows for live, back-and-forth interactions with characters. <strong>Note: This is a standalone feature and does not affect script generation.</strong></p>
      <ul>
        <li><strong>Chatting:</strong> Unlike the generator, Roleplay provides real-time responses. Select one or more characters in the "Speaking To" list to engage them in conversation.</li>
        <li><strong>Identity:</strong> You can chat as a "Guest" or choose a specific character to roleplay as from the "Speaking As" dropdown.</li>
        <li><strong>Spectator Mode:</strong> Toggle this to watch the selected characters have a natural, lengthy conversation with each other about a topic of your choice without user intervention.</li>
        <li><strong>RP Modifiers:</strong> Use the "Toggle RP Modifiers" button to apply unique behavioral constraints like <em>Drunk</em>, <em>Rhyme Time</em>, or <em>UwU-ified</em> specifically to the chat session.</li>
      </ul>

      <h3 style="color: #4CAF50; border-bottom: 1px solid #ddd; margin-top: 20px;">5. The Modifier Engine (🛠️)</h3>
      <p>These toggles shift the script's logic, tone, and environment. <strong>Note: These are optional goodies and are not required for generation!</strong></p>
      <ul>
        <li><strong>Synergies:</strong> Certain combinations trigger unique hidden logic (e.g., combining <em>Pyromania</em> with <em>White Coat</em> turns fire into freezing flames).</li>
        <li><strong>x2 Intensifier:</strong> This only affects <em>General</em> modifiers. It makes <em>Gorefest</em> more graphic, <em>Musical</em> more frequent, and <em>Swearing</em> more intense.</li>
        <li><strong>Overrides:</strong> Use the "Modifier Overrides" section in 🛠️ to manually assign roles, like choosing who becomes the werewolf in <em>Were-Trouble</em>.</li>
        <li><strong>True Chaos:</strong> A secret toggle that lets you bypass conflict checks. Use at your own risk of crashing the AI's logic!</li>
      </ul>

      <h3 style="color: #4CAF50; border-bottom: 1px solid #ddd; margin-top: 20px;">6. Headcanons (💭)</h3>
      <p>These are "Hard Rules" stored in your browser that allow you to refine character behavior beyond their base descriptions. <strong>Note: These are optional and not required for generation!</strong></p>
      <ul>
        <li><strong>Character Enforcement:</strong> Use headcanons to assign strict fears, secret motivations, or unique speech quirks (e.g., "Raddy is terrified of squirrels" or "Oren always talks about crypto"). The AI is instructed to treat these as non-negotiable facts.</li>
        <li><strong>Selective Lore:</strong> Each headcanon has a checkbox. You can build a massive library of lore and only enable the specific traits you want for your current story session.</li>
        <li><strong>Data Portability:</strong> Your headcanons stay in your browser. Use the <strong>Export Lore</strong> button to save your collection as a file, or <strong>Import Lore</strong> to load "Lore Packs" created by other users.</li>
      </ul>

      <h3 style="color: #4CAF50; border-bottom: 1px solid #ddd; margin-top: 20px;">7. Custom AUs (🎭)</h3>
      <p>Define an Alternative Universe to overhaul the entire script's logic, setting, and genre. <strong>Note: These are optional and not required for generation!</strong></p>
      <ul>
        <li><strong>The General Premise:</strong> This serves as the global foundation. It tells the AI the "What, Where, and Why" of the world (e.g., "The characters are all explorers on a steam-powered airship in a world of floating islands").</li>
        <li><strong>Character Shifts:</strong> AUs allow you to redefine character roles to fit the new setting. For example, in a Medieval AU, you could specify "Tunner is a Knight" or "Clukr is the Royal Blacksmith."</li>
        <li><strong>Single Reality:</strong> Only one AU can be active at a time to maintain narrative consistency. Select your active universe using the radio buttons in the AU menu.</li>
        <li><strong>Sharing Worlds:</strong> Use <strong>Import/Export AUs</strong> to share your complex world-building setups with friends or save them for future use.</li>
      </ul>

      <h3 style="color: #4CAF50; border-bottom: 1px solid #ddd; margin-top: 20px;">8. Luck Menu (🎲)</h3>
      <p>Take a gamble on your characters! <strong>Note: These are optional goodies and are not required for generation!</strong></p>
      <ul>
        <li><strong>Effect Ranks:</strong>
          <ul>
            <li><strong style="color: #4CAF50;">Buffs:</strong> Beneficial status effects that grant characters supernatural advantages, superior skills, or "Plot Armor" to help them succeed against all odds.</li>
            <li><strong style="color: #d32f2f;">Taints:</strong> Malicious curses or misfortunes that physically or socially hinder a character, often resulting in recurring injuries, bad luck, or tragic comedy.</li>
            <li><strong style="color: #2196F3;">Neutralities:</strong> Surreal behavioral or visual quirks that don't inherently help or harm the character, but force them to act or appear in bizarre ways (like speaking in rhyme or referring to themselves in the third person).</li>
          </ul>
        </li>
        <li><strong>The Rolls:</strong> You have <strong>5 rolls</strong> to assign these effects to characters of your choice.</li>
        <li><strong>Betting:</strong> Use the "Bet" dropdown to increase the odds (70% chance) of rolling a specific rank (Buff, Taint, or Neutrality).</li>
        <li><strong>Jackpot Mode:</strong> High stakes! Activating this doubles your total rolls and grants <strong>3 different effects</strong> to a character simultaneously per roll. Once activated, Jackpot Mode cannot be turned off until a script is generated!</li>
        <li><strong>Persistence:</strong> These effects are mandatory for the next generation and cannot be removed manually.</li>
        <li><strong>One-Time Use:</strong> Active luck effects <strong>wear off completely</strong> once a script is generated, allowing you to roll for fresh fates.</li>
        <li><strong>Replenishment:</strong> Your roll count replenishes back to 5 automatically only after a script is generated.</li>
        <li><strong>Selection Warning:</strong> The system will warn you if characters with active luck effects are not currently selected in your main list.</li>
      </ul>

      <h3 style="color: #4CAF50; border-bottom: 1px solid #ddd; margin-top: 20px;">9. Finalizing Your Creation</h3>
      <ul>
        <li><strong>Verification Pass:</strong> Non-interactive scripts undergo a second AI review to fix typos and ensure required characters weren't forgotten. You can view the original "Raw" output by clicking the brown button after generation.</li>
        <li><strong>Vault Secrets:</strong> Many characters are hidden. Look for clues in the Vault (🔑) or keep an eye out for hidden items in the environment...</li>
        <li><strong>Save Script:</strong> Downloads a clean text file of your creation. In Story Mode, this reconstructs the entire thread into one continuous document.</li>
      </ul>
      
      <p style="text-align: center; margin-top: 20px; font-weight: bold; color: #4CAF50;">Have fun and get funky!</p>
    `;

    document.getElementById('close-instructions').addEventListener('click', () => {
      instructionsOverlay.style.display = 'none';
    });
  };

  helpButton.addEventListener('click', () => {
    renderInstructions();
    instructionsOverlay.style.display = 'flex';
  });

  instructionsOverlay.addEventListener('click', (event) => {
    if (event.target === instructionsOverlay) {
      instructionsOverlay.style.display = 'none';
    }
  });
}

