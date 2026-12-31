// ---------- version 15: recipes as notes, animals from small to grown, the first memories (data only) ----------
Object.assign(ITEMS, {
  pakanayam: [['Pakan ayam', 'Chicken feed'], 0], rebung: [['Rebung', 'Bamboo shoots'], 1500], susucokelat: [['Susu cokelat', 'Chocolate milk'], 7500],
  esputer: [['Es puter', 'Es puter'], 8200], dadarjagung: [['Dadar jagung', 'Corn fritters'], 7000], lumpia: [['Lumpia rebung', 'Bamboo shoot rolls'], 5800], pisanggoreng: [['Pisang goreng', 'Banana fritters'], 6400], acar: [['Acar segar', 'Fresh pickles'], 6200], rujak: [['Rujak mangga', 'Mango rujak'], 5600],
});
Object.assign(BARU, { esputer: { kelapa: 1, susu: 1 }, dadarjagung: { jagung: 1, telur: 1 }, lumpia: { rebung: 1, telur: 1 }, pisanggoreng: { pisang: 1, beras: 1 }, acar: { kol: 1, cabai: 1 }, rujak: { mangga: 1, cabai: 1 } }); Object.assign(RECIPES, BARU);
Object.assign(CARA, {
  esputer: { s: [['potong', 'kelapa'], ['masak', 'panci', ['susu', 'kelapa'], 1.4], ['tuang', 'susu'], ['rasa']], r: [1, 3, 0, 0] },
  dadarjagung: { s: [['potong', 'jagung'], ['masak', 'wajan', ['telur', 'jagung'], .8], ['rasa']], r: [2, 1, 0, 1] },
  lumpia: { s: [['potong', 'rebung'], ['masak', 'wajan', ['telur', 'rebung'], 1.2], ['rasa']], r: [2, 1, 0, 1] },
  pisanggoreng: { s: [['potong', 'pisang'], ['masak', 'wajan', ['beras', 'pisang'], .8], ['rasa']], r: [1, 2, 0, 0] },
  acar: { s: [['potong', 'kol'], ['potong', 'cabai'], ['rasa']], r: [1, 2, 3, 1] },
  rujak: { s: [['potong', 'mangga'], ['ulek', 'cabai'], ['rasa']], r: [1, 3, 2, 3] },
});
PETIK.rumput = 'pakan';
NPCS.dimas.likes.push('esputer', 'pisanggoreng'); NPCS.bayu?.likes.push('esputer');

