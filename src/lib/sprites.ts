// Pixel sprites, drawn as rows of characters. '.' is transparent.
// The cat first lived in the pixel-art room (version 3 of this site). It was redrawn in
// December 2026 at twice the detail, because the old one looked like a loaf of bread.

const PALETTE: Record<string, string> = {
  o: '#4a2a14', // outline
  p: '#e8a33d', // orange fur
  q: '#b8642a', // stripes
  6: '#f6eedd', // cream muzzle and paws
  f: '#f08a7e', // pink nose and ears
  0: '#140f1f', // eyes
  w: '#ffffff', // eye shine
  e: '#c94f4f', // heart
  h: '#f08a7e', // heart highlight
  // hats
  r: '#d64545',
  R: '#a83232',
  W: '#ffffff',
  b: '#4a7bd6',
  y: '#f2c94c',
  v: '#6b4fa0',
  V: '#4a3573',
  g: '#7dbb5a',
};

// Lying down with its head on its paws. Asleep: ears down, eyes shut.
export const CAT_ASLEEP = [
  '...............o......o...',
  '..............opo....opo..',
  '..............ofpo..opfo..',
  '.............opfpoooopfpo.',
  '.......oooooooppfppppfppo.',
  '....ooopppppppopppqpqppo..',
  '..oopqppqppqpopppppqppppo.',
  '.opppqppqppqpoppppppppppo.',
  'oppppppppppppoppoopppoopo.',
  '.ooppppppppppopppppfppppo.',
  'oppoppppppppppoppp666ppo..',
  'opppoooppppppoooppppppo...',
  '.opppppoooooopppoooooo....',
  '..oppqppqppqpp66o.........',
  '...ooopppppppppo..........',
];

// The same, awake: ears up, eyes open.
export const CAT_AWAKE = [
  '..............opo....opo..',
  '..............opo....opo..',
  '..............ofpo..opfo..',
  '.............opfpoooopfpo.',
  '.......oooooooppfppppfppo.',
  '....ooopppppppopppqpqppo..',
  '..oopqppqppqpopppppqppppo.',
  '.opppqppqppqpoppw0pppw0po.',
  'oppppppppppppopp00ppp00po.',
  '.ooppppppppppopppppfppppo.',
  'oppoppppppppppoppp666ppo..',
  'opppoooppppppoooppppppo...',
  '.opppppoooooopppoooooo....',
  '..oppqppqppqpp66o.........',
  '...ooopppppppppo..........',
];

// Awake with its eyes shut, for blinking and for being petted.
export const CAT_BLINK = CAT_AWAKE.map((row, y) => (y === 7 ? CAT_ASLEEP[7] : y === 8 ? CAT_ASLEEP[8] : row));

export const CAT_SITTING = [
  '..opo........opo....',
  '..oppo..oo..oppo....',
  '..opfpooppoopfpo....',
  '..opffppppppffpo....',
  '..opppppqqpppppo....',
  '..oppppqppqppppo....',
  '..oppppppppppppo....',
  '..oppw0ppppw0ppo....',
  '..opp00pppp00ppo....',
  '..opppppffpppppo....',
  '...oppp6666pppo.....',
  '....oppppppppo...o..',
  '....oooo66oooo..opo.',
  '...oppp6666pppo.oppo',
  '...oppp6666pppo.oppo',
  '...oqppp66pppqo.opqo',
  '...oqppppppppqo.oppo',
  '...oppppppppppo.opqo',
  '...oppppppppppoopppo',
  '....oppppppppoppppo.',
  '.....o66pp66oppppo..',
  '......oooooo.oooo...',
];

// Walking to the right: legs apart, then legs under.
export const CAT_WALK = [
  [
    'oppo.............opo...oppo',
    'oppo.............ofpoooppfo',
    'oppo.............ofppppppf.',
    'oppo.............opppppppo.',
    'oppo..oooooooooo.oppppppppo',
    'opppooppqppqppqpoppw0ppw0po',
    '.oppppppqppqppqpopp00pp00po',
    '..opppppppppppppopppppfpppo',
    '..oppppppppppppppoppp666po.',
    '..opppppppppppppppopppppo..',
    '..oppppppppppppppppooooo...',
    '..oppoopppppppoppoppo......',
    '..oppooppooooooppoppo......',
    '..o66oo66o....o66o66o......',
    '...oo..oo......oo.oo.......',
  ],
  [
    'oppo.............opo...oppo',
    'oppo.............ofpoooppfo',
    'oppo.............ofppppppf.',
    'oppo.............opppppppo.',
    'oppo..oooooooooo.oppppppppo',
    'opppooppqppqppqpoppw0ppw0po',
    '.oppppppqppqppqpopp00pp00po',
    '..opppppppppppppopppppfpppo',
    '..oppppppppppppppoppp666po.',
    '...oppppppppppppppopppppo..',
    '....oppppppppppppppooooo...',
    '....opppopppppooppppo......',
    '....opppoooooo.oppppo......',
    '....o666o......o6666o......',
    '.....ooo........oooo.......',
  ],
];

