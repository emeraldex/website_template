import { b, type Bi } from '@/templates/tiga-tangkai/lib/i18n';
import type { CropId } from '@/templates/tiga-tangkai/components/grain/shapes';

/** TEMPLATE: what the company sells. Every specification is a sample, not a tested result. */
export type GradeInfo = { name: Bi; use: Bi; packs: string; spec: readonly { label: Bi; value: Bi }[] };
export type Crop = {
  id: CropId;
  /** The plant, and what it is sold as. */
  name: Bi;
  product: Bi;
  /** As printed on the sack. */
  sack: string;
  line: Bi;
  about: Bi;
  steps: readonly { title: Bi; text: Bi }[];
  grades: readonly [GradeInfo, GradeInfo, GradeInfo];
  estate: string;
  picture: Bi;
};

const moisture = b('Moisture, at most', 'Kelembapan, paling tinggi');
const foreign = b('Foreign matter, at most', 'Bendasing, paling tinggi');
const same = (value: string): Bi => b(value, value);

export const crops: readonly Crop[] = [
  {
    id: 'padi',
    name: b('Paddy', 'Padi'),
    product: b('Rice', 'Beras'),
    sack: 'BERAS',
    line: b('Long grain, two harvests a year.', 'Bijirin panjang, dua kali tuai setahun.'),
    about: b(
      'Our paddy grows on flat, canal-fed land in Kedah. It is dried within a day of cutting and milled a few hundred metres from the field, so fewer grains crack on the way.',
      'Padi kami tumbuh di tanah rata yang diairi terusan di Kedah. Ia dikeringkan dalam masa sehari selepas dituai dan dikilang beberapa ratus meter saja dari bendang, jadi kurang bijirin yang patah.',
    ),
    steps: [
      { title: b('Cut', 'Tuai'), text: b('Harvested when four in five grains have turned gold.', 'Dituai bila empat daripada lima bijirin sudah kuning keemasan.') },
      { title: b('Dry', 'Kering'), text: b('Brought down to 14% moisture over a husk-fired dryer.', 'Diturunkan ke kelembapan 14% dengan pengering berbahan api sekam.') },
      { title: b('Hull', 'Kupas'), text: b('The husk comes off. Brown rice stops here.', 'Sekam dibuang. Beras perang siap di sini.') },
      { title: b('Polish and sort', 'Gilap dan asing'), text: b('Bran is polished off, then whole and broken grains are sieved apart.', 'Dedak digilap, kemudian bijirin utuh dan hancur diasingkan.') },
    ],
    grades: [
      { name: b('Brown', 'Perang'), use: b('The bran stays on, for a nutty bite. For retail packs and healthy meal kitchens.', 'Dedaknya kekal, jadi lebih rangup dan berlemak. Untuk pek runcit dan dapur makanan sihat.'), packs: '5, 25 kg', spec: [{ label: moisture, value: same('14%') }, { label: b('Broken, at most', 'Hancur, paling tinggi'), value: same('6%') }, { label: foreign, value: same('0.2%') }] },
      { name: b('White', 'Putih'), use: b('Polished and sorted whole. For the family pot, restaurants and caterers.', 'Digilap dan dipilih yang utuh. Untuk periuk di rumah, restoran dan katering.'), packs: '5, 10, 25 kg', spec: [{ label: moisture, value: same('14%') }, { label: b('Broken, at most', 'Hancur, paling tinggi'), value: same('5%') }, { label: foreign, value: same('0.1%') }] },
      { name: b('Broken', 'Hancur'), use: b('Small pieces that cook soft and grind fast. For porridge, noodles and rice flour.', 'Serpihan kecil yang cepat lembut dan mudah dikisar. Untuk bubur, mi dan tepung beras.'), packs: '25, 50 kg', spec: [{ label: moisture, value: same('14%') }, { label: b('Piece length', 'Panjang serpihan'), value: b('a quarter to half a grain', 'suku hingga separuh bijirin') }, { label: foreign, value: same('0.3%') }] },
    ],
    estate: 'lembah-embun',
    picture: b('A ripe ear of paddy with two leaves', 'Setangkai padi masak dengan dua helai daun'),
  },
  {
    id: 'jagung',
    name: b('Corn', 'Jagung'),
    product: b('Grain corn', 'Jagung bijian'),
    sack: 'JAGUNG',
    line: b('Dried on the cob, then cracked to size.', 'Dikeringkan pada tongkol, kemudian dipecah ikut saiz.'),
    about: b(
      'Grain corn grows in curved strips that follow the slope in Kelantan, so rain soaks in and the soil stays put. The dryer and three silos stand in the middle of the farm.',
      'Jagung bijian ditanam dalam jalur melengkung ikut cerun di Kelantan, supaya hujan meresap dan tanah tidak lari. Pengering dan tiga silo berdiri di tengah-tengah ladang.',
    ),
    steps: [
      { title: b('Pick', 'Petik'), text: b('Cobs are left on the plant until the husks are papery.', 'Tongkol dibiarkan di pokok sampai kelopaknya kering.') },
      { title: b('Dry', 'Kering'), text: b('Dried slowly on the cob, so the kernels do not split.', 'Dikeringkan perlahan pada tongkol supaya bijinya tidak retak.') },
      { title: b('Shell', 'Lerai'), text: b('Kernels are rubbed off and the cobs go back to the field.', 'Biji dileraikan dan tongkol kembali ke ladang.') },
      { title: b('Crack and sieve', 'Pecah dan ayak'), text: b('Rolled once for grits, three times for fine meal.', 'Digiling sekali untuk kasar, tiga kali untuk halus.') },
    ],
    grades: [
      { name: b('Whole', 'Biji'), use: b('Clean dry kernels. For snack makers and feed mills.', 'Biji kering yang bersih. Untuk pembuat snek dan kilang makanan ternakan.'), packs: '25, 50 kg', spec: [{ label: moisture, value: same('14%') }, { label: b('Split kernels, at most', 'Biji pecah, paling tinggi'), value: same('4%') }, { label: foreign, value: same('0.5%') }] },
      { name: b('Grits', 'Kasar'), use: b('Coarse and even. For cereal, coatings and corn tea.', 'Kasar dan sekata. Untuk bijirin sarapan, salutan dan teh jagung.'), packs: '10, 25 kg', spec: [{ label: moisture, value: same('13%') }, { label: b('Size', 'Saiz'), value: same('0.6–1.4 mm') }, { label: foreign, value: same('0.2%') }] },
      { name: b('Fine meal', 'Halus'), use: b('Soft and golden. For kuih, bread and batter.', 'Lembut dan kuning keemasan. Untuk kuih, roti dan adunan goreng.'), packs: '1, 10, 25 kg', spec: [{ label: moisture, value: same('13%') }, { label: b('Size', 'Saiz'), value: b('under 0.3 mm', 'bawah 0.3 mm') }, { label: foreign, value: same('0.1%') }] },
    ],
    estate: 'bukit-jalur',
    picture: b('A cob of corn with its husks peeled back', 'Setongkol jagung dengan kelopak yang diselak'),
  },
  {
    id: 'lada',
    name: b('Pepper', 'Lada'),
    product: b('Black pepper', 'Lada hitam'),
    sack: 'LADA',
    line: b('Hill grown, picked by the spike.', 'Ditanam di bukit, dipetik setangkai demi setangkai.'),
    about: b(
      'The vines climb posts on red hill soil in Sarawak, below a belt of forest that we leave standing. Spikes are picked green and turn black as they dry in the sun.',
      'Pokoknya memanjat junjung di tanah bukit yang merah di Sarawak, di bawah hutan yang kami biarkan berdiri. Tangkainya dipetik hijau dan bertukar hitam bila dijemur.',
    ),
    steps: [
      { title: b('Pick', 'Petik'), text: b('A spike is ready when one or two berries turn red.', 'Setangkai sedia dipetik bila satu dua biji mula merah.') },
      { title: b('Thresh', 'Lerai'), text: b('Berries are loosened from the spike and rinsed.', 'Biji dileraikan dari tangkai dan dibilas.') },
      { title: b('Sun dry', 'Jemur'), text: b('Four to five days on raised mats, turned by the hour.', 'Empat hingga lima hari di atas para, dibalikkan setiap jam.') },
      { title: b('Crack or grind', 'Pecah atau kisar'), text: b('Done only when you order, because the aroma fades.', 'Dibuat hanya bila ada pesanan, sebab aromanya cepat hilang.') },
    ],
    grades: [
      { name: b('Whole', 'Biji'), use: b('Heavy black berries. For exporters and pepper mills.', 'Biji hitam yang berat. Untuk pengeksport dan pengisar lada.'), packs: '1, 25, 50 kg', spec: [{ label: moisture, value: same('12%') }, { label: b('Weight per litre, at least', 'Berat seliter, paling rendah'), value: same('550 g') }, { label: foreign, value: same('1%') }] },
      { name: b('Cracked', 'Pecah'), use: b('Broken open so the pale heart shows. For steaks, sauces and marinades.', 'Dipecah sampai nampak isi putihnya. Untuk stik, sos dan perapan.'), packs: '1, 10, 25 kg', spec: [{ label: moisture, value: same('12%') }, { label: b('Size', 'Saiz'), value: same('1–2 mm') }, { label: foreign, value: same('0.5%') }] },
      { name: b('Ground', 'Kisar'), use: b('Fine and strong. For soup kitchens, seasoning blends and retail jars.', 'Halus dan kuat rasanya. Untuk kedai sup, campuran perencah dan balang runcit.'), packs: '1, 10, 25 kg', spec: [{ label: moisture, value: same('12%') }, { label: b('Size', 'Saiz'), value: b('under 0.5 mm', 'bawah 0.5 mm') }, { label: foreign, value: same('0.5%') }] },
    ],
    estate: 'bukit-merian',
    picture: b('A pepper vine with three spikes of berries', 'Dahan lada dengan tiga tangkai buah'),
  },
];

export function cropById(id: string) {
  return crops.find((crop) => crop.id === id);
}