// who gives which recipe, for what: [dish, the thing that brings it back, what they say when they get it]
const TUKAR = {
  eyang: ['sayurasem', 'jagung', ['Jagung semanis ini? Tangan Eyang langsung ingat sayur asem buatan ibu Eyang.', 'Corn this sweet? My hands suddenly remember my mother’s sour vegetable soup.']],
  ratna: ['balado', 'telur', ['Telurnya masih hangat! Ini sih minta dibalado, Nak.', 'The egg is still warm! This one is begging for balado, dear.']],
  karto: ['pepes', 'ikan', ['Ikan segar. Istri Bapak dulu membungkusnya dengan daun, dikukus pelan-pelan.', 'Fresh fish. My wife used to wrap it in leaves and steam it slowly.']],
  umar: ['cumibakar', 'cumi', ['Cumi! Tahu rahasianya? Jangan kelamaan di api. Dia gampang tersinggung.', 'Squid! The secret? Not too long on the fire. It is easily offended.']],
  tari: ['supkol', 'jamur', ['Jamur segar. Pas untuk sup yang kusarankan ke semua pasien.', 'Fresh mushrooms. Perfect for the soup I prescribe to everyone.']],
  ayu: ['kolak', 'kelapa', ['Kelapa! Tiap sore puasa, rumahku wangi kolak. Kamu harus bisa bikin.', 'Coconut! On fasting evenings my house smells of kolak. You must learn it.']],
  dimas: ['essemangka', 'semangka', ['SEMANGKA! Aku punya resep rahasia, Kak! Rahasia banget! Ini resepnya.', 'WATERMELON! I have a secret recipe! Very secret! Here it is.']],
  laras: ['selai', 'stroberi', ['Merahnya cantik. Sebagian untuk pewarna, sebagian kujadikan selai.', 'Such a pretty red. Some for dye, the rest I turn into jam.']],
  togar: ['pecellele', 'lele', ['Lele! Sambalnya diulek pakai tenaga, bukan perasaan. Dengar baik-baik.', 'Catfish! Grind the sambal with strength, not feelings. Listen well.']],
  hasan: ['gadogado', 'kangkung', ['Kangkung segar. Dulu di masjid, tiap Jumat ada gado-gado untuk semua orang.', 'Fresh greens. Every Friday the mosque used to serve gado-gado for all.']],
  damar: ['nasigoreng', 'beras', ['Beras? Tukang roti juga makan nasi, tahu. Tengah malam, digoreng, diam-diam.', 'Rice? Bakers eat rice too, you know. At midnight, fried, in secret.']],
  rangga: ['gurameasam', 'cabai', ['Cabai. Pelanggan pertamaku membayar dengan resep gurame. Resepnya lebih mahal dari rambutnya.', 'Chili. My first customer paid with a gourami recipe. Worth more than the haircut.']],
  mei: ['tongkolsuwir', 'asin', ['Ikan asin ini mengingatkanku pada halaman 12 buku masak yang hilang. Aku masih hafal.', 'This salted fish reminds me of page 12 of a lost cookbook. I still know it by heart.']],
  asep: ['kepitingsaus', 'kepiting', ['Kepitingnya jalan ke samping, Kak. Kayak angkot saya kalau macet. Enaknya disaus.', 'Crabs walk sideways. Like my van in traffic. Best with sauce.']],
  bayu: ['esputer', 'telur', ['Telur... Dulu kutukar telur dengan es puter tiap hari pasar. Akhirnya abangnya mengajariku.', 'An egg... I used to trade eggs for es puter on market days. In the end the seller taught me.']],
  dadang: ['lumpia', 'rebung', ['Rebung muda. Abah punya teh yang cocok untuk lumpia. Lumpianya yang belum ada.', 'Young bamboo shoots. I have the right tea for lumpia. What is missing is the lumpia.']],
  wiryo: ['acar', 'kol', ['Kol. Gigi Mbah tinggal empat, tapi acar masih bisa, asal irisannya tipis.', 'Cabbage. I have four teeth left, but pickles still work if cut thin.']],
  jaka: ['dadarjagung', 'jagung', ['Jagung. Krenyesnya dadar jagung itu nadanya sol, lho. Coba dengar nanti.', 'Corn. The crunch of a corn fritter is a perfect G, you know. Listen for it.']],
  euis: ['rujak', 'mangga', ['Mangga muda! Pemetik teh istirahatnya selalu sama rujak. Pedasnya bikin melek.', 'Young mango! Tea pickers always break for rujak. The heat keeps us awake.']],
};
// a hint they drop once you know each other a little
const PANCING = k => [`Aku ingin mengajarimu bikin ${k.a.toLowerCase()}. Tapi baru ingat caranya kalau pegang ${k.b.toLowerCase()}. Bawakan satu, ya?`, `I want to teach you ${k.c}. But I only remember how when I hold ${k.d.toLowerCase()}. Bring me one?`];

// feeding, growing: fed days before half grown, before fully grown
const BESAR = { ayam: [2, 5], kambing: [3, 6], sapi: [4, 8], kuda: [3, 7] };
const TAHAP = { ayam: [['anak ayam', 'chick'], ['ayam muda', 'young hen'], ['ayam petelur', 'laying hen']], kambing: [['anak kambing', 'kid'], ['kambing muda', 'young goat'], ['kambing perah', 'milking goat']], sapi: [['anak sapi', 'calf'], ['sapi muda', 'heifer'], ['sapi perah', 'milking cow']], kuda: [['anak kuda', 'foal'], ['kuda muda', 'young horse'], ['kuda tunggang', 'riding horse']] };
HEWAN.ayam.splice(0, 3, 1500, ['Anak ayam', 'Chick'], ['Besar dalam 5 hari, lalu bertelur tiap pagi', 'Grown in 5 days, then an egg every morning']);
HEWAN.kambing.splice(0, 3, 5000, ['Anak kambing', 'Goat kid'], ['Besar dalam 6 hari, lalu bisa diperah', 'Grown in 6 days, then gives milk']);
HEWAN.sapi.splice(0, 3, 10000, ['Anak sapi', 'Calf'], ['Besar dalam 8 hari, lalu bisa diperah', 'Grown in 8 days, then gives milk']);
BANGUN.ayam2[4] = ['Muat 8 ayam, sekarang cuma 4', 'Room for 8 hens instead of 4']; BANGUN.ternak[4] = ['Muat 2 anak kambing atau sapi, bisa kamu masuki dan rawat', 'Room for 2 young goats or cows, yours to walk into and care for'];

