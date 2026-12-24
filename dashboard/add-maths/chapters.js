// Physical PDF page ranges checked against the supplied KSSM textbook contents.
const additionalMaths = [
  {
    name: 'Fungsi', print: [8, 41],
    topics: ['Fungsi', 'Fungsi gubahan', 'Fungsi songsang'],
    summary: 'Fungsi memadankan setiap input dalam domain kepada tepat satu output. Fungsi gubahan mengaplikasikan satu fungsi selepas fungsi yang lain. Fungsi songsang menukar peranan input dan output apabila pemadanan itu satu dengan satu.',
    notes: [['Tatatanda fungsi', 'Jika f(x) = 2x + 3, maka f(4) = 11. Domain ialah set input yang dibenarkan.'], ['Gubahan', 'Jika g(x) = x² dan f(x) = 2x + 3, maka f(g(2)) = f(4) = 11 tetapi g(f(2)) = g(7) = 49. Susunan penting.'], ['Songsang', 'Bagi f(x) = 2x + 3, tukar y = 2x + 3 kepada x = (y − 3)/2. Maka f⁻¹(x) = (x − 3)/2.']],
    cards: [['Apakah domain?', 'Set input yang dibenarkan.'], ['Apakah f(g(x))?', 'Laksanakan g dahulu, kemudian f.'], ['Bilakah fungsi songsang wujud sebagai fungsi?', 'Apabila pemadanan asal satu dengan satu pada domain yang dipilih.']],
    quiz: [['f(x) = 3x − 2. Cari f(5).', ['11', '13', '15', '17'], 1, '3(5) − 2 = 13.'], ['f(x) = x + 1 dan g(x) = 2x. Cari f(g(3)).', ['7', '8', '9', '12'], 0, 'g(3) = 6, kemudian f(6) = 7.'], ['Songsang bagi f(x) = x + 4 ialah apa?', ['x + 4', '4 − x', 'x − 4', '4x'], 2, 'Tolak 4 untuk membalikkan operasi.']],
    tip: 'Bagi fungsi gubahan, kerjakan fungsi di bahagian dalam dahulu.'
  },
  {
    name: 'Fungsi Kuadratik', print: [42, 75],
    topics: ['Persamaan dan ketaksamaan kuadratik', 'Jenis punca', 'Graf fungsi kuadratik'],
    summary: 'Persamaan kuadratik boleh diselesaikan melalui pemfaktoran atau rumus kuadratik. Nilai diskriminan b² − 4ac menentukan jenis punca. Bentuk dan kedudukan graf bergantung pada pekali serta titik pusingan.',
    notes: [['Pemfaktoran', 'x² − 5x + 6 = (x − 2)(x − 3), maka puncanya 2 dan 3.'], ['Diskriminan', 'Jika b² − 4ac positif, terdapat dua punca nyata berbeza. Jika sifar, satu punca nyata berulang. Jika negatif, tiada punca nyata.'], ['Ketaksamaan', 'Untuk (x − 1)(x − 4) < 0, lakar garis nombor. Hasil darab negatif antara kedua-dua punca, maka 1 < x < 4.']],
    cards: [['Apakah diskriminan?', 'b² − 4ac.'], ['Apakah kesan a < 0 pada parabola?', 'Parabola membuka ke bawah.'], ['Paksi simetri bagi ax² + bx + c?', 'x = −b/(2a).']],
    quiz: [['Punca x² − 5x + 6 = 0 ialah apa?', ['−2 dan −3', '2 dan 3', '1 dan 6', '−1 dan −6'], 1, '(x − 2)(x − 3) = 0.'], ['Diskriminan negatif menunjukkan apa?', ['Dua punca nyata', 'Satu punca nyata berulang', 'Tiada punca nyata', 'Graf garis lurus'], 2, 'Parabola tidak memotong paksi-x.'], ['Penyelesaian x² − 4 < 0 ialah apa?', ['x < −2', '−2 < x < 2', 'x > 2', 'Semua x'], 1, 'x² < 4 hanya berlaku antara −2 dan 2.']],
    tip: 'Untuk ketaksamaan kuadratik, semak tanda setiap selang sebelum menulis jawapan.'
  },
  {
    name: 'Sistem Persamaan', print: [76, 95],
    topics: ['Tiga persamaan linear', 'Persamaan linear dan tak linear serentak'],
    summary: 'Sistem persamaan mencari nilai pemboleh ubah yang memenuhi semua persamaan serentak. Penghapusan atau penggantian mengurangkan bilangan pemboleh ubah sebelum penyelesaian disemak.',
    notes: [['Penghapusan', 'Jika x + y = 8 dan x − y = 2, tambah kedua-duanya untuk memperoleh 2x = 10. Maka x = 5 dan y = 3.'], ['Tiga pemboleh ubah', 'Hapuskan pemboleh ubah yang sama daripada dua pasangan persamaan. Selesaikan dua persamaan yang tinggal, kemudian gantikan semula.'], ['Linear dan kuadratik', 'Jika y = x + 1 dan x² + y = 7, gantikan y untuk mendapat x² + x − 6 = 0. Maka x = 2 atau −3, dengan y = 3 atau −2.']],
    cards: [['Apakah maksud penyelesaian serentak?', 'Nilai yang memenuhi setiap persamaan dalam sistem.'], ['Apakah langkah selepas mendapat x?', 'Gantikan semula untuk mencari pemboleh ubah lain.'], ['Mengapa perlu semak semua persamaan?', 'Kesilapan penghapusan atau punca tidak sah boleh dikesan.']],
    quiz: [['x + y = 8 dan x − y = 2. Cari x.', ['2', '3', '5', '8'], 2, 'Tambah persamaan untuk mendapat 2x = 10.'], ['x + y = 8 dan x − y = 2. Cari y.', ['2', '3', '5', '6'], 1, '8 − 5 = 3.'], ['Jika y = 2x dan x + y = 9, cari x.', ['2', '3', '6', '9'], 1, '3x = 9.']],
    tip: 'Labelkan setiap persamaan dan semak pasangan jawapan dalam semua persamaan asal.'
  },
  {
    name: 'Indeks, Surd dan Logaritma', print: [96, 133],
    topics: ['Hukum indeks', 'Hukum surd', 'Hukum logaritma', 'Aplikasi'],
    summary: 'Indeks memudahkan pendaraban kuasa, surd mengekalkan nilai punca kuasa dua dalam bentuk tepat, dan logaritma ialah operasi songsang kepada pemangkatan.',
    notes: [['Indeks', 'aᵐ × aⁿ = aᵐ⁺ⁿ bagi asas yang sama. Contohnya 2³ × 2⁴ = 2⁷ = 128.'], ['Surd', '√50 = √(25 × 2) = 5√2. Hanya sebutan surd yang sejenis boleh dijumlahkan terus.'], ['Logaritma', 'logₐ b = c bermaksud aᶜ = b, dengan a > 0, a ≠ 1 dan b > 0. Maka log₂ 8 = 3.']],
    cards: [['Apakah a⁰ bagi a ≠ 0?', '1.'], ['Ringkaskan √18.', '3√2.'], ['Apakah maksud log₁₀ 100?', 'Kuasa bagi 10 yang menghasilkan 100, iaitu 2.']],
    quiz: [['2³ × 2² = ?', ['2⁵', '2⁶', '4⁵', '2¹'], 0, 'Tambah indeks apabila asas sama.'], ['√48 dalam bentuk termudah ialah apa?', ['2√12', '4√3', '3√4', '8√3'], 1, '√48 = √16 × √3.'], ['log₃ 81 = ?', ['2', '3', '4', '9'], 2, '3⁴ = 81.']],
    tip: 'Pastikan asas sama sebelum menggunakan hukum indeks atau logaritma.'
  },
  {
    name: 'Janjang', print: [134, 159],
    topics: ['Janjang aritmetik', 'Janjang geometri'],
    summary: 'Janjang aritmetik mempunyai beza sepunya tetap. Janjang geometri mempunyai nisbah sepunya tetap. Rumus sebutan ke-n dan hasil tambah memudahkan pengiraan tanpa menyenaraikan setiap sebutan.',
    notes: [['Aritmetik', 'Bagi 3, 7, 11, … beza sepunya d = 4. Sebutan ke-n ialah Tₙ = 3 + (n − 1)4. Maka T₁₀ = 39.'], ['Geometri', 'Bagi 2, 6, 18, … nisbah sepunya r = 3. Sebutan ke-n ialah Tₙ = 2(3)ⁿ⁻¹. Maka T₄ = 54.'], ['Hasil tambah', 'Untuk janjang aritmetik, Sₙ = n/2[2a + (n − 1)d]. Kenal pasti a, d dan n sebelum menggantikan nilai.']],
    cards: [['Apakah beza sepunya?', 'Perbezaan antara dua sebutan berturutan dalam janjang aritmetik.'], ['Apakah nisbah sepunya?', 'Hasil bahagi dua sebutan berturutan dalam janjang geometri.'], ['Rumus sebutan ke-n aritmetik?', 'Tₙ = a + (n − 1)d.']],
    quiz: [['Sebutan ke-5 bagi 2, 5, 8, … ialah apa?', ['11', '14', '15', '17'], 1, '2 + 4(3) = 14.'], ['Nisbah sepunya bagi 3, 12, 48, … ialah apa?', ['3', '4', '9', '12'], 1, '12 ÷ 3 = 4.'], ['Sebutan ke-4 bagi 2, 6, 18, … ialah apa?', ['36', '48', '54', '72'], 2, '18 × 3 = 54.']],
    tip: 'Uji beza dan nisbah pada sekurang-kurangnya dua pasangan sebutan.'
  },
  {
    name: 'Hukum Linear', print: [160, 181],
    topics: ['Hubungan linear dan tak linear', 'Pelinearan hubungan', 'Aplikasi hukum linear'],
    summary: 'Hubungan tak linear tertentu boleh ditukar kepada bentuk garis lurus Y = mX + c. Kecerunan dan pintasan graf baharu digunakan untuk menentukan pemalar hubungan asal.',
    notes: [['Bentuk garis lurus', 'Y = mX + c mempunyai kecerunan m dan pintasan-Y c. Pilih X dan Y baharu berdasarkan rumus yang diberi.'], ['Contoh pelinearan', 'Jika y = axᵇ, ambil log pada kedua-dua belah: log y = b log x + log a. Plot log y melawan log x. Kecerunan ialah b dan pintasan ialah log a.'], ['Semak unit', 'Gunakan unit yang konsisten untuk pemboleh ubah asal. Nyatakan makna pemalar selepas membaca graf baharu.']],
    cards: [['Apakah kecerunan graf Y melawan X?', 'm dalam Y = mX + c.'], ['Bagi y = axᵇ, apakah kecerunan graf log y melawan log x?', 'b.'], ['Apakah pintasan graf log y melawan log x?', 'log a.']],
    quiz: [['Graf Y melawan X mempunyai kecerunan 3 dan pintasan 2. Persamaannya?', ['Y = 2X + 3', 'Y = 3X + 2', 'Y = 3X − 2', 'X = 3Y + 2'], 1, 'Guna Y = mX + c.'], ['Jika y = ax³, kecerunan graf log y melawan log x ialah apa?', ['a', '1', '3', 'log a'], 2, 'Indeks x menjadi kecerunan.'], ['Bagi Y = 4X − 7, pintasan-Y ialah apa?', ['4', '−4', '7', '−7'], 3, 'c = −7.']],
    tip: 'Tulis pemboleh ubah baharu X dan Y dahulu sebelum mencari kecerunan.'
  },
  {
    name: 'Geometri Koordinat', print: [182, 217],
    topics: ['Pembahagi tembereng garis', 'Garis selari dan serenjang', 'Luas poligon', 'Persamaan lokus'],
    summary: 'Koordinat membantu menentukan nisbah pembahagian garis, kecerunan dan luas. Garis selari mempunyai kecerunan sama, manakala kecerunan garis serenjang berkait melalui hasil darab −1.',
    notes: [['Titik tengah', 'Titik tengah bagi (2, 4) dan (8, 10) ialah ((2 + 8)/2, (4 + 10)/2) = (5, 7).'], ['Kecerunan', 'Bagi (1, 2) dan (4, 8), kecerunan = (8 − 2)/(4 − 1) = 2. Garis serenjang mempunyai kecerunan −1/2.'], ['Lokus', 'Titik-titik yang sama jarak daripada dua titik tetap terletak pada pembahagi serenjang tembereng yang menghubungkan kedua-duanya.']],
    cards: [['Rumus kecerunan antara dua titik?', '(y₂ − y₁)/(x₂ − x₁).'], ['Kecerunan garis selari?', 'Sama.'], ['Hasil darab kecerunan dua garis serenjang?', '−1, jika kedua-duanya tidak menegak.']],
    quiz: [['Titik tengah (0, 2) dan (6, 8) ialah apa?', ['(3, 5)', '(6, 10)', '(2, 3)', '(3, 10)'], 0, 'Purata koordinat x dan y.'], ['Kecerunan garis melalui (0, 1) dan (2, 5) ialah apa?', ['1', '2', '3', '4'], 1, '(5 − 1)/(2 − 0) = 2.'], ['Garis serenjang kepada garis berkecerunan 4 mempunyai kecerunan apa?', ['4', '−4', '1/4', '−1/4'], 3, 'Hasil darab mestilah −1.']],
    tip: 'Lukis lakaran koordinat untuk menyemak tanda kecerunan dan kedudukan titik.'
  },
  {
    name: 'Vektor', print: [218, 247],
    topics: ['Vektor', 'Penambahan dan penolakan', 'Vektor dalam satah Cartes'],
    summary: 'Vektor mempunyai magnitud dan arah. Vektor boleh ditambah atau ditolak secara geometri atau melalui komponennya. Vektor kedudukan menentukan titik relatif kepada asalan.',
    notes: [['Komponen', 'Vektor a = (3, 4) mempunyai magnitud √(3² + 4²) = 5.'], ['Penambahan', 'Jika a = (2, 1) dan b = (−1, 3), maka a + b = (1, 4). Tambah komponen yang sepadan.'], ['Vektor antara titik', 'Jika A = (1, 2) dan B = (5, 7), maka AB = B − A = (4, 5).']],
    cards: [['Apakah vektor sifar?', 'Vektor bermagnitud sifar.'], ['Bagaimanakah magnitud (x, y) dikira?', '√(x² + y²).'], ['Apakah vektor AB?', 'Vektor kedudukan B tolak vektor kedudukan A.']],
    quiz: [['(2, 3) + (4, −1) = ?', ['(6, 2)', '(−2, 4)', '(8, −3)', '(6, 4)'], 0, 'Tambah komponen sepadan.'], ['Magnitud (6, 8) ialah berapa?', ['7', '10', '14', '100'], 1, '√(36 + 64) = 10.'], ['Jika A(1, 1) dan B(4, 5), AB = ?', ['(5, 6)', '(−3, −4)', '(3, 4)', '(4, 5)'], 2, 'B − A = (3, 4).']],
    tip: 'Untuk vektor AB, tolak koordinat A daripada koordinat B.'
  },
  {
    name: 'Penyelesaian Segi Tiga', print: [248, 277],
    topics: ['Petua sinus', 'Petua kosinus', 'Luas segi tiga', 'Aplikasi'],
    summary: 'Petua sinus menghubungkan sisi dengan sinus sudut bertentangannya. Petua kosinus berguna apabila dua sisi dan sudut di antaranya diketahui. Luas boleh dikira menggunakan dua sisi dan sinus sudut terkandung.',
    notes: [['Petua sinus', 'a/sin A = b/sin B = c/sin C. Pastikan setiap sisi dipadankan dengan sudut bertentangannya.'], ['Petua kosinus', 'a² = b² + c² − 2bc cos A. Jika b = 3, c = 4 dan A = 90°, maka a = 5.'], ['Luas', 'Luas = ½bc sin A apabila A ialah sudut antara sisi b dan c.']],
    cards: [['Bila petua kosinus sesuai?', 'Apabila dua sisi dan sudut terkandung atau tiga sisi diketahui.'], ['Formula luas dengan dua sisi dan sudut terkandung?', '½bc sin A.'], ['Jumlah sudut segi tiga?', '180°.']],
    quiz: [['Segi tiga dengan sisi 3 dan 4 serta sudut terkandung 90° mempunyai sisi ketiga berapa?', ['5', '6', '7', '12'], 0, 'Petua kosinus menjadi teorem Pythagoras.'], ['Luas segi tiga dengan sisi 6 dan 8 serta sudut terkandung 30° ialah berapa?', ['12', '24', '48', '96'], 0, '½ × 6 × 8 × sin 30° = 12.'], ['Sisi dalam petua sinus dipasangkan dengan sudut apa?', ['Sudut terkandung', 'Sudut bertentangan', 'Sudut luar', 'Mana-mana sudut'], 1, 'a dipasangkan dengan A.']],
    tip: 'Tandakan sisi dan sudut bertentangan pada lakaran sebelum memilih rumus.'
  },
  {
    name: 'Nombor Indeks', print: [278, 295],
    topics: ['Nombor indeks', 'Indeks gubahan'],
    summary: 'Nombor indeks membandingkan nilai sesuatu kuantiti dengan nilai asas. Indeks gubahan menggunakan pemberat untuk menggabungkan beberapa indeks mengikut kepentingan setiap komponen.',
    notes: [['Indeks ringkas', 'Indeks harga = harga semasa ÷ harga asas × 100. Jika harga meningkat daripada RM20 kepada RM25, indeks ialah 125.'], ['Tafsir indeks', 'Indeks 120 bermaksud nilai semasa 20% lebih tinggi daripada nilai asas. Indeks 80 bermaksud 20% lebih rendah.'], ['Indeks gubahan', 'Jika indeks komponen ialah Iᵢ dengan pemberat wᵢ, indeks gubahan = Σ(wᵢIᵢ)/Σwᵢ.']],
    cards: [['Apakah tahun asas?', 'Tahun perbandingan yang diberi indeks 100.'], ['Apakah maksud indeks 110?', 'Nilai semasa 10% lebih tinggi daripada asas.'], ['Mengapa guna pemberat?', 'Komponen tidak semestinya sama penting.']],
    quiz: [['Harga naik daripada RM40 kepada RM50. Indeks harga ialah berapa?', ['80', '110', '125', '150'], 2, '50 ÷ 40 × 100 = 125.'], ['Indeks 90 menunjukkan perubahan apa?', ['Naik 10%', 'Turun 10%', 'Naik 90%', 'Turun 90%'], 1, '90 ialah 10 di bawah 100.'], ['Dua indeks 100 dan 120 mempunyai pemberat sama. Indeks gubahan ialah berapa?', ['100', '105', '110', '120'], 2, 'Purata berpemberat sama ialah 110.']],
    tip: 'Semak pembahagi dalam formula indeks. Nilai asas berada pada bahagian bawah.'
  }
];
window.SUBJECT_DATA = additionalMaths.map((chapter, index) => ({
  ...chapter,
  n: index + 1,
  desc: chapter.topics.join(' · '),
  faq: chapter.cards.slice(0, 3)
}));

