import { site } from '@/templates/anjung-telang/data/site';
import type { Bi } from '@/templates/anjung-telang/lib/i18n';

/**
 * TEMPLATE: a plain-language privacy notice for a site whose forms collect a
 * name and phone number. Check it against what the client really does with the
 * details, and have it reviewed, before it goes live.
 */
export const privacyTitle: Bi = { en: 'What we do with your details', ms: 'Apa yang kami buat dengan butiran anda' };

export const privacyIntro: Bi = {
  en: 'This notice follows Malaysia’s Personal Data Protection Act 2010 (PDPA). It is sample text for the demo.',
  ms: 'Notis ini mengikut Akta Perlindungan Data Peribadi 2010 (PDPA) Malaysia. Ini teks contoh untuk demo.',
};

export const privacySections: readonly { title: Bi; text: Bi }[] = [
  {
    title: { en: 'What we ask for', ms: 'Apa yang kami minta' },
    text: {
      en: 'Your name, your phone number, and anything you write in the note. We ask only when you request a table or a gathering.',
      ms: 'Nama, nombor telefon, dan apa yang anda tulis dalam nota. Kami minta hanya bila anda memohon meja atau majlis.',
    },
  },
  {
    title: { en: 'Why we ask', ms: 'Kenapa kami minta' },
    text: {
      en: 'To reply to that request. We do not send promotions unless you ask for them separately.',
      ms: 'Untuk membalas permintaan itu. Kami tidak menghantar promosi melainkan anda memintanya secara berasingan.',
    },
  },
  {
    title: { en: 'Who sees it', ms: 'Siapa yang melihatnya' },
    text: {
      en: 'The people who run bookings at the house. The message travels through WhatsApp, under WhatsApp’s own terms. We never sell your details.',
      ms: 'Mereka yang mengurus tempahan di rumah. Mesej dihantar melalui WhatsApp, di bawah terma WhatsApp sendiri. Kami tidak sekali-kali menjual butiran anda.',
    },
  },
  {
    title: { en: 'How long we keep it', ms: 'Berapa lama kami simpan' },
    text: { en: 'Three months after your visit, then it is deleted.', ms: 'Tiga bulan selepas lawatan anda, kemudian dipadam.' },
  },
  {
    title: { en: 'Your choices', ms: 'Pilihan anda' },
    text: {
      en: `You can ask to see, correct or delete your details, or tell us to stop using them. Write to ${site.contact.email} and ${site.privacyContact.en} will answer.`,
      ms: `Anda boleh minta untuk melihat, membetulkan atau memadam butiran anda, atau minta kami berhenti menggunakannya. Tulis ke ${site.contact.email} dan ${site.privacyContact.ms} akan menjawab.`,
    },
  },
  {
    title: { en: 'This website', ms: 'Laman web ini' },
    text: {
      en: 'There are no advertising cookies. The site counts a few actions, such as opening directions, inside your own browser tab, and forgets them when you close it.',
      ms: 'Tiada kuki iklan. Laman ini mengira beberapa tindakan, seperti membuka arah, dalam tab pelayar anda sendiri, dan melupakannya bila anda menutupnya.',
    },
  },
];