export const HATS = {
  santa: [
    '.......oo...',
    '......oWWo..',
    '.....orWWo..',
    '....orrro...',
    '...orrrRro..',
    '..orrrrRrro.',
    '.oWWWWWWWWWo',
    '.oWWWWWWWWWo',
    '..ooooooooo.',
  ],
  party: [
    '...o...',
    '..oyo..',
    '..obo..',
    '.obybo.',
    '.oybyo.',
    'obybybo',
    '.ooooo.',
  ],
  witch: [
    '........o....',
    '.......oVo...',
    '......ovvo...',
    '.....ovvvo...',
    '....ovvvvo...',
    '.oooovgvvooo.',
    'oVVVVVVVVVVVo',
    '.ooooooooooo.',
  ],
};
export type Hat = keyof typeof HATS;

// Where each hat's top-left corner goes on each pose, in sprite pixels.
export const HAT_SPOTS: Record<'lying' | 'sitting' | 'walk', Record<Hat, [number, number]>> = {
  lying: { santa: [13, -4], party: [16, -5], witch: [12, -3] },
  sitting: { santa: [3, -4], party: [5, -5], witch: [2, -3] },
  walk: { santa: [16, -4], party: [18, -5], witch: [15, -3] },
};

// The hat the cat wears on a given day, if any.
export function hatFor(date: Date): Hat | null {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  if ((month === 12 && day === 31) || (month === 1 && day === 1)) return 'party'; // New Year
  if (month === 11 && day === 18) return 'party'; // the day this site went up
  if (month === 12 && day <= 26) return 'santa';
  if (month === 10 && day >= 25) return 'witch';
  return null;
}

// The cat sleeps from 10pm to 7am, going by the visitor's clock.
export const isNight = (date: Date) => date.getHours() >= 22 || date.getHours() < 7;

// Little z's that float up from the sleeping cat: small, medium, big.
const ZZZ = [
  { x: 0, y: 0, rows: ['zzz', '.z.', 'zzz'] },
  { x: 3, y: -4, rows: ['zzz', '.z.', 'zzz'] },
  { x: 6, y: -9, rows: ['zzzz', '..z.', '.z..', 'zzzz'] },
];

// The z's as SVG, starting at (ox, oy). They're drawn in currentColor.
export function zzzMarkup(ox: number, oy: number): string {
  return ZZZ.map((z, i) => `<g class="z z${i + 1}">${spriteMarkup(z.rows, ox + z.x, oy + z.y)}</g>`).join('');
}

export const HEART = ['.e.e.', 'eheee', 'eeeee', '.eee.', '..e..'];

// The cat's face, 16 x 16: the site icon, the share image and the end of every post.
export const CAT_FACE = [
  '................',
  '................',
  '..p..........p..',
  '.pfp........pfp.',
  '.pffp......pffp.',
  '.pppppqppqppppp.',
  '.ppppppqqpppppp.',
  '.pppppppppppppp.',
  '.ppp00pppp00ppp.',
  '.ppp00pppp00ppp.',
  '.ppppp6ff6ppppp.',
  '.pppp666666pppp.',
  '..ppp666666ppp..',
  '...pppppppppp...',
  '................',
  '................',
];

// A whole sprite as an SVG string, for places that need markup rather than a component.
export function spriteSvg(rows: string[], size: number, label?: string): string {
  const w = rows[0].length;
  const h = rows.length;
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${Math.round((size * h) / w)}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" ${a11y}>${spriteMarkup(rows)}</svg>`;
}

// Just the <rect>s of a sprite, offset by (ox, oy), for building bigger SVGs.
export function spriteMarkup(rows: string[], ox = 0, oy = 0): string {
  return spriteRects(rows, ox, oy)
    .map((r) => `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="1" fill="${r.fill}"/>`)
    .join('');
}

// A sprite scaled up by whole pixels onto a square, as RGBA bytes for a PNG.
// With no background colour, the square is see-through.
export function spriteRgba(rows: string[], scale: number, size: number, background: string | null): Uint8Array {
  const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const px = new Uint8Array(size * size * 4);
  if (background) {
    const [br, bg, bb] = rgb(background);
    for (let i = 0; i < size * size; i++) px.set([br, bg, bb, 255], i * 4);
  }
  const ox = Math.floor((size - rows[0].length * scale) / 2);
  const oy = Math.floor((size - rows.length * scale) / 2);
  for (const r of spriteRects(rows)) {
    const [cr, cg, cb] = rgb(r.fill);
    for (let y = oy + r.y * scale; y < oy + (r.y + 1) * scale; y++) {
      for (let x = ox + r.x * scale; x < ox + (r.x + r.w) * scale; x++) px.set([cr, cg, cb, 255], (y * size + x) * 4);
    }
  }
  return px;
}

export type Rect = { x: number; y: number; w: number; fill: string };

// Turns sprite rows into horizontal runs of one colour, offset by (ox, oy).
// Characters missing from the palette (like the z's) get the fill 'currentColor'.
export function spriteRects(rows: string[], ox = 0, oy = 0): Rect[] {
  const rects: Rect[] = [];
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      if (ch === '.') {
        x++;
        continue;
      }
      let w = 1;
      while (x + w < row.length && row[x + w] === ch) w++;
      rects.push({ x: ox + x, y: oy + y, w, fill: PALETTE[ch] ?? 'currentColor' });
      x += w;
    }
  });
  return rects;
}
