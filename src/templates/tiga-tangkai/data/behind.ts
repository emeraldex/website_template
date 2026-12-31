import type { Goal } from '@/templates/tiga-tangkai/lib/goals';
import { b, type Bi } from '@/templates/tiga-tangkai/lib/i18n';

/**
 * The "What this demo shows" page: a guide for people choosing a website
 * package. It belongs to the template gallery, so delete the page and its
 * footer link (site.ts `pages`, Footer.tsx) when building a client's site.
 */
export const behind = {
  title: b('What an Ahsan website can be for a company like yours.', 'Rupa laman web Ahsan untuk syarikat seperti anda.'),
  intro: b(
    'Ahsan is the package where the site is designed around you. Tiga Tangkai is a made-up agriculture company, so you can see every part working.',
    'Ahsan ialah pakej di mana laman direka mengikut anda. Tiga Tangkai ialah syarikat pertanian rekaan, supaya anda boleh lihat setiap bahagian berfungsi.',
  ),
  planTitle: b('What the package covers, and where to see it', 'Apa yang termasuk, dan di mana boleh dilihat'),
  sitemap: b('The page plan we agree first', 'Pelan halaman yang kita persetujui dahulu'),
  sitemapText: b('Every page, and the one thing it should help a visitor do.', 'Setiap halaman, dan satu perkara yang ia bantu pelawat buat.'),
  measureTitle: b('What we count after three months', 'Apa yang kita kira selepas tiga bulan'),
  measureText: b('We pick these together at the start. The numbers below are your own actions in this tab. Nothing is sent anywhere.', 'Kita pilih bersama di awal projek. Nombor di bawah ialah tindakan anda sendiri dalam tab ini. Tiada apa yang dihantar ke mana-mana.'),
  sampleTitle: b('What is only a sample here', 'Apa yang hanya contoh di sini'),
  samples: [
    b('The enquiry form stops at the message. On your site it goes to your sales office.', 'Borang pertanyaan berhenti pada mesej. Di laman anda, ia sampai ke pejabat jualan anda.'),
    b('Lot tracing reads six sample lots. Linking it to your own stock records is extra work, quoted on its own.', 'Jejak lot membaca enam lot contoh. Menyambungkannya kepada rekod stok anda ialah kerja tambahan dengan sebut harga sendiri.'),
    b('The pictures are drawn by computer. Yours are photographs you own, 25 or more.', 'Gambar di sini dilukis dengan komputer. Laman anda guna foto milik anda, 25 keping atau lebih.'),
    b('The figures, specifications and lots are made up, and no certificate is claimed. Your site shows only what you can prove.', 'Angka, spesifikasi dan lot ialah rekaan, dan tiada sijil dituntut. Laman anda hanya menunjukkan apa yang anda boleh buktikan.'),
    b('A buyer login, online payment and stock control are systems of their own. An Ahsan site can link to them.', 'Log masuk pembeli, bayaran dalam talian dan kawalan stok ialah sistem berasingan. Laman Ahsan boleh disambungkan kepadanya.'),
  ],
};

export const promises: readonly { title: Bi; text: Bi; path: string }[] = [
  { path: '/', title: b('Designed around the client', 'Direka mengikut pelanggan'), text: b('This company mills what it grows, so the home page mills a crop as you scroll.', 'Syarikat ini mengilang apa yang ditanamnya, jadi laman utama mengilang tanaman semasa anda menatal.') },
  { path: '/crops/padi', title: b('Products with specifications', 'Produk dengan spesifikasi'), text: b('Each crop has its own colour, grades, packs and limits a buyer can check.', 'Setiap tanaman ada warna, gred, pek dan had yang pembeli boleh semak.') },
  { path: '/enquire', title: b('An enquiry form for your buyers', 'Borang pertanyaan untuk pembeli anda'), text: b('It asks what a sales office needs to quote, and remembers the grade you were reading about.', 'Ia tanya apa yang pejabat jualan perlu untuk sebut harga, dan ingat gred yang anda sedang baca.') },
  { path: '/trace', title: b('A feature made for the business', 'Ciri khas untuk perniagaan'), text: b('A buyer types the number on a sack and reads where it came from.', 'Pembeli taip nombor pada guni dan baca asal usulnya.') },
  { path: '/estates', title: b('Operations and a map', 'Operasi dan peta'), text: b('Three sites on one map, each with size, output and what is there.', 'Tiga tapak pada satu peta, dengan keluasan, hasil dan kemudahannya.') },
  { path: '/quality', title: b('Quality and sustainability', 'Kualiti dan kelestarian'), text: b('Checks, yearly measures, and a place for certificates you really hold.', 'Pemeriksaan, ukuran tahunan, dan ruang untuk sijil yang anda benar-benar ada.') },
  { path: '/news', title: b('News', 'Berita'), text: b('Articles in both languages, laid out for reading.', 'Artikel dalam dua bahasa, disusun untuk dibaca.') },
  { path: '/privacy', title: b('PDPA notice and consent', 'Notis PDPA dan persetujuan'), text: b('A plain notice, and a consent box on the form.', 'Notis yang mudah difahami, dan kotak persetujuan pada borang.') },
];

export const sitemapNotes: readonly { path: string; name: Bi; aim: Bi }[] = [
  { path: '/', name: b('Home', 'Utama'), aim: b('Choose a crop and a grade', 'Pilih tanaman dan gred') },
  { path: '/crops', name: b('Crops', 'Tanaman'), aim: b('Find the right specification', 'Cari spesifikasi yang betul') },
  { path: '/estates', name: b('Estates', 'Ladang'), aim: b('See that the company is real and able', 'Yakin syarikat ini mampu') },
  { path: '/quality', name: b('Quality', 'Kualiti'), aim: b('Trust the tests', 'Percaya pada ujian') },
  { path: '/trace', name: b('Trace a lot', 'Jejak lot'), aim: b('Check a sack', 'Semak guni') },
  { path: '/company', name: b('Company', 'Syarikat'), aim: b('Know who they are dealing with', 'Kenal dengan siapa mereka berurusan') },
  { path: '/news', name: b('News', 'Berita'), aim: b('Come back to read', 'Datang semula untuk baca') },
  { path: '/careers', name: b('Careers', 'Kerjaya'), aim: b('Apply for a role', 'Mohon jawatan') },
  { path: '/enquire', name: b('Ask for a price', 'Minta harga'), aim: b('Send an enquiry', 'Hantar pertanyaan') },
];

export const goalNames: Record<Goal, Bi> = {
  enquiry: b('Enquiries prepared', 'Pertanyaan disediakan'),
  trace: b('Lots traced', 'Lot dijejak'),
  call: b('Calls started', 'Panggilan dibuat'),
  email: b('Emails started', 'E-mel dibuka'),
};
