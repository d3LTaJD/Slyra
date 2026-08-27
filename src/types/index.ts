export type SceneId =
  | 'LOADING'
  | 'INTRO'
  | 'MAGICAL_LETTER'
  | 'CASTLE_ENTRANCE'
  | 'GREAT_HALL'
  | 'RAKHI_CEREMONY'
  | 'CHOCOLATES'
  | 'MAGICAL_GIFT'
  | 'MEMORY_BOOK'
  | 'CONSTELLATION'
  | 'WISH'
  | 'FINAL_MESSAGE';

export interface ChocolateItem {
  id: number;
  name: string;
  shape: 'snitch' | 'emerald' | 'ruby';
  tag: string;
  message: string;
  unwrapped: boolean;
}

export interface MemoryPage {
  id: number;
  title: string;
  date?: string;
  type: 'photo' | 'note' | 'promise' | 'parchment';
  image?: string;
  content: string;
  quote?: string;
}

export interface ExperienceConfig {
  sisterName: string;
  brotherTitle: string;
  title: string;
  subtitle: string;
  citiesTagline: string;
  quoteIntro: {
    line1: string;
    line2: string;
  };
  letter: {
    salutation: string;
    body: string[];
    actionButton: string;
  };
  castleEntrance: {
    prompt: string;
    hint: string;
  };
  greatHall: {
    dialogue: string;
    hint: string;
  };
  ceremony: {
    heading: string;
    subheading: string;
    holdPrompt: string;
    tiedTitle: string;
    tiedSubtitle: string;
  };
  chocolates: ChocolateItem[];
  gift: {
    intro: string;
    subtext: string;
    button: string;
  };
  memoryPages: MemoryPage[];
  constellation: {
    title: string;
    lines: string[];
    buttonText?: string;
    sisterGreeting: string;
    closingLine: string;
  };
  wish: {
    prompt: string;
    subPrompt: string;
    confirmation: string;
    finalBond: string;
  };
}
