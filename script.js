const projectsData = [
        {
          filter: "web",
          category: "Web Development",
          image: "images/portofolio/ss29.webp",
          title: "DeFramy",
          shortDesc:
            "Aplikasi web statis untuk membingkai foto dengan motif songket, menambahkan filter dan penyesuaian warna, memotong dan memutar foto, lalu menampilkan data kamera dari EXIF di bagian bawah bingkai. Seluruh proses berjalan di browser; foto tidak diunggah ke server.",
          fullDesc:
            "DeFramy adalah aplikasi web statis untuk membingkai foto dengan motif songket, menambahkan filter dan penyesuaian warna, memotong dan memutar foto, serta menampilkan data kamera dari EXIF di bagian bawah bingkai. Tersedia bingkai Songket, Putih, dan Hitam; filter Asli, Mono, Sepia, Senja, Sejuk, dan Pudar; rasio potong asli, 1:1, 4:5, dan 9:16; tiga motif songket dengan benang emas atau perak; logo kamera otomatis maupun manual; nama fotografer; ekspor JPG/PNG, unduh banyak foto sebagai ZIP, dan berbagi lewat Web Share API. Seluruh proses berjalan di browser; foto tidak diunggah ke server.",
          languages: ["HTML", "CSS", "JavaScript"],
          apps: ["VSCode"],
          webLink: "https://narzetts.github.io/DeFramy/",
          codeLink: "https://github.com/Narzetts/DeFramy",
          badge: "Web Dev",
        },
        {
          filter: "web",
          category: "Web Development",
          image: "images/portofolio/ss28.png",
          title: "Lahat GeoExplorer",
          shortDesc:
            "Peta interaktif Kabupaten Lahat, Sumatera Selatan berbasis Leaflet untuk menjelajahi batas kecamatan dan desa, infrastruktur, fasilitas umum, topografi, statistik wilayah, pengukuran jarak dan luas, serta rute mobil.",
          fullDesc:
            "Lahat GeoExplorer adalah aplikasi peta interaktif Kabupaten Lahat, Sumatera Selatan berbasis Leaflet. Mendukung lapisan administrasi, transportasi, hidrografi, fasilitas umum, dan topografi; statistik per kecamatan dan detail wilayah; pengukuran jarak dan luas; pencarian lokal; rute mobil (OSRM); ekspor PNG, CSV, dan cetak; serta penggunaan offline.",
          languages: ["HTML", "CSS", "JavaScript"],
          apps: ["VSCode"],
          codeLink: "https://github.com/Narzetts/lahat-geoexplorer",
          badge: "Web Dev",
        },
        {
          filter: "web",
          category: "Web Development",
          image: "images/portofolio/ss27.png",
          title: "Denachat",
          shortDesc:
            "Denachat adalah aplikasi web chat untuk mencari dan terhubung dengan pengguna lain melalui username, mengelola permintaan pertemanan, serta menerima rekomendasi pengguna berdasarkan minat, kampus, dan jurusan.",
          fullDesc:
            "Denachat adalah aplikasi web chat yang memudahkan pengguna mencari dan terhubung dengan orang lain melalui username. Pengguna dapat mengirim, menerima, menolak, atau memblokir permintaan pertemanan, melihat daftar chat beserta status online, serta mendapatkan rekomendasi pengguna berdasarkan kategori umum, minat, kampus, dan jurusan. Dibangun menggunakan PHP, SQL, CSS, dan JavaScript.",
          languages: ["PHP", "SQL", "CSS", "JavaScript"],
          apps: ["VSCode", "XAMPP"],
          webLink: "https://denachat.ct.ws",
          badge: "Web Dev",
        },
        {
          filter: "web",
          category: "Web Development",
          image: "images/portofolio/ss26.webp",
          title: "DeTim",
          shortDesc:
            "Aplikasi web untuk membagi daftar nama menjadi beberapa kelompok tugas secara acak dan seimbang. Cocok untuk pembagian kelompok kelas, kerja kelompok, proyek, atau acara.",
          fullDesc:
            "DeTim adalah aplikasi web untuk membagi daftar nama menjadi beberapa kelompok tugas secara acak dan seimbang. Cocok untuk pembagian kelompok kelas, kerja kelompok, proyek, atau acara. Dibangun menggunakan HTML, CSS, dan JavaScript.",
          languages: ["HTML", "CSS", "JavaScript"],
          apps: ["VSCode"],
          webLink: "https://narzetts.github.io/DeTim/",
          codeLink: "https://github.com/Narzetts/DeTim",
          badge: "Web Dev",
        },
        {
          filter: "spreadsheet",
          category: "Spreadsheet",
          image: "images/portofolio/ss25.webp",
          title: "RAMADHAN PRODUKTIF 1447 H SMAN 4 LAHAT",
          shortDesc:
            "Platform digital berbasis Google Spreadsheet untuk membantu siswa/i SMAN 4 Lahat mencatat, memantau, dan mengevaluasi aktivitas ibadah selama bulan Ramadhan secara terstruktur.",
          fullDesc:
            "Platform digital berbasis Google Spreadsheet yang dirancang untuk membantu siswa/i SMAN 4 Lahat dalam mencatat, memantau, dan mengevaluasi aktivitas ibadah selama bulan Ramadhan. Platform ini memfasilitasi tracking ibadah harian secara terstruktur sehingga mendorong kedisiplinan, konsistensi, serta meningkatkan produktivitas dan kualitas ibadah siswa selama Ramadhan.",
          apps: ["Google Spreadsheet"],
          webLink:
            "https://docs.google.com/spreadsheets/d/1WiiDRHPbBGbBlrs6kUSEaV-Kyz2JVRj4AH2QKLwnuck/edit?usp=sharing",
          badge: "Spreadsheet",
        },
        {
          filter: "web",
          category: "Web Development",
          image: "images/portofolio/ss24.webp",
          title: "MABAVERSE",
          shortDesc:
            "Portal ospek terpusat untuk kampus: jadwal, absensi dengan foto dan validasi lokasi, tugas, pengumuman, pengesahan mahasiswa baru, dan rekap untuk panitia serta admin.",
          fullDesc:
            "MABAVERSE adalah portal ospek terpusat untuk kampus. Di dalamnya tersedia jadwal kegiatan, absensi dengan foto dan validasi lokasi, tugas, pengumuman, pengesahan mahasiswa baru, serta rekap data untuk panitia dan admin.",
          languages: ["PHP", "SQL", "CSS", "JavaScript"],
          apps: ["VSCode", "XAMPP"],
          codeLink: "https://github.com/Narzetts/MABAVERSE",
          badge: "Web Dev",
        },
        {
          filter: "web",
          category: "Web Development",
          image: "images/portofolio/ss23.webp",
          title: "ETERELSIX V2",
          shortDesc:
            "ETERELSIX v2 adalah versi upgrade total dari website kelas sebelumnya. Website ini dibangun ulang dari nol dengan antarmuka modern, animasi dinamis, fitur interaktif, dan performa yang jauh lebih baik, tetap dalam satu file HTML murni tanpa framework berat.",
          fullDesc:
            "ETERELSIX v2 adalah versi upgrade total dari website kelas sebelumnya. Dibangun ulang dari nol dengan antarmuka modern, animasi dinamis, fitur interaktif, dan performa yang jauh lebih baik, tetap dalam satu file HTML murni tanpa framework berat.",
          languages: ["HTML", "CSS", "JavaScript"],
          apps: ["VSCode"],
          webLink: "https://narzetts.github.io/ETERELSIX/",
          codeLink: "https://github.com/Narzetts/ETERELSIX",
          badge: "Web Dev",
        },
        {
          filter: "web",
          category: "Web Development",
          image: "images/portofolio/ss22.webp",
          title: "Website ETERELSIX Lama",
          shortDesc:
            "Website resmi Kelas X.6 ETERELSIX (ETERNITY OBELIX SIX) SMA Negeri Lahat. Dibuat oleh Dennis Naufal Orlando sebagai portal informasi kelas yang mencakup pengurus kelas, jadwal piket, dan jadwal pelajaran.",
          fullDesc:
            "Website resmi Kelas X.6 ETERELSIX (ETERNITY OBELIX SIX) SMA Negeri Lahat. Dibuat oleh Dennis Naufal Orlando sebagai portal informasi kelas yang mencakup pengurus kelas, jadwal piket, dan jadwal pelajaran.",
          languages: ["HTML", "CSS", "JavaScript"],
          apps: ["VSCode"],
          webLink: "https://narzetts.github.io/Website-ETERELSIX-Lama/",
          codeLink: "https://github.com/Narzetts/Website-ETERELSIX-Lama",
          badge: "Web Dev",
        },
                  {
          filter: "web",
          category: "Web Development",
          image: "images/portofolio/ss21.webp",
          title: "Neravaz",
          shortDesc:
            "Aplikasi pencatatan keuangan organisasi berbasis akuntansi untuk membantu bendahara, ketua, dan anggota mengelola keuangan secara sederhana dan terstruktur.",
          fullDesc:
            "Neravaz adalah aplikasi pencatatan keuangan organisasi berbasis akuntansi yang dirancang untuk mempermudah bendahara, ketua, dan anggota dalam mengelola keuangan organisasi secara sederhana dan terstruktur. Versi awal ini berfokus pada kebutuhan dasar pengelolaan keuangan, mulai dari pencatatan transaksi, pengelolaan akun (Chart of Account), penyusunan jurnal umum, hingga penyajian laporan keuangan dasar. Selain itu, aplikasi juga menyediakan fitur manajemen anggota, pengelolaan iuran, autentikasi pengguna, serta kemampuan ekspor data untuk mendukung administrasi organisasi yang lebih tertata. Neravaz v0.1 menjadi fondasi awal sebelum pengembangan fitur lanjutan pada versi berikutnya.",
          languages: ["PHP", "SQL", "CSS", "JavaScript"],
          apps: ["VSCode", "XAMPP"],
          codeLink: "https://github.com/Narzetts/Neravaz",
          badge: "Web Dev",
        },
        {
          filter: "web",
          category: "Web Development",
          image: "images/portofolio/ss20.webp",
          title: "Devalune",
          shortDesc:
            "Devalune adalah aplikasi web untuk menghitung Nilai Buku, estimasi Nilai Pasar, dan rekomendasi jual atau tahan dalam satu halaman. Dibangun dengan JavaScript vanilla, dan dilengkapi grafik analisis interaktif.",
          fullDesc:
            "Devalune adalah aplikasi web untuk menghitung Nilai Buku, estimasi Nilai Pasar, dan rekomendasi jual atau tahan dalam satu halaman. Dibangun dengan JavaScript vanilla, dan dilengkapi grafik analisis interaktif.",
          languages: ["HTML", "CSS", "JavaScript"],
          apps: ["VSCode"],
          webLink: "https://devalune.rf.gd/",
          codeLink: "https://github.com/Narzetts/Devalune",
          badge: "Web Dev",
        },{
          filter: "web",
          category: "Web Development",
          image: "images/portofolio/ss19.webp",
          title: "HISABARA",
          shortDesc:
            "HISABARA dirancang untuk membantu pengurus masjid melakukan pencatatan, pelaporan, pengawasan, dan pengelolaan keuangan secara lebih transparan, terstruktur, efisien, dan sesuai standar akuntansi entitas nonlaba.",
          fullDesc:
            "Hisabara dirancang untuk membantu pengurus masjid melakukan pencatatan, pelaporan, pengawasan, dan pengelolaan keuangan secara lebih transparan, terstruktur, efisien, dan sesuai standar akuntansi entitas nonlaba.",
          languages: ["PHP", "CSS", "JavaScript", "MySQL"],
          apps: ["VSCode", "XAMPP"],
          codeLink: "https://github.com/Narzetts/HISABARA",
          badge: "Web Dev",
        },{
          filter: "web",
          category: "Web Development",
          image: "images/portofolio/ss18.webp",
          title: "ASFOUR 2026 Website",
          shortDesc:
            "ASFOUR 2026 Website adalah pengembangan dari ASFOUR 2025 dengan tampilan lebih modern, fitur lebih interaktif, serta dukungan AI Analysis untuk membantu analisis hasil survei secara cepat, akurat, dan responsif.",
          fullDesc:
            "ASFOUR 2026 Website adalah pengembangan dari ASFOUR 2025 dengan tampilan lebih modern, fitur lebih interaktif, serta dukungan AI Analysis untuk membantu analisis hasil survei secara cepat, akurat, dan responsif. Dibangun dengan PHP, MySQL, dan JavaScript, website ini menyediakan dashboard admin yang mudah digunakan untuk mengelola data survei, serta tampilan responsif yang optimal di berbagai perangkat.",
          languages: ["PHP", "CSS", "JavaScript", "MySQL"],
          apps: ["VSCode", "XAMPP"],
          webLink: "https://asfour2026.my.id",
          codeLink: "https://github.com/Narzetts/ASFOUR-2026/tree/main",
          badge: "Web Dev",
        },
        {
          filter: "web",
          category: "Web Development",
          image: "images/portofolio/ss1.webp",
          title: "AutoJurnal",
          shortDesc:
            "Aplikasi pencatatan jurnal umum otomatis. Anda mengelola transaksi keuangan dengan mudah. Sistem mendeteksi akun debit dan kredit secara otomatis.",
          fullDesc:
            "AutoJurnal automates your general journal entries. The system automatically detects debit and credit accounts. Input transactions manually or via Excel. Balance sheets are checked in real time. No backend server required. Runs directly in your browser. Responsive and professional. Suitable for small businesses and students.",
          languages: ["HTML", "CSS", "JavaScript"],
          apps: ["VSCode"],
          webLink: "https://narzetts.github.io/AutoJurnal/",
          codeLink: "https://github.com/Narzetts/AutoJurnal",
          badge: "Web Dev",
        },
        {
          filter: "web",
          category: "Web Development",
          image: "images/portofolio/ss2.webp",
          title: "School Graduation Announcement System",
          shortDesc:
            "School Graduation Announcement System is a PHP and MySQL web app for publishing graduation results. Students check status via NISN, and admins manage data through a dashboard.",
          fullDesc:
            "School Graduation Announcement System is a PHP and MySQL web application for publishing student graduation results online. Students check their status using NISN, while admins manage student data through a dashboard with add, edit, delete, import, and export features.",
          languages: ["PHP", "CSS", "JavaScript", "MySQL"],
          apps: ["VSCode", "XAMPP"],
          codeLink:
            "https://github.com/Narzetts/School-Graduation-Announcement-System",
          badge: "Web Dev",
        },
        {
          filter: "web",
          category: "Web Development",
          image: "images/portofolio/ss3.webp",
          title: "Voting App",
          shortDesc:
            "Voting App adalah sistem voting berbasis web yang dirancang untuk sekolah atau organisasi. Memungkinkan admin mengelola kandidat, pemilih, serta memantau hasil suara secara real-time. Dibangun dengan desain modern, keamanan login, dan tampilan responsif untuk semua perangkat.",
          fullDesc:
            "Voting App adalah sistem voting berbasis web yang dirancang untuk sekolah atau organisasi. Memungkinkan admin mengelola kandidat, pemilih, serta memantau hasil suara secara real-time. Dibangun dengan desain modern, keamanan login, dan tampilan responsif untuk semua perangkat.",
          languages: ["PHP", "CSS", "JavaScript", "MySQL"],
          apps: ["VSCode", "XAMPP"],
          codeLink: "https://github.com/Narzetts/Modern-Voting-App",
          badge: "Web Dev",
        },
        {
          filter: "web",
          category: "Web Development",
          image: "images/portofolio/ss4.webp",
          title: "Student Attendance Website",
          shortDesc:
            "Student Attendance Website adalah sistem manajemen kehadiran siswa berbasis web yang dirancang untuk sekolah. Memungkinkan admin mengelola data siswa, absensi, serta memantau statistik kehadiran secara real-time. Dibangun dengan desain modern, keamanan login, dan tampilan responsif untuk semua perangkat.",
          fullDesc:
            "Student Attendance Website adalah sistem manajemen kehadiran siswa berbasis web yang dirancang untuk sekolah. Memungkinkan admin mengelola data siswa, absensi, serta memantau statistik kehadiran secara real-time. Dibangun dengan desain modern, keamanan login, dan tampilan responsif untuk semua perangkat.",
          languages: ["PHP", "CSS", "JavaScript", "MySQL"],
          apps: ["VSCode", "XAMPP"],
          codeLink: "https://github.com/Narzetts/Student-Attendance-Website",
          badge: "Web Dev",
        },
        {
          filter: "web",
          category: "Web Development",
          image: "images/portofolio/ss5.webp",
          title: "ASFOUR 2025 Website",
          shortDesc:
            "ASFOUR 2025 Website adalah platform untuk membuat dan mengelola survei online. Memungkinkan admin untuk membuat formulir survei, mengumpulkan data, dan menganalisis hasil secara real-time. Dibangun dengan desain modern, keamanan login, dan tampilan responsif untuk semua perangkat.",
          fullDesc:
            "ASFOUR 2025 Website adalah platform untuk membuat dan mengelola survei online. Memungkinkan admin untuk membuat formulir survei, mengumpulkan data, dan menganalisis hasil secara real-time. Dibangun dengan desain modern, keamanan login, dan tampilan responsif untuk semua perangkat.",
          languages: ["PHP", "CSS", "JavaScript", "MySQL"],
          apps: ["VSCode", "XAMPP"],
          codeLink: "https://github.com/Narzetts/Asfour-Survey-Website",
          badge: "Web Dev",
        },
        {
          filter: "web",
          category: "Web Development",
          image: "images/portofolio/ss6.webp",
          title: "Chaviet",
          shortDesc:
            "Aplikasi mengirimkan pesan ke seluruh orang dengan user anonim. Dibangun dengan PHP, MySQL, dan JavaScript. Fitur: kirim pesan anonim, lihat pesan orang lain, dan sistem keamanan untuk mencegah penyalahgunaan.",
          fullDesc:
            "Chaviet adalah aplikasi untuk mengirimkan pesan ke seluruh orang dengan user anonim. Dibangun dengan PHP, MySQL, dan JavaScript. Fitur: kirim pesan anonim, lihat pesan orang lain, dan sistem keamanan untuk mencegah penyalahgunaan.",
          languages: ["PHP", "CSS", "JavaScript", "MySQL"],
          apps: ["VSCode", "XAMPP"],
          badge: "Web Dev",
        },
        {
          filter: "wordpress",
          category: "WordPress Development",
          image: "images/portofolio/ss7.webp",
          title: "GEMA",
          shortDesc:
            "GEMA adalah platform pembelajaran bahasa isyarat yang interaktif dan fleksibel, dilengkapi fitur latihan percakapan, kuis, pembelajaran abjad, dan kosakata sehari-hari yang dapat diakses kapan saja.",
          fullDesc:
            "GEMA adalah platform pembelajaran bahasa isyarat yang interaktif dan fleksibel, dilengkapi fitur latihan percakapan, kuis, pembelajaran abjad, dan kosakata sehari-hari yang dapat diakses kapan saja.",
          apps: ["Wordpress", "XAMPP"],
          badge: "WordPress",
        },
        {
          filter: "wordpress",
          category: "WordPress Development",
          image: "images/portofolio/ss8.webp",
          title: "Sinyal Perubahan",
          shortDesc:
            "Platform komunitas media yang menyampaikan aspirasi generasi muda dan membina kepemimpinan serta karakter untuk mencetak pemimpin emas yang kritis terhadap perubahan.",
          fullDesc:
            "Sinyal Perubahan adalah platform komunitas media yang menyampaikan aspirasi generasi muda dan membina kepemimpinan serta karakter untuk mencetak pemimpin emas yang kritis terhadap perubahan.",
          apps: ["Wordpress", "XAMPP"],
          webLink: "https://sinyalperubahan.rf.gd/",
          badge: "WordPress",
        },
        {
          filter: "design",
          category: "UI Design",
          image: "images/portofolio/ss9.webp",
          title: "Degame",
          shortDesc:
            "Degame adalah platform instalasi game PC yang memudahkan pengguna mengunduh, menginstal, dan mengelola game secara cepat, aman, dan praktis dalam satu tempat.",
          fullDesc:
            "Degame adalah platform instalasi game PC yang memudahkan pengguna mengunduh, menginstal, dan mengelola game secara cepat, aman, dan praktis dalam satu tempat.",
          apps: ["Figma"],
          badge: "UI Design",
        },
        {
          filter: "design",
          category: "UI Design",
          image: "images/portofolio/ss10.webp",
          title: "Website Xiaomi",
          shortDesc:
            "Website Xiaomi menampilkan promosi Xiaomi 13 Ultra dengan fokus pada keunggulan kamera profesional, performa tinggi, dan desain premium. Halaman ini menyajikan spesifikasi utama, fitur unggulan, serta visual produk yang menarik untuk memberikan informasi singkat dan jelas kepada pengguna.",
          fullDesc:
            "Website Xiaomi menampilkan promosi Xiaomi 13 Ultra dengan fokus pada keunggulan kamera profesional, performa tinggi, dan desain premium. Halaman ini menyajikan spesifikasi utama, fitur unggulan, serta visual produk yang menarik untuk memberikan informasi singkat dan jelas kepada pengguna.",
          apps: ["Figma"],
          badge: "UI Design",
        },
        {
          filter: "design",
          category: "UI Design",
          image: "images/portofolio/ss11.webp",
          title: "Noor Compass",
          shortDesc:
            "Noor Compass adalah aplikasi Islami yang membantu pengguna menemukan arah kiblat, membaca Al-Qur'an, dan mengakses berita Islami secara praktis dalam satu platform. Aplikasi ini dirancang sederhana, akurat, dan mudah digunakan untuk mendukung aktivitas ibadah sehari-hari.",
          fullDesc:
            "Noor Compass adalah aplikasi Islami yang membantu pengguna menemukan arah kiblat, membaca Al-Qur'an, dan mengakses berita Islami secara praktis dalam satu platform. Aplikasi ini dirancang sederhana, akurat, dan mudah digunakan untuk mendukung aktivitas ibadah sehari-hari.",
          apps: ["Figma"],
          badge: "UI Design",
        },
        {
          filter: "design",
          category: "UI Design",
          image: "images/portofolio/ss13.webp",
          title: "Website ETERELSIX",
          shortDesc:
            "Website ETERELSIX adalah website kelas yang menyajikan informasi lengkap seperti biodata siswa, struktur organisasi kelas, jadwal pelajaran, jadwal piket, serta galeri kegiatan. Website ini dirancang sederhana dan terorganisir untuk memudahkan akses informasi dan dokumentasi aktivitas kelas dalam satu tempat.",
          fullDesc:
            "Website ETERELSIX adalah website kelas yang menyajikan informasi lengkap seperti biodata siswa, struktur organisasi kelas, jadwal pelajaran, jadwal piket, serta galeri kegiatan. Website ini dirancang sederhana dan terorganisir untuk memudahkan akses informasi dan dokumentasi aktivitas kelas dalam satu tempat.",
          apps: ["Figma"],
          badge: "UI Design",
        },
        {
          filter: "video",
          category: "Video Production",
          image: "images/portofolio/ss14.webp",
          title: "TOXIC Society || P5 Kelas X6 SMA Unggul Negeri 4 Lahat",
          shortDesc:
            "Video ini menampilkan penampilan drama dari siswa kelas X.6 SMAN 4 Lahat dalam rangka Projek Penguatan Profil Pelajar Pancasila (P5) dengan tema Anti Bullying. Drama ini menggambarkan realitas yang sering terjadi di lingkungan sekolah, yaitu tindakan perundungan yang berdampak besar pada kondisi mental dan sosial korban.",
          fullDesc:
            "Video ini menampilkan penampilan drama dari siswa kelas X.6 SMAN 4 Lahat dalam rangka Projek Penguatan Profil Pelajar Pancasila (P5) dengan tema Anti Bullying. Drama ini menggambarkan realitas yang sering terjadi di lingkungan sekolah, yaitu tindakan perundungan yang berdampak besar pada kondisi mental dan sosial korban.",
          apps: ["CapCut"],
          webLink: "https://youtu.be/eqyS1ZTGoXc",

          badge: "Video",
        },
        {
          filter: "video",
          category: "Video Production",
          image: "images/portofolio/ss15.webp",
          title:
            "Film Pendek - TANOS SMA 2024 - Pantauan : Rumah Sejati yang Penuh Kebersamaan - ARKAMITRA",
          shortDesc:
            "Film pendek ini menampilkan tradisi Pantauan dari Lahat yang penuh nilai gotong royong dan kepedulian. Melalui kisah generasi muda, film ini mengajak kita untuk menjaga dan melestarikan budaya yang mulai terlupakan.",
          fullDesc:
            "Film pendek ini menampilkan tradisi Pantauan dari Lahat yang penuh nilai gotong royong dan kepedulian. Melalui kisah generasi muda, film ini mengajak kita untuk menjaga dan melestarikan budaya yang mulai terlupakan.",
          apps: ["CapCut"],
          webLink: "https://youtu.be/X8WmORzoI9Q",
          badge: "Video",
        },
        {
          filter: "video",
          category: "Video Production",
          image: "images/portofolio/ss16.webp",
          title:
            "JEJAK LENSA - FILM PENDEK FLS3N TINGKAT KABUPATEN - SMAN 4 LAHAT",
          shortDesc:
            "Seorang pemuda bernama Bakrie menemukan kembali kecintaannya pada budaya lokal setelah membaca sebuah buku tentang peninggalan megalitik di Sumatera Selatan. Dengan kameranya, ia memulai perjalanan untuk mendokumentasikan situs-situs budaya dan rumah adat. Melalui lensa, ia menyadari bahwa fotografi bukan hanya hobi, tetapi cara untuk menjaga dan mengenalkan warisan budaya kepada dunia.",
          fullDesc:
            "Seorang pemuda bernama Bakrie menemukan kembali kecintaannya pada budaya lokal setelah membaca sebuah buku tentang peninggalan megalitik di Sumatera Selatan. Dengan kameranya, ia memulai perjalanan untuk mendokumentasikan situs-situs budaya dan rumah adat. Melalui lensa, ia menyadari bahwa fotografi bukan hanya hobi, tetapi cara untuk menjaga dan mengenalkan warisan budaya kepada dunia.",
          apps: ["CapCut"],
          webLink: "https://www.youtube.com/watch?v=mE51dl9vvKs",
          badge: "Video",
        },
        {
          filter: "video",
          category: "Video Production",
          image: "images/portofolio/ss17.webp",
          title:
            "Tenggelamnya Kapal Van Der Wijck | Sendratasik XII P6 | SMAN 4 Lahat",
          shortDesc:
            "Drama ini mengangkat kisah cinta tragis antara Zainuddin dan Hayati yang terhalang oleh adat dan status sosial. Zainuddin, pemuda berdarah Minang, tidak sepenuhnya diterima oleh masyarakat karena latar belakang keluarganya. Cintanya kepada Hayati harus berhadapan dengan tekanan adat dan pilihan keluarga.",
          fullDesc:
            "Drama ini mengangkat kisah cinta tragis antara Zainuddin dan Hayati yang terhalang oleh adat dan status sosial. Zainuddin, pemuda berdarah Minang, tidak sepenuhnya diterima oleh masyarakat karena latar belakang keluarganya. Cintanya kepada Hayati harus berhadapan dengan tekanan adat dan pilihan keluarga. Perjalanan hidup mereka dipenuhi pengorbanan, penolakan, dan penyesalan yang berujung pada peristiwa tenggelamnya kapal Van Der Wijck. Kisah ini menggambarkan konflik antara cinta, harga diri, dan norma sosial yang kaku.",
          apps: ["CapCut"],
          webLink: "https://www.youtube.com/watch?v=Q3CzaAOd0V0",
          badge: "Video",
        },
      ];

