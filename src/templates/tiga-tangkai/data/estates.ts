import { b, type Bi } from '@/templates/tiga-tangkai/lib/i18n';
import type { CropId } from '@/templates/tiga-tangkai/components/grain/shapes';

/** TEMPLATE: made-up estates in real states. Names, sizes and yields are samples. */
export type Estate = { id: string; crop: CropId; name: string; state: Bi; size: string; output: Bi; mill: Bi; text: Bi; picture: Bi; pin: readonly [number, number] };

export const estates: readonly Estate[] = [
  {
    id: 'lembah-embun',
    crop: 'padi',
    name: 'Lembah Embun',
    state: b('Kedah', 'Kedah'),
    size: '640 ha',
    output: b('6,200 tonnes of paddy a year', '6,200 tan padi setahun'),
    mill: b('Rice mill, 3 tonnes an hour', 'Kilang beras, 3 tan sejam'),
    text: b(
      'Plots are planted in turn, so the harvest arrives over eight weeks and the mill is never rushed. Water leaving one band of plots is lifted back into the canal for the next.',
      'Petak ditanam bergilir, jadi tuaian sampai dalam tempoh lapan minggu dan kilang tidak terkejar-kejar. Air dari satu deretan petak dipam semula ke terusan untuk deretan seterusnya.',
    ),
    picture: b('Paddy plots from above, some green, some gold and some flooded, with canals and tracks between them', 'Petak padi dari atas, ada yang hijau, kuning dan digenangi air, dengan terusan dan laluan di antaranya'),
    pin: [40, 64],
  },
  {
    id: 'bukit-jalur',
    crop: 'jagung',
    name: 'Bukit Jalur',
    state: b('Kelantan', 'Kelantan'),
    size: '410 ha',
    output: b('3,100 tonnes of grain corn a year', '3,100 tan jagung bijian setahun'),
    mill: b('Dryer, three silos and a roller mill', 'Pengering, tiga silo dan kilang penggiling'),
    text: b(
      'Corn and legumes swap strips every season. The legumes feed the soil, and the grass edges between strips slow the rain on its way downhill.',
      'Jagung dan kekacang bertukar jalur setiap musim. Kekacang menyuburkan tanah, dan batas rumput di antaranya melambatkan air hujan yang turun bukit.',
    ),
    picture: b('Curved strips of green and ripe corn from above, with a drying shed and three silos', 'Jalur jagung hijau dan masak yang melengkung dari atas, dengan bangsal pengering dan tiga silo'),
    pin: [112, 76],
  },
  {
    id: 'bukit-merian',
    crop: 'lada',
    name: 'Bukit Merian',
    state: b('Sarawak', 'Sarawak'),
    size: '95 ha',
    output: b('280 tonnes of black pepper a year', '280 tan lada hitam setahun'),
    mill: b('Drying mats, cleaner and a small grinder', 'Para jemuran, pembersih dan pengisar kecil'),
    text: b(
      'Vines stand on terraces cut along the hill. The forest above them is never cleared. It holds the slope and keeps the stream running in dry months.',
      'Pokok lada berdiri di atas teres yang dipotong ikut bukit. Hutan di atasnya tidak pernah ditebang. Ia memegang cerun dan memastikan anak sungai terus mengalir pada musim kering.',
    ),
    picture: b('Pepper vines on red terraces from above, with a winding path and forest along the top', 'Pokok lada di teres tanah merah dari atas, dengan jalan berliku dan hutan di bahagian atas'),
    pin: [484, 252],
  },
];

export const estateById = (id: string) => estates.find((estate) => estate.id === id);
export const estateOf = (crop: CropId) => estates.find((estate) => estate.crop === crop);
