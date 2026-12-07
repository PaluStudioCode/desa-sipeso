# Product Requirements Document (PRD) & UI Section Plan
# Website Profil Desa Sipeso (Web Statis)

---

## 1. Informasi Dokumen & Ringkasan Eksekutif

### 1.1 Metadata Dokumen

| Atribut | Keterangan |
| :--- | :--- |
| **Nama Produk** | Website Profil Resmi Desa Sipeso |
| **Lokasi Administratif** | Desa Sipeso, Kec. Sindue Tobata, Kab. Donggala, Provinsi Sulawesi Tengah |
| **Tipe Aplikasi** | Website Statis (*Static Single-Page Landing Website*) |
| **Versi Dokumen** | v1.0 |
| **Status** | Siap untuk Tahap Desain & Implementasi Frontend |
| **Bahasa Konten** | Bahasa Indonesia |
| **Target Stack** | HTML5, Tailwind CSS (atau CSS3 Modular), Vanilla JavaScript |

### 1.2 Latar Belakang Proyek
**Desa Sipeso** merupakan salah satu desa di Kecamatan Sindue Tobata, Kabupaten Donggala, Provinsi Sulawesi Tengah yang memiliki potensi sumber daya alam agraris, perkebunan, ekowisata (seperti Air Terjun Desa Sipeso), serta kekayaan budaya masyarakat rumpun Suku Kaili. Saat ini dibutuhkan sebuah media informasi digital resmi yang ringan, cepat diakses melalui perangkat seluler maupun desktop, dan mudah dikelola dalam bentuk **website profil statis**.

Dokumen ini berfungsi sebagai panduan tunggal (*single source of truth*) yang mencakup kebutuhan produk, identitas visual, **penjelasan detail antarmuka (UI) untuk setiap section**, struktur teknis web statis, hingga tahapan kerja pembuatan website.

### 1.3 Data Faktual Profil Desa Sipeso
Data berikut merupakan dasar konten faktual yang digunakan di seluruh section website:

| Aspek | Informasi Faktual | Status Data |
| :--- | :--- | :--- |
| **Nama Desa** | Desa Sipeso | Terverifikasi |
| **Kecamatan** | Sindue Tobata (Pusat Kecamatan: Desa Alindau) | Terverifikasi |
| **Kabupaten / Provinsi** | Kabupaten Donggala / Sulawesi Tengah | Terverifikasi |
| **Kode Wilayah Kemendagri** | `72.03.25.2005` | Terverifikasi |
| **Kode Pos** | `94343` | Terverifikasi |
| **Dasar Pembentukan** | Peraturan Daerah (Perda) Kabupaten Donggala Nomor 24 Tahun 2007 | Terverifikasi |
| **Luas Wilayah** | ± 37,96 km² (bagian dari 6 desa di Kec. Sindue Tobata) | Terverifikasi |
| **Pembagian Wilayah** | Terbagi atas beberapa dusun (Dusun I, Dusun II, Dusun III, dst.) | Perlu konfirmasi jumlah & nama resmi dusun |
| **Karakteristik Geografis** | Area pemukiman, perkebunan/pertanian, perbukitan, dekat kawasan hutan & pesisir barat Donggala | Terverifikasi |
| **Komoditas Unggulan** | Kelapa (kelapa dalam), Kakao, Cengkeh, Jagung, Palawija & Hortikultura | Terverifikasi (konteks Sindue Tobata) |
| **Potensi Wisata** | Ekowisata Air Terjun Desa Sipeso & peluang agrowisata pedesaan | Terverifikasi |
| **Sosial & Budaya** | Masyarakat rumpun Suku Kaili dengan tradisi gotong royong dan adat lokal | Terverifikasi |
| **Fasilitas & Capaian** | TK/PAUD PKK Sipeso, sarana pendidikan dasar, rumah ibadah, Posyandu/kesehatan, BUMDes; apresiasi program **penurunan angka stunting** | Terverifikasi (perlu daftar rincian fasilitas aktif) |
| **Jumlah Penduduk & KK** | `[Placeholder: Data BPS / Registrasi Desa Tahun Berjalan]` | Perlu diisi pihak desa |
| **Struktur Perangkat Desa** | `[Placeholder: Nama & Foto Kepala Desa, Sekdes, Kaur, Kasi, Kadus aktif]` | Perlu diisi pihak desa |
| **Kontak Resmi Desa** | `[Placeholder: No. WhatsApp Kantor Desa, Email, Alamat Lengkap]` | Perlu diisi pihak desa |

---

## 2. Tujuan Produk, Target Pengguna & Ruang Lingkup

### 2.1 Tujuan Produk
1. **Menyediakan Profil Digital Resmi:** Memperkenalkan identitas administratif, sejarah pembentukan, visi misi, dan struktur pemerintahan Desa Sipeso secara terbuka dan informatif.
2. **Mempromosikan Potensi Lokal:** Menampilkan potensi perkebunan/pertanian (kelapa, kakao, cengkeh) serta daya tarik ekowisata (Air Terjun Desa Sipeso) kepada masyarakat luas dan calon wisatawan.
3. **Mempermudah Akses Informasi Warga:** Menyajikan informasi fasilitas desa, pengumuman/kegiatan terbaru, jam layanan kantor desa, peta lokasi, dan kanal kontak langsung.
4. **Ringan & Cepat di Jaringan Terbatas:** Sebagai web statis murni, website dapat dimuat cepat meskipun diakses melalui jaringan seluler di wilayah pedesaan.

