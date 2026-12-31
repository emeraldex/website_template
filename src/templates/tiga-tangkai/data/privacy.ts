import { site } from '@/templates/tiga-tangkai/data/site';
import { b, type Bi } from '@/templates/tiga-tangkai/lib/i18n';

/**
 * TEMPLATE: a plain-language privacy notice for a site whose form collects a
 * name, email and phone number. Check it against what the client really does
 * with the details, and have it reviewed, before it goes live.
 */
export const privacyTitle = b('What we do with your details.', 'Apa yang kami buat dengan butiran anda.');
export const privacyIntro = b('This notice follows Malaysia’s Personal Data Protection Act 2010 (PDPA). It is sample text for the demo.', 'Notis ini mengikut Akta Perlindungan Data Peribadi 2010 (PDPA) Malaysia. Ini teks contoh untuk demo.');

export const privacySections: readonly { title: Bi; text: Bi }[] = [
  { title: b('What we ask for', 'Apa yang kami minta'), text: b('Your name, company, email and phone number, and what you want to buy. We ask only when you send an enquiry.', 'Nama, syarikat, e-mel dan nombor telefon anda, serta apa yang anda mahu beli. Kami minta hanya bila anda menghantar pertanyaan.') },
  { title: b('Why we ask', 'Kenapa kami minta'), text: b('To send you a price and a sample. We do not send promotions unless you ask for them separately.', 'Untuk menghantar harga dan sampel. Kami tidak menghantar promosi melainkan anda memintanya secara berasingan.') },
  { title: b('Who sees it', 'Siapa yang melihatnya'), text: b('The sales office, and the transport company once you place an order. We never sell your details.', 'Pejabat jualan, dan syarikat pengangkutan selepas anda membuat pesanan. Kami tidak sekali-kali menjual butiran anda.') },
  { title: b('How long we keep it', 'Berapa lama kami simpan'), text: b('Enquiries that go no further are deleted after a year. Order records are kept for seven years, as the law on accounts asks.', 'Pertanyaan yang tidak diteruskan dipadam selepas setahun. Rekod pesanan disimpan tujuh tahun, seperti yang dikehendaki undang-undang perakaunan.') },
  { title: b('Your choices', 'Pilihan anda'), text: b(`You can ask to see, correct or delete your details, or tell us to stop using them. Write to ${site.contact.email} and ${site.privacyContact.en} will answer.`, `Anda boleh minta untuk melihat, membetulkan atau memadam butiran anda, atau minta kami berhenti menggunakannya. Tulis ke ${site.contact.email} dan ${site.privacyContact.ms} akan menjawab.`) },
  { title: b('This website', 'Laman web ini'), text: b('There are no advertising cookies. The site counts a few actions, such as tracing a lot, inside your own browser tab, and forgets them when you close it.', 'Tiada kuki iklan. Laman ini mengira beberapa tindakan, seperti menjejak lot, dalam tab pelayar anda sendiri, dan melupakannya bila anda menutupnya.') },
];