// Kapas arrives as a foal now
{ const k = KISAH.find(k => k.id == 'kuda'); k.offer[0].splice(1, 2, 'Lihat yang kecil di pojok itu? Namanya Kapas. Ibunya dibawa pemilik lama, dia ditinggal. Penakut sekali.', 'See the little one in the corner? Her name is Kapas. Her mother was taken by the old owner, she was left behind. Very timid.'); k.done[2].splice(1, 2, '...Dia meletakkan kepalanya di bahumu. Sebulan di sini, dia belum pernah begitu.', '...She laid her head on your shoulder. A month here, and she has never done that.'); k.done[3].splice(1, 2, 'Bawa pulang. Dia masih anak, jadi jangan ditunggangi dulu. Beri makan dan minum tiap hari di kandangmu. Seminggu lagi punggungnya sudah kuat.', 'Take her home. She is a foal, so no riding yet. Feed and water her every day in your stable. In a week her back will be strong.'); }

// ---------- the first memories ----------
const CITA = [
  { p: ['Jadi petani, kayak Akung!', 'A farmer, like you!'], j: ['Ha! Kalau begitu, cangkul Akung nanti jadi milikmu. Jangan sampai karatan, ya.', 'Ha! Then my hoe will be yours one day. Don’t let it rust.'], n: ['Dulu di kebun ini kamu bilang mau jadi petani. Akungmu cerita ke semua orang. Ke kerbau juga.', 'You once said in this garden you wanted to be a farmer. Your grandpa told everyone. Even the buffalo.'] },
  { p: ['Jadi dalang, main wayang!', 'A puppeteer, with wayang!'], j: ['Wah, saingan Akung! Suaramu sudah cukup keras. Tinggal sabarnya.', 'Oh, a rival! Your voice is loud enough. Now you just need patience.'], n: ['Kamu dulu mau jadi dalang, ingat? Gunungan pertamamu dari daun pisang.', 'You wanted to be a puppeteer, remember? Your first gunungan was a banana leaf.'] },
  { p: ['Keliling dunia!', 'Travel the world!'], j: ['Bagus. Pergilah yang jauh. Orang yang pergi jauh tahu rasanya pulang.', 'Good. Go far. Those who go far know what coming home feels like.'], n: ['Akungmu selalu bilang, kamu akan pergi jauh, lalu tahu rasanya pulang. Dia benar, kan?', 'Your grandpa always said you would go far and then know what coming home feels like. Was he right?'] },
  { p: ['Belum tahu, Kung.', 'I don’t know yet.'], j: ['Tidak apa-apa. Benih juga belum tahu mau jadi setinggi apa.', 'That is fine. A seed does not know how tall it will be either.'], n: ['Kata Akungmu, benih tidak tahu mau jadi setinggi apa. Sekarang sudah tahu, Nak?', 'Your grandpa said a seed does not know how tall it will be. Do you know now, child?'] },
];
const BENIH = [['kangkung', ['Kangkung, biar cepat tumbuh', 'Water spinach, it grows fast']], ['cabai', ['Cabai, biar Bu Ratna senang', 'Chili, to please Bu Ratna']], ['jagung', ['Jagung, biar bisa dibakar', 'Corn, so we can grill it']]];
NAMA.akung = ['Akung', 'Grandpa'];