// DOM Elements Cache
const elements = {
  cursorDot: document.getElementById('cursorDot'),
  cursorRing: document.getElementById('cursorRing'),
  loader: document.getElementById('loader'),
  loaderBar: document.getElementById('loaderBar'),
  loaderPercent: document.getElementById('loaderPercent'),
  navbar: document.getElementById('navbar'),
  themeToggle: document.getElementById('themeToggle'),
  hamburger: document.getElementById('hamburger'),
  mobileMenu: document.getElementById('mobileMenu'),
  backToTop: document.getElementById('backToTop'),
  projectsGrid: document.getElementById('projectsGrid'),
  projectsTitle: document.getElementById('projectsTitle'),
  projectsCount: document.getElementById('projectsCount'),
  categoryCards: document.querySelectorAll('.category-card'),
  projectsPanel: document.getElementById('projectsPanel'),
  galeriPanel: document.getElementById('galeriPanel'),
  galeriLoading: document.getElementById('galeriLoading'),
  modalOverlay: document.getElementById('modalOverlay'),
  modalCloseBtn: document.getElementById('modalCloseBtn'),
  modalTitle: document.getElementById('modalTitle'),
  modalCategory: document.getElementById('modalCategory'),
  modalHeading: document.getElementById('modalHeading'),
  modalDesc: document.getElementById('modalDesc'),
  modalImage: document.getElementById('modalImage'),
  modalLanguages: document.getElementById('modalLanguages'),
  modalLangRow: document.getElementById('modalLangRow'),
  modalApplications: document.getElementById('modalApplications'),
  modalActions: document.getElementById('modalActions'),
  typedText: document.getElementById('typedText'),
  mobileSheet: document.getElementById('mobileSheet'),
  mobileSheetHandle: document.getElementById('mobileSheetHandle'),
  bottomNav: document.getElementById('bottomNav'),
};

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 0. Tema Gelap/Terang dengan Animasi Wipe
const THEME_STORAGE_KEY = 'narzetts-theme';
const THEME_COLORS = { dark: '#000000', light: '#f4f4ec' };
let themeTransitioning = false;

