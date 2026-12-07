# Website Profil Resmi Desa Sipeso (Web Statis)

Website profil statis untuk **Desa Sipeso, Kecamatan Sindue Tobata, Kabupaten Donggala, Provinsi Sulawesi Tengah** (Kode Kemendagri: `72.03.25.2005`, Kode Pos: `94343`).

Dokumen spesifikasi lengkap dan desain UI tiap section tersedia pada [docs/PRD-Website-Desa-Sipeso.md](docs/PRD-Website-Desa-Sipeso.md).

---

## Cara Membuka di Laragon / Lokal
Karena proyek ini adalah **website statis murni** (HTML5 + Tailwind CSS CDN + Vanilla JavaScript), tidak diperlukan instalasi database ataupun proses build:

1. Pastikan Laragon aktif, lalu buka melalui browser:
   - `http://web-sipeso.test` (jika Auto Virtual Host Laragon aktif), atau
   - `http://localhost/web-sipeso/`
2. Atau langsung buka file `index.html` melalui browser modern (Chrome, Edge, Firefox, Safari).

---

## Struktur Proyek
```text
web-sipeso/
├── index.html                           # Halaman utama (Section 0 – Section 10 + Modal & Lightbox)
├── README.md                            # Panduan ini
├── docs/
│   └── PRD-Website-Desa-Sipeso.md       # PRD & Spesifikasi Detail UI tiap Section
└── assets/
    ├── css/
    │   └── style.css                    # Design tokens & custom styling
    ├── js/
    │   ├── data.js                      # Data konten statis desa (mudah diedit admin)
    │   └── main.js                      # Logika interaktif (navbar, filter, modal, lightbox)
    └── images/
        ├── logo-sipeso.svg              # Lambang desa (ganti dengan PNG asli jika tersedia)
        ├── favicon.svg                  # Ikon browser
        ├── hero/                        # Visual hero & sejarah desa
        ├── perangkat/                   # Foto perangkat desa
        ├── potensi/                     # Visual potensi perkebunan & Air Terjun Sipeso
        ├── berita/                      # Thumbnail berita statis
        └── galeri/                      # Tempat menyimpan foto dokumentasi asli desa
```

---

## Panduan Pembaruan Data oleh Admin Desa

### 1. Mengganti Data Teks (`[Placeholder]`)
Buka file `assets/js/data.js` menggunakan editor teks (VS Code / Notepad++), lalu perbarui bagian berikut:
- **`profil`**: Nomor WhatsApp resmi (`whatsappNomor` format `628...` dan `whatsappTampil`), `emailResmi`, `jamLayanan`, `alamatKantor`, dan `jumlahPenduduk`.
- **`sambutanKepalaDesa`**: Nama Kepala Desa aktif, masa bakti, foto, dan isi sambutan.
- **`perangkatDesa`**: Nama, jabatan, kategori (`inti` atau `dusun`), dan path foto tiap perangkat desa.
- **`berita`**: Tambah atau ubah objek berita (`id`, `judul`, `kategori`, `tanggal`, `penulis`, `gambar`, `ringkasan`, `konten`).
- **`galeri`**: Tambah atau ubah foto galeri beserta kategori (`alam`, `kegiatan`, `budaya`, `infrastruktur`).

*(Catatan: Untuk angka statistik dan teks Visi/Misi yang juga tampil langsung pada HTML awal demi SEO, perbarui pula bagian yang bersesuaian di `index.html` pada Section 2 & Section 3.)*

### 2. Mengganti Gambar Ilustrasi dengan Foto Asli
1. Simpan foto asli berformat `.webp` atau `.jpg` (disarankan ukuran `< 200 KB` agar cepat dimuat) ke folder yang sesuai di `assets/images/`.
2. Perbarui path gambar di `assets/js/data.js` (untuk Perangkat, Potensi, Berita, Galeri) dan di `index.html` (untuk Logo, Hero Banner, Ilustrasi Sejarah, serta Featured Air Terjun Sipeso).

---

## Daftar Section yang Terimplementasi
- **Section 0:** Sticky Navbar (transparan ke solid saat scroll, active scrollspy, mobile drawer)
- **Section 1:** Hero Banner Desa Sipeso & Quick-Info Strip
- **Section 2:** Ringkasan Profil & 4 Statistik Kunci
- **Section 3:** Tentang Desa, Sejarah (Perda Kab. Donggala No. 24 Tahun 2007), Budaya Kaili & Visi Misi
- **Section 4:** Pemerintahan, Sambutan Kepala Desa, Filter Perangkat Desa & Lembaga Desa
- **Section 5:** Potensi Desa — Sorotan Air Terjun Desa Sipeso & Komoditas Perkebunan (dengan Filter Kategori)
- **Section 6:** Banner Apresiasi Penurunan Stunting & Grid 6 Fasilitas Umum
- **Section 7:** Berita & Pengumuman Desa Statis + Modal Baca Detail
- **Section 8:** Galeri Foto Desa dengan Filter Kategori + Lightbox Interaktif
- **Section 9:** Embed Google Maps Desa Sipeso & Kartu Kontak Langsung (WhatsApp & Email)
- **Section 10:** Footer Resmi, Info Administrasi Wilayah & Tautan Instansi Daerah
