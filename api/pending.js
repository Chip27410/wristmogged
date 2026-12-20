import { list } from '@vercel/blob';
import { isAdmin, readJson } from './_lib.js';

export default async function handler(req, res) {
  if (!process.env.ADMIN_KEY) return res.status(503).json({ error: 'ADMIN_KEY is not set in Vercel yet.' });
  if (!isAdmin(req)) return res.status(401).json({ error: 'Wrong admin key.' });
  try {
    const { blobs } = await list({ prefix: 'pending/', limit: 500 });
    const items = await Promise.all(blobs.map(async b => {
      const p = await readJson(b.url).catch(() => null);
      return p && { ...p, ref: b.url };
    }));
    return res.status(200).json({ pending: items.filter(Boolean).sort((a, b) => a.at - b.at) });
  } catch (e) {
    console.error('pending failed', e);
    return res.status(500).json({ error: 'Could not load the queue.' });
  }
}
