import { allCharacters, getPlayableCharacters } from './characterHandler.js';

let headcanons = JSON.parse(localStorage.getItem('charHeadcanons') || '[]');

export function setupHeadcanons() {
    const headcanonButton = document.getElementById('headcanon-button');
    const headcanonOverlay = document.getElementById('headcanon-overlay');
    const closeHeadcanonButton = document.getElementById('close-headcanon');
    const headcanonListDiv = document.getElementById('headcanon-list');
    const headcanonCharSelect = document.getElementById('headcanon-char-select');
    const headcanonTextInput = document.getElementById('headcanon-text-input');
    const addHeadcanonButton = document.getElementById('add-headcanon');

    function saveHeadcanons() {
        localStorage.setItem('charHeadcanons', JSON.stringify(headcanons));
    }

    function renderHeadcanons() {
        headcanonListDiv.innerHTML = '';
        if (headcanons.length === 0) {
            headcanonListDiv.innerHTML = '<p style="text-align: center; color: #888; font-style: italic;">No headcanons added yet.</p>';
            return;
        }

        headcanons.forEach((hc, index) => {
            const item = document.createElement('div');
            item.className = 'headcanon-item';
            item.innerHTML = `
                <div class="headcanon-content">
                    <span class="hc-char-name">${hc.characterName}</span>: ${hc.text}
                </div>
                <button class="remove-hc" data-index="${index}">&times;</button>
            `;
            headcanonListDiv.appendChild(item);
        });

        // Add delete listeners
        headcanonListDiv.querySelectorAll('.remove-hc').forEach(btn => {
            btn.addEventListener('click', () => {
                const index = parseInt(btn.dataset.index, 10);
                headcanons.splice(index, 1);
                saveHeadcanons();
                renderHeadcanons();
            });
        });
    }

    function populateCharacterDropdown() {
        const currentSelection = headcanonCharSelect.value;
        headcanonCharSelect.innerHTML = '<option value="">-- Select Character --</option>';
        
        // Use all available characters (main + vault + custom etc)
        const sortedChars = [...allCharacters].sort((a, b) => a.name.localeCompare(b.name));
        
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
        headcanonOverlay.style.display = 'flex';
    });

    closeHeadcanonButton.addEventListener('click', () => {
        headcanonOverlay.style.display = 'none';
    });

    headcanonOverlay.addEventListener('click', (e) => {
        if (e.target === headcanonOverlay) headcanonOverlay.style.display = 'none';
    });

    addHeadcanonButton.addEventListener('click', () => {
        const charName = headcanonCharSelect.value;
        const text = headcanonTextInput.value.trim();

        if (!charName || !text) {
            alert("Please select a character and enter headcanon text.");
            return;
        }

        headcanons.push({ characterName: charName, text: text });
        saveHeadcanons();
        renderHeadcanons();
        headcanonTextInput.value = '';
    });
}

export function getHeadcanonsForCharacters(characterNames) {
    // Returns a string describing headcanons only for characters that are actually in the current selection
    const relevantHeadcanons = headcanons.filter(hc => characterNames.includes(hc.characterName));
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