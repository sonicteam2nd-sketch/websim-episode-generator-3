let aus = JSON.parse(localStorage.getItem('customAUs') || '[]');
let activeAUId = localStorage.getItem('activeAUId') || null;

export function setupAUs() {
    const auButton = document.getElementById('au-button');
    const auOverlay = document.getElementById('au-overlay');
    const closeAUButton = document.getElementById('close-au');
    const auListDiv = document.getElementById('au-list');
    const auNameInput = document.getElementById('au-name-input');
    const auDescInput = document.getElementById('au-desc-input');
    const addAUButton = document.getElementById('add-au');

    function saveAUs() {
        localStorage.setItem('customAUs', JSON.stringify(aus));
    }

    function saveActiveAU() {
        localStorage.setItem('activeAUId', activeAUId);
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
            
            item.innerHTML = `
                <div class="au-radio-container">
                    <input type="radio" name="active-au" class="select-au" data-id="${au.id}" ${isActive ? 'checked' : ''}>
                </div>
                <div class="au-content">
                    <div class="au-title">${au.name}</div>
                    <div class="au-description">${au.description}</div>
                </div>
                <button class="remove-au" data-id="${au.id}">&times;</button>
            `;
            
            // Toggle selection logic
            const radio = item.querySelector('input[type="radio"]');
            item.addEventListener('click', (e) => {
                if (e.target.classList.contains('remove-au')) return;
                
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

            item.querySelector('.remove-au').addEventListener('click', (e) => {
                e.stopPropagation();
                if (activeAUId === au.id) activeAUId = null;
                aus = aus.filter(a => a.id !== au.id);
                saveAUs();
                saveActiveAU();
                renderAUs();
            });

            auListDiv.appendChild(item);
        });
    }

    auButton.addEventListener('click', () => {
        renderAUs();
        auOverlay.style.display = 'flex';
    });

    closeAUButton.addEventListener('click', () => {
        auOverlay.style.display = 'none';
    });

    auOverlay.addEventListener('click', (e) => {
        if (e.target === auOverlay) auOverlay.style.display = 'none';
    });

    addAUButton.addEventListener('click', () => {
        const name = auNameInput.value.trim();
        const desc = auDescInput.value.trim();

        if (!name || !desc) {
            alert("Please provide both a name and a description for your Alternative Universe.");
            return;
        }

        const newAU = {
            id: 'au-' + Date.now(),
            name: name,
            description: desc
        };

        aus.push(newAU);
        saveAUs();
        renderAUs();
        auNameInput.value = '';
        auDescInput.value = '';
    });
}

export function getActiveAUInstructions() {
    if (!activeAUId) return "";
    const activeAU = aus.find(au => au.id === activeAUId);
    if (!activeAU) return "";

    return `\n\n**ALTERNATIVE UNIVERSE ACTIVE: "${activeAU.name}"**\nThis story takes place in a custom Alternative Universe. The following world-building rules and premise MUST be strictly adhered to: ${activeAU.description}\n`;
}