function currentTheme() {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

function getSavedTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' || saved === 'dark' ? saved : null;
  } catch (_) {
    return null;
  }
}

function updateThemeUi(theme) {
  const isLight = theme === 'light';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', THEME_COLORS[theme]);
  if (elements.themeToggle) {
    elements.themeToggle.setAttribute('aria-label', isLight ? 'Ganti ke mode gelap' : 'Ganti ke mode terang');
    elements.themeToggle.setAttribute('title', isLight ? 'Mode gelap' : 'Mode terang');
  }
}

function applyTheme(theme, persist = true) {
  document.documentElement.setAttribute('data-theme', theme);
  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (_) {}
  }
  updateThemeUi(theme);
}

function runFallbackWipe(theme) {
  const rect = elements.themeToggle.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const overlay = document.createElement('div');
  overlay.className = 'theme-wipe-overlay';
  overlay.style.background = THEME_COLORS[theme];
  overlay.style.clipPath = `circle(0px at ${x}px ${y}px)`;
  document.body.appendChild(overlay);
  const anim = overlay.animate(
    [
      { clipPath: `circle(0px at ${x}px ${y}px)` },
      { clipPath: `circle(${radius}px at ${x}px ${y}px)` },
    ],
    { duration: 620, easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)', fill: 'forwards' }
  );
  const finish = () => {
    overlay.remove();
    themeTransitioning = false;
  };
  anim.onfinish = () => {
    applyTheme(theme);
    const fade = overlay.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, easing: 'ease-out' });
    fade.onfinish = finish;
    fade.oncancel = finish;
  };
  anim.oncancel = finish;
}

