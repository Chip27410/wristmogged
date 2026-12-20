// Starter photos from Unsplash (free under the Unsplash License), shown labeled as samples
// only while the wall has fewer than SAMPLE_UNTIL real approved posts.
export const SAMPLE_UNTIL = 6;
const u = (id) => `https://images.unsplash.com/${id}?w=900&q=70&auto=format&fit=crop`;
const ref = '?utm_source=wristmogged&utm_medium=referral';
export const samples = [
  { id: 's1', img: u('photo-1704428303280-84768603d539'), watch: 'Black dial, gold hands, zero mercy', story: 'Spotted across a dark room. Did not recover.', credit: 'liam ward', creditUrl: 'https://unsplash.com/@liammward' + ref },
  { id: 's2', img: u('photo-1631729670375-7b9bc6ba6c07'), watch: 'Gold link bracelet, hand in pocket', story: 'The casual pocket lean. A classic mog.', credit: 'Taylor Beach', creditUrl: 'https://unsplash.com/@taylor65s' + ref },
  { id: 's3', img: u('photo-1694837449886-80df7fe6024e'), watch: 'Rugged smartwatch on a leather strap', story: 'Hair flip revealed the wrist. Devastating.', credit: 'Sayan Majhi', creditUrl: 'https://unsplash.com/@minimalsayan' + ref },
  { id: 's4', img: u('photo-1646914090801-d5201b056752'), watch: 'All-black smartwatch, sleeve pushed up', story: 'He checked the time. Nobody asked him to.', credit: 'Klim Musalimov', creditUrl: 'https://unsplash.com/@klim11' + ref },
  { id: 's5', img: u('photo-1640943704396-f83f07a476bf'), watch: 'World-time face, olive green band', story: 'Leaned on a windowsill like a movie poster.', credit: 'Omar Al-Ghosson', creditUrl: 'https://unsplash.com/@sci_fi_superfly' + ref },
].map((s, i) => ({ ...s, sample: true, at: Date.UTC(2026, 11, 20) - i }));
