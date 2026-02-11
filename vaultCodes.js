import { lockAllVaultCharacters } from './characterHandler.js';
import { setLuckRolls } from './luckHandler.js';
import { sonicCharactersPart1 } from './vaultCharacters/sonic-characters-part1.js';
import { sonicCharactersPart2 } from './vaultCharacters/sonic-characters-part2.js';
import { ultrakillCharacters } from './vaultCharacters/ultrakill-characters.js';
import { tf2Characters } from './vaultCharacters/tf2-characters.js';
import { otherVaultCharacters } from './vaultCharacters/other-vault-characters.js';

export const vaultCodes = {
  'icantstopwinning': { type: 'effect', description: 'Sets your Luck rolls to 20.', action: () => {
      setLuckRolls(20);
      return 'Luck is on your side! Rolls have been increased to 20.';
  }},
  'redtime': { type: 'effect', description: 'Changes the background to a red gradient.', action: (body) => {
      body.classList.add('red-mode');
      if (body.classList.contains('dark-mode')) {
        body.classList.add('dark-mode'); 
      }
      return 'A crimson veil falls over the world. Red Time has begun!';
  }},
  'changeitback': { type: 'effect', description: 'Resets the background to its original state.', action: (body) => {
      body.classList.remove('red-mode', 'upside-down-mode', 'rainbow-mode', 'classic-mode');
      return 'The anomalies stabilize... The environment has returned to normal.';
  }},
  'dinnerbone': { type: 'effect', description: 'Flips the entire website upside down.', action: (body) => {
      body.classList.add('upside-down-mode');
      return "Dinnerbone's curse strikes! The entire world has been inverted.";
  }},
  'idontwantthemanymore': { type: 'effect', description: 'Locks all currently unlocked Vault characters.', action: (body) => {
      lockAllVaultCharacters();
      return "I don't want to play with you anymore... The Vault has been sealed and the guests sent home.";
  }},
  'classic': { type: 'effect', description: 'Applies a classic-style orange gradient background.', action: (body) => {
      body.classList.add('classic-mode');
      return 'A vintage glow fills the air. The Classic Era returns!';
  }},
  'ilovedisco': { type: 'effect', description: 'Activates an animated rainbow background (Epilepsy Warning).', action: (body) => {
      const confirmDisco = confirm('WARNING: Activating "ilovedisco" mode may cause potential epilepsy. Are you sure you want to proceed?');
      if (confirmDisco) {
        body.classList.add('rainbow-mode');
        return 'The dance floor awakens! Get ready to get funky with Disco Mode.';
      } else {
        return 'Rainbow mode not activated.';
      }
  }},
  'riseandshine': { type: 'character', ids: ["character102"], name: "Gordon Freeman", unlockMessage: "Welcome back, Mr. Freeman." },
  'supermarvinlogan': { type: 'character', ids: ["character103"], name: "Brooklyn Guy", unlockMessage: "Hey there, did somebody call a Brooklyn Guy?" },
  'questionmark': { type: 'character', ids: ["character104"], name: "Quie", unlockMessage: "Pick a card, any card! Quie has appeared." },
  'meettheengineer': { type: 'character', ids: ["character105"], name: "Engineer", unlockMessage: "Erectin' a character! The Engineer is in the house." },
  'meetthesoldier': { type: 'character', ids: ["character106"], name: "Soldier", unlockMessage: "SCREAMIN' EAGLES! Soldier has arrived to fight for America!" },
  'meetthescout': { type: 'character', ids: ["character107"], name: "Scout", unlockMessage: "Yo, what's up? Scout's here, and he's faster than you." },
  'thinker': { type: 'character', ids: ["character108"], name: "The Intrusive Thoughts", unlockMessage: "Don't let them in... Too late. The Intrusive Thoughts are here." },
  'meetthesniper': { type: 'character', ids: ["character109"], name: "Sniper", unlockMessage: "Professionals have standards. Sniper is watching from the bushes." },
  'meetthespy': { type: 'character', ids: ["character110"], name: "Spy", unlockMessage: "Right behind you... The Spy has infiltrated the roster." },
  'meetthepyro': { type: 'character', ids: ["character111"], name: "Pyro", unlockMessage: "Mmmph mmmph! Everything is about to get a lot brighter." },
  'meetthedemoman': { type: 'character', ids: ["character112"], name: "Demoman", unlockMessage: "KA-BOOM! The Demoman has drunkenly entered the scene." },
  'ketchup': { type: 'character', ids: ["character113"], name: "Sans", unlockMessage: "The skeleton is out of the closet. And he's lazy. (Sans unlocked)" },
  'yummy': { type: 'character', ids: ["character114"], name: "Delicious Pie", unlockMessage: "The aroma is irresistible! A Delicious Pie has appeared." },
  'noregerts': { type: 'character', ids: ["character115"], name: "Postal Dude", unlockMessage: "I regret nothing. The Postal Dude is ready for the day." },
  'bsoda': { type: 'character', ids: ["character116"], name: "Baldi", unlockMessage: "Oh, hi! Welcome to my schoolhouse! (Baldi unlocked)" },
  'judgement': { type: 'character', ids: ultrakillCharacters.map(char => char.id), name: "Ultrakill", description: "Unlocks the entire Ultrakill cast (28 characters).", unlockMessage: "THY END IS NOW! The entire Ultrakill cast has descended." },
  'getfunky': { type: 'character', ids: ["character145"], name: "nyankobflol", description: "Unlocks nyankobflol.", unlockMessage: "The Creator has entered the server. nyankobflol is here." },
  'supersonic': { type: 'character', ids: [...sonicCharactersPart1, ...sonicCharactersPart2].map(char => char.id), name: "Sonic", description: "Unlocks a massive collection of 119 characters from across the Sonic franchise.", unlockMessage: "You're too slow! A massive flood of Sonic characters has arrived." },
  'meettheteam': { type: 'character', ids: tf2Characters.map(char => char.id), name: "TF2", description: "Unlocks all 9 Team Fortress 2 mercenaries.", unlockMessage: "Team Fortress 2 mercs have been deployed!" },
  'misc': { type: 'character', ids: otherVaultCharacters.map(char => char.id), name: "Miscellaneous", description: "Unlocks various extra characters from the vault.", unlockMessage: "The Miscellaneous Vault has been cracked open!" },
  'meettheheavy': { type: 'character', ids: ["character146"], name: "Heavy", description: "Unlocks the Heavy from TF2.", unlockMessage: "I am Heavy Weapons Guy... and this is my character unlock." },
  'meetthemedic': { type: 'character', ids: ["character147"], name: "Medic", description: "Unlocks the Medic from TF2.", unlockMessage: "Let's go practice medicine! The Medic has arrived." },
  'jackiesbox': { type: 'character', ids: ["character267"], name: "The Mimic (FNAF)", description: "Unlocks The Mimic.", unlockMessage: "It's just mimicking you... The Mimic is active." },
  'hoptothemoon': { type: 'character', ids: ["character268"], name: "Hoppy Hopscotch", description: "Unlocks Hoppy Hopscotch.", unlockMessage: "Bounce! Hoppy Hopscotch has leaped into the roster." },
  'meltaway': { type: 'character', ids: ["character269"], name: "Melt", description: "Unlocks Melt.", unlockMessage: "A high-pitched whir... Melt has begun to float nearby." },
  'purehatred': { type: 'character', ids: ["character270"], name: "1x1x1x1", description: "Unlocks the 1x1x1x1 entity.", unlockMessage: "System error: 1x1x1x1 has corrupted the database." },
  'deepsleep': { type: 'character', ids: ["character273"], name: "Catnap", description: "Unlocks Catnap.", unlockMessage: "Shhh... go to sleep. Catnap is here." }, 
  'shadowsdietwice': { type: 'character', ids: ["character274"], name: "Two Time", description: "Unlocks Two Time.", unlockMessage: "The Spawn Cult grows... Two Time is revealed." }, 
  'r/conservative': { type: 'character', ids: ["character275"], name: "500 Reddit Users", description: "Unlocks the 500 Reddit Users collective.", unlockMessage: "Oh no. 500 Reddit Users have logged in." },
  'ahhfreshmeat': { type: 'character', ids: ["character276"], name: "Pursuer", description: "Unlocks the Pursuer.", unlockMessage: "Fresh meat found. The Pursuer is on the prowl." },
  'ermactually': { type: 'character', ids: ["character277"], name: "A Quarter Of Twitters Userbase", description: "Unlocks a quarter of Twitter's userbase.", unlockMessage: "The argument has begun! Twitter's finest have arrived." },
  'toocoolforu': { type: 'character', ids: ["character278", "character279"], name: "the Hacker & the Kid", description: "Unlocks c00lkidd and 007n7.", unlockMessage: "Ready or not, here I come! c00lkidd and 007n7 are here." },
  'greatestofall': { type: 'character', ids: ["character281"], name: "Simon Smoke", description: "Unlocks the egocentric dragon Simon Smoke.", unlockMessage: "Behold! The magnificent Simon Smoke has arrived." },
  'crypticwriting': { type: 'character', ids: ["character347"], name: "Mysterious Book", unlockMessage: "Huh?" },
  'foraslongasifunction': { type: 'character', ids: ["character354"], name: "JX1DX1", description: "Unlocks JX1DX1.", unlockMessage: "VERY.INTERESTING." },
};