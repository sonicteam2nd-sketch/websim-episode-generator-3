/**
 * Manages the "View Used Effects" overlay, showing what Modifiers and Luck effects
 * were active at the time the current script was generated.
 */

let lastUsedModifiers = [];
let lastUsedLuck = {};

/**
 * Snapshots the current modifiers and luck effects.
 */
export function snapshotUsedEffects(modifiers, luck) {
    lastUsedModifiers = [...modifiers];
    lastUsedLuck = JSON.parse(JSON.stringify(luck)); // Deep copy luck object
    
    const viewBtn = document.getElementById('view-effects-btn');
    if (viewBtn) viewBtn.disabled = false;
}

export function setupEffectsView() {
    const overlay = document.getElementById('effects-list-overlay');
    const viewBtn = document.getElementById('view-effects-btn');

    overlay.innerHTML = `
        <div id="effects-list-box" style="width: 100%; max-width: 500px;">
            <button id="close-effects-list" class="close-overlay">&times;</button>
            <h2>Used Effects</h2>
            <p style="font-size: 0.9em; color: #777; margin-bottom: 20px;">The following effects were utilized during the generation of this script.</p>
            
            <div id="effects-content" style="display: flex; flex-direction: column; gap: 20px;">
                <section>
                    <h3 style="color: #4CAF50; font-size: 1.1em; border-bottom: 1px solid #eee; padding-bottom: 5px; margin-bottom: 10px;">Active Modifiers</h3>
                    <div id="used-modifiers-list" style="display: flex; flex-wrap: wrap; gap: 8px;"></div>
                </section>
                
                <section>
                    <h3 style="color: #2196F3; font-size: 1.1em; border-bottom: 1px solid #eee; padding-bottom: 5px; margin-bottom: 10px;">Luck Statuses</h3>
                    <div id="used-luck-list" style="display: flex; flex-direction: column; gap: 8px;"></div>
                </section>
            </div>
        </div>
    `;

    const closeBtn = overlay.querySelector('#close-effects-list');
    const modifiersListDiv = overlay.querySelector('#used-modifiers-list');
    const luckListDiv = overlay.querySelector('#used-luck-list');

    const render = () => {
        // Render Modifiers
        modifiersListDiv.innerHTML = '';
        if (lastUsedModifiers.length === 0) {
            modifiersListDiv.innerHTML = '<p style="color: #999; font-style: italic; font-size: 0.9em;">No modifiers selected.</p>';
        } else {
            // Remove randomizer prefixes for cleaner display
            const displayMods = [...new Set(lastUsedModifiers.map(m => m.replace(/^RANDOM_MODIFIER_/, '')))];
            displayMods.forEach(modName => {
                const tag = document.createElement('span');
                tag.style.cssText = `background: #4CAF50; color: white; padding: 4px 10px; border-radius: 20px; font-size: 0.85em; font-weight: bold;`;
                tag.textContent = modName;
                modifiersListDiv.appendChild(tag);
            });
        }

        // Render Luck
        luckListDiv.innerHTML = '';
        const luckEntries = Object.entries(lastUsedLuck);
        if (luckEntries.length === 0) {
            luckListDiv.innerHTML = '<p style="color: #999; font-style: italic; font-size: 0.9em;">No luck effects were active.</p>';
        } else {
            luckEntries.forEach(([charName, data]) => {
            const item = document.createElement('div');
            if (data.isJackpot && Array.isArray(data.effects)) {
                item.style.cssText = `padding: 10px; background: rgba(255,215,0,0.05); border-radius: 8px; border-left: 4px solid #b8860b;`;
                let inner = `<div style="font-weight: bold;"><span style="color: #b8860b">${charName}</span> (JACKPOT)</div>`;
                data.effects.forEach(eff => {
                    const color = eff.type === 'BUFF' ? '#4CAF50' : (eff.type === 'TAINT' ? '#d32f2f' : '#2196F3');
                    inner += `
                        <div style="margin-top: 8px; border-top: 1px solid rgba(0,0,0,0.05); padding-top: 4px;">
                            <div style="font-size: 0.9em; font-weight: 600; color: ${color};">${eff.name}</div>
                            <div style="font-size: 0.8em; color: #666;">${eff.description}</div>
                        </div>
                    `;
                });
                item.innerHTML = inner;
            } else {
                const color = data.type === 'BUFF' ? '#4CAF50' : (data.type === 'TAINT' ? '#d32f2f' : '#2196F3');
                item.style.cssText = `padding: 10px; background: rgba(0,0,0,0.05); border-radius: 8px; border-left: 4px solid ${color};`;
                item.innerHTML = `
                    <div style="font-weight: bold;"><span style="color: ${color}">${charName}</span> (${data.type || 'UNKNOWN'})</div>
                    <div style="font-size: 0.9em; font-weight: 600;">${data.effect || 'N/A'}</div>
                    <div style="font-size: 0.8em; color: #666;">${data.description || 'No description available.'}</div>
                `;
            }
            luckListDiv.appendChild(item);
        });
        }

        // Dark Mode Adjustments
        const isDark = document.body.classList.contains('dark-mode');
        const contentDivs = luckListDiv.querySelectorAll('div[style*="color: #666"]');
        contentDivs.forEach(d => d.style.color = isDark ? '#aaa' : '#666');
    };

    viewBtn.addEventListener('click', () => {
        render();
        overlay.style.display = 'flex';
    });

    closeBtn.addEventListener('click', () => overlay.style.display = 'none');
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) overlay.style.display = 'none';
    });
}