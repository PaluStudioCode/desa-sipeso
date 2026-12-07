/**
 * Data Statis Website Profil Desa Sipeso
 * Kecamatan Sindue Tobata, Kabupaten Donggala, Provinsi Sulawesi Tengah
 *
 * Catatan untuk Admin Desa:
 * Bagian yang bertanda [Placeholder] dapat langsung diubah di file ini
 * tanpa perlu mengubah struktur HTML maupun skrip utama.
 */

window.SIPESO_DATA = {
  profil: {
    namaDesa: 'Desa Sipeso',
    kecamatan: 'Sindue Tobata',
    kabupaten: 'Donggala',
    provinsi: 'Sulawesi Tengah',
    kodeKemendagri: '72.03.25.2005',
    kodePos: '94343',
    dasarHukum: 'Perda Kabupaten Donggala Nomor 24 Tahun 2007',
    tahunPembentukan: 2007,
    luasWilayah: '37,96 km²',
    jumlahDusun: '3 Dusun', // [Placeholder: Konfirmasi jumlah dusun aktif]
    jumlahPenduduk: '± 1.450 Jiwa', // [Placeholder: Ganti dengan data BPS/Desa terbaru]
    jamLayanan: 'Senin – Jumat, 08.00 – 15.00 WITA', // [Placeholder]
    alamatKantor: 'Kantor Desa Sipeso, Kec. Sindue Tobata, Kab. Donggala, Sulawesi Tengah 94343',
    emailResmi: 'pemdes.sipeso@example.desa.id', // [Placeholder]
    whatsappNomor: '6281234567890', // [Placeholder: Format 628xxx tanpa + atau spasi]
    whatsappTampil: '+62 812-3456-7890', // [Placeholder]
    mapsQuery: 'Desa Sipeso, Sindue Tobata, Kabupaten Donggala, Sulawesi Tengah',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Desa+Sipeso+Sindue+Tobata+Donggala+Sulawesi+Tengah',
  },

  statistik: [
    {
      id: 'luas',
      nilai: '37,96 km²',
      label: 'Luas Wilayah',
      keterangan: 'Bagian dari Kec. Sindue Tobata',
      ikon: 'map',
    },
    {
      id: 'tahun',
      nilai: '2007',
      label: 'Tahun Pembentukan',
      keterangan: 'Perda Kab. Donggala No. 24/2007',
      ikon: 'landmark',
    },
    {
      id: 'dusun',
      nilai: '3 Dusun',
      label: 'Pembagian Wilayah',
      keterangan: 'Dusun I, Dusun II & Dusun III',
      ikon: 'layers',
    },
    {
      id: 'penduduk',
      nilai: '± 1.450',
      label: 'Estimasi Penduduk',
      keterangan: 'Data berjalan [Placeholder]',
      ikon: 'users',
    },
  ],

  visiMisi: {
    visi: 'Terwujudnya Desa Sipeso yang Mandiri, Sejahtera, Berdaya Saing di Bidang Pertanian dan Ekowisata, serta Berlandaskan Nilai Budaya Kaili dan Gotong Royong.',
    misi: [
      'Menyelenggarakan tata kelola pemerintahan desa yang transparan, akuntabel, dan responsif terhadap pelayanan masyarakat.',
      'Meningkatkan produktivitas pertanian dan perkebunan unggulan (kelapa, kakao, cengkeh, dan palawija) serta pemberdayaan BUMDes.',
      'Mengembangkan potensi ekowisata alam Air Terjun Desa Sipeso dan agrowisata pedesaan secara berkelanjutan.',
      'Memperkuat kualitas pendidikan dasar/PAUD, layanan kesehatan masyarakat, serta mempertahankan capaian pencegahan stunting.',
      'Melestarikan adat istiadat, tradisi gotong royong, dan harmoni sosial masyarakat rumpun Suku Kaili.',
    ],
  },

  sambutanKepalaDesa: {
    nama: 'Bpk. [Nama Kepala Desa Sipeso]', // [Placeholder]
    jabatan: 'Kepala Desa Sipeso',
    periode: 'Masa Bakti Berjalan',
    foto: 'assets/images/perangkat/avatar-placeholder.svg',
    kutipan:
      'Assalamu’alaikum Warahmatullahi Wabarakatuh. Selamat datang di website profil resmi Desa Sipeso, Kecamatan Sindue Tobata, Kabupaten Donggala. Kehadiran laman ini merupakan wujud keterbukaan informasi pemerintah desa sekaligus jendela untuk memperkenalkan potensi pertanian, ekowisata alam, dan kearifan lokal masyarakat Sipeso kepada khalayak luas.',
  },

  perangkatDesa: [
    {
      nama: 'Bpk. [Nama Kepala Desa]',
      jabatan: 'Kepala Desa',
      kategori: 'inti',
      foto: 'assets/images/perangkat/avatar-placeholder.svg',
    },
    {
      nama: 'Bpk./Ibu [Nama Sekretaris Desa]',
      jabatan: 'Sekretaris Desa',
      kategori: 'inti',
      foto: 'assets/images/perangkat/avatar-placeholder.svg',
    },
    {
      nama: 'Bpk./Ibu [Nama Kaur Keuangan]',
      jabatan: 'Kaur Keuangan',
      kategori: 'inti',
      foto: 'assets/images/perangkat/avatar-placeholder.svg',
    },
    {
      nama: 'Bpk./Ibu [Nama Kaur TU & Umum]',
      jabatan: 'Kaur Tata Usaha & Umum',
      kategori: 'inti',
      foto: 'assets/images/perangkat/avatar-placeholder.svg',
    },
    {
      nama: 'Bpk./Ibu [Nama Kaur Perencanaan]',
      jabatan: 'Kaur Perencanaan',
      kategori: 'inti',
      foto: 'assets/images/perangkat/avatar-placeholder.svg',
    },
    {
      nama: 'Bpk./Ibu [Nama Kasi Pemerintahan]',
      jabatan: 'Kasi Pemerintahan',
      kategori: 'inti',
      foto: 'assets/images/perangkat/avatar-placeholder.svg',
    },
    {
      nama: 'Bpk./Ibu [Nama Kasi Kesejahteraan]',
      jabatan: 'Kasi Kesejahteraan & Pelayanan',
      kategori: 'inti',
      foto: 'assets/images/perangkat/avatar-placeholder.svg',
    },
    {
      nama: 'Bpk. [Nama Kadus I]',
      jabatan: 'Kepala Dusun I',
      kategori: 'dusun',
      foto: 'assets/images/perangkat/avatar-placeholder.svg',
    },
    {
      nama: 'Bpk. [Nama Kadus II]',
      jabatan: 'Kepala Dusun II',
      kategori: 'dusun',
      foto: 'assets/images/perangkat/avatar-placeholder.svg',
    },
    {
      nama: 'Bpk. [Nama Kadus III]',
      jabatan: 'Kepala Dusun III',
      kategori: 'dusun',
      foto: 'assets/images/perangkat/avatar-placeholder.svg',
    },
  ],

  lembagaDesa: [
    { nama: 'BPD', kepanjangan: 'Badan Permusyawaratan Desa' },
    { nama: 'TP-PKK', kepanjangan: 'Tim Penggerak PKK Desa Sipeso' },
    { nama: 'BUMDes', kepanjangan: 'Badan Usaha Milik Desa Sipeso' },
    { nama: 'Posyandu', kepanjangan: 'Pos Pelayanan Terpadu & Kader Stunting' },
    { nama: 'Karang Taruna', kepanjangan: 'Organisasi Pemuda Desa Sipeso' },
    { nama: 'LPM', kepanjangan: 'Lembaga Pemberdayaan Masyarakat' },
  ],

  potensiFeatured: {
    judul: 'Air Terjun Desa Sipeso',
    badge: 'Ikon Wisata Alam',
    kategori: 'wisata',
    gambar: 'assets/images/potensi/air-terjun-sipeso.svg',
    deskripsi:
      'Air Terjun Desa Sipeso merupakan salah satu potensi daya tarik ekowisata unggulan di Kecamatan Sindue Tobata. Dikelilingi lanskap perbukitan dan kawasan hijau yang masih asri, objek alam ini memiliki prospek besar untuk dikembangkan sebagai destinasi ekowisata dan agrowisata pedesaan di Kabupaten Donggala.',
    tags: ['Ekowisata Alam', 'Akses Darat Sindue Tobata', 'Prospek Agrowisata'],
  },

  potensiList: [
    {
      judul: 'Perkebunan Kelapa Dalam',
      kategori: 'pertanian',
      labelKategori: 'Pertanian & Perkebunan',
      gambar: 'assets/images/potensi/kelapa.svg',
      deskripsi:
        'Komoditas perkebunan strategis yang banyak diusahakan warga sebagai penopang ekonomi rumah tangga dan potensi produk turunan kopra.',
    },
    {
      judul: 'Budidaya Kakao Rakyat',
      kategori: 'pertanian',
      labelKategori: 'Pertanian & Perkebunan',
      gambar: 'assets/images/potensi/kakao.svg',
      deskripsi:
        'Sebagai bagian dari sentra perkebunan pesisir barat Donggala, kakao menjadi salah satu tanaman andalan petani Desa Sipeso.',
    },
    {
      judul: 'Cengkeh, Jagung & Palawija',
      kategori: 'pertanian',
      labelKategori: 'Pertanian & Perkebunan',
      gambar: 'assets/images/potensi/cengkeh-palawija.svg',
      deskripsi:
        'Lahan daratan dan perbukitan subur dimanfaatkan untuk budidaya cengkeh turun-temurun, jagung hibrida, serta tanaman hortikultura.',
    },
    {
      judul: 'Tradisi & Budaya Suku Kaili',
      kategori: 'wisata',
      labelKategori: 'Ekowisata & Budaya',
      gambar: 'assets/images/potensi/budaya-kaili.svg',
      deskripsi:
        'Kehidupan sosial warga Desa Sipeso kental dengan kekerabatan, gotong royong, dan warisan adat istiadat masyarakat rumpun Suku Kaili.',
    },
    {
      judul: 'Unit Usaha BUMDes & UMKM',
      kategori: 'pertanian',
      labelKategori: 'Ekonomi Lokal',
      gambar: 'assets/images/potensi/bumdes.svg',
      deskripsi:
        'Pengembangan pengolahan hasil bumi dan kelembagaan ekonomi warga melalui Badan Usaha Milik Desa (BUMDes) Sipeso [Placeholder].',
    },
    {
      judul: 'Agrowisata Pedesaan',
      kategori: 'wisata',
      labelKategori: 'Ekowisata & Budaya',
      gambar: 'assets/images/potensi/air-terjun-sipeso.svg',
      deskripsi:
        'Sinergi panorama alam perbukitan dengan aktivitas kebun warga menghadirkan peluang wisata edukatif pedesaan (rural tourism).',
    },
  ],

  prestasiHighlight: {
    badge: 'Capaian & Apresiasi Desa',
    judul: 'Apresiasi Program Intervensi Penurunan Angka Stunting',
    deskripsi:
      'Pemerintah Desa Sipeso memperoleh apresiasi atas komitmen dan sinergi aktif bersama Kecamatan Sindue Tobata, Puskesmas, serta kader Posyandu dalam upaya pencegahan dan penurunan angka stunting (tengkes) di tingkat desa.',
  },

  fasilitasUmum: [
    {
      nama: 'TK / PAUD PKK Sipeso',
      kategori: 'Pendidikan Anak Usia Dini',
      deskripsi: 'Sarana pendidikan anak usia dini yang dikelola bersama TP-PKK untuk menyiapkan generasi emas Desa Sipeso.',
      lokasi: 'Wilayah Pemukiman Desa Sipeso',
      ikon: 'graduation-cap',
    },
    {
      nama: 'Sekolah Dasar (SD)',
      kategori: 'Pendidikan Dasar',
      deskripsi: 'Fasilitas pendidikan dasar bagi anak-anak usia sekolah di Desa Sipeso [Placeholder: Nama Resmi SD].',
      lokasi: 'Desa Sipeso',
      ikon: 'book-open',
    },
    {
      nama: 'Posyandu & Layanan Kesehatan',
      kategori: 'Kesehatan Masyarakat',
      deskripsi: 'Pelayanan pemantauan tumbuh kembang balita, ibu hamil, dan program intervensi gizi cegah stunting.',
      lokasi: 'Tersebar di Dusun I–III',
      ikon: 'heart-pulse',
    },
    {
      nama: 'Masjid & Rumah Ibadah',
      kategori: 'Sarana Keagamaan',
      deskripsi: 'Pusat kegiatan ibadah, pengajian, dan pembinaan kehidupan religius masyarakat [Placeholder: Jumlah Masjid].',
      lokasi: 'Tersebar di Dusun I–III',
      ikon: 'building',
    },
    {
      nama: 'BUMDes Sipeso',
      kategori: 'Kelembagaan Ekonomi',
      deskripsi: 'Wadah penggerak ekonomi desa dan penguatan usaha produktif warga berbasis potensi hasil bumi lokal.',
      lokasi: 'Desa Sipeso',
      ikon: 'store',
    },
    {
      nama: 'Kantor Pemerintahan Desa',
      kategori: 'Pelayanan Publik',
      deskripsi: 'Pusat layanan administrasi kependudukan, surat pengantar warga, dan koordinasi pembangunan desa.',
      lokasi: 'Pusat Desa Sipeso (Kode Pos 94343)',
      ikon: 'landmark',
    },
  ],

  berita: [
    {
      id: 'berita-1',
      judul: 'Sinergi Posyandu & Pemerintah Desa Sipeso Pertahankan Capaian Penurunan Stunting',
      kategori: 'Kesehatan',
      tanggal: '18 November 2026',
      penulis: 'Admin Desa Sipeso',
      gambar: 'assets/images/berita/berita-stunting.svg',
      ringkasan:
        'Pemerintah Desa Sipeso bersama kader Posyandu dan tenaga kesehatan Kecamatan Sindue Tobata terus memperkuat pemantauan gizi balita dan ibu hamil secara berkala.',
      konten: [
        'Pemerintah Desa Sipeso terus berkomitmen menjaga keberlanjutan program intervensi penurunan angka stunting melalui kegiatan Posyandu rutin di seluruh dusun.',
        'Kegiatan ini melibatkan kader TP-PKK, bidan desa, serta dukungan Puskesmas di wilayah Kecamatan Sindue Tobata. Pemberian makanan tambahan (PMT) berbasis pangan lokal dan edukasi pola asuh sehat menjadi fokus utama setiap bulannya.',
        'Melalui sinergi antara pemerintah desa dan partisipasi aktif para orang tua, diharapkan generasi penerus Desa Sipeso tumbuh sehat, cerdas, dan terbebas dari risiko tengkes.',
      ],
    },
    {
      id: 'berita-2',
      judul: 'Gotong Royong Warga Pemeliharaan Jalan Kebun & Kebersihan Lingkungan Dusun',
      kategori: 'Kegiatan',
      tanggal: '05 November 2026',
      penulis: 'Admin Desa Sipeso',
      gambar: 'assets/images/berita/berita-kerjabakti.svg',
      ringkasan:
        'Masyarakat Dusun I, II, dan III melaksanakan kerja bakti pembersihan saluran air serta perapian bahu jalan menuju lahan perkebunan warga.',
      konten: [
        'Semangat gotong royong masyarakat Desa Sipeso kembali tampak dalam kegiatan kerja bakti bersama yang dilaksanakan di beberapa titik dusun pada akhir pekan.',
        'Fokus kerja bakti kali ini mencakup pembersihan drainase pemukiman serta pemeliharaan akses jalan produksi pertanian yang digunakan warga sehari-hari untuk mengangkut hasil kebun seperti kelapa, kakao, dan jagung.',
        'Pemerintah Desa Sipeso mengapresiasi partisipasi seluruh warga dan pemuda Karang Taruna dalam menjaga keasrian serta kenyamanan akses desa.',
      ],
    },
    {
      id: 'berita-3',
      judul: 'Pengumuman Jadwal Pelayanan Administrasi Kantor Desa Sipeso',
      kategori: 'Pengumuman',
      tanggal: '24 Oktober 2026',
      penulis: 'Sekretariat Desa Sipeso',
      gambar: 'assets/images/berita/berita-layanan.svg',
      ringkasan:
        'Informasi jam operasional pelayanan surat pengantar, administrasi kependudukan, dan konsultasi warga di Kantor Desa Sipeso.',
      konten: [
        'Diberitahukan kepada seluruh warga Desa Sipeso bahwa pelayanan administrasi di Kantor Desa Sipeso buka setiap hari kerja Senin hingga Jumat pukul 08.00 – 15.00 WITA (istirahat pukul 12.00 – 13.00 WITA).',
        'Warga yang hendak mengurus surat keterangan domisili, surat pengantar KTP/KK, atau surat keterangan usaha diimbau membawa fotokopi KTP/KK serta pengantar dari Kepala Dusun setempat untuk mempercepat proses verifikasi.',
        'Untuk informasi cepat sebelum datang ke kantor desa, warga dapat menghubungi kontak WhatsApp resmi yang tertera pada bagian Kontak di website ini.',
      ],
    },
  ],

  galeri: [
    {
      id: 'galeri-1',
      judul: 'Panorama Air Terjun Desa Sipeso',
      kategori: 'alam',
      labelKategori: 'Alam & Wisata',
      gambar: 'assets/images/potensi/air-terjun-sipeso.svg',
      deskripsi: 'Potensi ekowisata Air Terjun Desa Sipeso yang dikelilingi rimbunnya perbukitan Sindue Tobata.',
    },
    {
      id: 'galeri-2',
      judul: 'Lanskap Hijau Wilayah Desa Sipeso',
      kategori: 'alam',
      labelKategori: 'Alam & Wisata',
      gambar: 'assets/images/hero/hero-sipeso.svg',
      deskripsi: 'Hamparan kawasan perkebunan dan perbukitan Desa Sipeso di pesisir barat Kabupaten Donggala.',
    },
    {
      id: 'galeri-3',
      judul: 'Perkebunan Kelapa & Kakao Warga',
      kategori: 'kegiatan',
      labelKategori: 'Kegiatan Warga',
      gambar: 'assets/images/potensi/kelapa.svg',
      deskripsi: 'Komoditas perkebunan kelapa dan kakao yang menjadi tulang punggung ekonomi masyarakat desa.',
    },
    {
      id: 'galeri-4',
      judul: 'Layanan Posyandu & Pencegahan Stunting',
      kategori: 'kegiatan',
      labelKategori: 'Kegiatan Warga',
      gambar: 'assets/images/berita/berita-stunting.svg',
      deskripsi: 'Sinergi kader Posyandu dan TP-PKK dalam pemantauan kesehatan balita di Desa Sipeso.',
    },
    {
      id: 'galeri-5',
      judul: 'Kearifan Lokal & Budaya Suku Kaili',
      kategori: 'budaya',
      labelKategori: 'Budaya',
      gambar: 'assets/images/potensi/budaya-kaili.svg',
      deskripsi: 'Pelestarian nilai adat, kebersamaan, dan tradisi gotong royong masyarakat Kaili di Sindue Tobata.',
    },
    {
      id: 'galeri-6',
      judul: 'Gotong Royong Pemeliharaan Akses Desa',
      kategori: 'infrastruktur',
      labelKategori: 'Infrastruktur',
      gambar: 'assets/images/berita/berita-kerjabakti.svg',
      deskripsi: 'Pemeliharaan akses jalan lingkungan dan jalur produksi perkebunan warga secara swadaya.',
    },
  ],

  tautanInstansi: [
    { nama: 'Pemkab Donggala', url: 'https://donggalakab.go.id/' },
    { nama: 'BPS Kabupaten Donggala', url: 'https://donggalakab.bps.go.id/' },
    { nama: 'Kemendesa PDTT', url: 'https://kemendesa.go.id/' },
    { nama: 'Provinsi Sulawesi Tengah', url: 'https://sultengprov.go.id/' },
  ],
};
