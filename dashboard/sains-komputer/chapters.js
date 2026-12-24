// Chapter openings are physical pages in the supplied 355-page textbook.
window.SUBJECT_DATA = [
  {
    n: 1, name: 'Pengaturcaraan', desc: 'Penyelesaian masalah, algoritma, data, kawalan dan pembangunan aplikasi.',
    summary: 'Pengaturcaraan bermula dengan memahami masalah dan merancang algoritma. Atur cara menyimpan data dalam pemboleh ubah, mengikut struktur kawalan dan diuji sebelum digunakan.',
    topics: ['Strategi penyelesaian masalah dan algoritma', 'Pemboleh ubah, pemalar dan jenis data', 'Struktur kawalan dan amalan terbaik', 'Struktur data, modular dan pembangunan aplikasi'],
    notes: [
      ['Langkah penyelesaian masalah', 'Kenal pasti input, proses dan output. Pecahkan masalah besar kepada bahagian kecil, bina algoritma, uji dengan data contoh dan baiki ralat yang ditemukan.'],
      ['Algoritma', 'Urutan melaksanakan langkah mengikut susunan. Pilihan memilih laluan berdasarkan syarat. Pengulangan menjalankan langkah selagi atau sehingga syarat tertentu dipenuhi. Jejak nilai pemboleh ubah untuk menguji output.'],
      ['Jenis data', 'Integer menyimpan nombor bulat. Nombor nyata mempunyai bahagian perpuluhan. Boolean mempunyai nilai benar atau palsu. Rentetan menyimpan teks. Pilih jenis yang sesuai dengan data dan operasi.'],
      ['Skop pemboleh ubah', 'Pemboleh ubah setempat digunakan dalam bahagian atau fungsi tertentu. Pemboleh ubah sejagat boleh dicapai oleh bahagian program yang lebih luas. Gunakan skop sekecil yang diperlukan untuk memudahkan semakan.'],
      ['Penyahpepijatan', 'Ralat sintaks melanggar peraturan bahasa. Ralat masa larian berlaku ketika program dijalankan. Ralat logik boleh menghasilkan output yang salah walaupun program berjalan. Uji kes biasa, kes sempadan dan input luar jangkaan.']
    ],
    cards: [['Apakah tiga struktur kawalan asas?', 'Urutan, pilihan dan pengulangan.'], ['Bilakah Boolean sesuai digunakan?', 'Apabila data hanya mempunyai nilai benar atau palsu.'], ['Apa beza ralat logik dengan ralat sintaks?', 'Ralat logik boleh menghasilkan output salah ketika program masih berjalan. Ralat sintaks melanggar aturan bahasa.'], ['Apakah maksud input, proses dan output?', 'Data masuk, tindakan terhadap data, dan hasil yang dikeluarkan.']],
    quiz: [
      ['Apakah struktur yang memilih antara dua laluan berdasarkan syarat?', ['Urutan', 'Pilihan', 'Pemalar', 'Rentetan'], 1, 'Struktur pilihan bergantung pada nilai syarat.'],
      ['Jenis data manakah paling sesuai untuk nilai benar atau palsu?', ['Integer', 'Float', 'Boolean', 'String'], 2, 'Boolean mempunyai dua nilai logik.'],
      ['Program berjalan tanpa mesej ralat tetapi jumlah yang dikira salah. Ini ralat apa?', ['Sintaks', 'Logik', 'Masa larian', 'Perkakasan'], 1, 'Langkah pengiraan salah walaupun atur cara boleh dijalankan.'],
      ['Apakah tujuan menjejak nilai pemboleh ubah?', ['Membesarkan saiz fail', 'Memilih warna skrin', 'Memeriksa pelaksanaan algoritma', 'Membuang semua input'], 2, 'Jejak menunjukkan perubahan nilai pada setiap langkah.'],
      ['Yang manakah contoh pengulangan?', ['Paparkan tajuk sekali', 'Ulang baca markah sehingga input tamat', 'Pilih saiz fon', 'Simpan satu nilai'], 1, 'Langkah membaca dilakukan berkali-kali.']
    ],
    judge: [['Algoritma boleh ditulis sebelum kod program dibina.', true, 'Algoritma menyatakan langkah penyelesaian.'], ['Ralat logik sentiasa menghentikan program sebelum output dipaparkan.', false, 'Program boleh berjalan tetapi memberikan jawapan salah.']],
    fill: [['Jenis data bagi benar atau palsu ialah ___.', 'Boolean', 'Boolean mewakili dua nilai logik.'], ['Struktur yang melaksanakan langkah berkali-kali ialah ___.', 'pengulangan', 'Langkah diulang mengikut syarat.']],
    tip: 'Uji algoritma dengan satu input biasa, satu input sempadan dan satu input yang mungkin menyebabkan ralat.',
    faq: [['Mengapa perlu membina algoritma dahulu?', 'Algoritma membantu menyemak logik penyelesaian sebelum sintaks bahasa pengaturcaraan ditulis.']],
    print: [9, 200]
  },
  {
    n: 2, name: 'Pangkalan Data', desc: 'Pangkalan data hubungan, reka bentuk jadual dan pertanyaan.',
    summary: 'Pangkalan data hubungan menyimpan rekod dalam jadual yang saling berkaitan. Reka bentuk yang baik menggunakan kunci primer dan kunci asing untuk menghubungkan data serta mengurangkan pengulangan.',
    topics: ['Pangkalan data hubungan', 'Kunci primer dan kunci asing', 'ERD, skema hubungan dan penormalan', 'Jadual, borang, pertanyaan dan laporan'],
    notes: [
      ['Jadual dan rekod', 'Jadual menyimpan data bagi satu entiti. Setiap baris ialah rekod dan setiap lajur ialah atribut. Contohnya, jadual Murid mempunyai ID_Murid, Nama dan Kelas.'],
      ['Kunci', 'Kunci primer mengenal pasti setiap rekod secara unik. Kunci asing pada jadual lain merujuk kunci primer untuk mewakili hubungan antara jadual.'],
      ['Model hubungan', 'Gambar rajah perhubungan entiti menunjukkan entiti, atribut dan hubungan. Tukar model itu kepada skema jadual sebelum membina pangkalan data.'],
      ['Pertanyaan', 'Pertanyaan memilih rekod yang memenuhi kriteria. Gabungan dua jadual menggunakan atribut penghubung yang sepadan. Semak keputusan dengan beberapa rekod ujian.'],
      ['Penormalan', 'Pecahkan data yang berulang kepada jadual yang sesuai. Reka bentuk ini membantu mengelakkan ketidakselarasan apabila rekod ditambah atau dikemas kini.']
    ],
    cards: [['Apakah kunci primer?', 'Atribut yang mengenal pasti satu rekod secara unik.'], ['Apakah kunci asing?', 'Atribut yang merujuk kunci primer pada jadual berkaitan.'], ['Apakah ERD?', 'Gambar rajah perhubungan entiti.'], ['Apakah rekod?', 'Satu baris data dalam jadual.']],
    quiz: [
      ['Dalam jadual Murid, atribut manakah paling sesuai sebagai kunci primer?', ['Nama', 'Alamat', 'ID_Murid yang unik', 'Kelas'], 2, 'ID yang unik membezakan setiap rekod.'],
      ['Bagaimanakah dua jadual hubungan biasanya dipautkan?', ['Warna jadual', 'Kunci primer dan kunci asing', 'Bilangan lajur yang sama', 'Susunan abjad'], 1, 'Kunci asing merujuk rekod dalam jadual lain.'],
      ['Apakah fungsi pertanyaan?', ['Menyimpan fon', 'Memilih data yang memenuhi kriteria', 'Melukis ikon', 'Menukar papan kekunci'], 1, 'Pertanyaan mendapatkan semula rekod yang dikehendaki.'],
      ['Satu baris jadual mewakili apa?', ['Atribut', 'Rekod', 'Kunci asing', 'Skema'], 1, 'Baris ialah satu rekod.'],
      ['Mengapa data dipecahkan kepada jadual berkaitan?', ['Untuk menambah data berulang', 'Untuk mengurangkan pengulangan', 'Untuk membuang semua kunci', 'Untuk menutup pertanyaan'], 1, 'Penormalan membantu mengurangkan data pendua.']
    ],
    judge: [['Kunci primer boleh digunakan untuk mengenal pasti rekod yang unik.', true, 'Nilai kunci primer membezakan rekod.'], ['Kunci asing tidak pernah merujuk kepada jadual lain.', false, 'Kunci asing merujuk kunci primer dalam jadual berkaitan.']],
    fill: [['Satu baris data dalam jadual dipanggil ___.', 'rekod', 'Satu baris mewakili satu rekod.'], ['Rajah hubungan entiti diringkaskan sebagai ___.', 'ERD', 'ERD memodelkan entiti dan hubungan.']],
    tip: 'Lukis jadual dan kunci pada kertas sebelum membina borang dan pertanyaan.',
    faq: [['Mengapa Nama bukan kunci primer yang baik?', 'Dua orang boleh mempunyai nama yang sama. Kunci primer perlu mengenal pasti setiap rekod secara unik.']],
    print: [201, 321]
  },
  {
    n: 3, name: 'Interaksi Manusia dengan Komputer', desc: 'Reka bentuk interaksi, paparan dan skrin.',
    summary: 'Reka bentuk interaksi menentukan bagaimana pengguna melakukan tugas dengan sistem. Paparan yang jelas, maklum balas dan susunan kawalan yang konsisten membantu pengguna memahami tindakan dan hasil.',
    topics: ['Reka bentuk interaksi', 'Keperluan pengguna', 'Paparan dan reka bentuk skrin'],
    notes: [
      ['Kenali pengguna', 'Kenal pasti tugas, pengalaman dan keperluan pengguna. Uji reka bentuk dengan tugas sebenar, seperti mencari rekod atau membetulkan input.'],
      ['Susunan skrin', 'Letakkan tajuk, label dan kawalan dekat dengan perkara yang berkaitan. Gunakan kontras supaya teks boleh dibaca dan saiz kawalan yang sesuai untuk disentuh atau diklik.'],
      ['Maklum balas', 'Sistem perlu menunjukkan tindakan telah diterima. Selepas menghantar borang, paparkan kejayaan atau jelaskan medan yang perlu diperbetulkan.'],
      ['Konsistensi', 'Gunakan istilah, kedudukan butang dan tingkah laku yang sama untuk tindakan yang sama di seluruh aplikasi. Ini memudahkan pengguna belajar antaramuka.']
    ],
    cards: [['Apakah tujuan maklum balas?', 'Memaklumkan hasil tindakan kepada pengguna.'], ['Mengapa label penting?', 'Label menjelaskan tujuan input atau kawalan.'], ['Apakah maksud konsistensi antaramuka?', 'Tindakan yang sama mempunyai nama, tempat dan tingkah laku yang serupa.']],
    quiz: [
      ['Selepas pengguna menekan Simpan, sistem patut melakukan apa?', ['Diam sahaja', 'Menunjukkan hasil tindakan', 'Memadam semua medan tanpa sebab', 'Menutup aplikasi'], 1, 'Maklum balas menjelaskan sama ada tindakan berjaya.'],
      ['Label medan input membantu pengguna memahami apa?', ['Saiz fail', 'Data yang perlu diisi', 'Model komputer', 'Warna monitor'], 1, 'Label menyatakan tujuan medan.'],
      ['Butang yang sama mempunyai fungsi berbeza pada setiap halaman. Masalah utama ialah apa?', ['Konsistensi', 'Resolusi', 'Rangkaian', 'Kapasiti'], 0, 'Tingkah laku yang tidak konsisten menyukarkan pembelajaran.'],
      ['Kaedah terbaik untuk menilai antaramuka bagi tugas tertentu?', ['Teka sahaja', 'Uji dengan pengguna yang melakukan tugas itu', 'Buang semua label', 'Sembunyikan kesalahan'], 1, 'Ujian tugas menunjukkan kesukaran sebenar.']
    ],
    judge: [['Maklum balas jelas membantu pengguna mengetahui hasil tindakan.', true, 'Pengguna dapat memahami kejayaan atau masalah.'], ['Kontras teks tidak mempengaruhi kebolehbacaan.', false, 'Kontras membantu teks dibaca dengan jelas.']],
    fill: [['Teks yang menerangkan tujuan sesuatu medan dipanggil ___.', 'label', 'Label membantu pengguna memasukkan data yang betul.'], ['Mesej selepas tindakan pengguna ialah contoh ___.', 'maklum balas', 'Sistem memberitahu hasil tindakan.']],
    tip: 'Uji satu tugas pada telefon dan komputer. Pastikan label, butang dan mesej masih jelas.',
    faq: [['Mengapa perlu menguji skrin dengan pengguna?', 'Pengguna sebenar boleh menemukan kekeliruan yang tidak kelihatan kepada pembangun.']],
    print: [322, 352]
  }
];

