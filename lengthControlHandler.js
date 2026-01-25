/**
 * Manages the word count slider and manual input synchronization.
 */
export function setupLengthControls(lengthSlider, manualLengthInput, wordCountDisplay, minWordCount, maxWordCount) {
    const range = maxWordCount - minWordCount;
    const sliderMax = 100;

    function calculateWordCountFromSlider(sliderValue) {
        return Math.round(minWordCount + range * (sliderValue / sliderMax));
    }

    function calculateSliderFromWordCount(wordCount) {
        const clampedCount = Math.min(maxWordCount, Math.max(minWordCount, wordCount));
        return Math.round(((clampedCount - minWordCount) / range) * sliderMax);
    }

    function updateWordCountDisplay(wordCount) {
        wordCountDisplay.textContent = `(${wordCount.toLocaleString()} Words)`;
    }

    // Initialize display
    let initialTargetWordCount = parseInt(manualLengthInput.value, 10);
    initialTargetWordCount = Math.min(maxWordCount, Math.max(minWordCount, initialTargetWordCount));
    lengthSlider.value = calculateSliderFromWordCount(initialTargetWordCount);
    updateWordCountDisplay(initialTargetWordCount);

    lengthSlider.addEventListener('input', () => {
        const sliderValue = parseInt(lengthSlider.value, 10);
        const targetWordCount = calculateWordCountFromSlider(sliderValue);
        manualLengthInput.value = targetWordCount;
        updateWordCountDisplay(targetWordCount);
    });

    manualLengthInput.addEventListener('input', () => {
        let inputValue = parseInt(manualLengthInput.value, 10);
        if (isNaN(inputValue)) inputValue = minWordCount;
        let clampedValue = Math.min(maxWordCount, Math.max(minWordCount, inputValue));
        if (parseInt(manualLengthInput.value, 10) !== clampedValue) {
            manualLengthInput.value = clampedValue;
        }
        lengthSlider.value = calculateSliderFromWordCount(clampedValue);
        updateWordCountDisplay(clampedValue);
    });
}