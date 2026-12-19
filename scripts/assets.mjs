import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { closeSync, createReadStream, existsSync, mkdirSync, openSync, readdirSync, renameSync, rmSync } from 'node:fs';
import sharp from 'sharp';

// Keep download URLs and bytes stable, including in shallow CI checkouts.
const revision = 'fcfa5665251a75b308c607a738e644d2f986d3f1';
const notes = {
  "dda3020_notes_final.pdf": "dfcaa4590de326c962ace479a0cd9c2e2c9515d0b50fa60b63530429d565b54b",
  "mat3007_notes_final.pdf": "c2521edebccdd39b929d159e3579df0d27dc50dcddd0bd00bede94f335ea4254",
  "compsci188_ai_notes_final.pdf": "99302e112196dfdb0f1d8f841da374d06fd1f322526fe40049f722211c15fe3c",
  "compsci_c182_notes.pdf": "50c74e029e1f0e22cffdf96a39b8dca50e90ff9bba9b66a11ba5193d418c01a4",
  "dda4210_notes.pdf": "8ac6c606b47cdd9092263c81e0028f225c6e0e61968388479ede45904d25c676",
  "sta4001_notes.pdf": "f2122550ff8f573a9f508553f70a67c6b549dbdffd064d6879defc543e314693"
};

// Stream the handwritten notes. A single file can be nearly 50 MB.
mkdirSync('public/notes', { recursive: true });
for (const [name, digest] of Object.entries(notes)) {
  const path = 'public/notes/' + name;
  const source = existsSync(path) ? path : path + '.part';
  try {
    if (source !== path) {
      const fd = openSync(source, 'w');
      try {
        execFileSync('git', ['show', revision + ':' + path], { stdio: ['ignore', fd, 'ignore'] });
      } catch {
        const url = 'https://raw.githubusercontent.com/TomChen01/TomChen01.github.io/' + revision + '/' + path;
        execFileSync('curl', ['-fsSL', '--retry', '3', '-o', source, url]);
      } finally {
        closeSync(fd);
      }
    }
    const hash = createHash('sha256');
    for await (const chunk of createReadStream(source)) hash.update(chunk);
    if (hash.digest('hex') !== digest) throw Error('Unexpected PDF: ' + path);
    if (source !== path) renameSync(source, path);
  } finally {
    if (source !== path) rmSync(source, { force: true });
  }
}

mkdirSync('public/optimized', { recursive: true });
for (const width of [36, 72, 108]) {
  await sharp('public/dybala-avatar.jpg').resize(width).webp({ quality: 82 })
    .toFile(`public/optimized/avatar-${width}.webp`);
}
for (const width of [144, 288, 432]) {
  await sharp('public/me1.jpg').resize(width, width).webp({ quality: 64 })
    .toFile(`public/optimized/portrait-${width}.webp`);
}

for (const width of [180, 288, 576]) {
  await sharp('public/me1.jpg').resize(width, width * 5 / 4).avif({ quality: 46, effort: 6 })
    .toFile(`public/optimized/berkeley-${width}.avif`);
}

for (const file of readdirSync('public/projects', { recursive: true })) {
  if (!file.endsWith('.avif')) continue;
  const image = sharp('public/projects/' + file);
  // Preserve direct PNG links from older articles and bookmarks.
  await image.clone().png({ palette: true, quality: 84, dither: 0 })
    .toFile('public/projects/' + file.replace('.avif', '.png'));
  const name = file.replaceAll('/', '-').replace('.avif', '');
  for (const width of [480, 896]) {
    await image.clone().resize(width).avif({ quality: 51 })
      .toFile(`public/optimized/${name}-${width}.avif`);
  }
}
