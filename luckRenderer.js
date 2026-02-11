/**
 * Handles the UI rendering for the Luck Menu.
 */
export function renderLuckMenuUI(container, activeLuck, onRoll, onPopulate, initialRolls, isJackpot, onJackpotToggle) {
    container.innerHTML = `
        <div id="luck-box" style="width: 100%; max-width: 450px;">
            <button id="close-luck" class="close-overlay" style="position: absolute; top: 10px; right: 15px; background: none; border: none; font-size: 30px; cursor: pointer; color: #555;">&times;</button>
            <h2 style="color: #4CAF50; border-bottom: 2px solid #4CAF50; padding-bottom: 5px; margin-bottom: 20px;">Luck Menu</h2>
            <p>Roll the dice for a character to give them a temporary status effect for the next generation.</p>
            
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; padding: 10px; background: rgba(255,215,0,0.1); border-radius: 8px; border: 1px solid rgba(255,215,0,0.3);">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <input type="checkbox" id="jackpot-mode-toggle" ${isJackpot ? 'checked disabled' : ''}>
                    <label for="jackpot-mode-toggle" style="font-weight: bold; color: #b8860b; font-size: 0.9em;">JACKPOT MODE</label>
                </div>
                <div id="luck-rolls-counter" style="font-size: 0.9em; font-weight: bold; color: #4CAF50;">Rolls Remaining: ${initialRolls}/${isJackpot ? '10' : '5'}</div>
            </div>

            <div class="luck-input-group" style="display: flex; flex-direction: column; gap: 15px; margin-bottom: 25px;">
                <div style="display: flex; gap: 10px;">
                    <select id="luck-char-select" style="flex: 3; padding: 12px; border-radius: 8px; border: 1px solid #ccc; font-size: 14px;"></select>
                    <select id="luck-bet-select" style="flex: 2; padding: 12px; border-radius: 8px; border: 1px solid #ccc; font-size: 14px;">
                        <option value="NONE">No Bet</option>
                        <option value="BUFF">Bet: Buffs</option>
                        <option value="TAINT">Bet: Taints</option>
                        <option value="NEUTRALITY">Bet: Neutral</option>
                    </select>
                </div>
                <div id="dice-roll-container" style="display: flex; justify-content: center; align-items: center; gap: 20px;">
                    <div id="roll-dice-btn" style="font-size: 60px; cursor: pointer; transition: transform 0.2s; user-select: none;">🎲</div>
                    <div id="roll-result" style="flex-grow: 1; min-height: 60px; display: flex; flex-direction: column; justify-content: center;">
                        <span style="color: #888; font-style: italic;">Select a character and roll...</span>
                    </div>
                </div>
            </div>

            <h3 style="font-size: 1.1em; margin-bottom: 10px; color: #4CAF50;">Active Effects</h3>
            <div id="active-luck-list" style="max-height: 200px; overflow-y: auto; display: flex; flex-direction: column; gap: 8px;"></div>
        </div>
    `;

    const rollBtn = container.querySelector('#roll-dice-btn');
    const charSelect = container.querySelector('#luck-char-select');
    const resultDiv = container.querySelector('#roll-result');
    const luckListDiv = container.querySelector('#active-luck-list');
    const closeBtn = container.querySelector('#close-luck');

    const updateActiveLuckUI = () => {
        luckListDiv.innerHTML = '';
        const entries = Object.entries(activeLuck);
        if (entries.length === 0) {
            luckListDiv.innerHTML = '<p style="color: #999; font-size: 0.9em; font-style: italic;">No active luck effects.</p>';
            return;
        }

        entries.forEach(([charName, data]) => {
            const item = document.createElement('div');
            if (data.isJackpot && Array.isArray(data.effects)) {
                item.style.cssText = `padding: 10px; background: rgba(255,215,0,0.05); border-radius: 6px; border-left: 4px solid #b8860b; display: flex; flex-direction: column; gap: 4px;`;
                item.innerHTML = `<strong style="color: #b8860b;">${charName} (JACKPOT!)</strong>`;
                data.effects.forEach(eff => {
                    const color = eff.type === 'BUFF' ? '#4CAF50' : (eff.type === 'TAINT' ? '#d32f2f' : '#2196F3');
                    item.innerHTML += `
                        <div style="font-size: 0.85em; border-top: 1px solid rgba(0,0,0,0.05); padding-top: 4px;">
                            <span style="color: ${color}; font-weight: bold;">${eff.name}</span>
                            <div style="font-size: 0.9em; color: #666;">${eff.description}</div>
                        </div>
                    `;
                });
            } else {
                const color = data.type === 'BUFF' ? '#4CAF50' : (data.type === 'TAINT' ? '#d32f2f' : '#2196F3');
                item.style.cssText = `padding: 10px; background: rgba(0,0,0,0.05); border-radius: 6px; border-left: 4px solid ${color}; display: flex; justify-content: space-between; align-items: center;`;
                item.innerHTML = `
                    <div>
                        <strong style="color: ${color}">${charName}</strong>: ${data.effect}
                        <div style="font-size: 0.8em; color: #666;">${data.description}</div>
                    </div>
                `;
            }
            luckListDiv.appendChild(item);
        });
    };

    let isRolling = false;
    
    const jackpotToggle = container.querySelector('#jackpot-mode-toggle');
    jackpotToggle.addEventListener('change', () => {
        if (jackpotToggle.checked) {
            onJackpotToggle(true);
            jackpotToggle.disabled = true;
            // Immediate UI update for rolls
            const counter = container.querySelector('#luck-rolls-counter');
            if (counter) counter.textContent = `Rolls Remaining: ${initialRolls * 2}/10`;
        }
    });

    rollBtn.addEventListener('click', () => {
        if (isRolling) return;

        const selectedChar = charSelect.value;
        const betValue = container.querySelector('#luck-bet-select').value;
        
        // Visual state: "Thinking..."
        isRolling = true;
        rollBtn.style.animation = 'spin 0.6s linear infinite';
        rollBtn.style.opacity = '0.6';
        rollBtn.style.cursor = 'default';
        resultDiv.innerHTML = '<span style="color: #4CAF50; font-weight: bold; font-style: italic;">🎲 Rolling the dice...</span>';

        const rollStarted = onRoll(selectedChar, betValue, (type, effectData, newRollCount) => {
            // Callback triggered by handler logic
            setTimeout(() => {
                isRolling = false;
                rollBtn.style.animation = 'none';
                rollBtn.style.transform = 'rotate(0deg)';
                rollBtn.style.opacity = '1';
                rollBtn.style.cursor = 'pointer';

                const counter = container.querySelector('#luck-rolls-counter');
                const isCurrentJackpot = container.querySelector('#jackpot-mode-toggle').checked;
                if (counter) counter.textContent = `Rolls Remaining: ${newRollCount}/${isCurrentJackpot ? '10' : '5'}`;

                const color = type === 'BUFF' ? '#4CAF50' : (type === 'TAINT' ? '#d32f2f' : (type === 'JACKPOT' ? '#b8860b' : '#2196F3'));
                resultDiv.innerHTML = `
                    <span style="font-weight: bold; color: ${color}">${type}: ${effectData.name}</span>
                    <span style="font-size: 0.85em; color: ${document.body.classList.contains('dark-mode') ? '#aaa' : '#555'};">${effectData.description}</span>
                `;
                updateActiveLuckUI();
            }, 1200); // 1.2 second intermission
        });

        // Reset UI if the handler rejected the roll (no rolls left, no char selected, etc)
        if (!rollStarted) {
            isRolling = false;
            rollBtn.style.animation = 'none';
            rollBtn.style.opacity = '1';
            rollBtn.style.cursor = 'pointer';
            resultDiv.innerHTML = '<span style="color: #888; font-style: italic;">Select a character and roll...</span>';
        }
    });

    onPopulate(charSelect);
    updateActiveLuckUI();

    // Dark Mode Styling
    const luckBox = container.querySelector('#luck-box');
    const betSelect = container.querySelector('#luck-bet-select');
    if (document.body.classList.contains('dark-mode')) {
        luckBox.style.backgroundColor = '#1a1a1a';
        luckBox.style.color = '#e0e0e0';
        charSelect.style.backgroundColor = '#2b2b3a';
        charSelect.style.color = '#eee';
        charSelect.style.borderColor = '#555';
        betSelect.style.backgroundColor = '#2b2b3a';
        betSelect.style.color = '#eee';
        betSelect.style.borderColor = '#555';
    }

    closeBtn.addEventListener('click', () => container.style.display = 'none');
}

/**
 * Displays a temporary "Refreshing..." screen in the Luck Menu
 * when a generation completes and rolls are replenished.
 */
export function showLuckRefreshScreen(container, activeLuck, onRoll, onPopulate, newRolls) {
    const luckBox = container.querySelector('#luck-box');
    if (!luckBox) return;

    // Preserve height to prevent layout jump
    const currentHeight = luckBox.offsetHeight;
    luckBox.style.minHeight = `${currentHeight}px`;

    luckBox.innerHTML = `
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 300px; text-align: center;">
            <div style="font-size: 80px; margin-bottom: 20px; animation: spin 1s linear infinite;">🎲</div>
            <h2 style="color: #4CAF50; border: none;">Rolls Replenished!</h2>
            <p style="font-style: italic; color: #888;">Luck effects have worn off...<br>Rolling for a new fate.</p>
        </div>
    `;

    setTimeout(() => {
        luckBox.style.minHeight = '';
        renderLuckMenuUI(container, activeLuck, onRoll, onPopulate, newRolls);
    }, 1500);
}