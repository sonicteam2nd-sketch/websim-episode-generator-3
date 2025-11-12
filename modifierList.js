export const modifiers = [
  {
    id: "modifier-gorefest",
    name: "Gorefest",
    description: "Includes significant blood, gore, character injury, torture, dismemberment, and explicit, brutal death. Do not shy away from depicting these scenes vividly.",
  },
  {
    id: "modifier-twist",
    name: "Twist Ending",
    description: "Ensures the script has a surprising and unexpected conclusion.",
  },
  {
    id: "modifier-mutation",
    name: "Mutation",
    description: "The setting is polluted/dangerous, potentially causing characters to mutate. (Cannot be used with 'Goopy')",
  },
  {
    id: "modifier-swearing",
    name: "Swearing",
    description: "Characters may use profanity or strong language.",
  },
  {
    id: "modifier-bizarre",
    name: "Bizarre",
    description: "Styled like an episode of JoJo's Bizarre Adventure (dramatic poses, intense reactions, etc.).",
  },
  {
    id: "modifier-musical",
    name: "Musical",
    description: "Characters may break into song or musical numbers.",
  },
  {
    id: "modifier-crazed-gunman",
    name: "Crazed Gunman",
    description: "ONLY works if Tunner is selected. Tunner becomes completely insane and shoots wildly at anything.",
  },
  {
    id: "modifier-weretrouble",
    name: "Were-trouble",
    description: "One random selected character becomes a werewolf, transforming at night. They have a bite mark during the day and can infect others by biting them.",
  },
  {
    id: "modifier-ruthless-ai",
    name: "Ruthless AI",
    description: "The AI will attempt to make the plot darker, more violent, or unpredictable.",
  },
  {
    id: "modifier-opposite",
    name: "Opposite",
    description: "Inverts the personalities, typical behaviors, and relationships of all selected characters.",
  },
  {
    id: "modifier-school-play",
    name: "School Play",
    description: "Styles the script like a script for a school play (simplified language, clear entrances/exits, basic stage directions). (Cannot be used with 'Helluva')",
  },
  {
    id: "modifier-helluva",
    name: "Helluva",
    description: "Styles the script like an episode of Hazbin Hotel/Helluva Boss, including very frequent swearing and other elements. (Cannot be used with 'School Play')",
  },
  {
    id: "modifier-goopy",
    name: "Goopy",
    description: "The setting is the laboratory from the game CHANGED. (Cannot be used with 'Mutation')",
  },
  {
    id: "modifier-genderbender",
    name: "Genderbender",
    description: "Swaps the genders of all selected characters. For characters with unspecified genders, they remain the same but act a little more feminine.",
  },
  {
    id: "modifier-soft-wenda",
    name: "Soft Wenda",
    description: "ONLY works if Wenda is selected. Completely disregards Wenda's usual personality, making her a sweet, cuddly, and affectionate character.",
  },
  {
    id: "modifier-lazy-tunner",
    name: "Lazy Tunner",
    description: "ONLY works if Tunner is selected. Tunner becomes a very lazy and irresponsible sheriff who usually sleeps.",
  },
  {
    id: "modifier-adam-sandler",
    name: "Adam Sandler Movie",
    description: "The script will be styled like an Adam Sandler comedy movie, including his typical humor, silly voices, and exaggerated situations.",
  },
  {
    id: "modifier-bad-ai",
    name: "Bad AI",
    description: "The AI will attempt to generate a very poorly made script, similar to early generative AI models. This may include repetitive dialogue, illogical plot points, and awkward phrasing.",
  },
  {
    id: "modifier-gray-world",
    name: "Gray World",
    description: "All selected characters adopt the personality of Gray (very unhappy, rarely smiles, but not depressed). Their relationships remain the same.",
  },
  {
    id: "modifier-intestine-bombs",
    name: "Intestine Bombs",
    description: "Randomly, ONE selected character will spontaneously explode into a highly graphic and gory mess. This happens only once per script.",
  },
  {
    id: "modifier-fresh-cut",
    name: "Fresh Cut",
    description: "At the end of the episode, a random character will be shaved completely bald, if they even have hair/fur.",
  },
  {
    id: "modifier-mortuus-vivus",
    name: "Mortuus Vivus",
    description: "ONLY works if Jevin is selected. Allows Jevin to revive deceased characters via satanic ritual. A revived character can remember their death, unless the death was instant (like a shot to the head).",
  },
  {
    id: "modifier-de-slangified",
    name: "De-Slangified",
    description: "ONLY works if Oren is selected. Oren will speak normally without using any slang.",
  },
  {
    id: "modifier-oops",
    name: "Oops",
    description: "ONLY works if Brud is selected. In the middle of the script, Brud will accidentally get another character killed.",
  },
  {
    id: "modifier-what-we-behold",
    name: "What We Behold",
    description: "REQUIRES 'Gorefest' to be ON. All characters, regardless of personality, become completely insane and want to kill each other.",
  },
  {
    id: "modifier-x2",
    name: "x2",
    description: "Requires at least one other general modifier (excluding character-specific ones) to be enabled. Intensifies the effects of other active modifiers.",
  },
  {
    id: "modifier-straight-to-the-point",
    name: "Straight to the point",
    description: "Removes any subplots from the script, focusing solely on the main narrative without diversions.",
  },
  {
    id: "modifier-old-times",
    name: "Old Times",
    description: "Styles the script like a 1910s silent film (title cards for dialogue/actions, exaggerated expressions, formal language).",
  },
  {
    id: "modifier-rust-away",
    name: "Rust Away",
    description: "ONLY works if Fun Bot is selected. Fun Bot will progressively rust throughout the script, leading to its permanent death and malfunction by the end. There is no way to save Fun Bot from this fate.",
  },
  {
    id: "modifier-heartbreak",
    name: "Heartbreak (literally)",
    description: "If any character becomes very upset (e.g., sad, angry, frustrated), they will immediately suffer a fatal heart attack and die on the spot.",
  },
  {
    id: "modifier-average-fanstory",
    name: "Average Fanstory",
    description: "Styles the script like a fanfiction written by a teenager, including edgy moments, weird plot points, and dramatic dialogue.",
  },
  {
    id: "modifier-radder",
    name: "Radder",
    description: "ONLY works if Raddy is selected. Raddy will get progressively angrier, eventually freaking out and potentially causing trouble.",
  },
  {
    id: "modifier-immortals-curse",
    name: "Immortals Curse",
    description: "Cannot be used with 'Mortuus Vivus'. If any character suffers a usually fatal injury, they do not die but remain alive and feel the pain.",
  },
  {
    id: "modifier-coconut-mall",
    name: "You Just Got Coconut Mall'd!",
    description: "The entire world is transformed into an absolutely MASSIVE mall that has quite literally EVERYTHING.",
  },
  {
    id: "modifier-glass-panel",
    name: "Glass Panel",
    description: "Every character becomes physically fragile, meaning that an injury that would normally be minor is now major.",
  },
  {
    id: "modifier-rumble",
    name: "Rumble",
    description: "A very lengthy, action-filled, straight-up awesome fight scene will occur somewhere in the script. The fight scene can happen at literally any point in the script, whether it be in the middle, near the end, or even near the beginning.",
  },
  {
    id: "modifier-pinkiwave",
    name: "Pinkiwave",
    description: "ONLY works if Pinki is selected. There are now 20 Pinkis.",
  },
  {
    id: "modifier-behind-the-scenes",
    name: "Behind The Scenes",
    description: "At the end of the script, it will be revealed that the entire episode was just some people acting in a recording studio.",
  },
  {
    id: "modifier-grossout",
    name: "Grossout",
    description: "Includes very disgusting and uncomfortable moments, focusing on bodily functions, repulsive descriptions, and overall squick factor.",
  },
  {
    id: "modifier-kings-chariot",
    name: "Kings Chariot",
    description: "At least one character WILL hit a deer with their truck. This can happen at anytime in the script.",
  },
  {
    id: "modifier-one-by-one",
    name: "One by one",
    description: "ONLY works if Wenda is selected. Wenda will kill every other selected character, one by one, in no particular order. She cannot be defeated or stopped.",
  },
  {
    id: "modifier-deaths-greeting",
    name: "Deaths Greeting",
    description: "If any character says a greeting word (e.g., 'hello', 'hi'), a firing squad will immediately appear and gun them down.",
  },
  {
    id: "modifier-brutal-ai",
    name: "Brutal AI",
    description: "The AI will attempt to make the plot exceptionally darker and more violent than usual, focusing on grim, hopeless, and disturbing elements.",
  },
  {
    id: "modifier-bloodmoon",
    name: "Bloodmoon",
    description: "During the night, the moon will turn blood red. Any characters exposed to it will become extremely hostile, noticeable by their completely red eyes. This effect lasts for the entire night and disappears as soon as daytime hits.",
  },
  {
    id: "modifier-dead-silence",
    name: "Dead Silence",
    description: "The script will be similar to 'A Quiet Place', where blind creatures with an acute sense of hearing will hunt down anything that makes noise. Characters must remain silent.",
  },
  {
    id: "modifier-furwakcx",
    name: "FURWAKCX",
    description: "ONLY works if OWAKCX is selected. OWAKCX will spend the entire script making a fursona and will show it to everyone at the end of the script.",
  },
  {
    id: "modifier-silly-simon",
    name: "Silly Simon!",
    description: "ONLY works if Simon is selected. Near the end of the script, Simon will commit a very brutal act of cannibalism on another character in front of everyone, but they will all just laugh it off.",
  },
  {
    id: "modifier-that-part",
    name: "That Part",
    description: "Adds a very boring and long scene to the script that has nothing to do with what the script is about at all.",
  },
  {
    id: "modifier-spring-experience",
    name: "The Spring Experience",
    description: "Pollen is everywhere, and every sentient character is allergic to it. The level of allergy can vary for each character.",
  },
  {
    id: "modifier-love-wrong",
    name: "Love Is In The Air? Wrong!",
    description: "The outside air is replaced with a barely noticeable, safe gas. If this gas contacts fire, it explodes, and everyone spontaneously combusts.",
  },
  {
    id: "modifier-tyranny",
    name: "Tyranny",
    description: "One selected character will become an oppressive ruler, dominating all others with an iron fist, leading to a grim, authoritarian storyline.",
  },
  {
    id: "modifier-no-magic",
    name: "No Magic",
    description: "Prohibits the script from mentioning or including any elements of magic, sorcery, witchcraft, or supernatural abilities.",
  },
  {
    id: "modifier-pandemic",
    name: "Pandemic",
    description: "Everyone is quarantined. Most, if not all, interactions will take place in video calls.",
  },
  {
    id: "modifier-homestuck",
    name: "Me When The Home Is Infact Stuck",
    description: "Styles the script like a Homestuck 'Pesterlog' or 'Chit-chat' log, with color-coded dialogue, parenthetical actions, and Homestuck terminology.",
  },
  {
    id: "modifier-bygone-golden-boy",
    name: "Bygone Golden Boy",
    description: "ONLY works if Garnold is selected. At the exact halfway point of the script, Garnold is gruesomely killed and replaced by a new character with a gibberish name and different personality.",
  },
  {
    id: "modifier-hitlist",
    name: "Hitlist",
    description: "An offscreen sniper will systematically pick off every selected character without fail, except for one random survivor.",
  },
  {
    id: "modifier-oren-voorhees",
    name: "Oren Voorhees",
    description: "ONLY works if Oren is selected. Oren drowns in a lake, then later rises as a mute, hockey-mask-wearing serial killer akin to Jason.",
  },
  {
    id: "modifier-hijacked",
    name: "Hijacked",
    description: "At the exact middle of the script, the episode will get hijacked by an entirely random and nonsensical event, returning to normal in the very next scene.",
  },
  {
    id: "modifier-flesheater",
    name: "Flesheater",
    description: "Introduces a flesh-eating parasite that gruesomely consumes characters, leading to visible decay and agonizing death. Infection spreads easily.",
  },
  {
    id: "modifier-nausea",
    name: "Nausea",
    description: "Turns the script into a body horror-filled mess, focusing on grotesque physical transformations, extreme discomfort, and repulsive biological details without holding back.",
  },
  {
    id: "modifier-dusttunner",
    name: "DustTunner",
    description: "ONLY works if Tunner AND Wenda are selected. Tunner is aware Wenda keeps resetting the timeline after killing everyone. Driven insane by resets, he decides to kill everyone himself, gaining power with each kill, to finally stop Wenda's cycle of suffering. (Cannot be used with 'One by one'.)",
  },
  {
    id: "modifier-family-guy-cutaway",
    name: "Remember The Time That...",
    description: "Introduces Family Guy-esque cutaway gags into the script. These should be short, unrelated, and often absurd comedic flashbacks or hypothetical scenarios, usually triggered by a character's dialogue.",
  },
  {
    id: "modifier-how2basic",
    name: "How2Basic Treatment",
    description: "Every time a character mentions the word 'egg' (or related words like 'eggshells', 'omelet', etc.), a random character will immediately have an egg thrown directly at them.",
  },
  {
    id: "modifier-weather-conduct",
    name: "Weather Conduct",
    description: "The weather goes completely crazy (e.g., sudden snow, raining fish, impossible lightning).",
  },
  {
    id: "modifier-hidden-hope",
    name: "▇▇▇▇▇▇▇▇",
    description: "Hope is nothing but a mere concept.",
  },
  {
    id: "modifier-bored-smashing",
    name: "Bored Smashing",
    description: "Every time a character mentions or uses technology/tech, the YouTuber Plainrock124 appears to destroy the device, then disappears. The person who encountered him will not remember him.",
  },
  {
    id: "modifier-chicken-jockey",
    name: "CHICKEN JOCKEY!",
    description: "Every time a character says the words 'Chicken', 'Jockey', or both words together, every character around them will cheer loudly and throw large amounts of popcorn and other food/drink items in the air. A mess is guaranteed to be made.",
  },
  {
    id: "modifier-broken-up",
    name: "Broken Up",
    description: "ONLY works if Oren AND Pinki are selected. Oren and Pinki are no longer dating.",
  },
  {
    id: "modifier-19th-century",
    name: "19th Century",
    description: "Prohibits the script from mentioning any modern elements, technology (like cell phones, cars, computers), or contemporary cultural references, forcing a setting and language consistent with the 19th century (1800-1899).",
  },
  {
    id: "modifier-wrong",
    name: "WRONG!",
    description: "Every time a character lies, a loud incorrect game show buzzer will play. This sound effect should be described in the narration immediately after the lie is spoken.",
  },
  {
    id: "modifier-episode-brud",
    name: "Episode Brud",
    description: "ONLY works if Brud is selected. Gives Brud his very own detailed side story which runs parallel to the main plot.",
  },
  {
    id: "modifier-bloodshed",
    name: "BLOODSHED",
    description: "An extremely intensified version of Gorefest. Every single gory detail of injury, suffering, death, and dismemberment MUST be explained in exhaustive, clinical, and repulsive detail, leaving absolutely nothing out. This must be the most visceral, hyper-detailed violence possible.",
  },
  {
    id: "modifier-unescapable-consequences",
    name: "Unescapable Consequences",
    description: "The script will follow a Final Destination-esque plot. Death, once escaped, will relentlessly pursue the characters through a chain of increasingly unlikely and gruesome accidents, ensuring the characters meet their inevitable and predetermined fate.",
  },
  {
    id: "modifier-pyromania",
    name: "Pyromania",
    description: "The environment is plagued by a sudden and uncontrollable outbreak of chaotic fires. Characters may exhibit extreme obsession with starting or watching fires, adding a constant element of danger.",
  },
  {
    id: "modifier-our-story",
    name: "Our Story",
    description: "Styles the script like a textual roleplay (RP). Dialogue should be preceded by the character name, and actions and descriptions must be interwoven using asterisks (e.g., *Character laughs and pulls out a sword*). The tone should resemble collaborative storytelling.",
  },
  {
    id: "modifier-mysterious-pit",
    name: "Mysterious pit in the middle of town",
    description: "A massive, inexplicable pit appears in the main setting. It emits strange, unsettling noises and possesses a weak gravitational pull, occasionally drawing objects or characters toward its dark depths, adding environmental mystery and peril.",
  },
  {
    id: "modifier-market-crash",
    name: "Market Crash",
    description: "All forms of currency become instantly worthless, leading to immediate economic collapse. The plot should focus on the resulting societal chaos, including panic, inflation, looting, or a rapid, desperate shift to bartering and survival tactics.",
  },
  {
    id: "modifier-how-unfortunate",
    name: "How Unfortunate",
    description: "Enables one random modifier that is currently not enabled, introducing an unpredictable and often conflicting element to the script.",
  },
];