function toggleTheme() {
  if (themeTransitioning) return;
  const theme = currentTheme() === 'light' ? 'dark' : 'light';
  if (prefersReducedMotion || !elements.themeToggle) {
    applyTheme(theme);
    return;
  }
  if (typeof document.startViewTransition !== 'function') {
    themeTransitioning = true;
    runFallbackWipe(theme);
    return;
  }
  const rect = elements.themeToggle.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  themeTransitioning = true;
  const transition = document.startViewTransition(() => applyTheme(theme));
  transition.ready
    .then(() => {
      document.documentElement.animate(
        {
          clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
        },
        {
          duration: 620,
          easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    })
    .catch(() => {});
  transition.finished.catch(() => {}).finally(() => {
    themeTransitioning = false;
  });
}

updateThemeUi(currentTheme());
if (elements.themeToggle) {
  elements.themeToggle.addEventListener('click', toggleTheme);
}
if (window.matchMedia) {
  const schemeQuery = window.matchMedia('(prefers-color-scheme: light)');
  const handleSchemeChange = (event) => {
    if (getSavedTheme()) return;
    const theme = event.matches ? 'light' : 'dark';
    if (theme !== currentTheme()) applyTheme(theme, false);
  };
  if (schemeQuery.addEventListener) schemeQuery.addEventListener('change', handleSchemeChange);
  else if (schemeQuery.addListener) schemeQuery.addListener(handleSchemeChange);
}

// 1. Terminal Typing Effect in Hero
const typingPhrases = ['Web Developer', 'Video Editor', 'UI Designer'];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeAnimation() {
  if (prefersReducedMotion) {
    elements.typedText.textContent = typingPhrases[0];
    return;
  }
  const currentPhrase = typingPhrases[phraseIndex];
  if (isDeleting) {
    elements.typedText.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
  } else {
    elements.typedText.textContent = currentPhrase.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 40 : 80;
  if (!isDeleting && charIndex === currentPhrase.length) {
    speed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % typingPhrases.length;
    speed = 500;
  }
  setTimeout(typeAnimation, speed);
}
typeAnimation();

// 2. Custom Cursor with Event Delegation (Ultra Lightweight & Responsive)
const isFinePointer = window.matchMedia('(pointer: fine)').matches;
if (isFinePointer && elements.cursorDot && elements.cursorRing) {
  document.body.classList.add('custom-cursor');
  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    elements.cursorDot.style.left = `${mouseX - 4}px`;
    elements.cursorDot.style.top = `${mouseY - 4}px`;
  }, { passive: true });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    elements.cursorRing.style.left = `${ringX - 18}px`;
    elements.cursorRing.style.top = `${ringY - 18}px`;
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Event delegation for hover effect - O(1) memory, no rebinding needed!
  const hoverSelector = 'a, button, input, textarea, .project-card, .category-card, .tool-card, .contact-item';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverSelector)) {
      elements.cursorDot.classList.add('hovering');
      elements.cursorRing.classList.add('hovering');
    }
  }, { passive: true });

  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverSelector)) {
      elements.cursorDot.classList.remove('hovering');
      elements.cursorRing.classList.remove('hovering');
    }
  }, { passive: true });
}

