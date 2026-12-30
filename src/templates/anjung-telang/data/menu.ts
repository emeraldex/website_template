import type { Bi } from '@/templates/anjung-telang/lib/i18n';

/**
 * TEMPLATE: demo menu with invented dishes and prices in ringgit. Each dish
 * belongs to the hours it is cooked in, so the menu page, the home page slider
 * and "on now" all follow from this list.
 */

export type SessionId = 'pagi' | 'tengah' | 'petang' | 'malam';
export type TagId = 'veg' | 'vegan' | 'nuts' | 'spicy';

export type Session = { id: SessionId; from: number; to: number; name: Bi; line: Bi; images: readonly [string, string] };

const h = (hours: number) => hours * 60;

export const sessions: readonly Session[] = [
  {
    id: 'pagi', from: h(8), to: h(11.5),
    name: { en: 'Morning', ms: 'Pagi' },
    line: { en: 'Rice in the leaf, pancakes off the griddle.', ms: 'Nasi dalam daun, lempeng panas dari kuali.' },
    images: ['nasi-lemak', 'lempeng'],
  },
  {
    id: 'tengah', from: h(11.5), to: h(15),
    name: { en: 'Midday', ms: 'Tengah hari' },
    line: { en: 'Full plates, and the blue rice comes out.', ms: 'Hidangan penuh, dan nasi biru mula keluar.' },
    images: ['nasi-kerabu', 'laksam'],
  },
  {
    id: 'petang', from: h(15), to: h(18.5),
    name: { en: 'Afternoon', ms: 'Petang' },
    line: { en: 'Kuih while it is still warm. When a tray is finished, it is finished.', ms: 'Kuih semasa masih hangat. Habis setalam, habislah.' },
    images: ['ondeh-ondeh', 'seri-muka'],
  },
  {
    id: 'malam', from: h(18.5), to: h(22),
    name: { en: 'Evening', ms: 'Malam' },
    line: { en: 'Curry, lace pancakes and a long pot of kopi.', ms: 'Kari, roti jala dan seteko kopi untuk duduk lama.' },
    images: ['roti-jala', 'kuih-lapis'],
  },
];

export const drinksIntro = {
  name: { en: 'Drinks, all day', ms: 'Minuman, sepanjang hari' } satisfies Bi,
  line: { en: 'Poured from eight in the morning until we close.', ms: 'Dibancuh dari lapan pagi hingga kami tutup.' } satisfies Bi,
};

export const tags: Record<TagId, { label: Bi }> = {
  veg: { label: { en: 'No meat', ms: 'Tanpa daging' } },
  vegan: { label: { en: 'Vegan', ms: 'Vegan' } },
  spicy: { label: { en: 'Spicy', ms: 'Pedas' } },
  nuts: { label: { en: 'Contains nuts', ms: 'Ada kekacang' } },
};

export type Dish = {
  id: string;
  /** Dish names stay in Malay in both languages. */
  name: string;
  about: Bi;
  price: number;
  /** The hours it is served, or 'drink' for the all-day list. */
  when: SessionId | 'drink';
  tags: readonly TagId[];
  image?: string;
};