### 2.2 Persona Target Pengguna
1. **Warga Desa Sipeso & Perantau:** Mencari informasi perangkat desa, jadwal/jam layanan kantor desa, fasilitas umum, serta dokumentasi kegiatan dan prestasi desa.
2. **Wisatawan & Masyarakat Umum:** Mencari informasi mengenai lokasi Desa Sipeso, akses menuju Air Terjun Desa Sipeso, budaya lokal Kaili, serta produk unggulan desa.
3. **Instansi Pemerintah, Akademisi & Mitra Pembangunan:** Membutuhkan data ringkas profil wilayah (kode Kemendagri, luas wilayah, dasar hukum, program kerja seperti penanganan stunting, dan kontak resmi desa).

### 2.3 Ruang Lingkup (*Scope*)

#### Termasuk dalam Ruang Lingkup (*In-Scope*)
- Website profil statis **1 halaman utama (Single-Page Landing)** dengan 11 blok/section terstruktur (`Section 0` s/d `Section 10`) dan navigasi *smooth-scroll*.
- Tampilan sepenuhnya responsif (*Mobile-First*: smartphone, tablet, dan desktop).
- Interaktivitas murni di sisi klien (*Client-Side Vanilla JS*): mobile navigation drawer, sticky navbar transition, tab/filter kategori Potensi Desa & Galeri Foto, *lightbox* pratinjau gambar, serta *modal* baca detail berita statis.
- Integrasi eksternal statis: embed Google Maps, tautan WhatsApp (`wa.me`), tautan email (`mailto:`), dan tautan sosial media/portal resmi daerah.
- Optimasi SEO dasar (*meta tags*, Open Graph, struktur heading semantik).

#### Di Luar Ruang Lingkup (*Out-of-Scope*)
- Sistem manajemen konten dinamis (CMS / panel admin login) dan database (MySQL/PostgreSQL).
- Sistem pengajuan surat menyurat online berbasis server, pelacakan status surat, atau login penduduk (NIK).
- Formulir pengaduan yang menyimpan data ke server backend (diganti dengan tombol kontak langsung via WhatsApp/Email resmi desa).
- Fitur komentar publik atau transaksi e-commerce langsung.

---

## 3. Arsitektur Informasi & Struktur Navigasi

Website dirancang dengan alur pembacaan vertikal (*storytelling flow*) dari pengenalan visual desa hingga informasi kontak di bagian bawah.

```mermaid
flowchart TD
    S0["Section 0: Sticky Header / Navbar"]
    S1["Section 1: Hero Banner & Quick Info"]
    S2["Section 2: Ringkasan Profil & Statistik Kunci"]
    S3["Section 3: Tentang Desa, Sejarah & Visi Misi"]
    S4["Section 4: Pemerintahan & Perangkat Desa"]
    S5["Section 5: Potensi Desa (Pertanian & Ekowisata)"]
    S6["Section 6: Fasilitas Umum, Program & Prestasi"]
    S7["Section 7: Berita & Pengumuman Desa (Statis)"]
    S8["Section 8: Galeri Foto & Budaya Kaili"]
    S9["Section 9: Peta Wilayah & Kontak Kantor Desa"]
    S10["Section 10: Footer & Tautan Resmi"]

    S0 --> S1
    S1 --> S2
    S2 --> S3
    S3 --> S4
    S4 --> S5
    S5 --> S6
    S6 --> S7
    S7 --> S8
    S8 --> S9
    S9 --> S10
```

### Pemetaan Anchor Menu Navigasi

| Label Menu | Target Anchor | Section Tujuan |
| :--- | :--- | :--- |
| **Beranda** | `#beranda` | Section 1 (Hero Banner) |
| **Profil** | `#profil` | Section 2 & Section 3 (Statistik, Sejarah, Visi Misi) |
| **Pemerintahan** | `#pemerintahan` | Section 4 (Struktur Perangkat Desa) |
| **Potensi** | `#potensi` | Section 5 (Pertanian, Perkebunan & Air Terjun Sipeso) |
| **Fasilitas & Program** | `#program` | Section 6 (Fasilitas Umum & Prestasi Stunting) |
| **Berita** | `#berita` | Section 7 (Kabar & Pengumuman Desa) |
| **Galeri** | `#galeri` | Section 8 (Dokumentasi & Budaya) |
| **Kontak** *(CTA Button)* | `#kontak` | Section 9 (Peta & Kontak Kantor Desa) |

---

## 4. Design System & Panduan Identitas Visual

Konsep visual yang diusung adalah **"Modern Rural & Eco-Heritage"** — bersih, berwibawa sebagai situs pemerintahan desa, namun tetap terasa hangat, hijau, dan merepresentasikan kekayaan alam perkebunan, air terjun, serta budaya Suku Kaili di pesisir barat Donggala.

### 4.1 Palet Warna

