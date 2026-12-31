import { b } from '@/templates/tiga-tangkai/lib/i18n';

/** The words on the pages, in both languages. Facts that change live in their own data files. */
export const common = {
  skip: b('Skip to content', 'Terus ke kandungan'),
  home: b('Home', 'Utama'),
  menu: b('Menu', 'Menu'),
  close: b('Close', 'Tutup'),
  privacy: b('Privacy notice', 'Notis privasi'),
  behind: b('What this demo shows', 'Apa yang demo ini tunjuk'),
  demo: b('Tiga Tangkai is a made-up company. Its estates, figures, lots and address are demo content.', 'Tiga Tangkai ialah syarikat rekaan. Ladang, angka, lot dan alamatnya ialah kandungan demo.'),
  office: b('Sales office', 'Pejabat jualan'),
  grades: b('Grades', 'Gred'),
  packs: b('Packs', 'Pek'),
  sample: b('Sample figures', 'Angka contoh'),
};

export const story = {
  title: b('Three crops, milled where they grow.', 'Tiga tanaman, dikilang di tempat ia tumbuh.'),
  intro: b('Pick a crop and scroll. You will follow it from the stalk to the sack.', 'Pilih tanaman dan tatal ke bawah. Ikut perjalanannya dari tangkai ke guni.'),
  introStill: b('Pick a crop and follow it from the stalk to the sack.', 'Pilih tanaman dan ikut perjalanannya dari tangkai ke guni.'),
  crop: b('Crop', 'Tanaman'),
  millTitle: b('Choose how it is milled.', 'Pilih cara ia dikilang.'),
  grade: b('Grade', 'Gred'),
  touch: b('Run your cursor through the heap.', 'Lalukan kursor pada timbunan ini.'),
  sackTitle: b('Packed, tested, and numbered.', 'Dipek, diuji dan diberi nombor.'),
  sackText: b('The number on the sack tells you which plot it came from, the day it was cut and what the tests found.', 'Nombor pada guni memberitahu petak asalnya, hari ia dituai dan keputusan ujiannya.'),
  yours: b('Your choice', 'Pilihan anda'),
  ask: b('Ask for a price', 'Minta harga'),
  trace: b('Trace this lot', 'Jejak lot ini'),
};

export const home = {
  calendarTitle: b('Buy when the harvest comes in.', 'Beli bila tuaian masuk.'),
  calendarText: b('Pick a month to see what is in the field and what leaves the mill.', 'Pilih bulan untuk lihat apa yang ada di ladang dan apa yang keluar dari kilang.'),
  calendarMonth: b('Month', 'Bulan'),
  thisMonth: b('this month', 'bulan ini'),
  estatesTitle: b('Three estates, each with its own mill.', 'Tiga ladang, setiap satu ada kilang sendiri.'),
  estatesText: b('Nothing travels far before it is dried. That keeps the grain whole and the moisture where it should be.', 'Hasil tidak dibawa jauh sebelum dikeringkan. Bijirin kekal utuh dan kelembapannya terjaga.'),
  estatesAll: b('See the estates', 'Lihat ladang'),
  traceTitle: b('Got a sack? Read its story.', 'Ada guni? Baca kisahnya.'),
  traceText: b('Type the lot number printed under the weight.', 'Taip nombor lot yang dicetak di bawah berat.'),
  newsTitle: b('From the estates', 'Berita dari ladang'),
  newsAll: b('All news', 'Semua berita'),
  askTitle: b('Tell us what you need and where it is going.', 'Beritahu kami apa yang anda perlu dan ke mana hantarannya.'),
  askText: b('We reply with a price, a sample and the next lot that fits.', 'Kami balas dengan harga, sampel dan lot seterusnya yang sesuai.'),
};

export const cropsPage = {
  title: b('Three crops, nine grades.', 'Tiga tanaman, sembilan gred.'),
  intro: b('Everything we sell is something we planted. Open a crop to see its grades and specifications.', 'Semua yang kami jual, kami sendiri yang tanam. Buka satu tanaman untuk lihat gred dan spesifikasinya.'),
  open: b('Grades and specifications', 'Gred dan spesifikasi'),
  steps: b('From the stalk to the sack', 'Dari tangkai ke guni'),
  grown: b('Where it grows', 'Tempat ia tumbuh'),
  askGrade: b('Ask for this grade', 'Minta gred ini'),
  season: b('Right now', 'Sekarang'),
  others: b('Our other crops', 'Tanaman lain'),
};