// 2b. Spotlight Card (delegasi pointer, hanya mouse dan tanpa reduced motion)
if (isFinePointer && !prefersReducedMotion) {
  const spotlightSelector = '.project-card, .category-card, .tool-card, .stat-card, .contact-item';
  document.addEventListener('pointermove', (event) => {
    if (event.pointerType && event.pointerType !== 'mouse') return;
    const card = event.target.closest(spotlightSelector);
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  }, { passive: true });
}

// 3. Fast & Smooth Page Loader
function finishLoader() {
  if (!elements.loader || elements.loader.classList.contains('done')) return;
  if (elements.loaderBar) elements.loaderBar.style.width = '100%';
  if (elements.loaderPercent) elements.loaderPercent.textContent = '100%';
  setTimeout(() => {
    elements.loader.classList.add('done');
  }, 400);
}

let loaderProgress = 0;
const loaderInterval = setInterval(() => {
  loaderProgress += Math.floor(Math.random() * 15) + 10;
  if (loaderProgress >= 100) {
    loaderProgress = 100;
    clearInterval(loaderInterval);
    finishLoader();
  }
  if (elements.loaderPercent) elements.loaderPercent.textContent = `${loaderProgress}%`;
  if (elements.loaderBar) elements.loaderBar.style.width = `${loaderProgress}%`;
}, 40);

window.addEventListener('load', finishLoader);

// 4. Mobile Menu (Bottom Sheet) & Bottom Navigation
let sheetDrag = null;

function resetSheetDrag() {
  sheetDrag = null;
  if (elements.mobileMenu) elements.mobileMenu.classList.remove('dragging');
  if (elements.mobileSheet) elements.mobileSheet.style.transform = '';
}

function setMobileMenu(open) {
  if (!elements.hamburger || !elements.mobileMenu) return;
  if (!open) resetSheetDrag();
  elements.hamburger.classList.toggle('active', open);
  elements.hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
  elements.mobileMenu.classList.toggle('active', open);
  if (open) elements.mobileMenu.removeAttribute('inert');
  else elements.mobileMenu.setAttribute('inert', '');
  document.body.style.overflow = open ? 'hidden' : '';
}

if (elements.hamburger && elements.mobileMenu) {
  elements.hamburger.setAttribute('aria-expanded', 'false');
  elements.hamburger.addEventListener('click', () => {
    setMobileMenu(!elements.mobileMenu.classList.contains('active'));
  });

  document.querySelectorAll('.mobile-menu nav a').forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  elements.mobileMenu.addEventListener('click', (event) => {
    if (event.target === elements.mobileMenu) setMobileMenu(false);
  });

  const handle = elements.mobileSheetHandle;
  const sheet = elements.mobileSheet;
  if (handle && sheet) {
    handle.addEventListener('pointerdown', (event) => {
      if (!elements.mobileMenu.classList.contains('active')) return;
      if (event.button !== undefined && event.button !== 0) return;
      sheetDrag = {
        id: event.pointerId,
        startY: event.clientY,
        startTime: performance.now(),
        dy: 0,
      };
      elements.mobileMenu.classList.add('dragging');
      try {
        handle.setPointerCapture(event.pointerId);
      } catch (_) {}
    });

    handle.addEventListener('pointermove', (event) => {
      if (!sheetDrag || event.pointerId !== sheetDrag.id) return;
      const dy = Math.max(0, event.clientY - sheetDrag.startY);
      sheetDrag.dy = dy;
      sheet.style.transform = `translateY(${dy}px)`;
      event.preventDefault();
    });

    const finishDrag = (event) => {
      if (!sheetDrag || (event && event.pointerId !== sheetDrag.id)) return;
      const drag = sheetDrag;
      const elapsed = Math.max(1, performance.now() - drag.startTime);
      const velocity = drag.dy / elapsed;
      sheetDrag = null;
      elements.mobileMenu.classList.remove('dragging');
      sheet.style.transform = '';
      try {
        handle.releasePointerCapture(drag.id);
      } catch (_) {}
      if (drag.dy > 96 || velocity > 0.55) setMobileMenu(false);
    };

    handle.addEventListener('pointerup', finishDrag);
    handle.addEventListener('pointercancel', finishDrag);
  }
}

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (!elements.mobileMenu || !elements.mobileMenu.classList.contains('active')) return;
  setMobileMenu(false);
  if (elements.hamburger) elements.hamburger.focus();
});

const bottomNav = elements.bottomNav;
const bottomNavItems = bottomNav ? [...bottomNav.querySelectorAll('.bottom-nav__item')] : [];
const bottomNavIndicator = bottomNav ? bottomNav.querySelector('.bottom-nav__indicator') : null;
const NAV_SECTION_IDS = ['hero', 'about', 'resume', 'skills', 'tools', 'projects', 'contact'];
let activeBottomNav = 'hero';