| Peran Warna | Nama Token | Kode Hex | Penggunaan Utama |
| :--- | :--- | :--- | :--- |
| **Primary** | Emerald Forest | `#14532D` | Tombol utama, header/aksen institusional, badge utama, warna identitas agraris & hutan Sipeso |
| **Primary Hover / Light** | Leaf Green | `#166534` / `#DCFCE7` | Hover tombol utama, latar belakang badge & ikon |
| **Secondary** | Donggala Teal | `#0F766E` | Aksen sub-section wisata air terjun, tautan sekunder, highlight data wilayah |
| **Accent** | Warm Harvest Amber | `#D97706` | Highlight prestasi/penghargaan, garis aksen budaya, badge kategori penting |
| **Background Main** | Pure Canvas | `#FFFFFF` | Latar belakang utama section |
| **Background Alt** | Soft Mist | `#F8FAFC` | Latar belakang selang-seling antar section untuk pemisah visual yang lembut |
| **Border / Divider** | Slate Line | `#E2E8F0` | Garis kartu (*card border*), pemisah tabel, divider footer |
| **Text Primary** | Deep Slate | `#0F172A` | Judul utama (H1–H3) dan teks penting |
| **Text Secondary** | Muted Slate | `#475569` | Paragraf isi, deskripsi kartu, keterangan meta |

### 4.2 Tipografi
- **Heading Font:** `Plus Jakarta Sans` (Weight: 600, 700, 800) — modern, geometris, tegas untuk judul resmi pemerintahan & nama desa.
- **Body Font:** `Inter` (Weight: 400, 500, 600) — sangat nyaman dibaca pada ukuran teks kecil hingga panjang di layar seluler.

| Skala | Desktop | Mobile | Line-Height | Penggunaan |
| :--- | :--- | :--- | :--- | :--- |
| **Display / H1** | `48px–56px` | `32px–36px` | `1.15` | Judul utama Hero Section |
| **Heading H2** | `32px–36px` | `26px–28px` | `1.25` | Judul setiap Section |
| **Heading H3** | `20px–22px` | `18px–20px` | `1.35` | Judul kartu, sub-bagian |
| **Body Regular** | `16px` | `15px` | `1.65` | Paragraf deskripsi & narasi |
| **Caption / Badge** | `12px–14px` | `12px–13px` | `1.4` | Tanggal berita, label kategori, meta info |

### 4.3 Layout, Spacing & Responsivitas
- **Container Max-Width:** `1200px` (atau `max-w-7xl`), padding horizontal `16px` (mobile), `24px` (tablet), `32px` (desktop).
- **Section Vertical Padding:** `64px` (mobile) dan `96px` (desktop).
- **Border Radius:** `12px`–`16px` untuk kartu konten (*card*), `9999px` (pill) untuk badge kategori, `8px`–`10px` untuk tombol.
- **Breakpoints Standar:**
  - Mobile: `< 640px` (1 kolom)
  - Tablet: `640px – 1023px` (2 kolom)
  - Desktop: `>= 1024px` (3–4 kolom sesuai kebutuhan section)

---

## 5. Spesifikasi Detail UI Tiap Section

Bagian ini menjabarkan secara rinci rancangan antarmuka (**tata letak, elemen UI, konten spesifik Desa Sipeso, dan interaksi**) untuk setiap section dari atas ke bawah.

---

### Section 0: Header / Navigation Bar

- **Tujuan Section:** Memberikan identitas resmi website secara instan dan menyediakan navigasi cepat ke seluruh bagian halaman tanpa membingungkan pengunjung.
- **Tata Letak:**
  - **Desktop:** Bar horizontal penuh (`height: 72px`), posisi `sticky top-0 z-50`. Sisi kiri berisi logo & nama desa; sisi tengah/kanan berisi 7 link navigasi; sisi paling kanan berisi tombol CTA `Hubungi Desa`.
  - **Mobile:** Logo & nama desa di sisi kiri, tombol ikon hamburger (`44x44px`) di sisi kanan. Saat ditekan, muncul *slide-down/side drawer* dengan daftar menu vertikal penuh dan tombol CTA di bagian bawah drawer.
- **Elemen & Komponen UI:**
  1. **Brand Block:** Logo Kabupaten Donggala / Lambang Desa Sipeso (`40x40px`) + 2 baris teks: `Desa Sipeso` (bold) dan sub-teks kecil `Kec. Sindue Tobata, Kab. Donggala`.
  2. **Navigation Links:** `Beranda`, `Profil`, `Pemerintahan`, `Potensi`, `Program`, `Berita`, `Galeri`.
  3. **Primary Action Button:** Tombol solid kecil `Kontak` (scroll ke `#kontak`).
- **Interaksi & State:**
  - **Default (di atas Hero):** Latar transparan dengan teks putih dan gradient tipis di atas agar tetap terbaca.
  - **Scrolled (`scrollY > 40px`):** Berubah halus menjadi latar putih (`bg-white/95 backdrop-blur-md`) dengan *subtle drop shadow* dan teks berwarna gelap (`#0F172A`).
  - **Active Scrollspy:** Link menu yang sedang berada di viewport mendapatkan indikator garis bawah hijau (`#14532D`) dan teks tebal.

---

### Section 1: Hero Banner (`#beranda`)

- **Tujuan Section:** Menciptakan kesan pertama yang kuat tentang keindahan alam, identitas wilayah, dan kehangatan Desa Sipeso, sekaligus mengarahkan pengunjung langsung ke informasi utama.
- **Tata Letak:**
  - **Desktop:** Tinggi `85vh`–`92vh` (`min-height: 620px`), gambar latar *full-bleed* dengan *dark gradient overlay* (`rgba(15, 23, 42, 0.65)` di kiri/bawah agar teks sangat kontras). Blok teks rata kiri (*max-width: 680px*), ditambah *floating Quick-Info Bar* horizontal menempel di tepi bawah hero.
  - **Mobile:** Tinggi `auto` (`min-height: 580px`), teks rata kiri/tengah dengan padding atas yang cukup dari navbar, tombol CTA bertumpuk (*stacked*) atau sejajar penuh, dan *Quick-Info Bar* berubah menjadi 2x2 grid ringkas.
