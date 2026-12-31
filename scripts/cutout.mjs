// Product image cleanup: removes plain studio backgrounds (white, grey, flat colour), trims the empty
// border, upscales small sources and writes a transparent WebP to public/cutouts/.
// usage: node scripts/cutout.mjs [image paths under public/ ...]   (no args: every product image in the CMS export)
// Writes public/cutouts/manifest.json: { "/img/h-ac.jpg": "/cutouts/h-ac.webp", ... }
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const pub = path.join(root, 'public');
const outDir = path.join(pub, 'cutouts');
fs.mkdirSync(outDir, { recursive: true });
const manifestFile = path.join(outDir, 'manifest.json');
const manifest = fs.existsSync(manifestFile) ? JSON.parse(fs.readFileSync(manifestFile, 'utf8')) : {};

let inputs = process.argv.slice(2);
if (!inputs.length) {
 const cmsFile = process.env.PRICEVS_CMS_DATA || path.resolve(root, '../pricevs-cms/data/cms.json');
 const cms = JSON.parse(fs.readFileSync(cmsFile, 'utf8'));
 inputs = [...new Set(Object.values(cms.documents.products).flatMap(p => [p.image, ...(p.images || [])]).filter(src => src && src.startsWith('/')))];
}

// Images whose cutout was reviewed and rejected (product colour too close to the background, or a tiny source).
const skip = new Set(fs.existsSync(path.join(root, 'scripts/cutout-skip.json')) ? JSON.parse(fs.readFileSync(path.join(root, 'scripts/cutout-skip.json'), 'utf8')) : []);
const SIZE = 640;
for (const src of inputs) {
 if (skip.has(src)) { delete manifest[src]; continue; }
 const file = path.join(pub, src);
 if (!fs.existsSync(file)) { console.log('skip (missing)', src); continue; }
 const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
 const { width: w, height: h } = info;
 const at = (x, y) => (y * w + x) * 4;
 const dist = (i, j) => Math.max(Math.abs(data[i] - data[j]), Math.abs(data[i + 1] - data[j + 1]), Math.abs(data[i + 2] - data[j + 2]));

 // Background = everything reachable from the border through small colour steps that also stays close
 // to the border's own colours (so a soft product edge does not let the fill leak inside).
 const edge = [];
 for (let x = 0; x < w; x++) edge.push(at(x, 0), at(x, h - 1));
 for (let y = 0; y < h; y++) edge.push(at(0, y), at(w - 1, y));
 const near = i => edge.some((e, k) => k % 7 === 0 && dist(i, e) < 38);
 const bg = new Uint8Array(w * h);
 const stack = [];
 for (const e of edge) { const p = e / 4; if (!bg[p]) { bg[p] = 1; stack.push(p); } }
 while (stack.length) {
  const p = stack.pop(), x = p % w, y = (p / w) | 0;
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
   const nx = x + dx, ny = y + dy;
   if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
   const q = ny * w + nx;
   if (bg[q]) continue;
   if (dist(q * 4, p * 4) < 10 && near(q * 4)) { bg[q] = 1; stack.push(q); }
  }
 }
 const share = bg.reduce((a, b) => a + b, 0) / (w * h);
 // A scene photo (fill covers almost nothing, or almost everything) is kept as it is.
 if (share < 0.08 || share > 0.92) { console.log('keep (no plain background)', src, (share * 100).toFixed(0) + '%'); delete manifest[src]; continue; }

 // Keep the product only: the largest foreground blob plus blobs at least 12% of its size (a phone's
 // camera bump, a trimmer's attachments); specks and half-cut props at the border become background.
 const label = new Int32Array(w * h).fill(-1), sizes = [];
 for (let p = 0; p < w * h; p++) {
  if (bg[p] || label[p] >= 0) continue;
  const id = sizes.length; let size = 0; const queue = [p]; label[p] = id;
  while (queue.length) {
   const c = queue.pop(); size++; const cx = c % w, cy = (c / w) | 0;
   for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    const nx = cx + dx, ny = cy + dy; if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
    const q = ny * w + nx; if (!bg[q] && label[q] < 0) { label[q] = id; queue.push(q); }
   }
  }
  sizes.push(size);
 }
 const biggest = Math.max(0, ...sizes);
 for (let p = 0; p < w * h; p++) if (!bg[p] && sizes[label[p]] < biggest * 0.12) bg[p] = 1;

 // Soft edge: pixels next to background get partial alpha.
 const out = Buffer.from(data);
 for (let p = 0; p < w * h; p++) {
  if (bg[p]) { out[p * 4 + 3] = 0; continue; }
  const x = p % w, y = (p / w) | 0;
  let n = 0;
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const q = (y + dy) * w + (x + dx); if (x + dx >= 0 && x + dx < w && y + dy >= 0 && y + dy < h && bg[q]) n++; }
  if (n) out[p * 4 + 3] = Math.round(255 * (1 - n * 0.18));
 }
 const name = path.basename(src).replace(/\.\w+$/, '') + '.webp';
 const scale = Math.max(1, SIZE / Math.max(w, h));
 await sharp(out, { raw: { width: w, height: h, channels: 4 } })
  .trim({ threshold: 1 })
  .resize({ width: Math.round(w * scale), height: Math.round(h * scale), fit: 'inside', kernel: 'lanczos3', withoutEnlargement: false })
  .sharpen({ sigma: scale > 2 ? 1.1 : 0.6 })
  .webp({ quality: 88, alphaQuality: 90 })
  .toFile(path.join(outDir, name));
 manifest[src] = '/cutouts/' + name;
 console.log('cutout', src, '→', manifest[src], (share * 100).toFixed(0) + '% background', scale > 1 ? 'upscaled x' + scale.toFixed(1) : '');
}
fs.writeFileSync(manifestFile, JSON.stringify(manifest, null, 1));
