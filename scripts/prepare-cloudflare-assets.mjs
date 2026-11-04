import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises';

const assets = new URL('../.open-next/assets/', import.meta.url);
const slideshow = new URL('files/slideshow.html', assets);
const imageDirectory = new URL('files/slideshow-assets/', assets);
const source = await readFile(slideshow, 'utf8');
await mkdir(imageDirectory, { recursive: true });

// Keep the self-contained source intact. Only split images in the Worker output
// so every uploaded asset stays below Cloudflare's 25 MiB per-file limit.
const images = new Map();
const html = source.replace(/data:image\/jpeg;base64,([A-Za-z0-9+/=]+)/g, (_, base64) => {
  const bytes = Buffer.from(base64, 'base64');
  const name = `${createHash('sha256').update(bytes).digest('hex')}.jpg`;
  images.set(name, bytes);
  return `./slideshow-assets/${name}`;
});

for (const [name, bytes] of images) {
  await writeFile(new URL(name, imageDirectory), bytes);
}
await writeFile(slideshow, html);

async function checkAssetSizes(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = new URL(entry.name + (entry.isDirectory() ? '/' : ''), directory);
    if (entry.isDirectory()) {
      await checkAssetSizes(path);
    } else if ((await stat(path)).size > 25 * 1024 * 1024) {
      throw new Error(`Cloudflare asset exceeds 25 MiB: ${path.pathname}`);
    }
  }
}

await checkAssetSizes(assets);
console.log(`Prepared Cloudflare assets: extracted ${images.size} slideshow images; all files are within 25 MiB.`);
