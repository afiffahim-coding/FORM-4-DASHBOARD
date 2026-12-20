// Chapters and printed-page starts checked against the supplied BM textbook.
window.SUBJECT_DATA = [
  {
    n: 1, name: 'Pengukuran', desc: 'Kuantiti fizik, unit S.I. dan penyiasatan saintifik.',
    summary: 'Pengukuran menyatakan magnitud bersama unit. Kuantiti asas membina kuantiti terbitan. Graf dan eksperimen membantu menguji hubungan antara pemboleh ubah.',
    topics: ['Kuantiti asas dan terbitan', 'Skalar dan vektor', 'Graf serta penyiasatan saintifik'],
    notes: [['Unit dan dimensi', 'Laju ialah jarak dibahagi masa, maka unit S.I. ialah m s⁻¹. Ketumpatan ialah jisim dibahagi isi padu, maka unit S.I. ialah kg m⁻³.'], ['Tafsir graf', 'Kecerunan graf y melawan x ialah perubahan y dibahagi perubahan x. Pada garis lurus y = mx + c, m ialah kecerunan dan c ialah pintasan paksi-y.'], ['Eksperimen', 'Ubah pemboleh ubah dimanipulasikan, ukur pemboleh ubah bergerak balas dan tetapkan pemboleh ubah dimalarkan. Ulang bacaan untuk mengurangkan kesan ralat rawak.']],
    cards: [['Unit S.I. bagi jisim?', 'kilogram (kg).'], ['Bezakan laju dan halaju.', 'Laju ialah skalar. Halaju mempunyai magnitud dan arah.'], ['Apakah kecerunan graf?', 'Perubahan paksi-y dibahagi perubahan paksi-x.']],
    quiz: [['Yang manakah kuantiti vektor?', ['Masa', 'Suhu', 'Daya', 'Jisim'], 2, 'Daya mempunyai magnitud dan arah.'], ['Apakah unit S.I. ketumpatan?', ['kg m⁻³', 'kg m⁻²', 'm s⁻¹', 'N s'], 0, 'Jisim dibahagi isi padu.'], ['Jika y berubah 12 unit apabila x berubah 3 unit, berapakah kecerunan?', ['3', '4', '9', '36'], 1, '12 ÷ 3 = 4.']],
    tip: 'Tulis unit bersama nilai dan periksa sama ada jawapan memerlukan arah.', print: [10, 31]
  },
  {
    n: 2, name: 'Daya dan Gerakan I', desc: 'Gerakan linear, momentum, daya dan impuls.',
    summary: 'Gerakan linear dihuraikan oleh sesaran, halaju dan pecutan. Daya paduan menyebabkan perubahan momentum. Impuls ialah perubahan momentum.',
    topics: ['Graf gerakan linear', 'Jatuh bebas dan inersia', 'Momentum, daya dan impuls'],
    notes: [['Pecutan', 'Pecutan purata = perubahan halaju ÷ masa. Jika halaju meningkat daripada 2 kepada 10 m s⁻¹ dalam 4 s, pecutan ialah 2 m s⁻².'], ['Daya', 'Bagi jisim tetap, daya paduan F = ma. Objek berjisim 3 kg yang memecut pada 2 m s⁻² memerlukan daya paduan 6 N.'], ['Momentum dan impuls', 'Momentum p = mv. Impuls J = perubahan momentum = FΔt apabila daya malar. Masa hentian yang lebih panjang mengurangkan daya purata bagi perubahan momentum yang sama.']],
    cards: [['Apakah formula momentum?', 'p = mv.'], ['Apakah unit impuls?', 'N s atau kg m s⁻¹.'], ['Apakah maksud inersia?', 'Kecenderungan objek menentang perubahan keadaan gerakannya.']],
    quiz: [['Jisim 2 kg memecut pada 3 m s⁻². Berapakah daya paduan?', ['5 N', '6 N', '9 N', '12 N'], 1, 'F = ma = 2 × 3.'], ['Halaju meningkat daripada 0 kepada 12 m s⁻¹ dalam 4 s. Cari pecutan.', ['2 m s⁻²', '3 m s⁻²', '4 m s⁻²', '12 m s⁻²'], 1, '12 ÷ 4 = 3.'], ['Jisim 5 kg bergerak pada 2 m s⁻¹. Cari momentum.', ['2.5 kg m s⁻¹', '7 kg m s⁻¹', '10 kg m s⁻¹', '25 kg m s⁻¹'], 2, 'p = 5 × 2.']],
    tip: 'Tentukan arah positif sebelum mengira sesaran, halaju atau perubahan momentum.', print: [32, 83]
  },
  {
    n: 3, name: 'Kegravitian', desc: 'Tarikan graviti, orbit dan satelit.',
    summary: 'Setiap dua jasad berjisim saling menarik. Daya graviti bergantung pada hasil darab jisim dan songsang kuasa dua jarak antara pusatnya. Satelit dalam orbit mengalami pecutan memusat.',
    topics: ['Hukum Kegravitian Semesta Newton', 'Hukum Kepler', 'Satelit buatan manusia'],
    notes: [['Daya graviti', 'F = Gm₁m₂/r². Jika jarak pusat dua jasad digandakan dan jisim kekal, daya menjadi satu perempat.'], ['Orbit', 'Walaupun laju orbit boleh malar, arah halaju sentiasa berubah. Perubahan arah itu memerlukan pecutan memusat ke arah pusat orbit.'], ['Tempoh orbit', 'Hukum Kepler ketiga menghubungkan kuasa dua tempoh orbit dengan kuasa tiga jejari orbit bagi jasad yang mengorbit pusat yang sama.']],
    cards: [['Apakah maksud r dalam hukum graviti Newton?', 'Jarak antara pusat dua jasad.'], ['Arah pecutan memusat?', 'Ke arah pusat orbit.'], ['Kesan menggandakan jarak terhadap daya graviti?', 'Daya menjadi satu perempat.']],
    quiz: [['Jarak dua pusat jasad digandakan. Daya graviti menjadi berapa?', ['Separuh', 'Dua kali', 'Satu perempat', 'Empat kali'], 2, 'Daya berkadar songsang dengan r².'], ['Pecutan satelit dalam orbit membulat menghala ke mana?', ['Pusat orbit', 'Arah halaju', 'Menjauhi Bumi', 'Tiada arah'], 0, 'Daya graviti menyediakan daya memusat.'], ['Hukum Kepler ketiga menghubungkan T² dengan apa?', ['r', 'r²', '1/r', 'r³'], 3, 'Bagi pusat orbit yang sama, T² berkadar terus dengan r³.']],
    tip: 'Gunakan jarak antara pusat jasad dalam rumus graviti.', print: [84, 125]
  },
  {
    n: 4, name: 'Haba', desc: 'Keseimbangan terma, muatan haba tentu, haba pendam dan gas.',
    summary: 'Haba mengalir dari objek bersuhu tinggi ke objek bersuhu rendah sehingga keseimbangan terma. Pemanasan boleh mengubah suhu atau keadaan jirim.',
    topics: ['Keseimbangan terma', 'Muatan haba tentu dan haba pendam tentu', 'Hukum gas'],
    notes: [['Perubahan suhu', 'Q = mcΔθ apabila tiada perubahan keadaan jirim. Untuk 2 kg bahan dengan c = 500 J kg⁻¹ °C⁻¹ dan kenaikan 4 °C, Q = 4000 J.'], ['Perubahan keadaan', 'Q = ml apabila suhu malar semasa perubahan keadaan. Haba pendam tentu mempunyai unit J kg⁻¹.'], ['Gas', 'Nyatakan pemboleh ubah yang dimalarkan sebelum menggunakan hubungan tekanan, isi padu dan suhu. Suhu mutlak dalam kelvin ialah suhu Celsius + 273.']],
    cards: [['Apakah keseimbangan terma?', 'Dua objek mencapai suhu yang sama dan tiada aliran haba bersih.'], ['Unit muatan haba tentu?', 'J kg⁻¹ °C⁻¹.'], ['Rumus haba pendam?', 'Q = ml.']],
    quiz: [['1 kg air dengan c = 4200 J kg⁻¹ °C⁻¹ dipanaskan sebanyak 2 °C. Cari Q.', ['2100 J', '4200 J', '8400 J', '16800 J'], 2, 'Q = mcΔθ.'], ['Apakah yang berlaku kepada suhu ketika bahan tulen sedang melebur pada takat lebur?', ['Meningkat', 'Malar', 'Menurun', 'Sifar'], 1, 'Tenaga digunakan untuk perubahan keadaan.'], ['27 °C bersamaan lebih kurang berapa kelvin?', ['27 K', '246 K', '273 K', '300 K'], 3, '27 + 273 = 300.']],
    tip: 'Bezakan proses yang mengubah suhu daripada proses yang mengubah keadaan jirim.', print: [126, 177]
  },
  {
    n: 5, name: 'Gelombang', desc: 'Asas gelombang, pantulan, pembiasan dan interferens.',
    summary: 'Gelombang memindahkan tenaga. Hubungan asas ialah v = fλ. Gelombang boleh dipantulkan, dibiaskan, dibelaukan dan berinterferens.',
    topics: ['Asas gelombang dan resonans', 'Pantulan, pembiasan dan pembelauan', 'Interferens dan gelombang elektromagnet'],
    notes: [['Laju gelombang', 'v = fλ. Bagi frekuensi 20 Hz dan panjang gelombang 0.5 m, laju gelombang ialah 10 m s⁻¹.'], ['Pembiasan', 'Apabila gelombang memasuki kawasan dengan laju berbeza, panjang gelombang berubah tetapi frekuensi kekal. Arah rambatan boleh berubah.'], ['Interferens', 'Dua gelombang koheren bertindih. Interferens membina menghasilkan amplitud lebih besar, manakala interferens memusnah menghasilkan amplitud lebih kecil.']],
    cards: [['Apakah formula laju gelombang?', 'v = fλ.'], ['Apakah yang kekal ketika pembiasan?', 'Frekuensi.'], ['Apakah resonans?', 'Ayunan besar apabila frekuensi paksaan menghampiri frekuensi asli.']],
    quiz: [['Jika f = 5 Hz dan λ = 2 m, cari laju gelombang.', ['2.5 m s⁻¹', '7 m s⁻¹', '10 m s⁻¹', '25 m s⁻¹'], 2, 'v = fλ = 5 × 2.'], ['Apakah yang kekal apabila gelombang merentas sempadan medium?', ['Frekuensi', 'Laju', 'Panjang gelombang', 'Arah'], 0, 'Sumber gelombang menentukan frekuensi.'], ['Gelombang membelau paling ketara apabila bukaan bagaimana?', ['Jauh lebih besar daripada λ', 'Hampir sama dengan λ', 'Tiada bukaan', 'Sentiasa sama'], 1, 'Pembelauan jelas apabila saiz bukaan setanding panjang gelombang.']],
    tip: 'Labelkan f, λ dan v beserta unit sebelum menggantikan nilai.', print: [178, 237]
  },
  {
    n: 6, name: 'Cahaya dan Optik', desc: 'Pembiasan cahaya, kanta, cermin dan alat optik.',
    summary: 'Cahaya berubah arah apabila merentas medium dengan indeks biasan berbeza. Kanta dan cermin membentuk imej dengan ciri yang bergantung pada kedudukan objek.',
    topics: ['Pembiasan dan pantulan dalam penuh', 'Kanta nipis dan pembentukan imej', 'Peralatan optik dan cermin sfera'],
    notes: [['Indeks biasan', 'n = sin i / sin r untuk cahaya masuk dari udara ke medium. Sudut diukur daripada garis normal, bukan daripada permukaan.'], ['Pantulan dalam penuh', 'Syaratnya cahaya bergerak dari medium lebih tumpat optik ke medium kurang tumpat optik dan sudut tuju melebihi sudut genting.'], ['Kanta', 'Kanta cembung boleh membentuk imej nyata yang boleh ditangkap pada skrin apabila objek berada di luar jarak fokus. Gunakan sinar utama untuk mengesahkan kedudukan imej.']],
    cards: [['Dari manakah sudut tuju diukur?', 'Daripada garis normal.'], ['Dua syarat pantulan dalam penuh?', 'Dari medium lebih tumpat optik ke kurang tumpat optik, dengan sudut tuju melebihi sudut genting.'], ['Apakah imej nyata?', 'Imej yang boleh dipaparkan pada skrin.']],
    quiz: [['Sudut tuju diukur antara sinar tuju dan apa?', ['Permukaan', 'Garis normal', 'Sinar pantul', 'Kanta'], 1, 'Normal tegak lurus kepada permukaan.'], ['Apakah syarat sudut untuk pantulan dalam penuh?', ['Kurang daripada sudut genting', 'Sama dengan sifar', 'Melebihi sudut genting', 'Sentiasa 90°'], 2, 'Sinar datang dari medium lebih tumpat optik.'], ['Kanta manakah boleh menumpukan sinar selari pada satu titik?', ['Kanta cembung', 'Kanta cekung', 'Cermin satah', 'Prisma sahaja'], 0, 'Kanta cembung ialah kanta penumpu.']],
    tip: 'Lukis garis normal dan labelkan sudut sebelum menggunakan hukum pembiasan.', print: [238, 290]
  }
];
