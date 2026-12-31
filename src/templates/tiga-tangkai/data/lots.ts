import type { CropId, Grade } from '@/templates/tiga-tangkai/components/grain/shapes';
import { b, type Bi } from '@/templates/tiga-tangkai/lib/i18n';

/**
 * TEMPLATE: sample lots for the tracing page. For a real client this list comes
 * from their own stock records, which is a separate piece of work.
 */
export type Lot = {
  id: string;
  crop: CropId;
  grade: Grade;
  plot: Bi;
  harvested: string;
  dried: Bi;
  milled: string;
  packed: string;
  bags: number;
  weight: number;
  tests: readonly { label: Bi; value: string; limit: string }[];
};

const moisture = b('Moisture', 'Kelembapan');
const foreign = b('Foreign matter', 'Bendasing');

export const lots: readonly Lot[] = [
  { id: 'TT-P-0142', crop: 'padi', grade: 1, plot: b('Plots 31 to 38', 'Petak 31 hingga 38'), harvested: '2026-09-08', dried: b('19 hours in the husk-fired dryer', '19 jam dalam pengering sekam'), milled: '2026-09-15', packed: '2026-09-15', bags: 480, weight: 25, tests: [{ label: moisture, value: '13.6%', limit: '14%' }, { label: b('Broken', 'Hancur'), value: '3.8%', limit: '5%' }, { label: foreign, value: '0.04%', limit: '0.1%' }] },
  { id: 'TT-P-0147', crop: 'padi', grade: 0, plot: b('Plots 12 and 13', 'Petak 12 dan 13'), harvested: '2026-09-21', dried: b('21 hours in the husk-fired dryer', '21 jam dalam pengering sekam'), milled: '2026-09-29', packed: '2026-09-30', bags: 200, weight: 25, tests: [{ label: moisture, value: '13.9%', limit: '14%' }, { label: b('Broken', 'Hancur'), value: '4.4%', limit: '6%' }, { label: foreign, value: '0.09%', limit: '0.2%' }] },
  { id: 'TT-J-0088', crop: 'jagung', grade: 1, plot: b('Strips 4 and 9', 'Jalur 4 dan 9'), harvested: '2026-10-06', dried: b('Six days on the cob', 'Enam hari pada tongkol'), milled: '2026-10-19', packed: '2026-10-20', bags: 320, weight: 25, tests: [{ label: moisture, value: '12.7%', limit: '13%' }, { label: b('Within 0.6–1.4 mm', 'Dalam 0.6–1.4 mm'), value: '97%', limit: '95%' }, { label: foreign, value: '0.11%', limit: '0.2%' }] },
  { id: 'TT-J-0091', crop: 'jagung', grade: 2, plot: b('Strip 11', 'Jalur 11'), harvested: '2026-10-14', dried: b('Six days on the cob', 'Enam hari pada tongkol'), milled: '2026-10-27', packed: '2026-10-28', bags: 600, weight: 10, tests: [{ label: moisture, value: '12.4%', limit: '13%' }, { label: b('Under 0.3 mm', 'Bawah 0.3 mm'), value: '98%', limit: '95%' }, { label: foreign, value: '0.05%', limit: '0.1%' }] },
  { id: 'TT-L-0036', crop: 'lada', grade: 0, plot: b('Terraces 6 to 10', 'Teres 6 hingga 10'), harvested: '2026-07-11', dried: b('Five days in the sun', 'Lima hari dijemur'), milled: '2026-07-18', packed: '2026-07-20', bags: 150, weight: 25, tests: [{ label: moisture, value: '11.3%', limit: '12%' }, { label: b('Weight per litre', 'Berat seliter'), value: '572 g', limit: '550 g' }, { label: foreign, value: '0.6%', limit: '1%' }] },
  { id: 'TT-L-0041', crop: 'lada', grade: 1, plot: b('Terraces 14 and 15', 'Teres 14 dan 15'), harvested: '2026-08-02', dried: b('Four days in the sun', 'Empat hari dijemur'), milled: '2026-08-24', packed: '2026-08-24', bags: 240, weight: 10, tests: [{ label: moisture, value: '11.6%', limit: '12%' }, { label: b('Within 1–2 mm', 'Dalam 1–2 mm'), value: '96%', limit: '95%' }, { label: foreign, value: '0.3%', limit: '0.5%' }] },
];

/** Accepts "tt p 0142", "TT-P-0142", "p0142" and so on. */
export function findLot(typed: string) {
  const tidy = typed.toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^LOT/, '').replace(/^TT/, '');
  return tidy ? lots.find((lot) => lot.id.replace(/[^A-Z0-9]/g, '').slice(2) === tidy) : undefined;
}

/** The newest lot of a crop, printed on the demo sack. */
export const sampleLot = (crop: CropId, grade: Grade) => (lots.find((lot) => lot.crop === crop && lot.grade === grade) ?? lots.find((lot) => lot.crop === crop) ?? lots[0]).id;
