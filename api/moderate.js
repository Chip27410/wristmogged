import { put, del, head, list } from '@vercel/blob';
import { isAdmin, readJson } from './_lib.js';
import { igReady, publishToInstagram } from './_ig.js';

const json = { access: 'public', contentType: 'application/json', addRandomSuffix: true };

// Posts at most once per photo: an ig/<id> marker is saved after it goes out.
async function toInstagram(post) {
  if (!post.ig) return { status: 'skipped', note: 'the sender was not asked for Instagram permission' };
  if (!igReady()) return { status: 'skipped', note: 'Instagram is not connected' };
  try {
    const { blobs } = await list({ prefix: `ig/${post.id}`, limit: 1 });
    if (blobs.length) return { status: 'posted', note: 'already on Instagram' };
    const mediaId = await publishToInstagram(post);
    await put(`ig/${post.id}.json`, JSON.stringify({ id: post.id, mediaId, at: Date.now() }), json);
    return { status: 'posted' };
  } catch (e) {
    console.error('instagram post failed', post.id, e.code, e.message);
    return { status: 'failed', note: e.message };
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  if (!process.env.ADMIN_KEY) return res.status(503).json({ error: 'ADMIN_KEY is not set in Vercel yet.' });
  if (!isAdmin(req)) return res.status(401).json({ error: 'Wrong admin key.' });
  const { ref, action } = req.body || {};
  try {
    const meta = await head(String(ref || ''));
    const isPending = meta.pathname.startsWith('pending/');
    const isApproved = meta.pathname.startsWith('approved/');
    const allowed = isPending ? ['approve', 'approve-wall', 'reject'] : isApproved ? ['remove', 'instagram'] : [];
    if (!allowed.includes(action)) return res.status(400).json({ error: 'Unknown action.' });
    const post = await readJson(meta.url);
    let instagram;
    if (action === 'approve' || action === 'approve-wall') {
      await put(`approved/${post.id}.json`, JSON.stringify(post), json);
      await del(meta.url);
      if (action === 'approve') instagram = await toInstagram(post);
    } else if (action === 'instagram') {
      instagram = await toInstagram(post);
    } else {
      await del([meta.url, post.img]);
    }
    return res.status(200).json({ ok: true, instagram });
  } catch (e) {
    console.error('moderate failed', e);
    return res.status(500).json({ error: 'Could not update that post.' });
  }
}
