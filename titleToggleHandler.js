let isGenerateTitleActive = localStorage.getItem('generateTitleActive') === 'true';

export function setupTitleToggle() {
    const checkbox = document.getElementById('generate-title-checkbox');
    if (!checkbox) return;

    // Initialize state
    checkbox.checked = isGenerateTitleActive;

    checkbox.addEventListener('change', () => {
        isGenerateTitleActive = checkbox.checked;
        localStorage.setItem('generateTitleActive', isGenerateTitleActive);
    });
}

export function isGenerateTitleEnabled() {
    return isGenerateTitleActive;
}