// Chapter openings are physical page numbers in the two supplied editions.
window.SUBJECT_DATA = [
  {
    n: 1, short: 'Fungsi dan persamaan kuadratik', name: 'Fungsi dan Persamaan Kuadratik dalam Satu Pemboleh Ubah', bookStart: [1, 10],
    desc: 'Daripada persamaan kepada bentuk parabola dan titik pintasan.',
    summary: 'Bentuk am fungsi kuadratik ialah f(x) = ax² + bx + c, dengan a ≠ 0. Grafnya ialah parabola. Apabila f(x) = 0, nilai x yang memenuhi persamaan ialah punca dan memberikan pintasan pada paksi-x.',
    topics: ['Ungkapan kuadratik', 'Paksi simetri dan titik maksimum atau minimum', 'Punca dan pemfaktoran'],
    notes: [
      ['Kenal pasti pekali', 'Dalam f(x) = −2x² + 5x − 4, a = −2, b = 5 dan c = −4. Pekali a negatif, maka parabola membuka ke bawah dan mempunyai titik maksimum. Pintasan pada paksi-y ialah (0, −4).'],
      ['Lakar dengan tiga maklumat', 'Bagi f(x) = x² − 4x + 3 = (x − 1)(x − 3), pintasan-x ialah (1, 0) dan (3, 0). Paksi simetri berada di tengah, iaitu x = 2. Gantikan x = 2 untuk mendapat titik minimum (2, −1).'],
      ['Bina persamaan daripada situasi', 'Segi empat tepat mempunyai lebar x cm, panjang (x + 2) cm dan luas 24 cm². Maka x(x + 2) = 24 dan (x + 6)(x − 4) = 0. Lebarnya 4 cm kerana ukuran panjang mesti positif.']
    ],
    cards: [['Apakah syarat bagi a dalam ax² + bx + c?', 'a ≠ 0.'], ['Apakah maksud punca pada graf?', 'Koordinat-x pada pintasan paksi-x.'], ['Bagaimanakah paksi simetri dikira?', 'x = −b/(2a).']],
    quiz: [
      ['Antara berikut, yang manakah kuadratik?', ['3x + 7','2x² − x + 1','x³ + x','4/x'],1,'Kuasa tertinggi pemboleh ubah ialah 2.'],
      ['Apakah punca bagi x² − 7x + 12 = 0?', ['−3 dan −4','−3 dan 4','3 dan 4','1 dan 12'],2,'(x − 3)(x − 4) = 0.'],
      ['Graf f(x) = −2x² + 8 mempunyai titik apa pada (0, 8)?', ['Maksimum','Minimum','Pintasan-x','Punca berganda'],0,'Pekali x² negatif dan paksi simetri ialah x = 0.'],
      ['Apakah nilai minimum bagi (x − 3)² + 2?', ['−3','0','3','2'],3,'Kuasa dua paling kecil ialah 0, apabila x = 3.']
    ],
    judge: [['Graf y = x² + 4 tidak memotong paksi-x.',true,'x² + 4 sekurang-kurangnya 4.'],['Semua persamaan kuadratik mempunyai dua punca nyata yang berbeza.',false,'Contohnya (x − 2)² = 0 mempunyai satu punca berulang.']],
    fill: [['Pintasan-y bagi y = x² − 5x + 6 ialah (0, ___).','6','Gantikan x = 0.'],['Paksi simetri bagi y = x² − 6x + 1 ialah x = ___.','3','−b/(2a) = 6/2.']],
    tip: 'Selepas memfaktorkan, gantikan setiap punca ke dalam persamaan asal. Untuk soalan ukuran, semak sama ada kedua-dua punca sesuai.',
    faq: [['Mengapakah x = 2 ialah paksi, tetapi (2, −1) ialah titik?', 'Paksi simetri ialah garis menegak. Titik pusingan terletak pada garis itu dan memerlukan dua koordinat.']]
  },
  {
    n: 2, name: 'Asas Nombor', bookStart: [33, 42],
    desc: 'Baca nilai tempat, tukar asas dan kira dalam asas yang diberi.',
    summary: 'Dalam asas b, nilai tempat dari kanan ialah 1, b, b² dan seterusnya. Digit yang dibenarkan bagi asas 2 hingga 10 bermula dengan 0 dan berakhir pada b − 1.',
    topics: ['Digit dan nilai tempat', 'Penukaran asas', 'Penambahan dan penolakan'],
    notes: [
      ['Daripada asas lima kepada asas sepuluh', '243₅ = 2 × 5² + 4 × 5 + 3 = 73₁₀. Digit 2 menyumbang 50, walaupun digit itu sendiri bernilai 2.'],
      ['Daripada asas sepuluh kepada asas lain', 'Tukar 26₁₀ kepada asas dua dengan membahagi berulang kali. Baki berturut-turut ialah 0, 1, 0, 1, 1. Baca dari baki terakhir untuk memperoleh 11010₂.'],
      ['Mengumpul semula', 'Dalam asas lima, 4 + 3 = 12₅. Maka 24₅ + 13₅ = 42₅. Untuk menolak, satu unit dari lajur kiri memberi lima unit pada lajur semasa.']
    ],
    cards: [['Digit terbesar dalam asas lapan?', '7.'],['Apakah nilai tempat ketiga dari kanan dalam asas enam?', '6² = 36.'],['Bagaimanakah baki pembahagian dibaca?', 'Daripada baki terakhir kepada baki pertama.']],
    quiz: [
      ['Yang manakah nombor asas lima yang sah?', ['153₅','420₅','507₅','652₅'],1,'Hanya 420 menggunakan digit 0 hingga 4.'],
      ['Apakah nilai 1011₂ dalam asas sepuluh?', ['9','10','11','13'],2,'8 + 0 + 2 + 1 = 11.'],
      ['Tukar 18₁₀ kepada asas lima.', ['33₅','23₅','31₅','13₅'],0,'18 = 3 × 5 + 3.'],
      ['Hitung 1000₂ − 1₂.', ['111₂','100₂','110₂','101₂'],0,'8 − 1 = 7, iaitu 111₂.']
    ],
    judge: [['Digit 8 boleh digunakan dalam asas lapan.',false,'Digit yang sah ialah 0 hingga 7.'],['10₇ mewakili tujuh dalam asas sepuluh.',true,'1 × 7 + 0 = 7.']],
    fill: [['Nilai 31₄ dalam asas sepuluh ialah ___.','13','3 × 4 + 1 = 13.'],['Tulis 6₁₀ dalam asas dua. Masukkan digit sahaja.','110','6 = 4 + 2.']],
    tip: 'Tulis asas pada setiap jawapan perantaraan. Semak hasil operasi dengan menukarnya kepada asas sepuluh.',
    faq: [['Mengapakah 10₂ dan 10₈ berbeza nilai?', 'Digit 1 berada pada tempat dua dalam asas dua dan pada tempat lapan dalam asas lapan.']]
  },
  {
    n: 3, name: 'Penaakulan Logik', bookStart: [55, 64],
    desc: 'Uji nilai kebenaran dan tentukan sama ada kesimpulan mengikut premis.',
    summary: 'Pernyataan mempunyai satu nilai kebenaran. Kata hubung menggabungkan pernyataan. Hujah deduktif bergerak daripada premis kepada kesimpulan yang mesti benar jika bentuknya sah dan semua premis benar.',
    topics: ['Pernyataan dan penafian', 'Implikasi dan kontrapositif', 'Hujah induktif dan deduktif'],
    notes: [
      ['Uji pernyataan majmuk', '“6 ialah genap dan 6 ialah perdana” palsu kerana satu bahagiannya palsu. Untuk “atau” dalam logik, memadai sekurang-kurangnya satu bahagian benar.'],
      ['Tukar bentuk implikasi', 'Bagi “Jika p, maka q”, akas ialah “Jika q, maka p”. Songsangan ialah “Jika bukan p, maka bukan q”. Kontrapositif ialah “Jika bukan q, maka bukan p” dan setara dengan implikasi asal.'],
      ['Nilai hujah', 'Semua gandaan 4 ialah genap. 20 ialah gandaan 4. Oleh itu 20 ialah genap. Ini hujah deduktif yang sah dengan premis benar. Sebaliknya, membuat rumus umum daripada beberapa kes ialah penaakulan induktif.']
    ],
    cards: [['Bilakah p dan q benar?', 'Apabila kedua-duanya benar.'],['Apakah penafian “semua” dalam ayat umum?', 'Sekurang-kurangnya satu contoh tidak memenuhi sifat itu.'],['Bilakah “jika p maka q” palsu?', 'Apabila p benar tetapi q palsu.']],
    quiz: [
      ['Yang manakah pernyataan?', ['Tutup pintu!','Berapakah 4 + 2?','9 ialah nombor ganjil.','Sila ukur meja.'],2,'Nilai kebenaran ayat itu boleh ditentukan.'],
      ['Apakah kontrapositif bagi p → q?', ['q → p','¬p → ¬q','p → ¬q','¬q → ¬p'],3,'Nafikan kedua-duanya dan songsangkan susunan.'],
      ['Meneliti beberapa pola sebelum membuat kesimpulan umum ialah penaakulan apa?', ['Deduktif','Induktif','Penafian','Akas'],1,'Kes khusus digunakan untuk membentuk kesimpulan umum.'],
      ['Apakah contoh penyangkal bagi “Semua nombor perdana ialah ganjil”?', ['2','3','7','9'],0,'2 ialah nombor perdana yang genap.']
    ],
    judge: [['Akas sentiasa setara dengan implikasi asal.',false,'Jika p maka q tidak semestinya bermakna jika q maka p.'],['Satu contoh penyangkal cukup untuk menolak pernyataan sejagat.',true,'Satu pengecualian menafikan perkataan “semua”.']],
    fill: [['Jika p palsu dan q benar, p atau q ialah ___.','benar','Sekurang-kurangnya satu bahagian benar.'],['Jika p dan q benar, nilai kebenaran p dan q ialah ___.','benar','Kedua-dua syarat dipenuhi.']],
    tip: 'Pisahkan bentuk hujah daripada kebenaran premisnya. Uji bentuk dahulu, kemudian semak setiap premis.',
    faq: [['Adakah satu contoh yang betul membuktikan ayat “semua”?', 'Satu contoh menyokong kes itu sahaja. Bukti umum perlu merangkumi setiap kes yang dimaksudkan.']]
  },
  {
    n: 4, name: 'Operasi Set', bookStart: [95, 104],
    desc: 'Tentukan kawasan persilangan, kesatuan dan pelengkap.',
    summary: 'A ∩ B terdiri daripada unsur yang berada dalam kedua-dua set. A ∪ B merangkumi semua unsur dalam sekurang-kurangnya satu set. Pelengkap A mengandungi unsur set semesta yang berada di luar A.',
    topics: ['Persilangan', 'Kesatuan', 'Operasi gabungan dan gambar rajah Venn'],
    notes: [
      ['Senaraikan unsur', 'Jika A = {1, 2, 4} dan B = {2, 3, 4}, maka A ∩ B = {2, 4} dan A ∪ B = {1, 2, 3, 4}. Unsur sepunya ditulis sekali sahaja dalam kesatuan.'],
      ['Kira tanpa pengiraan berganda', 'Jika 18 murid memilih catur, 15 memilih robotik dan 7 memilih kedua-duanya, n(C ∪ R) = 18 + 15 − 7 = 26. Jika terdapat 30 murid, maka 4 orang tidak memilih kedua-dua kelab itu (tiada kelab).'],
      ['Operasi gabungan', 'Untuk (A ∪ B) ∩ C, tentukan kesatuan dahulu. Daripada hasil itu, kekalkan hanya unsur yang juga berada dalam C.']
    ],
    cards: [['Apakah maksud A′?', 'Unsur set semesta yang bukan dalam A.'],['Apakah set kosong?', 'Set tanpa unsur, ditulis ∅ atau { }.'],['Apakah maksud set tidak bersilang?', 'Persilangannya kosong.']],
    quiz: [
      ['Jika A = {2, 4, 6} dan B = {4, 5}, apakah A ∩ B?', ['{2, 6}','{2, 4, 5, 6}','{5}','{4}'],3,'Hanya 4 berada dalam kedua-dua set.'],
      ['n(A) = 12, n(B) = 9 dan n(A ∩ B) = 4. Cari n(A ∪ B).',['17','21','25','8'],0,'12 + 9 − 4 = 17.'],
      ['Jika ξ = {1, 2, 3, 4} dan A = {1, 4}, apakah A′?', ['{1, 4}','{2, 3}','∅','{1, 2, 3, 4}'],1,'Keluarkan unsur A daripada set semesta.'],
      ['Apakah A ∩ A′?', ['A','ξ','∅','A′'],2,'Tiada unsur boleh berada dalam A dan di luar A serentak.']
    ],
    judge: [['A ∪ B sama dengan B ∪ A.',true,'Susunan tidak mengubah unsur kesatuan.'],['Unsur sepunya dikira dua kali dalam n(A ∪ B).',false,'Setiap unsur berlainan dikira sekali.']],
    fill: [['Dalam kelas 28 orang, 21 orang menyertai sekurang-kurangnya satu kelab. Berapa orang tidak menyertai mana-mana kelab?','7','28 − 21 = 7.'],['A = {1, 3}, B = {3, 5}. Bilangan unsur A ∪ B ialah ___.','3','Kesatuannya ialah {1, 3, 5}.']],
    tip: 'Isikan bahagian bertindih dahulu apabila melengkapkan gambar rajah Venn daripada bilangan ahli.',
    faq: [['Apakah beza “A sahaja” dengan A ∩ B?', 'A sahaja bermaksud unsur dalam A tetapi di luar B, iaitu A ∩ B′. Persilangan A ∩ B ialah bahagian yang dikongsi.']]
  },
  {
    n: 5, name: 'Rangkaian dalam Teori Graf', bookStart: [129, 138],
    desc: 'Modelkan hubungan, baca pemberat dan bandingkan laluan.',
    summary: 'Graf rangkaian menggunakan bucu untuk mewakili objek dan tepi untuk mewakili hubungan. Arah menunjukkan perjalanan yang dibenarkan. Pemberat boleh mewakili jarak, masa atau kos.',
    topics: ['Bucu, tepi dan darjah', 'Graf berarah dan berpemberat', 'Pokok dan laluan terpendek'],
    notes: [
      ['Kira darjah', 'Darjah bucu dalam graf tak berarah ialah bilangan hujung tepi pada bucu itu. Satu gelung menyumbang dua. Jumlah darjah semua bucu ialah dua kali bilangan tepi.'],
      ['Bandingkan laluan', 'Jika AB = 4 km, BC = 3 km dan AC = 9 km, laluan A–B–C sepanjang 7 km lebih pendek daripada laluan terus A–C. Gunakan jumlah pemberat bagi seluruh laluan.'],
      ['Kenal pasti pokok', 'Pokok ialah graf tak berarah yang bersambung dan tiada kitaran. Pokok dengan enam bucu mempunyai lima tepi. Pokok rentang menghubungkan semua bucu graf asal.']
    ],
    cards: [['Apakah maksud pemberat?', 'Nilai pada tepi, contohnya masa atau jarak.'],['Berapakah sumbangan satu gelung kepada darjah bucu?', 'Dua.'],['Berapa tepi pada pokok dengan n bucu?', 'n − 1.']],
    quiz: [
      ['Dalam peta tren, stesen paling sesuai diwakili oleh apa?', ['Tepi','Bucu','Gelung','Pemberat'],1,'Stesen ialah objek dan landasan menghubungkan objek tersebut.'],
      ['Jumlah darjah sebuah graf tak berarah ialah 18. Berapa tepi?', ['36','18','9','6'],2,'Setiap tepi menyumbang dua kepada jumlah darjah.'],
      ['Pokok dengan 8 bucu mempunyai berapa tepi?', ['8','9','16','7'],3,'8 − 1 = 7.'],
      ['Jika AB = 5, BC = 2 dan AC = 8, laluan terpendek dari A ke C mempunyai pemberat berapa?', ['7','8','5','2'],0,'Melalui B memberi 5 + 2 = 7.']
    ],
    judge: [['Graf berarah boleh memodelkan jalan sehala.',true,'Anak panah menunjukkan arah perjalanan.'],['Laluan dengan tepi paling sedikit sentiasa paling pendek dalam graf berpemberat.',false,'Panjang bergantung pada jumlah pemberat.']],
    fill: [['Graf tak berarah dengan 7 tepi mempunyai jumlah darjah ___.','14','Setiap tepi mempunyai dua hujung.'],['Pokok yang mempunyai 11 bucu mempunyai ___ tepi.','10','11 − 1 = 10.']],
    tip: 'Catat unit pemberat sebelum mengira. Laluan paling cepat dan laluan paling pendek boleh berbeza.',
    faq: [['Adakah graf yang bersambung semestinya pokok?', 'Tidak. Graf bersambung yang mengandungi kitaran bukan pokok.']]
  },
  {
    n: 6, short: 'Ketaksamaan linear', name: 'Ketaksamaan Linear dalam Dua Pemboleh Ubah', bookStart: [155, 164],
    desc: 'Tukarkan syarat kepada ketaksamaan dan tentukan rantau yang memenuhi semua syarat.',
    summary: 'Garis sempadan membahagikan satah kepada dua rantau. Satu titik ujian menentukan bahagian yang memenuhi ketaksamaan. Bagi sistem ketaksamaan, penyelesaiannya ialah persilangan semua rantau yang memenuhi syarat.',
    topics: ['Garis sempadan', 'Titik ujian', 'Rantau sepunya dan kekangan'],
    notes: [
      ['Lukis garis sempadan', 'Untuk x + 2y ≤ 6, lukis garis melalui (6, 0) dan (0, 3). Gunakan garis penuh kerana titik pada garis memenuhi syarat sama dengan. Bagi tanda < atau >, gunakan garis putus-putus.'],
      ['Pilih rantau', 'Uji (0, 0) dalam x + 2y ≤ 6. Oleh sebab 0 ≤ 6 benar, pilih bahagian yang mengandungi asalan. Jika garis melalui asalan, gunakan titik lain yang bukan pada garis.'],
      ['Gabungkan syarat', 'Sebuah gerai menyediakan paling banyak 25 cawan minuman. Jika x dan y ialah bilangan cawan bagi dua jenis minuman, maka x + y ≤ 25, x ≥ 0 dan y ≥ 0. Bilangan cawan mestilah integer.']
    ],
    cards: [['Bilakah garis penuh digunakan?', 'Apabila tanda ≤ atau ≥ digunakan.'],['Apakah maksud “sekurang-kurangnya 8”?', 'Nilai itu lebih besar daripada atau sama dengan 8.'],['Apakah penyelesaian bagi sistem ketaksamaan?', 'Semua titik yang memenuhi setiap ketaksamaan serentak.']],
    quiz: [
      ['Garis sempadan bagi y < 2x + 1 dilukis bagaimana?', ['Penuh','Putus-putus','Menegak sahaja','Sebagai satu titik'],1,'Tanda < mengecualikan titik pada garis.'],
      ['Titik manakah memenuhi x + y ≤ 5?', ['(4, 3)','(3, 4)','(2, 2)','(5, 1)'],2,'2 + 2 = 4 ≤ 5.'],
      ['Jumlah tambang x dan y paling banyak RM40. Pilih syarat yang tepat.', ['x + y ≤ 40','x + y ≥ 40','x + y > 40','x − y = 40'],0,'Paling banyak membenarkan 40 dan nilai yang lebih kecil.'],
      ['Diberi x ≥ 2 dan y ≥ 3, titik manakah memenuhi kedua-duanya?', ['(1, 4)','(3, 2)','(0, 3)','(2, 3)'],3,'Koordinat pada kedua-dua sempadan dibenarkan.']
    ],
    judge: [['Titik pada y = x turut memenuhi y > x.',false,'Tanda > tidak termasuk kes sama dengan.'],['Satu titik boleh memenuhi dua ketaksamaan serentak.',true,'Titik itu berada dalam rantau sepunya.']],
    fill: [['Pada garis x + 2y = 10, jika x = 0, maka y = ___.','5','2y = 10.'],['Jika x + y ≤ 12 dan x = 7, nilai terbesar y ialah ___.','5','y ≤ 12 − 7.']],
    tip: 'Uji satu titik yang bukan pada garis. Gantikan koordinatnya ke dalam setiap ketaksamaan sebelum memilih rantau.',
    faq: [['Bolehkah saya sentiasa menggunakan (0, 0) sebagai titik ujian?', 'Tidak. Jika (0, 0) terletak pada sempadan, pilih titik lain untuk membezakan kedua-dua bahagian garis.']]
  },
  {
    n: 7, name: 'Graf Gerakan', bookStart: [183, 192],
    desc: 'Tafsirkan kecerunan dan luas untuk menerangkan suatu perjalanan.',
    summary: 'Pada graf jarak–masa, kecerunan memberikan kadar perubahan jarak. Pada graf laju–masa, kecerunan memberikan pecutan dan luas di bawah graf memberikan jarak yang dilalui.',
    topics: ['Graf jarak–masa', 'Graf laju–masa', 'Laju purata'],
    notes: [
      ['Tafsir satu segmen', 'Jarak sebuah bas dari stesen meningkat daripada 5 km kepada 17 km dalam 0.5 jam. Lajunya ialah (17 − 5) ÷ 0.5 = 24 km/j. Segmen mengufuk pada graf jarak–masa menunjukkan bas berhenti.'],
      ['Gunakan luas', 'Laju meningkat secara seragam daripada 0 kepada 8 m/s dalam 5 s. Luas segi tiga di bawah graf ialah ½ × 5 × 8 = 20 m. Jika laju kemudian kekal 8 m/s selama 3 s, tambah 24 m lagi.'],
      ['Masukkan masa berhenti', 'Sebuah bas bergerak sejauh 60 km dalam 1 jam dan berhenti selama 30 minit. Laju purata untuk keseluruhan tempoh itu ialah 60 ÷ 1.5 = 40 km/j.']
    ],
    cards: [['Apakah kecerunan graf laju–masa?', 'Pecutan.'],['Apakah luas di bawah graf laju–masa?', 'Jarak yang dilalui.'],['Bagaimanakah laju purata dikira?', 'Jumlah jarak dibahagi jumlah masa.']],
    quiz: [
      ['Sebuah kereta bergerak 30 km dalam 0.5 jam. Berapakah lajunya?', ['15 km/j','30 km/j','60 km/j','90 km/j'],2,'30 ÷ 0.5 = 60.'],
      ['Segmen mengufuk pada graf laju–masa pada 6 m/s menunjukkan apa?', ['Objek pegun','Laju seragam','Pecutan 6 m/s²','Jarak sifar'],1,'Laju kekal pada 6 m/s.'],
      ['Laju berubah daripada 4 kepada 10 m/s dalam 3 s. Cari pecutan.', ['2 m/s²','3 m/s²','6 m/s²','14 m/s²'],0,'(10 − 4) ÷ 3 = 2.'],
      ['Objek bergerak seragam pada 5 m/s selama 7 s. Berapakah jaraknya?', ['2 m','12 m','7 m','35 m'],3,'Luas segi empat tepat ialah 5 × 7.']
    ],
    judge: [['Graf jarak dari rumah yang menurun boleh menunjukkan perjalanan balik.',true,'Jarak dari titik rujukan semakin kecil.'],['Laju purata sentiasa sama dengan purata aritmetik dua laju.',false,'Bahagikan jumlah jarak dengan jumlah masa.']],
    fill: [['Objek bergerak pada 12 m/s selama 4 s. Jarak = ___ m.','48','12 × 4 = 48.'],['Laju turun daripada 18 kepada 6 m/s dalam 4 s. Magnitud nyahpecutan = ___ m/s².','3','(18 − 6) ÷ 4 = 3.']],
    tip: 'Baca label pada kedua-dua paksi sebelum memilih antara kecerunan dengan luas. Selaraskan unit masa dahulu.',
    faq: [['Bolehkah graf laju–masa mengufuk apabila objek sedang bergerak?', 'Ya. Pada ketinggian positif, garis mengufuk bermaksud laju malar. Objek pegun jika lajunya sifar.']]
  },
  {
    n: 8, name: 'Sukatan Serakan Data Tak Terkumpul', bookStart: [211, 220],
    desc: 'Bandingkan sebaran data melalui sukatan, plot kotak dan kuartil.',
    summary: 'Dua set data dengan min yang sama boleh mempunyai sebaran berbeza. Julat dan julat antara kuartil mengukur jarak antara nilai tertentu. Varians dan sisihan piawai mengambil kira setiap nilai.',
    topics: ['Julat dan julat antara kuartil', 'Plot kotak', 'Varians dan sisihan piawai'],
    notes: [
      ['Susun data dahulu', 'Bagi 2, 3, 4, 7, 8, 10, median ialah (4 + 7) ÷ 2 = 5.5. Median separuh bawah ialah Q₁ = 3 dan median separuh atas ialah Q₃ = 8. Julat antara kuartil ialah 8 − 3 = 5.'],
      ['Hitung varians', 'Bagi 2, 4, 6, min ialah 4. Kuasa dua sisihan ialah 4, 0 dan 4. Varians populasi = 8/3 dan sisihan piawai ialah √(8/3).'],
      ['Tafsir perubahan', 'Menambah pemalar yang sama kepada setiap nilai mengalihkan kedudukan data tanpa mengubah serakan. Jika semua nilai didarab dengan 2, sisihan piawai menjadi dua kali ganda dan varians empat kali ganda.']
    ],
    cards: [['Apakah julat?', 'Nilai maksimum tolak nilai minimum.'],['Apakah JAK?', 'Julat antara kuartil, Q₃ − Q₁.'],['Apakah hubungan sisihan piawai dengan varians?', 'Sisihan piawai ialah punca kuasa dua varians.']],
    quiz: [
      ['Apakah julat bagi 3, 7, 8, 14?', ['7','8','11','14'],2,'14 − 3 = 11.'],
      ['Jika Q₁ = 12 dan Q₃ = 21, cari JAK.', ['9','12','21','33'],0,'21 − 12 = 9.'],
      ['Jika varians ialah 16 cm², apakah sisihan piawai?', ['8 cm','4 cm','16 cm','256 cm'],1,'√16 = 4 dan unitnya cm.'],
      ['Dua kumpulan mempunyai min yang sama. Kumpulan dengan sisihan piawai lebih kecil mempunyai nilai yang bagaimana?', ['Sentiasa lebih besar','Semuanya sifar','Sentiasa sama','Lebih rapat dengan min secara keseluruhan'],3,'Sisihan piawai mengukur sebaran sekitar min.']
    ],
    judge: [['Semua nilai yang sama memberikan varians sifar.',true,'Setiap sisihan daripada min ialah sifar.'],['Julat hanya bergantung pada dua kuartil tengah.',false,'Julat menggunakan nilai maksimum dan minimum.']],
    fill: [['Data mempunyai nilai minimum 5 dan maksimum 19. Julat = ___.','14','19 − 5 = 14.'],['Sisihan piawai ialah 3. Varians ialah ___.','9','3² = 9.']],
    tip: 'Labelkan minimum, Q₁, median, Q₃ dan maksimum sebelum melukis plot kotak. Gunakan unit kuasa dua bagi varians.',
    faq: [['Mengapakah JAK berguna jika ada nilai ekstrem?', 'JAK mengukur lebar 50% data di tengah. Ia biasanya kurang dipengaruhi oleh satu nilai ekstrem berbanding julat.']]
  },
  {
    n: 9, name: 'Kebarangkalian Peristiwa Bergabung', bookStart: [243, 252],
    desc: 'Gunakan jadual, gambar rajah pokok dan operasi peristiwa.',
    summary: '“A atau B” melibatkan kesatuan manakala “A dan B” melibatkan persilangan. Pilih kaedah pengiraan dengan memeriksa sama ada peristiwa bersandar, tidak bersandar atau saling eksklusif.',
    topics: ['Ruang sampel dan peristiwa bergabung', 'Peristiwa bersandar dan tidak bersandar', 'Peristiwa saling eksklusif'],
    notes: [
      ['Gandakan sepanjang satu laluan', 'Lambung syiling adil dan baling dadu adil secara bebas. Kebarangkalian mendapat kepala dan nombor 6 ialah ½ × ⅙ = 1/12.'],
      ['Kemas kini selepas cabutan', 'Beg mengandungi 3 guli merah dan 2 biru. Dua cabutan tanpa pengembalian memberikan P(dua merah) = 3/5 × 2/4 = 3/10. Selepas merah pertama, dua daripada empat guli yang tinggal ialah merah.'],
      ['Tolak pertindihan sekali', 'Pada dadu adil, A = nombor genap dan B = nombor lebih daripada 4. P(A ∪ B) = 3/6 + 2/6 − 1/6 = 4/6. Angka 6 ialah hasil yang berada dalam kedua-dua peristiwa.']
    ],
    cards: [['Apakah peristiwa saling eksklusif?', 'Dua peristiwa yang tidak boleh berlaku serentak.'],['Apakah P(A′)?', '1 − P(A).'],['Bagaimanakah cabutan tanpa pengembalian mengubah pokok?', 'Kandungan dan jumlah objek berubah pada cabang seterusnya.']],
    quiz: [
      ['Dua syiling adil dilambung secara bebas. Cari P(dua kepala).', ['1/2','1/4','3/4','1'],1,'½ × ½ = ¼.'],
      ['Dalam satu balingan dadu, pasangan manakah saling eksklusif?', ['Genap dan 6','Ganjil dan 3','Ganjil dan genap','Perdana dan 2'],2,'Tiada nombor yang ganjil dan genap serentak.'],
      ['P(A) = 0.4, P(B) = 0.3, P(A ∩ B) = 0.1. Cari P(A ∪ B).', ['0.6','0.7','0.8','0.12'],0,'0.4 + 0.3 − 0.1 = 0.6.'],
      ['Jika P(hujan) = 0.25, berapakah P(tidak hujan)?',['0.25','0.5','1.25','0.75'],3,'1 − 0.25 = 0.75.']
    ],
    judge: [['Jika A dan B saling eksklusif, P(A ∩ B) = 0.',true,'Tiada hasil sepunya.'],['Cabutan guli tanpa pengembalian sentiasa mengekalkan kebarangkalian warna kedua.',false,'Warna pertama mengubah kandungan yang tinggal apabila terdapat lebih daripada satu warna.']],
    fill: [['Satu syiling adil dilambung dua kali. Berapakah bilangan kesudahan tertib yang mungkin?','4','KK, KE, EK dan EE, dengan K = kepala dan E = ekor.'],['Jika P(A) = 0.2, maka P(A′) = ___.','0.8','1 − 0.2 = 0.8.']],
    tip: 'Labelkan kebarangkalian pada setiap cabang. Darab sepanjang laluan, kemudian tambah laluan yang berlainan bagi peristiwa yang dikehendaki.',
    faq: [['Adakah saling eksklusif sama dengan tidak bersandar?', 'Tidak. Saling eksklusif bermaksud tidak boleh berlaku bersama. Tidak bersandar bermaksud kejadian satu peristiwa tidak mengubah kebarangkalian satu lagi.']]
  },
  {
    n: 10, short: 'Pengurusan kewangan', name: 'Matematik Pengguna: Pengurusan Kewangan', bookStart: [271, 280],
    desc: 'Gunakan belanjawan dan aliran tunai untuk menilai sasaran simpanan.',
    summary: 'Mulakan dengan matlamat yang boleh diukur dan tempoh yang jelas. Bandingkan pendapatan dan perbelanjaan, bina pelan, laksanakannya, kemudian semak kemajuan.',
    topics: ['Matlamat SMART', 'Aliran tunai', 'Membina dan menyemak pelan kewangan'],
    notes: [
      ['Nyatakan sasaran', '“Simpan RM480 untuk kalkulator dalam 8 bulan” menyatakan tujuan, amaun dan tempoh. Tanpa faedah atau simpanan awal, sasaran bulanannya ialah RM480 ÷ 8 = RM60.'],
      ['Hitung aliran tunai', 'Dalam satu contoh belanjawan, pendapatan bulanan RM1 800 dan perbelanjaan RM1 530. Lebihan ialah RM270. Jika perbelanjaan melebihi pendapatan, aliran tunai menjadi negatif.'],
      ['Semak pelan', 'Seorang murid mahu mengumpul RM360 dalam 6 bulan dan sudah mempunyai RM90. Bakal simpanan bulanan ialah (360 − 90) ÷ 6 = RM45. Jika lebihan bulanannya hanya RM30, sasaran atau jadual perbelanjaan perlu disemak.']
    ],
    cards: [['Bagaimanakah aliran tunai bersih dikira?', 'Jumlah pendapatan tolak jumlah perbelanjaan bagi tempoh yang sama.'],['Apakah contoh perbelanjaan tetap?', 'Sewa bulanan yang ditetapkan dalam perjanjian.'],['Apakah maksud T dalam SMART?', 'Time-bound, iaitu mempunyai tempoh yang ditetapkan.']],
    quiz: [
      ['Pendapatan RM2 400, perbelanjaan RM2 050. Cari lebihan.', ['RM250','RM350','RM450','RM4 450'],1,'2 400 − 2 050 = 350.'],
      ['Sasaran RM900 dalam 10 bulan, tanpa simpanan awal atau faedah. Berapakah simpanan bulanan?', ['RM9','RM100','RM90','RM900'],2,'900 ÷ 10 = 90.'],
      ['Antara berikut, yang manakah contoh perbelanjaan berubah?', ['Sewa tetap','Ansuran tetap','Yuran bulanan tetap','Kos makanan mengikut pembelian'],3,'Jumlahnya boleh berubah mengikut pembelian.'],
      ['Matlamat manakah paling mudah diukur?', ['Simpan RM50 sebulan selama 6 bulan','Simpan banyak','Jadi kaya','Kurangkan sedikit belanja'],0,'Amaun dan tempoh dapat dibandingkan dengan pencapaian sebenar.']
    ],
    judge: [['Aliran tunai negatif bermaksud perbelanjaan melebihi pendapatan.',true,'Pendapatan ditolak perbelanjaan menghasilkan nilai negatif.'],['Simpanan awal tidak perlu diambil kira ketika menghitung baki sasaran.',false,'Tolak amaun yang sudah disimpan daripada sasaran.']],
    fill: [['Sasaran RM600, simpanan awal RM120, tempoh 8 bulan, tanpa faedah. Simpanan bulanan = RM___.','60','(600 − 120) ÷ 8 = 60.'],['Pendapatan RM900 dan perbelanjaan RM750. Lebihan = RM___.','150','900 − 750 = 150.']],
    tip: 'Gunakan tempoh yang sama untuk pendapatan, perbelanjaan dan sasaran. Kira baki sasaran selepas menolak simpanan sedia ada.',
    faq: [['Apakah beza pendapatan dengan aliran tunai bersih?', 'Pendapatan ialah wang masuk. Aliran tunai bersih mengambil kira wang masuk dan wang keluar dalam tempoh yang sama.']]
  }
];

