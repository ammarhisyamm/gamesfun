// ---------- new goods, dishes, fish and places (data only) ----------
Object.assign(ITEMS, {
  lele: [['Lele', 'Catfish'], 2200], gurame: [['Gurame', 'Gourami'], 3900], tongkol: [['Tongkol', 'Mackerel tuna'], 5200], arwana: [['Arwana', 'Arowana'], 24000], kepiting: [['Kepiting', 'Crab'], 2700],
  garam: [['Garam laut', 'Sea salt'], 700], gulaaren: [['Gula merah', 'Palm sugar'], 1900], bumbu: [['Bumbu segar', 'Fresh spices'], 800], pupuk: [['Pupuk kompos', 'Compost'], 0], campur: [['Masakan campur', 'Mystery dish'], 1600],
  nasigoreng: [['Nasi goreng', 'Fried rice'], 11500], pecellele: [['Pecel lele', 'Fried catfish'], 7200], gurameasam: [['Gurame asam manis', 'Sweet and sour gourami'], 12500], tongkolsuwir: [['Tongkol suwir', 'Shredded tuna'], 12800], kepitingsaus: [['Kepiting saus', 'Saucy crab'], 8800], gadogado: [['Gado-gado', 'Gado-gado'], 7800],
});
Object.assign(BARU, { nasigoreng: { beras: 1, telur: 1, cabai: 1 }, pecellele: { lele: 1, cabai: 1 }, gurameasam: { gurame: 1, jahe: 1, cabai: 1 }, tongkolsuwir: { tongkol: 1, cabai: 1 }, kepitingsaus: { kepiting: 1, cabai: 1 }, gadogado: { kangkung: 1, telur: 1, terong: 1 } }); Object.assign(RECIPES, BARU, { campur: {} });
Object.assign(RESEP, { togar: 'pecellele', hasan: 'gadogado', damar: 'nasigoreng', rangga: 'gurameasam', mei: 'tongkolsuwir', asep: 'kepitingsaus' });
LAUT.push('tongkol', 'kepiting', 'garam', 'lele', 'gurame', 'arwana'); Object.assign(ASAL, { lele: 'dermaga', gurame: 'dermaga', tongkol: 'pantai', kepiting: 'pantai', garam: 'pantai', gulaaren: 'candi', bumbu: 'simpangbumbu' });
NPCS.togar.likes.push('pecellele'); NPCS.hasan.likes.push('gadogado'); NPCS.rangga.likes.push('gurameasam'); NPCS.asep.likes.push('nasigoreng', 'kepitingsaus'); NPCS.damar.likes.push('gulaaren'); NPCS.dadang.likes.push('gulaaren'); NPCS.umar.likes.push('tongkolsuwir'); NPCS.wiryo.likes.push('bumbu');
// where it lives, rod level needed, hours, how hard it pulls (hits), chance, size in cm
const IKANKU = {
  ikan: { d: ['sungai', 'telaga'], lv: 1, k: 1, p: 6, cm: [14, 32] }, lele: { d: ['sungai', 'telaga'], lv: 1, k: 1, p: 3, malam: 1, cm: [20, 48] }, gurame: { d: ['sungai', 'telaga'], lv: 2, k: 2, p: 3, cm: [22, 55] }, arwana: { d: ['telaga'], lv: 4, k: 3, p: .4, cm: [40, 82] },
  kakap: { d: ['laut'], lv: 1, k: 1, p: 5, cm: [24, 62] }, cumi: { d: ['laut'], lv: 1, k: 1, p: 3, malam: 1, cm: [12, 34] }, kepiting: { d: ['laut'], lv: 1, k: 1, p: 2, cm: [9, 19] }, tongkol: { d: ['laut'], lv: 3, k: 3, p: 3, cm: [38, 78] },
};
const DIMANA = { sungai: ['Sungai', 'River'], telaga: ['Telaga hutan', 'Forest pond'], laut: ['Laut', 'Sea'] };
const ALATKU = {
  pancing: { n: [['Joran ranting', 'Twig rod'], ['Pancing bambu', 'Bamboo rod'], ['Pancing baja', 'Steel rod'], ['Pancing emas', 'Golden rod']], e: [['Nila, kakap, cumi, kepiting', 'Tilapia, snapper, squid, crab'], ['Gurame mulai makan umpan, tarikan lebih gampang', 'Gourami will bite, easier to pull'], ['Kuat menarik tongkol, sering dapat dua', 'Strong enough for tuna, often two at once'], ['Arwana di telaga hutan', 'Arowana in the forest pond']], bahan: 'bambu', xp: ['tangkapan', 'catches'] },
  cangkul: { n: [['Cangkul tua Akung', 'Grandpa’s old hoe'], ['Cangkul besi', 'Iron hoe'], ['Cangkul baja', 'Steel hoe'], ['Cangkul emas', 'Golden hoe']], e: [['1 petak', '1 plot'], ['3 petak sebaris', '3 plots in a row'], ['3x3 petak', '3x3 plots'], ['5x5 petak', '5x5 plots']], bahan: 'batu', xp: ['petak dicangkul', 'plots tilled'] },
  gembor: { n: [['Gembor kaleng', 'Tin watering can'], ['Gembor tembaga', 'Copper watering can'], ['Gembor besar', 'Big watering can'], ['Gembor emas', 'Golden watering can']], e: [['1 petak', '1 plot'], ['3 petak sebaris', '3 plots in a row'], ['3x3 petak', '3x3 plots'], ['5x5 petak', '5x5 plots']], bahan: 'batu', xp: ['petak disiram', 'plots watered'] },
  kapak: { n: [['Kapak', 'Axe'], ['Kapak besi', 'Iron axe'], ['Kapak baja', 'Steel axe'], ['Kapak emas', 'Golden axe']], e: [['2 kayu sekali belah', '2 wood per log'], ['3 kayu sekali belah', '3 wood per log'], ['4 kayu sekali belah', '4 wood per log'], ['6 kayu sekali belah', '6 wood per log']], bahan: 'batu', xp: ['batang dibelah', 'logs split'] },
};
const NAIKAN = [null, { xp: 6, rp: 4000, kayu: 3, b: 2 }, { xp: 30, rp: 12000, kayu: 8, b: 4 }, { xp: 90, rp: 32000, kayu: 16, b: 8 }]; // what it takes to leave level 1, 2, 3

