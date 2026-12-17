// Regenerates the 1200x630 social images in public/og.
// Usage: npm run og -- --only=invitation,event (omit --only to generate all).
// Uses local assets and SVG typography; no browser or running server is required.
const sharp = require('sharp');
const items = [
  { file: 'global', eyebrow: 'Global Access Ecosystem', title: 'Bridging Worlds.', accentLine: 'Expanding Access.', img: 'hero-horizon', accent: '#C7A66D' },
  { file: 'invitation', eyebrow: 'GLOBAL Invitational', title: 'Access Begins', accentLine: 'With Connection.', img: 'briggs-clubhouse', accent: '#C7A66D' },
  { file: 'event', eyebrow: 'San Antonio · February 2027', title: 'GLOBAL Invitational', accentLine: 'Real relationships.', img: 'briggs-aerial', accent: '#C7A66D' },
  { file: 'south', eyebrow: 'Global South Access · GSA', title: 'Connecting Markets.', accentLine: 'Unlocking Potential.', img: 'andes-city', accent: '#7FA894' },
  { file: 'digital', eyebrow: 'Global Digital Access · GDA', title: 'Physical Value.', accentLine: 'Digital Infrastructure.', img: 'grid', accent: '#86A9CB' },
  { file: 'capital', eyebrow: 'Global Capital Network · GCN', title: 'Where Capital', accentLine: 'Relationships Begin.', img: 'towers', accent: '#B9C0CC' },
  { file: 'forum', eyebrow: 'Global Forum', title: 'Ideas That', accentLine: 'Cross Borders.', img: 'library', accent: '#D9A595' },
];
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
(async () => {
  const only = process.argv.find(arg => arg.startsWith('--only='))?.slice(7).split(',');
  const logo = await sharp('public/images/global-access-lockup.png').resize({ width: 190 }).toBuffer();
  for (const item of items.filter(item => !only || only.includes(item.file))) {
    const photo = await sharp('public/images/' + item.img + '.webp').resize(1200, 630, {fit:'cover'}).toBuffer();
    const overlay = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="shade"><stop offset="0" stop-color="#101e30"/><stop offset="0.55" stop-color="#101e30" stop-opacity=".88"/><stop offset="1" stop-color="#101e30" stop-opacity=".25"/></linearGradient></defs><rect width="1200" height="630" fill="url(#shade)"/><text x="72" y="260" font-family="Arial,sans-serif" font-size="16" letter-spacing="3" fill="${item.accent}">${escape(item.eyebrow.toUpperCase())}</text><text x="72" y="365" font-family="Arial,sans-serif" font-size="68" fill="white">${escape(item.title)}</text><text x="72" y="448" font-family="Georgia,serif" font-style="italic" font-size="68" fill="${item.accent}">${escape(item.accentLine)}</text><text x="72" y="575" font-family="Arial,sans-serif" font-size="18" fill="#d4d9dd">globalaccess.live</text></svg>`);
    await sharp(photo).composite([{input:overlay},{input:logo,left:72,top:50}]).jpeg({quality:86}).toFile('public/og/'+item.file+'.jpg');
    console.log('Generated '+item.file);
  }
})().catch(error => { console.error(error); process.exitCode=1; });
