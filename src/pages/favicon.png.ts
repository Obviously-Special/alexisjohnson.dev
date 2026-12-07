import { CAT_FACE, spriteRgba } from '../lib/sprites';
import { encodePng } from '../lib/png';

// The site icon as a PNG, for search results. Google only uses icons that are a square
// multiple of 48 pixels, so this is 192 x 192.
export function GET() {
  const size = 192;
  const png = encodePng(size, size, spriteRgba(CAT_FACE, size / 16, size, null));
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
}