- **Elemen & Komponen UI:**
  1. **Location Pill Badge:** Ikon pin lokasi + teks `Kecamatan Sindue Tobata • Kabupaten Donggala`.
  2. **Headline (H1):** `"Selamat Datang di Website Resmi Desa Sipeso"`
  3. **Subheadline:** `"Desa agraris yang asri di pesisir barat Donggala — memadukan potensi perkebunan unggulan, pesona ekowisata alam, dan harmoni budaya masyarakat Kaili."`
  4. **Action Button Group:**
     - Tombol Utama (Solid Emerald): `Jelajahi Profil Desa` (scroll ke `#profil`).
     - Tombol Sekunder (Outline Putih Transparan): `Lihat Potensi Wisata` (scroll ke `#potensi`).
  5. **Quick-Info Strip (Bagian Bawah Hero):** 3–4 info cepat dalam bar semi-transparan:
     - Jam Layanan Kantor: `Senin–Jumat, 08.00–15.00 WITA` *(placeholder)*
     - Kode Pos: `94343`
     - Kode Wilayah: `72.03.25.2005`
- **Aset Visual:** Foto resolusi tinggi lanskap alam/perkebunan/Air Terjun Desa Sipeso (dilengkapi fallback gradient hijau-teal jika foto belum tersedia).
- **Interaksi:** *Subtle fade-up entrance* saat halaman dimuat dan tombol *scroll indicator* di pojok/tengah bawah.

---

### Section 2: Ringkasan Profil & Statistik Kunci (`#profil`)

- **Tujuan Section:** Menyajikan data identitas dan demografi utama Desa Sipeso dalam format angka/kartu yang mudah dipindai (*scannable*) dalam hitungan detik.
- **Tata Letak:**
  - **Desktop:** 4 kartu sejajar dalam 1 baris (*4-column grid*, gap `24px`), sedikit tumpang tindih (*negative top margin* ringan opsional) atau tepat di bawah Hero dengan latar putih bersih.
  - **Tablet:** Grid 2x2.
  - **Mobile:** Grid 2x2 ringkas atau 1 kolom vertikal agar angka tetap besar dan jelas.
- **Elemen & Komponen UI:**
  - Setiap kartu (*Stat Card*) memiliki: latar putih, border tipis `#E2E8F0`, sudut membulat `16px`, kotak ikon berlatar `#DCFCE7` di kiri atas, angka besar (*bold*), dan label keterangan di bawahnya.
  - **4 Kartu Statistik Utama:**
    1. **Luas Wilayah:** `37,96 km²` — *Cakupan wilayah administratif desa*
    2. **Pembentukan Desa:** `Tahun 2007` — *Perda Kab. Donggala No. 24/2007*
    3. **Pembagian Wilayah:** `[3+] Dusun` — *Dusun I, Dusun II, Dusun III (Placeholder konfirmasi)*
    4. **Jumlah Penduduk:** `[X.XXX] Jiwa` — *Data kependudukan tahun berjalan (Placeholder)*
- **Interaksi:** Hover ringan (*card lift* `-2px` + perubahan warna border ke `#14532D/30`). Opsional animasi *count-up* halus saat masuk viewport.

---

### Section 3: Tentang Desa, Sejarah & Visi Misi

- **Tujuan Section:** Menceritakan latar belakang historis, kondisi geografis, identitas kultural Suku Kaili, serta arah pembangunan Desa Sipeso melalui Visi dan Misi resmi.
- **Tata Letak:**
  - Latar section `#F8FAFC` (*Soft Mist*).
  - **Blok Atas (Tentang & Sejarah) — Desktop:** Layout 2 kolom asimetris (Kiri 55%: teks narasi sejarah & kondisi geografis; Kanan 45%: kolase foto desa / ilustrasi peta lokasi Sindue Tobata dengan badge tahun `2007`). Di **Mobile**, gambar muncul di atas lalu diikuti narasi.
  - **Blok Bawah (Visi & Misi) — Desktop:** Layout 2 kolom seimbang (50% Kartu Visi berlatar hijau tua `#14532D` teks putih; 50% Kartu Misi berlatar putih dengan daftar bernomor/ikon centang). Di **Mobile**, bertumpuk vertikal (Visi di atas, Misi di bawah).
- **Elemen & Komponen UI:**
  1. **Section Header:** Label kecil (*eyebrow*) `TENTANG DESA` + Heading H2 `Mengenal Lebih Dekat Desa Sipeso`.
  2. **Narasi Sejarah & Identitas:** Menjelaskan pembentukan Desa Sipeso berdasarkan **Perda Kabupaten Donggala Nomor 24 Tahun 2007** di wilayah Kecamatan Sindue Tobata, kondisi topografi pemukiman-perkebunan-perbukitan, serta kearifan lokal masyarakat Suku Kaili.
  3. **Info Chip Geografis:** 3 chip kecil di bawah narasi: `Kec. Sindue Tobata`, `Kode Kemendagri 72.03.25.2005`, `Kode Pos 94343`.
  4. **Kartu Visi:** Ikon kutipan + teks visi resmi desa (`[Placeholder: Visi Resmi Kepala Desa Sipeso Periode Berjalan]`).
  5. **Kartu Misi:** 4–5 poin misi pembangunan desa (tata kelola pemerintahan transparan, pemberdayaan petani & UMKM, pengembangan ekowisata, peningkatan kesehatan & pendidikan).