const additionalComputerPractice = [[["Apakah tujuan algoritma?", "Menjelaskan langkah penyelesaian masalah", "Menyimpan semua gambar", "Mengganti perkakasan", "Memilih fon"], ["Jenis data manakah sesuai untuk bilangan murid?", "Integer", "Boolean", "Rentetan nama", "Imej"], ["Jenis data manakah sesuai untuk nama murid?", "Rentetan", "Boolean", "Integer semata-mata", "Warna"], ["Apakah maksud pemalar?", "Nilai yang tidak berubah sepanjang pelaksanaan mengikut takrif program", "Nilai yang mesti berubah setiap saat", "Paparan ralat", "Nama papan kekunci"], ["Apakah struktur kawalan yang menjalankan langkah mengikut susunan?", "Urutan", "Pilihan", "Ulangan", "Percubaan rawak"], ["Apakah fungsi struktur pengulangan?", "Menjalankan langkah berulang mengikut syarat", "Menamakan fail sahaja", "Memadam semua input", "Menghentikan semua program"], ["Ralat sintaks berlaku apabila", "Kod melanggar peraturan bahasa pengaturcaraan", "Jawapan betul dipaparkan", "Pengguna membaca nota", "Atur cara disimpan"], ["Ralat masa larian berlaku", "Ketika program sedang dilaksanakan", "Hanya ketika papan kekunci dibeli", "Sebelum masalah dikenal pasti sahaja", "Hanya dalam dokumentasi"], ["Apakah tujuan data ujian sempadan?", "Menguji nilai pada atau berhampiran had input", "Memilih warna antaramuka", "Membuang algoritma", "Mengubah semua pemalar"], ["Pemboleh ubah setempat biasanya digunakan", "Dalam fungsi atau blok yang ditetapkan", "Di semua komputer dunia", "Hanya pada pencetak", "Sebagai fail gambar"]], [["Apakah entiti dalam pangkalan data?", "Objek atau perkara yang maklumatnya disimpan", "Warna latar", "Bunyi ralat", "Jenis papan kekunci"], ["Apakah atribut?", "Ciri yang menerangkan entiti", "Keseluruhan komputer", "Satu sistem operasi", "Nama pengguna sahaja"], ["Dalam jadual, satu lajur lazimnya mewakili", "Atribut atau medan", "Keseluruhan pangkalan data", "Satu komputer", "Semua rekod serentak"], ["Apakah tujuan kunci primer?", "Mengenal pasti rekod secara unik", "Mewarnakan baris", "Menamakan komputer", "Menduakan semua rekod"], ["Apakah ciri penting nilai kunci primer?", "Unik bagi setiap rekod", "Mesti mengandungi nama orang", "Sentiasa sama untuk semua rekod", "Mesti berupa gambar"], ["Apakah fungsi kunci asing?", "Menghubungkan rekod dengan jadual berkaitan", "Menukar warna jadual", "Memadam skema", "Menggantikan semua atribut"], ["Apakah ERD?", "Gambar rajah perhubungan entiti", "Sistem operasi", "Jenis pencetak", "Nama bahasa percakapan"], ["Apakah kegunaan pertanyaan pangkalan data?", "Mendapatkan data berdasarkan kriteria", "Menukar saiz monitor", "Menyambung kabel", "Menukar warna papan kekunci"], ["Mengapa data pendua perlu dikurangkan?", "Untuk membantu ketekalan dan pengurusan data", "Untuk menambah kekeliruan", "Untuk menghapus semua rekod", "Untuk mengelakkan carian"], ["Borang pangkalan data membantu pengguna", "Memasukkan atau melihat data", "Membaiki cakera secara fizikal", "Menjana elektrik", "Menukar perkakasan"]], [["Apakah tujuan reka bentuk interaksi?", "Membantu pengguna melakukan tugas dengan sistem", "Menghapus semua pengguna", "Meningkatkan saiz fail sahaja", "Menggantikan semua data"], ["Mengapakah keperluan pengguna perlu dikenal pasti?", "Supaya reka bentuk sesuai dengan tugas pengguna", "Supaya pengguna tidak diuji", "Supaya semua label dibuang", "Supaya butang disembunyikan"], ["Apakah maklum balas selepas butang Simpan ditekan?", "Mesej yang menerangkan sama ada penyimpanan berjaya", "Skrin kosong tanpa penjelasan", "Memadam data secara senyap", "Mengabaikan tindakan pengguna"], ["Mengapakah kontras teks penting?", "Supaya teks mudah dibaca", "Supaya semua warna sama", "Supaya pengguna tidak boleh membaca", "Supaya skrin lebih gelap semata-mata"], ["Di manakah label medan patut diletakkan?", "Dekat dengan medan yang diterangkan", "Pada halaman lain tanpa petunjuk", "Di luar aplikasi", "Di atas imej yang tidak berkaitan"], ["Apakah maksud konsistensi butang?", "Tindakan sama menggunakan nama dan tingkah laku yang serupa", "Semua butang melakukan tindakan rawak", "Setiap halaman menggunakan istilah berbeza", "Butang tidak perlu label"], ["Apakah yang patut diterangkan oleh mesej ralat borang?", "Masalah dan cara membetulkannya", "Warna peranti sahaja", "Nama pembangun sahaja", "Tiada apa-apa"], ["Mengapakah saiz kawalan sentuhan penting?", "Kawalan yang sesuai lebih mudah disentuh", "Saiz mengubah data pangkalan data secara automatik", "Kawalan kecil sentiasa lebih mudah", "Saiz tidak mempengaruhi penggunaan"], ["Bagaimana reka bentuk boleh diuji?", "Minta pengguna melaksanakan tugas sebenar", "Hanya meneka keperluan", "Sembunyikan butang daripada pengguna", "Abaikan semua maklum balas"], ["Apakah contoh tugasan pengguna?", "Mencari rekod dalam sistem", "Menukar suhu matahari", "Mengubah tarikh sejarah", "Menghapus internet"], ["Mengapakah susunan kawalan yang jelas membantu pengguna?", "Pengguna dapat mencari tindakan berkaitan", "Semua pilihan menjadi tersembunyi", "Aplikasi tidak memerlukan data", "Semua ralat hilang secara automatik"]]];
window.SUBJECT_DATA.forEach((chapter,index)=>{
 additionalComputerPractice[index].forEach(([question,correct,...wrong],i)=>{const options=[...wrong],answer=(i+index)%4;options.splice(answer,0,correct);chapter.quiz.push([question,options,answer,'Jawapan: '+correct+'.']);});
 const used=new Set(chapter.cards.map(c=>c[0].toLowerCase().trim()));for(const item of chapter.quiz){if(chapter.cards.length>=15)break;const key=item[0].toLowerCase().trim();if(!used.has(key)){chapter.cards.push([item[0],item[1][item[2]]]);used.add(key);}}
});
