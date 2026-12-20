import { list } from '@vercel/blob';
import { readJson } from './_lib.js';

export default async function handler(req, res) {
  try {
    const { blobs } = await list({ prefix: 'approved/', limit: 500 });
    const posts = (await Promise.all(blobs.map(b => readJson(b.url).then(p => ({ ...p, ref: b.url })).catch(() => null))))
      .filter(Boolean)
      .map(({ id, img, watch, story, at, ref }) => ({ id, img, watch, story, at, ref }))
      .sort((a, b) => b.at - a.at);
    res.setHeader('Cache-Control', 'public, s-maxage=30, stale-while-revalidate=300');
    return res.status(200).json({ posts });
  } catch (e) {
    console.error('posts failed', e);
    return res.status(500).json({ error: 'Could not load the wall.' });
  }
}
