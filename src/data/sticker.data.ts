import type { PixelDrawing, StickerDrawing } from '@/types/pixel.types'

/** The crow, and one for each agent: Pepper and Lemon. */
export const stickers: readonly StickerDrawing[] = [
  {
    tilt: -7,
    colors: { k: '#1a2226', g: '#46565c', w: '#ffffff', o: '#ff5a1f' },
    rows: [
      '.......kkkk...',
      '......kkkkkk..',
      '......kkkwkkoo',
      '......kkkkkkoo',
      '.....kkkkkkk..',
      '...kkkkkkkkk..',
      '..kkggkkkkkk..',
      '.kkkkggkkkkk..',
      'kkkkkkggkkk...',
      'kkkkkkkkkk....',
      'kkk..kkkk.....',
      '......o.o.....',
      '.....oo.oo....',
    ],
  },
  {
    tilt: 6,
    colors: { r: '#e0322b', d: '#a81d22', h: '#ff8a7a', g: '#2f8f46' },
    rows: [
      '..........gg.',
      '.........gg..',
      '.......gggg..',
      '......rggggr.',
      '.....rrrrrrrr',
      '.....rhrrrrrd',
      '.....rhrrrrrd',
      '....rrhrrrrd.',
      '....rhrrrrrd.',
      '...rrrrrrrd..',
      '..rrrrrrdd...',
      'rrrrrrdd.....',
      '.rrddd.......',
    ],
  },
  {
    tilt: -5,
    colors: { y: '#ffd21f', d: '#e0a200', w: '#fff3a8', g: '#2f8f46' },
    rows: [
      '........gggg.',
      '.......gggg..',
      '......ggg....',
      '...yyyyyyy...',
      '..ywwyyyyyy..',
      '.ywwyyyyyyyy.',
      '.ywyyyyyyyyyy',
      'yyyyyyyyyyydd',
      '.yyyyyyyyyyd.',
      '.yyyyyyyyydd.',
      '..yyyyyyddd..',
      '...ddddddd...',
    ],
  },
]

/** The two ways into the home server. */
export const doorDrawings: Readonly<Record<'internet' | 'devices', PixelDrawing>> = {
  internet: {
    colors: { b: '#2f86d6', h: '#8cc7f5', d: '#1f62a8', g: '#43a85a' },
    rows: [
      '....bbbbb....',
      '..bhggbbbbb..',
      '.bhggggbbgbb.',
      '.hgggggbgggb.',
      'bhgggggbbgggb',
      'bbbgggbbbgggb',
      'bbbbggbbbbgbb',
      'bbbbgggbbbbbd',
      'bbbbggggbbbbd',
      '.bbbggggbbbd.',
      '.bbbbggbbbdd.',
      '..bbbgbbddd..',
      '....ddddd....',
    ],
  },
  devices: {
    colors: {
      k: '#46565c',
      s: '#2f86d6',
      w: '#ffffff',
      o: '#ff5a1f',
      y: '#ffd21f',
      m: '#a9b5ba',
      d: '#7d8b91',
    },
    rows: [
      '.kkkkkkkkkkkkk....',
      '.ksssssssssssk....',
      '.kswwwwssssssk....',
      '.ksssssssssskkkkkk',
      '.kswwwwwwssskooook',
      '.ksssssssssskoyyok',
      '.kswwwwwsssskooook',
      '.ksssssssssskoyyok',
      '.kkkkkkkkkkkkooook',
      'mmmmmmmmmmmmkooook',
      'ddddddddddddkkwwkk',
      '............kkkkkk',
    ],
  },
}

export const brazilFlag: PixelDrawing = {
  colors: { g: '#009c3b', y: '#ffdf00', b: '#002776', w: '#ffffff' },
  rows: [
    'gggggggggggggg',
    'ggggggyygggggg',
    'ggggyyyyyygggg',
    'ggyyyybbyyyygg',
    'gyyyywwwbyyyyg',
    'gyyyybbbwyyyyg',
    'ggyyyybbyyyygg',
    'ggggyyyyyygggg',
    'ggggggyygggggg',
    'gggggggggggggg',
  ],
}
