import { modifiers } from './modifierList.js';
import { HIDDEN_HOPE_UNLOCK_KEY, HIDDEN_HOPE_MODIFIER_ID } from './modifierConfig.js';
import { makeCollapsible } from './modifierRendererUtils.js';

/**
 * Renders the full list of modifier checkboxes based on search term.
 */
export function renderModifiersList(container, searchTerm = '') {
    const lowerCaseSearchTerm = searchTerm.toLowerCase();
    
    const generalModifiersSection = document.createElement('div');
    generalModifiersSection.classList.add('modifier-config-section');
    if (searchTerm === '') {
        generalModifiersSection.innerHTML = `
            <h3>General Modifiers</h3>
            <p style="font-size: 0.9em; margin-bottom: 5px; color: #777;">Enable these to shift the script's tone.</p>
        `;
        makeCollapsible(generalModifiersSection);
    }
    
    const innerListContainer = document.createElement('div');
    innerListContainer.id = 'general-modifiers-list-inner';
    innerListContainer.style.display = 'flex';
    innerListContainer.style.flexDirection = 'column';
    innerListContainer.style.gap = '10px';
    generalModifiersSection.appendChild(innerListContainer);
    container.appendChild(generalModifiersSection);
    
    const isHiddenHopeUnlocked = localStorage.getItem(HIDDEN_HOPE_UNLOCK_KEY) === 'true';
    let hiddenHopeElement = null;

    modifiers.forEach(modifier => {
        if (modifier.id === HIDDEN_HOPE_MODIFIER_ID && !isHiddenHopeUnlocked) return;
        
        if (modifier.name.toLowerCase().includes(lowerCaseSearchTerm) || modifier.description.toLowerCase().includes(lowerCaseSearchTerm)) {
            const modifierItem = document.createElement('div');
            modifierItem.classList.add('modifier-item');

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.id = modifier.id;
            checkbox.name = 'modifier';
            checkbox.value = modifier.name;
            checkbox.checked = localStorage.getItem(modifier.id) === 'true';
            checkbox.addEventListener('change', () => localStorage.setItem(modifier.id, checkbox.checked));

            const label = document.createElement('label');
            label.setAttribute('for', modifier.id);
            label.textContent = modifier.name;

            const description = document.createElement('span');
            description.classList.add('modifier-description');
            description.textContent = modifier.description;

            modifierItem.appendChild(checkbox);
            modifierItem.appendChild(label);
            modifierItem.appendChild(description);

            if (modifier.id === HIDDEN_HOPE_MODIFIER_ID) {
                hiddenHopeElement = modifierItem;
            } else {
                innerListContainer.appendChild(modifierItem);
            }
        }
    });

    if (hiddenHopeElement) innerListContainer.appendChild(hiddenHopeElement);
}