- **Interaksi:** Statis dan mudah dibaca; jika teks sejarah cukup panjang, gunakan tombol `Baca Selengkapnya` (*expand/collapse* Vanilla JS) agar tinggi halaman tetap proporsional.

---

### Section 4: Pemerintahan & Struktur Perangkat Desa (`#pemerintahan`)

- **Tujuan Section:** Menampilkan transparansi tata kelola pemerintahan desa, sosok pimpinan/perangkat desa, dan informasi lembaga desa agar warga mengetahui penanggung jawab pelayanan.
- **Tata Letak:**
  - Latar section `#FFFFFF`.
  - **Sub-blok A (Sambutan Kepala Desa):** Kartu horizontal lebar penuh (Desktop: foto potret Kepala Desa rasio 3:4 di kiri 30%, kutipan sambutan & nama jabatan di kanan 70%; Mobile: foto bulat/persegi di atas, teks di bawah).
  - **Sub-blok B (Grid Perangkat Desa):** Desktop 4 kolom, Tablet 2 kolom, Mobile 2 kolom (atau horizontal scroll carousel yang rapi).
  - **Sub-blok C (Lembaga Kemasyarakatan Desa):** Baris pill/kartu kecil horizontal menampilkan BPD, PKK, Karang Taruna, LPM, Posyandu, dan BUMDes.
- **Elemen & Komponen UI:**
  1. **Section Header:** Eyebrow `PEMERINTAHAN` + H2 `Struktur Perangkat Desa Sipeso`.
  2. **Kartu Sambutan Kepala Desa:** Foto formal, kutipan singkat sambutan, nama lengkap (`[Placeholder: Nama Kepala Desa Aktif]`), dan jabatan `Kepala Desa Sipeso`.
  3. **Kartu Profil Perangkat (Profile Card):** Foto rasio `1:1` atau `4:5` (dengan placeholder siluet rapi jika belum ada foto), Nama Lengkap, dan Badge Jabatan:
     - Sekretaris Desa
     - Kepala Urusan (Kaur) Keuangan, Tata Usaha & Umum, Perencanaan
     - Kepala Seksi (Kasi) Pemerintahan, Kesejahteraan, Pelayanan
     - Kepala Dusun I, Kepala Dusun II, Kepala Dusun III
  4. **Badge Lembaga Desa:** Daftar lembaga mitra pemerintahan desa (BPD, TP-PKK, BUMDes Sipeso, Posyandu, Karang Taruna).
- **Interaksi:** Tab filter sederhana (`Semua`, `Perangkat Inti`, `Kepala Dusun`) menggunakan Vanilla JS agar tampilan tetap ringkas meskipun jumlah perangkat desa banyak.

---

### Section 5: Potensi Desa — Pertanian, Perkebunan & Ekowisata (`#potensi`)

- **Tujuan Section:** Menjadi etalase utama unggulan Desa Sipeso untuk menarik perhatian wisatawan, mitra usaha, dan masyarakat umum terhadap kekayaan alam serta hasil bumi desa.
- **Tata Letak:**
  - Latar section `#F8FAFC`.
  - Header section rata tengah diikuti **Tab Switcher** (`Semua Potensi`, `Pertanian & Perkebunan`, `Ekowisata & Budaya`).
  - **Blok Highlight Utama (Featured Spotlight):** 1 kartu besar horizontal (*2 kolom di Desktop*) khusus menyoroti **Air Terjun Desa Sipeso** sebagai ikon wisata alam desa.
  - **Grid Kartu Potensi:** Desktop 3 kolom, Tablet 2 kolom, Mobile 1 kolom.
- **Elemen & Komponen UI:**
  1. **Featured Card — Air Terjun Desa Sipeso:**
     - Foto lebar rasio `16:9` di sisi kiri dengan badge `Ikon Wisata Alam`.
     - Deskripsi potensi ekowisata Air Terjun Desa Sipeso, keasrian kawasan perbukitan/hutan, peluang agrowisata pedesaan, serta tag informasi (`Wisata Alam`, `Akses Darat`, `Sindue Tobata`).
  2. **Kartu Komoditas & Potensi Lainnya (Grid 3 Kolom):**
     - **Perkebunan Kelapa:** Kelapa dalam sebagai salah satu komoditas penopang ekonomi warga.
     - **Perkebunan Kakao:** Potensi budidaya kakao unggulan pesisir barat Donggala.
     - **Cengkeh & Tanaman Pangan:** Budidaya cengkeh, jagung, serta tanaman palawija/hortikultura.
     - **Budaya & Kearifan Lokal Kaili:** Tradisi gotong royong, adat istiadat, dan kesenian lokal Suku Kaili.
     - **Produk Olahan & BUMDes:** `[Placeholder: Produk UMKM / Unit Usaha BUMDes Sipeso]`.
  - Setiap kartu terdiri dari: gambar rasio `16:10`, badge kategori berwarna, judul H3, dan deskripsi singkat 2–3 baris.
- **Interaksi:** Klik tab filter menyaring kartu secara instan tanpa reload halaman (*Vanilla JS* dengan transisi opacity halus).

---

### Section 6: Fasilitas Umum, Program & Prestasi Desa (`#program`)