// Additional chapter-specific revision questions.
const extraMathsQuestions = [[["Apakah darjah tertinggi dalam fungsi kuadratik?", "2", "1", "3", "4"], ["Berapakah nilai x kuasa dua apabila x = 3?", "9", "6", "3", "12"], ["Punca persamaan x^2 - 4 = 0 ialah", "2 dan -2", "4 dan -4", "2 sahaja", "0 dan 4"], ["Graf y = x^2 membuka ke arah", "Atas", "Bawah", "Kiri", "Kanan"], ["Apakah paksi simetri graf y = x^2?", "x = 0", "y = 1", "x = 1", "y = 0"], ["Berapakah nilai (x - 2)(x + 2)?", "x^2 - 4", "x^2 + 4", "x^2 - 2", "x^2 + 2"]], [["Digit terbesar yang dibenarkan dalam asas lima ialah", "4", "5", "6", "9"], ["Apakah nilai 10 dalam asas dua dalam asas sepuluh?", "2", "10", "1", "4"], ["Apakah nilai 11 dalam asas dua dalam asas sepuluh?", "3", "2", "11", "4"], ["Tukar 7 dalam asas sepuluh kepada asas dua.", "111", "101", "110", "1000"], ["Apakah nilai 20 dalam asas lima dalam asas sepuluh?", "10", "20", "5", "7"], ["Apakah nilai 100 dalam asas dua dalam asas sepuluh?", "4", "2", "8", "100"]], [["Negasi bagi p benar ialah", "p tidak benar", "p dan q", "p atau q", "jika p maka q"], ["Implikasi jika p maka q palsu apabila", "p benar dan q palsu", "p palsu dan q benar", "kedua-duanya benar", "kedua-duanya palsu"], ["Pernyataan 3 ialah nombor ganjil adalah", "Benar", "Palsu", "Kedua-duanya", "Bukan pernyataan"], ["Pernyataan 8 ialah nombor perdana adalah", "Palsu", "Benar", "Ayat tanya", "Tidak boleh dinilai"], ["Perkataan yang menghubungkan konjungsi ialah", "dan", "atau", "jika sahaja", "bukan"], ["Apakah contoh penaakulan deduktif?", "Menggunakan peraturan umum pada kes khusus", "Meneka tanpa alasan", "Mengukur suhu", "Membina jadual rawak"]], [["Jika A = {1, 2} dan B = {2, 3}, persilangan A dan B ialah", "{2}", "{1, 3}", "{1, 2, 3}", "set kosong"], ["Jika A = {1, 2} dan B = {2, 3}, kesatuan A dan B ialah", "{1, 2, 3}", "{2}", "{1, 3}", "set kosong"], ["Berapa unsur dalam set {a, b, c}?", "3", "2", "1", "4"], ["Apakah maksud set kosong?", "Set tanpa unsur", "Set dengan satu unsur", "Set semesta", "Set dengan dua unsur"], ["Jika set semesta {1, 2, 3} dan A = {1}, pelengkap A ialah", "{2, 3}", "{1}", "{1, 2}", "set kosong"], ["Jika A = {1, 2}, yang manakah subset A?", "{1}", "{3}", "{1, 3}", "{4}"]], [["Dalam graf, bucu dihubungkan oleh", "Sisi", "Sudut sahaja", "Set kosong", "Paksi nombor"], ["Jumlah darjah semua bucu ialah", "Dua kali bilangan sisi", "Bilangan bucu", "Bilangan sisi tambah satu", "Sentiasa sifar"], ["Satu sisi yang menghubungkan dua bucu berbeza menyumbang jumlah darjah", "2", "1", "3", "4"], ["Laluan yang bermula dan berakhir pada bucu yang sama dikenali sebagai", "Litar", "Pokok", "Bucu", "Matriks"], ["Pokok dengan 4 bucu mempunyai berapa sisi?", "3", "4", "5", "2"], ["Apakah darjah bucu yang mempunyai tiga sisi bertemu padanya?", "3", "1", "2", "6"]], [["Titik (2, 3) memenuhi y > x kerana", "3 > 2", "2 > 3", "3 = 2", "2 < 0"], ["Garis y = 2 ialah", "Garis mengufuk", "Garis mencancang", "Parabola", "Bulatan"], ["Garis x = 3 ialah", "Garis mencancang", "Garis mengufuk", "Parabola", "Lengkung"], ["Titik (0, 0) memenuhi x + y <= 2?", "Ya", "Tidak", "Hanya apabila x = 2", "Tidak boleh ditentukan"], ["Titik (1, 1) memenuhi x + y <= 2 kerana", "1 + 1 = 2", "1 + 1 = 3", "1 + 1 = 0", "1 + 1 > 2"], ["Apakah yang diwakili kawasan berlorek yang betul?", "Semua titik yang memenuhi ketaksamaan", "Hanya satu titik", "Semua titik pada paksi-x sahaja", "Tiada penyelesaian"]], [["Kecerunan graf jarak-masa mewakili", "Laju", "Pecutan", "Jisim", "Daya"], ["Kecerunan graf halaju-masa mewakili", "Pecutan", "Jarak", "Masa", "Jisim"], ["Luas di bawah graf halaju-masa mewakili", "Sesaran", "Pecutan", "Jisim", "Daya"], ["Jarak 60 m dalam 10 s memberi laju", "6 m/s", "60 m/s", "10 m/s", "600 m/s"], ["Halaju meningkat daripada 2 m/s kepada 8 m/s dalam 3 s. Pecutan ialah", "2 m/s^2", "3 m/s^2", "6 m/s^2", "10 m/s^2"], ["Garis mengufuk pada graf jarak-masa menunjukkan", "Objek pegun", "Pecutan meningkat", "Jarak meningkat", "Laju meningkat"]], [["Julat bagi data 2, 4, 8 ialah", "6", "4", "8", "14"], ["Median bagi 2, 5, 9 ialah", "5", "2", "9", "16"], ["Mod bagi 1, 2, 2, 3 ialah", "2", "1", "3", "8"], ["Min bagi 2, 4, 6 ialah", "4", "2", "6", "12"], ["Julat bagi data 7, 7, 7 ialah", "0", "7", "14", "21"], ["Sebelum mencari median, data perlu", "Disusun mengikut turutan", "Dibundarkan semuanya", "Dibuang nilai tertinggi", "Dikuasakan dua"]], [["Kebarangkalian peristiwa mustahil ialah", "0", "1", "2", "1/2"], ["Kebarangkalian peristiwa pasti ialah", "1", "0", "2", "1/2"], ["P(A bukan berlaku) sama dengan", "1 - P(A)", "1 + P(A)", "2P(A)", "P(A) - 1"], ["Kebarangkalian kepala pada syiling adil ialah", "1/2", "0", "1", "1/4"], ["Apabila A dan B saling eksklusif, kebarangkalian persilangan ialah", "0", "1", "1/2", "2"], ["Jika P(A) = 0.3, P(bukan A) ialah", "0.7", "0.3", "1.3", "0"]], [["Pendapatan RM2,000 dan perbelanjaan RM1,700 menghasilkan lebihan", "RM300", "RM200", "RM1,700", "RM3,700"], ["Simpan RM100 sebulan selama 6 bulan tanpa faedah. Jumlah simpanan ialah", "RM600", "RM100", "RM60", "RM700"], ["Sewa bulanan yang sama biasanya ialah", "Perbelanjaan tetap", "Pendapatan", "Aset semasa", "Perbelanjaan luar jangka"], ["Aliran tunai bersih dikira sebagai", "Pendapatan tolak perbelanjaan", "Pendapatan tambah perbelanjaan", "Perbelanjaan tolak simpanan sahaja", "Pendapatan darab perbelanjaan"], ["Matlamat RM500 dengan simpanan awal RM100 memerlukan baki", "RM400", "RM600", "RM100", "RM500"], ["Apakah tujuan bajet?", "Merancang pendapatan dan perbelanjaan", "Menghapus semua pendapatan", "Menjamin tiada kecemasan", "Menggantikan akaun bank"]]];
window.SUBJECT_DATA.forEach((chapter, index) => {
  const extra = extraMathsQuestions[index] || [];
  chapter.quiz.push(...extra.map(([question, correct, ...other], i) => { const options = [...other]; const answer = (i + index) % 4; options.splice(answer, 0, correct); return [question, options, answer, 'Jawapan: ' + correct + '.']; }));
  const existing = new Set(chapter.cards.map(card => card[0].trim().toLowerCase()));
  for (const question of chapter.quiz) {
    if (chapter.cards.length >= 10) break;
    const key = question[0].trim().toLowerCase();
    if (!existing.has(key)) { chapter.cards.push([question[0], question[1][question[2]] + (question[3] ? ' ? ' + question[3] : '')]); existing.add(key); }
  }
});

