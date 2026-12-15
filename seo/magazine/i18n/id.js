"use strict";

module.exports = {
  "how-to-sign-a-pdf-without-printing": {
    title: "Cara Menandatangani PDF Tanpa Mencetak (Gratis & Privat)",
    meta: "Tandatangani kontrak, perjanjian sewa, atau formulir PDF secara online tanpa mencetak atau memindai. Gambar atau ketik tanda tangan di browser Anda.",
    intro: "Mencetak PDF hanya untuk menandatanganinya dengan pulpen lalu memindainya kembali membuang kertas, menurunkan kualitas dokumen, dan memperlambat persetujuan. Anda bisa menambahkan tanda tangan gambar atau ketikan yang tajam langsung ke halaman PDF dalam hitungan detik—tanpa menginstal Adobe Acrobat atau mengunggah kontrak pribadi ke server pihak ketiga.",
    sections: [
      {
        h2: "Kapan Tanda Tangan Elektronik pada PDF Diakui?",
        p: [
          "Untuk dokumen bisnis dan keperluan pribadi sehari-hari—seperti perjanjian sewa, NDA, kontrak lepas, surat izin, dan formulir onboarding HR—tanda tangan elektronik bergaya tulisan tangan yang disematkan pada PDF diterima secara luas di AS (ESIGN Act), Inggris, Kanada, Australia, dan Uni Eropa (tanda tangan elektronik sederhana eIDAS).",
          "Hanya dokumen hukum khusus (seperti akta notaris atau tender pemerintah yang mewajibkan sertifikat kriptografi) yang memerlukan sertifikat digital PKI. Untuk kebutuhan lainnya, menempatkan gambar tanda tangan yang rapi langsung pada kolom tanda tangan sudah cepat dan diakui secara sah."
        ]
      },
      {
        h2: "Langkah demi Langkah: Tanda Tangani PDF di Browser Anda",
        steps: [
          "Buka alat Quicktoolls Tanda Tangan PDF lalu seret file PDF Anda ke area unggah (hingga 50 MB, diproses secara lokal).",
          "Pilih nomor halaman tempat kolom tanda tangan berada, lalu tentukan ukuran tanda tangan (Kecil, Sedang, atau Besar) dan posisinya (Kiri bawah, Tengah bawah, atau Kanan bawah).",
          "Gambar tanda tangan Anda di papan tanda tangan putih menggunakan mouse, trackpad, jari, atau stylus—atau ketik nama Anda di kolom tanda tangan ketik untuk gaya miring yang rapi. Pilih tinta hitam atau biru sesuai kebutuhan.",
          "Klik Tanda tangani PDF & unduh. Alat ini memangkas ruang kosong berlebih di sekitar tanda tangan, menyesuaikan halaman yang diputar, dan menyimpan salinan baru tanpa mengubah file asli Anda."
        ]
      },
      {
        h2: "Tanda Tangan Gambar vs. Ketik vs. Sertifikat Digital",
        table: {
          headers: ["Jenis Tanda Tangan", "Penggunaan Terbaik", "Privasi & Pengaturan", "Perlu Sertifikat?"],
          rows: [
            ["Digambar di kanvas", "Kontrak, sewa, formulir sekolah & HR", "100% di browser, tanpa unggah", "Tidak"],
            ["Teks miring diketik", "Persetujuan cepat dengan keyboard desktop", "100% di browser, mudah diakses", "Tidak"],
            ["Berbasis sertifikat (PKI)", "Dokumen pemerintah, akta notaris", "Perlu token/smartcard CA berbayar", "Ya"]
          ]
        }
      },
      {
        h2: "Contoh Praktis: Menandatangani Kontrak Sewa 4 Halaman",
        p: [
          "Misalnya pemilik properti mengirim PDF kontrak sewa 4 halaman dengan kolom tanda tangan penyewa di kanan bawah halaman 4. Alih-alih mencari printer, buka kontrak tersebut di alat Tanda Tangan PDF, atur Nomor halaman ke 4, pilih Kanan bawah dan ukuran Sedang, gambar tanda tangan dengan tinta biru (agar kontras dengan teks cetak hitam), lalu unduh PDF bertanda tangan yang siap dibalas lewat email."
        ]
      }
    ],
    faq: [
      ["Apakah menandatangani PDF secara online mengunggah kontrak saya ke server?", "Tidak. Quicktoolls menyematkan tanda tangan secara lokal di dalam browser menggunakan mesin PDF bawaan, sehingga kontrak rahasia tidak pernah meninggalkan perangkat Anda."],
      ["Bisakah saya menandatangani PDF di iPhone atau ponsel Android?", "Ya. Papan tanda tangan mendukung input sentuh dan stylus di browser seluler tanpa perlu menginstal aplikasi."],
      ["Apakah proses ini akan menimpa file PDF asli saya?", "Tidak. Browser Anda akan mengunduh file terpisah berakhiran -signed.pdf sementara dokumen asli tetap utuh."],
      ["Bagaimana jika halaman PDF saya miring atau terputar ke samping?", "Alat ini membaca rotasi dan crop box tiap halaman sehingga tanda tangan Anda tetap tegak, bukan miring ke samping."]
    ],
    conclusion: "Lewati printer dan scanner saat formulir masuk ke kotak masuk Anda berikutnya. Buka alat gratis Quicktoolls Tanda Tangan PDF, tambahkan tanda tangan secara lokal, dan kirim balik PDF yang tajam dalam kurang dari satu menit."
  },
  "extract-text-from-scanned-pdf-ocr": {
    title: "Cara Ekstrak Teks dari PDF Hasil Scan Gratis (OCR)",
    meta: "Ubah halaman PDF hasil scan dan foto dokumen menjadi teks yang bisa disalin dan diedit dengan OCR browser gratis untuk Inggris, Arab, Spanyol, dan Hindi.",
    intro: "Jika Anda pernah mencoba menyorot teks di dalam PDF hasil pemindaian lalu menyadari seluruh halaman ternyata berupa gambar datar, Anda memerlukan Optical Character Recognition (OCR). OCR modern berbasis browser memungkinkan Anda mengekstrak teks yang dapat diedit dari PDF hasil scan dan foto dokumen secara privat—tanpa mengirim dokumen sensitif ke API cloud.",
    sections: [
      {
        h2: "Mengapa Teks di PDF Hasil Scan Tidak Bisa Disalin",
        p: [
          "Ada dua jenis PDF: PDF yang dibuat secara digital (diekspor dari Word atau Google Docs yang menyimpan karakter teks asli) dan PDF berbasis gambar (dibuat oleh scanner atau kamera ponsel yang hanya menyimpan piksel).",
          "Karena PDF berbasis gambar tidak memiliki lapisan teks, pencarian Ctrl+F maupun salin-tempel tidak berfungsi. OCR menganalisis bentuk piksel, mendeteksi baris dan huruf, lalu menghasilkan teks biasa yang bisa Anda edit, kutip, atau terjemahkan."
        ]
      },
      {
        h2: "Langkah demi Langkah: Ekstrak Teks dengan OCR Lokal di Browser",
        steps: [
          "Buka Quicktoolls OCR PDF lalu pilih file PDF hasil scan (hingga 10 halaman, 20 MB) atau foto dokumen PNG/JPG/WebP yang jelas.",
          "Pilih bahasa utama dokumen (Inggris, Arab, Spanyol, atau Hindi). Menyesuaikan model bahasa sangat meningkatkan akurasi pengenalan teks.",
          "Klik Ekstrak teks dari PDF. Pada penggunaan pertama, browser mengunduh model bahasa lokal langsung dari Quicktoolls dan menjalankan Tesseract WebAssembly di perangkat Anda.",
          "Periksa hasil teks per halaman, lalu klik Salin atau Unduh TXT untuk menyimpan file .txt yang bisa diedit."
        ]
      },
      {
        h2: "Tips Memaksimalkan Akurasi OCR",
        table: {
          headers: ["Faktor Pemindaian", "Pengaturan Disarankan", "Mengapa Penting"],
          rows: [
            ["Resolusi", "200–300 DPI", "Teks kecil 9–10 pt menjadi buram di bawah 150 DPI"],
            ["Pencahayaan & Kontras", "Cahaya merata, teks gelap di latar putih", "Bayangan dan lipatan kertas memicu salah baca karakter"],
            ["Orientasi", "Tegak lurus (0°)", "Putar dulu hasil scan miring dengan alat Putar PDF"],
            ["Model Bahasa", "Sesuai aksara utama", "Mencegah salah baca aksen, huruf Arab, atau Devanagari"]
          ]
        }
      },
      {
        h2: "Contoh Praktis: Menyalin Item dari Faktur atau Kontrak Hasil Scan",
        p: [
          "Daripada mengetik ulang faktur peralatan hasil scan 3 halaman ke dalam spreadsheet, jalankan lewat OCR PDF dengan bahasa Inggris. Dalam hitungan detik Anda mendapatkan blok teks terpisah per halaman yang siap disalin ke Excel, Notion, atau Word—dan jika hasil scan miring, luruskan terlebih dahulu dengan Putar Halaman PDF agar deteksi baris lebih akurat."
        ]
      }
    ],
    faq: [
      ["Apakah dokumen hasil scan saya diunggah ke server OCR eksternal?", "Tidak. Baik perenderan PDF maupun Tesseract OCR berjalan sepenuhnya lokal di tab browser Anda menggunakan WebAssembly."],
      ["Bisakah saya menjalankan OCR pada foto JPG atau PNG biasa, bukan PDF?", "Ya. Alat ini menerima file PDF maupun gambar PNG, JPG, dan WebP secara langsung."],
      ["Mengapa OCR terkadang salah membaca catatan tulisan tangan?", "Model Tesseract LSTM dilatih terutama pada huruf cetak; tulisan tangan huruf balok yang rapi cukup terbaca, tetapi tulisan sambung biasanya tetap memerlukan koreksi manual."],
      ["Apakah hasilnya berupa PDF yang bisa dicari atau teks yang bisa diedit?", "Alat ini menghasilkan teks biasa yang rapi dan siap disalin atau diunduh sebagai file .txt."]
    ],
    conclusion: "Berhenti mengetik ulang halaman hasil scan secara manual. Jalankan dokumen Anda di alat gratis Quicktoolls OCR PDF untuk mengekstrak teks secara privat langsung di browser."
  },
  "remove-pdf-metadata-before-sharing": {
    title: "Cara Menghapus Metadata PDF Sebelum Dibagikan",
    meta: "Hapus nama penulis tersembunyi, tag software, stempel waktu, dan metadata XMP dari file PDF secara lokal di browser sebelum dikirim.",
    intro: "Setiap PDF yang diekspor dari Word, macOS Preview, atau Adobe InDesign diam-diam membawa metadata tersembunyi: nama lengkap Anda, nama pengguna perusahaan, perangkat lunak penyunting, waktu pembuatan, hingga aliran XML (XMP) tertanam. Sebelum mengirim lamaran kerja anonim, penawaran klien, atau laporan publik, Anda bisa menghapus metadata tersebut dalam beberapa detik.",
    sections: [
      {
        h2: "Metadata Tersembunyi Apa Saja yang Ada di Dalam PDF?",
        p: [
          "PDF menyimpan properti dokumen di dua tempat terpisah: kamus Info klasik (Title, Author, Subject, Keywords, Creator, Producer, CreationDate, ModDate) dan aliran XMP /Metadata berbasis XML modern yang menempel pada katalog dokumen atau tiap halaman.",
          "Banyak pembersih online dasar hanya mengosongkan kamus Info—atau lebih buruk lagi, menulis nama situs mereka sendiri ke kolom Creator dan Producer—sementara aliran XMP dibiarkan utuh. Pembersihan yang benar menghapus entri kamus Info sekaligus aliran XMP tanpa menyisipkan tag pengganti."
        ]
      },
      {
        h2: "Langkah demi Langkah: Bersihkan Metadata PDF Secara Privat",
        steps: [
          "Buka Quicktoolls Penghapus Metadata PDF lalu pilih atau jatuhkan file PDF Anda.",
          "Klik Hapus metadata PDF. Alat ini memeriksa kamus Info dan aliran XMP secara lokal di browser Anda.",
          "Unduh salinan bersih (-metadata-clean.pdf) dan tinjau ringkasan di layar yang menampilkan kolom metadata yang telah dihapus.",
          "Buka PDF hasil unduhan di Adobe Reader, Chrome, atau Preview lalu tekan Ctrl+D (Cmd+D di Mac) untuk memastikan Properti Dokumen sudah kosong."
        ]
      },
      {
        h2: "Yang Dihapus vs. Tidak Dihapus oleh Penghapus Metadata",
        table: {
          headers: ["Elemen Data", "Dihapus?", "Catatan"],
          rows: [
            ["Author, Title, Subject, Keywords", "Ya", "Dihapus dari kamus Info"],
            ["Creator, Producer & Stempel Waktu", "Ya", "Disimpan dengan updateMetadata: false"],
            ["Aliran XML XMP /Metadata", "Ya", "Dihapus dari katalog dan setiap halaman"],
            ["Teks terlihat, header, gambar", "Tidak", "Memerlukan penyuntingan manual atau redaksi"]
          ]
        }
      },
      {
        h2: "Contoh Praktis: Mengirim Makalah Akademik atau Proposal Tender Anonim",
        p: [
          "Proses peer review anonim (double-blind) dan tender pengadaan sering mendiskualifikasi file yang menampilkan nama penulis atau organisasi di Properti Dokumen. Menjalankan file ekspor akhir Anda melalui Penghapus Metadata PDF memastikan nama akun dan jejak perangkat lunak hilang sambil menjaga tata letak visual halaman tetap utuh."
        ]
      }
    ],
    faq: [
      ["Apakah menghapus metadata mengubah tampilan atau hasil cetak PDF saya?", "Tidak. Konten visual halaman, font, dan tata letak tetap sama persis; hanya kamus properti tersembunyi dan aliran XMP yang dihapus."],
      ["Apakah Quicktoolls menambahkan namanya sendiri sebagai PDF Producer?", "Tidak. File disimpan dengan pembaruan metadata dinonaktifkan sehingga tidak ada Creator, Producer, atau stempel waktu baru yang ditulis."],
      ["Apakah menghapus metadata sama dengan menyensor teks sensitif?", "Tidak. Penghapusan metadata hanya membersihkan properti file tersembunyi—nama, logo, atau komentar yang terlihat di halaman tetap harus dihapus sebelum diekspor."],
      ["Apakah file saya diunggah ke server?", "Tidak. Seluruh pemrosesan PDF berlangsung secara lokal di browser Anda."]
    ],
    conclusion: "Lindungi privasi Anda sebelum menekan tombol Kirim. Jalankan dokumen akhir Anda melalui Quicktoolls Penghapus Metadata PDF untuk membersihkan properti tersembunyi secara lokal dalam hitungan detik."
  },
  "flatten-fillable-pdf-form-before-sending": {
    title: "Cara Flatten Formulir PDF Isi-Sendiri Sebelum Dikirim",
    meta: "Kunci kolom formulir PDF yang sudah diisi menjadi konten halaman statis agar jawaban tidak bisa diubah atau hilang di penampil PDF lain.",
    intro: "Pernahkah Anda mengisi formulir lamaran PDF, mengirimnya lewat email, lalu mendapat balasan bahwa formulirnya tiba dalam keadaan kosong? Itu terjadi karena tiap penampil PDF merender kolom AcroForm interaktif secara berbeda—dan membiarkannya tetap bisa diedit. Melakukan flatten pada PDF akan menanam jawaban Anda secara permanen ke dalam halaman.",
    sections: [
      {
        h2: "Mengapa Formulir PDF Interaktif Sering Bermasalah di Penampil Berbeda",
        p: [
          "Formulir PDF interaktif menyimpan jawaban yang Anda ketik dalam objek kolom terpisah (widget AcroForm) yang mengambang di atas halaman. Saat seseorang membuka file tersebut di Apple Preview, browser seluler, atau perangkat lunak percetakan, kolom yang belum di-flatten bisa tampak kosong, bergeser, atau terubah secara tidak sengaja.",
          "Flatten menggabungkan setiap kolom teks, kotak centang, tombol radio, dan pilihan dropdown langsung ke grafis halaman di bawahnya sehingga dokumen tampil identik di mana saja."
        ]
      },
      {
        h2: "Langkah demi Langkah: Flatten Formulir PDF dalam Sekejap",
        steps: [
          "Selesaikan pengisian formulir PDF Anda dan simpan ke perangkat.",
          "Buka Quicktoolls Flatten PDF lalu seret file PDF yang sudah diisi ke kotak pemilih file.",
          "Klik Flatten PDF. Alat ini memastikan keberadaan kolom AcroForm, menggabungkannya menjadi konten statis, dan melaporkan jumlah pasti kolom yang dikunci.",
          "Buka file -flattened.pdf yang diunduh untuk memastikan semua jawaban tampil jelas serta tidak lagi bisa diklik atau diubah."
        ]
      },
      {
        h2: "PDF yang Di-Flatten vs. PDF Berpassword",
        table: {
          headers: ["Fitur", "PDF Di-Flatten", "PDF Berpassword"],
          rows: [
            ["Mengunci isi kolom formulir", "Ya (permanen)", "Hanya jika penampil mematuhi izin"],
            ["Memperbaiki bug kolom kosong di viewer", "Ya", "Tidak"],
            ["Perlu kata sandi untuk membuka", "Tidak", "Opsional (user password)"],
            ["Cocok untuk", "Formulir HR, pajak, sekolah & klien", "Mengenkripsi dokumen rahasia"]
          ]
        }
      },
      {
        h2: "Contoh Praktis: Mengunci Formulir Pajak atau Onboarding yang Selesai Diisi",
        p: [
          "Setelah mengisi data bisnis pada formulir W-9 atau pendaftaran vendor, tandatangani dengan Tanda Tangan PDF lalu proses dengan Flatten PDF. Penerima di Windows, macOS, maupun ponsel akan melihat nilai terkunci yang sama persis, dan tidak ada yang bisa secara tidak sengaja mengubah nomor pajak atau kotak centang."
        ]
      }
    ],
    faq: [
      ["Apakah kolom formulir PDF yang sudah di-flatten bisa diedit lagi nanti?", "Tidak. Flatten mengubah widget formulir secara permanen menjadi konten halaman statis, jadi simpan selalu salinan PDF asli yang masih bisa diedit jika sewaktu-waktu perlu revisi."],
      ["Bagaimana jika saya mengunggah PDF yang tidak memiliki kolom formulir interaktif?", "Quicktoolls mendeteksi bahwa tidak ada kolom AcroForm dan memberi tahu Anda tanpa mengubah file secara tidak perlu."],
      ["Apakah flatten menghapus tautan (hyperlink) atau komentar catatan tempel?", "Flatten secara khusus menargetkan kolom formulir interaktif; tautan halaman standar dan anotasi non-formulir dapat tetap interaktif."],
      ["Apakah formulir saya diunggah ke server?", "Tidak. Semua proses berjalan lokal di browser sehingga data pribadi dan finansial tetap aman di perangkat Anda."]
    ],
    conclusion: "Pastikan formulir yang sudah Anda isi diterima persis seperti yang Anda kirim. Gunakan alat gratis Quicktoolls Flatten PDF untuk mengunci kolom interaktif secara lokal sebelum mengirim email atau mencetak."
  },
  "split-large-pdf-for-email-attachment": {
    title: "Cara Memecah File PDF Besar untuk Lampiran Email",
    meta: "Pisahkan file PDF berukuran besar menjadi bagian lebih kecil di bawah 5 MB, 10 MB, atau 20 MB untuk Gmail, Outlook, dan portal unggah secara privat.",
    intro: "Tidak ada yang lebih menghambat tenggat waktu selain email yang memantul dengan pesan 'Lampiran melebihi batas ukuran maksimum'. Saat kompresi PDF tidak cukup—atau Anda tidak ingin menurunkan ketajaman foto—memecah PDF berdasarkan target ukuran file memungkinkan Anda mengirim halaman tetap tajam sesuai batas mana pun.",
    sections: [
      {
        h2: "Batas Ukuran Lampiran Email & Portal Unggah yang Umum",
        table: {
          headers: ["Layanan / Platform", "Batas Maksimum Lampiran", "Target Pemecahan Disarankan"],
          rows: [
            ["Gmail (email keluar)", "Total 25 MB", "15–18 MB (memperhitungkan overhead Base64)"],
            ["Outlook / Microsoft 365", "Default 20 MB", "12–15 MB"],
            ["Yahoo Mail", "Total 25 MB", "15–18 MB"],
            ["Portal kerja, visa & kampus", "2 MB – 10 MB", "2 MB, 5 MB, atau 8 MB"]
          ]
        }
      },
      {
        h2: "Mengapa Batas Email Sebenarnya Lebih Kecil dari Angkanya",
        p: [
          "Protokol email menyandikan lampiran biner dalam format Base64, yang memperbesar ukuran PDF sekitar 33%. File PDF 19 MB akan membengkak menjadi sekitar 25,3 MB saat dikirim dan bisa ditolak oleh batas kotak surat 25 MB. Memilih target pemecahan 25–30% di bawah batas resmi email membantu mencegah kegagalan pengiriman."
        ]
      },
      {
        h2: "Langkah demi Langkah: Pecah PDF Berdasarkan Target Megabyte",
        steps: [
          "Buka Quicktoolls Pisah PDF Berdasarkan Ukuran lalu pilih file PDF besar Anda (hingga 150 MB).",
          "Masukkan target ukuran per bagian dalam megabyte—misalnya 5 MB untuk portal ketat atau 15 MB untuk Gmail/Outlook (angka desimal seperti 0.5 MB atau 2.5 MB juga didukung).",
          "Klik Pisah PDF berdasarkan ukuran. Browser mengelompokkan halaman berurutan ke beberapa bagian tanpa mengompresi ulang atau memburamkan halaman Anda.",
          "Unduh bagian satu per satu atau klik Unduh semua (ZIP) untuk menyimpan seluruh file bernomor sekaligus."
        ]
      },
      {
        h2: "Contoh Praktis: Mengirim Portofolio Arsitektur 38 MB lewat Outlook",
        p: [
          "Jika portofolio 24 halaman Anda berukuran 38 MB dan Outlook membatasi lampiran di 20 MB, masukkan 12 MB sebagai target ukuran. Quicktoolls memecah PDF menjadi tiga bagian berurutan yang rapi (bagian 1, bagian 2, bagian 3) lengkap dengan rentang halamannya sehingga Anda dapat mengirimnya dalam tiga email yang terlabel jelas."
        ]
      }
    ],
    faq: [
      ["Apakah memecah PDF berdasarkan ukuran menurunkan kualitas gambar atau teks?", "Tidak. Halaman disalin secara lossless ke file PDF yang lebih kecil tanpa merender ulang atau memburamkan gambar."],
      ["Mengapa ada satu bagian hasil pecahan yang sedikit melebihi target ukuran saya?", "Jika satu halaman tunggal berisi gambar scan beresolusi sangat tinggi yang lebih besar dari target Anda, halaman itu tidak bisa dipecah lagi—alat akan menempatkannya di bagian tersendiri dan memberi peringatan."],
      ["Kapan sebaiknya saya mengompres PDF alih-alih memecahnya?", "Jika portal hanya menerima satu file di bawah 200 KB atau 1 MB, gunakan Kompres PDF ke 200KB; jika Anda boleh mengirim beberapa file dan butuh kualitas cetak penuh, pecah berdasarkan ukuran."],
      ["Apakah file PDF saya diunggah saat proses pemecahan?", "Tidak. Semua pemecahan dan pengemasan ZIP berjalan lokal di dalam browser Anda."]
    ],
    conclusion: "Atasi galat batas lampiran email tanpa mengorbankan kualitas dokumen. Gunakan Quicktoolls Pisah PDF Berdasarkan Ukuran untuk membagi PDF besar menjadi bagian siap kirim dalam hitungan detik."
  },
  "add-page-numbers-to-pdf-skip-cover": {
    title: "Cara Menambah Nomor Halaman PDF & Melewati Sampul",
    meta: "Beri nomor halaman PDF di margin bawah atau atas, mulai dari angka berapa pun, dan lewati halaman sampul secara gratis dan privat di browser.",
    intro: "Setelah menggabungkan beberapa PDF menjadi satu laporan, skripsi, atau proposal klien, penomoran halaman sering tidak konsisten—dan hampir tidak ada yang ingin angka '1' tercetak di halaman sampul. Anda bisa menambahkan nomor halaman yang rapi sekaligus melewati halaman sampul dalam waktu kurang dari satu menit.",
    sections: [
      {
        h2: "Mengapa Halaman Sampul Sebaiknya Tanpa Nomor",
        p: [
          "Pedoman penulisan standar (APA, MLA, Chicago, dan templat laporan perusahaan) membiarkan halaman sampul atau judul tanpa nomor agar desain tetap bersih, lalu memulai penomoran pada halaman 2—baik sebagai '1' (halaman isi 1) maupun '2' (halaman dokumen 2).",
          "Saat Anda menggabungkan bab yang diekspor dari aplikasi berbeda menggunakan Gabung File PDF, menambahkan nomor halaman baru di akhir memberi satu urutan yang rapi di seluruh dokumen."
        ]
      },
      {
        h2: "Langkah demi Langkah: Beri Nomor Halaman PDF & Lewati Halaman 1",
        steps: [
          "Buka Quicktoolls Tambah Nomor Halaman PDF lalu jatuhkan file PDF gabungan Anda ke pemilih file.",
          "Atur Nomor awal ke 1 (atau 2 jika Anda ingin halaman kedua diberi label '2').",
          "Pilih Posisi yang diinginkan: Bawah tengah, Bawah kanan, Atas tengah, atau Atas kanan.",
          "Centang Lewati halaman pertama (halaman sampul), lalu klik Tambah nomor halaman untuk mengunduh PDF bernomor Anda."
        ]
      },
      {
        h2: "Memilih Posisi Nomor Halaman Terbaik",
        table: {
          headers: ["Jenis Dokumen", "Posisi Disarankan", "Pengaturan Sampul"],
          rows: [
            ["Laporan bisnis & proposal", "Bawah kanan", "Lewati halaman pertama, mulai dari 1"],
            ["Makalah akademik (APA / MLA)", "Atas kanan", "Lewati halaman judul jika diminta"],
            ["Manual cetak & buklet", "Bawah tengah", "Lewati sampul, mulai dari 1"],
            ["Lampiran hukum & berkas bukti", "Bawah kanan", "Beri nomor semua halaman dari 1"]
          ]
        }
      },
      {
        h2: "Contoh Praktis: Menyusun Laporan Direksi Kuartalan 15 Halaman",
        p: [
          "Gabungkan halaman sampul, ringkasan eksekutif, dan lampiran keuangan dengan Gabung File PDF, lalu buka Tambah Nomor Halaman PDF. Pilih Bawah kanan, aktifkan Lewati halaman pertama, dan mulai dari 1. Halaman potret dan lanskap tetap sejajar rapi karena alat ini membaca rotasi dan crop box masing-masing halaman."
        ]
      }
    ],
    faq: [
      ["Apakah nomor halaman akan menumpuk di atas teks footer yang sudah ada?", "Nomor ditempatkan rapi di margin luar 24 pt. Sebaiknya pratinjau halaman pertama dan terakhir jika dokumen Anda memiliki footer yang sangat mepet."],
      ["Apakah alat ini berfungsi pada PDF dengan campuran halaman potret dan lanskap?", "Ya. Alat ini membaca dimensi tampak dan rotasi tiap halaman sehingga nomor tetap tegak di margin yang tepat."],
      ["Bisakah saya memulai penomoran dari angka lebih besar dari 1?", "Ya. Masukkan bilangan bulat apa pun (misalnya 15 untuk Bab 2) pada kolom Nomor awal."],
      ["Apakah PDF saya diunggah ke server?", "Tidak. Penomoran halaman dijalankan secara lokal di dalam browser Anda."]
    ],
    conclusion: "Berikan sentuhan akhir yang profesional pada laporan dan proposal gabungan Anda. Buka Quicktoolls Tambah Nomor Halaman PDF untuk menomori halaman secara rapi tanpa menyentuh sampul."
  },
  "convert-iphone-heic-photos-to-jpg-windows": {
    title: "Cara Ubah Foto HEIC iPhone ke JPG di Windows",
    meta: "Konversi foto HEIC dan HEIF iPhone ke file JPG standar di Windows atau browser mana pun—ubah hingga 20 foto sekaligus secara privat.",
    intro: "iPhone menyimpan foto dalam format HEIC (High Efficiency Image Container) secara default untuk menghemat ruang penyimpanan, tetapi PC Windows, editor foto lama, serta banyak situs pemerintah atau lowongan kerja masih menolak unggahan .heic. Anda dapat mengonversi hingga 20 foto HEIC iPhone ke JPG standar langsung di browser tanpa membeli ekstensi Windows atau mengunggah foto pribadi.",
    sections: [
      {
        h2: "Mengapa Windows dan Portal Web Menolak File HEIC",
        p: [
          "HEIC menggunakan codec HEVC (H.265) yang memiliki persyaratan lisensi paten. Karena itu, Windows memerlukan ekstensi HEVC Video Extension terpisah untuk menampilkan pratinjau HEIC secara native, dan sebagian besar formulir web masih hanya menerima .jpg, .png, serta .webp.",
          "Mengubah HEIC ke JPG memberi kompatibilitas universal di setiap sistem operasi, aplikasi email, CMS, dan layanan cetak foto."
        ]
      },
      {
        h2: "Langkah demi Langkah: Konversi Massal HEIC ke JPG Secara Privat",
        steps: [
          "Buka Quicktoolls Konverter HEIC ke JPG lalu seret hingga 20 foto .heic atau .heif ke kotak file.",
          "Pilih kualitas JPG yang diinginkan: File lebih kecil (78%), Seimbang (88% — disarankan untuk sebagian besar foto), atau Kualitas tinggi (94%).",
          "Klik Konversi HEIC ke JPG. Dekoder WebAssembly lokal bawaan mengonversi setiap gambar langsung di perangkat Anda.",
          "Unduh foto satu per satu atau klik Unduh semua JPG (ZIP) untuk menyimpan seluruh kumpulan sekaligus."
        ]
      },
      {
        h2: "HEIC vs. JPG: Perbandingan Singkat",
        table: {
          headers: ["Fitur", "HEIC (.heic / .heif)", "JPG (.jpg / .jpeg)"],
          rows: [
            ["Ukuran file umum", "30–50% lebih kecil dari JPG", "Sedikit lebih besar, sangat teroptimasi"],
            ["Dukungan Windows & portal web", "Terbatas tanpa ekstensi", "Universal (dukungan 100%)"],
            ["Berbagi lewat email & media sosial", "Sering dikonversi otomatis", "Langsung berfungsi di mana saja"],
            ["Cocok untuk", "Hemat penyimpanan di iPhone", "Mengunggah, mencetak & berbagi"]
          ]
        }
      },
      {
        h2: "Tips Bonus: Cegah Transfer iPhone Mendatang Mengekspor HEIC",
        p: [
          "Di iPhone Anda, buka Pengaturan → Foto → Transfer ke Mac atau PC lalu pilih Otomatis. Saat Anda menghubungkan iPhone ke Windows lewat USB, iOS akan mentransfer file JPG yang kompatibel secara otomatis—dan untuk file HEIC yang sudah terlanjur ada di komputer, Quicktoolls mengonversinya dalam hitungan detik."
        ]
      }
    ],
    faq: [
      ["Apakah foto iPhone pribadi saya diunggah ke server cloud?", "Tidak. Quicktoolls menjalankan dekoder HEIC secara lokal di browser menggunakan WebAssembly, sehingga foto Anda tidak pernah meninggalkan perangkat."],
      ["Bisakah saya mengonversi banyak foto HEIC sekaligus?", "Ya. Pilih hingga 20 file HEIC atau HEIF (masing-masing hingga 30 MB) lalu unduh satu per satu atau dalam satu arsip ZIP."],
      ["Apakah mengubah HEIC ke JPG menurunkan kualitas foto?", "Pada pengaturan Seimbang (88%) atau Kualitas tinggi (94%), perbedaan visual hampir tidak terlihat oleh mata manusia."],
      ["Apakah alat ini juga berfungsi di Mac, Chromebook, dan Android?", "Ya. Alat ini berjalan di semua browser desktop maupun seluler modern."]
    ],
    conclusion: "Butuh foto iPhone Anda dalam format JPG sekarang juga? Buka alat gratis Quicktoolls Konverter HEIC ke JPG dan konversi secara massal serta privat dalam hitungan detik."
  },
  "convert-avif-images-to-jpg-for-compatibility": {
    title: "Cara Ubah Gambar AVIF ke JPG untuk Semua Aplikasi",
    meta: "Menyimpan gambar web berformat .avif yang tidak bisa dibuka di Photoshop, Word, atau CMS? Ubah AVIF ke JPG standar secara privat di browser.",
    intro: "Situs web modern semakin banyak menyajikan gambar dalam format AVIF karena memangkas ukuran halaman secara drastis. Masalahnya muncul saat Anda menyimpan gambar ke komputer dan mendapati Microsoft Word, PowerPoint, Photoshop versi lama, atau aplikasi email menolak membuka file .avif. Mengonversi AVIF ke JPG langsung menyelesaikan kendala ini.",
    sections: [
      {
        h2: "Mengapa Gambar Unduhan Web Tersimpan sebagai .avif",
        p: [
          "AVIF (AV1 Image File Format) menghasilkan ukuran file lebih kecil daripada JPEG dan WebP, sehingga CDN seperti Cloudflare dan situs e-commerce besar menyajikannya otomatis ke Chrome, Edge, Firefox, dan Safari.",
          "Meskipun browser mendekode AVIF secara bawaan, banyak aplikasi desktop, paket perkantoran, dan layanan cetak masih mengharapkan file JPEG atau PNG standar."
        ]
      },
      {
        h2: "Langkah demi Langkah: Konversi AVIF ke JPG Secara Lokal",
        steps: [
          "Buka Quicktoolls Konverter AVIF ke JPG lalu seret file .avif Anda ke pemilih file.",
          "Sesuaikan penggeser kualitas JPG (85–92% menjaga ketajaman detail untuk presentasi dan publikasi web).",
          "Klik Konversi ke JPG. Karena browser Anda sudah memiliki dekoder AVIF bawaan, konversi terjadi seketika tanpa unggah file.",
          "Periksa pratinjau lalu klik Unduh JPG untuk menyimpan gambar yang kompatibel."
        ]
      },
      {
        h2: "Perbandingan AVIF vs. WebP vs. JPG",
        table: {
          headers: ["Format", "Kompresi", "Transparansi", "Dukungan Desktop & Aplikasi"],
          rows: [
            ["AVIF", "File paling kecil", "Ya", "Berkembang (sering tidak didukung aplikasi lama)"],
            ["WebP", "Sangat baik", "Ya", "Kuat di browser, beragam di aplikasi kantor"],
            ["JPG", "Baik", "Tidak (latar putih)", "Universal di setiap aplikasi & perangkat"]
          ]
        }
      },
      {
        h2: "Contoh Praktis: Memasukkan Foto Produk ke PowerPoint atau Word",
        p: [
          "Jika situs pemasok menyimpan foto produk sebagai .avif dan PowerPoint menolak memasukkannya, konversi setiap file di Konverter AVIF ke JPG pada kualitas 90%. Foto produk berlatar transparan otomatis diberi latar belakang putih bersih sehingga menyatu mulus di slide putih."
        ]
      }
    ],
    faq: [
      ["Apa yang terjadi pada area transparan saat mengubah AVIF ke JPG?", "JPEG tidak mendukung transparansi, sehingga piksel transparan diisi dengan latar putih bersih alih-alih berubah menjadi hitam."],
      ["Apakah alat ini bisa bekerja offline setelah halaman dimuat?", "Ya. Alat ini memanfaatkan dekoder AVIF bawaan browser dan kanvas HTML5 tanpa menghubungi server eksternal."],
      ["Bisakah saya mengubah ukuran gambar setelah konversi?", "Ya. Buka Pengubah Ukuran Gambar per Piksel jika Anda membutuhkan dimensi piksel tepat untuk blog atau formulir."],
      ["Mengapa browser saya mengatakan tidak bisa membuka file AVIF?", "Pastikan Anda memakai versi terbaru Chrome, Edge, Firefox, atau Safari (16+), yang semuanya sudah mendukung dekoding AVIF bawaan."]
    ],
    conclusion: "Jangan lagi terjebak dengan file .avif yang tidak bisa dibuka. Ubah gambar AVIF apa pun menjadi JPG universal secara privat dengan Quicktoolls Konverter AVIF ke JPG."
  },
  "resize-photos-for-websites-without-losing-quality": {
    title: "Cara Ubah Ukuran Foto untuk Website Tanpa Pecah",
    meta: "Pelajari dimensi piksel dan format terbaik (WebP, JPG, PNG) untuk mengubah ukuran foto agar website cepat dan skor Core Web Vitals optimal.",
    intro: "Mengunggah foto mentah 4000×3000 dari ponsel langsung ke artikel blog atau toko online bisa menambah beban 4 MB yang tidak perlu pada satu halaman—menurunkan Google Core Web Vitals (LCP) dan konversi seluler. Mengubah ukuran ke dimensi piksel maksimum yang benar-benar ditampilkan tata letak membuat foto tetap tajam dengan ukuran file jauh lebih ringan.",
    sections: [
      {
        h2: "Dimensi Piksel Disarankan untuk Kebutuhan Web Umum",
        table: {
          headers: ["Penempatan", "Lebar Disarankan", "Rasio Aspek", "Format Terbaik"],
          rows: [
            ["Banner hero lebar penuh", "1600–1920 px", "16:9", "WebP atau JPG (80–85%)"],
            ["Gambar isi artikel blog", "1200 px", "16:9 atau 4:3", "WebP atau JPG (82%)"],
            ["Foto produk e-commerce", "1000–1200 px", "1:1", "WebP atau JPG (85%)"],
            ["Open Graph / pratinjau medsos", "1200 × 630 px", "1.91:1", "JPG atau PNG"],
            ["Avatar / foto profil", "400 × 400 px", "1:1", "WebP atau PNG"]
          ]
        }
      },
      {
        h2: "3 Aturan Mengubah Ukuran Foto agar Tajam Tanpa Distorsi",
        p: [
          "1. Selalu pertahankan rasio aspek: jangan pernah memaksa foto 4:3 ke kotak 16:9 dengan menarik piksel—potong (crop) lebih dulu jika butuh rasio berbeda.",
          "2. Jangan memperbesar gambar kecil (upscale): membesarkan thumbnail 400 px menjadi 1200 px hanya menghasilkan gambar buram dan file lebih besar.",
          "3. Ubah ukuran sekali saja dari file asli: menyimpan ulang JPEG berulang kali akan menambah artefak kompresi setiap kali disimpan."
        ]
      },
      {
        h2: "Langkah demi Langkah: Ubah Ukuran Gambar dalam Piksel Secara Lokal",
        steps: [
          "Buka Quicktoolls Pengubah Ukuran Gambar per Piksel lalu jatuhkan foto asli Anda.",
          "Masukkan Lebar maksimum target (misalnya 1200) dan biarkan Tinggi maksimum kosong agar terskala proporsional, atau atur batas kotak dimensi.",
          "Pilih Format keluaran (WebP untuk halaman web paling ringan, JPG untuk foto universal, PNG untuk grafis UI tajam) lalu atur Kualitas.",
          "Klik Ubah ukuran gambar untuk melihat pratinjau dimensi tepat serta ukuran byte, lalu unduh file hasilnya."
        ]
      }
    ],
    faq: [
      ["Apa yang terjadi jika saya mengisi lebar tetapi mengosongkan tinggi?", "Quicktoolls menghitung tinggi proporsional yang tepat secara otomatis sehingga foto Anda tidak pernah tampak gepeng atau tertarik."],
      ["Apakah alat ini akan memperbesar foto yang lebih kecil dari lebar target saya?", "Tidak. Alat ini tidak pernah melakukan upscale pada gambar kecil agar hasilnya tidak buram atau pecah."],
      ["Sebaiknya pilih WebP, JPG, atau PNG untuk website saya?", "Gunakan WebP (kualitas 80–85%) untuk sebagian besar foto web—biasanya 25–35% lebih kecil dari JPG pada kualitas visual setara. Gunakan PNG hanya untuk ikon tajam atau tangkapan layar yang butuh tepi lossless."],
      ["Apakah gambar saya diunggah ke mana pun?", "Tidak. Pengubahan ukuran berlangsung secara lokal di kanvas browser Anda."]
    ],
    conclusion: "Gambar lebih ringan berarti peringkat pencarian lebih baik dan pengunjung lebih puas. Ubah ukuran foto secara rapi ke dimensi piksel tepat dengan Quicktoolls Pengubah Ukuran Gambar per Piksel."
  },
  "how-to-watermark-photos-before-posting-online": {
    title: "Cara Memberi Watermark Foto Sebelum Posting (Gratis)",
    meta: "Tambahkan watermark teks yang rapi dan halus pada foto portofolio, produk Etsy, dan properti—gratis dan privat langsung di browser Anda.",
    intro: "Baik saat mengirim pratinjau klien, memajang produk buatan tangan di Etsy, maupun memublikasikan foto properti, watermark yang halus melindungi hak cipta Anda tanpa merusak estetika gambar. Berikut cara menempatkan watermark profesional secara lokal tanpa menginstal software edit foto yang berat.",
    sections: [
      {
        h2: "Di Mana Menempatkan Watermark agar Efektif",
        p: [
          "Watermark kecil yang diletakkan di sudut paling bawah sangat mudah dipotong dalam dua detik. Sebaliknya, spanduk tebal yang pekat di tengah gambar justru mengganggu calon pembeli asli.",
          "Titik idealnya adalah watermark teks semi-transparan (opasitas 20–35%) yang ditempatkan agak menyamping di atas area berdetail, atau diulang lembut secara ubin (tiled) di seluruh gambar pratinjau klien."
        ]
      },
      {
        h2: "Langkah demi Langkah: Tambah Watermark Teks di Browser Anda",
        steps: [
          "Buka Quicktoolls Watermark Gambar lalu pilih foto Anda.",
          "Ketik nama merek, domain (misalnya © studio.example), atau 'PROOF' di kolom teks watermark.",
          "Atur ukuran font, opasitas (mulai sekitar 25–35%), warna, dan posisi (sudut, tengah, atau pola ubin) sambil melihat pratinjau langsung.",
          "Klik Terapkan watermark & unduh untuk menyimpan salinan ber-watermark sambil menjaga foto asli tetap bersih."
        ]
      },
      {
        h2: "Pengaturan Watermark Berdasarkan Kebutuhan",
        table: {
          headers: ["Penggunaan", "Opasitas", "Penempatan", "Teks Disarankan"],
          rows: [
            ["Foto Portofolio / Blog", "20–30%", "Kanan bawah (agak ke dalam)", "© MerekAnda.com"],
            ["Pratinjau Klien (Proof)", "30–40%", "Tengah atau Pola Ubin", "PROOF — JANGAN DICETAK"],
            ["Properti / Iklan Listing", "25–35%", "Tengah bawah", "Nama Agensi"],
            ["Pratinjau Produk Digital", "35–45%", "Diagonal / Pola Ubin", "PRATINJAU SAJA"]
          ]
        }
      }
    ],
    faq: [
      ["Apakah memberi watermark akan mengubah file foto asli saya?", "Tidak. Browser mengekspor gambar baru ber-watermark dan tidak pernah menimpa file asli Anda."],
      ["Sebaiknya gunakan teks putih atau hitam untuk watermark?", "Teks putih tipis dengan opasitas 25–35% cocok di atas latar gelap atau beragam warna; teks gelap paling pas untuk langit cerah atau latar studio putih."],
      ["Bisakah saya memberi watermark pada dokumen PDF juga?", "Ya. Gunakan Quicktoolls Tambah Watermark ke PDF untuk dokumen PDF banyak halaman (termasuk teks Arab dan Unicode)."],
      ["Apakah foto saya diunggah ke server?", "Tidak. Semuanya digambar secara lokal di browser Anda."]
    ],
    conclusion: "Lindungi karya fotografi dan visual produk Anda sebelum dipublikasikan. Tambahkan watermark kustom yang rapi dalam hitungan detik dengan Quicktoolls Watermark Gambar."
  },
  "embed-images-as-base64-data-uri-when-to-use": {
    title: "Gambar ke Base64 Data URI: Kapan Harus Dipakai?",
    meta: "Pelajari cara mengubah gambar ke Base64 data URI untuk HTML dan CSS, risiko pembengkakan ukuran 33%, serta kapan teknik inline benar-benar tepat.",
    intro: "Mengonversi gambar menjadi Base64 data URI memungkinkan Anda menyematkannya langsung di dalam tag HTML <img> atau CSS background-image—menghilangkan satu permintaan jaringan tambahan. Pada ikon UI mungil, cara ini mempercepat render; pada foto besar, cara ini membengkakkan stylesheet dan merusak caching. Memahami batasannya menghemat milidetik yang nyata.",
    sections: [
      {
        h2: "Cara Kerja Base64 Data URI",
        p: [
          "Data URI menyandikan byte biner gambar mentah menjadi karakter ASCII yang dapat dicetak dengan awalan tipe MIME, seperti data:image/png;base64,iVBORw0KGgo.... Karena browser sudah menerima byte gambar di dalam respons HTML atau CSS, gambar langsung tampil tanpa permintaan HTTP tambahan.",
          "Konsekuensinya: penyandian Base64 memperbesar ukuran payload sekitar 33% (3 byte biner menjadi 4 karakter ASCII), dan gambar inline tidak dapat di-cache secara terpisah dari file HTML atau CSS."
        ]
      },
      {
        h2: "Kapan Menggunakan Inline Base64 vs. File Gambar Biasa",
        table: {
          headers: ["Jenis Aset", "Ukuran Umum", "Gunakan Base64 Data URI?", "Alasannya"],
          rows: [
            ["Ikon UI kecil / bullet", "< 2 KB", "Ya (cocok)", "Menghindari overhead permintaan ekstra"],
            ["Email HTML / laporan satu file", "< 20 KB", "Ya", "Mandiri tanpa risiko tautan gambar rusak"],
            ["Banner hero & foto besar", "> 20 KB", "Tidak", "Membebani HTML/CSS & merusak caching browser"],
            ["Logo vektor", "Berapa pun", "Pilih inline <svg>", "Lebih kecil dan tajam dibanding PNG Base64"]
          ]
        }
      },
      {
        h2: "Langkah demi Langkah: Buat Cuplikan HTML & CSS Siap Tempel",
        steps: [
          "Buka Quicktoolls Konverter Gambar ke Base64 lalu jatuhkan ikon atau gambar kecil Anda (hingga 10 MB).",
          "Bandingkan ukuran file asli dengan ukuran teks Base64 yang ditampilkan otomatis.",
          "Salin Data URI lengkap, string Base64 mentah, atau cuplikan CSS background-image dan HTML <img> yang siap tempel.",
          "Ingin memeriksa string Base64 yang sudah ada? Tempel ke panel Data URI → gambar di bagian bawah untuk melihat pratinjau dan mengunduh file hasil dekode."
        ]
      }
    ],
    faq: [
      ["Mengapa Base64 sekitar 33% lebih besar dari file gambar aslinya?", "Base64 merepresentasikan setiap 3 byte (24 bit) data biner sebagai 4 karakter ASCII (masing-masing 6 bit), sehingga ukuran bertambah dengan rasio 4:3 (~33,3%) sebelum kompresi gzip/Brotli."],
      ["Apakah Base64 berfungsi di tanda tangan email HTML?", "Beberapa klien email (seperti Gmail web) memblokir data: URI demi alasan keamanan. Uji di klien target Anda atau host logo email publik melalui HTTPS."],
      ["Bisakah saya mendekode Base64 data URI kembali menjadi PNG atau JPG?", "Ya. Tempel string data:image/...;base64,... ke panel bawah Konverter Gambar ke Base64 untuk melihat pratinjau dan mengunduhnya dengan ekstensi yang benar."],
      ["Apakah gambar saya diunggah saat dikonversi?", "Tidak. Konversi menggunakan FileReader API lokal di browser Anda."]
    ],
    conclusion: "Butuh data URI HTML atau CSS dengan cepat—atau ingin memeriksa gambar terenkode? Gunakan Quicktoolls Konverter Gambar ke Base64 secara lokal di browser Anda."
  },
  "decode-and-inspect-jwt-tokens-safely": {
    title: "Cara Dekode dan Memeriksa Token JWT dengan Aman",
    meta: "Dekode header, payload, dan klaim exp/nbf/iat JSON Web Token secara lokal di browser—plus kesalahan keamanan JWT yang wajib dihindari.",
    intro: "Saat API tiba-tiba mengembalikan 401 Unauthorized, memeriksa JSON Web Token (JWT) biasanya langsung mengungkap penyebabnya dalam hitungan detik: klaim exp kedaluwarsa, aud tidak cocok, atau scope kurang. Karena payload JWT hanya disandikan Base64URL—bukan dienkripsi—selalu dekode secara lokal di browser Anda, jangan pernah menempel token produksi ke server jarak jauh.",
    sections: [
      {
        h2: "Anatomi JSON Web Token (Header.Payload.Signature)",
        p: [
          "JWT bertanda tangan standar (JWS) terdiri atas tiga segmen Base64URL yang dipisahkan titik: Header (menentukan alg dan typ), Payload (berisi klaim terdaftar seperti iss, sub, aud, exp, nbf, iat serta klaim kustom), dan Signature (memverifikasi integritas secara kriptografi).",
          "Token terenkripsi (JWE) memiliki lima segmen yang dipisahkan titik dan tidak bisa dibaca tanpa kunci dekripsi."
        ]
      },
      {
        h2: "Langkah demi Langkah: Periksa JWT Secara Lokal Tanpa Mengunggahnya",
        steps: [
          "Buka Quicktoolls Dekoder JWT lalu tempel token Anda (dengan atau tanpa awalan 'Bearer ').",
          "Tinjau blok JSON Header dan Payload yang sudah dirapikan, lalu gunakan Salin header atau Salin payload bila perlu.",
          "Periksa tabel Klaim terdaftar: stempel waktu exp, nbf, dan iat otomatis diubah menjadi tanggal ISO 8601 UTC yang mudah dibaca, menandai token yang sudah kedaluwarsa atau belum aktif.",
          "Waspadai peringatan merah alg: 'none' yang menandakan token tidak bertanda tangan dan tidak aman."
        ]
      },
      {
        h2: "Penjelasan Klaim JWT Terdaftar yang Umum",
        table: {
          headers: ["Klaim", "Arti", "Tips Debugging"],
          rows: [
            ["exp", "Waktu Kedaluwarsa (detik Unix)", "Bandingkan dengan UTC saat ini; selisih jam memicu 401"],
            ["nbf", "Not Before (detik Unix)", "Token tidak sah sebelum waktu ini terlewati"],
            ["iat", "Issued At (detik Unix)", "Berguna untuk mengecek usia token dan jadwal refresh"],
            ["iss / aud", "Penerbit / Audiens", "Harus persis sama dengan penyedia auth & ID API Anda"],
            ["sub", "Subjek (ID Pengguna)", "Mengidentifikasi pengguna atau akun layanan terautentikasi"]
          ]
        }
      },
      {
        h2: "Pengingat Keamanan Penting: Dekode Bukanlah Verifikasi",
        p: [
          "Siapa pun dapat mendekode header dan payload JWT—dan siapa pun dapat memalsukan payload tanpa tanda tangan. Dekoder di sisi browser hanya membuktikan struktur token bisa dibaca. Backend Anda wajib selalu memverifikasi tanda tangan kriptografi dengan kunci rahasia tepercaya atau kunci publik JWKS, serta menolak alg: 'none' secara tegas."
        ]
      }
    ],
    faq: [
      ["Apakah aman menempelkan JWT ke Quicktoolls Dekoder JWT?", "Proses dekode berjalan 100% lokal di JavaScript tanpa permintaan jaringan. Meski demikian, praktik keamanan terbaik adalah menggunakan token staging atau kedaluwarsa ketimbang token admin produksi aktif di situs mana pun."],
      ["Mengapa JWT saya memiliki 5 bagian dipisah titik, bukan 3?", "Token 5 bagian adalah token JWE (JSON Web Encryption) yang terenkripsi, bukan token JWS bertanda tangan, sehingga payload-nya tidak bisa dibaca tanpa kunci privat."],
      ["Mengapa nilai exp memakai detik, bukan milidetik?", "RFC 7519 mendefinisikan nilai NumericDate (exp, nbf, iat) dalam detik Unix sejak 1970-01-01T00:00:00Z—bukan milidetik JavaScript."],
      ["Bisakah alat ini memverifikasi tanda tangan HMAC atau RSA saya?", "Tidak. Verifikasi tanda tangan memerlukan kunci rahasia privat atau endpoint JWKS dan harus dilakukan di backend atau rangkaian pengujian lokal Anda."]
    ],
    conclusion: "Debug header autentikasi lebih cepat tanpa membocorkan token ke server pihak ketiga. Tempel token Anda ke Quicktoolls Dekoder JWT untuk inspeksi lokal seketika."
  },
  "javascript-regex-cheat-sheet-with-examples": {
    title: "Cheat Sheet Regex JavaScript Lengkap dengan Contoh",
    meta: "Kuasai regular expression JavaScript dengan contoh nyata untuk email, URL, capture group, dan flag (g, i, m, s, u)—uji pola secara langsung.",
    intro: "Regular expression bisa meringkas 40 baris pemotongan string yang rapuh menjadi satu pola bersih—atau diam-diam gagal di kasus tepi hanya karena satu flag salah. Cheat sheet regex JavaScript praktis ini merangkum pola yang benar-benar dipakai developer setiap hari beserta tips pengujiannya.",
    sections: [
      {
        h2: "Flag Regex JavaScript yang Wajib Diketahui",
        table: {
          headers: ["Flag", "Nama", "Pengaruhnya"],
          rows: [
            ["g", "Global", "Mencari semua kecocokan, bukan berhenti di kecocokan pertama"],
            ["i", "Case-insensitive", "Mencocokkan huruf besar A dan kecil a secara setara"],
            ["m", "Multiline", "^ dan $ cocok dengan awal/akhir tiap baris, bukan seluruh string"],
            ["s", "dotAll", "Memungkinkan . mencocokkan karakter baris baru (\\n)"],
            ["u", "Unicode", "Mengaktifkan escape properti Unicode (\\p{L}) & pasangan surrogate emoji"]
          ]
        }
      },
      {
        h2: "6 Pola Regex JavaScript Siap Salin",
        steps: [
          "Tanggal ISO (YYYY-MM-DD): (?<year>\\d{4})-(?<month>0[1-9]|1[0-2])-(?<day>0[1-9]|[12]\\d|3[01]) — memanfaatkan named capture groups.",
          "Validasi Slug URL: ^[a-z0-9]+(?:-[a-z0-9]+)*$ — memastikan huruf kecil, angka, dan tanda hubung tunggal.",
          "Warna Hex (#RGB atau #RRGGBB): ^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$.",
          "Ekstrak semua tagar (aman Unicode dengan flag u): #[\\p{L}\\p{N}_]+.",
          "Cek format Email dasar: ^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$ (serahkan verifikasi pengiriman penuh ke email konfirmasi).",
          "Kata ganda bersebelahan: \\b(\\w+)\\s+\\1\\b (dengan flag gi) — menangkap salah ketik seperti 'yang yang'."
        ]
      },
      {
        h2: "Langkah demi Langkah: Uji Pola dengan Aman Sebelum Rilis",
        p: [
          "Buka Quicktoolls Penguji Regex, masukkan pola Anda, aktifkan flag yang tepat (g, i, m, s, u), lalu tempel teks contoh multi-baris yang realistis. Kecocokan akan disorot seketika, dan grup tangkapan bernomor ($1, $2) maupun bernama muncul dalam tabel rapi sehingga Anda bisa memverifikasi indeksnya sebelum masuk ke kode produksi."
        ]
      },
      {
        h2: "Menghindari Catastrophic Backtracking (ReDoS)",
        p: [
          "Jangan pernah menumpuk quantifier ambigu seperti (a+)+$ pada input pengguna yang tidak tepercaya—satu string tak valid saja bisa membekukan event loop Node.js. Utamakan kelas karakter eksplisit seperti [^\\s@]+ dan selalu beri jangkar pada pola Anda."
        ]
      }
    ],
    faq: [
      ["Mengapa regex saya hanya cocok sekali saat flag g tidak dicentang?", "Tanpa flag global (g), RegExp.exec() di JavaScript berhenti setelah kecocokan pertama—sesuai perilaku String.prototype.match() pada kode JS."],
      ["Kapan saya harus mengaktifkan flag u (Unicode)?", "Selalu aktifkan u saat mencocokkan aksara non-Latin (Arab, Hindi, CJK), huruf beraksen, atau emoji—tanpa u, JavaScript memecah emoji 4-byte menjadi dua unit kode UTF-16."],
      ["Apakah Quicktoolls Penguji Regex memakai mesin yang sama dengan browser saya?", "Ya. Alat ini menggunakan mesin RegExp JavaScript bawaan browser sehingga sintaks dan named capture groups sama persis dengan perilaku JS asli."],
      ["Apakah teks uji saya dikirim ke server?", "Tidak. Semuanya dijalankan secara lokal di dalam browser Anda."]
    ],
    conclusion: "Verifikasi setiap capture group dan kasus tepi sebelum commit kode. Uji pola Anda secara langsung di Quicktoolls Penguji Regex."
  },
  "unix-timestamp-seconds-vs-milliseconds-guide": {
    title: "Unix Timestamp: Perbedaan Detik vs. Milidetik",
    meta: "Atasi bug tanggal tahun 1970 dan 56000 dengan memahami detik Unix 10 digit vs. milidetik JavaScript 13 digit, plus konversi UTC dan ISO 8601.",
    intro: "Jika aplikasi Anda pernah menampilkan tanggal daftar pengguna sebagai 20 Januari 1970—atau tahun 56.942—Anda terkena bug klasik salah satuan Unix timestamp. Detik (10 digit) dan milidetik (13 digit) tampak mirip di log JSON, tetapi tertukar sedikit saja akan merusak cek kedaluwarsa, grafik analitik, dan JWT.",
    sections: [
      {
        h2: "Detik vs. Milidetik di Berbagai Bahasa & API Populer",
        table: {
          headers: ["Platform / Standar", "Satuan Default", "Contoh (2026-11-30T12:00:00Z)", "Jumlah Digit"],
          rows: [
            ["JavaScript (Date.now())", "Milidetik", "1796040000000", "13 digit"],
            ["Java / Kotlin (System.currentTimeMillis)", "Milidetik", "1796040000000", "13 digit"],
            ["Python (time.time()) / PHP / Go", "Detik", "1796040000", "10 digit"],
            ["JWT (exp, iat, nbf) & API Stripe", "Detik", "1796040000", "10 digit"],
            ["PostgreSQL / MySQL UNIX_TIMESTAMP()", "Detik", "1796040000", "10 digit"]
          ]
        }
      },
      {
        h2: "Mengapa Memasukkan Detik ke new Date() Menampilkan Januari 1970",
        p: [
          "Fungsi new Date(value) di JavaScript mengharapkan milidetik. Jika Anda langsung memasukkan timestamp Unix 10 digit seperti 1796040000 ke new Date(1796040000), JavaScript menganggapnya 1,79 miliar milidetik (~20,7 hari setelah 1 Jan 1970). Mengalikan dengan 1000 langsung memperbaikinya: new Date(ts * 1000)."
        ]
      },
      {
        h2: "Langkah demi Langkah: Konversi Epoch Timestamp atau Tanggal ISO",
        steps: [
          "Buka Quicktoolls Konverter Unix Timestamp lalu tempel nilai 10 digit, 13 digit, negatif (pra-1970), atau string tanggal ISO 8601.",
          "Biarkan Satuan pada Deteksi otomatis atau pilih Detik/Milidetik secara manual (berguna untuk tanggal historis dekat 1970).",
          "Baca sekaligus nilai detik Unix, milidetik Unix, ISO 8601 (UTC), waktu UTC, waktu lokal, dan waktu relatifnya.",
          "Klik Gunakan waktu sekarang untuk mengambil nilai epoch terbaru, atau Salin semua untuk ditempel ke laporan bug."
        ]
      }
    ],
    faq: [
      ["Apa itu Unix timestamp negatif?", "Unix timestamp negatif mewakili tanggal sebelum 1 Januari 1970 UTC—misalnya, -86400 detik adalah 31 Desember 1969 pukul 00:00:00 UTC."],
      ["Apakah Unix timestamp dipengaruhi zona waktu atau Daylight Saving Time?", "Tidak. Unix epoch timestamp selalu dihitung dalam UTC. Zona waktu hanya diterapkan saat memformat angka tersebut agar mudah dibaca manusia."],
      ["Apa itu masalah Tahun 2038?", "Integer 32-bit bertanda mengalami overflow pada 2.147.483.647 (19 Januari 2038 UTC). Sistem 64-bit modern dan angka IEEE-754 JavaScript menangani tanggal ribuan tahun setelah 2038 dengan aman."],
      ["Apakah Quicktoolls mengonversi timestamp secara lokal?", "Ya. Semua penguraian tanggal dan pemformatan zona waktu berjalan lokal di browser Anda."]
    ],
    conclusion: "Periksa nilai epoch apa pun dalam detik, milidetik, UTC, dan waktu lokal tanpa menulis skrip konsol sementara—buka Quicktoolls Konverter Unix Timestamp."
  },
  "how-to-format-sql-queries-for-readability": {
    title: "Cara Memformat Query SQL agar Rapi untuk Code Review",
    meta: "Ubah query SQL satu baris yang berantakan menjadi klausa berindentasi rapi—menjaga string, komentar, dan operator tetap aman di browser.",
    intro: "Query SQL satu baris sepanjang 600 karakter yang disalin dari log ORM atau dasbor analitik hampir mustahil di-debug—satu OR atau kondisi JOIN yang meleset bisa diam-diam menggandakan angka pendapatan Anda. Memformat SQL secara konsisten membuat bug logika langsung terlihat saat debugging dan code review.",
    sections: [
      {
        h2: "5 Kebiasaan Memformat SQL ala Senior Engineer",
        steps: [
          "Tulis kata kunci SQL dengan huruf besar (SELECT, FROM, LEFT JOIN, WHERE, GROUP BY, ORDER BY), sementara nama tabel dan kolom tetap huruf kecil atau snake_case.",
          "Mulai setiap klausa utama (SELECT, FROM, JOIN, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT) pada baris tersendiri.",
          "Beri indentasi satu tingkat untuk kelanjutan logika boolean (AND, OR, ON) di bawah WHERE dan JOIN agar logika filter mudah dipindai.",
          "Gunakan alias tabel yang bermakna (u untuk users, o untuk orders—hindari a, b, c) dan sertakan alias kolom pada join banyak tabel.",
          "Biarkan literal string dan komentar tidak tersentuh—jangan pernah menjalankan find-and-replace membabi buta pada SQL mentah."
        ]
      },
      {
        h2: "Sebelum & Sesudah: Mengapa Format Rapi Menangkap Bug",
        table: {
          headers: ["Query Log Tanpa Format", "Struktur Terformat yang Mudah Dibaca"],
          rows: [
            ["Sulit melihat tanda kurung yang kurang di sekitar OR", "Setiap AND/OR berindentasi pada barisnya sendiri"],
            ["Kondisi JOIN terkubur di tengah baris panjang", "LEFT JOIN dan ON sejajar dengan jelas"],
            ["Diff code review menandai seluruh query berubah", "Diff per baris hanya menyorot filter yang diedit"]
          ]
        }
      },
      {
        h2: "Langkah demi Langkah: Format Query SQL Secara Privat",
        p: [
          "Buka Quicktoolls Pemformat SQL, tempel query Anda dari log aplikasi atau psql, lalu klik Format SQL. Pemformat berbasis lexer ini mempertahankan string bertanda kutip ('a = b'), komentar baris --, komentar blok /* */, serta operator multi-karakter (!=, <>, <=, >=, ::), lalu Anda bisa menyalin hasil atau mengunduh file .sql—semuanya lokal sehingga nama skema tidak pernah keluar dari perangkat Anda."
        ]
      }
    ],
    faq: [
      ["Apakah pemformat SQL ini merusak teks di dalam tanda kutip tunggal?", "Tidak. Alat ini memisahkan token literal string, pengenal berkutip ganda, pengenal berkurung siku, dan komentar SQL sehingga isinya tetap utuh."],
      ["Apakah cast :: PostgreSQL atau operator != akan rusak?", "Tidak. Operator multi-karakter termasuk !=, <>, <=, >=, :=, =>, dan :: tetap dipertahankan dengan rapi."],
      ["Apakah query database saya diunggah ke server?", "Tidak. Pemformatan terjadi lokal di browser sehingga nama tabel dan data sensitif tidak pernah dikirim."],
      ["Apakah alat ini memvalidasi SQL terhadap skema database saya?", "Alat ini memformat sintaks SQL demi keterbacaan; tetap jalankan EXPLAIN atau uji query di database staging untuk memvalidasi skema dan performa."]
    ],
    conclusion: "Jadikan query Anda berikutnya lebih mudah dibaca, di-debug, dan ditinjau. Tempel query mentah ke Quicktoolls Pemformat SQL untuk pemformatan lokal seketika."
  },
  "minify-css-and-html-for-faster-page-loads": {
    title: "Cara Minify CSS dan HTML agar Halaman Web Lebih Cepat",
    meta: "Perkecil ukuran payload CSS dan HTML secara aman—menjaga calc(), .card :hover, <script>, dan spasi inline—untuk meningkatkan Core Web Vitals.",
    intro: "Setiap kilobyte CSS penghambat render memperlambat First Contentful Paint (FCP) dan Largest Contentful Paint (LCP), terutama di jaringan seluler. Melakukan minifikasi CSS dan HTML menghapus komentar, indentasi, dan titik koma berlebih—sering kali memangkas 15–35% ukuran file mentah bahkan sebelum kompresi gzip atau Brotli bekerja.",
    sections: [
      {
        h2: "Yang Dihapus vs. Dipertahankan Saat Minifikasi CSS & HTML yang Aman",
        table: {
          headers: ["Elemen Kode", "Tindakan Saat Minifikasi", "Mengapa Penting"],
          rows: [
            ["/* komentar CSS */ & <!-- komentar HTML -->", "Dihapus (menjaga <!--[if]>)", "Tanpa efek runtime; murni hemat byte"],
            ["Spasi di sekitar { } ; , pada deklarasi CSS", "Dihapus", "Output ringkas tanpa mengubah cascade"],
            ["Spasi sebelum : pada selektor (.card :hover)", "Dipertahankan!", "Menghapusnya mengubah turunan :hover menjadi .card:hover"],
            ["Spasi di dalam calc(100% - 20px)", "Dipertahankan!", "CSS calc() mewajibkan spasi di sekitar + dan -"],
            ["<script>, <style>, <pre>, <textarea>", "Dipertahankan persis", "Mencegah kerusakan sintaks JS atau blok kode"],
            ["Spasi antara <b>Hello</b> <i>world</i>", "Dipertahankan 1 spasi", "Mencegah kata menyatu menjadi Helloworld"]
          ]
        }
      },
      {
        h2: "Langkah demi Langkah: Minify Stylesheet dan Markup Secara Lokal",
        steps: [
          "Buka Quicktoolls Minifier CSS (untuk stylesheet) atau Minifier HTML (untuk cuplikan markup).",
          "Tempel kode sumber Anda lalu klik Minify CSS atau Minify HTML.",
          "Lihat penghematan byte secara tepat (sebelum → sesudah dan persentase pengurangan) di bilah status.",
          "Klik Salin hasil atau Unduh untuk menyimpan file .css atau .html yang telah diminifikasi."
        ]
      },
      {
        h2: "Apakah Minifikasi Masih Perlu Jika Server Sudah Memakai Brotli atau Gzip?",
        p: [
          "Ya. Meskipun Brotli dan Gzip mengompresi spasi berulang dengan baik, minifikasi terlebih dahulu tetap memberi penghematan tambahan 5–15% pada byte yang ditransfer sekaligus mempercepat waktu parsing browser pada CPU ponsel kelas menengah."
        ]
      }
    ],
    faq: [
      ["Apakah Quicktoolls Minifier CSS merusak toggle spasi properti kustom seperti --x: ;?", "Tidak. Minifier berbasis state-machine ini menjaga toggle spasi di antara : dan ; serta string berkutip dan nilai url(...)."],
      ["Apakah Minifier HTML merusak JavaScript inline di dalam tag <script>?", "Tidak. Tag teks mentah (<script>, <style>, <pre>, <code>, dan <textarea>) dipertahankan apa adanya."],
      ["Bolehkah saya mengedit langsung file hasil minifikasi di kemudian hari?", "Tidak disarankan. Simpan selalu file sumber yang rapi di Git dan perlakukan hasil minifikasi sebagai artefak deployment."],
      ["Apakah stylesheet atau templat saya diunggah ke server?", "Tidak. Kedua minifier berjalan sepenuhnya offline di browser Anda."]
    ],
    conclusion: "Pangkas byte berlebih dari stylesheet dan markup Anda secara aman. Coba Quicktoolls Minifier CSS dan Minifier HTML langsung di browser Anda."
  },
  "base64-encoding-explained-for-developers": {
    title: "Penjelasan Base64 Encoding: UTF-8, URL-Safe & Fungsinya",
    meta: "Pahami cara kerja encoding Base64, perbedaan Standar vs. Base64URL untuk JWT dan URL, penanganan UTF-8, serta mengapa Base64 bukan enkripsi.",
    intro: "Base64 muncul di mana-mana dalam pengembangan web: header HTTP Basic Auth, segmen JWT, Kubernetes Secrets, lampiran email (MIME), dan data URI inline. Namun Base64 juga termasuk encoding yang paling sering disalahpahami—terutama terkait teks Unicode dan keamanan.",
    sections: [
      {
        h2: "Apa yang Sebenarnya Dilakukan Base64 (dan Mengapa BUKAN Enkripsi)",
        p: [
          "Base64 menerjemahkan byte biner apa pun menjadi 64 karakter ASCII cetak yang aman (A–Z, a–z, 0–9, +, / ditambah padding =) agar payload biner tidak rusak saat melewati protokol berbasis teks seperti JSON, header HTTP, dan email SMTP.",
          "Base64 tidak memberikan kerahasiaan sama sekali: siapa pun bisa membalikkannya seketika tanpa kunci. Jangan pernah memakai Base64 untuk 'menyembunyikan' kata sandi atau kunci API."
        ]
      },
      {
        h2: "Base64 Standar vs. Base64URL",
        table: {
          headers: ["Varian", "Karakter ke-62 & ke-63", "Padding (=)", "Tempat Penggunaannya"],
          rows: [
            ["Base64 Standar (RFC 4648 §4)", "+ dan /", "Umumnya wajib", "HTTP Basic Auth, email MIME, Data URI, K8s Secrets"],
            ["Base64URL (RFC 4648 §5)", "- dan _", "Sering dihilangkan", "Header & payload JWT, OAuth PKCE, parameter query URL"]
          ]
        }
      },
      {
        h2: "Mengapa btoa() di JavaScript Gagal pada Emoji dan Teks Arab",
        p: [
          "Fungsi btoa() di browser hanya menerima karakter Latin-1 (0–255) dan melempar InvalidCharacterError pada emoji, teks Arab, Hindi, atau CJK. Encoding yang benar mengubah string ke byte UTF-8 lewat TextEncoder terlebih dahulu—hal yang ditangani otomatis oleh Quicktoolls Encode & Decode Base64."
        ]
      },
      {
        h2: "Langkah demi Langkah: Encode atau Decode UTF-8 & Base64URL Secara Lokal",
        steps: [
          "Buka Quicktoolls Encode & Decode Base64 lalu pilih Base64 Standar atau Base64 ramah-URL.",
          "Ketik atau tempel teks UTF-8 (termasuk aksara non-Latin atau JSON) di panel Encode, atau tempel Base64 di panel Decode.",
          "Salin hasil langsung—atau deteksi segera karakter rusak dan urutan byte UTF-8 yang tidak valid."
        ]
      }
    ],
    faq: [
      ["Apakah Base64 membuat teks saya lebih kecil atau terkompresi?", "Tidak. Base64 memperbesar data sekitar 33% karena setiap 3 byte biner menjadi 4 karakter ASCII."],
      ["Mengapa beberapa string Base64 diakhiri dengan = atau ==?", "Karakter = berfungsi sebagai padding blok 4 karakter terakhir ketika panjang byte input bukan kelipatan 3. Base64URL sering meniadakan padding ini."],
      ["Apakah Base64 aman untuk menyimpan kata sandi?", "Jangan pernah. Kata sandi wajib di-hash dengan algoritma lambat bergaram (Argon2id, bcrypt, atau scrypt), bukan disandikan Base64."],
      ["Apakah Quicktoolls mengirim string Base64 saya ke server?", "Tidak. Proses encode dan decode berjalan 100% lokal di browser Anda."]
    ],
    conclusion: "Encode teks UTF-8 atau decode string Base64 dan Base64URL secara rapi tanpa unggah ke server menggunakan Quicktoolls Encode & Decode Base64."
  },
  "seo-url-slug-best-practices-guide": {
    title: "Praktik Terbaik Slug URL SEO: Permalink Rapi & Optimal",
    meta: "Pelajari cara membuat slug URL yang bersih dan mudah dibaca—tanda hubung vs. garis bawah, batas panjang, stop words, dan transliterasi aksen.",
    intro: "Slug URL yang bersih memberi tahu pembaca sekaligus Google tentang isi halaman bahkan sebelum mereka mengeklik. Slug berantakan yang penuh huruf kapital, ID acak, garis bawah, atau judul sepanjang 18 kata tampak kurang meyakinkan di hasil pencarian dan mudah rusak saat dibagikan. Mengikuti beberapa aturan sederhana membuat setiap URL halaman jauh lebih rapi.",
    sections: [
      {
        h2: "7 Aturan Membuat Slug URL SEO Berperforma Tinggi",
        steps: [
          "Gunakan tanda hubung (-), bukan garis bawah (_): Google secara eksplisit merekomendasikan tanda hubung sebagai pemisah kata agar mesin pencari membaca tiap kata dengan benar.",
          "Gunakan huruf kecil dan angka saja: server web berbasis Linux peka huruf besar-kecil, sehingga URL bercampur kapital dapat memicu masalah konten duplikat.",
          "Buat slug singkat (3–6 kata deskriptif, sekitar di bawah 60 karakter) agar tampil utuh pada cuplikan hasil pencarian.",
          "Sertakan topik utama halaman secara alami—jangan menjejalkan kata kunci secara berulang.",
          "Hapus kata pengisi yang tidak perlu ('yang', 'di', 'dan', 'the') bila tidak mengubah makna, sambil menjaga slug tetap enak dibaca.",
          "Transliterasikan huruf beraksen dan karakter khusus (é → e, ß → ss, ø → o) agar URL aman ASCII dan tidak berubah menjadi %C3%A9 saat dibagikan.",
          "Hindari mencantumkan tahun pada slug konten evergreen (pakai /panduan-slug-url-seo/ bukan /panduan-slug-url-seo-2026/) agar Anda bisa memperbarui artikel tanpa redirect 301."
        ]
      },
      {
        h2: "Perbandingan Slug URL yang Baik vs. Buruk",
        table: {
          headers: ["Judul Artikel", "Slug Kurang Baik", "Slug SEO Bersih"],
          rows: [
            ["10 Cara Mempercepat Situs Anda", "/10_Cara_Mempercepat_Situs_Anda_2026/", "/cara-mempercepat-situs/"],
            ["Panduan Café & Straße", "/caf%C3%A9-%26-stra%C3%9Fe/", "/cafe-strasse-guide/"],
            ["Cara Menghitung Cicilan Pinjaman Bulanan", "/post?id=4821", "/hitung-cicilan-pinjaman-bulanan/"]
          ]
        }
      },
      {
        h2: "Langkah demi Langkah: Buat Slug Bersih Secara Otomatis",
        p: [
          "Buka Quicktoolls Generator Slug URL, tempel judul artikel Anda, centang opsi Hapus kata pengisi umum dan Khusus ASCII (transliterasi aksen) bila perlu, atur panjang maksimum (alat akan memotong rapi pada batas kata tanpa memenggal kata di tengah), lalu klik Salin slug."
        ]
      }
    ],
    faq: [
      ["Haruskah saya mengubah slug URL lama yang sudah mendapat peringkat di Google?", "Hindari mengubah URL yang sudah berperingkat kecuali sangat diperlukan. Jika terpaksa mengganti slug, selalu pasang redirect 301 permanen dari URL lama ke URL baru."],
      ["Apakah tanda hubung benar-benar lebih baik daripada garis bawah untuk SEO?", "Ya. Dokumentasi struktur URL Google secara khusus menyarankan tanda hubung (-) ketimbang garis bawah (_) untuk memisahkan kata."],
      ["Haruskah saya menghapus stop words dari semua URL?", "Hanya jika makna slug tetap jelas. Menghapus 'the' pada 'best-coffee-grinders' bagus, tetapi menghapus 'tanpa' pada 'tanda-tangan-pdf-tanpa-cetak' justru merusak artinya."],
      ["Apakah Generator Slug URL mendukung judul non-Inggris?", "Ya. Alat ini mendukung slug Unicode secara bawaan (termasuk Arab dan Devanagari) serta opsi transliterasi ASCII untuk huruf Eropa seperti ß, ø, æ, dan ł."]
    ],
    conclusion: "Ubah judul apa pun menjadi permalink yang bersih dan ramah mesin pencari dalam satu detik dengan Quicktoolls Generator Slug URL."
  },
  "compare-two-text-files-find-differences": {
    title: "Cara Membandingkan Dua Teks Online & Temukan Perbedaan",
    meta: "Bandingkan dua versi kontrak, artikel, atau file konfigurasi baris demi baris—sorot penambahan dan penghapusan secara privat di browser.",
    intro: "Saat klien mengirim kembali kontrak yang 'sedikit direvisi' atau rekan tim mengubah file konfigurasi tanpa pelacakan perubahan, membandingkan kedua versi secara manual hampir pasti melewatkan perubahan angka atau kata kecil. Pemeriksa diff berbasis browser menyorot setiap penambahan dan penghapusan secara instan.",
    sections: [
      {
        h2: "Kapan Perbandingan Teks Baris demi Baris Sangat Membantu",
        p: [
          "Draf hukum dan kontrak lepas: pastikan pihak lain tidak diam-diam mengubah syarat pembayaran, batas tanggung jawab, atau tanggal pengiriman.",
          "Penyuntingan konten & terjemahan: lihat persis kalimat apa yang diringkas editor antara draf 1 dan draf 2.",
          "File konfigurasi & env: bandingkan pengaturan .env atau JSON staging vs. produksi secara lokal tanpa membocorkan rahasia ke situs diff cloud."
        ]
      },
      {
        h2: "Langkah demi Langkah: Jalankan Perbandingan Teks Secara Privat",
        steps: [
          "Buka Quicktoolls Pemeriksa Diff Teks lalu tempel dokumen asli ke Teks asli dan versi revisi ke Teks yang diubah.",
          "Aktifkan opsi tambahan sesuai kebutuhan: Abaikan huruf besar/kecil, Abaikan spasi berlebih (ideal bila hanya indentasi berubah), atau Tampilkan baris berubah saja untuk dokumen panjang.",
          "Klik Bandingkan teks untuk melihat penambahan (+) dan penghapusan (−) berkode warna lengkap dengan nomor baris dan ringkasan jumlah perubahan."
        ]
      },
      {
        h2: "Memilih Opsi Perbandingan yang Tepat",
        table: {
          headers: ["Skenario", "Abaikan Huruf Besar/Kecil", "Abaikan Spasi Berlebih", "Tampilkan Perubahan Saja"],
          rows: [
            ["Tinjauan kontrak / hukum", "Mati", "Mati", "Aktif (untuk dokumen panjang)"],
            ["Kode atau konfigurasi JSON", "Mati", "Opsional", "Aktif"],
            ["Naskah blog / suntingan esai", "Opsional", "Aktif", "Mati (jaga konteks)"]
          ]
        }
      }
    ],
    faq: [
      ["Apakah kontrak pribadi atau file konfigurasi saya diunggah saat dibandingkan?", "Tidak. Algoritma diff berjalan sepenuhnya di dalam tab browser Anda tanpa permintaan jaringan."],
      ["Bisakah saya membandingkan dua dokumen panjang berhalaman-halaman?", "Ya. Aktifkan Tampilkan baris berubah saja agar langsung fokus ke paragraf yang berubah tanpa menggulir bagian yang tetap sama."],
      ["Mengapa semua baris tampak berubah padahal saya hanya mengganti satu kata?", "Periksa apakah salah satu versi memiliki spasi tambahan di akhir baris atau indentasi berbeda—mengaktifkan Abaikan spasi berlebih menyaring perbedaan spasi saja."],
      ["Bisakah saya merapikan teks berantakan terlebih dahulu sebelum membandingkan?", "Ya. Jalankan kedua draf lewat Quicktoolls Pembersih Teks terlebih dahulu jika salah satunya disalin dari PDF."]
    ],
    conclusion: "Jangan lewatkan satu pun suntingan tersembunyi lagi. Tempel kedua versi ke Quicktoolls Pemeriksa Diff Teks untuk menyorot setiap perbedaan secara privat dalam hitungan detik."
  },
  "clean-up-text-copied-from-pdf-or-word": {
    title: "Cara Merapikan Teks Hasil Salinan dari PDF atau Word",
    meta: "Perbaiki pemutusan baris rusak, spasi ganda, tanda kutip melengkung, dan tag HTML sisa saat menyalin teks dari PDF, email, atau Word.",
    intro: "Menyalin paragraf dari PDF hampir selalu meninggalkan hasil berantakan: pemutusan baris keras di tengah kalimat, spasi ganda, tanda kutip pintar yang tidak seragam, hingga baris kosong liar. Memperbaikinya satu per satu dengan Backspace memakan waktu lama—sementara pembersih teks khusus merapikan seluruh halaman dalam sekali klik.",
    sections: [
      {
        h2: "Mengapa Salin-Tempel dari PDF Memutus Setiap Baris",
        p: [
          "Berbeda dari dokumen Word atau HTML yang menyimpan paragraf mengalir, file PDF memosisikan tiap baris teks pada koordinat X/Y tetap di halaman. Saat Anda menyalin teks dari penampil PDF, sistem menyisipkan baris baru di akhir setiap baris visual—mengubah satu paragraf menjadi 12 potongan terputus."
        ]
      },
      {
        h2: "Masalah Salin-Tempel Umum dan Cara Memperbaikinya",
        table: {
          headers: ["Masalah", "Asalnya", "Opsi Pembersih Teks Quicktoolls"],
          rows: [
            ["Pemutusan baris di tengah kalimat", "Penampil PDF & email teks biasa", "Gabungkan baris terpotong"],
            ["Spasi ganda atau rangkap tiga", "Kolom PDF rata kiri-kanan & OCR", "Ringkas spasi berulang + Pangkas tiap baris"],
            ["Tanda kutip melengkung (“ ” ‘ ’) merusak kode/CSV", "Microsoft Word & Google Docs", "Luruskan tanda kutip melengkung"],
            ["Tag <span> atau <p> tersisa", "Halaman web & editor rich-text", "Hapus tag HTML"]
          ]
        }
      },
      {
        h2: "Langkah demi Langkah: Bersihkan Teks Berantakan dalam Sekejap",
        steps: [
          "Buka Quicktoolls Pembersih Teks lalu tempel teks berantakan Anda ke kotak bagian atas.",
          "Aktifkan aturan pembersihan yang dibutuhkan (Pangkas tiap baris dan Ringkas spasi berulang aktif secara default; tambahkan Gabungkan baris terpotong untuk teks PDF atau Luruskan tanda kutip untuk kode).",
          "Lihat hasil teks bersih yang diperbarui secara langsung di kotak keluaran, lalu klik Salin."
        ]
      }
    ],
    faq: [
      ["Apakah Gabungkan baris terpotong akan menyatukan paragraf yang terpisah?", "Baris kosong antarparagraf tetap berfungsi sebagai batas paragraf; hanya pemutusan tunggal di dalam satu paragraf yang digabungkan menjadi kalimat mengalir."],
      ["Mengapa tanda kutip melengkung memicu error di JSON, SQL, atau CSV?", "Bahasa pemrograman dan parser mengharapkan tanda kutip ASCII lurus (\" dan '), bukan tanda kutip tipografi (“ dan ”) yang disisipkan otomatis oleh Word."],
      ["Bisakah saya juga menghapus baris duplikat atau mengurutkan daftar?", "Ya. Buka Quicktoolls Alat Baris (Line Tools) untuk mengurutkan abjad, menghapus duplikat, atau menambah awalan/akhiran."],
      ["Apakah teks yang saya tempel disimpan atau diunggah?", "Tidak. Pembersihan berjalan secara lokal di JavaScript dalam browser Anda."]
    ],
    conclusion: "Berhenti memperbaiki pemutusan baris PDF secara manual. Tempel teks Anda ke Quicktoolls Pembersih Teks dan salin naskah rapi siap pakai dalam hitungan detik."
  },
  "how-compound-interest-works-with-examples": {
    title: "Cara Kerja Bunga Majemuk: Rumus, Contoh & Tabel Tumbuh",
    meta: "Lihat bagaimana bunga majemuk menumbuhkan tabungan dan investasi dari waktu ke waktu dengan contoh nyata, tabel pertumbuhan, dan kalkulator gratis.",
    intro: "Bunga majemuk (compound interest) adalah bunga yang diperoleh bukan hanya dari setoran awal Anda, melainkan juga dari bunga yang sudah terkumpul sebelumnya. Selama 5, 10, atau 30 tahun—baik di tabungan berbunga tinggi, dana pensiun, maupun reksa dana indeks—efek bola salju tersebut mengubah setoran bulanan rutin menjadi aset yang signifikan.",
    sections: [
      {
        h2: "Penjelasan Sederhana Rumus Bunga Majemuk",
        p: [
          "Untuk dana awal tunggal tanpa setoran berkala, rumusnya adalah A = P × (1 + r / n)^(n × t), di mana P adalah pokok awal, r adalah suku bunga tahunan dalam desimal (misalnya 0,07 untuk 7%), n adalah frekuensi pemajemukan per tahun (12 untuk bulanan, 1 untuk tahunan), dan t adalah jumlah tahun.",
          "Jika Anda juga menambahkan setoran bulanan rutin, setiap setoran baru ikut berbunga majemuk sesuai jadwalnya—itulah sebabnya memulai 5 tahun lebih awal memberi selisih hasil yang sangat besar."
        ]
      },
      {
        h2: "Contoh Nyata: Awal $5.000 + $250/Bulan pada Imbal Hasil 7%/Tahun (Bulanan)",
        table: {
          headers: ["Jangka Waktu", "Total Disetorkan", "Bunga Diperoleh", "Saldo Akhir"],
          rows: [
            ["5 tahun", "$20,000", "$4,987", "$24,987"],
            ["10 tahun", "$35,000", "$18,319", "$53,319"],
            ["20 tahun", "$65,000", "$85,427", "$150,427"],
            ["30 tahun", "$95,000", "$250,552", "$345,552"]
          ]
        }
      },
      {
        h2: "Langkah demi Langkah: Simulasikan Rencana Tabungan atau Investasi Anda",
        steps: [
          "Buka Quicktoolls Kalkulator Bunga Majemuk lalu masukkan Jumlah awal dan Setoran bulanan Anda.",
          "Masukkan perkiraan Suku bunga tahunan (%) dan Jangka waktu dalam tahun.",
          "Pilih Frekuensi pemajemukan (Bulanan, Kuartalan, Harian, atau Tahunan) untuk membandingkan total akhir serta porsi modal dibanding pertumbuhan bunga majemuk."
        ]
      }
    ],
    faq: [
      ["Seberapa besar perbedaan pemajemukan bulanan vs. tahunan?", "Pada bunga 7% selama 20 tahun untuk $10.000, pemajemukan tahunan tumbuh menjadi $38.697 sedangkan bulanan menjadi $40.387—keunggulan $1.690 berkat pemajemukan lebih sering."],
      ["Apa itu Aturan 72 (Rule of 72)?", "Bagi 72 dengan suku bunga tahunan Anda untuk memperkirakan berapa tahun uang Anda akan berlipat ganda—pada 7%, dana berlipat ganda sekitar setiap 10,3 tahun."],
      ["Apakah kalkulator ini memperhitungkan inflasi atau pajak?", "Kalkulator ini menghitung pertumbuhan nominal; untuk memperkirakan daya beli riil setelah inflasi, kurangi perkiraan inflasi (misalnya 2,5–3%) dari tingkat imbal hasil tahunan Anda."],
      ["Apakah angka keuangan saya disimpan atau dikirim ke server?", "Tidak. Semua perhitungan dijalankan secara privat di browser Anda."]
    ],
    conclusion: "Uji berbagai skenario setoran bulanan dan tingkat bunga sekarang juga di alat gratis Quicktoolls Kalkulator Bunga Majemuk."
  },
  "how-to-calculate-loan-monthly-payments": {
    title: "Cara Menghitung Cicilan Pinjaman Bulanan & Total Bunga",
    meta: "Pahami pengaruh APR, tenor pinjaman, dan amortisasi terhadap cicilan bulanan kredit mobil, pinjaman pribadi, dan KPR lengkap dengan contoh.",
    intro: "Sebelum menandatangani kredit kendaraan, pinjaman pribadi, atau KPR, melihat nominal cicilan bulanan saja bisa menyesatkan. Memperpanjang tenor dari 3 tahun menjadi 6 tahun memang menurunkan tagihan bulanan—tetapi bisa melipatgandakan total bunga yang Anda bayar. Menghitung cicilan sekaligus total bunga sejak awal melindungi anggaran Anda.",
    sections: [
      {
        h2: "Cara Kerja Amortisasi Pinjaman Bunga Tetap",
        p: [
          "Pada pinjaman amortisasi bunga tetap, cicilan bulanan Anda selalu sama tiap bulan, dihitung dengan rumus M = P × [r(1 + r)^n] / [(1 + r)^n − 1], di mana P adalah pokok pinjaman, r adalah suku bunga bulanan (APR tahunan ÷ 12), dan n adalah jumlah total bulan cicilan.",
          "Pada bulan-bulan awal, porsi terbesar cicilan digunakan untuk membayar bunga; seiring menyusutnya saldo, porsi yang mengurangi pokok pinjaman terus membesar."
        ]
      },
      {
        h2: "Contoh Nyata: Kredit Mobil $25.000 pada 6,5% APR Berdasarkan Tenor",
        table: {
          headers: ["Tenor Pinjaman", "Cicilan Bulanan", "Total Bunga Dibayar", "Total Biaya"],
          rows: [
            ["36 bulan (3 thn)", "$766.23", "$2,584", "$27,584"],
            ["48 bulan (4 thn)", "$592.87", "$3,458", "$28,458"],
            ["60 bulan (5 thn)", "$489.15", "$4,349", "$29,349"],
            ["72 bulan (6 thn)", "$420.25", "$5,258", "$30,258"]
          ]
        }
      },
      {
        h2: "Langkah demi Langkah: Bandingkan Penawaran Pinjaman dalam Sekejap",
        steps: [
          "Buka Quicktoolls Kalkulator Pinjaman lalu masukkan Jumlah pinjaman, Suku bunga tahunan (APR %), dan Tenor dalam tahun.",
          "Bandingkan Cicilan bulanan, Total bunga, dan Total pembayaran pada dua atau tiga pilihan tenor.",
          "Uji selisih APR 0,5% atau 1% lebih rendah untuk melihat berapa banyak penghematan jika Anda membandingkan beberapa bank atau lembaga kredit."
        ]
      }
    ],
    faq: [
      ["Bagaimana jika suku bunga pinjaman adalah 0%?", "Pada APR 0% (seperti cicilan promo), cicilan bulanan Anda hanyalah pokok pinjaman dibagi jumlah bulan tanpa bunga sama sekali."],
      ["Apa perbedaan antara suku bunga biasa dan APR?", "Suku bunga adalah biaya dasar meminjam pokok; APR (Annual Percentage Rate) mencakup biaya provisi atau administrasi, sehingga APR lebih akurat untuk membandingkan pemberi pinjaman."],
      ["Apakah perhitungan cicilan KPR sudah mencakup pajak properti dan asuransi?", "Kalkulator pinjaman standar menghitung Pokok & Bunga (P&I); jangan lupa menambahkan pajak properti, asuransi rumah, dan iuran lingkungan ke anggaran bulanan Anda."],
      ["Apakah data pinjaman saya disimpan di server?", "Tidak. Semuanya dihitung secara lokal di browser Anda."]
    ],
    conclusion: "Bandingkan cicilan bulanan dan total bunga sebelum memilih pemberi pinjaman. Hitung angka Anda secara tepat di Quicktoolls Kalkulator Pinjaman."
  },
  "how-to-calculate-percentage-increase-and-discount": {
    title: "Cara Menghitung Persentase Kenaikan, Penurunan & Diskon",
    meta: "Rumus cepat dan contoh nyata untuk perubahan persentase, diskon bertingkat, pajak penjualan, dan markup vs. margin—plus kalkulator gratis.",
    intro: "Hitungan persentase sering menjebak banyak orang—bukan karena aritmetikanya sulit, melainkan karena nilai dasarnya berubah. Kenaikan harga 25% yang diikuti diskon 25% TIDAK kembali ke harga semula, dan diskon 20% plus tambahan 10% adalah diskon 28%, bukan 30%.",
    sections: [
      {
        h2: "4 Rumus Persentase Sehari-hari yang Paling Berguna",
        table: {
          headers: ["Pertanyaan", "Rumus", "Contoh Hitungan"],
          rows: [
            ["Berapa X% dari Y?", "(X ÷ 100) × Y", "15% dari $240 = $36"],
            ["X adalah berapa % dari Y?", "(X ÷ Y) × 100", "45 adalah 22,5% dari 200"],
            ["Persentase kenaikan / penurunan", "((Baru − Lama) ÷ Lama) × 100", "$80 → $100 = kenaikan +25%"],
            ["Harga setelah diskon D%", "Harga Awal × (1 − D ÷ 100)", "$120 diskon 20% = $96"]
          ]
        }
      },
      {
        h2: "Mengapa +25% Diikuti −25% Hasilnya Lebih Rendah dari Semula",
        p: [
          "Mulai dari $100. Kenaikan 25% membawanya ke $125. Sekarang kurangi 25% dari $125: 25% dari $125 adalah $31,25, sehingga tersisa $93,75—bukan $100. Karena penurunan diterapkan pada dasar yang lebih besar, kenaikan dan penurunan persentase tidak pernah simetris."
        ]
      },
      {
        h2: "Markup vs. Margin Keuntungan (Untuk Pemilik Bisnis)",
        p: [
          "Jika modal produk $60 dan dijual $100, laba Anda adalah $40. Markup atas modal adalah $40 ÷ $60 = 66,7%, sedangkan margin keuntungan atas omzet adalah $40 ÷ $100 = 40%. Tertukar antara keduanya adalah salah satu penyebab tercepat salah menetapkan harga jual."
        ]
      }
    ],
    faq: [
      ["Bagaimana cara kerja diskon bertingkat (seperti diskon 20% + ekstra 10%)?", "Kalikan sisa persentasenya: 0,80 × 0,90 = 0,72, yang berarti total diskonnya 28%—bukan 30%."],
      ["Bagaimana cara mencari harga asli sebelum diskon?", "Bagi harga diskon dengan (1 − persentase diskon). Jika barang berharga $80 setelah diskon 20%, harga aslinya adalah $80 ÷ 0,80 = $100."],
      ["Bisakah saya menghitung pajak penjualan dan tip juga?", "Ya. Quicktoolls juga menyediakan alat khusus Kalkulator Diskon, Kalkulator Pajak Penjualan, dan Kalkulator Tip."],
      ["Apakah kalkulator ini menangani perubahan persentase negatif?", "Ya. Masukkan nilai lama dan baru apa pun untuk melihat kenaikan positif maupun penurunan negatif secara tepat."]
    ],
    conclusion: "Periksa perubahan persentase, markup, atau diskon apa pun dalam hitungan detik tanpa ragu dengan rumusnya—buka Quicktoolls Kalkulator Persentase."
  },
  "mean-median-mode-and-standard-deviation-explained": {
    title: "Penjelasan Mean, Median, Modus & Standar Deviasi",
    meta: "Pahami kapan memakai mean vs. median, standar deviasi sampel vs. populasi, serta deteksi outlier IQR lengkap dengan contoh hitungan.",
    intro: "Mengatakan 'rata-rata gaji di sini $95.000' bisa sangat menyesatkan jika satu eksekutif berpenghasilan $1,2 juta sementara sepuluh karyawan berpenghasilan $55.000. Memahami kapan harus memakai median alih-alih mean—serta perbedaan standar deviasi sampel dan populasi—mengubah angka mentah menjadi wawasan yang akurat.",
    sections: [
      {
        h2: "Mean vs. Median vs. Modus: Ukuran Pemusatan Mana yang Tepat?",
        table: {
          headers: ["Metrik", "Cara Menghitung", "Paling Tepat Digunakan Saat"],
          rows: [
            ["Mean (Rata-rata)", "Jumlah semua nilai ÷ banyaknya data", "Data cukup simetris tanpa outlier ekstrem"],
            ["Median (Nilai Tengah)", "Nilai tengah setelah diurutkan", "Data miring dengan outlier (gaji, harga rumah, waktu respons)"],
            ["Modus (Mode)", "Nilai yang paling sering muncul", "Data kategorikal atau diskrit (ukuran sepatu, rating survei)"]
          ]
        }
      },
      {
        h2: "Standar Deviasi Sampel (N − 1) vs. Populasi (N)",
        p: [
          "Standar deviasi mengukur seberapa rapat data berkumpul di sekitar rata-rata. Gunakan Standar Deviasi Populasi (dibagi N) hanya ketika Anda mengukur seluruh anggota populasi (misalnya seluruh 25 siswa di satu kelas).",
          "Gunakan Standar Deviasi Sampel (dibagi N − 1, dikenal sebagai koreksi Bessel) setiap kali data Anda adalah sampel dari populasi lebih besar (misalnya 100 pelanggan yang disurvei). Perlu dicatat bahwa SD Sampel tidak terdefinisi (—) bila hanya ada 1 titik data."
        ]
      },
      {
        h2: "Mendeteksi Outlier dengan Batas 1,5 × IQR",
        p: [
          "Rentang Interkuartil (IQR = Q3 − Q1) mencakup 50% data bagian tengah. Pengamatan apa pun di bawah Q1 − 1,5 × IQR atau di atas Q3 + 1,5 × IQR ditandai sebagai outlier statistik yang layak diperiksa apakah salah ketik atau anomali."
        ]
      }
    ],
    faq: [
      ["Mengapa Quicktoolls menampilkan '—' untuk varians sampel saat saya hanya memasukkan 1 angka?", "Varians sampel membagi dengan (N − 1); saat N = 1 berarti membagi dengan nol, sehingga hasil yang benar secara matematis adalah tidak terdefinisi (—), bukan 0."],
      ["Bisakah suatu kumpulan data tidak punya modus atau punya lebih dari satu modus?", "Ya. Jika semua nilai muncul dengan frekuensi sama, tidak ada modus; jika dua nilai seri di frekuensi tertinggi, datanya bersifat bimodal."],
      ["Bagaimana cara memisahkan angka saat menempel ke Kalkulator Statistik?", "Koma, spasi, titik koma, dan baris baru semuanya didukung—Anda bisa menempel langsung dari kolom Excel atau Google Sheets."],
      ["Apakah data saya diunggah untuk dihitung?", "Tidak. Semua statistik dihitung secara lokal di browser Anda."]
    ],
    conclusion: "Tempel kolom angka apa pun ke Quicktoolls Kalkulator Statistik untuk langsung mendapatkan mean, median, modus, kuartil, batas outlier IQR, serta standar deviasi sampel dan populasi."
  },
  "convert-csv-to-json-for-apis-and-apps": {
    title: "Cara Ubah CSV ke JSON dengan Rapi untuk API & Aplikasi",
    meta: "Konversi file CSV spreadsheet (pemisah koma, titik koma, atau tab) menjadi array JSON valid secara lokal tanpa merusak koma di dalam tanda kutip.",
    intro: "Spreadsheet sangat nyaman untuk mengelola katalog produk, daftar pelanggan, dan tabel terjemahan, tetapi aplikasi web dan REST API berkomunikasi dengan JSON. Skrip pemisah koma sederhana langsung rusak begitu deskripsi produk mengandung koma, tanda kutip, atau pemisah titik koma ala Eropa. Berikut cara mengubah CSV ke JSON secara andal.",
    sections: [
      {
        h2: "Mengapa Parsing CSV Sederhana Gagal pada Spreadsheet Nyata",
        p: [
          "File CSV berstandar RFC 4180 mengizinkan koma bahkan baris baru di dalam kolom berkutip (seperti \"Austin, TX\"), tanda kutip ganda ter-escape (\"\"), dan pemisah beragam—Excel di Jerman, Prancis, serta Spanyol sering mengekspor titik koma (;) alih-alih koma (,).",
          "Quicktoolls Konverter CSV ↔ JSON mendeteksi pemisah otomatis dengan pemahaman tanda kutip lintas baris sehingga string berkutip terurai aman tanpa menggeser kolom."
        ]
      },
      {
        h2: "Perbandingan Struktur CSV vs. JSON",
        table: {
          headers: ["Aspek", "CSV (Tabular)", "JSON (Array of Objects)"],
          rows: [
            ["Cocok untuk", "Excel, Google Sheets, ekspor massal", "API, aplikasi JavaScript/Python, NoSQL"],
            ["Header kolom", "Baris pertama teks", "Key diulang pada setiap objek JSON"],
            ["Data bersarang (nested)", "Tidak didukung secara native", "Mendukung objek & array bersarang"],
            ["Keamanan rumus", "Sel berawalan = bisa memicu eksekusi rumus spreadsheet", "String data biasa, tanpa eksekusi rumus"]
          ]
        }
      },
      {
        h2: "Langkah demi Langkah: Konversi CSV ke JSON (atau JSON ke CSV)",
        steps: [
          "Buka Quicktoolls Konverter CSV ↔ JSON lalu tempel data CSV atau jatuhkan file .csv Anda (diproses lokal).",
          "Klik CSV → JSON untuk menghasilkan array objek JSON yang terformat rapi dengan key dari baris header Anda.",
          "Ingin arah sebaliknya? Tempel array objek JSON lalu klik JSON → CSV—pengekspor secara aman mengutip koma dan melindungi rumus spreadsheet sambil membiarkan angka negatif seperti -42 tetap utuh.",
          "Klik Salin atau Unduh untuk menyimpan file .json atau .csv Anda."
        ]
      }
    ],
    faq: [
      ["Apakah CSV ke JSON mendukung ekspor Excel berpemisah titik koma?", "Ya. Parser mendeteksi pemisah koma, titik koma, dan tab secara otomatis sambil tetap menghormati kolom berkutip."],
      ["Bisakah saya memeriksa tabel CSV besar sebelum mengonversinya?", "Ya. Buka Quicktoolls Penampil CSV untuk mencari, menyaring, dan memeriksa kolom dalam tabel browser yang dapat diurutkan terlebih dahulu."],
      ["Bagaimana jika JSON saya berisi array objek bersarang?", "Saat mengonversi JSON ke CSV, nilai bersarang diserialisasi dengan rapi agar tidak ada data yang hilang diam-diam."],
      ["Apakah data spreadsheet saya diunggah ke server?", "Tidak. Konversi berjalan 100% lokal di browser sehingga daftar pelanggan dan harga Anda tetap privat."]
    ],
    conclusion: "Ubah spreadsheet menjadi JSON valid siap pakai untuk API—atau ekspor respons JSON kembali ke Excel—secara privat dengan Quicktoolls Konverter CSV ↔ JSON."
  },
  "wcag-color-contrast-ratios-explained": {
    title: "Penjelasan Rasio Kontras Warna WCAG (Panduan AA & AAA)",
    meta: "Penuhi standar kontras warna WCAG 2.1 & 2.2 AA (4.5:1) dan AAA (7:1) untuk website mudah dibaca, kepatuhan aksesibilitas, dan mode gelap.",
    intro: "Teks abu-abu muda di atas latar putih mungkin terlihat minimalis di monitor studio terkalibrasi, tetapi di layar ponsel di bawah sinar matahari—atau bagi ratusan juta orang dengan penglihatan rendah atau buta warna—teks itu sulit terbaca. Memenuhi rasio kontras WCAG meningkatkan aksesibilitas sekaligus tingkat konversi.",
    sections: [
      {
        h2: "Ambang Batas Kontras WCAG 2.1 / 2.2 Sekilas",
        table: {
          headers: ["Jenis Konten", "WCAG AA (Target Standar Hukum)", "WCAG AAA (Ditingkatkan)"],
          rows: [
            ["Teks isi normal (< 18 pt / < 24 px)", "4.5 : 1", "7.0 : 1"],
            ["Teks besar (≥ 18 pt / 24 px, atau tebal ≥ 14 pt / 18.66 px)", "3.0 : 1", "4.5 : 1"],
            ["Komponen UI, garis tepi & ikon (SC 1.4.11)", "3.0 : 1", "3.0 : 1"]
          ]
        }
      },
      {
        h2: "Mengapa WCAG AA (4.5:1) Penting Secara Global",
        p: [
          "WCAG 2.1 Level AA adalah tolok ukur yang dirujuk oleh ADA & Section 508 di AS, European Accessibility Act (EAA), aturan sektor publik UK Equality Act, AODA Kanada, dan DDA Australia.",
          "Quicktoolls Pemeriksa Kontras menggunakan ambang linearisasi luminansi relatif sRGB WCAG 2.1/2.2 yang persis (0.04045) sehingga status lulus/gagal sesuai dengan audit aksesibilitas resmi."
        ]
      },
      {
        h2: "Langkah demi Langkah: Periksa dan Perbaiki Pasangan Warna Merek",
        steps: [
          "Buka Quicktoolls Pemeriksa Kontras Warna lalu masukkan kode HEX Teks dan HEX Latar Belakang (atau pakai pemilih warna / tombol Tukar).",
          "Periksa rasio kontras langsung (dari 1:1 hingga 21:1) beserta empat lencana AA/AAA untuk teks normal dan teks besar.",
          "Jika warna merek gagal AA di atas putih (misalnya tombol oranye terang atau sian muda dengan teks putih), gelapkan warna tombol sedikit atau ganti teks tombol ke #111827 hingga rasionya melewati 4.5:1."
        ]
      }
    ],
    faq: [
      ["Berapa rasio kontras warna tertinggi yang mungkin dicapai?", "Hitam murni (#000000) di atas putih murni (#FFFFFF) memiliki rasio kontras maksimum sebesar 21:1."],
      ["Apakah logo merek atau tombol nonaktif harus memenuhi kontras 4.5:1?", "Berdasarkan WCAG 2.1 SC 1.4.3, teks murni dekoratif, kontrol nonaktif, dan logotype merek dikecualikan—namun menjaga status interaktif tetap jelas tetap memperbagus UX."],
      ["Apakah mode gelap (dark mode) juga harus memenuhi kontras 4.5:1?", "Ya. Periksa teks sekunder redup dan label placeholder di mode gelap—abu-abu gelap di atas latar slate gelap sering jatuh di bawah 3:1."],
      ["Bisakah saya membuat palet aksesibel lengkap dari satu warna merek?", "Ya. Gunakan Quicktoolls Generator Palet Warna bersama Pemeriksa Kontras untuk menguji variasi tint dan shade."]
    ],
    conclusion: "Verifikasi setiap pasangan warna teks, tombol, dan mode gelap dalam hitungan detik dengan Quicktoolls Pemeriksa Kontras Warna."
  },
  "css-gradients-and-box-shadows-design-guide": {
    title: "Panduan Praktis CSS Gradient & Box-Shadow Modern",
    meta: "Buat CSS gradient linear, radial, dan conic yang mulus serta box-shadow kartu lembut dan realistis tanpa warna keruh atau file gambar berat.",
    intro: "CSS gradient yang dirancang cermat dan box-shadow yang halus memberi kedalaman serta hierarki pada antarmuka web tanpa menambah satu pun permintaan gambar. Perbedaan antara bayangan kaku ala 2010 dan UI modern yang tajam terletak pada sudut, opasitas, spread negatif, dan harmoni warna.",
    sections: [
      {
        h2: "3 Rahasia CSS Gradient yang Mulus dan Tidak Keruh",
        p: [
          "1. Jaga jarak rona dalam rentang 30–60 derajat di roda warna (misalnya indigo #4f46e5 ke sian #06b6d4): melompat lurus melintasi warna komplementer (merah ke hijau) akan melewati zona abu-abu keruh di tengah.",
          "2. Gunakan linear-gradient 135deg untuk pencahayaan alami dari kiri atas pada kartu hero dan tombol.",
          "3. Coba conic-gradient untuk cincin melingkar halus, indikator progres, dan garis tepi aksen."
        ]
      },
      {
        h2: "Resep Box-Shadow untuk Kartu UI Modern",
        table: {
          headers: ["Gaya", "Offset / Blur / Spread", "Opasitas", "Cocok Untuk"],
          rows: [
            ["Kartu mengambang lembut", "0px 10px 15px -3px", "10–20%", "Kartu konten, paket harga"],
            ["Modal / popover melayang", "0px 20px 35px -8px", "20–28%", "Dialog, menu dropdown"],
            ["Offset keras neo-brutalis", "8px 8px 0px 0px", "100%", "Lencana editorial mencolok & CTA"],
            ["Fokus input inset", "inset 0px 2px 6px 0px", "12–18%", "Tombol tertekan & kolom input"]
          ]
        }
      },
      {
        h2: "Langkah demi Langkah: Rancang dan Salin CSS Murni Secara Visual",
        steps: [
          "Buka Quicktoolls Generator CSS Gradient, pilih Linear, Radial, atau Conic, tambahkan hingga 5 titik warna, geser posisinya, lalu salin aturan CSS background yang siap tempel.",
          "Buka Quicktoolls Generator CSS Box Shadow untuk mengatur offset X/Y, blur, spread, warna, dan opasitas—atau mulai dari preset Kartu lembut / Offset keras—lalu salin aturan box-shadow.",
          "Selalu uji kontras teks di atas titik warna paling terang dan paling gelap gradient Anda menggunakan Pemeriksa Kontras Warna."
        ]
      }
    ],
    faq: [
      ["Mengapa spread negatif (seperti -3px) membuat bayangan kartu tampak lebih bersih?", "Spread negatif ringan menarik bayangan sedikit ke dalam dari sisi kiri dan kanan, meniru cahaya alami dari atas alih-alih menciptakan halo kabur di keempat sisi."],
      ["Apakah CSS gradient memengaruhi performa halaman?", "Tidak. CSS gradient dirender langsung oleh compositor browser tanpa mengunduh file gambar."],
      ["Bagaimana tampilan box-shadow yang baik di mode gelap?", "Pada permukaan gelap, padukan bayangan halus lebih pekat dengan garis tepi terang 1px tipis (misalnya rgba(255,255,255,0.08)) agar batas kartu tetap tegas."],
      ["Bisakah saya meminifikasi CSS akhir setelah menyalinnya?", "Ya. Tempel stylesheet Anda ke Quicktoolls Minifier CSS untuk menghapus komentar dan spasi berlebih sebelum rilis."]
    ],
    conclusion: "Rancang gradient tajam dan bayangan berlapis secara interaktif tanpa menebak nilai piksel—coba Quicktoolls Generator CSS Gradient dan Generator CSS Box Shadow."
  },
  "calculate-business-days-between-dates-excluding-holidays": {
    title: "Cara Menghitung Hari Kerja Antara Dua Tanggal & Libur",
    meta: "Hitung hari kerja antara dua tanggal dengan mengecualikan akhir pekan Sabtu–Minggu atau Jumat–Sabtu serta daftar hari libur nasional kustom.",
    intro: "Saat kontrak mencantumkan 'pengiriman dalam 15 hari kerja' atau tim HR menghitung cuti tahunan di sekitar hari libur nasional, menghitung manual di kalender dinding sangat rawan keliru—terutama saat melewati akhir bulan, tahun kabisat, dan jadwal akhir pekan yang berbeda antarnegara.",
    sections: [
      {
        h2: "Tanggal Akhir Inklusif vs. Eksklusif (Hindari Selisih 1 Hari)",
        p: [
          "Kesalahan penjadwalan paling umum adalah lupa memastikan apakah tanggal akhir ikut dihitung. Misalnya, Senin ke Jumat adalah 4 hari kerja berlalu (eksklusif—dipakai untuk estimasi pengiriman seperti 'tiba dalam 4 hari kerja'), tetapi 5 hari kerja penuh (inklusif—dipakai untuk cuti karyawan dan kapasitas sprint).",
          "Quicktoolls Kalkulator Hari Kerja menyediakan kotak centang 'Hitung tanggal akhir juga' secara eksplisit sehingga tim HR maupun logistik sama-sama mendapat angka tepat."
        ]
      },
      {
        h2: "Jadwal Akhir Pekan Standar di Berbagai Wilayah Dunia",
        table: {
          headers: ["Wilayah", "Akhir Pekan Standar", "Hari Kerja"],
          rows: [
            ["Indonesia, AS, Inggris, Kanada, Australia, UE, UEA", "Sabtu & Minggu", "Senin – Jumat (5 hari)"],
            ["Arab Saudi, Mesir, Qatar, Kuwait, Yordania", "Jumat & Sabtu", "Minggu – Kamis (5 hari)"],
            ["Sebagian India & operasional ritel", "Minggu saja", "Senin – Sabtu (6 hari)"]
          ]
        }
      },
      {
        h2: "Langkah demi Langkah: Hitung Hari Kerja Tanpa Hari Libur",
        steps: [
          "Buka Quicktoolls Kalkulator Hari Kerja lalu pilih Tanggal mulai dan Tanggal akhir.",
          "Pilih aturan Akhir pekan yang sesuai (Sabtu & Minggu, Jumat & Sabtu, atau Minggu saja) dan centang 'Hitung tanggal akhir juga' bila menghitung total hari kerja.",
          "Tempel daftar hari libur nasional atau cuti bersama (satu tanggal YYYY-MM-DD per baris) ke kolom Hari libur yang dikecualikan—tanggal tidak valid akan otomatis ditandai, bukan diabaikan diam-diam.",
          "Periksa rincian hari kerja, hari kalender, hari akhir pekan, dan hari libur yang dikecualikan, lalu klik Salin hasil."
        ]
      }
    ],
    faq: [
      ["Bagaimana jika hari libur nasional jatuh pada akhir pekan?", "Kalkulator menghitung hari akhir pekan terlebih dahulu sehingga hari libur yang jatuh pada Sabtu atau Minggu tidak akan dikurangi dua kali dari total hari kerja Anda."],
      ["Apakah Daylight Saving Time memengaruhi hitungan hari kerja?", "Tidak. Semua aritmetika tanggal dijalankan dalam hari kalender UTC sehingga perubahan jam musiman tidak pernah memicu selisih satu hari."],
      ["Apa yang terjadi jika saya memasukkan tanggal akhir lebih awal dari tanggal mulai?", "Quicktoolls otomatis menghitung rentang absolut di antara kedua tanggal dan memberi catatan bahwa urutan tanggal terbalik."],
      ["Bisakah saya juga menghitung mundur menuju tenggat waktu dalam hari, jam, dan menit?", "Ya. Gunakan Quicktoolls Hitung Mundur Tanggal untuk hitungan mundur langsung ke peluncuran atau acara apa pun."]
    ],
    conclusion: "Hitung jadwal proyek, tenggat SLA, dan sisa cuti secara akurat dalam hitungan detik dengan Quicktoolls Kalkulator Hari Kerja."
  },
  "how-to-create-unbreakable-passwords-and-passphrases": {
    title: "Cara Membuat Kata Sandi Kuat (Panjang vs. Kerumitan)",
    meta: "Pelajari mengapa panjang kata sandi mengalahkan simbol rumit, cara kerja entropi dan waktu bobol, serta cara membuat sandi aman secara lokal.",
    intro: "Selama puluhan tahun, situs web memaksa pengguna membuat kata sandi pendek dan rumit seperti P@ssw0rd!—yang sulit diingat manusia tetapi bisa dibobol GPU modern dalam hitungan detik. Pedoman keamanan siber NIST terbaru membalik saran lama tersebut: panjang dan keacakan sejati selalu mengalahkan substitusi karakter yang rumit.",
    sections: [
      {
        h2: "Mengapa Panjang Mengalahkan Kerumitan (Matematika Entropi)",
        p: [
          "Kekuatan kata sandi diukur dalam bit entropi: Entropi = Panjang × log₂(Jumlah Karakter Tersedia). Menambah 4 karakter acak ekstra meningkatkan jumlah tebakan yang dibutuhkan penyerang secara eksponensial—jauh lebih efektif daripada mengganti 'a' dengan '@'.",
          "Perangkat GPU offline modern dapat menguji lebih dari 10 miliar tebakan hash lemah per detik, sedangkan login online yang dibatasi hanya mengizinkan sekitar 100 tebakan per jam. Entropi tinggi melindungi akun Anda bahkan jika basis data kata sandi suatu situs bocor."
        ]
      },
      {
        h2: "Panjang Kata Sandi & Perkiraan Waktu Bobol Offline (10M Tebakan/Detik)",
        table: {
          headers: ["Gaya Kata Sandi", "Contoh Panjang", "Perkiraan Entropi", "Waktu Brute-Force Offline"],
          rows: [
            ["Kata umum + angka (mis. Summer2026!)", "11 karakter", "< 30 bit (kamus)", "Hitungan detik hingga menit"],
            ["Acak 8 karakter (campuran + simbol)", "8 karakter", "~52 bit", "Beberapa hari"],
            ["Acak 14 karakter (campuran + simbol)", "14 karakter", "~91 bit", "Miliaran tahun"],
            ["Acak 16–20 karakter (password manager)", "16–20 karakter", "105–131 bit", "Praktis mustahil dibobol"]
          ]
        }
      },
      {
        h2: "Langkah demi Langkah: Buat dan Uji Kata Sandi Secara Privat",
        steps: [
          "Buka Quicktoolls Generator Kata Sandi, yang memakai API kriptografi browser crypto.getRandomValues()—bukan Math.random() yang mudah ditebak.",
          "Atur panjang minimal 16 karakter dengan huruf besar, huruf kecil, angka, dan simbol aktif (atau kecualikan karakter mirip seperti l, 1, O, 0 jika harus diketik manual).",
          "Ingin mengaudit entropi kata sandi lama tanpa mengirimnya lewat jaringan? Tempel ke Quicktoolls Pemeriksa Kekuatan Sandi untuk melihat bit entropi serta perkiraan waktu bobol offline vs. online secara lokal."
        ]
      }
    ],
    faq: [
      ["Apakah kata sandi yang dibuat Quicktoolls dikirim ke server mana pun?", "Tidak pernah. Pembuatan memakai Web Crypto API lokal di browser Anda (crypto.getRandomValues) tanpa lalu lintas jaringan sama sekali."],
      ["Haruskah saya mengganti kata sandi kuat setiap 90 hari?", "NIST SP 800-63B secara tegas tidak menyarankan penggantian berkala tanpa alasan karena mendorong pengguna memilih pola yang lemah dan mudah ditebak. Ganti segera jika ada indikasi kebocoran—dan gunakan sandi unik di setiap situs."],
      ["Apakah frasa sandi (passphrase) acak 4 kata cukup kuat?", "Empat kata acak sejati dari daftar Diceware 7.776 kata memberi ~51,7 bit entropi; 5–6 kata acak memberi 64–77+ bit dan jauh lebih mudah diketik di ponsel."],
      ["Apa kebiasaan keamanan terpenting selain panjang kata sandi?", "Jangan pernah memakai ulang kata sandi yang sama di dua situs berbeda, dan aktifkan autentikasi dua faktor (2FA) pada email, perbankan, serta akun kerja."]
    ],
    conclusion: "Berhenti memakai ulang kata sandi lemah. Buat kata sandi acak kriptografis 16+ karakter secara lokal dalam satu klik dengan Quicktoolls Generator Kata Sandi."
  },
  "metric-to-imperial-conversion-guide-everyday-units": {
    title: "Panduan Konversi Metrik ke Imperial: Tabel Satuan Harian",
    meta: "Tabel referensi cepat untuk mengubah cm ke inci, kg ke pon, Celsius ke Fahrenheit, km ke mil, dan liter ke galon—plus konverter langsung.",
    intro: "Baik saat mengikuti resep kue Amerika, membaca jarak jalan pada mobil sewaan di luar negeri, mengirim paket internasional, maupun mengatur termostat hotel di mancanegara, beralih secara akurat antara satuan metrik (SI) dan imperial/AS mencegah kesalahan yang merugikan.",
    sections: [
      {
        h2: "Tabel Konversi Harian Metrik ↔ Imperial",
        table: {
          headers: ["Kategori", "Satuan Metrik", "Setara Imperial / AS", "Trik Hitung Cepat"],
          rows: [
            ["Panjang", "1 inci = 2,54 cm", "1 meter ≈ 3,281 kaki (ft)", "10 cm ≈ 4 inci"],
            ["Jarak", "1 km ≈ 0,6214 mil", "1 mil = 1,609 km", "100 km/jam ≈ 62 mph"],
            ["Berat", "1 kg ≈ 2,2046 pon (lb)", "1 lb = 453,6 g", "Kalikan kg dengan 2, tambah 10%"],
            ["Volume (AS)", "1 liter ≈ 0,2642 galon AS", "1 cup AS ≈ 236,6 mL", "4 liter ≈ 1,06 galon AS"],
            ["Suhu", "0 °C = 32 °F · 100 °C = 212 °F", "°F = (°C × 9/5) + 32", "20 °C = 68 °F (suhu ruang)"]
          ]
        }
      },
      {
        h2: "Waspadai Perbedaan Galon dan Pint AS vs. Imperial Inggris",
        p: [
          "Satu galon cair AS adalah 3,785 liter (16 cup AS), sedangkan satu galon imperial Inggris adalah 4,546 liter—20% lebih besar! Selalu pastikan apakah resep atau angka konsumsi BBM memakai satuan AS atau imperial Inggris."
        ]
      },
      {
        h2: "Langkah demi Langkah: Konversi Satuan Apa Pun Secara Presisi",
        steps: [
          "Buka Quicktoolls Konverter Satuan lalu pilih kategori: Panjang, Berat, Suhu, Luas, Volume, Kecepatan, Penyimpanan data, atau Konsumsi bahan bakar.",
          "Masukkan angka Anda (mendukung angka standar maupun angka Arab) lalu pilih satuan Asal (From) dan Tujuan (To).",
          "Gunakan tombol Tukar (Swap) untuk membalik arah konversi seketika, dan manfaatkan pemeriksaan kewajaran suhu (alat bahkan menandai suhu di bawah nol mutlak, −273,15 °C)."
        ]
      }
    ],
    faq: [
      ["Apa rumus pasti mengubah Celsius ke Fahrenheit?", "Kalikan Celsius dengan 9/5 (1,8) lalu tambah 32. Misalnya, 25 °C × 1,8 + 32 = 77 °F. Untuk membaliknya, kurangi 32 lalu bagi 1,8."],
      ["Berapa sentimeter tinggi 5 kaki 9 inci (5'9\")?", "5 kaki 9 inci = 69 inci; 69 × 2,54 = 175,26 cm."],
      ["Apa perbedaan antara MB (desimal) dan MiB (biner)?", "Produsen penyimpanan memakai desimal 1 MB = 1.000 KB, sedangkan sistem operasi sering menampilkan biner 1 MiB = 1.024 KiB—itulah sebabnya drive 1 TB terbaca ~931 GiB di Windows."],
      ["Apakah Quicktoolls Konverter Satuan bisa digunakan offline?", "Ya. Setelah halaman dimuat, semua konversi dihitung seketika di browser Anda."]
    ],
    conclusion: "Dapatkan konversi tepat untuk panjang, berat, suhu, volume, kecepatan, dan data tanpa menghafal faktor konversi—buka Quicktoolls Konverter Satuan."
  }
};
