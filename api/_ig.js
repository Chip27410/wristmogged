// Posts approved photos to @wristmogging with Meta's Instagram API.
// Needs the IG_TOKEN env var (Meta app "Mog Poster", system-user token).
const GRAPH = 'https://graph.facebook.com/v25.0';
const IG_ID = process.env.IG_ID || '17841461729897794';
const wait = ms => new Promise(r => setTimeout(r, ms));

export const igReady = () => Boolean((process.env.IG_TOKEN || '').trim());

export async function graph(path, params, method = 'GET') {
  const url = new URL(`${GRAPH}/${path}`);
  const init = { method, headers: { Authorization: `Bearer ${process.env.IG_TOKEN.trim()}` }, signal: AbortSignal.timeout(20000) };
  if (method === 'POST') init.body = new URLSearchParams(params);
  else for (const [k, v] of Object.entries(params || {})) url.searchParams.set(k, v);
  const r = await fetch(url, init);
  const d = await r.json().catch(() => ({}));
  if (!r.ok || d.error) {
    const e = new Error(d.error?.error_user_msg || d.error?.message || `Instagram answered ${r.status}`);
    e.code = d.error?.code || r.status;
    throw e;
  }
  return d;
}

export const igAccount = () => graph(IG_ID, { fields: 'username' });

// Submitters can't tag people or add hashtags of their own.
const plain = s => String(s || '').replace(/[@#]/g, '');

export function caption(post) {
  return [plain(post.watch), plain(post.story), 'Post your mog at wristmogged.com (link in bio)', '#wristmogged #wristcheck #watches #mogged']
    .filter(Boolean).join('\n\n');
}

export async function publishToInstagram(post) {
  const box = await graph(`${IG_ID}/media`, { image_url: post.img, caption: caption(post) }, 'POST');
  for (let i = 0; ; i++) {
    const { status_code: s } = await graph(box.id, { fields: 'status_code' });
    if (s === 'FINISHED') break;
    if (s === 'ERROR' || s === 'EXPIRED') throw new Error('Instagram could not process this photo.');
    if (i >= 11) throw new Error('Instagram is taking too long. Try again in a minute.');
    await wait(2500);
  }
  const done = await graph(`${IG_ID}/media_publish`, { creation_id: box.id }, 'POST');
  return done.id;
}
