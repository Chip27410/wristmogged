import { igReady, igAccount } from './_ig.js';

// Says only whether the Instagram connection works. Never returns the key.
export default async function handler(req, res) {
  if (!igReady()) return res.status(200).json({ connected: false, reason: 'IG_TOKEN is not set' });
  try {
    const a = await igAccount();
    return res.status(200).json({ connected: true, username: a.username });
  } catch (e) {
    console.error('instagram check failed', e.code, e.message);
    return res.status(200).json({ connected: false, reason: `Meta error ${e.code || 'unknown'}` });
  }
}
