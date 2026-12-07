import { CAT_FACE, spriteRgba } from '../lib/sprites';
import { encodePng } from '../lib/png';

// The picture that shows next to a link to this site in Discord, iMessage and so on.
export function GET() {
  const size = 512;
  const png = encodePng(size, size, spriteRgba(CAT_FACE, 24, size, '#f5f6f8'));
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
}
