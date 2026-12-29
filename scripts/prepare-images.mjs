// Кадрування оригіналів клієнта (../content/images) у src/assets. Розміри й формати далі робить astro:assets.
import fs from 'node:fs';
import sharp from 'sharp';
const IN = '../content/images/', OUT = 'src/assets/';
const save = (img, f) => img.jpeg({ quality: 88, mozjpeg: true }).toFile(OUT + f);
const crop = (file, l, t, w, h) => sharp(IN + file).rotate().extract({ left: l, top: t, width: w, height: h });

// Перший екран: рука лежить горизонтально, межа відбитка ріже малюнок упоперек.
const turned = await sharp(IN + 'g01.jpg').rotate(270).toBuffer();
await save(sharp(turned).extract({ left: 0, top: 215, width: 1190, height: 530 }), 'photos/hero-wide.jpg');
await save(crop('g01.jpg', 330, 40, 560, 720), 'photos/hero-tall.jpg');

await save(crop('g05.jpg', 120, 180, 1400, 1900), 'photos/work-mask.jpg');
await save(crop('g11.jpg', 0, 0, 960, 960), 'photos/work-flow.jpg');
await save(crop('g10.jpg', 130, 210, 820, 1140), 'photos/work-kozachka.jpg');
await save(crop('g12.jpg', 130, 0, 1420, 1900), 'photos/work-tree.jpg');
await save(crop('g09.jpg', 420, 160, 1000, 1000), 'photos/work-thorns.jpg');
await save(crop('g03.jpg', 230, 680, 1200, 1270), 'photos/work-cranes.jpg');
await save(crop('d1.jpg', 260, 0, 1000, 1120), 'photos/process-draw.jpg');
await save(crop('g04.jpg', 330, 700, 1350, 1600), 'photos/process-koi.jpg');
await save(crop('v4.jpg', 60, 330, 1200, 1500), 'photos/marka-peony.jpg');
await save(crop('v8.jpg', 230, 180, 860, 1130), 'photos/boris-cossack.jpg');
await save(crop('r1a.png', 72, 107, 841, 841).resize(1080, 1080), 'photos/cover-before.jpg');
await save(crop('r1b.png', 0, 0, 1090, 1090).resize(1080, 1080), 'photos/cover-after.jpg');

for (const f of fs.readdirSync(IN).filter((x) => x.startsWith('p-')))
  await save(sharp(IN + f).resize(1000), 'masters/' + f.slice(2));

// Логотип: форма без змін, лише колір для світлого і фіолетового поля.
const { info: { width, height } } = await sharp(IN + "logo1.png").resize(480).toBuffer({ resolveWithObject: true });
const raw = await sharp(IN + 'logo1.png').resize(480).ensureAlpha().extractChannel(3).raw().toBuffer();
for (const [n, bg] of [['ink', '#1B1433'], ['paper', '#F4F1EC']])
  await sharp({ create: { width, height, channels: 3, background: bg } }).joinChannel(raw, { raw: { width, height, channels: 1 } }).png().toFile(OUT + `brand/logo-${n}.png`);
fs.mkdirSync('public', { recursive: true });
await sharp({ create: { width: 180, height: 180, channels: 3, background: '#3A1FA8' } })
  .composite([{ input: await sharp(OUT + 'brand/logo-paper.png').resize(150).toBuffer() }]).png().toFile('public/icon.png');
