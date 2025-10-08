export function setupDarkMode() {
  const darkModeToggle = document.getElementById('dark-mode-toggle');

  const DARK_MODE_CLICK_COUNT_KEY = 'darkModeClickCount';
  const HIDDEN_HOPE_UNLOCK_KEY = 'hiddenHopeUnlocked';
  const REQUIRED_CLICKS = 50;
  
  // Initialize click counter from session storage or start new
  let clickCount = parseInt(sessionStorage.getItem(DARK_MODE_CLICK_COUNT_KEY) || '0', 10);
  
  // Check localStorage for preferred mode on page load
  const savedDarkMode = localStorage.getItem('darkMode');
  if (savedDarkMode === 'true') {
    document.body.classList.add('dark-mode');
    darkModeToggle.textContent = '☀️'; // Set the icon to sun if dark mode is active
  } else {
    darkModeToggle.textContent = '🌙'; // Set the icon to moon if light mode is active
  }

  // Dark mode toggle functionality
  darkModeToggle.addEventListener('click', () => {
    // Check unlock status first for the hidden modifier
    const isUnlocked = localStorage.getItem(HIDDEN_HOPE_UNLOCK_KEY) === 'true';

    if (!isUnlocked) {
      clickCount++;
      sessionStorage.setItem(DARK_MODE_CLICK_COUNT_KEY, clickCount);

      if (clickCount >= REQUIRED_CLICKS) {
        localStorage.setItem(HIDDEN_HOPE_UNLOCK_KEY, 'true');
        alert("check.modifiers"); // Show unlock popup
        sessionStorage.removeItem(DARK_MODE_CLICK_COUNT_KEY); // Reset counter after unlock
      }
    }
    
    document.body.classList.toggle('dark-mode');
    // Save preference to localStorage
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    // Update icon based on mode (optional, could just use the '🌙' or a sun)
    darkModeToggle.textContent = isDarkMode ? '☀️' : '🌙';
  });
}