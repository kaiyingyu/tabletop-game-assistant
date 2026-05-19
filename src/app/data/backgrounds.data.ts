export const PHB_BACKGROUNDS: any[] = [
  {
    index: 'acolyte',
    name: 'Acolyte',
    starting_proficiencies: [{ name: 'Insight' }, { name: 'Religion' }],
    feature: {
      name: 'Shelter of the Faithful',
      desc: [
        'You command the respect of those who share your faith. You and your companions can expect free healing and care at a temple of your deity, though you must provide any material components needed for spells. Those who share your religion will support you at a modest lifestyle.',
      ],
    },
    personality_traits: {
      from: {
        options: [
          { string: 'I idolize a particular hero of my faith and constantly refer to that person\'s deeds.' },
          { string: 'I can find common ground between the fiercest enemies, empathizing with them and always working toward peace.' },
          { string: 'I see omens in every event and action. The gods try to speak to us, we just need to listen.' },
          { string: 'Nothing can shake my optimistic attitude.' },
          { string: 'I quote sacred texts and proverbs in almost every situation.' },
          { string: 'I am tolerant of other faiths and respect the worship of other gods.' },
          { string: 'I\'ve enjoyed fine food and high society among my temple\'s elite. Rough living grates on me.' },
          { string: 'I\'ve spent so long in the temple that I have little experience dealing with people outside.' },
        ],
      },
    },
    ideals: {
      from: {
        options: [
          { desc: 'Tradition. The ancient traditions of worship and sacrifice must be preserved. (Lawful)' },
          { desc: 'Charity. I always try to help those in need, no matter the personal cost. (Good)' },
          { desc: 'Change. We must help bring about the changes the gods are working in the world. (Chaotic)' },
          { desc: 'Power. I hope to one day rise to the top of my faith\'s hierarchy. (Lawful)' },
          { desc: 'Faith. I trust that my deity will guide my actions. (Lawful)' },
          { desc: 'Aspiration. I seek to prove myself worthy of my god\'s favor. (Any)' },
        ],
      },
    },
    bonds: {
      from: {
        options: [
          { string: 'I would die to recover an ancient relic of my faith that was lost long ago.' },
          { string: 'I will someday get revenge on the corrupt temple hierarchy who branded me a heretic.' },
          { string: 'I owe my life to the priest who took me in when my parents died.' },
          { string: 'Everything I do is for the common people.' },
          { string: 'I will do anything to protect the temple where I served.' },
          { string: 'I seek to preserve a sacred text that my enemies consider heretical.' },
        ],
      },
    },
    flaws: {
      from: {
        options: [
          { string: 'I judge others harshly, and myself even more severely.' },
          { string: 'I put too much trust in those who wield power within my temple\'s hierarchy.' },
          { string: 'My piety sometimes leads me to blindly trust those that profess faith in my god.' },
          { string: 'I am inflexible in my thinking.' },
          { string: 'I am suspicious of strangers and expect the worst of them.' },
          { string: 'Once I pick a goal, I become obsessed with it to the detriment of everything else.' },
        ],
      },
    },
  },
  {
    index: 'charlatan',
    name: 'Charlatan',
    starting_proficiencies: [{ name: 'Deception' }, { name: 'Sleight of Hand' }],
    feature: {
      name: 'False Identity',
      desc: [
        'You have created a second identity that includes documentation, established acquaintances, and disguises that allow you to assume that persona. Additionally, you can forge documents, including official papers and personal letters, as long as you have seen an example of the kind of document or the handwriting you are trying to copy.',
      ],
    },
    personality_traits: {
      from: {
        options: [
          { string: 'I fall in and out of love easily, and am always pursuing someone.' },
          { string: 'I have a joke for every occasion, especially occasions where humor is inappropriate.' },
          { string: 'Flattery is my preferred trick for getting what I want.' },
          { string: 'I\'m a born gambler who can\'t resist the thrill of a good bet.' },
          { string: 'I lie about almost everything, even when there\'s no good reason to.' },
          { string: 'Sarcasm and insults are my weapons of choice.' },
          { string: 'I keep multiple holy symbols on me and invoke whatever deity seems most appropriate.' },
          { string: 'I pocket anything I see that might have some value.' },
        ],
      },
    },
    ideals: {
      from: {
        options: [
          { desc: 'Independence. I am a free spirit — no one tells me what to do. (Chaotic)' },
          { desc: 'Fairness. I never target people who can\'t afford to lose a little. (Lawful)' },
          { desc: 'Charity. I distribute the money I acquire to the people who really need it. (Good)' },
          { desc: 'Creativity. I never run the same con twice. (Chaotic)' },
          { desc: 'Friendship. Material goods come and go. Bonds of friendship last a lifetime. (Good)' },
          { desc: 'Aspiration. I\'m determined to make something of myself. (Any)' },
        ],
      },
    },
    bonds: {
      from: {
        options: [
          { string: 'I fleeced the wrong person and must ensure this individual never crosses paths with me or those I care about.' },
          { string: 'I owe everything to my mentor — a horrible person who\'s probably rotting in jail somewhere.' },
          { string: 'Somewhere out there, I have a child who doesn\'t know me. I\'m making the world better for them.' },
          { string: 'I come from a noble family, and one day I\'ll reclaim my lands and title from those who stole them.' },
          { string: 'A powerful person killed someone I love. Some day soon, I\'ll have my revenge.' },
          { string: 'I swindled and ruined a person who didn\'t deserve it. I seek to atone for my misdeeds.' },
        ],
      },
    },
    flaws: {
      from: {
        options: [
          { string: 'I can\'t resist a pretty face.' },
          { string: 'I\'m always in debt. I spend my ill-gotten gains on decadent luxuries faster than I bring them in.' },
          { string: 'I\'m convinced that no one could ever fool me the way I fool others.' },
          { string: 'I\'m too greedy for my own good. I can\'t resist taking a risk if there\'s money involved.' },
          { string: 'I can\'t resist swindling people who are smarter than me.' },
          { string: 'I\'ll run and preserve my own hide if the going gets tough.' },
        ],
      },
    },
  },
  {
    index: 'criminal',
    name: 'Criminal',
    starting_proficiencies: [{ name: 'Deception' }, { name: 'Stealth' }],
    feature: {
      name: 'Criminal Contact',
      desc: [
        'You have a reliable and trustworthy contact who acts as your liaison to a network of other criminals. You know how to get messages to and from your contact, even over great distances; specifically, you know the local messengers, corrupt caravan masters, and seedy sailors who can deliver messages for you.',
      ],
    },
    personality_traits: {
      from: {
        options: [
          { string: 'I always have a plan for what to do when things go wrong.' },
          { string: 'I am always calm, no matter what the situation. I never raise my voice or let my emotions control me.' },
          { string: 'The first thing I do in a new place is note the locations of everything valuable — or where such things could be hidden.' },
          { string: 'I would rather make a new friend than a new enemy.' },
          { string: 'I am incredibly slow to trust. Those who seem the fairest often have the most to hide.' },
          { string: 'I don\'t pay attention to the risks in a situation. Never tell me the odds.' },
          { string: 'The best way to get me to do something is to tell me I can\'t do it.' },
          { string: 'I blow up at the slightest insult.' },
        ],
      },
    },
    ideals: {
      from: {
        options: [
          { desc: 'Honor. I don\'t steal from others in the trade. (Lawful)' },
          { desc: 'Freedom. Chains are meant to be broken, as are those who would forge them. (Chaotic)' },
          { desc: 'Charity. I steal from the wealthy so that I can help people in need. (Good)' },
          { desc: 'Greed. I will do whatever it takes to become wealthy. (Evil)' },
          { desc: 'People. I\'m loyal to my friends, not to any ideals. (Neutral)' },
          { desc: 'Redemption. There\'s a spark of good in everyone. (Good)' },
        ],
      },
    },
    bonds: {
      from: {
        options: [
          { string: 'I\'m trying to pay off an old debt I owe to a generous benefactor.' },
          { string: 'My ill-gotten gains go to support my family.' },
          { string: 'Something important was taken from me, and I aim to steal it back.' },
          { string: 'I will become the greatest thief that ever lived.' },
          { string: 'I\'m guilty of a terrible crime. I hope I can redeem myself for it.' },
          { string: 'Someone I loved died because of a mistake I made. That will never happen again.' },
        ],
      },
    },
    flaws: {
      from: {
        options: [
          { string: 'When I see something valuable, I can\'t think about anything but how to steal it.' },
          { string: 'When faced with a choice between money and my friends, I usually choose the money.' },
          { string: 'If there\'s a plan, I\'ll forget it. If I don\'t forget it, I\'ll ignore it.' },
          { string: 'I have a "tell" that reveals when I\'m lying.' },
          { string: 'I turn tail and run when things look bad.' },
          { string: 'An innocent person is in prison for a crime that I committed. I\'m okay with that.' },
        ],
      },
    },
  },
  {
    index: 'entertainer',
    name: 'Entertainer',
    starting_proficiencies: [{ name: 'Acrobatics' }, { name: 'Performance' }],
    feature: {
      name: 'By Popular Demand',
      desc: [
        'You can always find a place to perform, usually in an inn or tavern but possibly with a circus, at a theater, or even in a noble\'s court. At such a place, you receive free lodging and food of a modest or comfortable standard (depending on the quality of the establishment), as long as you perform each night. In addition, your performance makes you something of a local figure wherever you are.',
      ],
    },
    personality_traits: {
      from: {
        options: [
          { string: 'I know a story relevant to almost every situation.' },
          { string: 'Whenever I come to a new place, I collect local rumors and spread gossip.' },
          { string: 'I\'m a hopeless romantic, always searching for that "special someone."' },
          { string: 'Nobody stays angry at me or around me for long, since I can defuse any amount of tension.' },
          { string: 'I love a good insult, even one directed at me.' },
          { string: 'I get bitter if I\'m not the center of attention.' },
          { string: 'I\'ll settle for nothing less than perfection.' },
          { string: 'I change my mood or my mind as quickly as I change key in a song.' },
        ],
      },
    },
    ideals: {
      from: {
        options: [
          { desc: 'Beauty. When I perform, I make the world better than it was. (Good)' },
          { desc: 'Tradition. The stories, legends, and songs of the past must never be forgotten. (Lawful)' },
          { desc: 'Creativity. The world is in need of new ideas and bold action. (Chaotic)' },
          { desc: 'Greed. I\'m only in it for the money and fame. (Evil)' },
          { desc: 'People. I like seeing the smiles on people\'s faces when I perform. That\'s all that matters. (Neutral)' },
          { desc: 'Honesty. Art should reflect the soul; it should come from within and reveal who we really are. (Any)' },
        ],
      },
    },
    bonds: {
      from: {
        options: [
          { string: 'My instrument is my most treasured possession, and it reminds me of someone I love.' },
          { string: 'Someone stole my precious instrument, and someday I\'ll get it back.' },
          { string: 'I want to be famous, whatever it takes.' },
          { string: 'I idolize a hero of the old tales and measure my deeds against that person\'s.' },
          { string: 'I will do anything to prove myself superior to my hated rival.' },
          { string: 'I would do anything for the other members of my old troupe.' },
        ],
      },
    },
    flaws: {
      from: {
        options: [
          { string: 'I\'ll do anything to win fame and renown.' },
          { string: 'I\'m a sucker for a pretty face.' },
          { string: 'A scandal prevents me from ever going home again. That kind of trouble seems to follow me around.' },
          { string: 'I once satirized a noble who still wants my head. It was a mistake I\'ll likely repeat.' },
          { string: 'I have trouble keeping my true feelings hidden. My sharp tongue lands me in trouble.' },
          { string: 'Despite my best efforts, I am unreliable to my friends.' },
        ],
      },
    },
  },
  {
    index: 'folk-hero',
    name: 'Folk Hero',
    starting_proficiencies: [{ name: 'Animal Handling' }, { name: 'Survival' }],
    feature: {
      name: 'Rustic Hospitality',
      desc: [
        'Since you come from the ranks of the common folk, you fit in among them with ease. You can find a place to hide, rest, or recuperate among other commoners, unless you have shown yourself to be a danger to them. They will shield you from the law or anyone else searching for you, though they will not risk their lives for you.',
      ],
    },
    personality_traits: {
      from: {
        options: [
          { string: 'I judge people by their actions, not their words.' },
          { string: 'If someone is in trouble, I\'m always ready to lend help.' },
          { string: 'When I set my mind to something, I follow through no matter what gets in my way.' },
          { string: 'I have a strong sense of fair play and always try to find the most equitable solution to arguments.' },
          { string: 'I\'m confident in my own abilities and do what I can to instill that same confidence in others.' },
          { string: 'Thinking is for other people. I prefer action.' },
          { string: 'I misuse long words in an attempt to sound smarter.' },
          { string: 'I get bored easily. When am I going to get on with my destiny?' },
        ],
      },
    },
    ideals: {
      from: {
        options: [
          { desc: 'Respect. People deserve to be treated with dignity and respect. (Good)' },
          { desc: 'Fairness. No one should get preferential treatment before the law, and no one is above the law. (Lawful)' },
          { desc: 'Freedom. Tyrants must not be allowed to oppress the people. (Chaotic)' },
          { desc: 'Might. If I become strong, I can take what I want — what I deserve. (Evil)' },
          { desc: 'Sincerity. There\'s no good in pretending to be something I\'m not. (Neutral)' },
          { desc: 'Destiny. Nothing and no one can steer me away from my higher calling. (Any)' },
        ],
      },
    },
    bonds: {
      from: {
        options: [
          { string: 'I have a family, but I have no idea where they are. One day, I hope to see them again.' },
          { string: 'I worked the land, I love the land, and I will protect the land.' },
          { string: 'A proud noble once gave me a horrible beating, and I will take my revenge on any bully I encounter.' },
          { string: 'My tools are symbols of my past life, and I carry them so that I will never forget my roots.' },
          { string: 'I protect those who cannot protect themselves.' },
          { string: 'I wish my childhood sweetheart had come with me to pursue my destiny.' },
        ],
      },
    },
    flaws: {
      from: {
        options: [
          { string: 'The tyrant who rules my land will stop at nothing to see me killed.' },
          { string: 'I\'m convinced of the significance of my destiny, and blind to my shortcomings and the risk of failure.' },
          { string: 'The people who knew me when I was young know my shameful secret, so I can never go home again.' },
          { string: 'I have a weakness for the vices of the city, especially hard drink.' },
          { string: 'Secretly, I believe that things would be better if I were a tyrant lording over the land.' },
          { string: 'I have trouble trusting in my allies.' },
        ],
      },
    },
  },
  {
    index: 'guild-artisan',
    name: 'Guild Artisan',
    starting_proficiencies: [{ name: 'Insight' }, { name: 'Persuasion' }],
    feature: {
      name: 'Guild Membership',
      desc: [
        'As an established and respected member of a guild, you can rely on certain benefits that membership provides. Your fellow guild members will provide you with lodging and food if necessary, and pay for your funeral if needed. In some cities and towns, a guildhall offers a central place to meet other members of your profession. Guilds often wield tremendous political power.',
      ],
    },
    personality_traits: {
      from: {
        options: [
          { string: 'I believe that anything worth doing is worth doing right. I\'m a perfectionist.' },
          { string: 'I\'m a snob who looks down on those who can\'t appreciate fine craftsmanship.' },
          { string: 'I always want to know how things work and what makes people tick.' },
          { string: 'I\'m full of witty aphorisms and have a proverb for every occasion.' },
          { string: 'I\'m rude to people who slack off or do a poor job.' },
          { string: 'I like to talk at length about my profession.' },
          { string: 'I don\'t part with my money easily and will haggle tirelessly to get the best deal.' },
          { string: 'I\'m well known for my work, and I want to make sure everyone appreciates it.' },
        ],
      },
    },
    ideals: {
      from: {
        options: [
          { desc: 'Community. It is the duty of all civilized people to strengthen the bonds of community. (Lawful)' },
          { desc: 'Generosity. My talents were given to me so that I could use them to benefit the world. (Good)' },
          { desc: 'Freedom. Everyone should be free to pursue his or her own livelihood. (Chaotic)' },
          { desc: 'Greed. I\'m only in it for the money. (Evil)' },
          { desc: 'People. I\'m committed to the people I care about, not to ideals. (Neutral)' },
          { desc: 'Aspiration. I work hard to be the best there is at my craft. (Any)' },
        ],
      },
    },
    bonds: {
      from: {
        options: [
          { string: 'The workshop where I learned my trade is the most important place in the world to me.' },
          { string: 'I created a great work for someone, and then found them unworthy to receive it. I\'m still looking for someone worthy.' },
          { string: 'I owe my guild a great debt for forging me into the person I am today.' },
          { string: 'I pursue wealth to secure someone\'s love.' },
          { string: 'One day I will return to my guild and prove that I am the greatest artisan of them all.' },
          { string: 'I will get revenge on the evil forces that destroyed my place of business and ruined my livelihood.' },
        ],
      },
    },
    flaws: {
      from: {
        options: [
          { string: 'I\'ll do anything to get my hands on something rare or priceless.' },
          { string: 'I\'m quick to assume that someone is trying to cheat me.' },
          { string: 'No one must ever learn that I once stole money from guild coffers.' },
          { string: 'I\'m never satisfied with what I have — I always want more.' },
          { string: 'I would kill to acquire a famous work of art.' },
          { string: 'I\'m horribly jealous of anyone who can outshine my handiwork.' },
        ],
      },
    },
  },
  {
    index: 'hermit',
    name: 'Hermit',
    starting_proficiencies: [{ name: 'Medicine' }, { name: 'Religion' }],
    feature: {
      name: 'Discovery',
      desc: [
        'The quiet seclusion of your extended hermitage gave you access to a unique and powerful discovery. The exact nature of this revelation depends on the nature of your seclusion. It might be a great truth about the cosmos, the deities, the powerful beings of the outer planes, or the forces of nature.',
      ],
    },
    personality_traits: {
      from: {
        options: [
          { string: 'I\'ve been isolated for so long that I rarely speak, preferring gestures and the occasional grunt.' },
          { string: 'I am utterly serene, even in the face of disaster.' },
          { string: 'The leader of my community had something wise to say on every topic, and I am eager to share that wisdom.' },
          { string: 'I feel tremendous empathy for all who suffer.' },
          { string: 'I\'m oblivious to etiquette and social expectations.' },
          { string: 'I connect everything that happens to me to a grand, cosmic plan.' },
          { string: 'I often get lost in my own thoughts and contemplation, becoming oblivious to my surroundings.' },
          { string: 'I am working on a grand philosophical theory and love sharing my ideas.' },
        ],
      },
    },
    ideals: {
      from: {
        options: [
          { desc: 'Greater Good. My gifts are meant to be shared with all, not used for my own benefit. (Good)' },
          { desc: 'Logic. Emotions must not cloud our logical thinking. (Lawful)' },
          { desc: 'Free Thinking. Inquiry and curiosity are the pillars of progress. (Chaotic)' },
          { desc: 'Power. Solitude and contemplation are paths toward mystical or magical power. (Evil)' },
          { desc: 'Live and Let Live. Meddling in the affairs of others only causes trouble. (Neutral)' },
          { desc: 'Self-Knowledge. If you know yourself, there\'s nothing left to know. (Any)' },
        ],
      },
    },
    bonds: {
      from: {
        options: [
          { string: 'Nothing is more important than the other members of my hermitage, order, or association.' },
          { string: 'I entered seclusion to hide from the ones who might still be hunting me. I must someday confront them.' },
          { string: 'I\'m still seeking the enlightenment I pursued in my seclusion, and it still eludes me.' },
          { string: 'I entered seclusion because I loved someone I could not have.' },
          { string: 'Should my discovery come to light, it could bring ruin to the world.' },
          { string: 'My isolation gave me great insight into a great evil that only I can destroy.' },
        ],
      },
    },
    flaws: {
      from: {
        options: [
          { string: 'Now that I\'ve returned to the world, I enjoy its delights a little too much.' },
          { string: 'I harbor dark, bloodthirsty thoughts that my isolation and meditation failed to quell.' },
          { string: 'I am dogmatic in my thoughts and philosophy.' },
          { string: 'I let my need for isolation and contemplation take precedence over my friends.' },
          { string: 'I\'d risk too much to uncover a lost bit of knowledge.' },
          { string: 'I like keeping secrets and won\'t share them with anyone.' },
        ],
      },
    },
  },
  {
    index: 'noble',
    name: 'Noble',
    starting_proficiencies: [{ name: 'History' }, { name: 'Persuasion' }],
    feature: {
      name: 'Position of Privilege',
      desc: [
        'Thanks to your noble birth, people are inclined to think the best of you. You are welcome in high society, and people assume you have the right to be wherever you are. The common folk make every effort to accommodate you and avoid your displeasure, and other people of high birth treat you as a member of the same social sphere.',
      ],
    },
    personality_traits: {
      from: {
        options: [
          { string: 'My eloquent flattery makes everyone I talk to feel like the most wonderful and important person in the world.' },
          { string: 'The common folk love me for my kindness and generosity.' },
          { string: 'No one could doubt by looking at my regal bearing that I am a cut above the unwashed masses.' },
          { string: 'I take great pains to always look my best and follow the latest fashions.' },
          { string: 'I don\'t like to get my hands dirty, and I won\'t be caught dead in unsuitable accommodations.' },
          { string: 'Despite my noble birth, I do not place myself above other folk. We all have the same blood.' },
          { string: 'My favor, once lost, is lost forever.' },
          { string: 'If you do me an injury, I will crush you, ruin your name, and salt your fields.' },
        ],
      },
    },
    ideals: {
      from: {
        options: [
          { desc: 'Respect. All people regardless of station deserve to be treated with dignity. (Good)' },
          { desc: 'Responsibility. It is my duty to respect the authority of those above me, just as those below me must respect mine. (Lawful)' },
          { desc: 'Independence. I must prove that I can handle myself without the coddling of my family. (Chaotic)' },
          { desc: 'Power. If I can attain more power, no one will tell me what to do. (Evil)' },
          { desc: 'Family. Blood runs thicker than water. (Any)' },
          { desc: 'Noble Obligation. It is my duty to protect and care for the people beneath me. (Good)' },
        ],
      },
    },
    bonds: {
      from: {
        options: [
          { string: 'I will face any challenge to win the approval of my family.' },
          { string: 'My house\'s alliance with another noble family must be sustained at all costs.' },
          { string: 'Nothing is more important than the other members of my family.' },
          { string: 'I am in love with the heir of a family that my family despises.' },
          { string: 'My loyalty to my sovereign is unwavering.' },
          { string: 'The common folk must see me as a hero of the people.' },
        ],
      },
    },
    flaws: {
      from: {
        options: [
          { string: 'I secretly believe that everyone is beneath me.' },
          { string: 'I hide a truly scandalous secret that could ruin my family forever.' },
          { string: 'I too often hear veiled insults in every word addressed to me, and I\'m quick to anger.' },
          { string: 'I have an insatiable desire for carnal pleasures.' },
          { string: 'In fact, the world does revolve around me.' },
          { string: 'By my words and actions, I often bring shame to my family.' },
        ],
      },
    },
  },
  {
    index: 'outlander',
    name: 'Outlander',
    starting_proficiencies: [{ name: 'Athletics' }, { name: 'Survival' }],
    feature: {
      name: 'Wanderer',
      desc: [
        'You have an excellent memory for maps and geography, and you can always recall the general layout of terrain, settlements, and other features around you. In addition, you can find food and fresh water for yourself and up to five other people each day, provided that the land offers berries, small game, water, and so forth.',
      ],
    },
    personality_traits: {
      from: {
        options: [
          { string: 'I\'m driven by a wanderlust that led me away from home.' },
          { string: 'I watch over my friends as if they were a litter of newborn pups.' },
          { string: 'I once ran twenty-five miles without stopping to warn my clan of an approaching horde. I\'d do it again.' },
          { string: 'I have a lesson for every situation, drawn from observing nature.' },
          { string: 'I place no stock in wealthy or well-mannered folk. Money and manners won\'t save you from a hungry owlbear.' },
          { string: 'I\'m always picking things up, absently fiddling with them, and sometimes accidentally breaking them.' },
          { string: 'I feel far more comfortable around animals than people.' },
          { string: 'I was, in fact, raised by wolves.' },
        ],
      },
    },
    ideals: {
      from: {
        options: [
          { desc: 'Change. Life is like the seasons, in constant change, and we must change with it. (Chaotic)' },
          { desc: 'Greater Good. It is each person\'s responsibility to make the most happiness for the whole tribe. (Good)' },
          { desc: 'Honor. If I dishonor myself, I dishonor my whole clan. (Lawful)' },
          { desc: 'Might. The strongest are meant to rule. (Evil)' },
          { desc: 'Nature. The natural world is more important than all the constructs of civilization. (Neutral)' },
          { desc: 'Glory. I must earn glory in battle, for myself and my clan. (Any)' },
        ],
      },
    },
    bonds: {
      from: {
        options: [
          { string: 'My family, clan, or tribe is the most important thing in my life, even when they are far from me.' },
          { string: 'An injury to the unspoiled wilderness of my home is an injury to me.' },
          { string: 'I will bring terrible wrath down on the evildoers who destroyed my homeland.' },
          { string: 'I am the last of my tribe, and it is up to me to ensure their names enter legend.' },
          { string: 'I suffer awful visions of a coming disaster and will do anything to prevent it.' },
          { string: 'It is my duty to provide children to sustain my tribe.' },
        ],
      },
    },
    flaws: {
      from: {
        options: [
          { string: 'I am too enamored of ale, wine, and other intoxicants.' },
          { string: 'There\'s no room for caution in a life lived to the fullest.' },
          { string: 'I remember every insult I\'ve received and nurse a silent resentment toward anyone who\'s ever wronged me.' },
          { string: 'I am slow to trust members of other races, tribes, and societies.' },
          { string: 'Violence is my answer to almost any challenge.' },
          { string: 'Don\'t expect me to save those who can\'t save themselves. It is nature\'s way that the strong thrive and the weak perish.' },
        ],
      },
    },
  },
  {
    index: 'sage',
    name: 'Sage',
    starting_proficiencies: [{ name: 'Arcana' }, { name: 'History' }],
    feature: {
      name: 'Researcher',
      desc: [
        'When you attempt to learn or recall a piece of lore, if you do not know that information, you often know where and from whom you can obtain it. Usually, this information comes from a library, scriptorium, university, or a sage or other learned person or creature. Your DM might rule that the knowledge you seek is secreted away in an almost inaccessible place.',
      ],
    },
    personality_traits: {
      from: {
        options: [
          { string: 'I use polysyllabic words that convey the impression of great erudition.' },
          { string: 'I\'ve read every book in the world\'s greatest libraries — or I like to boast that I have.' },
          { string: 'I\'m used to helping out those who aren\'t as smart as I am, and I patiently explain anything to others.' },
          { string: 'There\'s nothing I like more than a good mystery.' },
          { string: 'I\'m willing to listen to every side of an argument before I make my own judgment.' },
          { string: 'I speak slowly when talking to idiots, which is almost everyone compared to me.' },
          { string: 'I am horribly, horribly awkward in social situations.' },
          { string: 'I\'m convinced that people are always trying to steal my secrets.' },
        ],
      },
    },
    ideals: {
      from: {
        options: [
          { desc: 'Knowledge. The path to power and self-improvement is through knowledge. (Neutral)' },
          { desc: 'Beauty. What is beautiful points us beyond itself toward what is true. (Good)' },
          { desc: 'Logic. Emotions must not cloud our logical thinking. (Lawful)' },
          { desc: 'No Limits. Nothing should fetter the infinite possibility inherent in all existence. (Chaotic)' },
          { desc: 'Power. Knowledge is the path to power and domination. (Evil)' },
          { desc: 'Self-Improvement. The goal of a lifetime of study is the betterment of oneself. (Any)' },
        ],
      },
    },
    bonds: {
      from: {
        options: [
          { string: 'It is my duty to protect my students.' },
          { string: 'I have an ancient text that holds terrible secrets that must not fall into the wrong hands.' },
          { string: 'I work to preserve a library, university, scriptorium, or monastery.' },
          { string: 'My life\'s work is a series of tomes related to a specific field of lore.' },
          { string: 'I\'ve been searching my whole life for the answer to a certain question.' },
          { string: 'I sold my soul for knowledge. I hope to do great deeds and win it back.' },
        ],
      },
    },
    flaws: {
      from: {
        options: [
          { string: 'I am easily distracted by the promise of information.' },
          { string: 'Most people scream and run when they see a demon. I stop and take notes on its anatomy.' },
          { string: 'Unlocking an ancient mystery is worth the price of a civilization.' },
          { string: 'I overlook obvious solutions in favor of complicated ones.' },
          { string: 'I speak without really thinking through my words, invariably insulting others.' },
          { string: 'I can\'t keep a secret to save my life, or anyone else\'s.' },
        ],
      },
    },
  },
  {
    index: 'sailor',
    name: 'Sailor',
    starting_proficiencies: [{ name: 'Athletics' }, { name: 'Perception' }],
    feature: {
      name: "Ship's Passage",
      desc: [
        "When you need to, you can secure free passage on a sailing ship for yourself and your adventuring companions. You might sail on the ship you served on, or another ship you have good relations with. Because you're calling in a favor, you can't be certain of a schedule or route that will meet your every need. Your Dungeon Master will determine how long it takes to get where you need to go.",
      ],
    },
    personality_traits: {
      from: {
        options: [
          { string: 'My friends know they can rely on me, no matter what.' },
          { string: 'I work hard so that I can play hard when the work is done.' },
          { string: 'I enjoy sailing into new ports and making new friends over a flagon of ale.' },
          { string: 'I stretch the truth for the sake of a good story.' },
          { string: 'To me, a tavern brawl is a nice way to get to know a new city.' },
          { string: 'I never pass up a friendly wager.' },
          { string: 'My language is as foul as an otyugh nest.' },
          { string: 'I like a job well done, especially if I can convince someone else to do it.' },
        ],
      },
    },
    ideals: {
      from: {
        options: [
          { desc: 'Respect. The thing that keeps a ship together is mutual respect between captain and crew. (Good)' },
          { desc: 'Fairness. We all do the work, so we all share in the rewards. (Lawful)' },
          { desc: 'Freedom. The sea is freedom — the freedom to go anywhere and do anything. (Chaotic)' },
          { desc: 'Mastery. I\'m a predator, and the other ships on the sea are my prey. (Evil)' },
          { desc: 'People. I\'m committed to my crewmates, not to ideals. (Neutral)' },
          { desc: 'Aspiration. Someday I\'ll own my own ship and chart my own destiny. (Any)' },
        ],
      },
    },
    bonds: {
      from: {
        options: [
          { string: 'I\'m loyal to my captain first, everything else second.' },
          { string: 'The ship is most important — crewmates and captains come and go.' },
          { string: 'I\'ll always remember my first ship.' },
          { string: 'In a harbor town, I have a paramour whose eyes nearly stole me from the sea.' },
          { string: 'I was cheated out of my fair share of the profits, and I want to get my due.' },
          { string: 'Pirates murdered my captain and crewmates, plundered our ship, and left me to die. Vengeance will be mine.' },
        ],
      },
    },
    flaws: {
      from: {
        options: [
          { string: 'I follow orders, even if I think they\'re wrong.' },
          { string: 'I\'ll say anything to avoid having to do extra work.' },
          { string: 'Once someone questions my courage, I never back down no matter how dangerous the situation.' },
          { string: 'Once I start drinking, it\'s hard for me to stop.' },
          { string: 'I can\'t help but pocket loose coins and other trinkets I come across.' },
          { string: 'My pride will probably lead to my destruction.' },
        ],
      },
    },
  },
  {
    index: 'soldier',
    name: 'Soldier',
    starting_proficiencies: [{ name: 'Athletics' }, { name: 'Intimidation' }],
    feature: {
      name: 'Military Rank',
      desc: [
        'You have a military rank from your career as a soldier. Soldiers loyal to your former military organization still recognize your authority and influence, and they defer to you if they are of a lower rank. You can invoke your rank to exert influence over other soldiers and requisition simple equipment or horses for temporary use.',
      ],
    },
    personality_traits: {
      from: {
        options: [
          { string: 'I\'m always polite and respectful.' },
          { string: 'I\'m haunted by memories of war. I dream of the dead.' },
          { string: 'I\'ve lost too many friends, and I\'m slow to make new ones.' },
          { string: 'I\'m full of inspiring and cautionary tales from my military experience relevant to almost every combat situation.' },
          { string: 'I can stare down a hell hound without flinching.' },
          { string: 'I enjoy being strong and like breaking things.' },
          { string: 'I have a crude sense of humor.' },
          { string: 'I face problems head-on. A simple, direct solution is the best path to success.' },
        ],
      },
    },
    ideals: {
      from: {
        options: [
          { desc: 'Greater Good. Our lot is to lay down our lives in defense of others. (Good)' },
          { desc: 'Responsibility. I do what I must and obey just authority. (Lawful)' },
          { desc: 'Independence. When people follow orders blindly, they embrace a kind of tyranny. (Chaotic)' },
          { desc: 'Might. In life as in war, the stronger force wins. (Evil)' },
          { desc: 'Live and Let Live. Ideals aren\'t worth killing over or going to war for. (Neutral)' },
          { desc: 'Nation. My city, nation, or people are all that matter. (Any)' },
        ],
      },
    },
    bonds: {
      from: {
        options: [
          { string: 'I would still lay down my life for the people I served with.' },
          { string: 'Someone saved my life on the battlefield. To this day, I will never leave a friend behind.' },
          { string: 'My honor is my life.' },
          { string: 'I\'ll never forget the crushing defeat my company suffered or the enemies who dealt it.' },
          { string: 'Those who fight beside me are those worth dying for.' },
          { string: 'I fight for those who cannot fight for themselves.' },
        ],
      },
    },
    flaws: {
      from: {
        options: [
          { string: 'The monstrous enemy we faced in battle still leaves me quivering with fear.' },
          { string: 'I have little respect for anyone who is not a proven warrior.' },
          { string: 'I made a terrible mistake in battle that cost many lives — and I would do anything to keep that mistake secret.' },
          { string: 'My hatred of my enemies is blinding and unreasoning.' },
          { string: 'I obey the law, even if the law causes misery.' },
          { string: 'I\'d rather eat my armor than admit when I\'m wrong.' },
        ],
      },
    },
  },
  {
    index: 'urchin',
    name: 'Urchin',
    starting_proficiencies: [{ name: 'Sleight of Hand' }, { name: 'Stealth' }],
    feature: {
      name: 'City Secrets',
      desc: [
        'You know the secret patterns and flow to cities and can find passages through the urban sprawl that others would miss. When you are not in combat, you (and companions you lead) can travel between any two locations in the city twice as fast as your speed would normally allow.',
      ],
    },
    personality_traits: {
      from: {
        options: [
          { string: 'I hide scraps of food and trinkets away in my pockets.' },
          { string: 'I ask a lot of questions.' },
          { string: 'I like to squeeze into small places where no one else can get to me.' },
          { string: 'I sleep with my back to a wall or tree, with everything I own wrapped in a bundle in my arms.' },
          { string: 'I eat like a pig and have bad manners.' },
          { string: 'I think anyone who\'s nice to me is hiding evil intent.' },
          { string: 'I don\'t like to bathe.' },
          { string: 'I bluntly say what other people are hinting at or hiding.' },
        ],
      },
    },
    ideals: {
      from: {
        options: [
          { desc: 'Respect. All people, rich or poor, deserve respect. (Good)' },
          { desc: 'Community. We have to take care of each other, because no one else is going to do it. (Lawful)' },
          { desc: 'Change. The low are lifted up, and the high and mighty are brought down. Change is the nature of things. (Chaotic)' },
          { desc: 'Retribution. The rich need to be shown what life and death are like in the gutters. (Evil)' },
          { desc: 'People. I help the people who help me — that\'s what keeps us alive. (Neutral)' },
          { desc: 'Aspiration. I\'m going to prove that I\'m worthy of a better life. (Any)' },
        ],
      },
    },
    bonds: {
      from: {
        options: [
          { string: 'My town or city is my home, and I\'ll fight to defend it.' },
          { string: 'I sponsor an orphanage to keep others from enduring what I was forced to endure.' },
          { string: 'I owe my survival to another urchin who taught me to live on the streets.' },
          { string: 'I owe a debt I can never repay to the person who took pity on me.' },
          { string: 'I escaped my life of poverty by robbing an important person, and I\'m wanted for it.' },
          { string: 'No one else should have to suffer the way I did.' },
        ],
      },
    },
    flaws: {
      from: {
        options: [
          { string: 'If I\'m outnumbered, I will run away from a fight.' },
          { string: 'Gold seems like a lot of money to me, and I\'ll do just about anything for more of it.' },
          { string: 'I will never fully trust anyone other than myself.' },
          { string: 'I\'d rather kill someone in their sleep than fight fair.' },
          { string: 'It\'s not stealing if I need it more than someone else.' },
          { string: 'People who can\'t take care of themselves get what they deserve.' },
        ],
      },
    },
  },
];