function positionBottomNavIndicator(animate = true) {
  if (!bottomNav || !bottomNavIndicator) return;
  const active = bottomNavItems.find((item) => item.dataset.nav === activeBottomNav);
  if (!active) return;
  if (!animate) bottomNav.classList.add('no-motion');
  const navRect = bottomNav.getBoundingClientRect();
  const activeRect = active.getBoundingClientRect();
  bottomNavIndicator.style.width = `${activeRect.width}px`;
  bottomNavIndicator.style.transform = `translateX(${activeRect.left - navRect.left}px)`;
  if (!animate) {
    void bottomNavIndicator.offsetWidth;
    bottomNav.classList.remove('no-motion');
  }
}

function setActiveBottomNav(key, animate = true) {
  if (!bottomNav) return;
  if (key !== activeBottomNav) {
    activeBottomNav = key;
    bottomNavItems.forEach((item) => {
      const active = item.dataset.nav === key;
      item.classList.toggle('active', active);
      if (active) item.setAttribute('aria-current', 'location');
      else item.removeAttribute('aria-current');
    });
  }
  positionBottomNavIndicator(animate);
}

function updateBottomNav() {
  if (!bottomNav) return;
  let key = 'hero';
  const doc = document.documentElement;
  if (window.scrollY + window.innerHeight >= doc.scrollHeight - 8) {
    key = 'contact';
  } else {
    const marker = window.innerHeight * 0.42;
    let current = 'hero';
    NAV_SECTION_IDS.forEach((id) => {
      const section = document.getElementById(id);
      if (section && section.getBoundingClientRect().top <= marker) current = id;
    });
    if (current === 'projects') key = currentCategory === 'dokumentasi' ? 'dokumentasi' : 'projects';
    else if (current === 'contact') key = 'contact';
  }
  setActiveBottomNav(key);
}

// 5. Scroll Optimization (Navbar & Back To Top)
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      if (elements.navbar) elements.navbar.classList.toggle('scrolled', scrollY > 50);
      if (elements.backToTop) elements.backToTop.classList.toggle('visible', scrollY > 500);
      updateBottomNav();
      ticking = false;
    });
    ticking = true;
  }
}, { passive: true });

window.addEventListener('resize', () => {
  requestAnimationFrame(() => positionBottomNavIndicator(false));
});

if (elements.backToTop) {
  elements.backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// 6. Scroll Reveal & Number Counter Observers
let revealObserver;
function initRevealObserver() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
  }
  document.querySelectorAll('.reveal:not(.revealed)').forEach((el) => revealObserver.observe(el));
}

const ROLL_DIGITS = '0123456789';
function buildRollingNumber(el, target) {
  const digits = String(target).split('');
  el.setAttribute('aria-label', String(target));
  el.classList.add('stat-number--rolling');
  el.innerHTML = digits
    .map((digit, index) => {
      const strip = `${ROLL_DIGITS}${ROLL_DIGITS}`
        .split('')
        .map((d) => `<span>${d}</span>`)
        .join('');
      return `<span class="roll-col" aria-hidden="true" style="--delay:${index * 90}ms"><span class="roll-strip" style="--roll:-${10 + Number(digit)}em">${strip}</span></span>`;
    })
    .join('');
}

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-count'), 10) || 0;
      if (prefersReducedMotion) {
        el.textContent = `${target}`;
      } else {
        buildRollingNumber(el, target);
        requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('rolling')));
      }
      statsObserver.unobserve(el);
    });
  },
  { threshold: 0.5 }
);
document.querySelectorAll('.stat-number[data-count]').forEach((el) => statsObserver.observe(el));

// 7. Projects Categories, Hash Routing & Inline Gallery (lazy)
const PROJECT_CATEGORIES = ['web', 'design', 'video', 'wordpress', 'spreadsheet'];
const CATEGORY_KEYS = ['web', 'dokumentasi', 'design', 'video', 'wordpress', 'spreadsheet'];
const CATEGORY_TITLES = {
  web: 'Web Development',
  design: 'UI Design',
  video: 'Video Production',
  wordpress: 'WordPress Development',
  spreadsheet: 'Spreadsheet',
};
const HASH_ALIASES = {
  web: 'web',
  webdev: 'web',
  'web-dev': 'web',
  projects: 'web',
  dokumentasi: 'dokumentasi',
  docs: 'dokumentasi',
  galeri: 'dokumentasi',
  gallery: 'dokumentasi',
  design: 'design',
  video: 'video',
  wordpress: 'wordpress',
  spreadsheet: 'spreadsheet',
};
const GALERI_SCRIPTS = [
  'galeri/assets/js/data.js',
  'galeri/assets/js/logos.js',
  'galeri/assets/js/app.js',
  'galeri/assets/js/download.js',
  'galeri/assets/js/lightbox.js',
  'galeri/assets/js/gallery.js',
];

let currentCategory = 'web';
let galeriLoadPromise = null;
const loadedGaleriScripts = new Set();