- **Tujuan Section:** Menunjukkan ketersediaan infrastruktur sosial dasar di Desa Sipeso serta menyoroti capaian positif pemerintahan desa dalam meningkatkan kesejahteraan warga.
- **Tata Letak:**
  - Latar section `#FFFFFF`.
  - **Banner Highlight Prestasi (Bagian Atas):** Kartu *callout* lebar penuh dengan aksen warna Amber/Emerald (`border-l-4 border-amber-500`) menyoroti capaian **Penurunan Angka Stunting Desa Sipeso**.
  - **Grid Fasilitas Umum (Bagian Bawah):** Desktop 3 kolom (6 kartu), Tablet 2 kolom, Mobile 1 kolom.
- **Elemen & Komponen UI:**
  1. **Achievement Banner:** Ikon piala/penghargaan + judul `Apresiasi Program Intervensi Penurunan Stunting` + ringkasan sinergi Pemerintah Desa Sipeso bersama Puskesmas, Posyandu, dan Kecamatan Sindue Tobata.
  2. **Kartu Fasilitas Desa (Icon + Info Card):**
     - **Pendidikan Anak Usia Dini:** TK/PAUD PKK Sipeso.
     - **Pendidikan Dasar:** Sekolah Dasar Negeri di wilayah Sipeso `[Placeholder: Nama SD]`.
     - **Kesehatan Masyarakat:** Posyandu & layanan kesehatan desa `[Placeholder: Polindes/Pustu]`.
     - **Sarana Ibadah:** Masjid & tempat ibadah di tiap dusun `[Placeholder: Jumlah/Nama]`.
     - **Ekonomi Desa:** Badan Usaha Milik Desa (BUMDes) Sipeso.
     - **Kantor Pelayanan Desa:** Kantor Desa Sipeso sebagai pusat administrasi warga.
  - Setiap kartu memuat ikon vektor, judul kategori, rincian singkat, dan status/lokasi dusun.
- **Interaksi:** Hover state lembut pada kartu fasilitas.

---

### Section 7: Berita & Pengumuman Desa (`#berita`)

- **Tujuan Section:** Memberikan ruang informasi terkini bagi warga mengenai kegiatan desa, gotong royong, musyawarah desa (Musdes), posyandu, maupun pengumuman resmi secara statis.
- **Tata Letak:**
  - Latar section `#F8FAFC`.
  - **Desktop:** Grid 3 kolom (3–6 kartu artikel statis terbaru).
  - **Tablet:** Grid 2 kolom.
  - **Mobile:** 1 kolom bertumpuk.
- **Elemen & Komponen UI:**
  1. **Section Header:** Eyebrow `KABAR DESA` + H2 `Berita & Pengumuman Terbaru`.
  2. **News Card:**
     - Gambar thumbnail rasio `16:10` dengan *lazy loading*.
     - Baris meta: Badge kategori (`Kegiatan`, `Pengumuman`, `Kesehatan`, `Pembangunan`) + Tanggal publikasi (ikon kalender).
     - Judul artikel (maksimal 2 baris, *line-clamp-2*).
     - Cuplikan ringkas (maksimal 3 baris, *line-clamp-3*).
     - Tautan aksi `Baca Selengkapnya →`.
  3. **Article Detail Modal (Vanilla JS):** Karena web bersifat statis (*single-page*), mengklik `Baca Selengkapnya` akan membuka **Modal Overlay** bersih yang menampilkan gambar penuh, judul, tanggal, penulis (`Admin Desa Sipeso`), dan isi lengkap artikel statis (disimpan di array objek `data/content.js` atau atribut HTML).
- **Konten Contoh Awal (Placeholder Realistis):**
  1. *Sinergi Posyandu & Pemerintah Desa Sipeso dalam Program Pencegahan Stunting*
  2. *Kerja Bakti Pemeliharaan Akses Jalan Kebun dan Lingkungan Dusun*
  3. *Pengumuman Jadwal Pelayanan Administrasi Kantor Desa Sipeso*
- **Interaksi:** Klik kartu membuka modal detail; modal dapat ditutup via tombol `X`, klik area backdrop, atau tombol `Esc` pada keyboard.

---

### Section 8: Galeri Foto Desa (`#galeri`)

- **Tujuan Section:** Menyajikan dokumentasi visual autentik kehidupan masyarakat, keindahan alam, budaya, dan pembangunan di Desa Sipeso.
- **Tata Letak:**
  - Latar section `#FFFFFF`.
  - Filter pill horizontal di atas galeri: `Semua`, `Alam & Wisata`, `Kegiatan Warga`, `Budaya`, `Infrastruktur`.
  - **Desktop:** Grid 3 atau 4 kolom (*aspect-ratio seragam 4:3* atau *masonry* teratur, 6–8 foto).
  - **Mobile:** Grid 2 kolom agar pengunjung tidak terlalu panjang menggulir halaman.
- **Elemen & Komponen UI:**
  1. **Gallery Tile:** Foto dengan sudut membulat `12px`, efek zoom halus (`scale-105`) saat di-hover, dan overlay caption singkat di bagian bawah saat hover.
  2. **Lightbox Viewer (Vanilla JS):** Tampilan layar penuh gelap (`bg-slate-950/90`) menampilkan foto ukuran penuh, caption deskripsi foto, tombol navigasi `Sebelumnya` / `Berikutnya`, indikator urutan (`2 / 8`), dan tombol tutup.
- **Interaksi:** Filter kategori berbasis JS + Lightbox interaktif dengan dukungan navigasi keyboard (`ArrowLeft`, `ArrowRight`, `Escape`).

