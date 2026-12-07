// Small multi-colour pixel sprites, drawn as rows of characters. '.' is transparent.
// The cat is the one who used to live in the pixel-art room (version 3 of this site).

const PALETTE: Record<string, string> = {
  p: '#e8a33d', // orange fur
  q: '#b8642a', // dark stripes
  6: '#f6eedd', // white muzzle and paws
  f: '#f08a7e', // nose
  0: '#140f1f', // eyes
  e: '#c94f4f', // heart
  h: '#f08a7e', // heart highlight
};

export const CAT_SLEEPING = [
  '..........q..q',
  '...pqpqpqpqppp',
  '..ppppppppp00p',
  '.pppppppppp66f',
  'pqppppppppp66.',
  '.qqqqqqqqqqq..',
];

export const CAT_AWAKE = [
  '......q..q',
  '......qppp',
  '......pqqp',
  '......p66f',
  '.p...pp66.',
  'p...ppp66.',
  'p..pppp66.',
  '.p.pppp66.',
  '..ppppp66.',
  '..qqqq66q.',
];

export const CAT_CURIOUS = CAT_AWAKE.map((row, i) => (i === 2 ? '......pq0p' : row));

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
  const rects = spriteRects(rows)
    .map((r) => `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="1" fill="${r.fill}"/>`)
    .join('');
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${Math.round((size * h) / w)}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" ${a11y}>${rects}</svg>`;
}

// A sprite scaled up by whole pixels onto a square background, as RGBA bytes for a PNG.
export function spriteRgba(rows: string[], scale: number, size: number, background: string): Uint8Array {
  const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const px = new Uint8Array(size * size * 4);
  const [br, bg, bb] = rgb(background);
  for (let i = 0; i < size * size; i++) px.set([br, bg, bb, 255], i * 4);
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
export function spriteRects(rows: string[], ox = 0, oy = 0): Rect[] {
  const rects: Rect[] = [];
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      if (ch === '.' || !PALETTE[ch]) {
        x++;
        continue;
      }
      let w = 1;
      while (x + w < row.length && row[x + w] === ch) w++;
      rects.push({ x: ox + x, y: oy + y, w, fill: PALETTE[ch] });
      x += w;
    }
  });
  return rects;
}
