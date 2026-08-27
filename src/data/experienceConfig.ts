import type { ExperienceConfig } from '../types';

export const experienceConfig: ExperienceConfig = {
  sisterName: 'Slyra',
  brotherTitle: 'Jeet',
  title: 'THE UNBREAKABLE THREAD',
  subtitle: 'A little story of Jeet & Slyra',
  citiesTagline: 'Two cities. Two lives. Still family.',
  
  quoteIntro: {
    line1: 'Some stories begin with magic.',
    line2: 'Ours simply became magical along the way.',
  },

  letter: {
    salutation: 'A LETTER HAS ARRIVED',
    body: [
      'Dear Slyra,',
      '',
      'I thought I would write you something this year instead of simply saying Happy Raksha Bandhan.',
      '',
      "Because sometimes a simple message doesn't really say everything.",
      '',
      'I missed you.',
      '',
      'I missed having you around.',
      'I missed the random conversations.',
      'I missed the stupid little moments that somehow became memories.',
      '',
      'And honestly, I missed you.',
      '',
      'This year, the distance won.',
      '',
      "I couldn't travel to your city and sit there beside you while you tied the rakhi.",
      '',
      'So I brought you here instead.',
      '',
      "If I couldn't reach Slyra... perhaps magic could.",
      '',
      '— Jeet'
    ],
    actionButton: 'ENTER THE CASTLE →',
  },

  castleEntrance: {
    prompt: 'THE GATES OF HOGWARTS',
    hint: 'Somewhere beyond these doors is something Jeet wanted Slyra to remember.',
  },

  greatHall: {
    dialogue: 'The candles were floating. The tables were empty. And in the middle of the Great Hall, something was waiting.',
    hint: '“I\'m still your brother.”',
  },

  ceremony: {
    heading: 'THE MOMENT THAT SHOULD HAVE BEEN REAL',
    subheading: 'Slyra sat across from Jeet. For a moment, the distance between their cities disappeared.',
    holdPrompt: 'HOLD TO TIE THE RAKHI',
    tiedTitle: 'RAKHI TIED ✨',
    tiedSubtitle: 'There are some moments you wish you could keep forever. This is one of them.',
  },

  chocolates: [
    {
      id: 1,
      name: 'M–I — THE LAUGHS',
      shape: 'snitch',
      tag: '01',
      message: 'The moments that made no sense, but somehow became unforgettable.',
      unwrapped: false,
    },
    {
      id: 2,
      name: 'M–II — THE DISTANCE',
      shape: 'emerald',
      tag: '02',
      message: 'Miles changed where we were, not what you became to me.',
      unwrapped: false,
    },
    {
      id: 3,
      name: 'M–III — THE NEXT CHAPTER',
      shape: 'ruby',
      tag: '03',
      message: "For all the moments we haven't lived yet.",
      unwrapped: false,
    },
  ],

  gift: {
    intro: 'FORTESCUE\'S MAGICAL CONFECTIONS',
    subtext: '“Some memories are sweeter when you know who you shared them with.”',
    button: 'OUR STORY CONTINUES →',
  },

  memoryPages: [
    {
      id: 1,
      title: 'Chapter I — HOW IT ALL BECAME FAMILY',
      date: 'Our Beginning',
      type: 'photo',
      image: '/assets/personal/sister1.png',
      content: "There was no ceremony.\nNo magical spell.\nNo moment where someone announced that we were now brother and sister.\n\nIt just happened.\n\nSomewhere along the way, Slyra became Didi.\nAnd Didi became family.",
      quote: 'Somewhere along the way, Slyra became Didi.',
    },
    {
      id: 2,
      title: 'Chapter II — THE LITTLE THINGS',
      date: 'Memories',
      type: 'parchment',
      content: "Maybe that's what I'll remember most.\n\nNot one huge moment. But hundreds of tiny ones.\n\nThe conversations. The teasing. The arguments. The random plans.\nThe times we laughed until we forgot what we were even talking about.\n\nThose little things became our story without us even noticing.\n\n“Every tear I shed for you meant more than the words I could never say.”",
      quote: '“Every tear I shed for you meant more than the words I could never say.”',
    },
    {
      id: 3,
      title: 'Chapter III — THE CHAPTER WE HAVEN\'T WRITTEN',
      date: 'Unwritten Pages',
      type: 'promise',
      content: "There are still so many pages left.\n\nPlaces we haven't gone. Things we haven't done. Days we haven't spent together.\n\nAnd somewhere in all those unwritten pages, I keep hoping there is a day where I don't have to talk to you through a phone.\n\nA day where I can just say:\n“Finally. You're here.”\n\nI hope that day comes soon. Before life gets too busy writing the next chapters for us.",
      quote: '“Finally. You\'re here.”',
    },
  ],

  constellation: {
    title: 'JEET & SLYRA',
    lines: [
      'TWO CITIES.',
      'TWO DIFFERENT LIVES.',
      'STILL UNDER THE SAME SKY.',
      '“Sometimes I look at the distance between us and wonder how someone can feel so close, yet be so far away.”',
      '“I missed you.”',
      '“And I still hope for the day when distance becomes nothing more than a memory.”',
      'ONE DAY. ONE RANDOM PLAN.',
      '“Come on, let\'s go.”',
      '✦ AND FOR A LITTLE WHILE, THERE WILL BE NO DISTANCE BETWEEN US. ✦'
    ],
    buttonText: '✦ WISH FOR THAT DAY ✦',
    sisterGreeting: 'Happy Raksha Bandhan, Slyra. ❤️',
    closingLine: 'Until we meet again.',
  },

  wish: {
    prompt: 'MAKE A WISH',
    subPrompt: 'Slyra, don\'t wish for anything impossible. Just wish for something simple.',
    confirmation: "WISH SENT ✨\n\nA day when we meet again. No rushing. No “I have to leave soon.” No distance. Just enough time to make another memory.",
    finalBond: 'ONE THREAD. TWO CITIES. STILL FAMILY.',
  }
};
