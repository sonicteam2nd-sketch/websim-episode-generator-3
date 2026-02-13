import { roleplayModifiers } from './roleplayModifiers.js';
import { getSelectedCharactersWithDescriptions, allCharacters, unlockedVaultCharacterIds } from './characterHandler.js';

export function createRoleplayUI(container) {
  container.innerHTML = `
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
}

export function populateRpDropdowns(targetSelect, selfSelect) {
    const selected = getSelectedCharactersWithDescriptions().map(c => c.name);
    const available = allCharacters.filter(c => !c.isVault || unlockedVaultCharacterIds.has(c.id)).map(c => c.name);
    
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
        targetSelect.options[sorted.indexOf(selected[0])].selected = true;
    }
}

export function appendRpMessage(chatLog, role, name, text) {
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

export function setRpTypingIndicator(typingStatusDiv, content, isVisible) {
    const isDark = document.body.classList.contains('dark-mode');
    typingStatusDiv.style.color = isDark ? '#81C784' : '#1b5e20';
    typingStatusDiv.style.borderColor = isDark ? '#81C784' : '#1b5e20';
    typingStatusDiv.style.background = isDark ? 'rgba(129, 199, 132, 0.25)' : 'rgba(27, 94, 32, 0.15)';
    typingStatusDiv.style.borderWidth = '2px';

    if (isVisible) {
        if (Array.isArray(content)) {
            const targetCount = content.length;
            typingStatusDiv.textContent = targetCount === 1 
              ? `💬 ${content[0]} is currently typing...` 
              : `💬 ${targetCount} characters are currently typing...`;
        } else {
            typingStatusDiv.textContent = `💬 ${content}`;
        }
        typingStatusDiv.style.visibility = 'visible';
        typingStatusDiv.style.opacity = '1';
    } else {
        typingStatusDiv.style.opacity = '0';
        // Delay visibility hidden until fade ends
        setTimeout(() => {
            if (typingStatusDiv.style.opacity === '0') {
                typingStatusDiv.style.visibility = 'hidden';
            }
        }, 300);
    }
}