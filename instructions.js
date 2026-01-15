export function setupInstructions() {
  const helpButton = document.getElementById('help-button');
  const instructionsOverlay = document.getElementById('instructions-overlay');
  const instructionsBox = document.getElementById('instructions-box');

  const renderInstructions = () => {
    instructionsBox.innerHTML = `
      <button id="close-instructions">&times;</button>
      <h2>How to Use</h2>
      <p>Welcome to the <strong>Sprunki Episode Generator</strong>! Follow these steps to create your unique scripts.</p>

      <h3 style="color: #4CAF50; border-bottom: 1px solid #ddd; margin-top: 20px;">1. Set Up Your Script</h3>
      <ul>
        <li><strong>Main Prompt:</strong> Describe the scenario or plot you want (e.g., "The group goes to a haunted carnival").</li>
        <li><strong>Specific Inclusion:</strong> Use this to ensure certain details appear (e.g., "Make sure Wenda wears a silly hat") without the AI just copying your text.</li>
        <li><strong>Length & Word Count:</strong> Use the slider or type a manual number to set the target length (5,000 to 500,000 words). <em>Note: Higher counts take significantly longer!</em></li>
        <li><strong>AI Model:</strong> Choose between Fast (GPT-4o-mini), Regular (GPT-4o), Slow (Claude 3.5), or Very Slow (o1-preview). Slower models generally produce more coherent and creative scripts.</li>
        <li><strong>Super Randomizer:</strong> Feeling adventurous? Click this button to instantly randomize your prompt, characters, modes, and modifiers!</li>
      </ul>

      <h3 style="color: #4CAF50; border-bottom: 1px solid #ddd; margin-top: 20px;">2. Character Selection</h3>
      <p>You must select at least <strong>two</strong> characters to begin.</p>
      <ul>
        <li><strong>Sections:</strong> Explore "Main", "Miscellaneous", "RabieBubFan's OC's", and "KATS".</li>
        <li><strong>Custom Characters:</strong> Create your own characters with unique descriptions at the bottom.</li>
        <li><strong>Vault Characters:</strong> Unlock hidden characters using secret codes in the Vault (🔑).</li>
      </ul>

      <h3 style="color: #4CAF50; border-bottom: 1px solid #ddd; margin-top: 20px;">3. Interactive Story Mode</h3>
      <p>Interactive Mode transforms the generator into a "Choose Your Own Adventure" game.</p>
      <ul>
        <li><strong>Dynamic Narratives:</strong> The AI remembers your choices and consequences.</li>
        <li><strong>Death & Persistence:</strong> Character deaths are permanent (unless revived by modifiers).</li>
        <li><strong>Configurable Gameplay:</strong> Toggle playable characters or enable custom text inputs in the 🛠️ menu.</li>
      </ul>

      <h3 style="color: #4CAF50; border-bottom: 1px solid #ddd; margin-top: 20px;">4. Modifiers & Lore (🛠️ & 💭)</h3>
      <p>Modifiers and Headcanons provide the "logic" the AI must follow when building your world.</p>
      <ul>
        <li><strong>The Modifier Engine (🛠️):</strong> Search for specific effects. 
          <ul>
            <li><strong>x2 Intensifier:</strong> Boosts General effects (like <em>Gorefest</em>) to extreme levels.</li>
            <li><strong>How Unfortunate:</strong> Randomly activates extra modifiers you haven't picked.</li>
            <li><strong>Targeting:</strong> Assign specific characters to modifier roles (e.g., who becomes the werewolf).</li>
          </ul>
        </li>
        <li><strong>Custom Lore (💭):</strong> Headcanons act as "Hard Rules." If a headcanon says a character "hates blue," the AI is prohibited from giving them blue items.</li>
      </ul>

      <h3 style="color: #4CAF50; border-bottom: 1px solid #ddd; margin-top: 20px;">5. Finalizing Your Creation</h3>
      <ul>
        <li>Click <strong>Generate Episode Script</strong> to start.</li>
        <li><strong>Verification Pass:</strong> The AI automatically reviews non-interactive scripts to fix typos, ensure character integrity, and verify that 100% of character names are spelled correctly.</li>
        <li>Once finished, use <strong>Save Script (.txt)</strong> to keep your work!</li>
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

