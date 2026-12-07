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