function categoryFromHash(hash) {
  let clean = String(hash || '').replace(/^#/, '').trim().toLowerCase();
  try {
    clean = decodeURIComponent(clean);
  } catch (_) {
    // abaikan hash yang tidak valid
  }
  return HASH_ALIASES[clean] || null;
}

function isInternalLink(url) {
  return typeof url === 'string' && url.startsWith('#');
}

function projectActionsHtml(project) {
  let actionHtml = '';
  if (project.webLink) {
    const internal = isInternalLink(project.webLink);
    const targetAttrs = internal ? '' : ' target="_blank" rel="noopener noreferrer"';
    if (project.filter === 'video') {
      actionHtml += `<a href="${project.webLink}"${targetAttrs} class="project-action-btn live"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>Tonton Sekarang</a>`;
    } else {
      actionHtml += `<a href="${project.webLink}"${targetAttrs} class="project-action-btn live"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>Live</a>`;
    }
  }
  if (project.codeLink) {
    actionHtml += `<a href="${project.codeLink}" target="_blank" rel="noopener noreferrer" class="project-action-btn code"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/></svg>Code</a>`;
  }
  return actionHtml;
}

function updateCategoryCounts() {
  const counts = {};
  PROJECT_CATEGORIES.forEach((key) => { counts[key] = 0; });
  projectsData.forEach((project) => {
    if (counts[project.filter] !== undefined) counts[project.filter] += 1;
  });
  PROJECT_CATEGORIES.forEach((key) => {
    const el = document.querySelector(`.category-card__count[data-count-for="${key}"]`);
    if (el) el.textContent = `${counts[key]} proyek`;
  });
  const galleryCount = document.querySelector('.category-card__count[data-count-for="dokumentasi"]');
  const G = window.Galeri;
  if (galleryCount && G && Array.isArray(G.albums) && G.stats) {
    galleryCount.textContent = `${G.stats.album} album · ${G.stats.foto} foto`;
  }
}

let projectRenderToken = 0;

function renderProjects(filter = currentCategory, options = {}) {
  if (!elements.projectsGrid) return;
  const grid = elements.projectsGrid;
  const token = ++projectRenderToken;
  const oldCards = [...grid.querySelectorAll('.project-card')];

  const commit = () => {
    if (token !== projectRenderToken) return;

    const filtered = projectsData
      .map((project, index) => ({ project, index }))
      .filter(({ project }) => project.filter === filter);

    if (elements.projectsTitle) {
      elements.projectsTitle.textContent = CATEGORY_TITLES[filter] || filter;
    }
    if (elements.projectsCount) {
      elements.projectsCount.textContent = `${filtered.length} proyek`;
    }

    let html = '';
    filtered.forEach(({ project, index }) => {
      const langHtml = project.languages && project.languages.length
        ? `<div class="project-meta-row"><span class="project-meta-label">Stack Teknologi</span>${project.languages.map((l) => `<span class="project-tag lang">${l}</span>`).join('')}</div>`
        : '';

      const appHtml = project.apps && project.apps.length
        ? `<div class="project-meta-row"><span class="project-meta-label">Aplikasi</span>${project.apps.map((a) => `<span class="project-tag app">${a}</span>`).join('')}</div>`
        : '';

      const actionHtml = projectActionsHtml(project);

      html += `<div class="project-card reveal" data-index="${index}" role="button" tabindex="0" aria-label="Lihat detail ${project.title}">
        <div class="project-image">
          <img src="${project.image}" alt="${project.title}" loading="lazy" decoding="async"/>
          <span class="project-image-badge">${project.badge}</span>
          <span class="project-image-preview-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
            </svg>
          </span>
        </div>
        <div class="project-info">
          <h3 class="project-title">${project.title}</h3>
          <p class="project-desc">${project.shortDesc}</p>
          <div class="project-meta">${langHtml}${appHtml}</div>
          ${actionHtml ? `<div class="project-actions">${actionHtml}</div>` : ''}
        </div>
      </div>`;
    });

    const oldHeight = grid.offsetHeight;
    grid.innerHTML = html || '<p class="noscript-note" style="grid-column: 1 / -1">Belum ada proyek di kategori ini.</p>';
    grid.querySelectorAll('.project-card').forEach((card, i) => {
      card.style.setProperty('--stagger-i', String(Math.min(i, 8)));
    });

    if (!prefersReducedMotion && oldCards.length && oldHeight > 0) {
      const newHeight = grid.offsetHeight;
      if (Math.abs(newHeight - oldHeight) > 2 && typeof grid.animate === 'function') {
        grid.style.overflow = 'hidden';
        grid.style.alignContent = 'start';
        const anim = grid.animate(
          [{ height: `${oldHeight}px` }, { height: `${newHeight}px` }],
          { duration: 420, easing: 'cubic-bezier(0.22, 1.25, 0.36, 1)' }
        );
        const clear = () => {
          grid.style.overflow = '';
          grid.style.alignContent = '';
        };
        anim.onfinish = clear;
        anim.oncancel = clear;
      }
    }

    initRevealObserver();
  };

  if (options.exit && !prefersReducedMotion && oldCards.length) {
    let maxDelay = 0;
    oldCards.forEach((card, i) => {
      if (typeof card.animate !== 'function') return;
      const delay = Math.min(i, 7) * 18;
      maxDelay = Math.max(maxDelay, delay);
      card.animate(
        [
          { opacity: 1, transform: 'translateY(0) scale(1)' },
          { opacity: 0, transform: 'translateY(12px) scale(0.97)' },
        ],
        { duration: 170, delay, easing: 'cubic-bezier(0.4, 0, 0.8, 1)', fill: 'forwards' }
      );
    });
    setTimeout(commit, maxDelay + 190);
  } else {
    commit();
  }
}

function loadGaleriScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = false;
    script.onload = () => resolve();
    script.onerror = () => {
      script.remove();
      reject(new Error(`Gagal memuat ${src}`));
    };
    document.head.appendChild(script);
  });
}

function ensureGaleriLoaded() {
  if (galeriLoadPromise) return galeriLoadPromise;
  const loading = elements.galeriLoading;
  if (loading) {
    loading.hidden = false;
    loading.textContent = 'Memuat galeri…';
  }
  if (elements.galeriPanel) elements.galeriPanel.setAttribute('aria-busy', 'true');

  const pending = GALERI_SCRIPTS.filter((src) => !loadedGaleriScripts.has(src));
  galeriLoadPromise = pending
    .reduce(
      (chain, src) =>
        chain
          .then(() => loadGaleriScript(src))
          .then(() => {
            loadedGaleriScripts.add(src);
          }),
      Promise.resolve()
    )
    .then(() => {
      if (loading) loading.hidden = true;
      if (elements.galeriPanel) elements.galeriPanel.removeAttribute('aria-busy');
      updateCategoryCounts();
    })
    .catch((err) => {
      galeriLoadPromise = null;
      if (loading) {
        loading.hidden = false;
        loading.textContent = 'Galeri gagal dimuat. Periksa koneksi lalu coba lagi.';
      }
      if (elements.galeriPanel) elements.galeriPanel.removeAttribute('aria-busy');
      console.error(err);
    });
  return galeriLoadPromise;
}

function closeGalleryOverlays() {
  const G = window.Galeri;
  if (!G || !G.gallery || G.isBusy()) return;
  if (G.lightbox && G.lightbox.isOpen()) G.lightbox.close();
  if (G.gallery.view && G.gallery.view.album) G.gallery.closeAlbum();
}

function activateCategory(key, opts = {}) {
  const category = CATEGORY_KEYS.includes(key) ? key : 'web';
  const previous = currentCategory;
  const changed = category !== previous;
  currentCategory = category;

  elements.categoryCards.forEach((card) => {
    card.setAttribute('aria-pressed', card.getAttribute('data-category') === category ? 'true' : 'false');
  });

  const isGallery = category === 'dokumentasi';
  if (elements.projectsPanel) elements.projectsPanel.hidden = isGallery;
  if (elements.galeriPanel) elements.galeriPanel.hidden = !isGallery;

  if (isGallery) {
    if (changed) {
      projectRenderToken += 1;
      closeGalleryOverlays();
    }
    ensureGaleriLoaded();
  } else {
    if (changed) closeGalleryOverlays();
    const exit = changed && previous !== 'dokumentasi';
    renderProjects(category, { exit });
  }

  updateBottomNav();

  if (opts.updateHash) {
    const hash = `#${category}`;
    if (location.hash !== hash) {
      try {
        history.replaceState(null, '', hash);
      } catch (_) {
        location.hash = category;
      }
    }
  }
}

function scrollToProjects(smooth = true) {
  const section = document.getElementById('projects');
  if (!section) return;
  section.scrollIntoView({
    behavior: smooth && !prefersReducedMotion ? 'smooth' : 'auto',
    block: 'start',
  });
}

function goToCategory(key) {
  const category = CATEGORY_KEYS.includes(key) ? key : 'web';
  activateCategory(category, { updateHash: true });
  scrollToProjects(true);
}

elements.categoryCards.forEach((card) => {
  card.addEventListener('click', () => {
    activateCategory(card.getAttribute('data-category'), { updateHash: true });
  });
});

document.addEventListener('click', (e) => {
  if (e.defaultPrevented) return;
  const link = e.target.closest('a[href]');
  if (!link) return;
  const href = link.getAttribute('href');
  if (!href || !href.startsWith('#')) return;
  const category = categoryFromHash(href);
  if (!category) return;
  e.preventDefault();
  if (elements.modalOverlay && elements.modalOverlay.classList.contains('active')) closeModal();
  goToCategory(category);
});

window.addEventListener('hashchange', () => {
  const category = categoryFromHash(location.hash);
  if (!category) return;
  if (category !== currentCategory) activateCategory(category, { updateHash: false });
  scrollToProjects(true);
});

// 8. Project Details Modal (Shared Element, Spring & Exit Animation)
let lastFocusedCard = null;
let modalClosing = false;
let modalCloseTimer = null;
let modalOpenAnim = null;
const SHARED_CLOSE_MS = 340;

function cancelModalOpenAnimation() {
  if (modalOpenAnim) {
    modalOpenAnim.cancel();
    modalOpenAnim = null;
  }
}

function removeSharedClones() {
  document.querySelectorAll('.shared-element-clone').forEach((clone) => {
    if (typeof clone.getAnimations === 'function') {
      clone.getAnimations().forEach((anim) => anim.cancel());
    }
    clone.remove();
  });
}

