// Starter photos from Unsplash (free under the Unsplash License), shown labeled as samples
// only while the wall has fewer than SAMPLE_UNTIL real approved posts. No smartwatches.
export const SAMPLE_UNTIL = 6;
const u = (id) => `https://images.unsplash.com/${id}?w=900&q=70&auto=format&fit=crop`;
const ref = '?utm_source=wristmogged&utm_medium=referral';
export const samples = [
  { id: 's1', img: u('photo-1444076295597-e246c794dc5f'), watch: 'Got mogged at the office', story: 'He clicked his pen and rested his chronograph on the desk. Meeting over.', credit: 'Sven van der Pluijm', creditUrl: 'https://unsplash.com/@svenson' + ref },
  { id: 's2', img: u('photo-1515090916855-28e4d1a230ec'), watch: 'Got mogged on a hike', story: 'Climbed three miles to a frozen waterfall. He checked the time. I went home.', credit: 'Tj Kolesnik', creditUrl: 'https://unsplash.com/@tjkolesnik' + ref },
  { id: 's3', img: u('photo-1641742860143-64cb11a28c11'), watch: 'Got mogged at a wedding', story: 'Groomsman. Watch the size of a hubcap. Did not hear a single vow.', credit: 'Mahin Ahmed', creditUrl: 'https://unsplash.com/@afnan05' + ref },
  { id: 's4', img: u('photo-1704428303280-84768603d539'), watch: 'Got mogged at 2 a.m.', story: 'Woke up, checked the time, saw his wrist pic in the group chat. Never fell back asleep.', credit: 'liam ward', creditUrl: 'https://unsplash.com/@liammward' + ref },
].map((s, i) => ({ ...s, sample: true, at: Date.UTC(2026, 11, 20) - i }));