// ---------- cooking: what your hands do for every dish ----------
// potong = cut, ulek = grind, masak = [pan, things that go in, stir how often], rasa = salt, sugar, sour, hot
const CARA = {
  tumis: { s: [['potong', 'kangkung'], ['ulek', 'cabai'], ['masak', 'wajan', ['bumbu', 'kangkung'], 1.2], ['rasa']], r: [2, 1, 0, 2] },
  nasi: { s: [['ulek', 'cabai'], ['masak', 'kukusan', ['padi'], 0], ['rasa']], r: [2, 1, 1, 3] },
  bakar: { s: [['masak', 'panggang', ['jagung'], 1], ['rasa']], r: [2, 2, 0, 1] },
  ikanbakar: { s: [['potong', 'ikan'], ['ulek', 'cabai'], ['masak', 'panggang', ['ikan', 'bumbu'], 1], ['rasa']], r: [2, 2, 1, 2] },
  liwet: { s: [['potong', 'asin'], ['ulek', 'cabai'], ['masak', 'panci', ['beras', 'bumbu', 'asin'], .5], ['rasa']], r: [2, 0, 0, 2] },
  sayurasem: { s: [['potong', 'jagung'], ['potong', 'terong'], ['masak', 'panci', ['jagung', 'terong'], .4], ['rasa']], r: [2, 1, 3, 1] },
  balado: { s: [['ulek', 'cabai'], ['masak', 'wajan', ['bumbu', 'telur'], 1], ['rasa']], r: [2, 1, 1, 3] },
  pepes: { s: [['ulek', 'jahe'], ['masak', 'kukusan', ['ikan', 'bumbu'], 0], ['rasa']], r: [2, 1, 1, 2] },
  cumibakar: { s: [['potong', 'cumi'], ['ulek', 'cabai'], ['masak', 'panggang', ['cumi', 'bumbu'], 1.3], ['rasa']], r: [2, 2, 1, 2] },
  supkol: { s: [['potong', 'kol'], ['potong', 'jamur'], ['masak', 'panci', ['kol', 'jamur'], .4], ['rasa']], r: [3, 1, 0, 0] },
  kolak: { s: [['potong', 'labu'], ['masak', 'panci', ['kelapa', 'labu'], .7], ['rasa']], r: [1, 3, 0, 0] },
  essemangka: { s: [['potong', 'semangka'], ['potong', 'kelapa'], ['tuang', 'kelapa'], ['rasa']], r: [0, 2, 1, 0] },
  selai: { s: [['potong', 'stroberi'], ['masak', 'panci', ['stroberi'], 1.4], ['rasa']], r: [0, 3, 2, 0] },
  stmj: { s: [['ulek', 'jahe'], ['masak', 'panci', ['susu', 'telur', 'bumbu'], 1.3], ['tuang', 'susu'], ['rasa']], r: [0, 3, 0, 1] },
  nasigoreng: { s: [['ulek', 'cabai'], ['masak', 'wajan', ['telur', 'bumbu', 'beras'], 1.5], ['rasa']], r: [3, 1, 0, 2] },
  pecellele: { s: [['ulek', 'cabai'], ['masak', 'wajan', ['lele'], .8], ['rasa']], r: [2, 1, 1, 3] },
  gurameasam: { s: [['potong', 'gurame'], ['ulek', 'jahe'], ['masak', 'wajan', ['gurame', 'bumbu', 'cabai'], 1], ['rasa']], r: [1, 3, 3, 1] },
  tongkolsuwir: { s: [['potong', 'tongkol'], ['ulek', 'cabai'], ['masak', 'wajan', ['bumbu', 'tongkol'], 1.2], ['rasa']], r: [2, 1, 1, 3] },
  kepitingsaus: { s: [['ulek', 'cabai'], ['masak', 'wajan', ['kepiting', 'bumbu'], 1.1], ['rasa']], r: [2, 2, 1, 2] },
  gadogado: { s: [['potong', 'terong'], ['masak', 'panci', ['kangkung', 'terong', 'telur'], .4], ['ulek', 'cabai'], ['rasa']], r: [1, 2, 1, 1] },
  jamu: { s: [['potong', 'jahe'], ['ulek', 'jahe'], ['masak', 'panci', ['bumbu', 'jamur'], .6], ['tuang', 'jahe'], ['rasa']], r: [0, 2, 2, 1] },
  tehmelati: { s: [['masak', 'panci', ['teh', 'melati'], .3], ['tuang', 'teh'], ['rasa']], r: [0, 2, 0, 0] },
};
const RASA = [['garam', ['Garam', 'Salt'], ['asin', 'salty']], ['gula', ['Gula', 'Sugar'], ['manis', 'sweet']], ['asam', ['Asam', 'Sour'], ['asam', 'sour']], ['pedas', ['Pedas', 'Chili'], ['pedas', 'spicy']]];
const DAP = {
  potong: ['Ketuk papan waktu pisau pas di garis kuning.', 'Tap the board when the knife meets a yellow line.'], ulek: ['Putar ulekan sampai bumbunya halus, lalu berhenti.', 'Circle the pestle until the spices are fine, then stop.'], masak: ['Masukkan bahan satu per satu, atur api, dan aduk biar tidak lengket.', 'Add things one by one, mind the flame, and stir so nothing sticks.'], panggang: ['Taruh di atas bara, atur api, dan balik biar matangnya rata.', 'Lay it over the coals, mind the heat, and flip it for an even cook.'], kukus: ['Masukkan ke kukusan dan jaga apinya. Angkat waktu warnanya pas.', 'Put it in the steamer and mind the flame. Take it off when it looks right.'], tuang: ['Tahan tombolnya untuk menuang. Lepas pas di garis.', 'Hold to pour. Let go at the line.'], rasa: ['Bumbui sedikit-sedikit, lalu cicipi.', 'Season little by little, then taste.'],
  kasar: ['Masih kasar', 'Still coarse'], halus: ['Halusnya pas', 'Just right'], lembek: ['Kehalusan, jadi encer', 'Too fine, it went runny'], mentah: ['Masih mentah', 'Still raw'], matang: ['Pas matang, angkat!', 'Perfect, take it off!'], gosong: ['Awas, mulai gosong!', 'Careful, it is burning!'], lengket: ['Bawahnya lengket, aduk!', 'It is sticking, stir!'],
};
const KOMEN = { potong: ['Potongannya masih besar kecil, tapi rasanya jujur.', 'The pieces are uneven, but it tastes honest.'], ulek: ['Bumbunya belum pas halusnya. Lengan kirimu protes.', 'The spice paste is not quite right yet. Your arm complains.'], mentah: ['Di tengahnya masih agak mentah. Kunyah pelan-pelan.', 'A little raw in the middle. Chew slowly.'], gosong: ['Ada aroma asap. Bilang saja itu gaya baru.', 'It smells of smoke. Call it a new style.'], tuang: ['Tuangannya kurang pas, tapi gelasnya bersih.', 'The pour was off, but the glass is clean.'], rasa: ['Bumbunya belum seimbang. Lain kali cicipi dulu.', 'The seasoning is not balanced. Taste it first next time.'], bagus: ['Wanginya sampai ke teras. Tetangga mulai berdatangan.', 'You can smell it from the porch. The neighbours are gathering.'], lumayan: ['Enak! Tinggal satu langkah lagi jadi istimewa.', 'Tasty! One step away from special.'] };