function playSharedElement(source, fromRect, toRect, duration, easing, onDone) {
  if (!source || !fromRect || !toRect || typeof Element.prototype.animate !== 'function') {
    if (onDone) onDone();
    return;
  }
  const clone = document.createElement('img');
  clone.className = 'shared-element-clone';
  clone.src = source;
  clone.alt = '';
  clone.setAttribute('aria-hidden', 'true');
  clone.style.left = `${fromRect.left}px`;
  clone.style.top = `${fromRect.top}px`;
  clone.style.width = `${fromRect.width}px`;
  clone.style.height = `${fromRect.height}px`;
  document.body.appendChild(clone);

  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    if (clone.isConnected) clone.remove();
    if (onDone) onDone();
  };
  const anim = clone.animate(
    [
      { transform: 'translate(0px, 0px)', width: `${fromRect.width}px`, height: `${fromRect.height}px` },
      {
        transform: `translate(${toRect.left - fromRect.left}px, ${toRect.top - fromRect.top}px)`,
        width: `${toRect.width}px`,
        height: `${toRect.height}px`,
      },
    ],
    { duration, easing, fill: 'forwards' }
  );
  anim.onfinish = finish;
  anim.oncancel = finish;
}

function openProjectModal(card, project) {
  if (!elements.modalOverlay || !project) return;
  if (modalClosing) finalizeModalClose();
  removeSharedClones();

  elements.modalTitle.textContent = project.title.toUpperCase();
  elements.modalCategory.textContent = project.category;
  elements.modalHeading.textContent = project.title;
  elements.modalDesc.textContent = project.fullDesc;
  elements.modalImage.src = project.image;
  elements.modalImage.alt = project.title;

  // Languages
  const hasLanguages = project.languages && project.languages.length > 0;
  elements.modalLangRow.style.display = hasLanguages ? 'flex' : 'none';
  elements.modalLanguages.innerHTML = hasLanguages
    ? project.languages.map((lang) => `<span class="modal-detail-tag lang">${lang}</span>`).join('')
    : '';

  // Applications
  elements.modalApplications.innerHTML = project.apps && project.apps.length
    ? project.apps.map((app) => `<span class="modal-detail-tag app">${app}</span>`).join('')
    : '';

  // Action buttons
  elements.modalActions.innerHTML = projectActionsHtml(project);

  cancelModalOpenAnimation();
  elements.modalOverlay.classList.add('active');
  elements.modalOverlay.classList.remove('closing');
  document.body.style.overflow = 'hidden';
  lastFocusedCard = card;

  const modalEl = elements.modalOverlay.querySelector('.modal');
  const sourceImg = card.querySelector('.project-image img');
  const modalImage = elements.modalImage;
  const preview = elements.modalOverlay.querySelector('.modal-preview');
  let fromRect = null;
  let toRect = null;
  if (!prefersReducedMotion && sourceImg && modalImage && preview) {
    toRect = preview.getBoundingClientRect();
    fromRect = sourceImg.getBoundingClientRect();
  }

  if (modalEl && !prefersReducedMotion && typeof modalEl.animate === 'function') {
    const spring = getComputedStyle(modalEl).getPropertyValue('--ease-spring').trim() || 'cubic-bezier(0.34, 1.56, 0.64, 1)';
    modalOpenAnim = modalEl.animate(
      [
        { transform: 'scale(0.94) translateY(18px)' },
        { transform: 'scale(1) translateY(0)' },
      ],
      { duration: 420, easing: spring }
    );
    modalOpenAnim.onfinish = () => { modalOpenAnim = null; };
  }

  if (fromRect && toRect && sourceImg) {
    modalImage.classList.add('shared-hidden');
    playSharedElement(
      sourceImg.currentSrc || sourceImg.src,
      fromRect,
      toRect,
      420,
      'cubic-bezier(0.22, 1.25, 0.36, 1)',
      () => {
        if (modalClosing || !elements.modalOverlay.classList.contains('active')) return;
        modalImage.classList.remove('shared-hidden');
        if (typeof modalImage.animate === 'function') {
          modalImage.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: 'ease-out' });
        }
      }
    );
  } else if (modalImage) {
    modalImage.classList.remove('shared-hidden');
  }

  requestAnimationFrame(() => {
    if (elements.modalCloseBtn && !modalClosing) elements.modalCloseBtn.focus();
  });
}

function finalizeModalClose() {
  if (modalCloseTimer) {
    clearTimeout(modalCloseTimer);
    modalCloseTimer = null;
  }
  modalClosing = false;
  cancelModalOpenAnimation();
  removeSharedClones();
  if (elements.modalOverlay) {
    elements.modalOverlay.classList.remove('active', 'closing');
  }
  if (elements.modalImage) elements.modalImage.classList.remove('shared-hidden');
  const cardToFocus = lastFocusedCard;
  lastFocusedCard = null;
  if (!elements.mobileMenu || !elements.mobileMenu.classList.contains('active')) {
    document.body.style.overflow = '';
  }
  if (cardToFocus && document.contains(cardToFocus)) {
    cardToFocus.focus({ preventScroll: true });
  }
}

function closeModal() {
  if (!elements.modalOverlay || !elements.modalOverlay.classList.contains('active') || modalClosing) return;
  if (prefersReducedMotion) {
    elements.modalOverlay.classList.add('closing');
    finalizeModalClose();
    return;
  }
  const card = lastFocusedCard;
  const sourceImg = card ? card.querySelector('.project-image img') : null;
  const modalImage = elements.modalImage;
  modalClosing = true;
  cancelModalOpenAnimation();
  elements.modalOverlay.classList.add('closing');
  document.body.style.overflow = '';
  removeSharedClones();

  if (sourceImg && modalImage && card && document.contains(card)) {
    const fromRect = modalImage.getBoundingClientRect();
    const toRect = sourceImg.getBoundingClientRect();
    if (fromRect.width > 0 && toRect.width > 0) {
      modalImage.classList.add('shared-hidden');
      playSharedElement(
        modalImage.currentSrc || modalImage.src || sourceImg.currentSrc || sourceImg.src,
        fromRect,
        toRect,
        SHARED_CLOSE_MS,
        'cubic-bezier(0.4, 0, 0.2, 1)',
        () => {}
      );
    }
  }
  modalCloseTimer = setTimeout(finalizeModalClose, SHARED_CLOSE_MS + 30);
}

if (elements.projectsGrid) {
  elements.projectsGrid.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (link) {
      const href = link.getAttribute('href') || '';
      if (href.startsWith('#')) {
        e.preventDefault();
        e.stopPropagation();
        goToCategory(categoryFromHash(href) || 'web');
      }
      return;
    }
    const card = e.target.closest('.project-card');
    if (!card) return;

    const project = projectsData[parseInt(card.getAttribute('data-index'), 10)];
    if (!project) return;
    openProjectModal(card, project);
  });

  elements.projectsGrid.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('.project-card');
    if (!card || e.target.closest('a, button')) return;
    e.preventDefault();
    card.click();
  });
}

if (elements.modalCloseBtn) elements.modalCloseBtn.addEventListener('click', closeModal);
if (elements.modalOverlay) {
  elements.modalOverlay.addEventListener('click', (e) => {
    if (e.target === elements.modalOverlay) closeModal();
  });
}

document.addEventListener('keydown', (e) => {
  if (!elements.modalOverlay || !elements.modalOverlay.classList.contains('active')) return;

  if (e.key === 'Escape') {
    closeModal();
    return;
  }

  if (e.key !== 'Tab') return;
  const focusable = [...elements.modalOverlay.querySelectorAll('a[href], button, [tabindex]:not([tabindex="-1"])')]
    .filter((el) => el.offsetParent !== null);
  if (!focusable.length) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
});

// 9. Initial Startup
document.addEventListener('DOMContentLoaded', () => {
  const projectStatEl = document.getElementById('statProjectsCount');
  if (projectStatEl) {
    projectStatEl.setAttribute('data-count', projectsData.length);
  }
  updateCategoryCounts();
  positionBottomNavIndicator(false);
  const hashCategory = categoryFromHash(location.hash);
  activateCategory(hashCategory || 'web', { updateHash: false });
  if (hashCategory) {
    requestAnimationFrame(() => {
      scrollToProjects(false);
      updateBottomNav();
      positionBottomNavIndicator(false);
    });
  }
  initRevealObserver();
});
