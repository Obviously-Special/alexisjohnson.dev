import { CAT_FACE, spriteRgba } from '../lib/sprites';
import { encodePng } from '../lib/png';

// The icon phones use when someone adds the site to their home screen.
export function GET() {
  const size = 180;
  const png = encodePng(size, size, spriteRgba(CAT_FACE, 10, size, '#f5f6f8'));
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
}