const moreMathsQuestions = [[["Berapakah nilai x^2 apabila x = -4?", "16", "-16", "8", "-8"], ["Faktor bagi x^2 - 9 ialah", "(x - 3)(x + 3)", "(x - 9)(x + 1)", "(x - 3)^2", "(x + 3)^2"], ["Graf y = -x^2 membuka ke arah", "Bawah", "Atas", "Kanan", "Kiri"], ["Punca bagi x^2 = 25 ialah", "5 dan -5", "25 dan -25", "5 sahaja", "0 dan 25"], ["Pintasan-y bagi y = x^2 + 4 ialah", "4", "0", "-4", "1"]], [["Nilai 101 dalam asas dua dalam asas sepuluh ialah", "5", "3", "4", "6"], ["Nilai 110 dalam asas dua dalam asas sepuluh ialah", "6", "5", "4", "7"], ["Tukar 4 dalam asas sepuluh kepada asas dua.", "100", "10", "11", "101"], ["Digit 2 dalam 23 asas lima mempunyai nilai", "10", "2", "5", "20"], ["Apakah asas bagi sistem nombor perpuluhan?", "10", "2", "5", "8"]], [["Negasi x ialah nombor positif ialah", "x bukan nombor positif", "x ialah nombor ganjil", "x ialah nombor perdana", "x ialah nombor genap"], ["Pernyataan 5 ialah nombor perdana ialah", "Benar", "Palsu", "Ayat tanya", "Arahan"], ["Pernyataan 4 ialah nombor ganjil ialah", "Palsu", "Benar", "Ayat tanya", "Arahan"], ["Disjungsi menggunakan perkataan", "atau", "dan", "bukan sahaja", "kerana"], ["Adakah ayat Tutup pintu! suatu pernyataan logik?", "Tidak, ia arahan", "Ya, sentiasa benar", "Ya, sentiasa palsu", "Ya, nombor bulat"]], [["Jika A = {1, 2}, bilangan unsur A ialah", "2", "1", "3", "0"], ["Jika A = {1} dan B = {2}, persilangan A dan B ialah", "set kosong", "{1, 2}", "{1}", "{2}"], ["Jika A = {a} dan B = {b}, kesatuan A dan B ialah", "{a, b}", "set kosong", "{a}", "{b}"], ["Set yang tiada unsur dikenali sebagai", "Set kosong", "Set semesta", "Set tak terhingga", "Set pelengkap penuh"], ["Jika semesta {1, 2} dan A = {1, 2}, pelengkap A ialah", "set kosong", "{1, 2}", "{1}", "{2}"]], [["Berapa hujung bagi satu sisi yang menghubungkan dua bucu berlainan?", "2", "1", "3", "4"], ["Graf yang semua bucunya boleh dicapai melalui laluan dipanggil", "Graf terhubung", "Graf kosong semestinya", "Set kosong", "Graf tanpa bucu"], ["Pokok dengan 5 bucu mempunyai", "4 sisi", "5 sisi", "6 sisi", "3 sisi"], ["Jumlah darjah graf dengan 3 sisi ialah", "6", "3", "9", "12"], ["Pokok dengan 2 bucu mempunyai", "1 sisi", "2 sisi", "3 sisi", "0 sisi"]], [["Adakah (0, 1) memenuhi y >= 0?", "Ya", "Tidak", "Hanya jika x = 1", "Hanya jika y = -1"], ["Adakah (1, 2) memenuhi x + y < 3?", "Tidak", "Ya", "Hanya jika x = 0", "Hanya jika y = 0"], ["Adakah (1, 2) memenuhi x + y <= 3?", "Ya", "Tidak", "Hanya jika x = 3", "Hanya jika y = 0"], ["Adakah (-1, 2) memenuhi x >= 0?", "Tidak", "Ya", "Hanya jika y = 0", "Hanya jika x = 1"], ["Garis sempadan x = 2 melalui titik", "(2, 0)", "(0, 1)", "(1, 0)", "(0, 0)"]], [["Jarak 100 m dalam 20 s memberikan laju", "5 m/s", "20 m/s", "80 m/s", "120 m/s"], ["Objek bergerak pada 4 m/s selama 5 s. Jaraknya", "20 m", "9 m", "1 m", "25 m"], ["Halaju meningkat daripada 3 m/s kepada 9 m/s dalam 2 s. Pecutan", "3 m/s^2", "6 m/s^2", "12 m/s^2", "4.5 m/s^2"], ["Jika objek pegun selama 5 saat, perubahan jaraknya", "0 m", "5 m", "1 m", "10 m"], ["Dalam graf jarak-masa, paksi masa lazimnya paksi", "Mengufuk", "Mencancang", "Serong", "Tiada paksi"]], [["Min bagi 3, 6, 9 ialah", "6", "3", "9", "18"], ["Median bagi 1, 2, 7 ialah", "2", "1", "7", "10"], ["Julat bagi 5 dan 12 ialah", "7", "5", "12", "17"], ["Mod bagi 4, 4, 5 ialah", "4", "5", "9", "13"], ["Julat ditentukan dengan", "Nilai maksimum tolak nilai minimum", "Jumlah bahagi bilangan data", "Nilai tengah sahaja", "Nilai paling kerap sahaja"]], [["Kebarangkalian mendapat nombor genap pada dadu adil ialah", "1/2", "1/6", "1/3", "1"], ["Kebarangkalian mendapat 6 pada dadu adil ialah", "1/6", "1/2", "1/3", "1"], ["Jika P(A) = 0.8, P(bukan A) ialah", "0.2", "0.8", "1.8", "0"], ["Kebarangkalian mesti antara", "0 dan 1", "-1 dan 2", "1 dan 10", "-10 dan 0"], ["Jika P(A) = 1, peristiwa A ialah", "Pasti", "Mustahil", "Sama mungkin dengan mustahil", "Negatif"]], [["Simpanan RM40 sebulan selama 5 bulan tanpa faedah ialah", "RM200", "RM45", "RM100", "RM400"], ["Pendapatan RM1,200 dan belanja RM1,000 memberi lebihan", "RM200", "RM100", "RM2,200", "RM1,000"], ["Matlamat RM300 dengan simpanan RM50 memerlukan baki", "RM250", "RM350", "RM150", "RM300"], ["Belanja RM100 melebihi pendapatan RM80 menghasilkan", "Defisit RM20", "Lebihan RM20", "Lebihan RM180", "Defisit RM180"], ["Bajet membandingkan pendapatan dan perbelanjaan bagi", "Tempoh yang sama", "Tempoh rawak yang berlainan", "Hanya satu hari sepanjang masa", "Mata wang yang tidak berkaitan"]]];
window.SUBJECT_DATA.forEach((chapter,index)=>{
  moreMathsQuestions[index].forEach(([question,correct,...wrong],i)=>{
    const options=[...wrong],answer=(i+index+1)%4; options.splice(answer,0,correct);
    chapter.quiz.push([question,options,answer,'Jawapan: '+correct+'.']);
    chapter.cards.push([question,correct]);
  });
});
