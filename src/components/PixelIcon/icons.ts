// 16x16 pixel maps. Each character is a key into PALETTE; '.' is transparent.
export const PALETTE: Record<string, string> = {
  k: '#3b2117', w: '#fff8e3', c: '#f0d9a4', o: '#b87440', O: '#7c4526',
  y: '#edb93f', Y: '#b97d22', r: '#c9503f', R: '#8e2f2e', g: '#76ad4a',
  G: '#43733a', b: '#62abc2', B: '#2f6683', s: '#f3c596', S: '#d79a6c',
  n: '#a59a8a', N: '#6b625a', d: '#2a1a14', p: '#e98f83',
};

export const ICONS = {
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
