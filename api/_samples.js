// Starter photos from Unsplash (free under the Unsplash License), shown labeled as samples
// only while the wall has fewer than SAMPLE_UNTIL real approved posts. No smartwatches.
export const SAMPLE_UNTIL = 6;
const u = (id) => `https://images.unsplash.com/${id}?w=900&q=70&auto=format&fit=crop`;
const ref = '?utm_source=wristmogged&utm_medium=referral';
export const samples = [
  { id: 's1', img: u('photo-1444076295597-e246c794dc5f'), watch: 'Mogged the whole office', story: 'Clicked my pen. Rested the chronograph on the desk. Meeting over.', credit: 'Sven van der Pluijm', creditUrl: 'https://unsplash.com/@svenson' + ref },
  { id: 's2', img: u('photo-1515090916855-28e4d1a230ec'), watch: 'Mogged a mountain', story: 'Hiked three miles to a frozen waterfall just to check the time. It stayed frozen.', credit: 'Tj Kolesnik', creditUrl: 'https://unsplash.com/@tjkolesnik' + ref },
  { id: 's3', img: u('photo-1641742860143-64cb11a28c11'), watch: 'Mogged the groom', story: 'Groomsman duties. Watch the size of a hubcap. Nobody heard a single vow.', credit: 'Mahin Ahmed', creditUrl: 'https://unsplash.com/@afnan05' + ref },
  { id: 's4', img: u('photo-1704428303280-84768603d539'), watch: 'Mogged the group chat at 2 a.m.', story: 'Sent one wrist pic. No caption. Four people left the chat.', credit: 'liam ward', creditUrl: 'https://unsplash.com/@liammward' + ref },
].map((s, i) => ({ ...s, sample: true, at: Date.UTC(2026, 11, 20) - i }));
