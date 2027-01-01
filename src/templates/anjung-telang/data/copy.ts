import type { Bi } from '@/templates/anjung-telang/lib/i18n';

/**
 * The words on the pages, in both languages, grouped by page. Facts that change
 * (hours, menu, rooms, prices) live in their own data files.
 */
const b = (en: string, ms: string): Bi => ({ en, ms });

export const common = {
  skip: b('Skip to content', 'Terus ke kandungan'),
  home: b('home', 'laman utama'),
  menuOpen: b('Open the menu', 'Buka menu'),
  menuClose: b('Close', 'Tutup'),
  whereTo: b('Where to?', 'Nak ke mana?'),
  directions: b('Directions on Google Maps', 'Arah di Google Maps'),
  reviews: b('Read or leave a Google review', 'Baca atau tulis ulasan Google'),
  call: b('Call the house', 'Telefon rumah'),
  hours: b('Hours', 'Waktu buka'),
  find: b('Find us', 'Cari kami'),
  follow: b('Follow', 'Ikuti'),
  privacy: b('Privacy notice', 'Notis privasi'),
  behind: b('What this demo shows', 'Apa yang demo ini tunjuk'),
  demo: b('Anjung Telang is a made-up cafe. The menu, prices, address and pictures are demo content.', 'Anjung Telang ialah kafe rekaan. Menu, harga, alamat dan gambar ialah kandungan demo.'),
  onNow: b('On now', 'Sedang dihidang'),
};

export const home = {
  title: b('A blue timber house that cooks by the hour.', 'Rumah kayu biru yang memasak ikut waktu.'),
  intro: b('Kopi, kuih and full plates in Kampung Baru, from eight in the morning until ten at night.', 'Kopi, kuih dan hidangan penuh di Kampung Baru, dari lapan pagi hingga sepuluh malam.'),
  seeMenu: b('See the menu', 'Lihat menu'),
  storyLabel: b('The house, from drawing to table', 'Rumah ini, dari lukisan hingga ke meja'),
  scrollCue: b('Scroll to build it', 'Skrol untuk membinanya'),
  scrollShort: b('Scroll', 'Skrol'),
  skip: b('Skip', 'Langkau'),
  skipRest: b('to the kitchen', 'ke dapur'),
  buildTitle: b('Twelve posts, then board by board.', 'Dua belas tiang, kemudian sekeping demi sekeping.'),
  buildText: b('High enough for the wind to pass underneath, with shutters as wide as the walls.', 'Cukup tinggi untuk angin lalu di bawah, dengan tingkap selebar dinding.'),
  porch: b('Shoes off at the porch.', 'Kasut tanggal di anjung.'),
  tableTitle: b('Your table is laid.', 'Meja anda sudah siap.'),
  tableText: b('Choose the exact seat from the plan of the house, or see what is cooking first.', 'Pilih tempat duduk terus dari pelan rumah, atau tengok dulu apa yang sedang dimasak.'),
  tableBook: b('Choose your table', 'Pilih meja anda'),
  stillBuilt: b('The finished house: blue boards, white shutters, a tiled roof and a tiled stair up to the porch.', 'Rumah yang sudah siap: papan biru, tingkap putih, bumbung genting dan tangga berjubin naik ke anjung.'),
  stillTable: b('A long timber table laid with blue rice, kuih and glasses of blue tea, under three woven lamps.', 'Meja kayu panjang dengan nasi biru, kuih dan gelas teh biru, di bawah tiga lampu anyaman.'),
  slider: b('Time of day', 'Waktu'),
  sliderHelp: b('Slide through the day', 'Gerakkan ikut waktu'),
  backToNow: b('Back to now', 'Kembali ke sekarang'),
  served: b('From the kitchen', 'Dari dapur'),
  planTitle: b('Choose your corner before you leave home.', 'Pilih sudut anda sebelum keluar rumah.'),
  planIntro: b('This is the real plan of the house. Tap a room to see what it is like, then book the exact table you want.', 'Ini pelan sebenar rumah. Tekan satu ruang untuk tahu suasananya, kemudian tempah meja yang anda nak.'),
  limeTitle: b('Now squeeze the lime.', 'Sekarang, perah limau.'),
  limeText: b('Teh telang arrives blue. The lime on the side turns it purple, and children will want to do it twice.', 'Teh telang sampai dalam warna biru. Limau di tepi menukarnya jadi ungu, dan budak-budak mesti nak buat dua kali.'),
  limeDo: b('Squeeze the lime', 'Perah limau'),
  limeAgain: b('Pour a fresh glass', 'Tuang gelas baharu'),
  limeBlue: b('A glass of blue tea', 'Segelas teh biru'),
  limePurple: b('The tea has turned purple', 'Teh sudah bertukar ungu'),
  limeMore: b('Why it changes colour', 'Kenapa warnanya bertukar'),
  gatherTitle: b('Bring everyone.', 'Bawa semua orang.'),
  gatherText: b('Fourteen around the long table, or sixty in the garden with the lamps on. Tell us the date and we will reply with a menu and a price.', 'Empat belas orang di meja panjang, atau enam puluh di laman dengan lampu terpasang. Beritahu tarikh, kami balas dengan menu dan harga.'),
  gatherLink: b('Plan a gathering', 'Rancang majlis'),
  journalTitle: b('From the journal', 'Dari jurnal'),
  journalAll: b('All articles', 'Semua artikel'),
  visitTitle: b('Up the tiled stairs, shoes off at the porch.', 'Naik tangga berjubin, kasut tanggal di anjung.'),
};

