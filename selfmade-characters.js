const characters = [
  {
    id: "character1",
    name: "Wartner",
    description: "Tunner's father. A kindhearted Texan man who specializes in playing the banjo. He also likes telling tales about his younger years. (he/him)",
    section: "selfmade",
  },
  {
    id: "character2",
    name: "Bnorn",
    description: "A goat-like character who is very playful, energetic, and extroverted. Although, he can be a bit much sometimes. (he/him)",
    section: "selfmade",
  },
  {
    id: "character3",
    name: "Afidie",
    description: "Clukr's niece, a remarkably shy individual who often speaks in soft whispers and avoids eye contact. Despite her extreme timidity, she possesses an admirable work ethic and an earnest desire to assist with any task, even if it pushes her out of her comfort zone. (she/her)",
    section: "selfmade",
  },
  {
    id: "character4",
    name: "The Autism Wizard",
    description: "A magical wizard with a peculiar hat who possesses the unique ability to bestow the gift of autism upon others with a flick of his wrist. He sees it as a blessing and a way to share his unique perspective. (he/him)",
    section: "selfmade",
  },
  {
    id: "character5",
    name: "Rodriguez",
    description: "A character who owns a food truck business, cooking and selling burgers. He's a very laid-back and friendly guy, and loves to chat. (he/him)",
    section: "selfmade",
  },
  {
    id: "character6",
    name: "##%##",
    description: "A silent, gaunt wendigo figure that prefers to observe from a distance. It never speaks and typically flees if approached, leaving its true nature—be it shyness or something more unsettling—ambiguous to others. (it/its)",
    section: "selfmade",
  },
  {
    id: "character7",
    name: "Oliver",
    description: "Oren's cousin. She is socially awkward and prone to stuttering significantly when nervous or excited, but finds comfort and joy in Percy's presence. (she/her)",
    section: "selfmade",
  },
  {
    id: "character8",
    name: "Percy",
    description: "A chill, laid-back jackalope-like character and Pinki's brother. He has a calm demeanor and truly cherishes his relationship with Oliver. (he/him)",
    section: "selfmade",
  },
  {
    id: "character9",
    name: "Toast",
    description: "Brud's brother, who shares a similar lack of intelligence and struggles with forming full sentences. He has an unusual fondness for getting himself as dirty as possible. (he/him)",
    section: "selfmade",
  },
  {
    id: "character10",
    name: "FB-0",
    description: "A highly lifelike prototype of Fun Bot that was ultimately discarded. She lacks a proper voice module, resulting in her speech being a jarring mix of pre-recorded, disjointed voice clips ranging in pitch and gender. She is deeply resentful and confused about her replacement, having only ever desired to bring joy, and harbors intense animosity towards Fun Bot, driven by a desire to dismantle it. (she/her)",
    section: "selfmade",
  },
  {
    id: "character11",
    name: "The Disciplinarian",
    description: "A shadowy, elusive figure that silently observes from the periphery, nearly impossible to spot. Should any character venture into forbidden zones or cross unseen boundaries, it manifests with unnerving speed, delivering a swift, non-lethal strike to render them unconscious. They awaken instantly, back in a safe, permissible area, with no memory of the encounter, only a vague sense of disorientation. (it/its)",
    section: "selfmade",
  },
  {
    id: "character12",
    name: "Goldshine",
    description: "Garnold's sister, a perpetually bubbly and effervescent character whose energy levels are off the charts. She's incredibly extroverted and radiates pure joy and enthusiasm in everything she does. Her positivity is infectious, though sometimes her boundless energy can be a bit much for others. (she/her)",
    section: "selfmade",
  },
  {
    id: "character13",
    name: "Sagacitas",
    description: "A devoted member of Jevin's cult, Sagacitas is typically quiet, speaking only in hushed whispers. He is the mastermind behind most of the cult's elaborate rituals and sacred ceremonies, having dedicated his entire life to its practices. Any criticism or negative remarks about his cult will provoke an intense, hostile reaction from him. (he/him)",
    section: "selfmade",
  },
  {
    id: "character14",
    name: "Darki",
    description: "A fervent fangirl of Black, Darki is utterly obsessed with him, to the point of furious outbursts if anyone dares to speak ill of him. Black, in turn, finds her presence extremely unsettling. (she/her)",
    section: "selfmade",
  },
  {
    id: "character15",
    name: "Outlaw",
    description: "A stoic and enigmatic sheriff, often found by Tunner's side as a steadfast 'partner in crime.' They communicate primarily through gestures and intense gazes, preferring action over words. Always armed with a trusty flintlock pistol, they are quick to draw and fearless in its use when justice (or mischief) calls. (any pronouns)",
    section: "selfmade",
  },
  {
    id: "character16",
    name: "Jeffrey",
    description: "Jeffrey is just a common, ordinary boulder. Nothing special about it, really, except for the crudely drawn smiley face on its surface. Yet, its mere presence evokes an overwhelming, uncontrollable sadness in every living being within its vicinity, causing them to burst into tears. It's not malicious, it just... is. (it/its)",
    section: "selfmade",
  },
  {
    id: "character17",
    name: "TmluZQ",
    description: "OWAKCX's cousin. She is remarkably serene and tranquil, a stark contrast to her frazzled relative. She possesses a deep and abiding love for all forms of wildlife, spending her days quietly observing creatures in their natural habitats and meticulously documenting their behaviors as a dedicated zoologist. (she/her)",
    section: "selfmade",
  },
  {
    id: "character18",
    name: "Fredrick",
    description: "A smooth, pristine marble boulder with an unmistakably furious face carved onto its surface. Despite its perpetually angry expression, its mere presence inexplicably causes every living being around it to fall deeply and uncontrollably in love with each other. It carries a silent, intense rivalry with Jeffrey, though neither can move to act on their stony 'beef.' (it/its)",
    section: "selfmade",
  },
  {
    id: "character19",
    name: "Mr. Subplot",
    description: "A mischievous and elusive trickster who delights in stirring up drama and weaving intricate, often unrelated, side narratives into the lives of others. He's the unseen hand behind many of the episode's diversions, cunningly manipulating events from the shadows. Mr. Subplot possesses an uncanny knack for escaping consequence, either by simply vanishing when things get heated or by expertly deflecting blame onto an unsuspecting character with a sly grin. (he/him)",
    section: "selfmade",
  },
  {
    id: "character20",
    name: "Ivine",
    description: "Vineria's sister, a refined and poised botanist with a deep, almost reverent, fascination for all things toxic and venomous. She meticulously cultivates a garden of deadly flora like poison ivy, nightshade, and hemlock, often speaking of their intricate beauty and potent properties in a calm, academic tone. Her formal demeanor rarely wavers, even when discussing the most lethal of plant life. (she/her)",
    section: "selfmade",
  },
];

export default characters;