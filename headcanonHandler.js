import { allCharacters, getPlayableCharacters, unlockedVaultCharacterIds } from './characterHandler.js';

let headcanons = JSON.parse(localStorage.getItem('charHeadcanons') || '[]');
let headcanonsEnabled = localStorage.getItem('headcanonsEnabled') !== 'false'; // Default to true
let editingIndex = null;

export function setupHeadcanons() {
    const headcanonOverlay = document.getElementById('headcanon-overlay');
    
    headcanonOverlay.innerHTML = `
        <div id="headcanon-box">
          <button id="close-headcanon">&times;</button>
          <h2>Headcanons</h2>
          <div class="headcanon-toggle-container">
              <input type="checkbox" id="enable-headcanons-toggle" checked>
              <label for="enable-headcanons-toggle">Enable Headcanons</label>
          </div>
          <p>Add custom lore or personality traits for specific characters:</p>
          <div class="headcanon-input-group">
            <select id="headcanon-char-select">
              <option value="">-- Select Character --</option>
            </select>
            <textarea id="headcanon-text-input" placeholder="Enter headcanon (e.g., 'Secretly loves opera', 'Afraid of butterflies')"></textarea>
            <button id="add-headcanon">Add Headcanon</button>
          </div>
          <div id="headcanon-list"></div>

          <div class="import-export-controls" style="margin-top: 20px; display: flex; gap: 10px; border-top: 1px solid #ddd; padding-top: 15px;">
            <button id="export-hcs" style="flex: 1; font-size: 14px; padding: 10px;">Export Lore (.json)</button>
            <button id="import-hcs-trigger" style="flex: 1; font-size: 14px; padding: 10px;">Import Lore (.json)</button>
            <input type="file" id="import-hcs-file" accept=".json" style="display: none;">
          </div>
        </div>
    `;

    const headcanonButton = document.getElementById('headcanon-button');
    const closeHeadcanonButton = document.getElementById('close-headcanon');
    const headcanonListDiv = document.getElementById('headcanon-list');
    const headcanonCharSelect = document.getElementById('headcanon-char-select');
    const headcanonTextInput = document.getElementById('headcanon-text-input');
    const addHeadcanonButton = document.getElementById('add-headcanon');
    const enableToggle = document.getElementById('enable-headcanons-toggle');
    const exportHcsBtn = document.getElementById('export-hcs');
    const importHcsBtn = document.getElementById('import-hcs-trigger');
    const importHcsFile = document.getElementById('import-hcs-file');

    function saveHeadcanons() {
        localStorage.setItem('charHeadcanons', JSON.stringify(headcanons));
    }

    function saveEnabledState() {
        localStorage.setItem('headcanonsEnabled', headcanonsEnabled);
    }

    function renderHeadcanons() {
        headcanonListDiv.innerHTML = '';
        if (headcanons.length === 0) {
            headcanonListDiv.innerHTML = '<p style="text-align: center; color: #888; font-style: italic;">No headcanons added yet.</p>';
            return;
        }

        headcanons.forEach((hc, index) => {
            // Find character data to check if it's a locked vault character
            const charData = allCharacters.find(c => c.name === hc.characterName);
            const isLockedVault = charData && charData.isVault && !unlockedVaultCharacterIds.has(charData.id);
            
            // Skip rendering if the character is a locked vault character
            if (isLockedVault) return;

            const isEnabled = hc.enabled !== false;
            const item = document.createElement('div');
            item.className = 'headcanon-item';
            if (!isEnabled) item.classList.add('disabled');

            item.innerHTML = `
                <input type="checkbox" class="toggle-hc" data-index="${index}" ${isEnabled ? 'checked' : ''}>
                <div class="headcanon-content">
                    <span class="hc-char-name">${hc.characterName}</span>: ${hc.text}
                </div>
                <div class="headcanon-actions">
                    <button class="edit-hc" data-index="${index}" title="Edit">✏️</button>
                    <button class="remove-hc" data-index="${index}" title="Remove">&times;</button>
                </div>
            `;
            headcanonListDiv.appendChild(item);
        });

        // Add toggle listeners
        headcanonListDiv.querySelectorAll('.toggle-hc').forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                const index = parseInt(checkbox.dataset.index, 10);
                headcanons[index].enabled = checkbox.checked;
                saveHeadcanons();
                renderHeadcanons();
            });
        });

        // Add edit listeners
        headcanonListDiv.querySelectorAll('.edit-hc').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const index = parseInt(btn.dataset.index, 10);
                const hc = headcanons[index];
                
                headcanonCharSelect.value = hc.characterName;
                headcanonTextInput.value = hc.text;
                editingIndex = index;
                addHeadcanonButton.textContent = 'Update Headcanon';
                addHeadcanonButton.style.backgroundColor = '#FFC107';
                headcanonTextInput.focus();
            });
        });

        // Add delete listeners
        headcanonListDiv.querySelectorAll('.remove-hc').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const index = parseInt(btn.dataset.index, 10);
                if (editingIndex === index) resetEditMode();
                headcanons.splice(index, 1);
                saveHeadcanons();
                renderHeadcanons();
            });
        });
    }

    function populateCharacterDropdown() {
        const currentSelection = headcanonCharSelect.value;
        headcanonCharSelect.innerHTML = '<option value="">-- Select Character --</option>';
        
        // Use all available characters, filtering out locked vault characters to prevent spoilers
        const filteredChars = allCharacters.filter(char => !char.isVault || unlockedVaultCharacterIds.has(char.id));
        const sortedChars = filteredChars.sort((a, b) => a.name.localeCompare(b.name));
        
        sortedChars.forEach(char => {
            const option = document.createElement('option');
            option.value = char.name;
            option.textContent = char.name;
            headcanonCharSelect.appendChild(option);
        });
        
        headcanonCharSelect.value = currentSelection;
    }

    headcanonButton.addEventListener('click', () => {
        populateCharacterDropdown();
        renderHeadcanons();
        enableToggle.checked = headcanonsEnabled;
        headcanonOverlay.style.display = 'flex';
    });

    enableToggle.addEventListener('change', () => {
        headcanonsEnabled = enableToggle.checked;
        saveEnabledState();
    });

    closeHeadcanonButton.addEventListener('click', () => {
        headcanonOverlay.style.display = 'none';
    });

    headcanonOverlay.addEventListener('click', (e) => {
        if (e.target === headcanonOverlay) headcanonOverlay.style.display = 'none';
    });

    function resetEditMode() {
        editingIndex = null;
        addHeadcanonButton.textContent = 'Add Headcanon';
        addHeadcanonButton.style.backgroundColor = '';
        headcanonTextInput.value = '';
        headcanonCharSelect.value = '';
    }

    addHeadcanonButton.addEventListener('click', () => {
        const charName = headcanonCharSelect.value;
        const text = headcanonTextInput.value.trim();

        if (!charName || !text) {
            alert("Please select a character and enter headcanon text.");
            return;
        }

        if (editingIndex !== null) {
            headcanons[editingIndex].characterName = charName;
            headcanons[editingIndex].text = text;
            resetEditMode();
        } else {
            headcanons.push({ characterName: charName, text: text, enabled: true });
            headcanonTextInput.value = '';
        }
        
        saveHeadcanons();
        renderHeadcanons();
    });

    // Export Logic
    exportHcsBtn.addEventListener('click', () => {
        if (headcanons.length === 0) {
            alert("No headcanons to export.");
            return;
        }
        const dataStr = JSON.stringify(headcanons, null, 2);
        const blob = new Blob([dataStr], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `sprunki_headcanons_${Date.now()}.json`;
        link.click();
        URL.revokeObjectURL(url);
    });

    // Import Logic
    importHcsBtn.addEventListener('click', () => importHcsFile.click());
    importHcsFile.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const imported = JSON.parse(event.target.result);
                if (!Array.isArray(imported)) throw new Error("Invalid format");
                
                if (confirm(`Import ${imported.length} headcanons? This will add them to your existing list.`)) {
                    // Basic validation
                    const validHcs = imported.filter(item => item.characterName && item.text);
                    headcanons = [...headcanons, ...validHcs];
                    saveHeadcanons();
                    renderHeadcanons();
                    alert(`Successfully imported ${validHcs.length} headcanons!`);
                }
            } catch (err) {
                alert("Error importing headcanons: Make sure the file is a valid JSON list.");
                console.error(err);
            }
            importHcsFile.value = ''; // Reset input
        };
        reader.readAsText(file);
    });
}

export function getHeadcanonsForCharacters(characterNames) {
    if (!headcanonsEnabled) return "";
    
    // Returns a string describing headcanons only for characters that are actually in the current selection and are enabled
    const relevantHeadcanons = headcanons.filter(hc => characterNames.includes(hc.characterName) && hc.enabled !== false);
    if (relevantHeadcanons.length === 0) return "";

    let instruction = "\n\n**CHARACTER HEADCANONS (The following custom traits/lore MUST be strictly respected for these specific characters):**\n";
    const grouped = {};
    relevantHeadcanons.forEach(hc => {
        if (!grouped[hc.characterName]) grouped[hc.characterName] = [];
        grouped[hc.characterName].push(hc.text);
    });

    for (const [name, hcs] of Object.entries(grouped)) {
        instruction += `- ${name}: ${hcs.join(', ')}\n`;
    }

    return instruction;
}