export const menuCopy = {
  title: b('The menu follows the clock.', 'Menu ikut jam.'),
  intro: b('Each dish has its hours, because that is when it is best. Drinks are poured all day.', 'Setiap hidangan ada waktunya, sebab masa itulah ia paling sedap. Minuman ada sepanjang hari.'),
  filter: b('Show only', 'Tunjuk yang'),
  meatless: b('No meat', 'Tanpa daging'),
  noNuts: b('No nuts', 'Tanpa kekacang'),
  mild: b('Not spicy', 'Tak pedas'),
  empty: b('Nothing in these hours fits. Try the other hours, or clear a filter.', 'Tiada yang sesuai pada waktu ini. Cuba waktu lain, atau buang satu tapisan.'),
  allergy: b('Tell us about allergies when you book or order. Everything is cooked in one kitchen that uses nuts, eggs, milk and gluten.', 'Beritahu kami tentang alahan semasa menempah atau memesan. Semua dimasak di satu dapur yang guna kekacang, telur, susu dan gluten.'),
  priceNote: b('Prices are in ringgit. No service charge.', 'Harga dalam ringgit. Tiada caj perkhidmatan.'),
};

export const form = {
  name: b('Your name', 'Nama anda'),
  phone: b('Phone number', 'Nombor telefon'),
  phoneHint: b('We reply on this number.', 'Kami balas ke nombor ini.'),
  notes: b('Anything we should know? (optional)', 'Ada apa-apa yang kami perlu tahu? (pilihan)'),
  notesHint: b('A wheelchair, a high chair, an allergy, a birthday.', 'Kerusi roda, kerusi budak, alahan, hari lahir.'),
  consent: b('You may use these details to reply to this request. I have read the', 'Anda boleh guna butiran ini untuk membalas permintaan ini. Saya sudah baca'),
  consentLink: b('privacy notice', 'notis privasi'),
  fix: b('Please check the marked fields.', 'Sila semak ruangan yang bertanda.'),
  doneTitle: b('Your request is ready.', 'Permintaan anda sudah siap.'),
  doneLive: b('Send it on WhatsApp and we will reply to confirm. It is not booked until we do.', 'Hantar melalui WhatsApp dan kami akan balas untuk mengesahkan. Ia belum ditempah sehingga kami balas.'),
  doneDemo: b('This is a demo, so nothing has been sent. On a live site, the message below goes to the cafe’s WhatsApp.', 'Ini demo, jadi tiada apa yang dihantar. Di laman sebenar, mesej di bawah sampai ke WhatsApp kafe.'),
  send: b('Send on WhatsApp', 'Hantar di WhatsApp'),
  calendar: b('Add to my calendar', 'Masukkan ke kalendar'),
  again: b('Start again', 'Mula semula'),
  ref: b('Reference', 'Rujukan'),
};

