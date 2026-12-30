import type { Bi } from '@/templates/anjung-telang/lib/i18n';

/**
 * The plan of the house, drawn on a 1000 × 700 grid (one unit is about 2 cm).
 *
 * TEMPLATE: measure the client's own floor and change these numbers. The plan
 * on the home page, the table picker and the visit page all draw from here.
 */

export type RoomId = 'laman' | 'anjung' | 'selasar' | 'ibu' | 'tengah' | 'dapur' | 'surau';

export type Room = {
  id: RoomId;
  name: string;
  gloss: Bi;
  about: Bi;
  x: number;
  y: number;
  w: number;
  h: number;
  /** Where on the site this room leads from the home page plan. */
  link?: { path: string; label: Bi };
  outdoors?: boolean;
};

export const rooms: readonly Room[] = [
  {
    id: 'anjung', name: 'Anjung', x: 270, y: 470, w: 190, h: 170,
    gloss: { en: 'the porch', ms: 'ruang depan' },
    about: { en: 'Up the tiled stairs, shoes off here. Two small tables that see everyone arrive.', ms: 'Naik tangga berjubin, tanggal kasut di sini. Dua meja kecil yang nampak semua orang sampai.' },
    link: { path: '/visit', label: { en: 'How to find us', ms: 'Cara ke sini' } },
  },
  {
    id: 'selasar', name: 'Selasar', x: 270, y: 60, w: 190, h: 400,
    gloss: { en: 'the long veranda', ms: 'beranda panjang' },
    about: { en: 'Low tables and floor cushions, with the breeze coming through the rail. The first to fill on a wet afternoon.', ms: 'Meja rendah dan kusyen lantai, angin masuk dari celah susur. Paling cepat penuh bila petang hujan.' },
    link: { path: '/book', label: { en: 'Book the veranda', ms: 'Tempah selasar' } },
  },
  {
    id: 'ibu', name: 'Rumah ibu', x: 470, y: 60, w: 290, h: 300,
    gloss: { en: 'the main room', ms: 'ruang utama' },
    about: { en: 'Chairs, fans and shutters on two sides. Best for grandparents and anyone with a laptop.', ms: 'Ada kerusi, kipas dan tingkap ram di dua sisi. Sesuai untuk atuk nenek, atau yang nak buka laptop.' },
    link: { path: '/story', label: { en: 'The story of the house', ms: 'Kisah rumah ini' } },
  },
  {
    id: 'tengah', name: 'Ruang tengah', x: 470, y: 370, w: 290, h: 270,
    gloss: { en: 'the long table', ms: 'meja panjang' },
    about: { en: 'One table, fourteen seats, and doors that slide shut.', ms: 'Satu meja, empat belas kerusi, dan pintu yang boleh ditutup.' },
    link: { path: '/gatherings', label: { en: 'Hold a gathering', ms: 'Buat majlis' } },
  },
  {
    id: 'dapur', name: 'Dapur', x: 770, y: 60, w: 200, h: 300,
    gloss: { en: 'the kitchen', ms: 'tempat memasak' },
    about: { en: 'Open hatch, so you can see what is coming off the steamer.', ms: 'Tingkap dapur terbuka, jadi anda nampak apa yang baru diangkat dari kukusan.' },
    link: { path: '/menu', label: { en: 'See the menu', ms: 'Lihat menu' } },
  },
  {
    id: 'surau', name: 'Surau', x: 770, y: 370, w: 200, h: 270,
    gloss: { en: 'the prayer room', ms: 'bilik solat' },
    about: { en: 'A quiet room with a place for wudu, telekung and sejadah. Open to every guest.', ms: 'Bilik yang tenang, ada tempat wuduk, telekung dan sejadah. Terbuka untuk semua tetamu.' },
    link: { path: '/visit', label: { en: 'Facilities', ms: 'Kemudahan' } },
  },
  {
    id: 'laman', name: 'Laman', x: 20, y: 60, w: 230, h: 580, outdoors: true,
    gloss: { en: 'the garden', ms: 'halaman rumah' },
    about: { en: 'Three tables under the butterfly pea trellis. The flowers in your rice grew here.', ms: 'Tiga meja di bawah para bunga telang. Bunga dalam nasi anda tumbuh di sini.' },
    link: { path: '/gallery', label: { en: 'Look around', ms: 'Tengok-tengok' } },
  },
];

export type Table = { id: string; room: RoomId; seats: number; min: number; x: number; y: number; shape: 'round' | 'square' | 'long' };

export const tables: readonly Table[] = [
  { id: 'L1', room: 'laman', seats: 4, min: 1, x: 105, y: 190, shape: 'round' },
  { id: 'L2', room: 'laman', seats: 4, min: 1, x: 160, y: 350, shape: 'round' },
  { id: 'L3', room: 'laman', seats: 6, min: 3, x: 110, y: 520, shape: 'round' },
  { id: 'A1', room: 'anjung', seats: 2, min: 1, x: 322, y: 545, shape: 'square' },
  { id: 'A2', room: 'anjung', seats: 2, min: 1, x: 408, y: 545, shape: 'square' },
  { id: 'S1', room: 'selasar', seats: 4, min: 1, x: 365, y: 145, shape: 'round' },
  { id: 'S2', room: 'selasar', seats: 4, min: 1, x: 365, y: 265, shape: 'round' },
  { id: 'S3', room: 'selasar', seats: 4, min: 1, x: 365, y: 385, shape: 'round' },
  { id: 'R1', room: 'ibu', seats: 2, min: 1, x: 540, y: 145, shape: 'square' },
  { id: 'R2', room: 'ibu', seats: 4, min: 1, x: 680, y: 145, shape: 'square' },
  { id: 'R3', room: 'ibu', seats: 4, min: 1, x: 540, y: 275, shape: 'square' },
  { id: 'R4', room: 'ibu', seats: 6, min: 3, x: 680, y: 275, shape: 'square' },
  { id: 'T1', room: 'tengah', seats: 14, min: 7, x: 615, y: 515, shape: 'long' },
];

export const roomById = (id: RoomId) => rooms.find((room) => room.id === id) as Room;

/** Whether a party can take this table: enough seats, and not a big table for a small party. */
export const fits = (table: Table, party: number) => party <= table.seats && party >= table.min;