export const estatesPage = {
  title: b('Land we know plot by plot.', 'Tanah yang kami kenal petak demi petak.'),
  intro: b('Three estates in three states, on the kind of land each crop likes best.', 'Tiga ladang di tiga negeri, di jenis tanah yang paling sesuai untuk setiap tanaman.'),
  map: b('Map of Malaysia with the three estates marked', 'Peta Malaysia dengan tiga ladang ditandakan'),
  size: b('Planted area', 'Keluasan bertanam'),
  output: b('Harvest', 'Tuaian'),
  mill: b('On site', 'Di tapak'),
  visitTitle: b('Buyers are welcome to visit.', 'Pembeli dialu-alukan melawat.'),
  visitText: b('Come during a harvest week, walk the plots and watch your lot being milled.', 'Datang pada minggu menuai, lihat sendiri petaknya dan tengok lot anda dikilang.'),
  visitLink: b('Arrange a visit', 'Atur lawatan'),
};

export const qualityPage = {
  title: b('Tested before it is sewn shut.', 'Diuji sebelum guni dijahit.'),
  intro: b('Every lot is sampled three times. If one test fails, the whole lot goes back.', 'Setiap lot diambil sampel tiga kali. Kalau satu ujian gagal, seluruh lot dipulangkan.'),
  checks: b('Three checks for every lot', 'Tiga pemeriksaan untuk setiap lot'),
  wasteTitle: b('Little is thrown away.', 'Hampir tiada yang dibuang.'),
  measureTitle: b('What we measure every year', 'Apa yang kami ukur setiap tahun'),
  measure: b('Measure', 'Ukuran'),
  certTitle: b('Certificates', 'Sijil'),
  certText: b(
    'A real company lists its certificates here, each with its number and expiry date, so a buyer can check it with the body that issued it. Tiga Tangkai is made up, so it holds none and shows none.',
    'Syarikat sebenar menyenaraikan sijilnya di sini, lengkap dengan nombor dan tarikh luput, supaya pembeli boleh menyemaknya dengan badan yang mengeluarkannya. Tiga Tangkai ialah rekaan, jadi ia tiada sijil dan tidak menunjukkan apa-apa sijil.',
  ),
};

export const checks = [
  { title: b('At the gate', 'Di pintu masuk'), text: b('Moisture and foreign matter, before anything is unloaded.', 'Kelembapan dan bendasing, sebelum apa-apa dipunggah.') },
  { title: b('After milling', 'Selepas dikilang'), text: b('Size, broken grains and colour, against the grade you ordered.', 'Saiz, bijirin hancur dan warna, ikut gred yang anda pesan.') },
  { title: b('Before sewing', 'Sebelum dijahit'), text: b('Weight and moisture again. A sample from every lot is kept for a year.', 'Berat dan kelembapan sekali lagi. Satu sampel daripada setiap lot disimpan setahun.') },
] as const;

export const waste = [
  { title: b('Husk', 'Sekam'), text: b('Burned to heat the paddy dryer. The ash goes back to the plots.', 'Dibakar untuk memanaskan pengering padi. Abunya kembali ke petak.') },
  { title: b('Bran', 'Dedak'), text: b('Sold the same day to oil pressers and bakers.', 'Dijual pada hari yang sama kepada pemerah minyak dan pembuat roti.') },
  { title: b('Cobs and stalks', 'Tongkol dan batang'), text: b('Shredded and left on the strips to feed the soil.', 'Dicincang dan ditinggalkan di jalur untuk menyuburkan tanah.') },
  { title: b('Water', 'Air'), text: b('Used in one band of plots, then lifted back for the next.', 'Digunakan di satu deretan petak, kemudian dipam semula untuk deretan seterusnya.') },
] as const;

export const measures = {
  years: ['2024', '2025', '2026'],
  rows: [
    { label: b('Water for a kilo of paddy', 'Air untuk sekilo padi'), values: ['1,720 L', '1,610 L', '1,480 L'] },
    { label: b('Dryer heat that comes from husk', 'Haba pengering daripada sekam'), values: ['64%', '78%', '91%'] },
    { label: b('Lots sent back after a failed test', 'Lot dipulangkan selepas gagal ujian'), values: ['3.1%', '2.4%', '1.6%'] },
    { label: b('Forest kept above the pepper terraces', 'Hutan dikekalkan di atas teres lada'), values: ['140 ha', '140 ha', '140 ha'] },
  ],
} as const;