---

### Section 9: Peta Wilayah & Kontak Kantor Desa (`#kontak`)

- **Tujuan Section:** Memudahkan warga dan pengunjung luar daerah menemukan lokasi geografis Desa Sipeso serta menghubungi kantor desa secara langsung tanpa memerlukan backend form.
- **Tata Letak:**
  - Latar section `#F8FAFC`.
  - **Desktop:** Layout 2 kolom (Kiri 55%: Embed Google Maps interaktif + ringkasan batas wilayah; Kanan 45%: Kartu Informasi Kontak, Alamat, Jam Layanan, & Tombol Aksi Langsung).
  - **Mobile:** Peta di atas (`height: 280px`), diikuti Kartu Kontak di bawahnya.
- **Elemen & Komponen UI:**
  1. **Google Maps Embed Container:** `<iframe>` Google Maps mengarah ke **Desa Sipeso, Kecamatan Sindue Tobata, Kabupaten Donggala, Sulawesi Tengah** (`rounded-2xl overflow-hidden shadow-sm`), disertai tombol `Buka di Google Maps`.
  2. **Ringkasan Batas & Lokasi:** Info singkat akses jalan darat wilayah Kecamatan Sindue Tobata dan letak di pesisir barat Donggala.
  3. **Kartu Kontak Resmi:**
     - **Alamat Kantor Desa:** `Desa Sipeso, Kec. Sindue Tobata, Kab. Donggala, Sulawesi Tengah 94343`
     - **Jam Pelayanan:** `Senin – Jumat, 08.00 – 15.00 WITA` *(placeholder)*
     - **Email Resmi:** `[Placeholder: pemdes.sipeso@gmail.com / desa@sipeso.desa.id]`
     - **Nomor Telepon / WhatsApp:** `[Placeholder: +62 8xx-xxxx-xxxx]`
  4. **Direct Action Buttons (Pengganti Backend Form):**
     - Tombol Utama Hijau (`Hubungi via WhatsApp`): mengarah ke `https://wa.me/628xxxxxxxxxx?text=Halo%20Admin%20Desa%20Sipeso...`
     - Tombol Sekunder (`Kirim Email`): mengarah ke `mailto:...`
- **Interaksi:** Klik tombol WhatsApp/Email membuka aplikasi terkait di tab baru; peta mendukung zoom/pan standar Google Maps.

---

### Section 10: Footer

- **Tujuan Section:** Menutup halaman secara profesional dengan identitas resmi pemerintahan desa, tautan navigasi ulang, serta rujukan portal instansi daerah.
- **Tata Letak:**
  - Latar gelap elegan (`#0F172A` atau `#0B3B24` hijau hutan sangat gelap) dengan teks terang (`#E2E8F0`).
  - **Desktop:** 4 kolom (`Brand & Deskripsi Singkat` 35%, `Navigasi Cepat` 20%, `Informasi Wilayah` 25%, `Tautan Instansi` 20%), diikuti *bottom bar* hak cipta.
  - **Mobile:** 1 kolom bertumpuk rapi dengan jarak antar grup yang jelas.
- **Elemen & Komponen UI:**
  1. **Kolom 1 (Identitas):** Logo + `Pemerintah Desa Sipeso`, deskripsi 2 kalimat, dan ikon media sosial desa (`Facebook`, `Instagram`, `YouTube` — opsional jika tersedia).
  2. **Kolom 2 (Navigasi Cepat):** Tautan anchor ke `#beranda`, `#profil`, `#pemerintahan`, `#potensi`, `#program`, `#berita`, `#galeri`, `#kontak`.
  3. **Kolom 3 (Info Administrasi):** Kecamatan Sindue Tobata, Kabupaten Donggala, Provinsi Sulawesi Tengah, Kode Pos `94343`, Kode Kemendagri `72.03.25.2005`.
  4. **Kolom 4 (Tautan Terkait):** Portal Pemkab Donggala, BPS Kabupaten Donggala, Kemendesa PDTT.
  5. **Bottom Bar:** `© 2026 Pemerintah Desa Sipeso, Kec. Sindue Tobata, Kab. Donggala. Hak Cipta Dilindungi.` + tombol kecil `Kembali ke Atas ↑`.
- **Interaksi:** Tombol `Kembali ke Atas` melakukan *smooth scroll* ke `#beranda`.

---

## 6. Spesifikasi Teknis Web Statis & Kebutuhan Non-Fungsional

### 6.1 Rekomendasi Struktur Folder Proyek (`D:\laragon\www\web-sipeso`)
```text
web-sipeso/
├── docs/
│   └── PRD-Website-Desa-Sipeso.md      # Dokumen PRD & UI Plan ini
├── index.html                           # Halaman utama website profil desa statis
├── assets/
│   ├── css/
│   │   └── style.css                    # Custom CSS / output build Tailwind CSS
│   ├── js/
│   │   ├── data.js                      # Data statis (berita, galeri, perangkat desa) agar mudah diedit
│   │   └── main.js                      # Interaksi UI (navbar, mobile drawer, tabs, modal, lightbox)
│   └── images/
│       ├── hero/                        # Foto hero lanskap & Air Terjun Sipeso (.webp)
│       ├── perangkat/                   # Foto perangkat desa (.webp)
│       ├── potensi/                     # Foto komoditas & ekowisata (.webp)
│       ├── berita/                      # Thumbnail berita statis (.webp)
│       ├── galeri/                      # Foto dokumentasi desa (.webp)
│       └── logo-donggala.png            # Lambang Kabupaten Donggala / Desa Sipeso
└── favicon.ico                          # Ikon tab browser
```

