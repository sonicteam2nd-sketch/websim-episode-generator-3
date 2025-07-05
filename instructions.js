export function setupInstructions() {
  const helpButton = document.getElementById('help-button');
  const instructionsOverlay = document.getElementById('instructions-overlay');
  const closeInstructionsButton = document.getElementById('close-instructions');

  helpButton.addEventListener('click', () => {
    instructionsOverlay.style.display = 'flex';
  });

  closeInstructionsButton.addEventListener('click', () => {
    instructionsOverlay.style.display = 'none';
  });

  instructionsOverlay.addEventListener('click', (event) => {
    if (event.target === instructionsOverlay) {
      instructionsOverlay.style.display = 'none';
    }
  });
}

