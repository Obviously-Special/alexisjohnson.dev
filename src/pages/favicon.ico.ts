import { CAT_FACE, spriteRgba } from '../lib/sprites';
import { encodePng } from '../lib/png';

// /favicon.ico, for anything that asks for the icon by its old default name.
// An .ico file can hold PNGs, so this is the cat's face at 16, 32 and 48 pixels.
export function GET() {
  const images = [16, 32, 48].map((size) => encodePng(size, size, spriteRgba(CAT_FACE, size / 16, size, null)));
  const header = Buffer.alloc(6 + 16 * images.length); // zeros fill the reserved fields
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach((png, i) => {
    const size = 16 * (i + 1);
    const at = 6 + 16 * i;
    header.writeUInt8(size, at);
    header.writeUInt8(size, at + 1);
    header.writeUInt16LE(1, at + 4); // colour planes
    header.writeUInt16LE(32, at + 6); // bits per pixel
    header.writeUInt32LE(png.length, at + 8);
    header.writeUInt32LE(offset, at + 12);
    offset += png.length;
  });
  const ico = Buffer.concat([header, ...images]);
  return new Response(new Uint8Array(ico), { headers: { 'Content-Type': 'image/x-icon' } });
}