export const book = {
  title: b('Pick a day, then pick your table.', 'Pilih hari, kemudian pilih meja.'),
  intro: b('Choose from the plan. We hold nothing and charge nothing here: you send a request, and we reply to confirm.', 'Pilih dari pelan. Tiada bayaran di sini: anda hantar permintaan, dan kami balas untuk mengesahkan.'),
  when: b('When', 'Bila'),
  party: b('How many of you?', 'Berapa orang?'),
  fewer: b('One fewer', 'Kurang seorang'),
  more: b('One more', 'Tambah seorang'),
  bigger: b('More than 14? Ask about a gathering.', 'Lebih 14 orang? Tanya tentang majlis.'),
  day: b('Day', 'Hari'),
  time: b('Time', 'Masa'),
  pickDay: b('Pick a day first', 'Pilih hari dahulu'),
  where: b('Where in the house', 'Di mana dalam rumah'),
  whereHelp: b('Tables that suit your party are filled in. Tap one on the plan, or use the list.', 'Meja yang sesuai ditanda penuh. Tekan pada pelan, atau guna senarai.'),
  who: b('Who is coming', 'Siapa yang datang'),
  seats: b('seats', 'tempat'),
  submit: b('Prepare my request', 'Sediakan permintaan saya'),
  chosen: b('Your table', 'Meja anda'),
  none: b('No table picked yet', 'Belum pilih meja'),
  loading: b('Loading the days we are open', 'Memuatkan hari kami buka'),
};

export const gather = {
  title: b('Kenduri, aqiqah, or just all the cousins.', 'Kenduri, aqiqah, atau sekadar kumpul sepupu.'),
  intro: b('Three ways to feed a crowd. Send the date and the headcount, and we reply with a menu and a full price before you decide.', 'Tiga cara menjamu ramai orang. Beri tarikh dan bilangan tetamu, kami balas dengan menu dan harga penuh sebelum anda buat keputusan.'),
  formTitle: b('Ask about a date', 'Tanya tarikh'),
  kind: b('What are you planning?', 'Majlis apa?'),
  date: b('Date', 'Tarikh'),
  guests: b('Number of guests', 'Bilangan tetamu'),
  submit: b('Prepare my enquiry', 'Sediakan pertanyaan saya'),
  terms: b('We ask for a deposit only after you accept the written quote, which states the full price and what happens if you cancel.', 'Deposit hanya diminta selepas anda terima sebut harga bertulis, yang menyatakan harga penuh dan syarat jika batal.'),
};

export const galleryCopy = {
  title: b('Look around the house.', 'Jenguk sekeliling rumah.'),
  intro: b('Drawings stand in for photographs in this demo. On a finished site, these are your own.', 'Lukisan menggantikan foto dalam demo ini. Di laman yang siap, ini gambar anda sendiri.'),
  open: b('Open picture', 'Buka gambar'),
  close: b('Close', 'Tutup'),
  next: b('Next', 'Seterusnya'),
  previous: b('Previous', 'Sebelumnya'),
};

export const journalCopy = {
  title: b('Notes from the kitchen and the carpentry.', 'Catatan dari dapur dan kerja kayu.'),
  intro: b('Written when something is worth telling, not on a schedule.', 'Ditulis bila ada cerita, bukan ikut jadual.'),
  sample: b('Sample article for the demo', 'Artikel contoh untuk demo'),
  back: b('All articles', 'Semua artikel'),
  next: b('Read next', 'Baca seterusnya'),
};

