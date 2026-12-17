// Run from the repository root. Never put unencrypted inputs or links in Git.
import { createCipheriv, randomBytes } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const [slug, metadata, poster, movie] = process.argv.slice(2);
if (!movie || !/^[a-z0-9-]+$/.test(slug)) {
  throw Error('Usage: node scripts/pack-video-sample.mjs SLUG metadata.json poster.jpg movie.mp4');
}
const info = JSON.parse(readFileSync(metadata, 'utf8'));
for (const name of ['title', 'description', 'duration', 'transcript']) {
  if (!info[name] || typeof info[name] !== 'string') throw Error('Missing ' + name);
}
const header = Buffer.from(JSON.stringify(info));
const image = readFileSync(poster);
const lengths = Buffer.alloc(8);
lengths.writeUInt32BE(header.length, 0);
lengths.writeUInt32BE(image.length, 4);
const secret = randomBytes(32);
const iv = randomBytes(12);
const cipher = createCipheriv('aes-256-gcm', secret, iv);
const ciphertext = Buffer.concat([iv, cipher.update(Buffer.concat([
  lengths, header, image, readFileSync(movie)
])), cipher.final(), cipher.getAuthTag()]);
const privateDir = join(homedir(), '.config', 'lhtz-samples');
mkdirSync(privateDir, { recursive: true, mode: 0o700 });
const path = '/samples/' + slug + '/';
const link = 'https://lh.tools' + path + '#' + secret.toString('base64url');
writeFileSync(join(privateDir, slug + '.url'), link + '\n', { flag: 'wx', mode: 0o600 });
writeFileSync('.' + path + 'sample.bin', ciphertext, { flag: 'wx' });
