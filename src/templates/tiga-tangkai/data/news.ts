import { b, type Bi } from '@/templates/tiga-tangkai/lib/i18n';
import type { CropId } from '@/templates/tiga-tangkai/components/grain/shapes';

/** TEMPLATE: sample articles, newest first. */
export type Post = { slug: string; date: string; crop: CropId; image: string; estate: boolean; title: Bi; summary: Bi; minutes: number; body: readonly { heading?: Bi; text: Bi }[] };

export const posts: readonly Post[] = [
  {
    slug: 'second-paddy-harvest',
    date: '2026-12-21',
    crop: 'padi',
    image: 'estate-padi',
    estate: true,
    minutes: 2,
    title: b('The January harvest is ten days away', 'Tuaian Januari tinggal sepuluh hari'),
    summary: b('The first plots at Lembah Embun have turned gold. Here is when each grade will be ready.', 'Petak pertama di Lembah Embun sudah menguning. Ini jadual setiap gred.'),
    body: [
      { text: b('Four in five grains on plots 1 to 9 are gold, which is the point where we stop the water and let the ground firm up for the harvester. If the dry spell holds, cutting starts in the first week of January.', 'Empat daripada lima bijirin di petak 1 hingga 9 sudah kuning. Pada tahap ini kami hentikan air supaya tanah cukup keras untuk jentera menuai. Kalau cuaca terus kering, kerja menuai bermula minggu pertama Januari.') },
      { heading: b('What will be ready, and when', 'Apa yang siap, dan bila'), text: b('Brown rice comes first, because it skips the polisher. Expect it from the second week of January. White rice follows a week later, and broken rice is sorted out of the same run.', 'Beras perang siap dahulu, sebab ia tidak melalui mesin gilap. Jangkakan minggu kedua Januari. Beras putih menyusul seminggu kemudian, dan beras hancur diasingkan daripada kilangan yang sama.') },
      { heading: b('If you want a lot from this harvest', 'Kalau anda mahu lot tuaian ini'), text: b('Send us the grade, the weight and the town before 10 January. We will hold a lot in your name while you test the sample.', 'Hantar gred, berat dan bandar kepada kami sebelum 10 Januari. Kami simpan satu lot atas nama anda sementara anda menguji sampel.') },
    ],
  },
  {
    slug: 'why-every-sack-has-a-number',
    date: '2026-11-16',
    crop: 'jagung',
    image: 'sack-jagung',
    estate: false,
    minutes: 3,
    title: b('Why every sack has a number', 'Kenapa setiap guni ada nombor'),
    summary: b('One complaint in 2018 took us nine days to answer. The next one took an hour.', 'Satu aduan pada 2018 mengambil masa sembilan hari untuk dijawab. Aduan berikutnya hanya sejam.'),
    body: [
      { text: b('In 2018 a baker told us that our corn meal was damp. We believed her, but we could not say which field it came from, which day it was dried or who else had bought it. It took nine days to find out.', 'Pada 2018 seorang pembuat roti memberitahu tepung jagung kami lembap. Kami percaya, tetapi kami tidak tahu ladang asalnya, hari ia dikeringkan atau siapa lagi yang membelinya. Kami ambil sembilan hari untuk mencari jawapannya.') },
      { heading: b('What the number holds', 'Apa yang ada pada nombor itu'), text: b('Now a number is given when a trailer reaches the mill, before anything is unloaded. The plot, the dryer time, the mill run and three sets of tests are all kept under it, and it is printed on the sack last.', 'Sekarang nombor diberi sebaik treler sampai di kilang, sebelum apa-apa dipunggah. Petak, masa pengeringan, kilangan dan tiga set ujian disimpan di bawah nombor itu, dan ia dicetak pada guni di akhir sekali.') },
      { heading: b('What you can do with it', 'Apa yang anda boleh buat dengannya'), text: b('Type it on our tracing page and you see what we see. If a sack ever disappoints you, the number is all we need to start.', 'Taip di halaman jejak lot dan anda akan nampak apa yang kami nampak. Kalau ada guni yang mengecewakan, nombor itu sudah cukup untuk kami mula menyiasat.') },
    ],
  },
  {
    slug: 'whole-cracked-or-ground',
    date: '2026-10-05',
    crop: 'lada',
    image: 'pile-lada-1',
    estate: false,
    minutes: 2,
    title: b('Whole, cracked or ground: which pepper to buy', 'Biji, pecah atau kisar: lada mana yang patut dibeli'),
    summary: b('The finer it is, the sooner it fades. Buy for how fast your kitchen uses it.', 'Makin halus, makin cepat hilang aromanya. Beli ikut kelajuan dapur anda menggunakannya.'),
    body: [
      { text: b('Pepper keeps its aroma inside the berry. Once the berry is broken, the clock starts. That is why we crack and grind only after you order.', 'Aroma lada tersimpan di dalam bijinya. Sebaik biji dipecahkan, aromanya mula hilang. Sebab itu kami pecah dan kisar hanya selepas ada pesanan.') },
      { heading: b('Whole', 'Biji'), text: b('Keeps for two years in a dry store. Choose it if you grind your own, or if the sack will travel.', 'Tahan dua tahun di stor yang kering. Pilih ini kalau anda kisar sendiri, atau kalau guni akan dibawa jauh.') },
      { heading: b('Cracked', 'Pecah'), text: b('Best within six months. You see it and bite into it, so it suits steaks, sauces and marinades.', 'Terbaik dalam enam bulan. Ia nampak dan terasa bila digigit, jadi sesuai untuk stik, sos dan perapan.') },
      { heading: b('Ground', 'Kisar'), text: b('Best within three months. It disappears into soup and seasoning. Order smaller packs, more often.', 'Terbaik dalam tiga bulan. Ia larut dalam sup dan perencah. Pesan pek kecil, tetapi lebih kerap.') },
    ],
  },
];

export const postBySlug = (slug: string) => posts.find((post) => post.slug === slug);
