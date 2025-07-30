--- old/modifierEffectsPart1.js
+++ new/modifierEffectsPart1.js
@@ -201,3 +201,10 @@
   }
   return "";
 }
+
+export function applyPinkiwaveModifier(selectedModifiers, checkedCharacters) {
+  if (selectedModifiers.includes("Pinkiwave") && checkedCharacters.includes("Pinki")) {
+    return " There are now exactly 20 Pinkis. Each Pinki retains her original personality (very nice and kind, loves to hop, and is dating Oren). The script should feature all 20 of them, interacting and causing delightful, rabbit-like chaos.";
+  }
+  return "";
+}

