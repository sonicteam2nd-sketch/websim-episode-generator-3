import { validateConflictsPart1 } from './validateConflictsPart1.js';
import { validateConflictsPart2 } from './validateConflictsPart2.js';
import { validateConflictsPart3 } from './validateConflictsPart3.js';

export function validateConflicts(selectedModifiers) {
  // removed function validateConflicts(selectedModifiers) body logic
  
  const error1 = validateConflictsPart1(selectedModifiers);
  if (error1) return error1;

  const error2 = validateConflictsPart2(selectedModifiers);
  if (error2) return error2;

  const error3 = validateConflictsPart3(selectedModifiers);
  if (error3) return error3;

  return null;
}