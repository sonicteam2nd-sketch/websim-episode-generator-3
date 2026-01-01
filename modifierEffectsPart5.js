<<<<<<< SEARCH
export function applySillySimonModifier(selectedModifiers, checkedCharacters) {
  if (selectedModifiers.includes("Silly Simon!") && checkedCharacters.includes("Simon")) {
    const nonImmuneCharacters = checkedCharacters.filter(name => name !== "Simon");
    if (nonImmuneCharacters.length > 0) {
      const targetCharacter = nonImmuneCharacters[Math.floor(Math.random() * nonImmuneCharacters.length)];
      return ` Near the end of the script, Simon will commit a very brutal act of cannibalism on another character, specifically ${targetCharacter}, right in front of everyone. Despite the horrifying nature of the act, all other characters will simply laugh it off as if