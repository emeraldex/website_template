import type { PictureName } from '@/templates/anjung-telang/data/gallery';
import type { Bi } from '@/templates/anjung-telang/lib/i18n';

/** TEMPLATE: three sample articles. Replace them with the client's own writing. */
export type Post = {
  slug: string;
  /** YYYY-MM-DD */
  date: string;
  image: PictureName;
  title: Bi;
  summary: Bi;
  body: readonly ({ kind: 'p' | 'h'; text: Bi })[];
};

const p = (en: string, ms: string) => ({ kind: 'p' as const, text: { en, ms } });
const h = (en: string, ms: string) => ({ kind: 'h' as const, text: { en, ms } });

export const posts: readonly Post[] = [
  {
    slug: 'why-the-rice-is-blue',
    date: '2026-12-12',
    image: 'drying-telang',
    title: { en: 'Why the rice is blue', ms: 'Kenapa nasi ini biru' },
    summary: { en: 'It is a flower, not food colouring. Here is how it gets from the trellis to your plate.', ms: 'Bunga, bukan pewarna. Begini ia sampai dari para di laman ke pinggan anda.' },
    body: [
      p('The question we hear most is whether the blue is safe to eat. It is a flower. Bunga telang, or butterfly pea, climbs the trellis beside the garden tables, and we pick it before the sun is high.', 'Soalan paling biasa: biru ini selamat dimakan ke? Ini bunga. Bunga telang memanjat para di sebelah meja laman, dan kami petik sebelum matahari tinggi.'),
      h('From flower to rice', 'Dari bunga ke nasi'),
      p('We dry the flowers on a woven tray, then steep them in hot water until the water turns the colour of ink. The rice soaks in that water before it is steamed, with pandan and a little salt.', 'Bunga dijemur atas nyiru, kemudian direndam air panas sampai airnya pekat macam dakwat. Beras direndam dalam air itu sebelum dikukus, dengan pandan dan sedikit garam.'),
      p('The flower has almost no taste. What you notice is the smell of pandan and the herbs you mix in.', 'Bunga ini hampir tiada rasa. Yang anda perasan ialah bau pandan dan ulam yang digaul sekali.'),
      h('Then add lime', 'Lepas tu, perah limau'),
      p('The blue comes from a pigment that reacts to acid. Squeeze lime into the tea and it turns purple while you watch. It works on the rice too, if you do not mind a sour patch.', 'Warna birunya datang daripada pigmen yang bertindak balas dengan asid. Perah limau ke dalam teh dan ia bertukar ungu depan mata. Nasi pun boleh, kalau anda tak kisah masam sikit.'),
    ],
  },
  {
    slug: 'kopi-in-a-pan',
    date: '2026-11-28',
    image: 'coffee-pan',
    title: { en: 'Kopi, roasted in a pan', ms: 'Kopi yang disangai dalam kuali' },
    summary: { en: 'No machine, one iron pan, and somebody who cannot walk away for forty minutes.', ms: 'Tiada mesin, satu kuali besi, dan seorang yang tak boleh berganjak empat puluh minit.' },
    body: [
      p('Our kopi is roasted on a Tuesday, the first morning after our rest day. The kitchen is quiet and the smell has the house to itself.', 'Kopi kami disangai hari Selasa, pagi pertama selepas hari rehat. Dapur masih lengang dan baunya memenuhi rumah.'),
      h('Keep it moving', 'Jangan berhenti kacau'),
      p('An iron pan is hotter in the middle than at the rim, so the beans have to keep moving. We stir with a wooden paddle until they are dark and starting to shine, then tip them out to cool in front of the fan.', 'Kuali besi lebih panas di tengah, jadi biji kopi kena sentiasa bergerak. Kami kacau dengan sudip kayu sampai ia gelap dan mula berkilat, kemudian disejukkan depan kipas.'),
      p('After that they are pounded, not ground. The powder comes out uneven, which gives the cup its body.', 'Selepas itu ditumbuk, bukan dikisar. Serbuknya tak sekata, dan itu yang buat kopinya pekat.'),
      h('How to order it', 'Macam mana nak pesan'),
      p('Kopi O is black with sugar. Kopi O kosong is black without. If you have not tried it with palm sugar and ice, start there in the afternoon.', 'Kopi O ada gula, kopi O kosong tiada. Kalau belum pernah cuba dengan gula melaka dan ais, mulakan dengan yang itu waktu petang.'),
    ],
  },
  {
    slug: 'a-house-held-by-pegs',
    date: '2026-11-14',
    image: 'timber-joint',
    title: { en: 'A house held together by pegs', ms: 'Rumah yang dipegang pasak' },
    summary: { en: 'What we found when we opened the floor, and what we decided to leave alone.', ms: 'Apa yang kami jumpa bila lantai dibuka, dan apa yang kami biarkan.' },
    body: [
      p('When the carpenters lifted the first boards, they found beams that passed straight through the posts and were locked with timber wedges. This is tanggam, the joint that lets an old Malay house be taken apart and put up again somewhere else.', 'Bila tukang angkat papan pertama, mereka jumpa rasuk yang menembusi tiang dan dikunci dengan pasak kayu. Inilah tanggam, sambungan yang membolehkan rumah Melayu lama dibuka dan didirikan semula di tempat lain.'),
      h('What we repaired', 'Apa yang kami baiki'),
      p('Two posts had gone soft at the foot. They were cut above the damage and given new feet, joined the same way as the old ones. The shutters were stripped, mended and painted blue again.', 'Dua tiang reput di kaki. Bahagian rosak dipotong dan diganti kaki baharu, disambung dengan cara yang sama. Tingkap ram dikikis, dibaiki dan dicat biru semula.'),
      h('What we left', 'Apa yang kami biarkan'),
      p('The floor of the main room still slopes slightly toward the garden. We put felt under the table legs instead.', 'Lantai rumah ibu masih senget sikit ke arah laman. Kami cuma lapik kaki meja.'),
    ],
  },
];

export const postBySlug = (slug: string) => posts.find((post) => post.slug === slug);
