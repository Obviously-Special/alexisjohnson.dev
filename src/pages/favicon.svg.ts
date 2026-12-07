import { CAT_FACE, spriteSvg } from '../lib/sprites';

// The site icon is the cat's face, drawn from the same sprite as everywhere else.
export function GET() {
  return new Response(spriteSvg(CAT_FACE, 16), { headers: { 'Content-Type': 'image/svg+xml' } });
}