export const tracePage = {
  title: b('Trace a lot.', 'Jejak lot.'),
  intro: b('Type the number printed on the sack, under the weight.', 'Taip nombor yang dicetak pada guni, di bawah berat.'),
  label: b('Lot number', 'Nombor lot'),
  submit: b('Trace', 'Jejak'),
  tryOne: b('No sack in front of you? Try one of these:', 'Tiada guni di depan anda? Cuba satu:'),
  none: b('We have no lot with that number. Check the letters after TT: P is paddy, J is corn and L is pepper.', 'Tiada lot dengan nombor itu. Semak huruf selepas TT: P untuk padi, J untuk jagung dan L untuk lada.'),
  empty: b('Type a lot number first.', 'Taip nombor lot dahulu.'),
  grown: b('Grown', 'Ditanam'),
  harvested: b('Cut', 'Dituai'),
  dried: b('Dried', 'Dikeringkan'),
  milled: b('Milled', 'Dikilang'),
  packed: b('Packed', 'Dipek'),
  bags: b('sacks of', 'guni,'),
  tests: b('What the tests found', 'Keputusan ujian'),
  result: b('Result', 'Keputusan'),
  limit: b('Our limit', 'Had kami'),
  test: b('Test', 'Ujian'),
  buy: b('Ask for this grade', 'Minta gred ini'),
};

export const companyPage = {
  title: b('Three growers who built one mill.', 'Tiga penanam yang membina satu kilang.'),
  intro: b(
    'In 1998 a paddy grower, a corn grower and a pepper grower were each selling raw crops to someone else’s mill. They put their savings together and built their own. The name means three stalks.',
    'Pada 1998, seorang penanam padi, seorang penanam jagung dan seorang penanam lada masing-masing menjual hasil mentah ke kilang orang lain. Mereka kumpul simpanan dan bina kilang sendiri. Dari situlah datangnya nama Tiga Tangkai.',
  ),
  timeline: b('How we got here', 'Perjalanan kami'),
  dealTitle: b('How we do business', 'Cara kami berurus niaga'),
  runTitle: b('How the company is run', 'Cara syarikat ditadbir'),
  factsTitle: b('At a glance', 'Sepintas lalu'),
};

export const timeline = [
  { year: '1998', text: b('One shared mill opens in Kedah, with a single dryer.', 'Sebuah kilang bersama dibuka di Kedah, dengan satu pengering.') },
  { year: '2006', text: b('Corn moves to its own estate in Kelantan.', 'Jagung berpindah ke ladang sendiri di Kelantan.') },
  { year: '2013', text: b('Pepper terraces are planted in Sarawak, below the forest line.', 'Teres lada ditanam di Sarawak, di bawah garisan hutan.') },
  { year: '2019', text: b('Every sack gets a printed lot number.', 'Setiap guni mula bercetak nombor lot.') },
  { year: '2026', text: b('Husk now supplies nine tenths of the dryer’s heat.', 'Sekam kini membekalkan sembilan persepuluh haba pengering.') },
] as const;

export const deals = [
  { title: b('One price, in writing', 'Satu harga, secara bertulis'), text: b('Price, weight, grade and delivery date are agreed before loading, and none of them changes after.', 'Harga, berat, gred dan tarikh hantar dipersetujui sebelum dimuatkan, dan tidak berubah selepas itu.') },
  { title: b('No interest, no late charges', 'Tiada faedah, tiada caj lewat'), text: b('Pay half when you order and half on delivery. If you need longer, tell us and we will agree a date.', 'Bayar separuh semasa pesan dan separuh semasa sampai. Kalau perlu masa lebih, beritahu kami dan kita tetapkan tarikh.') },
  { title: b('We say what is wrong', 'Kami beritahu kekurangannya'), text: b('If a lot has a flaw, you will hear it from us first, with a new price or a new lot.', 'Kalau satu lot ada kekurangan, anda dengar daripada kami dahulu, dengan harga baharu atau lot lain.') },
] as const;

