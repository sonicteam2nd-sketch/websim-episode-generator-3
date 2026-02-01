/**
 * Simple initialization for theme on page load.
 * The actual toggle logic is now in modifierRendererMeta.js.
 */
export function setupDarkMode() {
  // Check localStorage for preferred mode on page load
  const savedDarkMode = localStorage.getItem('darkMode');
  if (savedDarkMode === 'true') {
    document.body.classList.add('dark-mode');
  } else {
    document.body.classList.remove('dark-mode');
  }
}