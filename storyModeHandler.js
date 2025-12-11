let isStoryModeActive = localStorage.getItem('storyModeActive') === 'true';

export function setupStoryModeToggle() {
    const checkbox = document.getElementById('story-mode-checkbox');
    if (!checkbox) return;

    // Initialize state
    checkbox.checked = isStoryModeActive;

    checkbox.addEventListener('change', () => {
        isStoryModeActive = checkbox.checked;
        localStorage.setItem('storyModeActive', isStoryModeActive);
    });
}

export function isStoryModeEnabled() {
    return isStoryModeActive;
}