> **Tips Pemeliharaan Web Statis:** Memisahkan daftar Perangkat Desa, Berita, dan Galeri ke dalam `assets/js/data.js` (atau langsung rapi di `index.html`) memudahkan operator desa memperbarui teks/foto di kemudian hari tanpa harus merombak struktur HTML utama.

### 6.2 Kebutuhan Non-Fungsional
1. **Performa & Kecepatan Akses:**
   - Target skor **Google Lighthouse**: Performance `>= 90`, Accessibility `>= 90`, Best Practices `>= 90`, SEO `>= 95`.
   - Seluruh gambar di bawah *fold* (mulai Section 3 ke bawah) wajib menggunakan `loading="lazy"` dan format modern `.webp` (ukuran optimal `< 200 KB` per gambar).
2. **Aksesibilitas (*Accessibility*):**
   - Rasio kontras warna teks minimal **4.5:1** (WCAG AA).
   - Penggunaan elemen HTML semantik (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
   - Setiap gambar wajib memiliki atribut `alt` deskriptif dan tombol ikon wajib memiliki `aria-label`.
3. **SEO Lokal (*Local Search Optimization*):**
   - `<title>`: `Website Profil Resmi Desa Sipeso — Kec. Sindue Tobata, Kab. Donggala`
   - `<meta name="description">`: Memuat kata kunci *Desa Sipeso*, *Sindue Tobata*, *Donggala*, *Sulawesi Tengah*, *Air Terjun Sipeso*.
   - Tag *Open Graph* (`og:title`, `og:description`, `og:image`) agar tampilan rapi saat link dibagikan melalui WhatsApp dan Facebook.
4. **Kompatibilitas Browser:** Mendukung versi modern Chrome, Edge, Firefox, Safari (Desktop & Mobile).

---

## 7. Rencana Kerja Pembuatan Website (Development Plan)

Rencana implementasi dibagi menjadi 4 tahap agar pembangunan berjalan terukur:

| Tahap | Fokus Pekerjaan | Deliverable Utama |
| :--- | :--- | :--- |
| **Tahap 1: Setup & Fondasi** | Pembuatan struktur folder proyek, setup Tailwind CSS / stylesheet tokens (warna, tipografi Google Fonts), serta penyiapan gambar placeholder & ikon (Lucide/Heroicons). | Struktur direktori rapi, `index.html` boilerplate, konfigurasi tema visual. |
| **Tahap 2: Kerangka Global & Atas** | Pembuatan **Section 0 (Navbar)**, **Section 1 (Hero Banner)**, **Section 2 (Statistik Kunci)**, **Section 3 (Sejarah & Visi Misi)**, dan **Section 10 (Footer)**. | Tampilan *above-the-fold* dan identitas utama desa selesai & responsif. |
| **Tahap 3: Konten Inti & Interaksi JS** | Pembuatan **Section 4 (Pemerintahan)**, **Section 5 (Potensi Desa)**, **Section 6 (Fasilitas & Stunting)**, **Section 7 (Berita + Modal)**, **Section 8 (Galeri + Lightbox)**, **Section 9 (Peta & Kontak)**, serta seluruh skrip interaksi di `main.js`. | Seluruh 11 section tampil lengkap beserta fitur filter, modal berita, lightbox, dan mobile drawer. |
| **Tahap 4: Uji Kualitas & Finalisasi Data** | Uji responsivitas (mobile 360px, tablet 768px, desktop 1280px+), optimasi ukuran gambar ke `.webp`, audit Lighthouse/SEO, serta penggantian seluruh `[Placeholder]` dengan data & foto resmi Desa Sipeso. | Website profil statis siap rilis (*production-ready*) ke hosting statis (GitHub Pages / Netlify / Cloudflare Pages / cPanel). |

---

## 8. Checklist Pengumpulan Aset & Data dari Pihak Desa

Sebelum website dipublikasikan ke domain resmi (misal `sipeso.desa.id`), berikut daftar data yang perlu dikonfirmasi dari Kantor Desa Sipeso:

- [ ] **Identitas Visual:** File logo resmi Kabupaten Donggala / logo Desa Sipeso (PNG transparan).
- [ ] **Demografi Terbaru:** Jumlah penduduk, jumlah Kepala Keluarga (KK), jumlah dusun beserta nama resmi tiap dusun.
- [ ] **Visi & Misi Resmi:** Teks Visi dan Misi Kepala Desa Sipeso periode berjalan.
- [ ] **Data Pemerintahan:** Daftar nama, jabatan, dan pasfoto perangkat desa (Kepala Desa, Sekdes, Kaur, Kasi, Kepala Dusun) + kata sambutan Kepala Desa.
- [ ] **Dokumentasi Foto Asli:** Foto lanskap desa, **Air Terjun Desa Sipeso**, aktivitas perkebunan (kelapa/kakao/cengkeh), kantor desa, TK/PAUD PKK Sipeso, Posyandu/kegiatan warga, dan tradisi budaya lokal.
- [ ] **Informasi Kontak & Layanan:** Alamat rinci kantor desa, titik koordinat Google Maps Kantor Desa Sipeso, jam operasional layanan, nomor WhatsApp resmi pelayanan/admin, dan email resmi desa.
