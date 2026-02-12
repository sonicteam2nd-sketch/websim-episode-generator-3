import { allCharacters, unlockedVaultCharacterIds, getSelectedCharactersWithDescriptions } from './characterHandler.js';
import { roleplayModifiers } from './roleplayModifiers.js';

let roleplayHistory = [];
let isAiTyping = false;

export function setupRoleplay() {
  const roleplayOverlay = document.getElementById('roleplay-overlay');
  
  roleplayOverlay.innerHTML = `
    <div id="roleplay-box" style="width: 100%; max-width: 600px; height: 90vh; display: flex; flex-direction: column;">
      <button id="close-roleplay">&times;</button>
      <h2>Roleplay</h2>
      <p style="font-size: 0.9em; color: #777; margin-bottom: 10px;">Chat with the characters! You can also select a character to speak as.</p>
      
      <div id="roleplay-settings" style="display: flex; flex-direction: column; gap: 10px; margin-bottom: 15px; padding-bottom: 10px; border-bottom: 1px solid #ddd;">
        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
          <div style="flex: 1; min-width: 150px;">
            <label style="font-size: 0.8em; font-weight: bold; display: block; margin-bottom: 4px;">Speaking To:</label>
            <select id="rp-target-select" multiple style="width: 100%; height: 60px; padding: 5px; border-radius: 6px; border: 1px solid #ccc; font-size: 0.9em;">
            </select>
          </div>
          <div style="flex: 1; min-width: 150px;">
            <label style="font-size: 0.8em; font-weight: bold; display: block; margin-bottom: 4px;">Speaking As:</label>
            <select id="rp-self-select" style="width: 100%; padding: 8px; border-radius: 6px; border: 1px solid #ccc; font-size: 0.9em;">
              <option value="User">Guest (You)</option>
            </select>
            <div style="display: flex; align-items: center; gap: 6px; margin-top: 5px;">
               <input type="checkbox" id="rp-spectator-toggle" style="width: 16px; height: 16px;">
               <label for="rp-spectator-toggle" style="font-size: 0.8em; font-weight: bold; cursor: pointer; color: #1b5e20;">Spectator Mode</label>
            </div>
          </div>
        </div>

        <div id="rp-modifiers-section" style="margin-top: 5px;">
           <button id="toggle-rp-modifiers" style="width: 100%; padding: 6px; font-size: 13px; background: #4CAF50; margin-bottom: 5px;">Toggle RP Modifiers</button>
           <div id="rp-modifiers-list" style="display: none; padding: 10px; background: rgba(0,0,0,0.05); border-radius: 8px; max-height: 120px; overflow-y: auto; border: 1px solid #ddd; margin-bottom: 10px;">
              ${roleplayModifiers.map(mod => `
                <div class="rp-mod-item" style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
                  <input type="checkbox" id="${mod.id}" class="rp-mod-checkbox" style="width: 16px; height: 16px;">
                  <label for="${mod.id}" style="font-size: 0.85em; cursor: pointer;"><strong>${mod.name}</strong> - <span style="font-size: 0.9em; opacity: 0.8;">${mod.description}</span></label>
                </div>
              `).join('')}
           </div>
        </div>

        <button id="reset-rp" style="padding: 5px 10px; font-size: 12px; background: #666; width: fit-content; align-self: flex-end; margin-top: -5px;">Reset Conversation</button>
      </div>

      <div id="rp-chat-log" style="flex-grow: 1; overflow-y: auto; background: rgba(0,0,0,0.03); padding: 15px; border-radius: 8px; display: flex; flex-direction: column; gap: 12px; margin-bottom: 5px;">
        <div class="rp-message system" style="font-style: italic; color: #888; text-align: center; font-size: 0.85em;">Select characters and start typing to begin the roleplay...</div>
      </div>

      <div id="rp-typing-status" style="height: 24px; font-size: 0.85em; font-weight: 800; color: #1b5e20; padding: 2px 10px; margin-bottom: 10px; opacity: 0; visibility: hidden; transition: opacity 0.3s, visibility 0.3s; background: rgba(27, 94, 32, 0.1); border-radius: 4px; width: fit-content; margin-left: 15px; border-left: 3px solid #1b5e20; display: flex; align-items: center;"></div>

      <div id="rp-input-container" style="display: flex; gap: 10px; align-items: flex-end;">
        <textarea id="rp-input" placeholder="Type your message..." style="flex-grow: 1; height: 60px; margin-bottom: 0; resize: none; font-size: 0.95em;"></textarea>
        <button id="rp-send" style="height: 60px; width: 60px; padding: 0; display: flex; align-items: center; justify-content: center; font-size: 24px;">🚀</button>
      </div>
    </div>
  `;

  const roleplayButton = document.getElementById('roleplay-button');
  const closeButton = document.getElementById('close-roleplay');
  const chatLog = document.getElementById('rp-chat-log');
  const inputField = document.getElementById('rp-input');
  const sendButton = document.getElementById('rp-send');
  const targetSelect = document.getElementById('rp-target-select');
  const selfSelect = document.getElementById('rp-self-select');
  const spectatorToggle = document.getElementById('rp-spectator-toggle');
  const resetButton = document.getElementById('reset-rp');
  const toggleModsBtn = document.getElementById('toggle-rp-modifiers');
  const modsListDiv = document.getElementById('rp-modifiers-list');
  const typingStatusDiv = document.getElementById('rp-typing-status');

  // Handle RP Modifiers Toggle
  toggleModsBtn.addEventListener('click', () => {
    const isHidden = modsListDiv.style.display === 'none';
    modsListDiv.style.display = isHidden ? 'block' : 'none';
    toggleModsBtn.textContent = isHidden ? 'Hide RP Modifiers' : 'Show RP Modifiers';
  });

  // Spectator mode logic
  spectatorToggle.addEventListener('change', () => {
    selfSelect.disabled = spectatorToggle.checked;
    if (spectatorToggle.checked) {
      selfSelect.style.opacity = '0.5';
      inputField.placeholder = "Enter a topic for the characters to discuss...";
    } else {
      selfSelect.style.opacity = '1';
      inputField.placeholder = "Type your message...";
    }
    localStorage.setItem('rp-spectator-active', spectatorToggle.checked);
  });

  if (localStorage.getItem('rp-spectator-active') === 'true') {
    spectatorToggle.checked = true;
    selfSelect.disabled = true;
    selfSelect.style.opacity = '0.5';
    inputField.placeholder = "Enter a topic for the characters to discuss...";
  }

  // Load saved RP modifiers
  roleplayModifiers.forEach(mod => {
    const cb = document.getElementById(mod.id);
    if (cb) {
      cb.checked = localStorage.getItem(`active-${mod.id}`) === 'true';
      cb.addEventListener('change', () => {
        localStorage.setItem(`active-${mod.id}`, cb.checked);
      });
    }
  });

  function populateDropdowns() {
    const selected = getSelectedCharactersWithDescriptions().map(c => c.name);
    const available = allCharacters.filter(c => !c.isVault || unlockedVaultCharacterIds.has(c.id)).map(c => c.name);
    
    // Sort available characters so selected ones come first
    const sorted = [...new Set([...selected, ...available])];

    const prevTargets = Array.from(targetSelect.selectedOptions).map(o => o.value);
    const prevSelf = selfSelect.value;

    targetSelect.innerHTML = '';
    selfSelect.innerHTML = '<option value="User">Guest (You)</option>';

    sorted.forEach(name => {
      const optT = document.createElement('option');
      optT.value = name;
      optT.textContent = name;
      if (prevTargets.includes(name)) optT.selected = true;
      targetSelect.appendChild(optT);

      const optS = document.createElement('option');
      optS.value = name;
      optS.textContent = name;
      if (prevSelf === name) optS.selected = true;
      selfSelect.appendChild(optS);
    });

    if (targetSelect.selectedOptions.length === 0 && selected.length > 0) {
        // Default to first selected character if nothing chosen
        targetSelect.options[sorted.indexOf(selected[0])].selected = true;
    }
  }

  function appendMessage(role, name, text) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `rp-message ${role}`;
    msgDiv.style.cssText = `
        max-width: 85%;
        padding: 10px 14px;
        border-radius: 12px;
        line-height: 1.4;
        font-size: 0.95em;
        position: relative;
    `;

    const isDark = document.body.classList.contains('dark-mode');

    if (role === 'user') {
      msgDiv.style.alignSelf = 'flex-end';
      msgDiv.style.backgroundColor = isDark ? '#2e7d32' : '#e8f5e9';
      msgDiv.style.border = isDark ? '1px solid #1b5e20' : '1px solid #c8e6c9';
      
      if (name === 'Spectator') {
          msgDiv.style.fontStyle = 'italic';
          msgDiv.innerHTML = `<strong>Topic:</strong> ${text}`;
      } else {
          msgDiv.innerHTML = `<strong>${name}:</strong> ${text}`;
      }
    } else if (role === 'assistant') {
      msgDiv.style.alignSelf = 'flex-start';
      msgDiv.style.backgroundColor = isDark ? '#333' : '#fff';
      msgDiv.style.border = isDark ? '1px solid #444' : '1px solid #eee';
      msgDiv.style.boxShadow = '0 2px 5px rgba(0,0,0,0.05)';
      msgDiv.innerHTML = `<strong>${name}:</strong> ${text}`;
    }

    chatLog.appendChild(msgDiv);
    chatLog.scrollTop = chatLog.scrollHeight;
  }

  async function handleSend() {
    if (isAiTyping) return;
    const text = inputField.value.trim();
    if (!text) return;

    const isSpectator = spectatorToggle.checked;
    const speaker = isSpectator ? 'Spectator' : selfSelect.value;
    const targets = Array.from(targetSelect.selectedOptions).map(o => o.value);
    
    if (targets.length === 0) {
        alert("Please select at least one character to talk to.");
        return;
    }

    inputField.value = '';
    appendMessage('user', speaker, text);
    
    if (isSpectator) {
        roleplayHistory.push({ role: "user", content: `TOPIC FOR DISCUSSION: "${text}". Characters [${targets.join(', ')}], please discuss this among yourselves. Do not address the user.` });
    } else {
        roleplayHistory.push({ role: "user", content: `${speaker}: ${text}` });
    }

    isAiTyping = true;
    sendButton.disabled = true;
    sendButton.textContent = '...';
    
    // Show typing indicator
    const targetCount = targets.length;
    const isDark = document.body.classList.contains('dark-mode');
    
    // Improve visibility in dark mode
    typingStatusDiv.style.color = isDark ? '#81C784' : '#1b5e20';
    typingStatusDiv.style.borderColor = isDark ? '#81C784' : '#1b5e20';
    typingStatusDiv.style.background = isDark ? 'rgba(129, 199, 132, 0.1)' : 'rgba(27, 94, 32, 0.1)';

    typingStatusDiv.textContent = targetCount === 1 
      ? `💬 ${targets[0]} is currently typing...` 
      : `💬 ${targetCount} characters are currently typing...`;
    typingStatusDiv.style.visibility = 'visible';
    typingStatusDiv.style.opacity = '1';

    try {
        // Gather character context
        const relevantChars = [...new Set([...targets, speaker === 'User' ? null : speaker])].filter(Boolean);
        const descriptions = relevantChars.map(name => {
            const char = allCharacters.find(c => c.name === name);
            return `${name}: ${char ? char.description : 'Unknown'}`;
        }).join('\n');

        // Get active Roleplay modifiers
        const activeRpInstructions = roleplayModifiers
          .filter(mod => document.getElementById(mod.id)?.checked)
          .map(mod => mod.instruction)
          .join('\n');

        let spectatorContext = "";
        if (isSpectator) {
            spectatorContext = `\n**SPECTATOR MODE ACTIVE:** The user is currently just watching. The characters below should engage in a natural conversation with EACH OTHER about the topic provided. They should not acknowledge the user's presence or look at the 'camera'. Focus on character-to-character interaction.`;
        }

        const systemMessage = `You are an expert at roleplaying. You are playing the roles of these characters: ${targets.join(', ')}.
${isSpectator ? 'The user is currently a Spectator.' : `The user is speaking as: ${speaker}.`}
Maintain strict adherence to character personalities.
Descriptions:
${descriptions}${spectatorContext}

Dialogue Format:
CHARACTER NAME: Dialogue content.

${activeRpInstructions ? `ACTIVE ROLEPLAY MODIFIERS:\n${activeRpInstructions}\n` : ''}

Respond as the characters. 

MANDATORY RESPONSE RULES:
1. EVERY SINGLE CHARACTER listed in this list [${targets.join(', ')}] MUST have at least one line of dialogue or a significant reaction in this turn. Do not leave any of them out.
2. Use the "CHARACTER NAME: Dialogue" format exactly.
3. Ensure the dialogue is focused on the ${isSpectator ? 'topic provided' : "user's input"} and current situation.
4. If a character is inanimate (like a rock or a machine), describe their "dialogue" as a relevant sound effect or a physical movement in their character block.`;

        const response = await websim.chat.completions.create({
            messages: [
                { role: "system", content: systemMessage },
                ...roleplayHistory.slice(-10)
            ],
            model: "gpt-4o"
        });

        const reply = response.content;
        roleplayHistory.push({ role: "assistant", content: reply });

        // Robust parsing for multiple character responses and multi-line dialogue
        const rawLines = reply.split('\n').map(l => l.trim()).filter(l => l !== '');
        const messagesToDisplay = [];
        let currentMsg = null;

        for (const line of rawLines) {
            // Match "Name: text" or "**Name**: text" using a regex that handles special symbols in names
            const nameMatch = line.match(/^(\*\*|)?(.*?)\1\s*:\s*(.*)/);
            
            if (nameMatch) {
                const potentialName = nameMatch[2].trim();
                const contentAfterColon = nameMatch[3].trim();
                
                // Verify this name is actually one of our targets or the speaker (case-insensitive check)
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
                // Append additional lines to current character's dialogue
                currentMsg.text += ' ' + line;
            } else if (targets.length > 0) {
                // Fallback for unexpected preamble before first recognized character
                currentMsg = { name: targets[0], text: line };
            }
        }
        if (currentMsg) messagesToDisplay.push(currentMsg);

        // Display sequence with decrementing typing indicator
        const total = messagesToDisplay.length;
        
        for (let i = 0; i < total; i++) {
            const msg = messagesToDisplay[i];
            const remaining = total - i;

            typingStatusDiv.style.opacity = '1';
            typingStatusDiv.style.visibility = 'visible';

            if (remaining > 1) {
                typingStatusDiv.textContent = `💬 ${remaining} characters are typing...`;
            } else {
                typingStatusDiv.textContent = `💬 ${msg.name} is typing...`;
            }

            // Sequential appearance delay to simulate reading/typing time
            await new Promise(resolve => setTimeout(resolve, 1200));
            appendMessage('assistant', msg.name, msg.text);
        }

    } catch (error) {
        console.error("RP error:", error);
        appendMessage('assistant', 'System', 'Communication error. Characters are speechless.');
    } finally {
        isAiTyping = false;
        typingStatusDiv.style.opacity = '0';
        
        // Wait for the opacity transition to complete before hiding and clearing text
        setTimeout(() => {
            if (!isAiTyping) {
                typingStatusDiv.style.visibility = 'hidden';
                typingStatusDiv.textContent = '';
            }
        }, 350);
        
        sendButton.disabled = false;
        sendButton.textContent = '🚀';
    }
  }

  roleplayButton.addEventListener('click', () => {
    populateDropdowns();
    roleplayOverlay.style.display = 'flex';
    
    // Apply dark mode styles to selects
    const isDark = document.body.classList.contains('dark-mode');
    [targetSelect, selfSelect, chatLog].forEach(el => {
        if (isDark) {
            el.style.backgroundColor = '#1a1a1a';
            el.style.color = '#eee';
            el.style.borderColor = '#444';
        } else {
            el.style.backgroundColor = '#fff';
            el.style.color = '#333';
            el.style.borderColor = '#ccc';
        }
    });
    if (isDark) chatLog.style.backgroundColor = '#111';
  });

  closeButton.addEventListener('click', () => {
    roleplayOverlay.style.display = 'none';
  });

  roleplayOverlay.addEventListener('click', (e) => {
    if (e.target === roleplayOverlay) roleplayOverlay.style.display = 'none';
  });

  sendButton.addEventListener('click', handleSend);
  inputField.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
    }
  });

  resetButton.addEventListener('click', () => {
    roleplayHistory = [];
    chatLog.innerHTML = '<div class="rp-message system" style="font-style: italic; color: #888; text-align: center; font-size: 0.85em;">Conversation reset.</div>';
  });
}