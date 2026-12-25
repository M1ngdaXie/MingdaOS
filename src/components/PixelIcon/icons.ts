// Tones used by the pixel maps below
export const INK = '#111111';
export const PAPER = '#fffdf6';

// Every map is drawn in three tones: ink, paper, and the icon's own accent.
// Some characters dither the accent with ink to make a darker shade.
export const INK_KEYS = 'kd';
export const PAPER_KEYS = 'wcsS';
export const SHADE_KEYS = 'ORGN';

// 16x16 pixel maps; '.' is transparent and any other character is plain accent.
export const ICONS = {
  disk: [
    '................', '................', '.kkkkkkkkkkkkkk.', '.kwwwwwwwwwwwwk.',
    '.kwwwwwwwwwwwwk.', '.kwwyyyyyyyywwk.', '.kwwykkkkkkywwk.', '.kwwyyyyyyyywwk.',
    '.kwwwwwwwwwwwwk.', '.kwwwwwwwwwyywk.', '.kwwwwwwwwwyywk.', '.kkkkkkkkkkkkkk.',
    '..kk........kk..', '................', '................', '................',
  ],
  about: [
    '................', '....kkkkkkkk....', '...kddddddddk...', '..kddddddddddk..',
    '..kddddddddddk..', '..kddssdddssdk..', '..kdssssssssdk..', '..kssksssskssk..',
    '..kssksssskssk..', '..kspsssssspsk..', '...kssskksssk...', '....kSssssSk....',
    '...kkkSssSkkk...', '..kGggggggggGk..', '.kGggggwwggggGk.', '.kkkkkkkkkkkkkk.',
  ],
  projects: [
    '................', '................', '..kkkkkkkkkkkk..', '.kooooooooooook.',
    'kooOooooooooOook', 'kooOooooooooOook', 'kyyyyyyyyyyyyyyk', 'kYYYYYkkkkYYYYYk',
    'kkkkkkkyykkkkkkk', 'kooOookyykooOook', 'kooOoookkoooOook', 'kooOooooooooOook',
    'kOOOOOOOOOOOOOOk', 'kyyYyyyyyyyyYyyk', '.kkkkkkkkkkkkkk.', '................',
  ],
  terminal: [
    '................', '.kkkkkkkkkkkkkk.', '.kcccccccccccck.', '.kckkkkkkkkkkck.',
    '.kckddddddddkck.', '.kckdgddddddkck.', '.kckddgdddddkck.', '.kckdgddggddkck.',
    '.kckddddddddkck.', '.kckkkkkkkkkkck.', '.kccccccccrcyck.', '.kkkkkkkkkkkkkk.',
    '....kccccck.....', '..kkkkkkkkkkkk..', '..kccncncncnck..', '..kkkkkkkkkkkk..',
  ],
  links: [
    '.......kk.......', '......kook......', '..kkkkkkkkkkkk..', '..koooooooooook.',
    '..kowwowowwoook.', '..koooooooooook.', '..kkkkkkkkkkkk..', '......kook......',
    '..kkkkkkkkkkkk..', '.kcccccccccccck.', '.kccOOcOOOOccck.', '.kcccccccccccck.',
    '..kkkkkkkkkkkk..', '......kook......', '....gGkookGg....', '...GgGGGGGGgG...',
  ],
  alfred: [
    '................', '....kkkkkkkk....', '..kkwwwwwwwwkk..', '..kwwwwwwwwwwk..',
    '.kwwwwwwwwwwwwk.', '.kwwkkkwwkkkwwk.', '.kwkkrkwwkrkkwk.', '.kwwkkkwwkkkwwk.',
    '.kcwwwwkkwwwwck.', '..kccwwwwwwcck..', '...kkwkwwkwkk...', '....kwkwwkwk....',
    '..kkkkkkkkkkkk..', '..krrrkRRkrrrk..', '..krrkkrrkkrrk..', '..kkk.kkkk.kkk..',
  ],
  chengyu: [
    '................', '...kkkkkkkkkkk..', '..kwwwwwwwwwgk..', '..kwwwwrwwwwgk..',
    '..kwwwwrwwwwgk..', '..kwrrrrrrrwgk..', '..kwrwwrwwrwgk..', '..kwrwwrwwrwgk..',
    '..kwrrrrrrrwgk..', '..kwwwwrwwwwgk..', '..kwwwwrwwwwgk..', '..kwwwwrwwwwgk..',
    '..kcccccccccGk..', '..kGGGGGGGGGGk..', '...kkkkkkkkkk...', '................',
  ],
  poker: [
    '................', '....kkkkkkkkkk..', '...kwwwwwwwwkk..', '..kwwrrwwwwkck..',
    '.kwwwwwwwrkcck..', '.kkkkkkkkkcrck..', '.kwwwwwwwwkcck..', '.kwrrwwrrwkcck..',
    '.kwrrwwrrwkcrk..', '.kwwwwwwwwkcck..', '.kwwwwwwwwkcck..', '.kwrrwwrrwkrck..',
    '.kwrrwwrrwkck...', '.kwwwwwwwwkk....', '.kkkkkkkkkk.....', '................',
  ],
  trash: [
    '......kkkk......', '.....knnnnk.....', '..kkkkkkkkkkkk..', '.knnnnnnnnnnnnk.',
    '.kNNNNNNNNNNNNk.', '..kkkkkkkkkkkk..', '..knnNnnNnnNnk..', '..knnNnnNnnNnk..',
    '..knnNnnNnnNnk..', '..knnNnnNnnNnk..', '..knnNnnNnnNnk..', '..knnNnnNnnNnk..',
    '..knnNnnNnnNnk..', '..kNNNNNNNNNNk..', '...kkkkkkkkkk...', '................',
  ],
  collab: [
    '................', '..kkkkkkkkk.....', '..kwwwwwwwkk....', '..kwwwwwwwkck...',
    '..kwBBBBwwkkkk..', '..kwwwwwwwwwwk..', '..kwBBBBBBBwwk..', '..kwwwwwwwwkkkk.',
    '..kwBBBBwwkyyYk.', '..kwwwwwwkyyYk..', '..kwBBBwkyyYkk..', '..kwwwwkyyYkwk..',
    '..kwwwwksYkwwk..', '..kwwwwkkkwwwk..', '..kkkkkkkkkkkk..', '................',
  ],
  treehole: [
    '.....kkkkkk.....', '...kkggggggkk...', '..kggggGggggGk..', '.kgggggggggggGk.',
    '.kgGgggggGggGGk.', '.kggggggggggGGk.', '.kGgggGggggGGGk.', '..kGGgggGGGGGk..',
    '...kkGGGGGGkk...', '.....kooOOk.....', '.....kokkOk.....', '.....kkddkk.....',
    '.....kkddkk.....', '.....kokkOk.....', '....koooOOOk....', '...kkkkkkkkkk...',
  ],
  sprout: [
    '................', '................', '................', '................',
    '................', '..kkk......kkk..', '.kgggk....kgggk.', '.kgGggk..kggGgk.',
    '..kgGgk..kgGgk..', '...kkGk..kGkk...', '.....kGkkGk.....', '......kGGk......',
    '......kGGk......', '...kkkkGGkkkk...', '..kooOooooOook..', '..kkkkkkkkkkkk..',
  ],
  seed: [
    '................', '................', '................', '................',
    '................', '................', '................', '................',
    '......kkk.......', '.....kyyyk......', '.....kyYYk......', '......kkk.......',
    '................', '...kkkkkkkkkk...', '..kooOooooOook..', '..kkkkkkkkkkkk..',
  ],
  picture: [
    '................', '................', 'kkkkkkkkkkkkkkkk', 'kooooooooooooook',
    'kokkkkkkkkkkkkok', 'kokbbbbbbbyybkok', 'kokbwwbbbbyybkok', 'kokbbbbbbbbbbkok',
    'kokbbbgbbbbbbkok', 'kokbbgggbbgbbkok', 'kokbgggGggggbkok', 'kokgggGGGggggkok',
    'kokkkkkkkkkkkkok', 'kooooooooooooook', 'kkkkkkkkkkkkkkkk', '................',
  ],
} satisfies Record<string, string[]>;

export type IconName = keyof typeof ICONS;

/** One colour per app, shared by its icon and its title bar. */
export const ACCENTS: Record<IconName, string> = {
  disk: '#4aa8ff', about: '#ff8fb3', projects: '#ffc92e', terminal: '#5fd068',
  links: '#4aa8ff', alfred: '#b48cff', chengyu: '#ff6a5a', poker: '#ff9838',
  trash: '#b9c0c7', treehole: '#7ccb3f', collab: '#8fb8ff',
  sprout: '#7ccb3f', seed: '#ffc92e', picture: '#4aa8ff',
};