Object.assign(ACT, { lele: ['Kasih makan lele', 'Feed the catfish'], badmin: ['Main bulu tangkis', 'Play badminton'], tebang: ['Tebang tebu', 'Cut sugar cane'], giling: ['Giling tebu', 'Press the cane'], bumbu: ['Petik bumbu', 'Pick spices'], kompos: ['Kotak kompos', 'Compost bin'], jualan: ['Buka lapak', 'Open your stall'], kumbung: ['Rawat jamur', 'Tend the mushrooms'], nira: ['Masak gula aren', 'Cook palm sugar'], kupu: ['Amati kupu-kupu', 'Watch butterflies'], panah: ['Panahan', 'Archery'], garam: ['Panen garam', 'Rake salt'], ayunj: ['Rebahan', 'Lie down'] });
TEMPAT.push(
  { id: 'lele', at: [60, 32.6], r: 4, n: ['Kolam lele', 'Catfish pond'], f: ['Kasih makan tiap hari. Tiga kali kenyang, lelenya siap diserok.', 'Feed them daily. After three good meals they are ready to net.'], i: 'lele' },
  { id: 'badmin', at: [57.4, 31], r: 3, n: ['Lapangan bulu tangkis', 'Badminton court'], f: ['Selalu ada warga yang mau diajak main satu gim.', 'Some neighbour is always up for a game.'], i: 'piala' },
  { id: 'tebu', at: [3, 25.2], r: 4, n: ['Kebun tebu', 'Sugar cane'], f: ['Tebang tebunya, giling di sebelahnya, jadi gula merah.', 'Cut the cane, press it next door, and make palm sugar.'], i: 'gulaaren' },
  { id: 'simpangbumbu', sc: 'simpang', at: [7.7, 33.6], r: 3.5, n: ['Kebun bumbu', 'Spice garden'], f: ['Bawang, kunyit, dan serai segar tiap hari. Bikin masakan lebih wangi.', 'Fresh shallots, turmeric and lemongrass daily. They lift any dish.'], i: 'bumbu' },
  { id: 'dapurumum', sc: 'simpang', at: [32, 11.8], r: 3.5, n: ['Dapur umum', 'Shared kitchen'], f: ['Masak untuk ramai-ramai. Warga suka orang yang ikut masak di sini.', 'Cook for everybody. People like those who help out here.'], i: 'nasigoreng' },
  { id: 'kompos', sc: 'lahan', at: [16.2, 35.6], r: 2.5, n: ['Kotak kompos', 'Compost bin'], f: ['Sisa panen jadi pupuk. Tanaman tumbuh dua kali lebih cepat semalam.', 'Leftover harvest becomes compost. Crops grow twice as fast for a night.'], i: 'pupuk' },
  { id: 'lapakku', sc: 'kota', at: [31.4, 31], r: 3, n: ['Lapak makananmu', 'Your food stall'], f: ['Jual masakan sendiri. Dengarkan maunya pembeli, bayarannya lebih tinggi.', 'Sell your own dishes. Listen to what people crave and earn more.'], i: 'koin' },
  { id: 'kumbung', sc: 'candi', at: [-4.5, 13.4], r: 4, n: ['Rumah jamur', 'Mushroom hut'], f: ['Semprot hari ini, besok jamurnya lebih banyak.', 'Mist them today and more will grow tomorrow.'], i: 'jamur' },
  { id: 'nira', sc: 'candi', at: [20, 20.4], r: 3.5, n: ['Dapur gula aren', 'Palm sugar kitchen'], f: ['Masak nira di wajan besar sampai jadi gula merah.', 'Boil palm sap in the big pan until it turns to sugar.'], i: 'gulaaren' },
  { id: 'kupu', sc: 'candi', at: [15.5, 8.8], r: 3, n: ['Taman kupu-kupu', 'Butterfly garden'], f: ['Enam jenis kupu-kupu untuk jurnalmu.', 'Six kinds of butterfly for your journal.'], i: 'buket' },
  { id: 'panah', sc: 'candi', at: [21.8, 41.6], r: 4, n: ['Lapangan panahan', 'Archery range'], f: ['Lima anak panah sehari. Tembakan jitu dapat hadiah.', 'Five arrows a day. Good shots win a prize.'], i: 'piala' },
  { id: 'garam', sc: 'pantai', at: [16.4, 18.8], r: 4, n: ['Tambak garam', 'Salt pans'], f: ['Kalau tidak hujan, garamnya bisa digaruk tiap hari.', 'Rake the salt on any day without rain.'], i: 'garam' });
