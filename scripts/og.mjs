// Builds public/og.jpg (1200x630), the link preview image.
import sharp from 'sharp';
const W = 1200, H = 630;
const photo = await sharp('public/photos/profile-photo.jpg').rotate().resize(420, 520, { fit: 'cover', position: 'top' }).toBuffer();
const mask = Buffer.from(`<svg width="420" height="520"><path d="M0 520V210a210 210 0 0 1 420 0v310Z" fill="#fff"/></svg>`);
const arch = await sharp(photo).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
const text = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <path d="M708 590V270a215 215 0 0 1 430 0v320" fill="none" stroke="#D7393B" stroke-width="16"/>
  <text x="80" y="150" font-family="Helvetica, Arial, sans-serif" font-size="30" font-weight="600" fill="#69635d" letter-spacing="4">TAM'S SOUVENIR SHOP</text>
  <text x="80" y="270" font-family="Helvetica, Arial, sans-serif" font-size="104" font-weight="700" fill="#2B2420">Tam Mai</text>
  <text x="80" y="340" font-family="Helvetica, Arial, sans-serif" font-size="40" fill="#2B2420">Product Manager and</text>
  <text x="80" y="392" font-family="Helvetica, Arial, sans-serif" font-size="40" fill="#2B2420">Product Analyst</text>
  <text x="80" y="480" font-family="Helvetica, Arial, sans-serif" font-size="26" fill="#69635d">Micron · Quiescent · USF Honors College</text>
  <text x="80" y="518" font-family="Helvetica, Arial, sans-serif" font-size="26" fill="#69635d">VSP Vision · Elevance Health</text>
  <rect x="0" y="600" width="${W}" height="30" fill="#E8B23A"/>
</svg>`);
await sharp({ create: { width: W, height: H, channels: 3, background: '#FBF7EA' } })
  .composite([{ input: arch, left: 713, top: 75 }, { input: text, left: 0, top: 0 }])
  .jpeg({ quality: 82 })
  .toFile('public/og.jpg');
console.log('public/og.jpg');
