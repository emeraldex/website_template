import type { Bi } from '@/templates/anjung-telang/lib/i18n';

/**
 * Every picture on the site: file name, shape and alt text in both languages.
 * TEMPLATE: an Ahsan site is planned around 25 or more of the client's own
 * photos. Each drawing here is a stand-in for one of them.
 */
export type Shape = 'square' | 'wide' | 'tall';
export type GalleryGroup = 'house' | 'food' | 'garden';
export type Picture = { shape: Shape; alt: Bi; group: GalleryGroup };

export const pictures = {
  'house-morning': { shape: 'wide', group: 'house', alt: { en: 'The blue timber house on stilts in the morning, shutters open, palms on both sides', ms: 'Rumah kayu biru bertiang pada waktu pagi, tingkap terbuka, pokok palma di kiri kanan' } },
  'house-dusk': { shape: 'wide', group: 'house', alt: { en: 'The house at dusk with warm light in the doorway and windows', ms: 'Rumah pada waktu senja, cahaya hangat dari pintu dan tingkap' } },
  selasar: { shape: 'wide', group: 'house', alt: { en: 'The long veranda with low tables, floor cushions and a blue rail', ms: 'Selasar panjang dengan meja rendah, kusyen lantai dan susur biru' } },
  louvres: { shape: 'tall', group: 'house', alt: { en: 'White louvred shutters in a blue wall, a jar with one flower on the sill', ms: 'Tingkap ram putih di dinding biru, sebalang bunga di ambang' } },
  stair: { shape: 'tall', group: 'house', alt: { en: 'Front stairs covered in patterned tiles', ms: 'Tangga depan berjubin corak' } },
  kerawang: { shape: 'tall', group: 'house', alt: { en: 'Evening light through a carved timber panel', ms: 'Cahaya petang menembusi ukiran kerawang' } },
  'timber-joint': { shape: 'wide', group: 'house', alt: { en: 'A beam pegged through a post, with a mallet beside it', ms: 'Rasuk dipasak menembusi tiang, dengan tukul kayu di sebelah' } },
  'kitchen-shelf': { shape: 'wide', group: 'house', alt: { en: 'Kitchen shelves with jars, tiffin carriers and enamel cups', ms: 'Rak dapur dengan balang, mangkuk tingkat dan cawan enamel' } },
  'long-table': { shape: 'wide', group: 'house', alt: { en: 'The long table laid for a gathering, blue rice in the middle', ms: 'Meja panjang disusun untuk majlis, nasi biru di tengah' } },
  'prayer-room': { shape: 'tall', group: 'house', alt: { en: 'The prayer room: a green prayer mat, a carved screen and a small shelf', ms: 'Bilik solat: sejadah hijau, kerawang dan rak kecil' } },
  garden: { shape: 'wide', group: 'garden', alt: { en: 'A table under the butterfly pea trellis in the garden', ms: 'Meja di bawah para bunga telang di laman' } },
  rain: { shape: 'tall', group: 'garden', alt: { en: 'Rain past the veranda rail, a cup of kopi on the ledge', ms: 'Hujan di luar susur selasar, secawan kopi di birai' } },
  'drying-telang': { shape: 'wide', group: 'garden', alt: { en: 'Butterfly pea flowers drying on a woven tray, limes beside it', ms: 'Bunga telang dijemur atas nyiru, limau di sebelah' } },
  'coffee-pan': { shape: 'wide', group: 'food', alt: { en: 'Coffee beans roasting in an iron pan on patterned tiles', ms: 'Biji kopi disangai dalam kuali besi atas jubin bercorak' } },
  'kuih-tray': { shape: 'wide', group: 'food', alt: { en: 'A tray of kuih on banana leaf: seri muka, kuih lapis, ondeh-ondeh and keria', ms: 'Setalam kuih atas daun pisang: seri muka, kuih lapis, ondeh-ondeh dan keria' } },
  'nasi-kerabu': { shape: 'square', group: 'food', alt: { en: 'Blue rice with herbs, egg and sambal on banana leaf', ms: 'Nasi biru dengan ulam, telur dan sambal atas daun pisang' } },
  'nasi-lemak': { shape: 'square', group: 'food', alt: { en: 'Nasi lemak with sambal, egg, cucumber and peanuts', ms: 'Nasi lemak dengan sambal, telur, timun dan kacang' } },
  lempeng: { shape: 'square', group: 'food', alt: { en: 'Coconut pancakes with a bowl of curry', ms: 'Lempeng kelapa dengan semangkuk kari' } },
  cekodok: { shape: 'square', group: 'food', alt: { en: 'A blue bowl of banana fritters', ms: 'Semangkuk cekodok pisang' } },
  laksam: { shape: 'square', group: 'food', alt: { en: 'Laksam rolls in white gravy with herbs', ms: 'Laksam dalam kuah putih dengan ulam' } },
  'ondeh-ondeh': { shape: 'square', group: 'food', alt: { en: 'Ondeh-ondeh in grated coconut, one cut open', ms: 'Ondeh-ondeh bersalut kelapa, sebiji dibelah' } },
  'seri-muka': { shape: 'square', group: 'food', alt: { en: 'Four slices of seri muka on an enamel plate', ms: 'Empat potong seri muka atas pinggan enamel' } },
  'pulut-tai-tai': { shape: 'square', group: 'food', alt: { en: 'Blue-marbled pulut tai tai with a bowl of kaya', ms: 'Pulut tai tai bertompok biru dengan semangkuk kaya' } },
  keria: { shape: 'square', group: 'food', alt: { en: 'Six sweet potato rings glazed in palm sugar', ms: 'Enam kuih keria bersalut gula melaka' } },
  'bingka-ubi': { shape: 'square', group: 'food', alt: { en: 'Baked tapioca slices with a cup of black kopi', ms: 'Bingka ubi dengan secawan kopi O' } },
  'roti-jala': { shape: 'square', group: 'food', alt: { en: 'Rolled lace pancakes with curry', ms: 'Roti jala bergulung dengan kari' } },
  'kuih-lapis': { shape: 'square', group: 'food', alt: { en: 'Striped kuih lapis in blue, white and purple', ms: 'Kuih lapis berjalur biru, putih dan ungu' } },
  'teh-telang': { shape: 'square', group: 'food', alt: { en: 'Two glasses of butterfly pea tea, one blue, one purple with lime', ms: 'Dua gelas teh telang, satu biru, satu ungu selepas limau' } },
  'kopi-tumbuk': { shape: 'square', group: 'food', alt: { en: 'A steaming cup of black kopi and loose beans', ms: 'Secawan kopi O berasap dan biji kopi' } },
  'teh-tarik': { shape: 'square', group: 'food', alt: { en: 'A glass of teh tarik with foam', ms: 'Segelas teh tarik berbuih' } },
  'sirap-selasih': { shape: 'square', group: 'food', alt: { en: 'Rose syrup with basil seeds', ms: 'Sirap ros dengan biji selasih' } },
  'kelapa-muda': { shape: 'square', group: 'food', alt: { en: 'A young coconut with a straw', ms: 'Sebiji kelapa muda dengan penyedut minuman' } },
  'kopi-gula-melaka': { shape: 'square', group: 'food', alt: { en: 'Iced kopi with palm sugar beside a stack of gula melaka', ms: 'Kopi ais gula melaka di sebelah timbunan gula melaka' } },
} satisfies Record<string, Picture>;