const KUPU = { raja: ['Raja Brooke', 'Rajah Brooke’s birdwing', 'sayap hijaunya seperti daun yang bisa terbang', 'its green wings look like flying leaves'], gajah: ['Kupu-kupu Gajah', 'Atlas moth', 'selebar dua telapak tanganmu', 'as wide as both your hands'], jeruk: ['Ekor Walet Jeruk', 'Lime swallowtail', 'bertelur di daun jeruk Eyang', 'lays its eggs on Eyang’s lime leaves'], biru: ['Pansy Biru', 'Blue pansy', 'membuka sayap cuma kalau matahari keluar', 'opens its wings only in the sun'], batik: ['Batik Cap', 'Common tiger', 'motifnya bikin Mbak Laras iri', 'a pattern to make Laras jealous'], kaca: ['Sayap Kaca', 'Glasswing', 'hampir tidak kelihatan kalau diam', 'nearly invisible when still'] };
// what stall customers ask for: a hint, and what fits it
const PEMBELI = [
  [['Yang pedas! Sampai keringat keluar!', 'Something spicy! Make me sweat!'], ['nasi', 'balado', 'tumis', 'pecellele', 'tongkolsuwir', 'cumibakar', 'kepitingsaus', 'liwet']], [['Panas begini, ada yang manis dan segar?', 'In this heat, anything sweet and fresh?'], ['essemangka', 'kolak', 'selai', 'tehmelati']], [['Saya kangen laut. Ada ikan?', 'I miss the sea. Any fish?'], ['ikanbakar', 'pepes', 'cumibakar', 'gurameasam', 'tongkolsuwir', 'kepitingsaus', 'pecellele', 'liwet']], [['Badan lagi tidak enak. Yang hangat, ya.', 'I feel unwell. Something warm, please.'], ['supkol', 'sayurasem', 'jamu', 'stmj', 'tehmelati', 'kolak']], [['Saya tidak makan daging atau ikan.', 'I don’t eat meat or fish.'], ['tumis', 'sayurasem', 'bakar', 'supkol', 'kolak', 'essemangka', 'gadogado', 'selai']], [['Lapar sekali. Harus ada nasinya!', 'Starving. It must have rice!'], ['nasi', 'liwet', 'nasigoreng', 'tongkolsuwir']], [['Buat anak saya. Jangan pedas, ya.', 'For my kid. Not spicy, please.'], ['bakar', 'supkol', 'kolak', 'selai', 'essemangka', 'gadogado', 'gurameasam']],
];
