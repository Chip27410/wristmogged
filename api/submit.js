import { put, list } from '@vercel/blob';
import { clean, newId } from './_lib.js';

const MAX_BYTES = 3 * 1024 * 1024;
const MAX_PENDING = 300;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  const b = req.body || {};
  if (b.website) return res.status(200).json({ ok: true }); // honeypot: bots fill this
  if (b.ok !== true) return res.status(400).json({ error: 'Please confirm the photo rules.' });

  const watch = clean(b.watch, 60);
  const story = clean(b.story, 240);
  if (!watch) return res.status(400).json({ error: 'Give your mog a title.' });

  let img;
  try { img = Buffer.from(String(b.image || ''), 'base64'); } catch { img = null; }
  if (!img || img.length < 1000) return res.status(400).json({ error: 'Add a photo.' });
  if (img.length > MAX_BYTES) return res.status(413).json({ error: 'That photo is too big.' });
  if (!(img[0] === 0xff && img[1] === 0xd8 && img[2] === 0xff)) return res.status(400).json({ error: 'Photo must be a JPEG.' });

  try {
    const { blobs } = await list({ prefix: 'pending/', limit: MAX_PENDING });
    if (blobs.length >= MAX_PENDING) return res.status(429).json({ error: 'The queue is full. Try again later.' });

    const id = newId();
    const photo = await put(`img/${id}.jpg`, img, { access: 'public', contentType: 'image/jpeg', addRandomSuffix: true });
    const post = { id, img: photo.url, watch, story, ig: b.ig === true, at: Date.now() }; // ig: sender agreed to Instagram
    await put(`pending/${id}.json`, JSON.stringify(post), { access: 'public', contentType: 'application/json', addRandomSuffix: true });
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('submit failed', e);
    return res.status(500).json({ error: 'Could not save your post. Try again.' });
  }
}
