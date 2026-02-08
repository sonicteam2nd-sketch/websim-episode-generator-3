import { loadModifierTargets, saveModifierTargets } from './modifierConfig.js';
import { getPlayableCharacters } from './characterHandler.js';
import { makeCollapsible } from './modifierRendererUtils.js';

/**
 * Renders the modifier target assignments section.
 */
export function renderModifierTargetConfigs(container) {
    const targets = loadModifierTargets();
    const playableCharacters = getPlayableCharacters();
    
    const targetSection = document.createElement('div');
    targetSection.classList.add('modifier-config-section');
    targetSection.innerHTML = `
        <h3>Modifier Overrides</h3>
        <p style="font-size: 0.9em; margin-bottom: 15px; color: #777;">Assign specific characters or outcomes to specific roles.</p>
        <div id="modifier-targets-container" style="display: flex; flex-direction: column; gap: 12px;">
        </div>
    `;
    
    const targetsContainer = targetSection.querySelector('#modifier-targets-container');
    const targetableModifiers = [
        { id: 'were-trouble', name: 'Were-Trouble', label: 'Who becomes the werewolf?' },
        { id: 'intestine-bombs', name: 'Intestine Bombs', label: 'Who explodes?' },
        { id: 'punching-bag', name: 'Punching Bag', label: 'Who is the victim?' },
        { id: 'aw-shucks', name: 'Aw Shucks', label: 'Who is the killer?' },
        { id: 'tyranny', name: 'Tyranny', label: 'Who is the tyrant?' },
        { id: 'last-man-standing-killer', name: 'Last Man Standing', label: 'Who is the killer?' },
        { id: 'last-man-standing-survivor', name: 'Last Man Standing', label: 'Who is the lone survivor?' },
        { id: 'last-man-standing-outcome', name: 'Last Man Standing', label: 'What is the outcome?', options: ['Survivor Wins', 'Killer Wins'] },
        { id: 'hitlist', name: 'Hitlist', label: 'Who is the sole survivor?' },
        { id: 'oops', name: 'Oops', label: 'Who gets accidentally killed?' },
        { id: 'silly-simon', name: 'Silly Simon!', label: 'Who gets eaten?' },
        { id: 'lovesick-subject', name: 'Lovesick', label: 'Who is the lovesick one?' },
        { id: 'lovesick-object', name: 'Lovesick', label: 'Who are they obsessed with?' },
        { id: 'remember-me', name: 'Remember Me', label: 'Who gets crushed by the bell?' },
        { id: 'back-87', name: "Back at '87", label: 'Who gets bitten?' },
        { id: 'spread-victim', name: 'SPREAD', label: 'Who is the first wooden victim?' },
        { id: 'yeah-thats-me', name: 'Yeah, thats me.', label: 'Who is the narrator?' },
        { id: 'skinning-victim', name: 'The Skinning', label: 'Who gets skinned?' },
        { id: 'wasted-years-subject', name: 'After All Of The Wasted Years', label: 'Who is obsessed (burnt eye)?' },
        { id: 'wasted-years-object', name: 'After All Of The Wasted Years', label: 'Who is the target of obsession?' },
        { id: 'cupcakes-hd-baker', name: 'CUPCAKES HD', label: 'Who is the "Innocent" Baker?' },
        { id: 'cupcakes-hd-victim', name: 'CUPCAKES HD', label: 'Who is the Victim?' },
        { id: 'five-nights-guard', name: 'Five Nights', label: 'Who is the Night Guard?' },
        { id: 'five-nights-phone', name: 'Five Nights', label: 'Who is the Phone Guy?' },
        { id: 'five-nights-animatronic1', name: 'Five Nights', label: 'Animatronic 1' },
        { id: 'five-nights-animatronic2', name: 'Five Nights', label: 'Animatronic 2' },
        { id: 'five-nights-animatronic3', name: 'Five Nights', label: 'Animatronic 3' },
        { id: 'five-nights-animatronic4', name: 'Five Nights', label: 'Animatronic 4' },
        { id: 'boiled-fraud', name: 'Boiled Fraud', label: 'Who is the lobster?' },
        { id: 'hello-hello-stop', name: 'stop.', label: 'Who is the interrupter?' },
        { id: 'have-you-not-heard', name: 'Have You Not Heard', label: 'Who loves the Bird?' },
        { id: 'superxaggerate-char1', name: 'Superxaggerate', label: 'Who is the exaggerator?' },
        { id: 'superxaggerate-char2', name: 'Superxaggerate', label: 'Who is the witness?' },
        { id: 'fate-dennys-char1', name: 'Fate Of Dennys', label: 'Character 1 (The Warner)' },
        { id: 'fate-dennys-char2', name: 'Fate Of Dennys', label: 'Character 2 (The Friend)' },
        { id: 'egyptian-hieroglyphs-char', name: 'Egyptian Hieroglyphs', label: 'Who speaks in symbols?' },
        { id: 'that-one-scene-mufasa', name: 'That One Scene...', label: 'Who is Mufasa (Victim)?' },
        { id: 'that-one-scene-scar', name: 'That One Scene...', label: 'Who is Scar (Betrayer)?' },
        { id: 'that-one-scene-simba', name: 'That One Scene...', label: 'Who is Simba (Witness)?' },
        { id: 'aura-farming-char', name: 'Aura Farming', label: 'Who is farming aura?' },
        { id: 'real-surreal-victim', name: 'Real Surreal', label: 'Who is the victim?' }
    ];

    targetableModifiers.forEach(m => {
        const row = document.createElement('div');
        row.style.display = 'flex';
        row.style.flexDirection = 'column';
        row.style.gap = '4px';
        
        const label = document.createElement('label');
        label.style.fontSize = '0.85em';
        label.style.fontWeight = 'bold';
        label.textContent = `${m.name}: ${m.label}`;
        
        const select = document.createElement('select');
        select.style.padding = '6px';
        select.style.borderRadius = '6px';
        select.style.fontSize = '0.9em';
        select.style.backgroundColor = document.body.classList.contains('dark-mode') ? '#3a3a4c' : '#fff';
        select.style.color = document.body.classList.contains('dark-mode') ? '#eee' : '#333';
        select.style.border = '1px solid #ccc';
        
        const defaultOption = document.createElement('option');
        defaultOption.value = "";
        defaultOption.textContent = "🎲 Random Selection";
        select.appendChild(defaultOption);
        
        if (m.options) {
            m.options.forEach(optVal => {
                const opt = document.createElement('option');
                opt.value = optVal;
                opt.textContent = optVal;
                if (targets[m.id] === optVal) opt.selected = true;
                select.appendChild(opt);
            });
        } else {
            playableCharacters.forEach(char => {
                const opt = document.createElement('option');
                opt.value = char.name;
                opt.textContent = char.name;
                if (targets[m.id] === char.name) opt.selected = true;
                select.appendChild(opt);
            });
        }
        
        select.addEventListener('change', () => {
            const currentTargets = loadModifierTargets();
            if (select.value === "") {
                delete currentTargets[m.id];
            } else {
                currentTargets[m.id] = select.value;
            }
            saveModifierTargets(currentTargets);
        });
        
        row.appendChild(label);
        row.appendChild(select);
        targetsContainer.appendChild(row);
    });

    container.appendChild(targetSection);
    makeCollapsible(targetSection);
}