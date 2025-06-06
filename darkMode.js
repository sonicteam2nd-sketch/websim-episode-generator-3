export function setupDarkMode() {
  const darkModeToggle = document.getElementById('dark-mode-toggle');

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
    document.body.classList.toggle('dark-mode');
    // Save preference to localStorage
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    // Update icon based on mode (optional, could just use the '🌙' or a sun)
    darkModeToggle.textContent = isDarkMode ? '☀️' : '🌙';
  });
}