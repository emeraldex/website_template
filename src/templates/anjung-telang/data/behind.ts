import type { Goal } from '@/templates/anjung-telang/lib/goals';
import type { Bi } from '@/templates/anjung-telang/lib/i18n';

/**
 * The "What this demo shows" page: a guide for people choosing a website
 * package. It belongs to the template gallery, so delete the page and its
 * footer link (site.ts `pages`, Footer.tsx) when building a client's site.
 */
const b = (en: string, ms: string): Bi => ({ en, ms });

export const behind = {
  title: b('What an Ahsan website looks like when it is finished.', 'Rupa laman web Ahsan bila sudah siap.'),
  intro: b(
    'Ahsan is the package where the site is designed around you, not fitted into a template. Anjung Telang is a made-up client, so you can see every part working.',
    'Ahsan ialah pakej di mana laman direka mengikut anda, bukan disumbat ke dalam templat. Anjung Telang ialah pelanggan rekaan, supaya anda boleh lihat setiap bahagian berfungsi.',
  ),
  planTitle: b('What the package covers, and where to see it', 'Apa yang termasuk, dan di mana nak tengok'),
  agreeTitle: b('What we agree before building', 'Apa yang kita persetujui sebelum bina'),
  sitemap: b('The sitemap', 'Peta laman'),
  sitemapText: b('Every page, and the one thing each page should get a visitor to do.', 'Setiap halaman, dan satu perkara yang pelawat patut buat di situ.'),
  approve: b('Who approves', 'Siapa yang luluskan'),
  approveText: b(
    'One person on your side says yes to new text and pictures before they go up. For this demo client, that is the house manager.',
    'Seorang di pihak anda meluluskan teks dan gambar baharu sebelum naik. Untuk pelanggan demo ini, orangnya ialah pengurus rumah.',
  ),
  measureTitle: b('What we count after three months', 'Apa yang kita kira selepas tiga bulan'),
  measureText: b(
    'We pick these together at the start. The numbers below are your own taps in this tab, so go and try one. Nothing is sent anywhere.',
    'Kita pilih bersama di awal projek. Nombor di bawah ialah tekanan anda sendiri dalam tab ini, jadi cubalah satu. Tiada apa yang dihantar ke mana-mana.',
  ),
  simulatedTitle: b('What is only a demo here', 'Apa yang hanya demo di sini'),
  simulated: [
    b('Booking and gathering requests stop at the message. On your site they open WhatsApp with your number.', 'Permintaan meja dan majlis berhenti pada mesej. Di laman anda, ia membuka WhatsApp dengan nombor anda.'),
    b('The Google Maps link searches for a made-up address. Yours opens your Google Business Profile.', 'Pautan Google Maps mencari alamat rekaan. Laman anda membuka Google Business Profile anda.'),
    b('Every picture is a drawing. Yours are photographs you own.', 'Semua gambar ialah lukisan. Laman anda guna foto milik anda.'),
    b('Online ordering with payment is a separate cafe system, quoted on its own. An Ahsan site can link to it.', 'Pesanan dalam talian dengan bayaran ialah sistem kafe yang berasingan, dengan sebut harga sendiri. Laman Ahsan boleh disambungkan kepadanya.'),
  ],
  see: b('See it', 'Lihat'),
};

export const promises: readonly { title: Bi; text: Bi; path: string }[] = [
  { path: '/', title: b('Designed around the client', 'Direka mengikut pelanggan'), text: b('Scroll, and a drawing becomes this house, its day passes, and you end up at the table. The light there follows the time of day.', 'Skrol, dan lukisan menjadi rumah ini, harinya berlalu, dan anda sampai ke meja. Cahaya di situ ikut waktu.') },
  { path: '/book', title: b('Booking', 'Tempahan'), text: b('Guests pick a table on the plan of the house. The request goes to WhatsApp and to their calendar.', 'Tetamu pilih meja pada pelan rumah. Permintaan dihantar ke WhatsApp dan ke kalendar mereka.') },
  { path: '/gatherings', title: b('Services and an enquiry form', 'Perkhidmatan dan borang pertanyaan'), text: b('Three offers with prices, and a form that asks only what is needed.', 'Tiga tawaran dengan harga, dan borang yang tanya apa yang perlu saja.') },
  { path: '/menu', title: b('Menu and prices', 'Menu dan harga'), text: b('Grouped by the hours each dish is served, with diet filters.', 'Disusun ikut waktu hidangan, dengan tapisan pemakanan.') },
  { path: '/journal', title: b('Blog', 'Blog'), text: b('Articles in both languages, laid out for reading.', 'Artikel dalam dua bahasa, disusun untuk dibaca.') },
  { path: '/gallery', title: b('Gallery of 25 or more pictures', 'Galeri 25 gambar atau lebih'), text: b('With groups and a full-size viewer.', 'Dengan kumpulan dan paparan penuh.') },
  { path: '/visit', title: b('Hours, map and Google profile', 'Waktu, peta dan profil Google'), text: b('One list of hours feeds the page, the booking slots and Google.', 'Satu senarai waktu untuk halaman, slot tempahan dan Google.') },
  { path: '/privacy', title: b('PDPA notice and consent', 'Notis PDPA dan persetujuan'), text: b('A plain notice, and a consent box on every form.', 'Notis yang mudah difahami, dan kotak persetujuan pada setiap borang.') },
];

export const sitemapNotes: readonly { path: string; name: Bi; aim: Bi }[] = [
  { path: '/', name: b('Home', 'Utama'), aim: b('Pick a table', 'Pilih meja') },
  { path: '/menu', name: b('Menu', 'Menu'), aim: b('Know when to come', 'Tahu bila nak datang') },
  { path: '/book', name: b('Book', 'Tempah'), aim: b('Send a table request', 'Hantar permintaan meja') },
  { path: '/gatherings', name: b('Gatherings', 'Majlis'), aim: b('Ask about a date', 'Tanya tarikh') },
  { path: '/gallery', name: b('Gallery', 'Galeri'), aim: b('See the rooms', 'Lihat ruang') },
  { path: '/journal', name: b('Journal', 'Jurnal'), aim: b('Come back to read', 'Datang semula untuk baca') },
  { path: '/story', name: b('Story', 'Kisah'), aim: b('Trust the place', 'Percaya pada tempat ini') },
  { path: '/visit', name: b('Visit', 'Lawati'), aim: b('Open directions or call', 'Buka arah atau telefon') },
];

export const goalNames: Record<Goal, Bi> = {
  table: b('Table requests', 'Permintaan meja'),
  gathering: b('Gathering enquiries', 'Pertanyaan majlis'),
  directions: b('Directions opened', 'Arah dibuka'),
  call: b('Calls started', 'Panggilan dibuat'),
  calendar: b('Added to calendar', 'Masuk kalendar'),
};
