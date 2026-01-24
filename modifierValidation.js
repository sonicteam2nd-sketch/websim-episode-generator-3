import { validateCharacterRequirements } from './validateCharacterRequirements.js';
import { validateConflicts } from './validateConflicts.js';
import { isTrueChaosActive } from './modifierConfig.js';

/**
 * Validates selected modifiers and returns an error message if any conflicts or requirements are met.
 * @param {string[]} selectedModifiers - Names of selected modifiers.
 * @param {string[]} checkedCharacters - Names of selected characters.
 * @returns {string|null} An error message if validation fails, otherwise null.
 */
export function validateModifiers(selectedModifiers, checkedCharacters) {
  // 1. Validate character requirements and related counts
  const characterError = validateCharacterRequirements(selectedModifiers, checkedCharacters);
  if (characterError) {
    return characterError;
  }

  // 2. Validate conflicts between modifiers and meta-checks (like x2)
  // Skip if True Chaos is enabled
  if (!isTrueChaosActive()) {
      const conflictError = validateConflicts(selectedModifiers);
      if (conflictError) {
        return conflictError;
      }
  }

  return null; // No validation errors
}