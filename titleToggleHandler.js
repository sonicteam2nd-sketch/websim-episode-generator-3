let isGenerateTitleActive = localStorage.getItem('generateTitleActive') === 'true';

export function setGenerateTitleEnabled(active) {
    isGenerateTitleActive = active;
    localStorage.setItem('generateTitleActive', active);
}

export function isGenerateTitleEnabled() {
    return isGenerateTitleActive;
}