export const governance = [
  { title: b('Board', 'Lembaga pengarah'), text: b('Five members: one from each founding family and two from outside. They meet every quarter.', 'Lima ahli: seorang daripada setiap keluarga pengasas dan dua orang luar. Mereka bermesyuarat setiap suku tahun.') },
  { title: b('Accounts', 'Akaun'), text: b('Checked by an outside auditor each year and shared with every member of staff.', 'Disemak juruaudit luar setiap tahun dan dikongsi dengan semua kakitangan.') },
  { title: b('Raising a concern', 'Menyuarakan masalah'), text: b('Staff, neighbours and buyers can write straight to the board. Nobody is penalised for asking.', 'Kakitangan, jiran dan pembeli boleh menulis terus kepada lembaga pengarah. Tiada siapa dihukum kerana bertanya.') },
] as const;

export const facts = [
  { label: b('Planted land', 'Tanah bertanam'), value: b('1,145 ha', '1,145 ha') },
  { label: b('Estates and mills', 'Ladang dan kilang'), value: b('3 of each', '3 setiap satu') },
  { label: b('Harvest in a year', 'Tuaian setahun'), value: b('9,580 tonnes', '9,580 tan') },
  { label: b('People on the team', 'Ahli pasukan'), value: b('212', '212 orang') },
] as const;

export const careersPage = {
  title: b('Work that you can see growing.', 'Kerja yang anda boleh lihat hasilnya.'),
  intro: b('Most of our people work on an estate. A few keep the paperwork moving in Shah Alam.', 'Kebanyakan kami bekerja di ladang. Beberapa orang menguruskan dokumen di Shah Alam.'),
  open: b('Open roles', 'Jawatan kosong'),
  apply: b('How to apply', 'Cara memohon'),
  applyText: b('Send a one-page letter and your phone number. We answer every one within two weeks, whichever way it goes.', 'Hantar surat semuka dan nombor telefon. Setiap permohonan kami jawab dalam dua minggu, sama ada berjaya atau tidak.'),
  demo: b('These are demo roles, so nobody is hiring.', 'Ini jawatan demo, jadi tiada pengambilan sebenar.'),
  week: b('Every role comes with', 'Setiap jawatan termasuk'),
};

export const roles = [
  { title: b('Mill technician', 'Juruteknik kilang'), place: b('Lembah Embun, Kedah', 'Lembah Embun, Kedah'), kind: b('Full time', 'Sepenuh masa'), text: b('Keep the huller, polisher and dryer running through two harvests a year. You have a skills certificate and like finding out why a machine sounds different today.', 'Pastikan mesin kupas, gilap dan pengering berjalan sepanjang dua musim menuai. Anda ada sijil kemahiran dan suka mencari sebab mesin berbunyi lain hari ini.') },
  { title: b('Agronomist, pepper', 'Ahli agronomi, lada'), place: b('Bukit Merian, Sarawak', 'Bukit Merian, Sarawak'), kind: b('Full time', 'Sepenuh masa'), text: b('Look after soil, shade and vine health on 95 hectares of terraces. You have a degree in agriculture and good boots.', 'Jaga tanah, teduhan dan kesihatan pokok di 95 hektar teres. Anda ada ijazah pertanian dan kasut but yang tahan lasak.') },
  { title: b('Export documents executive', 'Eksekutif dokumen eksport'), place: b('Shah Alam, Selangor', 'Shah Alam, Selangor'), kind: b('Full time, two days from home', 'Sepenuh masa, dua hari dari rumah'), text: b('Prepare the papers that travel with each container, and spot the mistake before customs does.', 'Sediakan dokumen yang dihantar bersama setiap kontena, dan kesan kesilapan sebelum kastam yang jumpa.') },
] as const;

export const perks = [
  b('Prayer breaks and a clean room for them', 'Masa solat dan ruang yang bersih'),
  b('A sack of rice a month', 'Seguni beras setiap bulan'),
  b('Paid training, on work time', 'Latihan berbayar, dalam waktu kerja'),
  b('A share of the harvest bonus', 'Bahagian bonus musim menuai'),
] as const;

