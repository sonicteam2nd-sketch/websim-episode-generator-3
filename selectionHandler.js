import { unlockedVaultCharacterIds } from './characterHandler.js';

/**
 * Manages the logic for selecting and deselecting multiple characters.
 */
export function setupSelectionButtons(selectAllButton, deselectAllButton) {
    const handleSelectAllAction = (checkboxes) => {
        checkboxes.forEach(checkbox => {
            const characterContainer = checkbox.closest('.character-item-container');
            if (!characterContainer) return;

            const characterId = checkbox.id;
            const isVault = characterContainer.dataset.isVault === 'true';
            const isCustom = characterContainer.dataset.isCustom === 'true';
            const isUnlocked = unlockedVaultCharacterIds.has(characterId);

            if (characterContainer.style.display !== 'none' && (!isVault || (isVault && isUnlocked))) {
                checkbox.checked = true;
            } else if (isVault && !isUnlocked) {
                checkbox.checked = false;
            }
            if (isCustom && characterContainer.style.display !== 'none') {
                checkbox.checked = true;
            }
        });
    };

    selectAllButton.addEventListener('click', () => {
        const allCharacterCheckboxes = document.querySelectorAll('input[name="character"]');
        handleSelectAllAction(allCharacterCheckboxes);
    });

    deselectAllButton.addEventListener('click', () => {
        const allCharacterCheckboxes = document.querySelectorAll('input[name="character"]');
        allCharacterCheckboxes.forEach(checkbox => {
            checkbox.checked = false;
        });
    });

    // Delegated listener for section-specific buttons (since they might be re-rendered)
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('select-all-section')) {
            e.stopPropagation();
            const sectionId = e.target.dataset.section;
            const sectionElement = document.getElementById(sectionId);
            if (sectionElement) {
                const sectionCheckboxes = sectionElement.querySelectorAll('input[name="character"]');
                handleSelectAllAction(sectionCheckboxes);
            }
        }

        if (e.target.classList.contains('unselect-all-section')) {
            e.stopPropagation();
            const sectionId = e.target.dataset.section;
            const sectionElement = document.getElementById(sectionId);
            if (sectionElement) {
                const sectionCheckboxes = sectionElement.querySelectorAll('input[name="character"]');
                sectionCheckboxes.forEach(checkbox => {
                    checkbox.checked = false;
                });
            }
        }
    });
}