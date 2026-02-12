import { 
    getRoleplayHistory, 
    setRoleplayHistory, 
    clearRoleplayHistory, 
    pushToRoleplayHistory,
    isAiCurrentlyTyping,
    setAiTyping,
    isSpectatorModeActive,
    setSpectatorModeActive
} from './roleplayState.js';
import { 
    createRoleplayUI, 
    populateRpDropdowns, 
    appendRpMessage, 
    setRpTypingIndicator 
} from './roleplayRenderer.js';
import { 
    generateRpSystemMessage, 
    parseRpResponse 
} from './roleplayLogic.js';
import { roleplayModifiers } from './roleplayModifiers.js';

// removed roleplayHistory array variable
// removed isAiTyping boolean variable

export function setupRoleplay() {
  const roleplayOverlay = document.getElementById('roleplay-overlay');
  
  createRoleplayUI(roleplayOverlay);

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
    const active = spectatorToggle.checked;
    selfSelect.disabled = active;
    if (active) {
      selfSelect.style.opacity = '0.5';
      inputField.placeholder = "Enter a topic for the characters to discuss...";
    } else {
      selfSelect.style.opacity = '1';
      inputField.placeholder = "Type your message...";
    }
    setSpectatorModeActive(active);
  });

  if (isSpectatorModeActive()) {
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

  // removed internal populateDropdowns() {}
  // removed internal appendMessage() {}

  async function handleSend() {
    if (isAiCurrentlyTyping()) return;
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
    appendRpMessage(chatLog, 'user', speaker, text);
    
    if (isSpectator) {
        pushToRoleplayHistory({ role: "user", content: `TOPIC FOR DISCUSSION: "${text}". Characters [${targets.join(', ')}], please discuss this among yourselves. Do not address the user.` });
    } else {
        pushToRoleplayHistory({ role: "user", content: `${speaker}: ${text}` });
    }

    setAiTyping(true);
    sendButton.disabled = true;
    sendButton.textContent = '...';
    
    setRpTypingIndicator(typingStatusDiv, targets, true);

    try {
        const systemMessage = generateRpSystemMessage(targets, speaker, isSpectator);

        const response = await websim.chat.completions.create({
            messages: [
                { role: "system", content: systemMessage },
                ...getRoleplayHistory().slice(-10)
            ],
            model: "gpt-4o"
        });

        const reply = response.content;
        pushToRoleplayHistory({ role: "assistant", content: reply });

        const relevantChars = [...new Set([...targets, speaker === 'User' ? null : speaker])].filter(Boolean);
        const messagesToDisplay = parseRpResponse(reply, relevantChars, targets);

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

            await new Promise(resolve => setTimeout(resolve, 1200));
            appendRpMessage(chatLog, 'assistant', msg.name, msg.text);
        }

    } catch (error) {
        console.error("RP error:", error);
        appendRpMessage(chatLog, 'assistant', 'System', 'Communication error. Characters are speechless.');
    } finally {
        setAiTyping(false);
        setRpTypingIndicator(typingStatusDiv, targets, false);
        
        setTimeout(() => {
            if (!isAiCurrentlyTyping()) {
                typingStatusDiv.style.visibility = 'hidden';
                typingStatusDiv.textContent = '';
            }
        }, 350);
        
        sendButton.disabled = false;
        sendButton.textContent = '🚀';
    }
  }

  roleplayButton.addEventListener('click', () => {
    populateRpDropdowns(targetSelect, selfSelect);
    roleplayOverlay.style.display = 'flex';
    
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
    clearRoleplayHistory();
    chatLog.innerHTML = '<div class="rp-message system" style="font-style: italic; color: #888; text-align: center; font-size: 0.85em;">Conversation reset.</div>';
  });
}
// removed internal function handleSend() {} logic moved to local scope