export const dishes: readonly Dish[] = [
  { id: 'nasi-lemak', name: 'Nasi lemak daun', when: 'pagi', price: 14, tags: ['spicy', 'nuts'], image: 'nasi-lemak', about: { en: 'Coconut rice in banana leaf, sambal cooked down for two hours, egg, cucumber and peanuts.', ms: 'Nasi santan dalam daun pisang, sambal dimasak dua jam, telur, timun dan kacang.' } },
  { id: 'lempeng', name: 'Lempeng kelapa', when: 'pagi', price: 12, tags: ['spicy'], image: 'lempeng', about: { en: 'Two thick coconut pancakes with chicken curry for dipping.', ms: 'Dua keping lempeng kelapa tebal, dicicah kari ayam.' } },
  { id: 'cekodok', name: 'Cekodok pisang', when: 'pagi', price: 7, tags: ['vegan', 'veg'], image: 'cekodok', about: { en: 'Banana fritters from very ripe pisang emas. Eight to a bowl.', ms: 'Pisang emas yang betul-betul ranum, digoreng. Lapan biji semangkuk.' } },
  { id: 'nasi-kerabu', name: 'Nasi kerabu telang', when: 'tengah', price: 22, tags: ['spicy'], image: 'nasi-kerabu', about: { en: 'Rice dyed with butterfly pea from the garden, five raw herbs, toasted coconut, salted egg.', ms: 'Nasi biru bunga telang dari laman, lima jenis ulam, kerisik dan telur masin.' } },
  { id: 'laksam', name: 'Laksam', when: 'tengah', price: 18, tags: [], image: 'laksam', about: { en: 'Soft rice rolls in white coconut gravy, with herbs and a spoon of sambal on the side.', ms: 'Gulungan beras lembut dalam kuah putih bersantan, dengan ulam dan sesudu sambal.' } },
  { id: 'nasi-ulam', name: 'Nasi ulam kampung', when: 'tengah', price: 17, tags: ['vegan', 'veg'], about: { en: 'Cold rice tossed with herbs cut that morning, toasted coconut and lime.', ms: 'Nasi sejuk digaul dengan ulam yang dipotong pagi itu, kerisik dan limau.' } },
  { id: 'ondeh-ondeh', name: 'Ondeh-ondeh', when: 'petang', price: 8, tags: ['vegan', 'veg'], image: 'ondeh-ondeh', about: { en: 'Pandan and sweet potato, with palm sugar that bursts. Eat each one whole.', ms: 'Pandan dan keledek, gula melaka pecah di dalam. Makan sebiji sekali suap.' } },
  { id: 'seri-muka', name: 'Seri muka', when: 'petang', price: 7, tags: ['veg'], image: 'seri-muka', about: { en: 'Pandan custard steamed onto salted glutinous rice.', ms: 'Kastard pandan dikukus di atas pulut yang ada masinnya.' } },
  { id: 'pulut-tai-tai', name: 'Pulut tai tai', when: 'petang', price: 8, tags: ['veg'], image: 'pulut-tai-tai', about: { en: 'Blue-marbled rice pressed overnight, with our own kaya.', ms: 'Pulut bertompok biru, ditekan semalaman, dengan kaya buatan sendiri.' } },
  { id: 'keria', name: 'Kuih keria', when: 'petang', price: 6, tags: ['vegan', 'veg'], image: 'keria', about: { en: 'Sweet potato rings tossed in palm sugar until it sets.', ms: 'Gelang keledek digaul gula melaka sampai kering menyalut.' } },
  { id: 'bingka-ubi', name: 'Bingka ubi', when: 'petang', price: 7, tags: ['veg'], image: 'bingka-ubi', about: { en: 'Baked tapioca and coconut milk, dark on top. Good with black kopi.', ms: 'Ubi kayu dan santan dibakar sampai garing di atas. Ngam dengan kopi O.' } },
  { id: 'roti-jala', name: 'Roti jala', when: 'malam', price: 19, tags: [], image: 'roti-jala', about: { en: 'Turmeric lace pancakes, rolled, with chicken and potato curry.', ms: 'Roti jala kunyit digulung, dengan kari ayam dan kentang.' } },
  { id: 'nasi-minyak', name: 'Nasi minyak dalca', when: 'malam', price: 26, tags: ['nuts'], about: { en: 'Ghee rice, beef cooked slowly in spices, lentil dalca and pineapple relish.', ms: 'Nasi minyak sapi, daging masak rempah perlahan, dalca dan pajeri nanas.' } },
  { id: 'kuih-lapis', name: 'Kuih lapis telang', when: 'malam', price: 7, tags: ['vegan', 'veg'], image: 'kuih-lapis', about: { en: 'Nine steamed layers. Peel them one at a time.', ms: 'Sembilan lapis dikukus. Kupas satu-satu.' } },
  { id: 'teh-telang', name: 'Teh telang limau', when: 'drink', price: 9, tags: ['vegan', 'veg'], image: 'teh-telang', about: { en: 'Butterfly pea tea, iced. Squeeze the lime and the blue turns purple.', ms: 'Teh bunga telang berais. Perah limau, birunya jadi ungu.' } },
  { id: 'kopi-tumbuk', name: 'Kopi tumbuk', when: 'drink', price: 6, tags: ['vegan', 'veg'], image: 'kopi-tumbuk', about: { en: 'Beans roasted in the pan, pounded by hand, served black.', ms: 'Biji kopi disangai dalam kuali, ditumbuk tangan, dihidang O.' } },
  { id: 'teh-tarik', name: 'Teh tarik', when: 'drink', price: 5.5, tags: ['veg'], image: 'teh-tarik', about: { en: 'Pulled high, so it arrives with a proper head of foam.', ms: 'Ditarik tinggi supaya buihnya menjadi.' } },
  { id: 'sirap-selasih', name: 'Sirap selasih', when: 'drink', price: 6, tags: ['vegan', 'veg'], image: 'sirap-selasih', about: { en: 'Rose syrup, basil seeds, crushed ice.', ms: 'Sirap ros, biji selasih, ais hancur.' } },
  { id: 'kelapa-muda', name: 'Kelapa muda', when: 'drink', price: 10, tags: ['vegan', 'veg'], image: 'kelapa-muda', about: { en: 'A whole young coconut, opened when you order.', ms: 'Sebiji kelapa muda, dibuka bila anda pesan.' } },
  { id: 'kopi-gula-melaka', name: 'Kopi gula melaka ais', when: 'drink', price: 11, tags: ['veg'], image: 'kopi-gula-melaka', about: { en: 'Kopi over milk, with palm sugar at the bottom. Stir it, or don’t.', ms: 'Kopi atas susu, gula melaka di dasar. Nak kacau atau tidak, ikut suka.' } },
];

/** The session being served at a minute of the day; before opening, the first one. */
export function sessionAt(minutes: number): Session {
  return sessions.find((s) => minutes >= s.from && minutes < s.to) ?? (minutes < sessions[0].from ? sessions[0] : sessions[sessions.length - 1]);
}

export const dishesFor = (when: Dish['when']) => dishes.filter((dish) => dish.when === when);
