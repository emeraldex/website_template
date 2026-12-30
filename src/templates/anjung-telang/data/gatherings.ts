import type { PictureName } from '@/templates/anjung-telang/data/gallery';
import type { Bi } from '@/templates/anjung-telang/lib/i18n';

/** TEMPLATE: demo packages and prices. State only what the client really offers. */
export type Gathering = {
  id: string;
  name: Bi;
  where: Bi;
  guests: Bi;
  price: Bi;
  about: Bi;
  includes: readonly Bi[];
  image: PictureName;
};

export const gatherings: readonly Gathering[] = [
  {
    id: 'meja-panjang',
    name: { en: 'The long table', ms: 'Meja panjang' },
    where: { en: 'Ruang tengah, doors closed', ms: 'Ruang tengah, pintu ditutup' },
    guests: { en: '7 to 14 guests', ms: '7 hingga 14 tetamu' },
    price: { en: 'from RM 38 a person', ms: 'dari RM 38 seorang' },
    about: { en: 'A family lunch, a small aqiqah, a team dinner. Dishes come in the middle and everyone shares.', ms: 'Makan keluarga, aqiqah kecil, makan malam pasukan. Lauk dihidang di tengah, semua kongsi.' },
    includes: [
      { en: 'Rice, three dishes, ulam and sambal', ms: 'Nasi, tiga lauk, ulam dan sambal' },
      { en: 'Kuih of the day and one drink each', ms: 'Kuih hari itu dan satu minuman seorang' },
      { en: 'The room for two and a half hours', ms: 'Bilik selama dua jam setengah' },
    ],
    image: 'long-table',
  },
  {
    id: 'laman',
    name: { en: 'The garden', ms: 'Laman' },
    where: { en: 'Under the trellis, from 5pm', ms: 'Bawah para bunga telang, dari 5 petang' },
    guests: { en: '20 to 60 guests', ms: '20 hingga 60 tetamu' },
    price: { en: 'from RM 45 a person', ms: 'dari RM 45 seorang' },
    about: { en: 'A doa selamat, an engagement or a reunion. We move the tables, hang the lamps and set out a buffet.', ms: 'Doa selamat, pertunangan atau jumpa kawan lama. Kami susun meja, gantung lampu dan sediakan bufet.' },
    includes: [
      { en: 'Buffet of two rice dishes, four lauk and kuih', ms: 'Bufet dua jenis nasi, empat lauk dan kuih' },
      { en: 'Teh telang and kopi, refilled', ms: 'Teh telang dan kopi, boleh tambah' },
      { en: 'The veranda kept free if it rains', ms: 'Selasar dikosongkan kalau hujan' },
    ],
    image: 'garden',
  },
  {
    id: 'talam-kuih',
    name: { en: 'Kuih by the tray', ms: 'Kuih setalam' },
    where: { en: 'Collected from the house', ms: 'Ambil sendiri di rumah' },
    guests: { en: '40 pieces a tray', ms: '40 potong setalam' },
    price: { en: 'RM 68 a tray', ms: 'RM 68 setalam' },
    about: { en: 'Four kinds of kuih on banana leaf, for the office or for a house visit.', ms: 'Empat jenis kuih atas daun pisang, untuk pejabat atau dibawa berziarah.' },
    includes: [
      { en: 'Your pick of four kuih', ms: 'Pilih empat jenis kuih' },
      { en: 'Made the same morning', ms: 'Dibuat pagi itu juga' },
      { en: 'Two days’ notice', ms: 'Tempah dua hari awal' },
    ],
    image: 'kuih-tray',
  },
];