export type PictureName = keyof typeof pictures;

export const sizeOf: Record<Shape, { width: number; height: number }> = {
  square: { width: 1000, height: 1000 },
  wide: { width: 1600, height: 1000 },
  tall: { width: 800, height: 1000 },
};

export const groups: readonly { id: GalleryGroup | 'all'; label: Bi }[] = [
  { id: 'all', label: { en: 'Everything', ms: 'Semua' } },
  { id: 'house', label: { en: 'The house', ms: 'Rumah' } },
  { id: 'garden', label: { en: 'Garden and weather', ms: 'Laman dan cuaca' } },
  { id: 'food', label: { en: 'From the kitchen', ms: 'Dari dapur' } },
];

/** The order pictures appear on the gallery page. */
export const galleryOrder: readonly PictureName[] = [
  'house-morning', 'stair', 'nasi-kerabu', 'selasar', 'teh-telang', 'louvres', 'garden', 'kuih-lapis', 'kuih-tray', 'kerawang', 'kopi-tumbuk',
  'long-table', 'rain', 'ondeh-ondeh', 'drying-telang', 'roti-jala', 'kitchen-shelf', 'prayer-room', 'pulut-tai-tai', 'coffee-pan', 'keria', 'house-dusk',
  'laksam', 'timber-joint', 'kelapa-muda', 'nasi-lemak', 'bingka-ubi', 'sirap-selasih',
];
