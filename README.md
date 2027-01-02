# Narzetts Portfolio — Dennis Naufal Orlando

Website portfolio pribadi milik **Dennis Naufal Orlando (Narzetts)** yang berisi profil, riwayat pendidikan dan organisasi, prestasi, keahlian, tools, dokumentasi **28 proyek**, kontak, serta **Galeri Foto** berisi **7 album dan 533 foto** yang tampil inline di section Projects.

Seluruh situs dibangun dengan **HTML5, CSS3, dan JavaScript vanilla** (tanpa framework, tanpa build tool, tanpa backend) dan dapat dijalankan langsung dari browser maupun dari web server statis.

| Ringkasan | Keterangan |
| :--- | :--- |
| Pemilik | Dennis Naufal Orlando (Narzetts) |
| Peran | Web Developer, UI Designer, Video Editor |
| Halaman utama | `index.html` — portfolio satu halaman dengan 6 kartu kategori (termasuk Dokumentasi inline) |
| Halaman galeri lama | `galeri/index.html` — pengalih ke `../index.html#dokumentasi` |
| Jumlah proyek | 28 proyek dalam 5 kategori |
| Jumlah album | 7 album, 533 foto (180 individu, 353 kelompok) |
| Teknologi | HTML5, CSS3, JavaScript ES6+ |
| Pihak ketiga | Google Fonts (Space Grotesk, Space Mono), JSZip (vendor lokal), font Nunito Sans (lokal) |
| Bahasa antarmuka | Indonesia |
| Tema | Gelap: Neo-Brutalist Cyberpunk hitam, lime `#ccff00`, pink `#ff3366`, cyan `#00d4ff`; Terang: `#f4f4ec`, `#4f6b00`, `#d11a45`, `#006d87`; dapat diganti lewat tombol di navbar |

---

## Daftar Isi