export const askPage = {
  title: b('Ask for a price.', 'Minta harga.'),
  intro: b('Five minutes, and we reply within two working days.', 'Lima minit saja, dan kami balas dalam dua hari bekerja.'),
  product: b('What you need', 'Apa yang anda perlu'),
  you: b('Who we are talking to', 'Siapa yang menghubungi'),
  crop: b('Crop', 'Tanaman'),
  grade: b('Grade', 'Gred'),
  tonnes: b('Tonnes', 'Tan'),
  tonnesHint: b('From 1 tonne. Need less? Say so in the note.', 'Dari 1 tan. Perlu kurang? Tulis dalam nota.'),
  often: b('How often', 'Kekerapan'),
  oftens: [b('Once', 'Sekali'), b('Every month', 'Setiap bulan'), b('Every harvest', 'Setiap musim menuai')],
  place: b('Deliver to', 'Hantar ke'),
  placeHint: b('A town, or a port if it leaves Malaysia.', 'Nama bandar, atau pelabuhan kalau ke luar negara.'),
  month: b('Needed in', 'Diperlukan pada'),
  company: b('Company', 'Syarikat'),
  name: b('Your name', 'Nama anda'),
  email: b('Email', 'E-mel'),
  phone: b('Phone', 'Telefon'),
  notes: b('Anything else (optional)', 'Perkara lain (pilihan)'),
  consent: b('You may use these details to answer this enquiry. I have read the', 'Butiran ini boleh digunakan untuk menjawab pertanyaan ini. Saya sudah baca'),
  consentLink: b('privacy notice', 'notis privasi'),
  submit: b('Prepare my enquiry', 'Sediakan pertanyaan saya'),
  choose: b('Choose', 'Pilih'),
  fix: b('Some answers need another look. They are marked above.', 'Ada jawapan yang perlu disemak. Ia ditandakan di atas.'),
  doneTitle: b('Your enquiry is ready.', 'Pertanyaan anda sudah siap.'),
  doneDemo: b('Nothing has been sent, because this is a demo. On a real site, this goes straight to the sales office.', 'Tiada apa yang dihantar, kerana ini demo. Di laman sebenar, ia terus sampai ke pejabat jualan.'),
  doneLive: b('Check it, then open your email to send it.', 'Semak dahulu, kemudian buka e-mel untuk menghantarnya.'),
  send: b('Open my email', 'Buka e-mel saya'),
  again: b('Start another enquiry', 'Buat pertanyaan lain'),
  ref: b('Reference', 'Rujukan'),
  nextTitle: b('What happens next', 'Apa yang berlaku selepas ini'),
  next: [
    b('We match your needs to a lot, or to the next harvest.', 'Kami padankan keperluan anda dengan satu lot, atau dengan tuaian seterusnya.'),
    b('You get a fixed price and a one-kilo sample.', 'Anda terima harga tetap dan sampel sekilo.'),
    b('Once you agree in writing, we mill and load.', 'Selepas anda bersetuju secara bertulis, kami kilang dan muatkan.'),
  ],
  officeTitle: b('Prefer to talk?', 'Lebih suka bercakap terus?'),
};

export const errors = {
  crop: b('Choose a crop.', 'Pilih tanaman.'),
  grade: b('Choose a grade.', 'Pilih gred.'),
  tonnes: b('Enter a number of tonnes from 1 to 5,000.', 'Masukkan jumlah tan, 1 hingga 5,000.'),
  place: b('Tell us the town or port.', 'Beritahu kami bandar atau pelabuhan.'),
  company: b('Tell us your company’s name.', 'Beritahu kami nama syarikat anda.'),
  name: b('Tell us your name.', 'Beritahu kami nama anda.'),
  email: b('Enter an email address, such as name@company.com.', 'Masukkan alamat e-mel, contohnya nama@syarikat.com.'),
  phone: b('Enter a phone number with 8 to 15 digits, or leave it empty.', 'Masukkan nombor telefon, 8 hingga 15 digit, atau biarkan kosong.'),
  notes: b('Keep the note under 500 characters.', 'Ringkaskan nota kepada 500 aksara.'),
  consent: b('Tick the box so we can use your details to reply.', 'Tandakan kotak ini supaya kami boleh guna butiran anda untuk membalas.'),
} as const;

export const newsPage = {
  title: b('News from the estates.', 'Berita dari ladang.'),
  intro: b('Harvests, machines and the odd explanation.', 'Tuaian, mesin dan sedikit penerangan.'),
  back: b('All news', 'Semua berita'),
  next: b('Read next', 'Baca seterusnya'),
  minutes: b('min read', 'minit bacaan'),
};

export const missingPage = {
  title: b('Nothing planted here.', 'Tiada apa yang ditanam di sini.'),
  text: b('The page may have moved. These are the most useful places to go next.', 'Halaman ini mungkin sudah berpindah. Cuba salah satu tempat ini.'),
};
