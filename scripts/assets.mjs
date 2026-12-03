import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

// Keep download URLs and bytes stable, including in shallow CI checkouts.
const revision = 'fcfa5665251a75b308c607a738e644d2f986d3f1';
const notes = {
  "compsci188_ai_notes_final.pdf": "99302e112196dfdb0f1d8f841da374d06fd1f322526fe40049f722211c15fe3c",
  "compsci_c182_notes.pdf": "50c74e029e1f0e22cffdf96a39b8dca50e90ff9bba9b66a11ba5193d418c01a4",
  "dda4210_notes.pdf": "8ac6c606b47cdd9092263c81e0028f225c6e0e61968388479ede45904d25c676",
  "sta4001_notes.pdf": "f2122550ff8f573a9f508553f70a67c6b549dbdffd064d6879defc543e314693"
};

for (const [name, digest] of Object.entries(notes)) {
  const path = 'public/notes/' + name;
  let bytes;
  if (existsSync(path)) {
    bytes = readFileSync(path);
  } else {
    try {
      bytes = execFileSync('git', ['show', revision + ':' + path], {
        maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'],
      });
    } catch {
      const url = 'https://raw.githubusercontent.com/TomChen01/TomChen01.github.io/' + revision + '/' + path;
      bytes = execFileSync('curl', ['-fsSL', '--retry', '3', url], { maxBuffer: 64 * 1024 * 1024 });
    }
  }
  if (createHash('sha256').update(bytes).digest('hex') !== digest) throw Error('Unexpected PDF: ' + path);
  if (!existsSync(path)) writeFileSync(path, bytes);
}

mkdirSync('public/optimized', { recursive: true });
async function variants(file, widths, quality) {
  const name = file.replaceAll('/', '-').split('.')[0];
  for (const width of widths) {
    await sharp('public/' + file).resize(width).webp({ quality })
      .toFile('public/optimized/' + name + '-' + width + '.webp');
  }
}

await variants('dybala-avatar.jpg', [36, 72, 108], 82);
await variants('me1.jpg', [144, 180, 240, 288, 360, 480, 540, 685], 82);
for (const file of readdirSync('public/projects', { recursive: true })) {
  if (!file.endsWith('.png')) continue;
  const { width } = await sharp('public/projects/' + file).metadata();
  await variants('projects/' + file, [480, 768, 1024, width], 90);
}