export const story = {
  title: b('The house came first. The cafe is how we keep it.', 'Rumah dahulu. Kafe ialah cara kami menjaganya.'),
  lead: b('Anjung Telang began with a leaking roof and a decision not to sell.', 'Anjung Telang bermula dengan bumbung bocor dan keputusan untuk tidak menjual.'),
  parts: [
    {
      image: 'stair' as const,
      title: b('A house on twelve posts', 'Rumah bertiang dua belas'),
      text: b('It stands on timber posts, high enough for the wind to pass underneath. The shutters open the full width of each wall. Long before fans, this was how a house stayed cool, and it still works.', 'Rumah ini berdiri atas tiang kayu, cukup tinggi untuk angin lalu di bawah. Tingkapnya dibuka selebar dinding. Lama sebelum ada kipas, begitulah rumah disejukkan, dan sampai sekarang masih menjadi.'),
    },
    {
      image: 'kitchen-shelf' as const,
      title: b('A kitchen with a timetable', 'Dapur yang ada jadual'),
      text: b('Rice in the morning. Herbs at noon. Kuih when school lets out, curry after dark. We kept the hours of the kitchen we grew up in, and the menu came with them.', 'Nasi waktu pagi. Ulam waktu tengah hari. Kuih bila budak balik sekolah, kari bila malam. Kami kekalkan jadual dapur tempat kami membesar, dan menunya ikut sekali.'),
    },
    {
      image: 'drying-telang' as const,
      title: b('A trellis that does the colouring', 'Para yang memberi warna'),
      text: b('The butterfly pea was planted for shade. It flowered every day, so it went into the rice, the tea and the kuih. Then the shutters were painted to match.', 'Pokok telang ditanam untuk teduh. Ia berbunga setiap hari, jadi masuklah ke dalam nasi, teh dan kuih. Kemudian tingkap pun dicat sama warna.'),
    },
  ],
  promiseTitle: b('How we run the house', 'Cara kami mengurus rumah'),
  promises: [
    b('The price on the menu is the price you pay.', 'Harga di menu ialah harga yang anda bayar.'),
    b('We close over Friday prayers, and the prayer room is open to every guest.', 'Kami tutup waktu solat Jumaat, dan bilik solat terbuka untuk semua tetamu.'),
    b('Food left at closing goes to the neighbours, not the bin.', 'Makanan yang berbaki waktu tutup diberi kepada jiran, bukan dibuang.'),
  ],
};

export const visit = {
  title: b('Look for the blue shutters.', 'Cari tingkap biru.'),
  intro: b('We are on a small lane in Kampung Baru. The stairs face the road and the garden gate is on the left.', 'Kami di lorong kecil di Kampung Baru. Tangga menghadap jalan, pintu laman di sebelah kiri.'),
  contact: b('Contact', 'Hubungi'),
  facilitiesTitle: b('Good to know', 'Baik untuk tahu'),
  facilities: [
    { q: b('Is there a prayer room?', 'Ada bilik solat?'), a: b('Yes, beside the kitchen, with a place for wudu, telekung and sejadah.', 'Ada, di sebelah dapur, dengan tempat wuduk, telekung dan sejadah.') },
    { q: b('Can I come in a wheelchair?', 'Boleh datang berkerusi roda?'), a: b('The garden has level access from the side gate and its own washroom. The house itself is up eight stairs, so book a garden table.', 'Laman rata dari pintu tepi dan ada tandas sendiri. Rumah pula perlu naik lapan anak tangga, jadi tempahlah meja di laman.') },
    { q: b('Do I take my shoes off?', 'Kena tanggal kasut?'), a: b('Inside the house, yes. There is a rack on the porch. In the garden, keep them on.', 'Dalam rumah, ya. Ada rak di anjung. Di laman, tak perlu.') },
    { q: b('Where do I park?', 'Parkir di mana?'), a: b('There are a few bays on the lane. The train is easier, and it is a short walk.', 'Ada beberapa petak di lorong. Naik tren lebih mudah, jalan kaki sekejap saja.') },
    { q: b('Is the food halal?', 'Makanan halal?'), a: b('The kitchen is Muslim-friendly: no pork and no alcohol. We do not hold a halal certificate, so we do not claim one.', 'Dapur kami mesra Muslim: tiada babi dan tiada alkohol. Kami tiada sijil halal, jadi kami tidak mendakwa ada.') },
  ],
};

export const missing = {
  title: b('That room is not in this house.', 'Ruang itu tiada dalam rumah ini.'),
  text: b('The page may have moved. Start again from the porch.', 'Halaman itu mungkin sudah berpindah. Mula semula dari anjung.'),
  back: b('Back to the porch', 'Kembali ke anjung'),
};