// Additional worked numerical practice, generated from chapter-specific examples.
window.SUBJECT_DATA.forEach((chapter,index)=>{
 for(let i=0;i<12;i++){
  let n=i+2,question,answer,explanation;
  switch(index){
   case 0: question=`Jika f(x) = 2x + 3, cari f(${n}).`;answer=2*n+3;explanation=`Gantikan x dengan ${n}: 2(${n}) + 3 = ${answer}.`;break;
   case 1: question=`Satu punca x^2 - ${2*n+1}x + ${n*(n+1)} = 0 ialah ${n}. Apakah punca yang satu lagi?`;answer=n+1;explanation=`Pemfaktoran ialah (x - ${n})(x - ${n+1}) = 0.`;break;
   case 2: question=`Jika x + y = ${2*n+1} dan y = ${n}, cari x.`;answer=n+1;explanation=`x = ${2*n+1} - ${n} = ${answer}.`;break;
   case 3: question=`Cari nilai 2^${n} / 2^${n-1}.`;answer=2;explanation=`Tolak indeks: 2^(${n} - ${n-1}) = 2.`;break;
   case 4: question=`Janjang aritmetik bermula dengan ${n} dan beza sepunya 3. Apakah sebutan kedua?`;answer=n+3;explanation=`Sebutan kedua = ${n} + 3 = ${answer}.`;break;
   case 5: question=`Pada graf y = 2x + ${n}, apakah pintasan paksi-y?`;answer=n;explanation=`Dalam y = mx + c, pintasan paksi-y ialah c = ${n}.`;break;
   case 6: question=`Cari koordinat-x titik tengah bagi (${n}, 0) dan (${n+4}, 0).`;answer=n+2;explanation=`Purata koordinat-x = (${n} + ${n+4}) / 2 = ${answer}.`;break;
   case 7: question=`Vektor a = (${n}, 2) dan b = (3, 1). Apakah komponen-x bagi a + b?`;answer=n+3;explanation=`Tambah komponen-x: ${n} + 3 = ${answer}.`;break;
   case 8: question=`Sebuah segi tiga mempunyai tapak ${2*n} cm dan tinggi ${n} cm. Cari luas dalam cm persegi.`;answer=n*n;explanation=`Luas = 1/2 x ${2*n} x ${n} = ${answer}.`;break;
   case 9: question=`Harga asas RM${n*10} dan harga semasa RM${n*20}. Cari indeks harga.`;answer=200;explanation=`Indeks = (${n*20} / ${n*10}) x 100 = 200.`;break;
  }
  const position=(i+index)%4;
  // Place the correct result at a varying position while preserving unique distractors.
  const options=[answer+1,answer+2,answer+3]; options.splice(position,0,answer);
  chapter.quiz.push([question,options.map(String),position,explanation]);
  if(chapter.cards.length<15)chapter.cards.push([question,String(answer)+' - '+explanation]);
 }
});