- [Tentang Proyek](#tentang-proyek)
- [Identitas dan Kontak](#identitas-dan-kontak)
- [Desain dan Design System](#desain-dan-design-system)
- [Halaman Utama: Portfolio](#halaman-utama-portfolio)
- [Halaman Galeri Foto](#halaman-galeri-foto)
- [Data Galeri](#data-galeri)
- [Data Proyek](#data-proyek)
- [Arsitektur JavaScript](#arsitektur-javascript)
- [Aksesibilitas dan Pintasan Keyboard](#aksesibilitas-dan-pintasan-keyboard)
- [Struktur Folder](#struktur-folder)
- [Cara Menjalankan Lokal](#cara-menjalankan-lokal)
- [SEO, PWA, dan Metadata](#seo-pwa-dan-metadata)
- [Optimasi dan Performa](#optimasi-dan-performa)
- [Keamanan dan Validasi Data](#keamanan-dan-validasi-data)
- [Ukuran dan Pengelolaan Aset](#ukuran-dan-pengelolaan-aset)
- [Kustomisasi dan Pemeliharaan](#kustomisasi-dan-pemeliharaan)
- [Catatan dan Batasan](#catatan-dan-batasan)
- [Kontak dan Lisensi](#kontak-dan-lisensi)

---

## Tentang Proyek

Narzetts Portfolio adalah situs statis satu halaman:

1. **Portfolio** (`index.html`) — halaman satu layar panjang berisi hero, About, Resume, Skills, Tools, Projects dengan 6 kartu kategori, modal detail proyek, dan panel Dokumentasi inline, Contact, serta footer. Data proyek disimpan di array `projectsData` pada `script.js`.
2. **Dokumentasi** — galeri foto 7 album/533 foto dirender inline di dalam section Projects (`#galeriPanel`) saat kartu **Dokumentasi** dibuka; skrip dan datanya dimuat malas (lazy) hanya pada pembukaan pertama. Markup dan CSS galeri dipindahkan ke `index.html` dan `style.css` (di-scope ke `.galeri-app`).
3. **Galeri lama** (`galeri/index.html`) — kini hanya halaman pengalih ke `../index.html#dokumentasi`; aset dan data galeri tetap berada di folder `galeri/`.

Pemilik saat ini tercatat sebagai mahasiswa **Politeknik Negeri Sriwijaya**, Jurusan Akuntansi, D4 Akuntansi Sektor Publik (September 2026–sekarang), setelah menempuh pendidikan di **SMAN 4 Lahat** (Juli 2023–Mei 2026). Situs menautkan Dokumentasi dari navbar, menu seluler, footer, tombol hero, dan kartu kategori **Dokumentasi**.

---

## Identitas dan Kontak

| Platform | Info | Tautan |
| :--- | :--- | :--- |
| Email | `narzetts@gmail.com` | `mailto:narzetts@gmail.com` |
| Instagram | `@dennaufal1` | `https://instagram.com/dennaufal1` |
| GitHub | `narzetts` | `https://github.com/narzetts` |
| LinkedIn | Dennis Naufal Orlando | `https://www.linkedin.com/in/dennis-naufal-orlando-2a2a363a7/` |

Kontak yang sama tampil di section Contact halaman utama, tombol sosial footer, dan tautan nama di hero (mengarah ke GitHub).

---

## Desain dan Design System

### Palet Warna

Token warna halaman utama didefinisikan di `:root` pada `style.css`; panel galeri inline memakai nama variabel berbeda yang didefinisikan pada `.galeri-app` di `style.css` (berkas `galeri/assets/css/style.css` tetap disimpan sebagai aset lama, tetapi tidak lagi dimuat oleh `index.html`). Nilai di bawah adalah tema gelap (bawaan); tema terang meng-override token yang sama lewat `html[data-theme="light"]` pada `:root` dan `.galeri-app`.

| Peran | Variabel halaman utama | Variabel galeri | Gelap | Terang |
| :--- | :--- | :--- | :--- | :--- |
| Latar utama | `--bg-primary` | `--bg` | `#000000` | `#f4f4ec` |
| Permukaan 1 | `--bg-surface` | `--surface` | `#0d0d0d` | `#ffffff` |
| Permukaan 2 | `--bg-surface-2` | `--surface-2` | `#141414` | `#e9e9df` |
| Permukaan 3 | `--bg-surface-3` | `--surface-3` | `#1c1c1c` | `#dcdcd0` |
| Aksen utama (lime) | `--primary` | `--primary` | `#ccff00` | `#4f6b00` |
| Aksen sekunder (pink) | `--accent` | `--accent` | `#ff3366` | `#d11a45` |
| Aksen tersier (cyan) | `--secondary` | `--secondary` | `#00d4ff` | `#006d87` |
| Teks utama | `--text-primary` | `--text` | `#ffffff` | `#12120f` |
| Teks sekunder | `--text-secondary` | `--text-2` | `#b0b0b0` | `#3f3f38` |
| Teks tersier | `--text-tertiary` | `--text-3` | `#8f8f8f` | `#5f5f55` |
| Border redup | `--text-muted` | `--muted` | `#444444` | `#8f8f83` |
| Garis kartu | — | `--line` | `#2a2a2a` | `#c9c9bc` |

Masing-masing aksen memiliki varian transparan `12%` (`--primary-dim`, `--accent-dim`, `--secondary-dim`) untuk latar ikon dan badge di kedua tema. Elemen dengan warna hardcoded juga disesuaikan pada mode terang: latar `.navbar.scrolled`, backdrop `.mobile-menu`, gradien/grid hero, angka kartu kategori aktif, `.project-image-preview-icon`, `.modal-preview`, taskbar/segmen/toast galeri, serta tombol navigasi lightbox. `html` memakai `color-scheme: dark` dan berubah menjadi `light` saat `data-theme="light"`.

Variabel lain di halaman utama: `--border-w: 3px`, `--shadow: 6px 6px 0 var(--primary)`, `--shadow-accent: 6px 6px 0 var(--accent)`, `--container: 1140px`, `--section-spacing: 100px`, `--transition: .3s cubic-bezier(.25,.46,.45,.94)`, `--ease-spring: cubic-bezier(.34,1.56,.64,1)`, dan `--spotlight-color: rgba(204,255,0,.18)` (terang: `rgba(79,107,0,.15)`). Panel `.galeri-app` memakai `--border: 3px`, `--maxw: 1240px`, `--gutter: clamp(16px, 4vw, 40px)`, dan `--ease`.

### Tipografi

| Penggunaan | Font | Sumber |
| :--- | :--- | :--- |
| Heading, judul section, tombol, angka display | `Space Grotesk` (400, 500, 600, 700) | Google Fonts |
| Body, label, metadata, kode, tombol kecil | `Space Mono` (400, 700) | Google Fonts |
| Teks pada frame foto hasil canvas | `Nunito Sans` (variable 200–1000, bobot 400 dan 600) | `galeri/assets/fonts/nunito-sans-latin.woff2` |

Halaman utama memuat Google Fonts dengan `display=swap`, `preconnect` ke `fonts.googleapis.com` dan `fonts.gstatic.com`. Label section, badge, dan tombol memakai huruf kapital dengan `letter-spacing`. Font Nunito Sans dideklarasikan lewat `@font-face` di `style.css` (path `galeri/assets/fonts/nunito-sans-latin.woff2`) dan hanya dipakai saat menggambar frame unduhan.

### Bahasa Visual

- **Border tebal 3px** pada kartu, tombol, navbar, dan pemisah; sudut komponen siku (tidak memakai `border-radius`, hanya kursor kustom yang berbentuk lingkaran).
- **Hard offset shadow** tanpa blur dengan variasi 2px–12px (mis. `6px 6px 0` untuk komponen utama, `8px 8px 0` lime untuk kartu proyek, tilt kartu album, dan tilt kartu foto, `10px 10px 0` lime untuk kartu kategori aktif, `12px 12px 0` pink untuk modal detail dan hover foto About) yang bergeser saat hover/fokus. Kartu lightbox memakai bayangan lembut `0 24px 60px rgba(0,0,0,.65)` dan berubah menjadi `5px 5px 0` pink pada layar ≤640px.
- **Garis tepi body** kiri-kanan 3px `var(--text-muted)` di halaman utama.
- **Grid overlay** halus pada latar hero (`hero-grid-overlay`, garis 50px transparan mengikuti `--primary`); grid 50px transparan 2,5% dari halaman galeri lama hanya tersisa di berkas arsip `galeri/assets/css/style.css` dan tidak dimuat.
- **Label uppercase** dan aksen utama untuk status aktif/terpilih; aksen sekunder untuk aksi hover; aksen tersier untuk fokus pada lightbox.
- **Scrollbar kustom** di halaman utama: track `var(--bg-primary)` (garis kiri 2px `var(--text-muted)`), thumb `var(--primary)` dengan border 2px `var(--bg-primary)`, hover `var(--accent)`.
- **Seleksi teks** berlatar `var(--primary)` dengan teks `var(--bg-primary)`.
- **Fokus keyboard** memakai outline 3px `var(--primary)` dengan offset 3px (`:focus-visible`); lightbox memakai outline `var(--secondary)`.
- **Gerak**: memakai token `--ease-spring` untuk bukaan modal, bottom sheet, indikator bottom navigation, hover ikon tools, dan transform kartu kategori; efek press memakai transform/shadow saat `:active`; spotlight kartu memakai `::after` radial gradient yang mengikuti `--spot-x`/`--spot-y`. `prefers-reduced-motion: reduce` mematikan spotlight, stagger, rolling number, shared element, FLIP, animasi keluar, animasi kartu kategori, serta animasi wipe tema (tema langsung berganti). Efek 3D tilt hanya aktif untuk pointer mouse dan tidak aktif saat reduced motion.

### Responsivitas dan Breakpoint

**Halaman utama (`style.css`)**

| Media query | Perubahan utama |
| :--- | :--- |
| `max-width: 1024px` | `--section-spacing: 80px`; jarak about/skills mengecil; tools grid 3 kolom |
| `max-width: 900px` | Padding dan ukuran huruf tautan desktop dirapatkan serta jarak `.nav-actions` menjadi 6px agar navbar dan tombol tema tetap muat |
| `max-width: 840px` | `.nav-links` disembunyikan; `.hamburger` dan `.mobile-menu` (bottom sheet) ditampilkan; tombol tema tetap tampil di samping hamburger (44×44px); bottom navigation fixed muncul di bawah bersama padding bawah body 64px + safe-area; back-to-top digeser ke atas bottom navigation |
| `max-width: 768px` | `--section-spacing: 64px`; hero tidak lagi min-height layar; about, skills, contact, footer jadi satu kolom; projects grid 1 kolom; tombol aksi proyek ≥44px |
| `max-width: 860px` | Grid kartu kategori tetap 3 kolom dengan area yang sama seperti desktop (Web Dev 2×2 di kiri, Dokumentasi/UI Design di kanan, 3 kartu sejajar di bawah); gap, padding bilah, dan ukuran huruf diperkecil; semua kartu tampil berwarna tanpa peredupan |
| `max-width: 560px` | Bento kategori menjadi 2 kolom: Web Dev penuh di baris pertama, Dokumentasi/UI Design berdampingan, Video/WordPress berdampingan, Spreadsheet penuh di baris terakhir; media Web Dev 16:9, Spreadsheet 21:8, teks kartu lebih kecil |
| `max-width: 480px` | Tools grid 2 kolom; statistik about 1 kolom; tombol hero vertikal penuh; back-to-top lebih rapat |
| `pointer: coarse` | Kursor kustom disembunyikan, kursor sistem dipakai |
| `prefers-reduced-motion: reduce` | Semua animasi/transisi dipersingkat menjadi 0,01ms; delay reveal/overlay direset; spotlight disembunyikan; smooth scroll dimatikan; efek JS (stagger, rolling number, shared element, FLIP, exit, drag) diganti kondisi instan |

**Panel galeri inline (`.galeri-app` di `style.css`)**

Aturan CSS galeri di-scope ke `.galeri-app` dan menggantikan gaya halaman galeri lama; tabel di bawah merangkum media query yang masih berlaku.

| Media query | Perubahan utama |
| :--- | :--- |
| `max-width: 960px` | Padding viewport lightbox mengecil |
| `max-width: 700px` | Toolbar dan pencarian album bertumpuk; kolom album adaptif (`minmax(min(100%, 260px), 1fr)`); tombol kecil, tab, segmen, dan pencarian ≥44px; bilah pilih tersusun grid 2 baris; area aman bawah (`safe-area-inset-bottom`) diperhitungkan |
| `max-width: 640px` | Topbar lightbox membungkus 2 baris; tombol sebelumnya/berikutnya pindah ke bawah tengah; kartu lightbox memakai shadow pink 5px; caption dibatasi 24vh |
| `max-height: 520px` | Topbar dan caption lightbox dipadatkan (layar pendek) |
| `pointer: coarse` | Tombol kecil, tab, dan segmen ≥44px; item menu 46px; tombol hapus pencarian 40×40px |
| `prefers-reduced-motion: reduce` | Smooth scroll dan seluruh animasi/transisi dimatikan; efek tilt kartu album dan foto dinonaktifkan |
| `@container (max-width: 150px)` | Skala teks dan logo kartu frame mengecil mengikuti lebar kartu |

---

## Halaman Utama: Portfolio

### Peta Section

Urutan elemen di `index.html`:

| Urutan | Elemen / Section | ID | Isi |
| :---: | :--- | :--- | :--- |
| 1 | Skip link | — | Tautan "Langsung ke konten" ke `#main` |
| 2 | Custom cursor | `cursorDot`, `cursorRing` | Kursor kustom (hanya pointer fine) |
| 3 | Page loader | `loader`, `loaderBar`, `loaderPercent` | Layar boot "NARZETTS / SYSTEM BOOTING..." dengan progress bar |
| 4 | Navbar | `navbar`, `navLinks`, `themeToggle`, `hamburger` | Logo, 7 tautan, tombol tema, tombol menu seluler |
| 5 | Mobile bottom sheet | `mobileMenu`, `mobileSheet`, `mobileSheetHandle` | Backdrop + lembar bawah berisi 7 tautan yang sama untuk layar kecil |
| 6 | Hero | `hero` | Nama, username, teks mengetik, 3 tombol aksi |
| 7 | About | `about` | Foto profil, 3 paragraf, 3 kartu statistik |
| 8 | Resume | `resume` | Pendidikan, pengalaman organisasi, 11 prestasi |
| 9 | Skills | `skills` | Programming dan Expertise |
| 10 | Tools | `tools` | 6 kartu tools dengan ikon |
| 11 | Projects | `projects` | 6 kartu kategori, panel proyek, panel galeri inline |
| 12 | Contact | `contact` | Email, Instagram, GitHub, LinkedIn |
| 13 | Footer | — | Brand, navigasi, sosial, hak cipta |
| 14 | Back to top | `backToTop` | Tombol kembali ke atas |
| 15 | Bottom navigation | `bottomNav` | Navigasi cepat 4 tautan (Home, Projects, Gallery, Contact) untuk layar ≤840px |
| 16 | Modal detail proyek | `modalOverlay` | Dialog detail proyek |

### Navbar, Bottom Sheet, dan Bottom Navigation

- Logo `NARZETTS` mengarah ke `#hero`.
- Tautan desktop di `.nav-links`: **About** (`#about`), **Resume** (`#resume`), **Skills** (`#skills`), **Tools** (`#tools`), **Projects** (`#projects`), **Gallery** (`#dokumentasi`), dan **Contact** (`#contact`, bergaya tombol `.nav-cta`).
- Tombol tema (`#themeToggle.theme-toggle`) berada di `.nav-actions` sebelum tombol hamburger. Ikon matahari tampil pada mode gelap (aksi menuju terang) dan ikon bulan pada mode terang (aksi menuju gelap); `aria-label`, `title`, dan ikon diperbarui oleh `script.js`.
- Menu seluler (`#mobileMenu`, `inert` saat tertutup) kini berupa **bottom sheet**: backdrop gelap ber-blur dengan lembar `.mobile-sheet` yang muncul dari bawah memakai transisi spring `--ease-spring`; tautan di dalamnya masuk bertahap (stagger). Tombol hamburger memiliki `aria-controls="mobileMenu"` dan `aria-expanded`, men-toggle kelas `.active` pada tombol dan menu, serta mengunci scroll body (`overflow: hidden`) selama terbuka.
- Bottom sheet dapat ditutup lewat tombol hamburger, klik backdrop, tombol `Escape` (fokus kembali ke hamburger), klik tautan, atau menggeser handle (`#mobileSheetHandle`, pointer capture + `touch-action: none`). Saat digeser, lembar mengikuti pointer tanpa transisi; dilepas dan menutup bila jarak geser >96px atau kecepatan >0,55px/ms, selain itu kembali ke posisi dengan spring.
- **Bottom navigation** (`#bottomNav`) fixed di bawah, hanya tampil pada lebar ≤840px: 4 tautan ikon + label **Home** (`#hero`), **Projects** (`#projects`), **Gallery** (`#dokumentasi`), **Contact** (`#contact`). Scroll spy memperbarui tautan aktif (`aria-current="location"`) dan indikator `.bottom-nav__indicator` meluncur dengan spring mengikuti lebar/posisi tautan aktif. Saat halaman mendekati dasar, Contact aktif; di dalam section Projects, Gallery aktif bila kategori Dokumentasi sedang terbuka, sedangkan bagian sebelum Projects memetakan ke Home. Posisi indikator dihitung ulang saat resize.
- Navbar mendapat kelas `.scrolled` setelah posisi scroll melewati 50px (latar, blur, dan garis bawah berubah sesuai CSS).
- Pada lebar ≤900px tautan desktop dirapatkan; pada lebar ≤840px tautan desktop disembunyikan dan hamburger ditampilkan, sementara tombol tema tetap terlihat.

### Tema Gelap/Terang

- Skrip inline kecil di `<head>` `index.html` (dijalankan sebelum `style.css` dimuat) menentukan tema awal: `localStorage["narzetts-theme"]` bila berisi `"dark"` atau `"light"`; jika tidak ada, mengikuti `prefers-color-scheme: light`, dengan bawaan `dark`. Skrip menetapkan `data-theme` pada `<html>` dan `meta[name="theme-color"]` untuk mencegah kilatan tema.
- Tema gelap memakai token di `:root` dan `.galeri-app`; tema terang meng-override token dan beberapa warna hardcoded lewat selektor `html[data-theme="light"]` di `style.css`.
- Tombol `#themeToggle` mengganti tema dan menyimpan pilihan ke `localStorage` dengan kunci `narzetts-theme`. Selama belum ada preferensi tersimpan, perubahan preferensi sistem (`matchMedia("(prefers-color-scheme: light)")`) ikut diikuti tanpa disimpan.
- `meta[name="theme-color"]` diperbarui menjadi `#000000` (gelap) atau `#f4f4ec` (terang); CSS mengatur `color-scheme: dark`/`light` mengikuti `data-theme`.
- Animasi wipe memakai View Transitions API (`document.startViewTransition`) dengan `clip-path: circle(0px …)` → `circle(radius …)` dari pusat tombol tema pada `::view-transition-new(root)` selama 620ms, tanpa crossfade bawaan. Bila API tidak tersedia, dipakai overlay `.theme-wipe-overlay` berwarna latar tema tujuan dengan animasi WAAPI `clip-path` yang sama lalu memudar. Saat `prefers-reduced-motion: reduce`, tema berganti langsung tanpa animasi. Selama transisi berjalan, klik tema berikutnya diabaikan.

### Hero

- Judul utama `<h1>`: **Narzetts**.
- Nama lengkap **Dennis Naufal Orlando** sebagai tautan ke GitHub.
- Baris terminal `> ` dengan teks berkedip yang mengetik tiga frasa bergantian: `Web Developer`, `Video Editor`, `UI Designer`.
- Tiga tombol aksi:
  - **Contact Me** → `#contact` (gaya primer).
  - **Galeri Foto** → `#dokumentasi` (gaya outline; membuka panel Dokumentasi inline).
  - **View GitHub** → `https://github.com/narzetts` (gaya outline, tab baru).
- Dekorasi latar: `.hero-bg` dengan `.hero-grid-overlay` dan empat `.hero-corner-mark` (sudut kiri atas, kanan atas, kiri bawah, kanan bawah).

### About

- Gambar profil `images/foto.webp` (736×899) di kolom kiri.
- Label section **About Me**, judul **Membangun Pengalaman Digital yang Bermakna**, dan tiga paragraf yang menjelaskan minat pada teknologi serta kreativitas digital.
- Tiga kartu statistik dengan rolling number (odometer):
  - **28 Projects** — nilai `data-count` disinkronkan otomatis dari `projectsData.length` saat `DOMContentLoaded`; HTML awal berisi `data-count="28"`.
  - **4 Tech Stack** — bahasa pemrograman di section Skills.
  - **6 Tools** — jumlah kartu di section Tools.
- Saat kartu terlihat (`IntersectionObserver`, threshold 0.5), setiap angka dibangun menjadi kolom digit `.roll-col` berisi strip `0–9` dua kali; strip bergulir ke digit tujuan dengan spring dan delay 90ms per digit, sedangkan `aria-label` berisi angka akhir. Jika `prefers-reduced-motion: reduce`, angka akhir langsung ditampilkan tanpa gulungan.

### Resume

**Pendidikan**

| Institusi | Program | Periode |
| :--- | :--- | :--- |
| SMAN 4 Lahat | Kurikulum Merdeka - Jurusan Umum | Juli 2023 - Mei 2026 |
| Politeknik Negeri Sriwijaya | Jurusan Akuntansi - D4 Akuntansi Sektor Publik | September 2026 - Sekarang |

**Pengalaman Organisasi**

| Organisasi | Peran | Periode |
| :--- | :--- | :--- |
| AETHER 2026 | Ketua Divisi Medinfo | November 2026 - Sekarang |
| DKM SMAN 4 Lahat | Wakil Ketua Seksi Bidang Dokumentasi | Februari 2025 - Maret 2026 |
| MPK SMAN 4 Lahat | Anggota Seksi Bidang Multimedia | September 2024 - September 2025 |
| Pelajar Penggerak Merah Putih | Anggota Angkatan 1 | November 2024 - Desember 2024 |

**Prestasi (11 entri)**

1. **Medali Emas** – OLIMFEST 2026 (Kompetisi Akuntansi Tingkat Nasional SMA)
2. **Medali Perak** – SOCIONOMIX 2025 (Ekonomi Tingkat Nasional SMA)
3. **Juara 1** – Lomba Cerdas Cermat Hari Anti Korupsi Sedunia 2025 Tingkat Kabupaten
4. **Juara 2** – FLS3N 2025 Cabang Film Pendek Tingkat Kabupaten
5. **Peraih Medali Perak** – Academy Science E-Olympic 2024 Bidang Ekonomi Tingkat Nasional SMA
6. **Peraih Medali Emas** – National Heroes Competition 2024 Bidang Ekonomi Tingkat Nasional SMA
7. **Peraih Medali Emas** – Olimpiade Sumpah Pemuda Indonesia (OSPI) 2024 Bidang Informatika Tingkat Nasional
8. **Peraih Medali Emas** – Olimpiade Akademik Nasional Kesaktian Pancasila 2024 Bidang Ekonomi Tingkat Nasional SMA
9. **Peraih Medali Emas** – Indonesian Youth Science Competition 2024 Bidang Informatika Tingkat Nasional SMA
10. **Peraih Medali Emas** – Science & Health Olympiad 2024 Bidang Informatika Tingkat Nasional SMA
11. **Peraih Medali Emas** – Olimpiade Siswa Indonesia (OSI) "Sumpah Pemuda 2023" Bidang Informatika Tingkat Nasional SMA

### Skills

- **Programming:** Javascript, PHP, SQL, Python.
- **Expertise:** Membuat Website, WordPress, Editing Video, UI/UX Design.

### Tools

Enam kartu dengan ikon WebP dari `images/app-icon/`:

| Tool | Ikon |
| :--- | :--- |
| VSCode | `vscode.webp` |
| CapCut | `capcut.webp` |
| XAMPP | `xampp.webp` |
| Figma | `figma.webp` |
| Canva | `canva.webp` |
| Google Spreadsheet | `google-sheets.webp` |

Catatan: folder `images/app-icon/` masih menyimpan dua berkas yang tidak direferensikan halaman — `after effect.webp` (960×936, 10.794 B) dan `capcut.png` (2000×1769, 531.991 B).

### Projects dan Modal Detail

- Enam kartu kategori ber-thumbnail dengan `data-category` dan `aria-pressed`: **Web Dev**, **Dokumentasi**, **UI Design**, **Video**, **WordPress**, **Spreadsheet**. Setiap kartu berisi kolase 1–4 thumbnail: gambar kategori `images/kategori/*.webp` (1200×675, `object-fit: cover`) sebagai bingkai utama ditambah 0–3 gambar pendukung dari `images/portofolio/` (atau `galeri/thumbnail/` untuk Dokumentasi). Klik kartu mengaktifkan kategori tanpa pindah halaman.
- **Bento grid** kategori: di desktop hingga ≤860px Web Dev besar di kiri (2×2), Dokumentasi dan UI Design bertumpuk di kanan, Video/WordPress/Spreadsheet sejajar di bawah (3 kolom; pada ≤860px teks/bilah lebih ringkas dan semua kartu tampil berwarna). Pada ≤560px grid menjadi 2 kolom: Web Dev penuh di baris pertama, Dokumentasi/UI Design berdampingan, Video/WordPress berdampingan, Spreadsheet penuh di baris terakhir; nomor urut `01`–`06` tampil sebagai badge CSS counter di sudut kiri atas tiap kartu.
- Bilah bawah kartu menampilkan nama kategori dan jumlah karya yang dihitung otomatis dari data (`projectsData` untuk proyek, `window.Galeri.stats` untuk Dokumentasi: `7 album · 533 foto`). Kartu aktif memakai border lime, hard shadow `10px 10px 0`, dan bilah lime; pada layar ≥861px kartu tidak aktif diredam (opacity 0.55 + `saturate(0.35)`) dan kembali penuh saat hover/fokus. Di layar ≤860px semua kartu tampil berwarna.
- Setiap kartu adalah `<button type="button">` dengan `aria-pressed` dan `aria-controls` (mendukung `Enter`/`Space`). Tanpa hash di URL, state awal adalah **Web Dev**; jika URL saat dibuka memuat hash kategori yang didukung, kategori itu yang aktif. Dokumentasi memuat skrip dan data galeri secara malas saat pertama kali dibuka.
- Kategori proyek (`web`, `design`, `video`, `wordpress`, `spreadsheet`) merender kartu proyek ke `#projectsGrid` dari `projectsData` (lihat [Data Proyek](#data-proyek)); `dokumentasi` menampilkan panel galeri inline `#galeriPanel`.
- Panel proyek (`#projectsPanel`) dipisahkan dari pemilih kategori dengan jeda `margin-top: 36px` (sama dengan `#galeriPanel`) dan memiliki kepala panel bergaya sama dengan Dokumentasi: eyebrow `Koleksi Proyek` serta judul besar `#projectsTitle` yang berubah sesuai kategori (**Web Development**, **UI Design**, **Video Production**, **WordPress Development**, **Spreadsheet**) dan jumlah `#projectsCount` (mis. `17 proyek`).
- Perpindahan kategori menganimasikan kartu lama keluar (fade + geser + skala, stagger 18ms per kartu maksimal 7) sebelum kartu baru dirender; tinggi `#projectsGrid` dianimasikan dengan FLIP (WAAPI 420ms, easing spring-like) bila berubah. Kartu baru memakai stagger reveal (`--stagger-i`, delay 55ms per kartu maksimal indeks 8) dan token render membatalkan commit lama bila kategori diklik cepat.
- Kartu proyek, kartu kategori, kartu tools, kartu statistik, dan item kontak memiliki **spotlight** radial gradient yang mengikuti pointer mouse (hanya `(pointer: fine)` dan tanpa reduced motion) serta **press feedback** `:active` berupa transform dan perubahan hard shadow. Ikon tools membesar dengan spring saat hover kartu.
- Seluruh proyek pada kategori aktif dirender ke `#projectsGrid` tanpa paginasi (misalnya 17 kartu untuk Web Dev); urutan kartu mengikuti urutan objek di `projectsData`.
- Hash URL yang didukung: `#web`, `#dokumentasi`, `#design`, `#video`, `#wordpress`, `#spreadsheet`; alias lama `#projects`/`#webdev`/`#web-dev` mengarah ke Web Dev, `#galeri`/`#gallery`/`#docs` ke Dokumentasi. Perubahan hash (`hashchange`) ikut mengaktifkan kategori; hash yang tidak dikenal diabaikan.
- Setiap kartu berisi:
  - Gambar proyek (`loading="lazy"`, `decoding="async"`) dengan badge kategori di sudut dan ikon pratinjau.
  - Judul proyek dan deskripsi singkat (`shortDesc`).
  - Baris **Stack Teknologi** (`languages`) dan **Aplikasi** (`apps`) berupa tag, jika datanya ada.
  - Tombol aksi: **Live** untuk `webLink` non-video dan **Tonton Sekarang** untuk proyek video (keduanya membuka tab baru dengan `rel="noopener noreferrer"` bila eksternal), serta **Code** untuk `codeLink` (selalu tab baru dengan `rel="noopener noreferrer"`). Kode juga mendukung `webLink` internal yang diawali `#`: tautan seperti itu tidak memakai `target="_blank"` dan membuka kategori terkait tanpa pindah halaman (saat ini tidak ada proyek dengan `webLink` internal).
- Kartu dapat dioperasikan dengan keyboard: `role="button"`, `tabindex="0"`, `aria-label="Lihat detail <judul>"`, tombol `Enter` atau `Space` membuka modal (kecuali fokus sedang di tautan/tombol di dalam kartu).
- Tautan internal (`#...`) pada kartu proyek ditangani delegasi klik di `#projectsGrid`: klik dicegah agar tidak membuka modal, lalu kategori tujuan diaktifkan lewat `goToCategory()`. Tautan hash lain di halaman (navbar, menu seluler, footer, tombol hero) ditangani delegasi klik global di `document` dengan mekanisme yang sama.

**Modal detail proyek (`#modalOverlay`)**

- Menampilkan judul proyek versi kapital di topbar, gambar proyek, label kategori, judul, deskripsi lengkap (`fullDesc`), baris **Stack Teknologi** (disembunyikan bila proyek tidak punya `languages`), baris **Aplikasi**, dan tombol aksi yang sama dengan kartu.
- **Shared element**: saat dibuka, gambar kartu dikloning menjadi elemen fixed `.shared-element-clone` yang terbang dari posisi gambar kartu ke bingkai `.modal-preview` (WAAPI ±420ms, kurva `cubic-bezier(0.22,1.25,0.36,1)`), sementara `#modalImage` disembunyikan lalu muncul memudar. Saat ditutup, gambar modal terbang kembali ke gambar kartu asal (±340ms) bersamaan dengan animasi keluar modal (fade + `scale(.94)` + geser turun, ±260–320ms). Modal terbuka memakai spring `--ease-spring`.
- Cara menutup: tombol **X**, klik area overlay di luar modal, atau tombol `Escape`; overlay yang sedang menutup berstatus `pointer-events: none`, dan klik pada kartu lain saat animasi tutup berjalan akan menyelesaikan penutupan lalu membuka modal baru.
- Fokus dipindahkan ke tombol tutup saat modal terbuka, `Tab`/`Shift+Tab` dijebak di dalam modal (focus trap), dan fokus dikembalikan ke kartu pemicu setelah animasi tutup selesai. Scroll body dikunci selama modal terbuka. Tanpa reduced motion/WAAPI, kloning dilewati dan penutupan berlangsung instan.

### Contact dan Footer

- Section Contact berisi judul **Mari Bekerja Sama** dan empat kartu tautan: Email, Instagram, GitHub, LinkedIn.
- Footer memuat logo `NARZETTS`, tagline, kolom **Navigasi** (7 tautan termasuk Gallery), kolom **Terhubung** (Email, Instagram, GitHub, LinkedIn), dan hak cipta `© 2026 Dennis Naufal Orlando (Narzetts). All rights reserved.`
- Tombol back-to-top (`#backToTop`) muncul setelah scroll melewati 500px dan menggulir halus ke atas saat diklik; pada ≤840px posisinya digeser ke atas bottom navigation.
- Bottom navigation (`#bottomNav`) hanya tampil pada ≤840px dan memetakan posisi scroll ke salah satu dari 4 tujuan; lihat bagian Navbar, Bottom Sheet, dan Bottom Navigation.

### Interaksi dan Animasi

| Fitur | Perilaku teknis |
| :--- | :--- |
| **Page loader** | Progress naik acak 10–24% setiap 40ms hingga 100%; juga ditutup saat event `window.load`; kelas `.done` ditambahkan 400ms setelah selesai |
| **Custom cursor** | Hanya aktif jika `(pointer: fine)`; titik mengikuti kursor langsung (offset 4px), ring mengikuti dengan interpolasi linear `0.15` per frame via `requestAnimationFrame`; membesar saat hover elemen interaktif (delegasi `mouseover`/`mouseout`) |
| **Tema gelap/terang** | Tombol `#themeToggle` mengganti `data-theme` dan menyimpan `narzetts-theme`; wipe lingkaran 620ms dari pusat tombol via View Transitions API (`clip-path` pada `::view-transition-new(root)`), fallback overlay WAAPI, tanpa animasi saat reduced motion; `theme-color` dan label tombol ikut diperbarui |
| **Typing effect** | Frasa `Web Developer` → `Video Editor` → `UI Designer`; mengetik 80ms/karakter, menghapus 40ms/karakter, jeda 2000ms setelah frasa lengkap, jeda 500ms sebelum frasa berikutnya; jika reduced motion hanya menampilkan `Web Developer` |
| **Scroll optimization** | Listener `scroll` passif dengan throttle `requestAnimationFrame`; mengatur `.scrolled` pada navbar (>50px), `.visible` pada back-to-top (>500px), dan memperbarui bottom navigation |
| **Spotlight Card** | Delegasi `pointermove` pada `document` (hanya mouse/fine pointer, tanpa reduced motion) mengisi `--spot-x`/`--spot-y` pada kartu proyek, kategori, tools, statistik, dan item kontak; pseudo-elemen `::after` menampilkan radial gradient `--spotlight-color` 240px yang mengikuti posisi pointer |
| **Scroll reveal & Stagger** | `IntersectionObserver` (`threshold: 0.1`, `rootMargin: 0 0 -40px 0`) menambahkan `.revealed` pada `.reveal`; `.reveal-delay-1` s.d. `.reveal-delay-4` untuk elemen statis; kartu proyek memakai `--stagger-i` dengan delay `calc(var(--stagger-i) * 55ms)` (maks. indeks 8); tautan bottom sheet masuk berurutan 0,05s–0,29s |
| **Rolling Number** | `IntersectionObserver` (`threshold: 0.5`) mengubah `.stat-number[data-count]` menjadi odometer `.roll-col`/`.roll-strip` (digit 0–9 dua kali), lalu strip bergulir ke digit tujuan dengan spring 1,15s dan delay 90ms per digit; `aria-label` diisi angka akhir; reduced motion langsung menampilkan angka |
| **Shared Element** | Kloning gambar fixed terbang dari kartu ke `.modal-preview` saat modal dibuka dan kembali ke kartu saat ditutup (WAAPI, lihat Modal detail proyek) |
| **Spring** | Token `--ease-spring` dipakai pada bukaan modal, bottom sheet, indikator bottom navigation, hover ikon tools, transform kartu kategori, dan strip rolling number; shared element memakai kurva spring-like |
| **Layout Animation** | Tinggi `#projectsGrid` dianimasikan dengan WAAPI (`height` lama → baru, 420ms, `cubic-bezier(0.22,1.25,0.36,1)`) setelah kartu baru dirender; `overflow: hidden` + `align-content: start` dilepas saat animasi selesai |
| **Exit Animation** | Kartu proyek lama keluar dengan fade + geser + skala (170ms, stagger 18ms maks. 7 kartu) sebelum render baru; modal menutup dengan fade + `scale(.94)` + geser turun (260–320ms) dan gambar kembali ke kartu; bottom sheet keluar dengan transisi spring |
| **Press** | Aturan `:active` (hanya `prefers-reduced-motion: no-preference`) memberi transform dan hard shadow pada tombol, kartu kategori/proyek/tools/statistik, item resume/prestasi/kontak, tautan sosial footer, tautan mobile, bottom navigation, hamburger, tombol tema, dan back-to-top |
| **Bento Grid** | Grid kategori memakai `grid-template-areas` 3 kolom di desktop/≤860px dan 2 kolom di ≤560px dengan penomoran badge CSS counter `01`–`06` |
| **Bottom Sheet** | `#mobileMenu` (backdrop) + `.mobile-sheet` (lembar bawah) dengan `inert` saat tertutup, `aria-expanded` pada hamburger, transisi spring, drag handle pointer capture (tutup bila >96px atau >0,55px/ms, selain itu snap-back), tutup via backdrop/Escape/tautan, scroll lock body, fokus kembali ke hamburger |
| **Bottom Navigation** | `#bottomNav` fixed ≤840px berisi 4 tautan ikon+label; scroll spy memperbarui `.active` + `aria-current="location"`, indikator meluncur via `translateX` dengan spring, dan posisi dihitung ulang saat resize/penggantian kategori |
| **Modal** | Spring + shared element + exit animation; scroll lock, focus trap, `Escape`, restore fokus (lihat bagian Projects) |

---

## Halaman Galeri Foto

### Ringkasan dan Pemuatan Skrip

Galeri foto tidak lagi berupa halaman terpisah; seluruh UI-nya kini menjadi bagian inline dari `index.html` di dalam section Projects:

- Markup panel album inline (`#galeriPanel.galeri-app.galeri-inline`) berada di dalam `#projects` dan disembunyikan sampai kartu **Dokumentasi** aktif. Markup overlay (`#sheet`, `#lb`, `#taskbar`, `#toast`) berada di `#galeriOverlays.galeri-app` di luar `#page` agar tetap interaktif saat `#page` di-inert.
- CSS galeri digabung ke `style.css` dan di-scope ke `.galeri-app` (termasuk `@font-face` Nunito Sans dan `html.galeri-locked { overflow: hidden }`). Berkas lama `galeri/assets/css/style.css` tetap ada sebagai arsip dan tidak dimuat.
- Skrip galeri **tidak** dimuat di awal. Saat kartu Dokumentasi pertama kali dibuka, `script.js` menyuntikkan skrip secara berurutan:
  1. `galeri/assets/js/data.js` — data album (`window.GALERI_DATA`).
  2. `galeri/assets/js/logos.js` — logo kamera sebagai data URI base64 (`window.GALERI_LOGOS`).
  3. `galeri/assets/js/app.js` — inti aplikasi (`window.Galeri`) dengan path aset `galeri/thumbnail/`, `galeri/web/`, `galeri/unduh/`, dan `galeri/assets/images/logos/`.
  4. `galeri/assets/js/download.js` — unduhan tunggal, ZIP, frame canvas, taskbar; memuat `galeri/data-lokal/<kode>.js` (file://) atau `galeri/unduh/<kode>.jpg` (HTTP) dan `galeri/assets/js/vendor/jszip.min.js` saat ZIP pertama dibutuhkan.
  5. `galeri/assets/js/lightbox.js` — pratinjau besar, zoom, gestur.
  6. `galeri/assets/js/gallery.js` — daftar album, lembar album, filter, pencarian, grid, mode pilih; menginisialisasi `initHome()` setelah dimuat.
- `nav.js` tidak dipakai lagi karena navigasi memakai navbar/menu seluler halaman utama; `galeri/index.html` kini hanya berisi meta refresh, skrip `location.replace`, dan tautan ke `../index.html#dokumentasi`.
- `noscript` halaman utama menyediakan pesan dan tautan GitHub.

### Daftar Album

Data di `data.js` berisi 7 album; `app.js` mengurutkannya dari tanggal terbaru ke terlama. Total **533 foto: 180 individu dan 353 kelompok**. Album di bawah ditulis dalam urutan tampil.

| # | Tanggal | Kegiatan | Total | Individu | Kelompok | Kode sampul | Deskripsi |
| :---: | :--- | :--- | :---: | :---: | :---: | :--- | :--- |
| 1 | 19 Desember 2026 | Foto Makrab Kelas 1APC | 128 | 44 | 84 | `KLP-261219-071` | Malam keakraban kelas 1APC: makan bersama, bernyanyi, dan foto bersama. |
| 2 | 14 Desember 2026 | Foto Kelas 1APC Seragam Jurusan | 109 | 63 | 46 | `KLP-261214-038` | Potret siswa-siswi kelas 1APC berseragam jurusan. |
| 3 | 13 Desember 2026 | Foto Family Gathering Angkatan 2026 | 109 | 42 | 67 | `KLP-261213-019` | Rangkaian acara Family Gathering Angkatan 2026: penampilan panggung, permainan, dan foto bersama di taman. |
| 4 | 10 Desember 2026 | Foto Kelas 1APC Seragam Hitam Putih | 102 | 26 | 76 | `KLP-261210-065` | Potret siswa-siswi kelas 1APC berseragam hitam putih. |
| 5 | 25 Februari 2026 | Foto Penari Drama Kelas XII | 1 | 1 | 0 | `IND-260225-001` | Penari berbusana adat dalam pentas drama kelas XII. |
| 6 | 16 November 2024 | Foto Individu | 3 | 3 | 0 | `IND-241116-003` | Potret individu siswa dan siswi di lingkungan sekolah. |
| 7 | 14 November 2024 | Dokumentasi HUT SMAN 4 Lahat Hari Ke 3 | 81 | 1 | 80 | `KLP-241114-024` | Rangkaian acara dan panggung peringatan HUT ke-24 SMAN 4 Lahat. |
| | | **Total** | **533** | **180** | **353** | | |

### Alur Penggunaan

1. Saat panel **Dokumentasi** dibuka, pengguna melihat **7 kartu album** dan dapat mencari album berdasarkan nama kegiatan, bulan, atau tanggal.
2. Klik kartu album (area tombol judul) membuka **lembar album** (`#sheet`) berisi header album, tab jenis foto, pencarian dalam album, dan grid foto.
3. Klik foto membuka **pratinjau besar** (`#lb`) dengan zoom 100–500%, navigasi antarfoto, informasi kamera/EXIF, dan unduh satu foto.
4. Mode **Pilih** memungkinkan memilih hingga 50 foto lalu mengunduhnya sekaligus sebagai ZIP (dengan atau tanpa frame).
5. Tombol **Unduh album** memproses seluruh foto dalam album menjadi ZIP dengan atau tanpa frame.

### Halaman Album dan Pencarian

- Section `#album` berisi label **Koleksi Foto**, judul **Album kegiatan**, input pencarian `#cari` (placeholder "Cari kegiatan atau bulan"), tombol hapus `#cariClear`, dan teks status `#albumResult` (`role="status"`, `aria-live="polite"`).
- 7 kartu album dirender dari data:
  - Sampul memakai foto dengan kode `sampul` (fallback: foto pertama album), memakai `thumbnail/<kode>.webp` dengan `loading="lazy"`.
  - Badge jumlah foto, tanggal format Indonesia (`19 Desember 2026`), judul berupa tombol `.album__open`, deskripsi, serta meta `X individu · Y kelompok` dan ikon panah.
  - Hover mouse mengangkat kartu album 4px (`translate(-4px,-4px)`) dengan border dan bayangan `8px 8px 0` lime; saat pointer bergerak di atas kartu, tilt 3D mengikuti kursor (rotasi maksimum 9° sumbu X dan 12° sumbu Y) dengan border dan bayangan lime 8px yang sama (tanpa highlight radial). Efek ini nonaktif pada perangkat sentuh dan reduced motion.
- Pencarian album mencocokkan query (case-insensitive, substring utuh) terhadap teks judul internal album: `DD - Bulan - YYYY | Nama Kegiatan` (contoh: `19 - Desember - 2026 | Foto Makrab Kelas 1APC`). Jadi kata seperti `makrab`, `desember`, atau `2026` dapat ditemukan.
- Teks status: tanpa query `7 album · 533 foto`; dengan query `Menampilkan X dari 7 album`.
- Jika tidak ada album cocok, blok `#kosong` tampil dengan pesan dan tombol **Hapus pencarian** (`#resetCari`). Tombol `×` pada input muncul saat input berisi teks.

### Lembar Album dan Toolbar

Lembar album `#sheet` adalah dialog layar penuh (`role="dialog"`, `aria-modal="true"`, awalnya `inert`) di atas halaman:

- **Topbar:** tombol **Semua album** (`#sheetClose`) dengan ikon panah, breadcrumb tanggal — kegiatan (`#sheetCrumb`), dan jumlah foto (`#sheetCount`).
- **Header album:** tanggal (`#sheetDate`), judul (`#sheetTitle`), deskripsi (`#sheetDesc`), dan daftar statistik (`#sheetStats`: total foto, individu, kelompok).
- **Toolbar lengket (sticky):**
  - Tab jenis foto (`#tabs`): **Semua**, **Individu**, **Kelompok** masing-masing dengan jumlah foto; tab aktif memakai `aria-pressed="true"`.
  - Tombol **Unduh album** (`#albumZipBtn`) dengan menu dropdown: **ZIP dengan frame** dan **ZIP tanpa frame**.
  - Tombol **Pilih** (`#pilihBtn`) untuk masuk mode pilih; saat mode pilih aktif tombol berubah menjadi **Pilih semua** dan **Batal**.
  - Input pencarian dalam album `#cariAlbum` (placeholder "Cari kode, kamera, atau keterangan") dengan tombol hapus `#cariAlbumClear` dan status `#resultInfo`.
- Pencarian album memecah query menjadi token (dipisah spasi, case-insensitive). Setiap token harus ditemukan di gabungan teks: kode foto, keterangan (`ket`), nama kamera, jenis (`individu`/`kelompok`), dan EXIF (`fl`, `ap`, `ss`, `iso`). Semua token harus cocok (AND).
- Grid dikelompokkan dalam dua section: **Foto individu** dan **Foto kelompok**. Pada tab **Semua** kedua section tampil; pada tab **Individu** atau **Kelompok** hanya section jenis tersebut yang dirender. Badge jumlah menampilkan jumlah foto yang sedang tampil; khusus saat pencarian dalam album aktif (`qActive`), badge menampilkan `X / total` dengan total foto jenis itu di album.
- Teks status: `N foto` tanpa filter/pencarian, atau `Menampilkan X dari N foto` saat filter atau pencarian aktif.
- Empty state di dalam album:
  - Pencarian tanpa hasil (di tab mana pun): `Tidak ada foto yang cocok dengan pencarian di album ini.` + tombol **Hapus pencarian**.
  - Tab **Individu**/**Kelompok** tanpa hasil saat tidak mencari: `Belum ada foto individu untuk kegiatan ini.` atau `Belum ada foto kelompok untuk kegiatan ini.` + tombol **Tampilkan semua foto**.
  - Section jenis yang kosong saat section lain berisi foto (mis. album tanpa foto kelompok pada tab **Semua**): section tetap dirender dengan catatan `.groupnote` `Belum ada foto individu/kelompok untuk kegiatan ini.` tanpa tombol.
- Saat album dibuka: `#page` (konten utama) diberi `inert`, `html` mendapat kelas `galeri-locked` (scroll terkunci), fokus dipindahkan ke tombol **Semua album** setelah 60ms. Saat ditutup, fokus dikembalikan ke tombol album pembuka. Menutup album juga membatalkan mode pilih dan menyembunyikan toast. Overlay galeri berada di `#galeriOverlays` di luar `#page` sehingga tetap dapat dioperasikan.
- Selama unduhan berjalan (`G.isBusy()`), kontrol di lembar album dinonaktifkan: tombol **Semua album**, tab jenis foto, input dan tombol hapus pencarian album, **Unduh album**, **Pilih**, **Pilih semua**, **Batal**, serta radio bingkai; menu **Unduh album** ditutup. Label **Unduh album** dan tombol **Unduh** di bilah pilih berubah menjadi **Memproses…**, sedangkan tombol **Unduh** lightbox berubah menjadi **Menyiapkan…** dan kontrol lightbox (`#closeLb`, sebelumnya/berikutnya, `#dlBtn`) ikut dinonaktifkan.

### Grid Justified dan Kartu Foto

- Grid memakai layout justified buatan sendiri (`doLayoutGrid` di `gallery.js`): tinggi baris target `max(170, min(240, lebar/2))` px, rasio tiap foto dihitung dari `w / h` pada data, celah mengikuti `gap` CSS, padding/border kartu diperhitungkan. Baris diisi hingga tinggi target; item terakhir pada baris yang penuh direntangkan agar rata kanan. Layout dihitung ulang dengan `requestAnimationFrame` saat `#groups` berubah ukuran (`ResizeObserver`) dan saat album dibuka.
- Setiap foto dirender sebagai tombol `.item.fr` berisi:
  - Gambar `thumbnail/<kode>.webp` dengan `aspect-ratio` sesuai dimensi asli, `loading="lazy"`, `decoding="async"`, dan `alt` dari keterangan foto.
  - Kotak centang `.chk` yang hanya tampil saat mode pilih.
  - **Frame info** (`frameInfo`): logo merek kamera (Canon/Nikon/Sony, dideteksi dari awal teks nama kamera) dalam kotak putih, nama kamera, spesifikasi EXIF (focal length, aperture, shutter speed, ISO), tanggal, dan kode foto. Bila kamera tidak dikenali, logo tidak ditampilkan; bila data tidak ada, baris terkait dilewati.
- Hover mouse pada kartu foto mengangkat kartu 3px (`translate(-3px,-3px)`) dengan border dan bayangan lime `6px 6px 0`. Saat pointer bergerak, tilt 3D mengikuti kursor (maksimum 7° X dan 10° Y) dengan bayangan lime `8px 8px 0` dan highlight radial lime mengikuti posisi kursor; efek tilt nonaktif di perangkat sentuh dan reduced motion.
- Klik foto saat bukan mode pilih membuka lightbox dengan daftar foto sesuai filter/pencarian aktif dan indeks foto yang diklik.

### Pratinjau Besar Lightbox

`#lb` adalah dialog layar penuh (`role="dialog"`, `aria-modal="true"`, `aria-labelledby="lbAlbum"`, `aria-describedby="lbDetail"`, `inert` saat tertutup) dengan `z-index: 1300`.

**Topbar**
- Nama album format `tanggal — kegiatan` (`#lbAlbum`).
- Posisi `i / n` (`#pos`) dan jenis foto `Foto individu`/`Foto kelompok` (`#lbType`).
- Kontrol zoom: tombol perkecil (`#zoomOut`), nilai persentase (`#zoomVal`), tombol perbesar (`#zoomIn`), tombol reset `1:1` (`#zoomReset`).
- Tombol **Unduh** (`#dlBtn`) dengan dropdown **Dengan frame** / **Tanpa frame**.
- Tombol tutup (`#closeLb`).

**Kartu foto**
- Kartu `.fr.lb__card` berisi gambar web `web/<kode>.webp` (maks 1920px) dengan pratinjau `thumbnail/<kode>.webp` sebagai placeholder, plus frame info di bawah gambar.
- Jika `web/...` gagal dimuat, gambar otomatis mencoba `unduh/<kode>.jpg`; jika tetap gagal tampil pesan "Foto tidak dapat dimuat.".
- Lebar kartu dihitung `fitCard()` agar foto dan info muat di viewport (memperhitungkan padding/border kartu, tinggi info, rasio foto) dan dihitung ulang saat resize.
- Foto tetangga (sebelum/sebelumnya) dipreload ke cache `Image` (set dibersihkan bila melewati 30 URL).
- Caption bawah (`#lbDetail`) berisi: `Foto <jenis> · Kode <kode> · <kamera atau "Kamera belum diisi"> · <spesifikasi EXIF> · <tanggal>`.

**Zoom dan gestur**
- Rentang zoom **100%–500%** (`MIN_S = 1`, `MAX_S = 5`). Tombol `+`/`−` mengubah skala dengan faktor 1,5 di sekitar pusat gambar; `1:1` mereset ke 100%.
- Klik dua kali (mouse) atau ketuk dua kali (sentuh: selisih waktu kurang dari 320ms dan jarak antar-ketukan kurang dari 32px) mengganti antara zoom 2,5× di titik klik dan reset 100%.
- Wheel mouse: saat foto sudah di-zoom atau sambil menahan `Ctrl`, wheel mengubah zoom di posisi kursor (mencegah scroll halaman).
- Pinch dua jari (Pointer Events) untuk mengubah zoom 100–500%; geser satu jari/mouse saat zoom >100% untuk pan, dibatasi agar gambar tidak keluar dari batas.
- Geser horizontal saat zoom 100%: jika perpindahan >54px dan dominan horizontal (>1,1× jarak vertikal), pindah ke foto sebelumnya/berikutnya; kartu mengikuti geseran dengan rotasi 3D halus sebelum navigasi.
- Navigasi memakai animasi slide 3D 300ms searah navigasi (`dir`: foto berikutnya masuk dari kanan, sebelumnya dari kiri), pembukaan kartu 340ms; keduanya dilewati saat reduced motion.
- Saat lightbox dibuka, lembar album menjadi `inert`. Saat ditutup, fokus dan scroll dikembalikan ke kartu foto yang terakhir dilihat (`scrollIntoView({block:"nearest"})` + `focus`).

### Mode Pilih dan Unduhan

**Mode pilih**
- Tombol **Pilih** mengaktifkan kelas `.selecting` pada lembar album dan grid, menampilkan kotak centang di tiap foto, serta memunculkan bilah bawah `#selBar`.
- Klik foto men-toggle pilihan (berdasarkan kode foto, `aria-pressed`). Maksimal **50 foto per ZIP** (`MAX_ZIP = 50`); memilih foto ke-51 menampilkan pesan kesalahan "Maksimal 50 foto per ZIP. Batalkan centang lain dulu."
- Tombol **Pilih semua** menambahkan foto yang belum terpilih dari daftar yang sedang tampil (mengikuti filter/pencarian) hingga batas 50, lalu memberi pesan bila terpotong atau semua sudah terpilih.
- Bilah pilih menampilkan jumlah `N foto dipilih`, pilihan radio **Dengan frame** (default) atau **Tanpa frame**, tombol **Unduh** (nonaktif jika belum ada yang dipilih atau sedang sibuk), dan baris pesan status `#selMsg`.
- Jika 1 foto dipilih, unduhan memakai jalur foto tunggal (JPG); jika lebih dari 1, unduhan membuat ZIP. Hasil akhir atau error ditampilkan di `#selMsg`.
- **Batal** atau `Escape` keluar dari mode pilih.

**Unduhan album**
- Tombol **Unduh album** memproses **seluruh foto album** (bukan hanya hasil filter/pencarian) menjadi ZIP, dengan atau tanpa frame. Menu dapat dioperasikan dengan mouse maupun keyboard (panah, Home/End, Escape, Tab).

**Penamaan berkas**
- Foto tunggal: `<kode>.jpg` (tanpa frame) atau `<kode>-frame.jpg` (dengan frame), contoh `IND-261210-001.jpg`.
- ZIP: `<tanggal>-<slug-kegiatan>.zip`, contoh `2026-12-19-foto-makrab-kelas-1apc.zip`.
- Di dalam ZIP, nama berkas mengikuti aturan nama foto tunggal.
- Nama berkas disanitasi dari karakter `\ / : * ? " < > |` sebelum disimpan.

**Taskbar progres (`#taskbar`)**
- Muncul di bawah layar saat unduhan berjalan, berisi teks status, `<progress max="100">`, persentase, dan tombol **Batalkan** untuk unduhan ZIP.
- Progres ZIP: per foto `i / total × 90%`, pembuatan arsip `91–99%`, penyimpanan `100%`. ZIP dibuat dengan kompresi `STORE` (tanpa kompresi ulang, karena JPG sudah terkompresi).
- Pembatalan memakai flag job dan `AbortController` untuk fetch yang sedang berjalan; foto yang gagal diproses dicatat dan dilaporkan bila sebagian berhasil (partial success).
- Unduhan tunggal memakai taskbar indeterminate tanpa tombol batal.
- Toast (`#toast`) menampilkan pesan sukses/gagal dengan `role="status"` untuk pesan biasa dan berubah menjadi `role="alert"` untuk error; durasi 3,8 detik untuk sukses dan 8 detik untuk error. Posisi toast dan taskbar menyesuaikan apakah lightbox, bilah pilih, atau lembar album sedang terbuka.

### Sumber Unduhan: HTTP vs file

`download.js` memeriksa `location.protocol === "file:"` saat halaman dimuat:

| Cara membuka | Sumber JPG | Yang dibutuhkan | Catatan |
| :--- | :--- | :--- | :--- |
| **HTTP/HTTPS** (server lokal atau hosting) | `fetch("galeri/unduh/<kode>.jpg")` | Folder `galeri/unduh/` | `data-lokal/` tidak pernah dimuat |
| **`file://`** (klik dua kali `index.html`) | Menyuntikkan `<script src="galeri/data-lokal/<kode>.js">` lalu membaca `window.__GALERI_UNDUH[kode]` (base64) menjadi Blob | Folder `galeri/data-lokal/` lengkap | Tanpa `data-lokal/`, unduhan gagal dengan pesan error |

- `galeri/data-lokal/<kode>.js` berisi `window.__GALERI_UNDUH=window.__GALERI_UNDUH||{};window.__GALERI_UNDUH["<kode>"]="<base64 JPG>"`.
- Data base64 dihapus dari memori setelah dipakai.
- Pesan kesalahan unduhan yang ditampilkan (lewat `pesanError()`):
  - `file://` — skrip lokal gagal dimuat: `Data unduhan lokal tidak ditemukan (<kode>.js). Pastikan folder galeri/data-lokal ada di samping index.html.`
  - `file://` — skrip termuat tetapi data kode tidak ada: `Data unduhan lokal tidak ditemukan (<kode>.js).`
  - `file://` — base64 rusak: `Data unduhan lokal rusak.`
  - HTTP — fetch gagal (jaringan/server): `Gagal mengambil file unduhan. Periksa koneksi atau server.`
  - HTTP — status bukan 2xx: `File unduhan tidak ditemukan (HTTP <status>).`
  - Pembatalan ZIP: `Unduhan dibatalkan.`
- Saat publikasi lewat HTTP, folder `data-lokal/` (588,02 MB) boleh dihapus; total proyek menjadi ±537,85 MB dan unduhan tetap berjalan. Jika folder dihapus, pembukaan via `file://` tidak bisa mengunduh.

### Frame Foto di Canvas

Unduhan **dengan frame** menggambar ulang foto ke `<canvas>` dan mengekspor JPEG kualitas `0.92` (latar putih `#fff`):

- Kanvas berukuran `(W + 2×pad) × (pad + H + infoH)`; `pad = round(W × 0.0454)`; `W` dan `H` adalah dimensi asli foto unduhan.
- Area info atas (`infoH = round(W × 0.3633)`) tampil bila ada nama kamera atau spesifikasi EXIF: logo merek (canon/nikon/sony) dalam kotak selebar 25% `W`, garis pemisah vertikal, nama kamera (Nunito Sans 600), dan baris spesifikasi EXIF (Nunito Sans 400) dengan warna `#111`/`#1c1c1c` serta garis pemisah horizontal `#e4e4e4`.
- Area info bawah selalu ada untuk tanggal (Nunito Sans 400, warna `#666`, kiri) dan kode foto (Nunito Sans 600, warna `#111`, kanan). Jika tidak ada data kamera/EXIF sama sekali, area info lebih pendek (`round(W × 0.15035)`) dan hanya berisi tanggal + kode.
- Teks yang terlalu panjang diperkecil otomatis agar muat; tanggal + kode yang melebihi lebar foto juga diperkecil proporsional.
- Sumber logo dibentuk di `download.js`: `LOGO_SRC = Object.assign({}, G.LOGO_URL, window.GALERI_LOGOS || {})`. `G.LOGO_URL` (dari `app.js`) menunjuk PNG di `galeri/assets/images/logos/`, sedangkan `window.GALERI_LOGOS` (diisi `logos.js`) berisi data URI base64 yang menimpa URL PNG sehingga kanvas tidak tercemar saat `file://`.
- Font Nunito Sans ditunggu lewat `document.fonts.load` dengan batas waktu 2,5 detik sebelum menggambar.
- Jika kamera tidak dikenali atau merek tidak memiliki logo di `LOGO_SRC`, frame tetap dibuat tanpa logo. Jika berkas logo ada tetapi gagal dimuat, unduhan gagal dengan pesan `Logo tidak dapat dimuat.` (foto tersebut dicatat gagal bila sedang membuat ZIP).

### Navigasi Halaman Galeri

- Galeri inline memakai navbar dan footer halaman utama: tautan **Gallery** di navbar, menu seluler, tombol hero **Galeri Foto**, serta tautan footer mengarah ke `#dokumentasi` dan mengaktifkan kartu Dokumentasi tanpa berpindah halaman.
- Tombol `#sheetClose` (**Semua album**) menutup lembar album dan mengembalikan fokus ke tombol album pembuka.
- Tombol back-to-top halaman utama tetap tersedia di section Projects.

---

## Data Galeri

### Format Data Album

Data berada di `galeri/assets/js/data.js` sebagai `window.GALERI_DATA` berupa array album. Setiap album memiliki struktur:

```javascript
{
  tanggal: "2026-12-19",              // format YYYY-MM-DD
  kegiatan: "Foto Makrab Kelas 1APC",
  deskripsi: "Malam keakraban kelas 1APC: ...",
  sampul: "KLP-261219-071",           // kode foto sampul (opsional)
  individu: [
    // [asli, ket, kamera, kode, exif, w, h]
    [
      "original/.../IMG_0652.JPG",    // path arsip asli (hanya metadata; folder original/ tidak disertakan)
      "Siswi berbaju putih ...",      // keterangan: alt gambar + bahan pencarian
      "Canon EOS 1300D",              // nama kamera ("" bila tidak diketahui)
      "IND-261210-001",               // kode unik
      { fl: "32mm", ap: "f/5", ss: "1/200s", iso: "ISO 800" }, // EXIF tanpa GPS
      1685, 3000                      // dimensi piksel salinan unduhan (orientasi benar)
    ]
  ],
  kelompok: [ /* format sama */ ]
}
```

- `app.js` menormalkan data: memvalidasi kode, membentuk objek foto (`jenis`, `ket`, `kamera`, `kode`, `exif`, `tanggal`, `asli`, `w`, `h`, referensi `album`), mengurutkan album menurun berdasarkan `tanggal`, memberi `id` 0–6, lalu menghitung statistik total (`Galeri.stats`: `album`, `foto`, `individu`, `kelompok`).
- Foto dengan kode yang tidak lolos validasi dilewati dengan `console.warn`.
- Helper `frameInfo(f, eager)` membangun HTML info kamera; helper `tglID()` mengubah tanggal menjadi format Indonesia; `judul(a)` membentuk teks pencarian album.

### Format Kode dan Berkas Foto

Kode foto divalidasi dengan regex `^(?:IND|KLP)-\d{6}-\d{3}$`:

- `IND` = foto individu, `KLP` = foto kelompok.
- Enam digit angka = tanggal `YYMMDD` (contoh `261219` untuk 19 Desember 2026).
- Tiga digit terakhir = nomor urut (contoh `001`).

Setiap kode harus memiliki empat berkas dengan nama dasar sama:

| Folder | Ekstensi | Isi | Resolusi |
| :--- | :---: | :--- | :--- |
| `thumbnail/` | `.webp` | Thumbnail untuk kartu album, grid, dan placeholder lightbox | Sisi terpanjang maksimum 640px |
| `web/` | `.webp` | Foto pratinjau lightbox | Sisi terpanjang maksimum 1920px |
| `unduh/` | `.jpg` | Foto siap unduh (HTTP) dan sumber frame canvas | Sisi terpanjang maksimum 3000px |
| `data-lokal/` | `.js` | Base64 JPG untuk unduhan via `file://` | Sama dengan `unduh/` |

Verifikasi isi folder: masing-masing folder berisi **533 berkas** dengan himpunan kode yang identik; tidak ada kode hilang atau berlebih. Dimensi `unduh/` sesuai dengan `w` dan `h` pada `data.js`.

### Ringkasan Kamera dan EXIF

| Kamera | Jumlah foto | Logo tersedia |
| :--- | :---: | :---: |
| Canon EOS 1300D | 359 | Ya (`canon.png`) |
| Sony ILCE-6000 | 85 | Ya (`sony.png`) |
| Nikon D5300 | 69 | Ya (`nikon.png`) |
| Tidak tercatat | 20 | — |
| **Total** | **533** | |

- 20 foto tanpa data kamera juga tidak memiliki EXIF (`fl`, `ap`, `ss`, `iso`). Frame unduhan untuk foto tersebut hanya menampilkan tanggal dan kode.
- EXIF yang disimpan hanya `fl` (focal length), `ap` (aperture), `ss` (shutter speed), dan `iso`; tidak ada koordinat GPS.
- Logo kamera tersedia dalam dua bentuk: berkas PNG di `galeri/assets/images/logos/` (canon 320×67, nikon 256×256, sony 256×180) dan data URI base64 di `logos.js` untuk kebutuhan canvas `file://`.

---

## Data Proyek

Seluruh data proyek didefinisikan di array `projectsData` pada `script.js` (baris 1-388). Total **28 proyek**.

### Sebaran Kategori

| Kategori | Nilai `filter` | Jumlah | Kartu kategori |
| :--- | :---: | :---: | :--- |
| Web Development | `web` | 17 | Web Dev |
| WordPress Development | `wordpress` | 2 | WordPress |
| UI Design | `design` | 4 | UI Design |
| Video Production | `video` | 4 | Video |
| Spreadsheet | `spreadsheet` | 1 | Spreadsheet |

Kartu keenam, **Dokumentasi**, tidak memakai `projectsData`; jumlahnya diambil dari data galeri (`window.Galeri.stats`: 7 album, 533 foto). Total 28 proyek: 14 memiliki `webLink`, 15 memiliki `codeLink`, dan 6 proyek tidak memiliki tautan sama sekali (Chaviet, GEMA, Degame, Website Xiaomi, Noor Compass, Website ETERELSIX); tidak ada proyek yang memakai tautan internal `#...` saat ini.

### Daftar Lengkap Proyek

**Web Development (17 proyek)**

| # | Proyek | Stack | Aplikasi | Tautan |
| :---: | :--- | :--- | :--- | :--- |
| 1 | DeFramy | HTML, CSS, JavaScript | VSCode | Live: https://narzetts.github.io/DeFramy/ · Code: https://github.com/Narzetts/DeFramy |
| 2 | Lahat GeoExplorer | HTML, CSS, JavaScript | VSCode | Code: https://github.com/Narzetts/lahat-geoexplorer |
| 3 | Denachat | PHP, SQL, CSS, JavaScript | VSCode, XAMPP | Live: https://denachat.ct.ws |
| 4 | DeTim | HTML, CSS, JavaScript | VSCode | Live: https://narzetts.github.io/DeTim/ · Code: https://github.com/Narzetts/DeTim |
| 5 | MABAVERSE | PHP, SQL, CSS, JavaScript | VSCode, XAMPP | Code: https://github.com/Narzetts/MABAVERSE |
| 6 | ETERELSIX V2 | HTML, CSS, JavaScript | VSCode | Live: https://narzetts.github.io/ETERELSIX/ · Code: https://github.com/Narzetts/ETERELSIX |
| 7 | Website ETERELSIX Lama | HTML, CSS, JavaScript | VSCode | Live: https://narzetts.github.io/Website-ETERELSIX-Lama/ · Code: https://github.com/Narzetts/Website-ETERELSIX-Lama |
| 8 | Neravaz | PHP, SQL, CSS, JavaScript | VSCode, XAMPP | Code: https://github.com/Narzetts/Neravaz |
| 9 | Devalune | HTML, CSS, JavaScript | VSCode | Live: https://devalune.rf.gd/ · Code: https://github.com/Narzetts/Devalune |
| 10 | HISABARA | PHP, CSS, JavaScript, MySQL | VSCode, XAMPP | Code: https://github.com/Narzetts/HISABARA |
| 11 | ASFOUR 2026 Website | PHP, CSS, JavaScript, MySQL | VSCode, XAMPP | Live: https://asfour2026.my.id · Code: https://github.com/Narzetts/ASFOUR-2026/tree/main |
| 12 | AutoJurnal | HTML, CSS, JavaScript | VSCode | Live: https://narzetts.github.io/AutoJurnal/ · Code: https://github.com/Narzetts/AutoJurnal |
| 13 | School Graduation Announcement System | PHP, CSS, JavaScript, MySQL | VSCode, XAMPP | Code: https://github.com/Narzetts/School-Graduation-Announcement-System |
| 14 | Voting App | PHP, CSS, JavaScript, MySQL | VSCode, XAMPP | Code: https://github.com/Narzetts/Modern-Voting-App |
| 15 | Student Attendance Website | PHP, CSS, JavaScript, MySQL | VSCode, XAMPP | Code: https://github.com/Narzetts/Student-Attendance-Website |
| 16 | ASFOUR 2025 Website | PHP, CSS, JavaScript, MySQL | VSCode, XAMPP | Code: https://github.com/Narzetts/Asfour-Survey-Website |
| 17 | Chaviet | PHP, CSS, JavaScript, MySQL | VSCode, XAMPP | — |

**Spreadsheet (1 proyek)**

| # | Proyek | Stack | Aplikasi | Tautan |
| :---: | :--- | :--- | :--- | :--- |
| 18 | RAMADHAN PRODUKTIF 1447 H SMAN 4 LAHAT | — | Google Spreadsheet | Live: https://docs.google.com/spreadsheets/d/1WiiDRHPbBGbBlrs6kUSEaV-Kyz2JVRj4AH2QKLwnuck/edit?usp=sharing |

**WordPress Development (2 proyek)**

| # | Proyek | Stack | Aplikasi | Tautan |
| :---: | :--- | :--- | :--- | :--- |
| 19 | GEMA | — | Wordpress, XAMPP | — |
| 20 | Sinyal Perubahan | — | Wordpress, XAMPP | Live: https://sinyalperubahan.rf.gd/ |

**UI Design (4 proyek)**

| # | Proyek | Stack | Aplikasi | Tautan |
| :---: | :--- | :--- | :--- | :--- |
| 21 | Degame | — | Figma | — |
| 22 | Website Xiaomi | — | Figma | — |
| 23 | Noor Compass | — | Figma | — |
| 24 | Website ETERELSIX | — | Figma | — |

**Video Production (4 proyek)**

| # | Proyek | Stack | Aplikasi | Tautan |
| :---: | :--- | :--- | :--- | :--- |
| 25 | TOXIC Society \|\| P5 Kelas X6 SMA Unggul Negeri 4 Lahat | — | CapCut | Tonton: https://youtu.be/eqyS1ZTGoXc |
| 26 | Film Pendek - TANOS SMA 2024 - Pantauan : Rumah Sejati yang Penuh Kebersamaan - ARKAMITRA | — | CapCut | Tonton: https://youtu.be/X8WmORzoI9Q |
| 27 | JEJAK LENSA - FILM PENDEK FLS3N TINGKAT KABUPATEN - SMAN 4 LAHAT | — | CapCut | Tonton: https://www.youtube.com/watch?v=mE51dl9vvKs |
| 28 | Tenggelamnya Kapal Van Der Wijck \| Sendratasik XII P6 \| SMAN 4 Lahat | — | CapCut | Tonton: https://www.youtube.com/watch?v=Q3CzaAOd0V0 |

Catatan:

- Nomor 1–28 di atas mengikuti urutan tampil per kategori (hasil filter `projectsData`, sama dengan urutan kartu di situs). Urutan mentah array `projectsData` di `script.js` berselang-seling antar kategori — misalnya RAMADHAN PRODUKTIF 1447 H SMAN 4 LAHAT adalah objek ke-5 dalam array, sedangkan di tabel ini berada di nomor 18.
- Setiap proyek juga memiliki `shortDesc` dan `fullDesc` sendiri di `script.js`; teks lengkap tidak disalin ke README agar tidak terduplikasi.

### Struktur Objek Proyek

```javascript
{
  filter: "web",                          // "web" | "wordpress" | "design" | "video" | "spreadsheet"
  category: "Web Development",           // label kategori yang tampil di kartu modal
  image: "images/portofolio/ss1.webp",   // gambar kartu & modal
  title: "Nama Proyek",
  shortDesc: "Deskripsi singkat untuk kartu proyek...",
  fullDesc: "Deskripsi lengkap yang tampil di modal...",
  languages: ["HTML", "CSS", "JavaScript"], // opsional (stack teknologi)
  apps: ["VSCode"],                         // opsional (aplikasi/tools)
  webLink: "https://...",                   // opsional (Live / Tonton Sekarang; eksternal atau hash internal "#kategori")
  codeLink: "https://github.com/...",       // opsional (Code)
  badge: "Web Dev",                         // teks badge di gambar kartu
}
```

### Menambah Proyek Baru

1. Simpan gambar pratinjau (disarankan WebP) di `images/portofolio/`.
2. Tambahkan objek baru ke `projectsData` di `script.js` (urutan array menentukan urutan tampil).
3. Gunakan nilai `filter` yang sudah ada (`web`, `wordpress`, `design`, `video`, `spreadsheet`) agar muncul di kartu kategori yang tepat. Proyek dengan `filter: "video"` dan `webLink` otomatis menampilkan tombol **Tonton Sekarang**. `webLink` yang diawali `#` (misalnya `#dokumentasi`) dianggap tautan internal dan tidak membuka tab baru; saat ini tidak ada proyek yang memakai `webLink` internal.
4. Counter proyek di About dan `data-count` disinkronkan otomatis oleh `script.js` (`projectsData.length`), tetapi angka statis `data-count="28"` di `index.html` sebaiknya ikut diperbarui agar sesuai sebelum JS berjalan.
5. Perbarui tabel jumlah proyek di README ini bila perlu.

---

## Arsitektur JavaScript

### Halaman Utama

`script.js` adalah satu berkas top-level yang dieksekusi dengan `defer`. Struktur aktualnya: data proyek di baris 1-388 (tanpa komentar bagian), blok `// DOM Elements Cache` (tanpa nomor) berisi objek `elements` (termasuk `themeToggle`, `categoryCards`, `projectsPanel`, `projectsTitle`, `projectsCount`, `projectsGrid`, `galeriPanel`, `galeriLoading`, `mobileSheet`, `mobileSheetHandle`, `bottomNav`), blok `// 0. Tema Gelap/Terang dengan Animasi Wipe`, lalu 9 bagian bernomor:

0. `// 0. Tema Gelap/Terang dengan Animasi Wipe` - konstanta `THEME_STORAGE_KEY`, `THEME_COLORS`, `prefersReducedMotion`; `currentTheme()`, `getSavedTheme()`, `updateThemeUi()`, `applyTheme()`, `runFallbackWipe()`, dan `toggleTheme()` (View Transitions API atau overlay fallback), serta listener klik tombol tema dan perubahan `prefers-color-scheme`.
1. `// 1. Terminal Typing Effect in Hero` - `typeAnimation()` dengan `typingPhrases` dan `setTimeout` rekursif.
2. `// 2. Custom Cursor with Event Delegation (Ultra Lightweight & Responsive)` — deteksi `(pointer: fine)`, listener `mousemove` pasif, loop `requestAnimationFrame` (`animateRing()`) untuk ring, delegasi hover; dilanjutkan blok `// 2b. Spotlight Card` (delegasi `pointermove` untuk `--spot-x`/`--spot-y`).
3. `// 3. Fast & Smooth Page Loader` — interval 40ms dan `window.load` → `finishLoader()`.
4. `// 4. Mobile Menu (Bottom Sheet) & Bottom Navigation` — `resetSheetDrag()`, `setMobileMenu()`, drag handle pointer capture dengan ambang jarak/kecepatan, listener `Escape`, serta `positionBottomNavIndicator()`, `setActiveBottomNav()`, `updateBottomNav()` (scroll spy + indikator).
5. `// 5. Scroll Optimization (Navbar & Back To Top)` — throttle `requestAnimationFrame` untuk navbar, back-to-top, dan bottom navigation; listener resize menghitung ulang indikator; tombol back-to-top.
6. `// 6. Scroll Reveal & Number Counter Observers` — `initRevealObserver()`, `buildRollingNumber()`, dan `statsObserver` (odometer).
7. `// 7. Projects Categories, Hash Routing & Inline Gallery (lazy)` — konstanta `PROJECT_CATEGORIES`, `CATEGORY_KEYS`, `CATEGORY_TITLES`, `HASH_ALIASES`, `GALERI_SCRIPTS`; `categoryFromHash()`, `isInternalLink()`, `projectActionsHtml()`, `updateCategoryCounts()`, `renderProjects()` (exit animation, token guard `projectRenderToken`, render seluruh proyek kategori aktif, stagger `--stagger-i`, FLIP tinggi grid), `loadGaleriScript()`/`ensureGaleriLoaded()` (memuat 6 skrip galeri berurutan sekali saja), `closeGalleryOverlays()`, `activateCategory()`, `scrollToProjects()`, `goToCategory()`, listener kartu kategori, delegasi klik global pada `document` untuk `a[href^="#"]` yang hash-nya alias kategori, dan listener `hashchange`.
8. `// 8. Project Details Modal (Shared Element, Spring & Exit Animation)` — delegasi klik dan keyboard pada `#projectsGrid` (tautan internal `#...` di kartu ditangani lebih dulu), `removeSharedClones()`, `playSharedElement()`, `openProjectModal()`, `finalizeModalClose()`, `closeModal()`, focus trap `Tab`, `Escape`, tombol aksi memakai `projectActionsHtml()`.
9. `// 9. Initial Startup` — pada `DOMContentLoaded`: sinkronisasi `data-count` proyek dari `projectsData.length`, `updateCategoryCounts()`, `positionBottomNavIndicator(false)`, `activateCategory(hashCategory || 'web', { updateHash: false })`, scroll ke Projects via `requestAnimationFrame` bila hash kategori ada, dan `initRevealObserver()`.

Tidak ada modul ES, bundler, atau dependensi runtime selain Google Fonts.

### Halaman Galeri

Modul galeri dimuat malas oleh `script.js` saat kartu Dokumentasi pertama kali dibuka, berurutan `data.js` → `logos.js` → `app.js` → `download.js` → `lightbox.js` → `gallery.js`. Semua modul memakai namespace global `window.Galeri` (`G`):

| Berkas | Peran | Ekspor / tanggung jawab |
| :--- | :--- | :--- |
| `data.js` | Data mentah | `window.GALERI_DATA` (7 album, 533 foto) |
| `logos.js` | Logo kamera | `window.GALERI_LOGOS` (data URI base64 canon/nikon/sony) |
| `app.js` | Inti | Menormalkan data menjadi `G.albums`, `G.allPhotos`, `G.stats`; ekspor `BULAN`, `KODE_RE`, `TANGGAL_RE`, `$`, `$$`, `esc`, `BRAND`, `tglID`, `judul`, `slug`, `tidur`, `frameInfo`, `LOGO_URL`, `LOGO_SIZE`, `albums`, `allPhotos`, `stats`, `kodeValid`, `thumbUrl`, `webUrl`, `unduhUrl`, `albumByDate`, `sampulAlbum`, `isBusy`, `onBusy`, `setBusy`, `toast`, `hideToast`, `layoutOverlays`, `reducedMotion` |
| `download.js` | Unduhan | `G.download.single`, `.zip`, `.buatFoto`, `.namaFile`, `.namaZip`, `.loadJSZip`, `.pesanError`, `.ambilBlob`; taskbar; frame canvas; data-lokal |
| `lightbox.js` | Pratinjau | `G.lightbox.open`, `.close`, `.isOpen`, `.navigate`, `.currentIndex`; zoom, pan, pinch, swipe, double-tap, menu unduh, keyboard |
| `gallery.js` | Halaman & album | `G.gallery.openAlbum`, `.closeAlbum`, `.lightboxClosed`, `.view`; render album, filter album, lembar album, tab, pencarian, grid justified, mode pilih, menu ZIP album, status sibuk, keyboard |
| `nav.js` | Arsip | Tidak dimuat lagi; navigasi memakai navbar/menu seluler halaman utama |
| `vendor/jszip.min.js` | Pustaka ZIP | Dimuat dinamis oleh `download.js` (`galeri/assets/js/vendor/jszip.min.js`) saat pertama kali membuat ZIP |

Urutan pemuatan penting: `data.js` dan `logos.js` harus dieksekusi sebelum `app.js`; `app.js` harus sebelum `download.js`, `lightbox.js`, `gallery.js`. Rantai promise di `ensureGaleriLoaded()` memuatnya berurutan dengan `script.async = false`; `gallery.js` memanggil `initHome()` saat dieksekusi. Selama pemuatan, `#galeriLoading` menampilkan teks `Memuat galeri…` dan `#galeriPanel` diberi `aria-busy="true"`; bila salah satu skrip gagal dimuat, teks berubah menjadi `Galeri gagal dimuat. Periksa koneksi lalu coba lagi.` dan promise direset agar pemuatan dapat dicoba lagi saat kartu Dokumentasi diklik ulang. `gallery.js` memakai `#page` sebagai elemen yang di-`inert` saat album/lightbox terbuka, dan kelas `html.galeri-locked` untuk mengunci scroll.

Alur status sibuk: `download.js` memanggil `G.setBusy(true/false)`; `gallery.js`, `lightbox.js`, dan `download.js` mendaftarkan listener `G.onBusy(...)` untuk menonaktifkan kontrol dan mengubah label tombol selama unduhan berlangsung. `G.layoutOverlays()` menjaga posisi taskbar dan toast di atas elemen yang sedang terbuka (lightbox, bilah pilih, atau lembar album).

---

## Aksesibilitas dan Pintasan Keyboard

### Aksesibilitas Halaman Utama

- Skip-link "Langsung ke konten" ke `#main` (terlihat saat fokus).
- Struktur heading hierarkis (h1 di hero, h2 per section, h3 di subbagian dan judul kartu proyek).
- Kartu kategori memakai `<button type="button">` dengan `aria-pressed` dan `aria-controls`; kartu proyek memakai `role="button"`, `tabindex="0"`, dan `aria-label`; kartu Dokumentasi mengarah ke `#galeriPanel`.
- Modal: `role="dialog"`, `aria-modal="true"`, `aria-labelledby="modalTitle"`, fokus awal ke tombol tutup, focus trap `Tab`/`Shift+Tab`, `Escape`, klik overlay, dan pemulihan fokus ke kartu pemicu.
- `prefers-reduced-motion` mematikan animasi, termasuk spotlight, stagger, rolling number (angka akhir langsung tampil), shared element/FLIP/exit, bottom sheet/indikator, dan animasi wipe saat mengganti tema (tema berganti langsung); `(pointer: coarse)` menghilangkan kursor kustom.
- Bottom sheet seluler: tombol hamburger memiliki `aria-controls="mobileMenu"` dan `aria-expanded` yang sinkron; `#mobileMenu` memakai `inert` saat tertutup dan dilepas saat terbuka, memiliki `<nav aria-label="Menu navigasi seluler">`, serta handle geser bertanda `aria-hidden="true"`; `Escape` menutup sheet dan mengembalikan fokus ke hamburger.
- Bottom navigation memakai `<nav aria-label="Navigasi cepat">`, keempat ikon SVG-nya dekoratif (`aria-hidden="true"`, `focusable="false"`), dan tautan aktif ditandai `aria-current="location"`.
- Tombol tema memiliki `aria-label` dan `title` yang berubah sesuai mode; kedua ikon SVG-nya dekoratif (`aria-hidden="true"`, `focusable="false"`).
- Rolling number memakai `aria-label` berisi angka akhir dengan digit visual `.roll-col` bertanda `aria-hidden="true"`.
- Teks alternatif pada gambar (foto profil, ikon tools, gambar proyek, thumbnail); tombol ikon memiliki `aria-label`.
- `noscript` menyediakan pesan dan tautan GitHub.

### Aksesibilitas Halaman Galeri

- Panel galeri inline memakai skip-link halaman utama ke `#main`; saat dibuka, kartu Dokumentasi tetap dapat dicapai dengan keyboard.
- Dialog `#sheet` dan `#lb` memakai `role="dialog"`, `aria-modal="true"`, serta `inert` pada latar yang tidak aktif untuk mencegah fokus masuk ke belakang.
- `aria-expanded` dan `aria-controls` pada tombol menu dropdown (unduh album, unduh foto) serta `aria-haspopup="menu"`; item menu memakai `role="menuitem"` dan `role="menu"`.
- Live region: `#projectsCount`, `#albumResult`, `#resultInfo`, `#selMsg`, `#taskText`, dan `#toast` memakai `role="status"` dengan `aria-live="polite"`, sedangkan `#galeriLoading` memakai `role="status"` tanpa `aria-live` eksplisit. `#taskbar` memakai `role="region"` dengan `aria-label="Progres unduhan"`. Saat menampilkan error, `app.js` mengubah `role` toast menjadi `alert` dan `gallery.js` mengubah `role` `#selMsg` menjadi `alert`.
- Mode pilih memakai `aria-pressed` pada tiap foto; radio bingkai memakai `role="radiogroup"` dan `aria-label`.
- Gambar thumbnail memakai `alt` dari keterangan foto; lightbox memakai `aria-labelledby` dan `aria-describedby`.
- Target sentuh diperbesar (≥44px) pada pointer coarse dan layar kecil.
- `prefers-reduced-motion` menonaktifkan tilt, animasi kartu, dan transisi panjang.
- Judul dan tombol memakai teks yang jelas. Tiga belas ikon SVG pada UI galeri inline di `index.html` (pencarian album, kembali ke album, unduh album, dua chevron menu, pencarian dalam album, zoom keluar/masuk, unduh dan chevron lightbox, tutup lightbox, serta sebelumnya/berikutnya) memakai `aria-hidden="true"` dan `focusable="false"`; tombol yang memuatnya sudah memiliki `aria-label` atau teks. Ikon tombol tema (`.theme-toggle__sun`, `.theme-toggle__moon`) juga memakai `aria-hidden="true"` dan `focusable="false"`. Ikon lain di `index.html` (mis. hero, sosial, prestasi, skill, kontak, modal) dan ikon yang dibuat `script.js` (pratinjau serta aksi proyek) tidak memakai `focusable="false"`.

### Daftar Pintasan Keyboard

| Konteks | Tombol | Aksi |
| :--- | :--- | :--- |
| Halaman utama | `Tab` / `Shift+Tab` | Berpindah fokus; di modal terjebak di dalam dialog |
| Halaman utama | `Enter` / `Space` saat fokus kartu proyek | Membuka modal detail proyek |
| Halaman utama | `Escape` | Menutup bottom sheet seluler (jika terbuka, fokus kembali ke hamburger) atau modal proyek (jika terbuka) |
| Halaman utama | `Enter` / `Space` saat fokus tombol tema | Mengganti mode gelap/terang |
| Halaman utama | `Tab` / `Shift+Tab` / `Enter` saat fokus bottom navigation | Berpindah antar tautan Home, Projects, Gallery, Contact dan menggulir ke section tujuan |
| Lembar album | `Escape` | Menutup menu unduh album bila terbuka; membatalkan mode pilih; menghapus pencarian bila fokus di kolom pencarian dan berisi teks; atau menutup lembar album |
| Menu dropdown album/lightbox | `ArrowDown` / `ArrowUp` | Memindahkan fokus antaritem menu |
| Menu dropdown album/lightbox | `Home` / `End` | Fokus ke item pertama / terakhir |
| Menu dropdown album/lightbox | `Escape` / `Tab` | Menutup menu dan mengembalikan fokus ke tombol pemicu |
| Lightbox | `ArrowLeft` / `ArrowRight` | Foto sebelumnya / berikutnya |
| Lightbox | `+` / `=` | Perbesar (×1,5) |
| Lightbox | `-` / `_` | Perkecil (÷1,5) |
| Lightbox | `0` | Reset zoom ke 100% |
| Lightbox | `Escape` | Menutup menu unduh bila terbuka; jika tidak, menutup lightbox |
| Lightbox | Klik dua kali / ketuk dua kali | Zoom 2,5× di titik tersebut atau reset ke 100% |
| Lightbox | `Ctrl` + wheel (atau wheel saat sudah zoom) | Zoom di posisi kursor |
| Lightbox | Geser / swipe / pinch | Navigasi antarfoto (saat 100%), pan (saat zoom), pinch zoom 100–500% |
| Menu seluler (bottom sheet) | `Escape` | Menutup menu seluler dan mengembalikan fokus ke tombol hamburger |
| Menu seluler (bottom sheet) | Geser handle ke bawah | Mengikuti pointer; menutup bila geser >96px atau kecepatan >0,55px/ms, selain itu kembali dengan spring |

Catatan: pintasan lightbox diabaikan saat tombol modifier (`Alt`, `Ctrl`, `Meta`) ditekan dan saat menu unduh lightbox sedang terbuka.

---

## Struktur Folder

Ukuran dibulatkan; total proyek **2.199 berkas, ±1.126,08 MB (≈1,10 GiB)**.

```text
Narzetts/
├── index.html                    # Halaman utama portfolio + UI galeri inline (±54,5 KB)
├── style.css                     # Tema, layout halaman utama, interaksi, kartu kategori, CSS galeri ter-scope (.galeri-app) (±95,5 KB)
├── script.js                     # Data 28 proyek, routing hash, animasi, lazy load galeri, modal (±63,8 KB)
├── site.webmanifest              # Manifest PWA (580 B)
├── README.md                     # Dokumentasi ini (±92,5 KB)
├── images/                       # 48 berkas, ±7,60 MB
│   ├── favicon.webp              # Favicon modern 1254×1254 RGBA (±141 KB)
│   ├── favicon.png               # Favicon/Apple touch icon 1254×1254 RGBA (±1,3 MB)
│   ├── icon-192.png              # Ikon PWA 192×192
│   ├── icon-512.png              # Ikon PWA 512×512
│   ├── foto.webp                 # Foto profil + OG image, 736×899 (±97 KB)
│   ├── kategori/                 # 6 thumbnail WebP 1200×675 untuk kartu kategori (±343 KB)
│   ├── app-icon/                 # 8 berkas: 6 ikon WebP terpakai (vscode, capcut, xampp, figma, canva,
│   │                             #   google-sheets) + after effect.webp dan capcut.png (tidak direferensikan)
│   └── portofolio/               # 29 berkas: 28 gambar proyek terpakai (ss1–ss11.webp, ss13–ss26.webp,
│                                 #   ss27.png, ss28.png 1920×1080, ss29.webp 1440×900; tanpa ss12)
│                                 #   + galeri.webp 1280×720 (tidak direferensikan)
└── galeri/                       # 2.146 berkas, ±1.118,17 MB
    ├── index.html                # Pengalih ke ../index.html#dokumentasi (±1,1 KB)
    ├── assets/                   # 13 berkas, ±0,54 MB
    │   ├── css/
    │   │   └── style.css         # Arsip gaya galeri lama; tidak dimuat lagi (±40 KB)
    │   ├── fonts/
    │   │   └── nunito-sans-latin.woff2   # Font frame canvas (±49,6 KB)
    │   ├── images/logos/
    │   │   ├── canon.png         # Logo Canon (11,4 KB)
    │   │   ├── nikon.png         # Logo Nikon (44,9 KB)
    │   │   └── sony.png          # Logo Sony (15,3 KB)
    │   └── js/
    │       ├── data.js           # Data 7 album / 533 foto (134,9 KB)
    │       ├── logos.js          # Logo kamera base64 untuk canvas (95,6 KB)
    │       ├── app.js            # Inti aplikasi & helper (7,5 KB)
    │       ├── download.js       # Unduhan, ZIP, frame canvas, taskbar (17,2 KB)
    │       ├── lightbox.js       # Pratinjau besar, zoom, gestur (18,7 KB)
    │       ├── gallery.js        # Album, filter, grid, mode pilih (24,4 KB)
    │       ├── nav.js            # Tidak dimuat lagi (arsip)
    │       └── vendor/
    │           └── jszip.min.js  # Pustaka ZIP, dimuat saat dibutuhkan (97,6 KB)
    ├── thumbnail/                # 533 thumbnail WebP, ±12,6 MB (sisi terpanjang ≤640px)
    ├── web/                      # 533 foto pratinjau WebP, ±76,1 MB (sisi terpanjang ≤1920px)
    ├── unduh/                    # 533 JPG siap unduh, ±441,0 MB (sisi terpanjang ≤3000px)
    └── data-lokal/               # 533 JS base64 JPG, ±588,0 MB (khusus unduhan via file://)
```

Catatan struktur:

- Total berkas non-galeri: 53 berkas, ±7,87 MB (5 berkas root + 48 berkas `images/`). Total folder `galeri/`: 2.146 berkas, ±1.118,17 MB (13 aset + `index.html` + 4 folder × 533 berkas).
- Folder `original/` (foto asli) dan `tools/` dari proyek galeri asli **tidak disertakan**. Field `asli` di `data.js` hanya menyimpan path arsip sebagai metadata.
- Font `Instrument Serif` dari proyek galeri asli tidak disertakan; hanya `nunito-sans-latin.woff2` yang dibutuhkan untuk frame unduhan.
- `galeri/data-lokal/` hanya dibutuhkan untuk unduhan saat halaman dibuka lewat `file://`. Untuk publikasi HTTP, folder ini bisa dihapus (menghemat ±588 MB; sisa proyek ±537,85 MB).
- Tiga berkas di `images/` tidak direferensikan halaman maupun skrip: `app-icon/capcut.png`, `app-icon/after effect.webp`, dan `portofolio/galeri.webp` (lihat [Catatan dan Batasan](#catatan-dan-batasan)).

---

## Cara Menjalankan Lokal

Situs ini statis dan tidak memerlukan instalasi dependensi atau proses build.

### Metode 1: Buka Langsung di Browser (`file://`)

- Klik dua kali `index.html` langsung dari browser.
- Semua fitur tampilan, pencarian, lightbox, pemilihan, dan unduhan berjalan; unduhan memakai folder `galeri/data-lokal/`.
- `galeri/index.html` juga dapat dibuka dan akan mengalihkan ke `index.html#dokumentasi`.
- Manifest PWA dan beberapa fitur browser yang membutuhkan origin HTTP/HTTPS mungkin tidak aktif pada `file://`.

### Metode 2: Server HTTP Lokal (disarankan)

Jalankan server dari akar folder proyek agar path relatif `galeri/` dan `images/` bekerja.

**Python 3:**

```bash
cd path/ke/Narzetts
python -m http.server 8080
# Buka http://localhost:8080/ untuk portfolio
# Bagian Dokumentasi terbuka lewat http://localhost:8080/#dokumentasi
```

**XAMPP:**

1. Salin folder proyek ke dalam `C:/xampp/htdocs/` (misalnya `htdocs/narzetts/`).
2. Jalankan **Apache** dari XAMPP Control Panel.
3. Buka `http://localhost/narzetts/`.

**VSCode Live Server:**

1. Pasang ekstensi **Live Server**.
2. Klik kanan `index.html` → **Open with Live Server**.
3. Buka `http://127.0.0.1:5500/#dokumentasi` untuk langsung membuka panel Dokumentasi.

### Publikasi Statis

Unggah seluruh isi folder proyek (termasuk struktur `galeri/`) ke hosting statis apa pun. Jika hanya diakses lewat HTTP/HTTPS, folder `galeri/data-lokal/` boleh tidak diunggah. Tidak ada konfigurasi server, database, atau environment variable yang dibutuhkan.

---

## SEO, PWA, dan Metadata

### Halaman Utama

```html
<title>Narzetts — Dennis Naufal Orlando | Portfolio</title>
<meta name="description" content="Portfolio resmi Dennis Naufal Orlando (Narzetts) — Web Developer, UI Designer, dan Video Editor. Menampilkan karya website, desain antarmuka, dan produksi video." />
<meta name="author" content="Dennis Naufal Orlando" />
<meta name="theme-color" content="#000000" />
<meta property="og:type" content="website" />
<meta property="og:title" content="Narzetts — Dennis Naufal Orlando | Portfolio" />
<meta property="og:description" content="Portfolio resmi Dennis Naufal Orlando (Narzetts) — ..." />
<meta property="og:image" content="images/foto.webp" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Narzetts — Dennis Naufal Orlando | Portfolio" />
<meta name="twitter:description" content="Portfolio resmi Dennis Naufal Orlando (Narzetts) — Web Developer, UI Designer, dan Video Editor." />
<meta name="twitter:image" content="images/foto.webp" />
```

- `meta[name="theme-color"]` awal bernilai `#000000`; skrip tema di `<head>` dan `script.js` memperbaruinya menjadi `#000000` (gelap) atau `#f4f4ec` (terang).
- Meta mobile web app: `apple-mobile-web-app-capable=yes`, `apple-mobile-web-app-status-bar-style=black-translucent`, `apple-mobile-web-app-title=Narzetts`.
- Favicon: `images/favicon.webp` dan `images/favicon.png` (dengan `sizes="32x32"`), shortcut icon, dan apple-touch-icon.
- `lang="id"` pada elemen `<html>`.

### Halaman Galeri Lama

`galeri/index.html` kini bukan halaman konten lagi, melainkan halaman pengalih minimal:

```html
<meta http-equiv="refresh" content="0; url=../index.html#dokumentasi">
<link rel="canonical" href="../index.html#dokumentasi">
<script>location.replace("../index.html#dokumentasi");</script>
```

- `<meta name="robots" content="noindex">` dipasang agar mesin pencari mengindeks `index.html#dokumentasi`.
- Favicon tetap memakai path relatif `../images/`; tidak ada stylesheet atau skrip galeri yang dimuat di halaman pengalih.
- Seluruh metadata portfolio (termasuk Open Graph) berada di `index.html`.

### PWA (`site.webmanifest`)

```json
{
  "name": "Narzetts Portfolio — Dennis Naufal Orlando",
  "short_name": "Narzetts",
  "description": "Portfolio resmi Dennis Naufal Orlando - Web Developer, UI Designer, dan Video Editor",
  "start_url": "./index.html",
  "display": "standalone",
  "background_color": "#000000",
  "theme_color": "#000000",
  "icons": [
    { "src": "images/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any" },
    { "src": "images/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any" }
  ]
}
```

- Manifest hanya ditautkan dari `index.html`; `start_url` mengarah ke `./index.html`.
- Belum ada service worker, sehingga tidak ada caching offline atau strategi cache khusus; PWA di sini terbatas pada manifest, ikon, dan mode `standalone` saat dipasang lewat browser.
- Pemasangan: Android Chrome (Tambahkan ke layar utama), iOS Safari (Share → Add to Home Screen), Desktop Chrome/Edge (ikon install di address bar).

---

## Optimasi dan Performa

| Teknik | Detail |
| :--- | :--- |
| **Tanpa framework** | Tidak ada React/Vue/Tailwind/bundler; hanya HTML, CSS, JS murni |
| **Skrip `defer` & lazy load** | `script.js` memakai `defer`; enam skrip galeri (`data.js`, `logos.js`, `app.js`, `download.js`, `lightbox.js`, `gallery.js`) baru disuntikkan berurutan saat kartu Dokumentasi pertama kali dibuka |
| **Event delegation** | Kursor kustom, spotlight kartu, kartu proyek, grid galeri, dan album memakai listener pada container, bukan per elemen |
| **Throttle `requestAnimationFrame`** | Listener scroll halaman utama berjalan maksimal sekali per frame (navbar, back-to-top, dan scroll spy bottom navigation) |
| **`IntersectionObserver`** | Satu observer untuk semua `.reveal`; observer terpisah untuk rolling number statistik |
| **`ResizeObserver`** | Grid galeri dan kartu lightbox dihitung ulang saat ukuran berubah |
| **Lazy loading gambar** | `loading="lazy"` dan `decoding="async"` pada thumbnail, ikon tools, dan gambar proyek |
| **Format WebP** | Thumbnail, gambar web, ikon tools, dan portofolio memakai WebP; JPG hanya untuk unduhan |
| **Pemisahan ukuran gambar** | `thumbnail/` ≤640px untuk daftar, `web/` ≤1920px untuk pratinjau, `unduh/` ≤3000px hanya diambil saat mengunduh |
| **JSZip dimuat malas** | `jszip.min.js` baru disuntikkan saat ZIP pertama kali dibuat |
| **Preload tetangga** | Lightbox mempreload foto sebelum/sesudahnya dan membersihkan cache setelah 30 URL |
| **Data lokal sesuai kebutuhan** | `data-lokal/<kode>.js` hanya dimuat per foto saat unduhan via `file://` |
| **Font `display=swap` + `preconnect`** | Teks tampil segera; koneksi Google Fonts dimulai lebih awal |
| **Animasi GPU** | Animasi memakai `transform` dan `opacity`; spotlight dan tilt memakai CSS custom property; shared element, exit, stagger, dan FLIP tinggi grid memakai Web Animations API |
| **Reduced motion** | Animasi CSS dipersingkat dan efek JS (spotlight, stagger, rolling number, shared element, FLIP, exit) diganti kondisi instan |

---

## Keamanan dan Validasi Data

- **Tanpa backend**: tidak ada database, API, autentikasi, atau penyimpanan data pengguna. Semua data bersifat statis.
- **Validasi kode foto**: setiap kode harus cocok dengan `^(?:IND|KLP)-\d{6}-\d{3}$` sebelum dipakai untuk membentuk URL berkas; kode tidak valid dilewati/ditolak.
- **Sanitasi HTML**: teks dari data (kegiatan, deskripsi, keterangan, kamera, EXIF, kode) di-escape lewat `G.esc()` sebelum dimasukkan ke `innerHTML`; data proyek di `script.js` adalah konten statis milik pengembang.
- **Nama berkas aman**: nama foto dibentuk dari kode tervalidasi (`<kode>.jpg` / `<kode>-frame.jpg`); nama ZIP memakai tanggal tervalidasi (`^\d{4}-\d{2}-\d{2}$`) dan slug; karakter terlarang pada nama unduhan diganti `_`.
- **Metadata minimal**: EXIF yang disimpan hanya focal length, aperture, shutter speed, dan ISO; tidak ada GPS/koordinat.
- **Tautan eksternal**: tautan `target="_blank"` memakai `rel="noopener noreferrer"` (di HTML maupun template `script.js`).
- **Validasi path unduhan**: pada mode HTTP, URL unduhan dibentuk dari kode tervalidasi dengan `encodeURIComponent`; pada mode `file://`, skrip lokal hanya dimuat berdasarkan kode tervalidasi.
- **Sumber daya eksternal**: hanya stylesheet Google Fonts; JSZip, font Nunito Sans, logo kamera, dan seluruh gambar dilayani secara lokal.
- **Isolasi dialog**: atribut `inert` pada `#page` mencegah interaksi/fokus ke halaman di belakang lembar album dan lightbox selama dialog terbuka; overlay berada di `#galeriOverlays` di luar `#page`.

---

## Ukuran dan Pengelolaan Aset

| Bagian | Berkas | Ukuran |
| :--- | :---: | :---: |
| Berkas root (`index.html`, `style.css`, `script.js`, `site.webmanifest`, `README.md`) | 5 | ±0,30 MB |
| `images/` (6 ikon tools terpakai + 2 ikon tidak direferensikan, 6 thumbnail kategori, 29 gambar portofolio) | 48 | ±7,60 MB |
| **Subtotal non-galeri** | **53** | **±7,87 MB** |
| `galeri/index.html` + `galeri/assets/` | 14 | ±0,54 MB |
| `galeri/thumbnail/` | 533 | 12,57 MB |
| `galeri/web/` | 533 | 76,07 MB |
| `galeri/unduh/` | 533 | 440,98 MB |
| `galeri/data-lokal/` | 533 | 588,02 MB |
| **Subtotal galeri** | **2.146** | **±1.118,17 MB** |
| **Total proyek** | **2.199** | **±1.126,08 MB (≈1,10 GiB)** |

Catatan pengelolaan:

- Folder `galeri/` menyimpan aset dan data galeri; path aset yang dipakai halaman utama bersifat relatif terhadap `index.html` (mis. `galeri/thumbnail/<kode>.webp`).
- `data-lokal/` adalah salinan base64 dari `unduh/` (masing-masing 533 berkas) yang diperlukan hanya untuk unduhan via `file://`. Untuk hosting HTTP, hapus folder ini untuk menghemat ±588 MB; total proyek menjadi ±537,85 MB.
- Folder `original/` dan `tools/` tidak disertakan; bila membutuhkan foto asli, gunakan arsip proyek galeri sumber.
- Di luar berkas yang dipakai, folder `images/` menyimpan tiga berkas tidak direferensikan: `images/app-icon/capcut.png` (531.991 B), `images/app-icon/after effect.webp` (10.794 B), dan `images/portofolio/galeri.webp` (71.876 B).

---

## Kustomisasi dan Pemeliharaan

### Mengubah Warna atau Tipografi

- Halaman utama: ubah token tema gelap di `:root` bagian atas `style.css`; ubah token tema terang di blok `html[data-theme="light"]` pada awal `style.css` (serta override warna hardcoded di blok `TEMA TERANG & ANIMASI WIPE`). Kecepatan/tempo spring diatur lewat `--ease-spring`, warna spotlight lewat `--spotlight-color` (gelap/terang), dan delay stagger kartu proyek lewat `calc(var(--stagger-i) * 55ms)` pada bagian `INTERACTION EFFECTS`.
- Panel galeri inline: ubah token tema gelap di blok `.galeri-app` dan token tema terang di blok `html[data-theme="light"] .galeri-app` pada bagian akhir `style.css` (`--bg`, `--primary`, `--accent`, `--secondary`, `--display`, `--mono`, dst.).
- Jika mengubah warna latar tema, samakan juga `THEME_COLORS` di `script.js` (nilai `meta[name="theme-color"]` dan warna overlay fallback) serta nilai warna di skrip init tema `<head>` `index.html`.
- `galeri/assets/css/style.css` hanya arsip gaya halaman galeri lama dan tidak memengaruhi tampilan saat ini.

### Menambah atau Mengubah Proyek

Lihat [Menambah Proyek Baru](#menambah-proyek-baru). Ringkasnya: tambahkan gambar di `images/portofolio/`, tambahkan objek di `projectsData`, sesuaikan kategori, lalu perbarui dokumentasi jumlah proyek.

### Menambah atau Mengubah Album/Foto Galeri

1. Edit `galeri/assets/js/data.js` dan tambahkan objek album sesuai format (atau baris foto `[asli, ket, kamera, kode, exif, w, h]`).
2. Pastikan kode foto valid (`IND-`/`KLP-` + 6 digit tanggal + 3 digit nomor) dan tidak duplikat.
3. Sediakan empat berkas dengan kode yang sama: `galeri/thumbnail/<kode>.webp`, `galeri/web/<kode>.webp`, `galeri/unduh/<kode>.jpg`, dan `galeri/data-lokal/<kode>.js` (jika ingin unduhan berjalan via `file://`).
4. Isi `galeri/data-lokal/<kode>.js` dengan format `window.__GALERI_UNDUH=window.__GALERI_UNDUH||{};window.__GALERI_UNDUH["<kode>"]="<base64 JPG>";`.
5. Jika menambah album, perbarui teks statis di halaman (misalnya angka awal `data-count-for="dokumentasi"` di kartu kategori) dan angka statistik di README; setelah galeri dimuat, `updateCategoryCounts()` menyinkronkan jumlah album/foto dari `G.stats`.

### Menambah Merek Kamera Baru

Saat ini deteksi merek di `app.js` (`BRAND`) hanya mengenali `canon`, `nikon`, dan `sony`; logo diambil dari `LOGO_URL` dan `LOGO_SIZE` di `app.js` serta `window.GALERI_LOGOS` di `logos.js`. Untuk merek baru: tambahkan regex di `BRAND`, path logo di `LOGO_URL` (`galeri/assets/images/logos/...`), ukuran di `LOGO_SIZE`, berkas PNG di `galeri/assets/images/logos/`, dan data URI base64 di `logos.js` agar frame canvas tetap berfungsi saat `file://`.

### Mengubah Teks dan Konten Halaman Utama

- Profil, resume, prestasi, skills, dan tools berada langsung di markup `index.html`.
- Deskripsi proyek ada di `script.js` (`projectsData`).
- Tautan kontak dan sosial ada di `index.html` (section Contact dan footer); `script.js` hanya berisi data proyek dan logika.
- `site.webmanifest` dan meta tag di `index.html` untuk nama/judul situs.

---

## Catatan dan Batasan

- **Situs statis murni**: tidak ada backend, login, database, atau API. Pencarian dan filter berjalan di sisi klien.
- **Galeri inline**: UI galeri berada di `index.html` (`#galeriPanel` dan `#galeriOverlays`) dengan CSS ter-scope `.galeri-app` di `style.css`; `galeri/index.html` hanya pengalih. Jangan menghapus folder `galeri/` karena data, gambar, dan skrip galeri tetap dimuat dari sana.
- **Unduhan via `file://`** membutuhkan folder `galeri/data-lokal/`. Jika folder itu dihapus, buka halaman lewat HTTP server agar unduhan tetap berfungsi.
- **Batas pilihan manual**: mode Pilih membatasi maksimal 50 foto per ZIP, sedangkan fitur **Unduh album** memproses seluruh foto album (bisa lebih dari 50, misalnya album 128 foto) sehingga prosesnya lebih lama dan berpotensi memakan memori besar, terutama dengan frame canvas.
- **Pencarian album** mencocokkan substring utuh pada format `DD - Bulan - YYYY | Kegiatan`; pencarian dalam album mencocokkan token pada kode, keterangan, kamera, jenis, dan EXIF.
- **Frame unduhan** memakai canvas dan font Nunito Sans lokal; browser harus mendukung Canvas 2D, `toBlob`, dan `document.fonts`. Bila font gagal dimuat dalam 2,5 detik, frame tetap dibuat dengan font fallback.
- **PWA tanpa service worker**: manifest tersedia, tetapi tidak ada caching offline.
- **Aset tidak disertakan**: folder `original/` dan `tools/` dari proyek galeri sumber tidak ada di repo ini; field `asli` pada data hanya metadata.
- **Aset tidak direferensikan**: `images/app-icon/capcut.png`, `images/app-icon/after effect.webp`, dan `images/portofolio/galeri.webp` masih ada di folder proyek tetapi tidak dipakai halaman maupun skrip mana pun. Ketiganya hanya didokumentasikan di README ini dan tidak dihapus.
- **Browser**: ditujukan untuk browser modern yang mendukung `inert`, Pointer Events, `ResizeObserver`, `AbortController`, `replaceAll`, dan CSS container queries (Chrome/Edge/Firefox/Safari versi terbaru).

---

## Kontak dan Lisensi

| Platform | Info |
| :--- | :--- |
| Email | [narzetts@gmail.com](mailto:narzetts@gmail.com) |
| Instagram | [@dennaufal1](https://instagram.com/dennaufal1) |
| GitHub | [github.com/narzetts](https://github.com/narzetts) |
| LinkedIn | [Dennis Naufal Orlando](https://www.linkedin.com/in/dennis-naufal-orlando-2a2a363a7/) |

© 2026 Dennis Naufal Orlando (Narzetts). All rights reserved.

Dibangun dengan HTML, CSS, dan Vanilla JavaScript. Foto dan dokumentasi galeri adalah milik Dennis Naufal Orlando.
