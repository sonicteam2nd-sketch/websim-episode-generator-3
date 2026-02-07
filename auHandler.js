import { allCharacters, unlockedVaultCharacterIds } from './characterHandler.js';

let aus = JSON.parse(localStorage.getItem('customAUs') || '[]');
let activeAUId = localStorage.getItem('activeAUId') || null;
let tempCharRules = [];
let editingAUId = null;

export function setupAUs() {
    const auOverlay = document.getElementById('au-overlay');
    
    auOverlay.innerHTML = `
        <div id="au-box">
          <button id="close-au">&times;</button>
          <h2>Custom AUs</h2>
          <p>Define an Alternative Universe to overhaul the entire script's setting and premise. Only one AU can be active at a time.</p>
          
          <div class="au-input-group">
            <label class="au-field-label">General Premise</label>
            <input type="text" id="au-name-input" placeholder="AU Name (e.g., 'Medieval Sprunki')">
            <textarea id="au-desc-input" placeholder="Universe Premise & Rules (e.g., 'The world is steampunk. All characters are explorers...')"></textarea>
            
            <label class="au-field-label">Character-Specific Changes (Optional)</label>
            <div id="au-char-rule-input-row" class="au-input-row">
              <select id="au-char-select"></select>
              <input type="text" id="au-char-rule-text" placeholder="Change (e.g., 'Is a knight', 'Made of metal')">
              <button id="add-temp-char-rule">+</button>
            </div>
            <div id="temp-char-rules-list"></div>

            <button id="add-au" style="margin-top: 10px;">Create Alternative Universe</button>
          </div>

          <div id="au-list"></div>
          
          <div class="import-export-controls" style="margin-top: 20px; display: flex; gap: 10px; border-top: 1px solid #ddd; padding-top: 15px;">
            <button id="export-aus" style="flex: 1; font-size: 14px; padding: 10px;">Export AUs (.json)</button>
            <button id="import-aus-trigger" style="flex: 1; font-size: 14px; padding: 10px;">Import AUs (.json)</button>
            <input type="file" id="import-aus-file" accept=".json" style="display: none;">
          </div>
        </div>
    `;

    const auButton = document.getElementById('au-button');
    const closeAUButton = document.getElementById('close-au');
    const auListDiv = document.getElementById('au-list');
    const auNameInput = document.getElementById('au-name-input');
    const auDescInput = document.getElementById('au-desc-input');
    const auCharSelect = document.getElementById('au-char-select');
    const auCharRuleText = document.getElementById('au-char-rule-text');
    const addTempRuleBtn = document.getElementById('add-temp-char-rule');
    const tempRulesDiv = document.getElementById('temp-char-rules-list');
    const addAUButton = document.getElementById('add-au');
    const exportAUsBtn = document.getElementById('export-aus');
    const importAUsBtn = document.getElementById('import-aus-trigger');
    const importAUsFile = document.getElementById('import-aus-file');

    function saveAUs() {
        localStorage.setItem('customAUs', JSON.stringify(aus));
    }

    function saveActiveAU() {
        localStorage.setItem('activeAUId', activeAUId);
    }

    function populateCharSelect() {
        auCharSelect.innerHTML = '<option value="">-- Character --</option>';
        const filteredChars = allCharacters.filter(char => !char.isVault || unlockedVaultCharacterIds.has(char.id));
        // Use the actual character order from the master list instead of alphabetical
        filteredChars.forEach(char => {
            const opt = document.createElement('option');
            opt.value = char.name;
            opt.textContent = char.name;
            auCharSelect.appendChild(opt);
        });
    }

    function renderTempRules() {
        tempRulesDiv.innerHTML = '';
        // Sort temp rules by character master list order
        const sortedTempRules = [...tempCharRules].sort((a, b) => {
            const charA = a.name || a.characterName;
            const charB = b.name || b.characterName;
            const idxA = allCharacters.findIndex(c => c.name === charA);
            const idxB = allCharacters.findIndex(c => c.name === charB);
            return idxA - idxB;
        });

        sortedTempRules.forEach((rule) => {
            const tag = document.createElement('div');
            tag.style.cssText = 'display: inline-flex; align-items: center; background: #4CAF50; color: white; padding: 4px 8px; border-radius: 4px; margin: 4px; font-size: 0.85em;';
            tag.innerHTML = `<span><strong>${rule.name}</strong>: ${rule.change}</span><button style="background:none; border:none; color:white; margin-left:8px; cursor:pointer; padding:0; font-weight:bold;">&times;</button>`;
            tag.querySelector('button').addEventListener('click', () => {
                // Remove the specific rule by matching the object reference
                const idxInOriginal = tempCharRules.indexOf(rule);
                if (idxInOriginal > -1) tempCharRules.splice(idxInOriginal, 1);
                renderTempRules();
            });
            tempRulesDiv.appendChild(tag);
        });
    }

    function renderAUs() {
        auListDiv.innerHTML = '';
        if (aus.length === 0) {
            auListDiv.innerHTML = '<p style="text-align: center; color: #888; font-style: italic;">No custom AUs created yet.</p>';
            return;
        }

        aus.forEach((au) => {
            const isActive = activeAUId === au.id;
            const item = document.createElement('div');
            item.className = `au-item ${isActive ? 'active' : ''}`;
            
            let charRulesHtml = '';
            if (au.charRules && au.charRules.length > 0) {
                // Sort rules based on the character's original order in the master list
                const sortedRules = [...au.charRules].sort((a, b) => {
                    const idxA = allCharacters.findIndex(c => c.name === a.name);
                    const idxB = allCharacters.findIndex(c => c.name === b.name);
                    return idxA - idxB;
                });

                charRulesHtml = `<div class="au-char-rules-summary">
                    ${sortedRules.map(r => `
                        <div class="au-char-rule-row">
                            <span class="au-char-label">${r.name}</span>
                            <span class="au-char-effect">${r.change}</span>
                        </div>
                    `).join('')}
                </div>`;
            }

            item.innerHTML = `
                <div class="au-radio-container">
                    <input type="radio" name="active-au" class="select-au" data-id="${au.id}" ${isActive ? 'checked' : ''}>
                </div>
                <div class="au-content">
                    <div class="au-title">${au.name}</div>
                    <div class="au-description">${au.description}</div>
                    ${charRulesHtml}
                </div>
                <div class="au-actions">
                    <button class="edit-au" data-id="${au.id}" title="Edit">✏️</button>
                    <button class="remove-au" data-id="${au.id}" title="Remove">&times;</button>
                </div>
            `;
            
            // Toggle selection logic
            const radio = item.querySelector('input[type="radio"]');
            item.addEventListener('click', (e) => {
                if (e.target.closest('.au-actions')) return;
                
                if (activeAUId === au.id) {
                    activeAUId = null;
                    radio.checked = false;
                } else {
                    activeAUId = au.id;
                    radio.checked = true;
                }
                saveActiveAU();
                renderAUs();
            });

            item.querySelector('.edit-au').addEventListener('click', (e) => {
                e.stopPropagation();
                const targetAU = aus.find(a => a.id === au.id);
                if (targetAU) {
                    editingAUId = targetAU.id;
                    auNameInput.value = targetAU.name;
                    auDescInput.value = targetAU.description;
                    tempCharRules = [...targetAU.charRules];
                    addAUButton.textContent = 'Update Alternative Universe';
                    addAUButton.style.backgroundColor = '#FFC107';
                    renderTempRules();
                    auNameInput.focus();
                }
            });

            item.querySelector('.remove-au').addEventListener('click', (e) => {
                e.stopPropagation();
                if (activeAUId === au.id) activeAUId = null;
                if (editingAUId === au.id) resetAUEditMode();
                aus = aus.filter(a => a.id !== au.id);
                saveAUs();
                saveActiveAU();
                renderAUs();
            });

            auListDiv.appendChild(item);
        });
    }

    addTempRuleBtn.addEventListener('click', () => {
        const char = auCharSelect.value;
        const change = auCharRuleText.value.trim();
        if (char && change) {
            // Remove existing rule for this character to prevent duplicates
            tempCharRules = tempCharRules.filter(r => (r.name || r.characterName) !== char);
            tempCharRules.push({ name: char, change: change });
            auCharRuleText.value = '';
            renderTempRules();
        }
    });

    auButton.addEventListener('click', () => {
        populateCharSelect();
        renderAUs();
        auOverlay.style.display = 'flex';
    });

    closeAUButton.addEventListener('click', () => {
        auOverlay.style.display = 'none';
    });

    auOverlay.addEventListener('click', (e) => {
        if (e.target === auOverlay) auOverlay.style.display = 'none';
    });

    function resetAUEditMode() {
        editingAUId = null;
        addAUButton.textContent = 'Create Alternative Universe';
        addAUButton.style.backgroundColor = '';
        auNameInput.value = '';
        auDescInput.value = '';
        tempCharRules = [];
        renderTempRules();
    }

    addAUButton.addEventListener('click', () => {
        const name = auNameInput.value.trim();
        const desc = auDescInput.value.trim();

        if (!name || !desc) {
            alert("Please provide both a name and a description for your Alternative Universe.");
            return;
        }

        if (editingAUId) {
            const index = aus.findIndex(a => a.id === editingAUId);
            if (index !== -1) {
                aus[index].name = name;
                aus[index].description = desc;
                aus[index].charRules = [...tempCharRules];
            }
            resetAUEditMode();
        } else {
            const newAU = {
                id: 'au-' + Date.now(),
                name: name,
                description: desc,
                charRules: [...tempCharRules]
            };
            aus.push(newAU);
            auNameInput.value = '';
            auDescInput.value = '';
            tempCharRules = [];
            renderTempRules();
        }

        saveAUs();
        renderAUs();
    });

    // Export Logic
    exportAUsBtn.addEventListener('click', () => {
        if (aus.length === 0) {
            alert("No AUs to export.");
            return;
        }
        const dataStr = JSON.stringify(aus, null, 2);
        const blob = new Blob([dataStr], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `sprunki_custom_aus_${Date.now()}.json`;
        link.click();
        URL.revokeObjectURL(url);
    });

    // Import Logic
    importAUsBtn.addEventListener('click', () => importAUsFile.click());
    importAUsFile.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const imported = JSON.parse(event.target.result);
                if (!Array.isArray(imported)) throw new Error("Invalid format");
                
                if (confirm(`Import ${imported.length} AUs? This will add them to your existing list.`)) {
                    // Basic validation: ensure imported items have necessary fields
                    const validAUs = imported.filter(item => item.name && item.description && item.id);
                    aus = [...aus, ...validAUs];
                    saveAUs();
                    renderAUs();
                    alert(`Successfully imported ${validAUs.length} AUs!`);
                }
            } catch (err) {
                alert("Error importing AUs: Make sure the file is a valid JSON list of AUs.");
                console.error(err);
            }
            importAUsFile.value = ''; // Reset input
        };
        reader.readAsText(file);
    });
}

export function getActiveAUInstructions() {
    if (!activeAUId) return "";
    const activeAU = aus.find(au => au.id === activeAUId);
    if (!activeAU) return "";

    let instructions = `\n\n**ALTERNATIVE UNIVERSE ACTIVE: "${activeAU.name}"**\nThis story takes place in a custom Alternative Universe. The following world-building rules and premise MUST be strictly adhered to: ${activeAU.description}\n`;
    
    if (activeAU.charRules && activeAU.charRules.length > 0) {
        instructions += `\n**CHARACTER-SPECIFIC CHANGES IN THIS AU:**\n`;
        activeAU.charRules.forEach(rule => {
            instructions += `- ${rule.name}: ${rule.change}\n`;
        });
    }

    return instructions;
}