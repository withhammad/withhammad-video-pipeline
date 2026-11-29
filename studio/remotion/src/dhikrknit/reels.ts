// Three DeenEase knitted dhikr-counter reels (references from @mydhikrmatic), same flow and times as each reference:
// counter with phrase + count, the knitted object transforms with the count, closing hadith, app card (here DeenEase), and the
// opening quote again at the end (the references loop). Hadith wording copied from the references; sources checked.
export type Reel = {
  id: string; duration: number; total: number; labels?: string[];
  phrases: {from: number; ar: string; tr: string}[];
  counts: number[]; // time of count 1..total
  intro?: {to: number; lead?: string; quote: string; src: string}; // opening quote shown before the counter
  counterFrom: number; fadeAt: number;
  hadith: {from: number; to: number; quote: string; src: string};
  card: {from: number; to: number};
  loop: {from: number; lead?: string; quote: string; src: string; ring: string};
  center?: number; // y (plate px) where the change starts
};
export const REELS: Record<string, Reel> = {
  bonsai: {id: 'DgTJnVZIb3S', duration: 60.1, center: 960, total: 28, labels: ['TAHMID', 'TASBIH', 'TAHLIL', 'TAKBIR'],
    phrases: [{from: 0, ar: 'الْحَمْدُ لِلَّهِ', tr: 'Alhamdulillah'}, {from: 7, ar: 'سُبْحَانَ اللَّهِ', tr: 'SubhanAllah'},
      {from: 14, ar: 'لَا إِلَهَ إِلَّا اللَّهُ', tr: 'La ilaha illAllah'}, {from: 21, ar: 'اللَّهُ أَكْبَرُ', tr: 'Allahu Akbar'}],
    counts: [0.6, 2.5, 4.0, 5.57, 7.2, 8.8, 10.53, 12.7, 14.3, 15.9, 17.67, 19.4, 20.93, 22.67, 25.0, 26.7, 28.53, 30.4, 31.8, 33.53, 35.23, 37.7,
      39.13, 40.9, 42.63, 44.4, 45.97, 47.97],
    counterFrom: 0, fadeAt: 49.5,
    hadith: {from: 50.0, to: 55.3, quote: '“The dearest phrases to Allah are four:\nSubhan Allah … Al-Hamdulillah …\nLa ilaha illa-Allah … Allahu Akbar …”', src: 'SAHIH MUSLIM 2137'},
    card: {from: 55.6, to: 59.1},
    loop: {from: 59.23, quote: '“… cause the sins to fall\nfrom the worshipper, just as\nthe leaves of this tree fall.”', src: 'JAMIʿ AT-TIRMIDHI 3533', ring: 'RECITE WITH US · 4 × 7'}},
  heart: {id: 'DgN2dXEomKi', duration: 66.47, total: 33,
    phrases: [{from: 0, ar: 'أَسْتَغْفِرُ اللَّهَ', tr: 'Astaghfirullah'}],
    counts: [4.1, 5.93, 7.37, 8.9, 10.5, 12.07, 13.7, 15.43, 16.77, 18.27, 20.07, 21.7, 23.17, 24.83, 26.37, 27.9, 29.5, 31.2, 32.43, 33.83, 35.6, 37.33,
      38.53, 40.07, 41.63, 43.17, 44.57, 46.23, 48.0, 49.57, 51.07, 52.9, 54.27],
    intro: {to: 1.37, lead: 'Wait, brother.', quote: '“… a black spot appears on his heart.\nWhen he refrains from it, seeks\nforgiveness and repents,\nhis heart is polished clean.”', src: 'JAMIʿ AT-TIRMIDHI 3334'},
    counterFrom: 1.6, fadeAt: 55.97,
    hadith: {from: 56.4, to: 61.8, quote: '“O people,\nseek repentance from Allah …”', src: 'SAHIH MUSLIM 2702b'},
    card: {from: 62.03, to: 65.6},
    loop: {from: 65.7, lead: 'Wait, brother.', quote: '“… a black spot appears on his heart.\nWhen he refrains from it, seeks\nforgiveness and repents,\nhis heart is polished clean.”', src: 'JAMIʿ AT-TIRMIDHI 3334', ring: 'RECITE WITH US · 33 TIMES'}},
  bloom: {id: 'DgBI0BFxv3m', duration: 71.7, total: 33,
    phrases: [{from: 0, ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ', tr: 'Subhan Allahi wa bihamdihi'}],
    counts: [1.8, 3.8, 5.4, 7.07, 9.0, 10.53, 12.33, 14.2, 15.7, 17.5, 19.33, 21.1, 22.73, 24.53, 26.27, 27.9, 29.7, 31.5, 32.87, 34.57, 36.33, 38.17,
      39.53, 41.23, 42.93, 44.63, 46.17, 48.13, 49.9, 51.6, 53.3, 55.27, 56.73],
    counterFrom: 0, fadeAt: 58.6,
    hadith: {from: 59.0, to: 66.6, quote: '“… two words … that are very easy\nfor the tongue to say, and very heavy\nin the balance (of reward), and most beloved\nto the Gracious Almighty …\nSubhan Allahi wa bi-hamdihi;\nSubhan Allahi-l-ʿAdhim.”', src: 'SAHIH AL-BUKHARI 6682'},
    card: {from: 67.6, to: 70.9},
    loop: {from: 71.0, quote: '“The example of the one who celebrates\nthe Praises of his Lord … is that of\na living creature compared to a dead one.”', src: 'SAHIH AL-BUKHARI 6407', ring: 'RECITE WITH US · 33 TIMES'}},
};
