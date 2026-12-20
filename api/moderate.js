import { put, del, head } from '@vercel/blob';
import { isAdmin, readJson } from './_lib.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  if (!process.env.ADMIN_KEY) return res.status(503).json({ error: 'ADMIN_KEY is not set in Vercel yet.' });
  if (!isAdmin(req)) return res.status(401).json({ error: 'Wrong admin key.' });
  const { ref, action } = req.body || {};
  try {
    const meta = await head(String(ref || ''));
    const isPending = meta.pathname.startsWith('pending/');
    const isApproved = meta.pathname.startsWith('approved/');
    if (!isPending && !isApproved) return res.status(400).json({ error: 'Not a post.' });
    const post = await readJson(meta.url);
    if (isApproved) {
      if (action !== 'remove') return res.status(400).json({ error: 'Unknown action.' });
      await del([meta.url, post.img]);
    } else if (action === 'approve') {
      await put(`approved/${post.id}.json`, JSON.stringify(post), { access: 'public', contentType: 'application/json', addRandomSuffix: true });
      await del(meta.url);
    } else if (action === 'reject') {
      await del([meta.url, post.img]);
    } else {
      return res.status(400).json({ error: 'Unknown action.' });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('moderate failed', e);
    return res.status(500).json({ error: 'Could not update that post.' });
  }
}
