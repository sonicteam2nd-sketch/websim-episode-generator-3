import { lockAllVaultCharacters } from './characterHandler.js';
import { sonicCharactersPart1 } from './vaultCharacters/sonic-characters-part1.js';
import { sonicCharactersPart2 } from './vaultCharacters/sonic-characters-part2.js';
import { ultrakillCharacters } from './vaultCharacters/ultrakill-characters.js';
import { tf2Characters } from './vaultCharacters/tf2-characters.js';
import { otherVaultCharacters } from './vaultCharacters/other-vault-characters.js';

export const vaultCodes = {
  'redtime': { type: 'effect', description: 'Changes the background to a red gradient.', action: (body) => {
      body.classList.add('red-mode');
      if (body.classList.contains('dark-mode')) {
        body.classList.add('dark-mode'); 
      }
      return 'Applied "Red Time"!';
  }},
  'changeitback': { type: 'effect', description: 'Resets the background to its original state.', action: (body) => {
      body.classList.remove('red-mode', 'upside-down-mode', 'rainbow-mode', 'classic-mode');
      return 'Changed background back!';
  }},
  'dinnerbone': { type: 'effect', description: 'Flips the entire website upside down.', action: (body) => {
      body.classList.add('upside-down-mode');
      return 'Flipped the site upside down!';
  }},
  'idontwantthemanymore': { type: 'effect', description: 'Locks all currently unlocked Vault characters.', action: (body) => {
      lockAllVaultCharacters();
      return 'All vault characters have been locked.';
  }},
  'classic': { type: 'effect', description: 'Applies a classic-style orange gradient background.', action: (body) => {
      body.classList.add('classic-mode');
      return 'Applied "Classic Mode"!';
  }},
  'ilovedisco': { type: 'effect', description: 'Activates an animated rainbow background (Epilepsy Warning).', action: (body) => {
      const confirmDisco = confirm('WARNING: Activating "ilovedisco" mode may cause potential epilepsy. Are you sure you want to proceed?');
      if (confirmDisco) {
        body.classList.add('rainbow-mode');
        return 'Time to get funky!';
      } else {
        return 'Rainbow mode not activated.';
      }
  }},
  'riseandshine': { type: 'character', ids: ["character102"], name: "Gordon Freeman" },
  'supermarvinlogan': { type: 'character', ids: ["character103"], name: "Brooklyn Guy" },
  'questionmark': { type: 'character', ids: ["character104"], name: "Quie" },
  'meettheengineer': { type: 'character', ids: ["character105"], name: "Engineer" },
  'meetthesoldier': { type: 'character', ids: ["character106"], name: "Soldier" },
  'meetthescout': { type: 'character', ids: ["character107"], name: "Scout" },
  'thinker': { type: 'character', ids: ["character108"], name: "The Intrusive Thoughts" },
  'meetthesniper': { type: 'character', ids: ["character109"], name: "Sniper" },
  'meetthespy': { type: 'character', ids: ["character110"], name: "Spy" },
  'meetthepyro': { type: 'character', ids: ["character111"], name: "Pyro" },
  'meetthedemoman': { type: 'character', ids: ["character112"], name: "Demoman" },
  'ketchup': { type: 'character', ids: ["character113"], name: "Sans" },
  'yummy': { type: 'character', ids: ["character114"], name: "Delicious Pie" },
  'noregerts': { type: 'character', ids: ["character115"], name: "Postal Dude" },
  'bsoda': { type: 'character', ids: ["character116"], name: "Baldi" },
  'judgement': { type: 'character', ids: ultrakillCharacters.map(char => char.id), name: "Ultrakill", description: "Unlocks the entire Ultrakill cast (28 characters)." },
  'getfunky': { type: 'character', ids: ["character145"], name: "nyankobflol", description: "Unlocks nyankobflol." },
  'supersonic': { type: 'character', ids: [...sonicCharactersPart1, ...sonicCharactersPart2].map(char => char.id), name: "Sonic", description: "Unlocks a massive collection of 119 characters from across the Sonic franchise." },
  'meettheteam': { type: 'character', ids: tf2Characters.map(char => char.id), name: "TF2", description: "Unlocks all 9 Team Fortress 2 mercenaries." },
  'misc': { type: 'character', ids: otherVaultCharacters.map(char => char.id), name: "Miscellaneous", description: "Unlocks various extra characters from the vault." },
  'meettheheavy': { type: 'character', ids: ["character146"], name: "Heavy", description: "Unlocks the Heavy from TF2." },
  'meetthemedic': { type: 'character', ids: ["character147"], name: "Medic", description: "Unlocks the Medic from TF2." },
  'jackiesbox': { type: 'character', ids: ["character267"], name: "The Mimic (FNAF)", description: "Unlocks The Mimic." },
  'hoptothemoon': { type: 'character', ids: ["character268"], name: "Hoppy Hopscotch", description: "Unlocks Hoppy Hopscotch." },
  'meltaway': { type: 'character', ids: ["character269"], name: "Melt", description: "Unlocks Melt." },
  'purehatred': { type: 'character', ids: ["character270"], name: "1x1x1x1", description: "Unlocks the 1x1x1x1 entity." },
  'deepsleep': { type: 'character', ids: ["character273"], name: "Catnap", description: "Unlocks Catnap." }, 
  'shadowsdietwice': { type: 'character', ids: ["character274"], name: "Two Time", description: "Unlocks Two Time." }, 
  'r/conservative': { type: 'character', ids: ["character275"], name: "500 Reddit Users", description: "Unlocks the 500 Reddit Users collective." },
  'ahhfreshmeat': { type: 'character', ids: ["character276"], name: "Pursuer", description: "Unlocks the Pursuer." },
  'ermactually': { type: 'character', ids: ["character277"], name: "A Quarter Of Twitters Userbase", description: "Unlocks a quarter of Twitter's userbase." },
  'toocoolforu': { type: 'character', ids: ["character278", "character279"], name: "the Hacker & the Kid", description: "Unlocks c00lkidd and 007n7." },
  'greatestofall': { type: 'character', ids: ["character281"], name: "Simon Smoke", description: "Unlocks the egocentric dragon Simon Smoke." },
};