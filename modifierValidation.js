--- old/modifierValidation.js
+++ new/modifierValidation.js
@@ -19,6 +19,7 @@
   const hasCoconutMalld = selectedModifiers.includes("You Just Got Coconut Mall'd!"); // New modifier check
   const hasGlassPanel = selectedModifiers.includes("Glass Panel"); // New modifier check
   const hasRumble = selectedModifiers.includes("Rumble"); // New modifier check
+  const hasPinkiwave = selectedModifiers.includes("Pinkiwave"); // New modifier check
 
   if (hasHelluva && hasSchoolPlay) {
     return 'The "Helluva" and "School Play" modifiers cannot be used together. Please deselect one of them.';
@@ -67,6 +68,10 @@
     return 'The "Immortals Curse" and "Mortuus Vivus" modifiers cannot be used together. Please deselect one of them.';
   }
 
+  if (hasPinkiwave && !checkedCharacters.includes("Pinki")) {
+    return 'The "Pinkiwave" modifier requires "Pinki" to be selected. Please select Pinki or uncheck the modifier.';
+  }
+
   // x2 modifier check: requires at least one *general* modifier to be enabled.
   if (hasX2) {
     const generalModifiers = [

