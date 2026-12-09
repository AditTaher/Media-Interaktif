// Data Materi Informatika Kelas 8 Bab 8: Dampak Sosial Informatika (Kurikulum Merdeka)
// 3 Klasifikasi Utama: A. Media Sosial, B. Mengkaji Kritis Informasi Media Sosial, C. Cyberbullying

const APP_DATA = {
  badges: [
    { id: "explorer", name: "Klasifikasi Sosmed", icon: "📱", desc: "Menyelesaikan klasifikasi platform Bagian A", xp: 100 },
    { id: "detective", name: "Cek Fakta Berita", icon: "🔎", desc: "Menyelesaikan 4 kasus informasi Bagian B", xp: 150 },
    { id: "stopper", name: "Saring Informasi", icon: "🌊", desc: "Menguji simulasi penyebaran informasi Bagian B", xp: 100 },
    { id: "ally", name: "Peka Cyberbullying", icon: "🤝", desc: "Menyelesaikan simulasi & jenis perlakuan Bagian C", xp: 150 },
    { id: "guardian", name: "Jaga Data Pribadi", icon: "🔐", desc: "Audit informasi pribadi mencapai skor ≥ 85%", xp: 120 },
    { id: "champion", name: "Tanggap Kasus", icon: "⚡", desc: "Menyelesaikan latihan etika & urutan penanganan", xp: 130 },
    { id: "cyberguard", name: "Tuntas Game 2D", icon: "🎮", desc: "Mencapai skor ≥ 150 di salah satu Game 2D", xp: 180 },
    { id: "graduate", name: "Tuntas Bab 8", icon: "🎓", desc: "Lulus Evaluasi Akhir Bab 8 (Skor ≥ 70)", xp: 200 }
  ],

  classificationOverview: [
    {
      code: "A",
      tab: "sosmed",
      icon: "📱",
      title: "A. Media Sosial",
      pages: "hlm. 245–247",
      subtopics: [
        "1. Klasifikasi Media Sosial & Algoritma",
        "2. Dampak Media Sosial & Keseimbangan Waktu"
      ],
      badgeIds: ["explorer"]
    },
    {
      code: "B",
      tab: "hoax",
      icon: "🔎",
      title: "B. Kaji Kritis Informasi",
      pages: "hlm. 248–251",
      subtopics: [
        "1–2. Pemikiran Kritis & Cek Sumber",
        "3–5. Check-Recheck, Foto, & Akal Sehat"
      ],
      badgeIds: ["detective", "stopper"]
    },
    {
      code: "C",
      tab: "bullying",
      icon: "🛡️",
      title: "C. Cyberbullying",
      pages: "hlm. 252–256",
      subtopics: [
        "1. Perlakuan Cyberbullying",
        "2. Tanya-Jawab (Poin a–e) & Empati"
      ],
      badgeIds: ["ally", "guardian", "champion"]
    }
  ],

  // ==================== BAGIAN A: MEDIA SOSIAL ====================
  timeline: [
    {
      year: "1990-an",
      title: "Forum & Buletin (BBS)",
      desc: "Komunikasi teks lewat forum diskusi berbasis topik.",
      example: "USENET, Forum Komunitas",
      feature: "Teks & Diskusi"
    },
    {
      year: "2000–2005",
      title: "Blog & Jejaring Awal",
      desc: "Mulai muncul profil pribadi dan catatan harian online (weblog).",
      example: "Blogger, WordPress, Friendster",
      feature: "Profil & Artikel"
    },
    {
      year: "2006–2012",
      title: "Microblogging & Foto",
      desc: "Status singkat real-time dan berbagi foto menjadi tren utama.",
      example: "X (Twitter), Instagram, Pinterest",
      feature: "Status Cepat & Visual"
    },
    {
      year: "2016–Kini",
      title: "Video Pendek & Algoritma",
      desc: "Video vertikal singkat yang dipilih otomatis oleh algoritma minat pengguna.",
      example: "TikTok, YouTube Shorts, Reels",
      feature: "Video & Algoritma"
    }
  ],

  socialCategories: [
    { id: "blog", name: "Blog / Weblog", desc: "Menulis artikel & jurnal" },
    { id: "forum", name: "Forum Diskusi", desc: "Tanya jawab komunitas" },
    { id: "microblog", name: "Microblogging", desc: "Status & opini singkat" },
    { id: "photo", name: "Photo Sharing", desc: "Berbagi & kurasi gambar" },
    { id: "video", name: "Video Sharing", desc: "Video pendek & tutorial" },
    { id: "wiki", name: "Wiki / Kolaborasi", desc: "Ensiklopedia disunting publik" }
  ],

  socialPlatforms: [
    { id: "p1", name: "WordPress", hint: "Menulis artikel atau jurnal online", category: "blog" },
    { id: "p2", name: "Stack Overflow", hint: "Diskusi tanya-jawab pemrograman", category: "forum" },
    { id: "p3", name: "X (Twitter)", hint: "Unggahan opini dan info singkat", category: "microblog" },
    { id: "p4", name: "Pinterest", hint: "Menyimpan papan inspirasi gambar", category: "photo" },
    { id: "p5", name: "YouTube", hint: "Berbagi tayangan video & tutorial", category: "video" },
    { id: "p6", name: "Wikipedia", hint: "Artikel pengetahuan kolaboratif", category: "wiki" },
    { id: "p7", name: "Blogger", hint: "Layanan membuat blog pribadi", category: "blog" },
    { id: "p8", name: "TikTok", hint: "Platform video pendek vertikal", category: "video" }
  ],

  // Variasi Baru Bagian A: Simulasi Algoritma Beranda
  algoInterests: [
    {
      id: "study",
      label: "💻 Tutorial Coding & Desain",
      feed: [
        { title: "5 Trik CSS Grid untuk Pemula", tag: "Edukasi", good: true },
        { title: "Cara Membuat Game 2D Sederhana", tag: "Kreativitas", good: true }
      ],
      note: "Menyukai konten belajar membuat algoritma menyajikan materi bermanfaat."
    },
    {
      id: "drama",
      label: "🔥 Gosip & Video Pertengkaran",
      feed: [
        { title: "Kronologi Ribut di Kolom Komentar!", tag: "Drama", good: false },
        { title: "Tanggapan Pedas Netizen Soal Isu X", tag: "Emosi", good: false }
      ],
      note: "Sering menonton konten drama membuat beranda dipenuhi emosi & memicu clickbait."
    },
    {
      id: "hobby",
      label: "🎨 Gambar, Musik, & Olahraga",
      feed: [
        { title: "Latihan Teknik Sketsa Digital 10 Menit", tag: "Hobi", good: true },
        { title: "Tips Pemanasan Sebelum Basket SMP", tag: "Kesehatan", good: true }
      ],
      note: "Interaksi positif menjaga beranda tetap seimbang dan menginspirasi."
    },
    {
      id: "late",
      label: "📱 Scroll Video Pendek Tanpa Jeda",
      feed: [
        { title: "Video Lucu 15 Detik (Putar Otomatis)", tag: "Adiksi", good: false },
        { title: "Kompilasi Klip Tanpa Akhir #99", tag: "Buang Waktu", good: false }
      ],
      note: "Algoritma membaca durasi tonton dan terus memberi video serupa hingga lupa waktu."
    }
  ],

  impactScenarios: [
    {
      id: "imp1",
      title: "Jualan Poster Desain Karya Sendiri",
      desc: "Mempromosikan karya desain buatan sendiri untuk belajar wirausaha.",
      pos: 85, neg: 10, footprint: "Dampak Positif (Kreativitas)",
      note: "Media sosial efektif untuk berkarya, belajar pemasaran, dan membangun portofolio."
    },
    {
      id: "imp2",
      title: "Scroll Video Sampai Jam 2 Pagi",
      desc: "Asyik menonton video pendek hingga kurang tidur sebelum ulangan.",
      pos: 15, neg: 85, footprint: "Dampak Negatif (Kecanduan)",
      note: "Penggunaan berlebihan menyebabkan kurang tidur, lelah, dan turunnya fokus belajar."
    },
    {
      id: "imp3",
      title: "Grup Diskusi Pelajaran Informatika",
      desc: "Bertukar catatan dan membahas soal logika dengan teman lintas sekolah.",
      pos: 90, neg: 5, footprint: "Dampak Positif (Kolaborasi)",
      note: "Memperluas jaringan pertemanan positif dan memudahkan belajar bersama."
    },
    {
      id: "imp4",
      title: "Unggah Foto Tiket & Alamat Rumah",
      desc: "Memamerkan barcode tiket acara dan foto rumah lengkap dengan nomor blok.",
      pos: 20, neg: 90, footprint: "Dampak Negatif (Privasi)",
      note: "Barcode dapat diduplikasi dan alamat rumah berisiko disalahgunakan."
    }
  ],

  // ==================== BAGIAN B: MENGKAJI KRITIS INFORMASI ====================
  criticalSteps: [
    {
      num: "B.1",
      title: "Pemikiran Kritis",
      page: "hlm. 249",
      summary: "Jangan langsung percaya! Tanya dulu: siapa pembuatnya, apa tujuannya, dan mana buktinya?",
      example: "Judul 'VIRAL! WAJIB SEBARKAN!' = tanda wajib berhenti sejenak."
    },
    {
      num: "B.2",
      title: "Periksa Sumber",
      page: "hlm. 249",
      summary: "Cek domain & penulisnya. Instansi resmi memakai domain terverifikasi (.go.id, .ac.id, atau media Dewan Pers).",
      example: "Waspada domain tiruan seperti '.blogspot-info.xyz'."
    },
    {
      num: "B.3",
      title: "Check & Recheck",
      page: "hlm. 250",
      summary: "Bandingkan kabar dengan 2–3 media resmi lain. Fakta penting selalu konsisten di banyak sumber.",
      example: "Isu libur sekolah dicek langsung ke situs Dinas Pendidikan / sekolah."
    },
    {
      num: "B.4",
      title: "Cek Validitas Gambar",
      page: "hlm. 250",
      summary: "Pakai Reverse Image Search untuk mendeteksi foto lama atau editan yang dipelintir konteksnya.",
      example: "Foto banjir tahun 2011 sering diunggah ulang seolah kejadian hari ini."
    },
    {
      num: "B.5",
      title: "Gunakan Akal Sehat",
      page: "hlm. 251",
      summary: "Klaim yang terlalu mustahil atau hadiah gratis tanpa syarat hampir pasti hoaks / penipuan.",
      example: "'Minum air es membekukan paru-paru' tidak logis secara medis."
    }
  ],

  hoaxCases: [
    {
      id: "case1",
      title: "BANTUAN KUOTA BELAJAR GRATIS 75GB DARI PEMERINTAH!!",
      sourceName: "Info Beasiswa Terbaru",
      sourceUrl: "https://kuota-kemendikbud-gratis.blogspot-info.xyz/klaim",
      date: "Hari ini, 08:14 WIB",
      imageCaption: "Ilustrasi logo kementerian dengan tulisan 'KLIK SEKARANG SEBELUM HANGUS!'",
      body: "VIRAL!! Pemerintah resmi membagikan kuota internet GRATIS 75GB untuk siswa SMP/SMA. WAJIB SEBARKAN ke 5 grup WhatsApp agar link aktif otomatis!",
      verdict: "HOAKS",
      clues: {
        source: "[B.2] Domain '.blogspot-info.xyz' bukan domain resmi pemerintah ('.go.id').",
        emotion: "[B.1] Huruf kapital berlebihan ('VIRAL!!', 'WAJIB SEBARKAN') memicu kepanikan.",
        image: "[B.4] Logo instansi tempelan tanpa nomor surat resmi.",
        crosscheck: "[B.3 & B.5] Tidak ada pengumuman di kemdikbud.go.id. Syarat forward 5 grup = modus phishing!"
      },
      explanation: "Hoaks bermodus phishing: domain palsu, desakan forward ke grup, dan tidak ada konfirmasi resmi."
    },
    {
      id: "case2",
      title: "Penampakan Hiu Berenang di Jalan Raya Saat Banjir Kemarin!",
      sourceName: "Kabar Cepat Netizen",
      sourceUrl: "https://kabarcpt-viral.com/hiu-banjir-kota",
      date: "Kemarin, 19:40 WIB",
      imageCaption: "Foto seekor hiu terlihat di air keruh dekat deretan mobil terendam banjir.",
      body: "Warga geger!! Akibat hujan deras kemarin sore, seekor hiu terbawa arus hingga masuk ke jalan raya protokol. Warga diimbau tidak keluar rumah.",
      verdict: "HOAKS",
      clues: {
        source: "[B.2] Situs tidak memiliki alamat redaksi jelas dan tidak terdaftar di Dewan Pers.",
        emotion: "[B.1] Kalimat sensasional 'Warga geger!!' memancing klik (clickbait).",
        image: "[B.4] Reverse Image Search: Foto editan lama tahun 2011 di luar negeri.",
        crosscheck: "[B.3 & B.5] BMKG dan BPBD tidak pernah mengeluarkan peringatan tersebut."
      },
      explanation: "Foto manipulasi lama yang didaur ulang. Cek Validitas Gambar (B.4) membongkar kebohongannya."
    },
    {
      id: "case3",
      title: "Tips Keamanan Digital: Aktifkan Verifikasi Dua Langkah (2FA) Akun Belajar",
      sourceName: "Pusat Informasi Kemendikdasmen",
      sourceUrl: "https://pusdatin.kemdikbud.go.id/edukasi-keamanan-akun",
      date: "3 hari lalu",
      imageCaption: "Infografis langkah mengaktifkan 2FA menggunakan aplikasi autentikator.",
      body: "Untuk melindungi akun belajar siswa dari peretasan, aktifkan autentikasi dua faktor (2FA) dan jangan bagikan kata sandi kepada siapa pun.",
      verdict: "FAKTA",
      clues: {
        source: "[B.2] Domain resmi pemerintah ('.go.id') yang terverifikasi.",
        emotion: "[B.1] Bahasa informatif, tenang, dan tidak memaksa penyebaran berantai.",
        image: "[B.4] Infografis konsisten dengan panduan keamanan siber BSSN.",
        crosscheck: "[B.3 & B.5] Sejalan dengan standar keamanan siber dan media kredibel."
      },
      explanation: "FAKTA terverifikasi: sumber resmi (.go.id), bahasa objektif, dan logis secara keamanan digital."
    },
    {
      id: "case4",
      title: "Minum Air Es Setelah Olahraga Menyebabkan Paru-Paru Membeku Seketika?",
      sourceName: "Grup Broadcast Kesehatan",
      sourceUrl: "Diteruskan berkali-kali",
      date: "Baru saja",
      imageCaption: "Gambar ilustrasi gelas es dan organ paru-paru berwarna biru beku.",
      body: "PERINGATAN KERAS dari 'Dokter Luar Negeri'! Jangan minum air dingin habis lari karena lemak darah membeku di paru-paru dan jantung berhenti dalam 5 menit!",
      verdict: "HOAKS",
      clues: {
        source: "[B.2] Sumber anonim ('Dokter Luar Negeri') tanpa nama jurnal atau rumah sakit.",
        emotion: "[B.1] Memanfaatkan rasa takut ('jantung berhenti') agar disebar cepat.",
        image: "[B.4] Gambar ilustrasi kartun editan, bukan pencitraan medis valid.",
        crosscheck: "[B.3 & B.5] Menurut medis, air masuk ke lambung (bukan paru-paru) dan suhunya cepat menyesuaikan tubuh."
      },
      explanation: "Pesan berantai kesehatan tanpa rujukan medis valid adalah hoaks. Gunakan akal sehat (B.5) & cek ke Kemenkes (B.3)."
    }
  ],

  // ==================== BAGIAN C: CYBERBULLYING ====================
  cyberbullyingQA: [
    {
      code: "a",
      question: "a. Bercanda vs Dirundung: apa bedanya?",
      page: "hlm. 254",
      answer: "Bercanda membuat semua pihak senang. Jika target sakit hati, terhina, atau meminta berhenti tapi tetap diulang — itu sudah perundungan!"
    },
    {
      code: "b",
      question: "b. Apa dampak perundungan dunia maya?",
      page: "hlm. 254",
      answer: "Terjadi 24/7 tanpa batas ruang & meninggalkan jejak digital lama: memicu stres, cemas, minder, nilai turun, hingga trauma."
    },
    {
      code: "c",
      question: "c. Jika kamu / teman jadi korban, harus bagaimana?",
      page: "hlm. 255",
      answer: "Jangan balas emosi → Screenshot bukti → Blokir & Report akun → Lapor orang tua/guru BK → Dukung teman secara privat."
    },
    {
      code: "d",
      question: "d. Cara hentikan tanpa menjauhi internet?",
      page: "hlm. 256",
      answer: "Aktifkan filter komentar & akun privat, jangan ikut menertawakan/menyebar, jadilah upstander, dan laporkan pelanggar ke platform."
    },
    {
      code: "e",
      question: "e. Cara cegah info pribadi disalahgunakan?",
      page: "hlm. 256",
      answer: "Jangan unggah alamat rumah, nomor HP, atau kartu pelajar ke publik. Pakai sandi kuat + 2FA, dan cek ulang sebelum posting."
    }
  ],

  cyberbullyingTypes: [
    { id: "flaming", name: "Flaming", desc: "Makian & provokasi kasar di ruang publik" },
    { id: "harassment", name: "Harassment", desc: "Teror atau ancaman pesan terus-menerus" },
    { id: "denigration", name: "Denigration", desc: "Gosip & fitnah perusak reputasi" },
    { id: "impersonation", name: "Impersonation", desc: "Akun palsu meniru identitas korban" },
    { id: "outing", name: "Outing / Doxing", desc: "Sebar foto pribadi / data sensitif tanpa izin" },
    { id: "exclusion", name: "Exclusion", desc: "Sengaja mengucilkan dari grup online" }
  ],

  cyberbullyingMatchItems: [
    { snippet: "“Woi anak baru, keluar aja dari server game ini!” (diikuti spam DM ancaman tiap malam)", type: "harassment" },
    { snippet: "Membuat akun IG palsu '@budi_8b_official' lalu menulis komentar menghina guru.", type: "impersonation" },
    { snippet: "Menyebarkan foto aib teman saat tertidur di kelas beserta alamat rumahnya tanpa izin.", type: "outing" },
    { snippet: "Membuat grup rahasia 'Tanpa Sari' dan mengeluarkan Sari dari grup tugas kelas.", type: "exclusion" },
    { snippet: "Membuat rumor palsu bahwa Dina mencuri uang kas kelas lalu diunggah ke story.", type: "denigration" },
    { snippet: "Menyerang kolom komentar teman dengan makian kasar berhuruf kapital.", type: "flaming" }
  ],

  // Variasi Baru Bagian C.2a: Detector Bercanda vs Cyberbullying
  jokeVsBullyCases: [
    {
      chat: "Rafi: 'Haha mukamu di foto ini lucu banget kayak karakter kartun 😂' | Dito: 'Haha iya nih kocak, aku save ya buat stiker!'",
      isBully: false,
      reason: "Candaan Aman: kedua pihak merasa nyaman dan ikut tertawa tanpa ada yang tersakiti."
    },
    {
      chat: "Bima: 'Eh si pendek lewat, awas kesandung!' | Galih: 'Udah dong Bim, aku nggak suka dipanggil gitu.' | Bima: 'Baper amat, kan cuma bercanda doang!' (diulang besoknya)",
      isBully: true,
      reason: "Cyberbullying (Poin C.2a): korban sudah merasa tidak nyaman dan meminta berhenti, tapi pelaku terus mengulangi."
    },
    {
      chat: "Sinta menyebarkan rekaman suara teman yang gagap saat presentasi ke grup kelas dengan caption 'Auto ngakak sekelas'. Temannya langsung keluar dari grup.",
      isBully: true,
      reason: "Cyberbullying: mempermalukan kekurangan orang lain di ruang publik hingga korban tertekan bukan bercanda."
    }
  ],

  // Variasi Baru Bagian C: Studio Ubah Kalimat Kasar Jadi Empati
  reframeCases: [
    {
      toxic: "“Gambar poster kamu jelek banget, warnanya norak. Mending hapus aja!”",
      options: [
        { text: "“Setuju, warnanya bikin sakit mata.”", good: false, feedback: "Komentar ini ikut menjatuhkan semangat temanmu." },
        { text: "“Idemu sudah bagus! Coba pakai 2–3 warna utama saja biar makin rapi.”", good: true, feedback: "Tepat! Kritik membangun tetap menjaga perasaan dan membantu teman berkembang." },
        { text: "“Ah biasa aja, punyaku jauh lebih keren.”", good: false, feedback: "Membandingkan sambil meremehkan tidak menunjukkan empati." }
      ]
    },
    {
      toxic: "“Woi anak baru, main game aja nggak becus, beban tim! Keluar sana!”",
      options: [
        { text: "“Ayo latihan bareng dulu, nanti aku kasih tahu posisi mainnya biar makin kompak.”", good: true, feedback: "Tepat! Dukungan dan kerja sama membuat ruang digital tetap nyaman." },
        { text: "“Iya nih, gara-gara kamu kita kalah terus.”", good: false, feedback: "Menyalahkan dan memojokkan termasuk perlakuan perundungan." },
        { text: "“Mending ganti hobi aja kalau masih kalah.”", good: false, feedback: "Kalimat ini merendahkan dan dapat mematahkan rasa percaya diri." }
      ]
    }
  ],

  branchingStory: {
    start: "node1",
    nodes: {
      node1: {
        speaker: "Grup Kelas 8B",
        avatar: "💬",
        situation: "Rian mengunggah foto editan memalukan milik Ardi di grup kelas dengan alasan 'cuma bercanda'. Beberapa anak mengirim stiker tertawa. Ardi online tapi diam.",
        mentalScore: 60,
        escalationScore: 35,
        choices: [
          { text: "Ikut kirim stiker tertawa biar dianggap santai", next: "node_bad1" },
          { text: "Langsung memaki Rian dengan kata kasar di grup", next: "node_escalate" },
          { text: "Screenshot bukti, tegur sopan agar dihapus, lalu dukung Ardi lewat chat pribadi", next: "node_good1" }
        ]
      },
      node_bad1: {
        speaker: "Dampak Penonton",
        avatar: "😔",
        situation: "Karena kamu ikut tertawa, pelaku merasa didukung. Ardi merasa malu dan keluar dari grup.",
        mentalScore: 20,
        escalationScore: 90,
        isEnd: true,
        outcome: "Kurang tepat (C.2a & C.2b): jika korban tersakiti, itu sudah perundungan dan berdampak buruk pada mentalnya.",
        choices: []
      },
      node_escalate: {
        speaker: "Konflik Memanas",
        avatar: "🔥",
        situation: "Balasan kasarmu memicu perang kata-kata (flaming) di grup, membuat foto Ardi makin ramai dibahas.",
        mentalScore: 35,
        escalationScore: 95,
        isEnd: true,
        outcome: "Hati-hati! Membalas dengan emosi justru memperkeruh suasana dan tidak melindungi korban.",
        choices: []
      },
      node_good1: {
        speaker: "Sikap Upstander",
        avatar: "🛡️",
        situation: "Bukti sudah kamu simpan dan Ardi merasa didukung. Namun Rian malah mengirim pesan ancaman lewat DM.",
        mentalScore: 72,
        escalationScore: 40,
        choices: [
          { text: "Balas ancaman Rian dan ajak ribut", next: "node_escalate" },
          { text: "Jangan terpancing! Screenshot DM, blokir/report akun, dan lapor ke Wali Kelas / Guru BK & orang tua", next: "node_win" }
        ]
      },
      node_win: {
        speaker: "Masalah Tertangani",
        avatar: "✅",
        situation: "Wali Kelas dan Guru BK menindaklanjuti laporan dengan bukti lengkap. Postingan dihapus dan Ardi tetap aman beraktivitas online.",
        mentalScore: 95,
        escalationScore: 10,
        isEnd: true,
        outcome: "Tepat! Sesuai poin C.2c & C.2d: jangan membalas, simpan bukti, blokir/report, dan lapor ke orang dewasa terpercaya.",
        choices: []
      }
    }
  },

  footprintItems: [
    {
      id: "fp1",
      title: "Foto Kartu Pelajar di Meja Belajar",
      detail: "Terlihat NISN, tanggal lahir, dan alamat sekolah tanpa disensor.",
      riskType: "Pencurian Identitas",
      riskScore: 25,
      safeAction: "Sensor / Sembunyikan Data Pribadi",
      dangerText: "NISN dan tanggal lahir bisa dipakai untuk mereset akun atau membuat akun palsu."
    },
    {
      id: "fp2",
      title: "Check-In Lokasi Real-Time di Rumah",
      detail: "Status: 'Sendirian di rumah nih' + tag lokasi tepat.",
      riskType: "Keamanan Fisik",
      riskScore: 30,
      safeAction: "Hapus Tag Lokasi & Jadikan Privat",
      dangerText: "Orang asing tahu kapan rumah kosong dan di mana alamat persisnya."
    },
    {
      id: "fp3",
      title: "Komentar Kasar di Akun Publik",
      detail: "Pernah mengejek orang lain di kolom komentar terbuka.",
      riskType: "Jejak Digital Negatif",
      riskScore: 20,
      safeAction: "Hapus Komentar & Jaga Etika",
      dangerText: "Komentar lama dapat di-screenshot untuk mempermalukanmu di kemudian hari."
    },
    {
      id: "fp4",
      title: "Foto Juara Lomba Karya Ilmiah SMP",
      detail: "Foto memegang piala lomba robotik bersama tim sekolah.",
      riskType: "Aman (Portofolio Positif)",
      riskScore: 0,
      isPositive: true,
      safeAction: "Pertahankan Sebagai Jejak Positif",
      dangerText: "Menunjukkan prestasi secara aman tanpa membocorkan data sensitif."
    },
    {
      id: "fp5",
      title: "Pengaturan Akun & Kata Sandi",
      detail: "Akun terbuka untuk semua orang dan sandi memakai tanggal lahir.",
      riskType: "Pembobolan Akun",
      riskScore: 25,
      safeAction: "Sandi Kuat + Akun Privat + 2FA",
      dangerText: "Sandi tanggal lahir mudah ditebak dari profil medsos."
    }
  ],

  swipeCards: [
    { text: "Mengunggah foto teman menangis tanpa izin untuk dijadikan meme.", safe: false, reason: "Melanggar privasi dan termasuk cyberbullying (outing)." },
    { text: "Mengecek situs resmi BMKG sebelum meneruskan info gempa.", safe: true, reason: "Menerapkan cek sumber (B.2) dan check & recheck (B.3)." },
    { text: "Memakai akun anonim untuk mengejek gambar adik kelas.", safe: false, reason: "Perundungan tetap berdampak buruk meski memakai akun anonim." },
    { text: "Mengatur akun media sosial menjadi privat untuk teman dikenal.", safe: true, reason: "Melindungi informasi pribadi (C.2e)." },
    { text: "Klik tautan hadiah gratis dari nomor tidak dikenal.", safe: false, reason: "Berisiko phishing dan pencurian akun." },
    { text: "Menyimpan screenshot pesan teror lalu melapor ke guru/ortu.", safe: true, reason: "Langkah penanganan korban yang tepat (C.2c)." },
    { text: "Membuat blog ringkasan materi informatika untuk teman sekelas.", safe: true, reason: "Dampak positif media sosial (A.2) jenis blog (A.1)." },
    { text: "Mengucilkan satu teman dari grup tugas sekolah.", safe: false, reason: "Termasuk perlakuan exclusion (C.1)." }
  ],

  orderStepsCorrect: [
    { id: "s1", text: "Tenangkan diri dan jangan membalas pesan perundung dengan emosi." },
    { id: "s2", text: "Ambil tangkapan layar (screenshot) sebagai bukti lengkap." },
    { id: "s3", text: "Blokir (Block) dan Laporkan (Report) akun pelaku di platform." },
    { id: "s4", text: "Ceritakan dan serahkan bukti ke orang tua, wali kelas, atau guru BK." }
  ],

  quizzesByCategory: {
    A: [
      {
        q: "[A.1] Rina ingin menulis artikel panjang tentang resensi buku yang tersusun rapi per kategori. Jenis media sosial yang paling tepat adalah...",
        options: ["Microblogging (X)", "Blog / Weblog (WordPress / Blogger)", "Video Sharing (TikTok)", "Forum Tanya Jawab (Stack Overflow)"],
        answer: 1,
        explain: "Blog / Weblog memang dirancang untuk publikasi artikel panjang yang terstruktur per kategori."
      },
      {
        q: "[A.1] Platform Stack Overflow yang digunakan programmer untuk bertanya dan menjawab soal kode termasuk jenis...",
        options: ["Photo Sharing", "Forum Diskusi", "Video Sharing", "Microblogging"],
        answer: 1,
        explain: "Forum diskusi adalah ruang komunitas berbasis topik tertentu untuk tanya jawab."
      },
      {
        q: "[A.1] Ciri utama platform jenis Microblogging (seperti X/Twitter) adalah...",
        options: [
          "Hanya dapat mengunggah video berdurasi di atas 1 jam",
          "Berbagi pesan singkat, opini cepat, dan info real-time",
          "Khusus menyimpan foto tanpa teks",
          "Ensiklopedia yang hanya disunting satu admin"
        ],
        answer: 1,
        explain: "Microblogging membatasi panjang unggahan sehingga pesan disampaikan singkat dan cepat."
      },
      {
        q: "[A.2] Contoh pemanfaatan media sosial yang menghasilkan dampak POSITIF bagi pelajar adalah...",
        options: [
          "Menonton video pendek hingga pukul 02.00 pagi menjelang ujian",
          "Mempromosikan karya desain dan berdiskusi di grup belajar",
          "Mengunggah foto kartu pelajar dan alamat rumah ke akun publik",
          "Menyebarkan rumor tentang teman kelas"
        ],
        answer: 1,
        explain: "Media sosial berdampak positif jika dipakai untuk kreativitas, edukasi, dan kolaborasi."
      },
      {
        q: "[A.2] Dampak NEGATIF penggunaan media sosial secara berlebihan tanpa kontrol waktu adalah...",
        options: [
          "Meningkatnya keterampilan kolaborasi",
          "Kecanduan gawai, kurang tidur, dan risiko kebocoran privasi",
          "Mudah menemukan tutorial pelajaran",
          "Bertambahnya portofolio karya siswa"
        ],
        answer: 1,
        explain: "Penggunaan berlebihan memicu kecanduan gawai, gangguan tidur, serta ancaman privasi."
      }
    ],
    B: [
      {
        q: "[B.1] Saat melihat unggahan berjudul 'WAJIB SEBARKAN SEKARANG SEBELUM DIHAPUS!!', langkah pemikiran kritis pertama adalah...",
        options: [
          "Langsung meneruskan ke grup keluarga",
          "Berhenti sejenak, tidak terpancing emosi, dan memeriksa kebenaran serta tujuannya",
          "Memberi komentar marah",
          "Langsung percaya karena jumlah like ribuan"
        ],
        answer: 1,
        explain: "Pemikiran kritis melatih kita menahan reaksi impulsif dan mengevaluasi kalimat provokatif."
      },
      {
        q: "[B.2] Kamu mendapat tautan bantuan kuota dari domain 'kuota-gratis.blogspot-info.xyz'. Mengapa sumber ini patut dicurigai?",
        options: [
          "Karena alamat web memakai huruf kecil",
          "Karena instansi resmi pemerintah Indonesia memakai domain '.go.id', bukan domain tiruan",
          "Karena info bantuan hanya boleh lewat koran",
          "Karena link bisa dibuka di HP"
        ],
        answer: 1,
        explain: "Memeriksa keaslian sumber dan domain resmi (.go.id) adalah kunci langkah B.2."
      },
      {
        q: "[B.3] Tujuan melakukan 'Check and Recheck dari Liputan Lain' saat membaca berita mengejutkan adalah...",
        options: [
          "Agar bisa mengubah isi berita",
          "Memastikan konsistensi fakta dengan membandingkan ke media resmi lain yang kredibel",
          "Supaya kuota cepat habis",
          "Mencari komentar paling lucu"
        ],
        answer: 1,
        explain: "Fakta penting selalu diberitakan secara konsisten oleh berbagai sumber resmi."
      },
      {
        q: "[B.4] Cara paling tepat mengecek apakah foto banjir yang beredar itu kejadian hari ini atau foto lama yang dipakai ulang adalah...",
        options: [
          "Menghitung jumlah like postingan",
          "Melakukan Reverse Image Search (pencarian gambar terbalik)",
          "Bertanya ke pengirim broadcast saja",
          "Mengubah kecerahan layar HP"
        ],
        answer: 1,
        explain: "Reverse Image Search melacak kapan dan di mana sebuah foto pertama kali diunggah."
      },
      {
        q: "[B.5] Pesan mengklaim 'menatap layar HP 1 menit sambil cas langsung membuat mata buta dalam 10 detik'. Menurut prinsip Akal Sehat...",
        options: [
          "Klaim tersebut terlalu ekstrem dan tidak logis secara medis sehingga patut dicek ke sumber ahli",
          "Pasti benar karena dikirim teman dekat",
          "Harus disebar ke 10 grup",
          "Semua pesan bertanda seru pasti fakta"
        ],
        answer: 0,
        explain: "Akal sehat membantu menyaring klaim yang tidak masuk akal sebelum kita ikut menyebarkannya."
      }
    ],
    C: [
      {
        q: "[C.1] Seseorang membuat akun palsu memakai nama dan foto teman sekelasnya lalu menghina guru. Jenis perlakuan ini adalah...",
        options: ["Flaming", "Impersonation", "Exclusion", "Check and Recheck"],
        answer: 1,
        explain: "Impersonation adalah peniruan identitas (akun palsu) untuk menjatuhkan korban."
      },
      {
        q: "[C.2a] Kapan sebuah candaan di grup chat berubah menjadi cyberbullying?",
        options: [
          "Saat dikirim malam hari",
          "Saat pihak yang dituju merasa sakit hati atau meminta berhenti tetapi pelaku tetap mengulangi",
          "Saat semua anggota termasuk sasaran candaan ikut tertawa",
          "Saat memakai stiker animasi"
        ],
        answer: 1,
        explain: "Jika target merasa terhina/sakit hati dan perlakuan tetap diulang, itu sudah cyberbullying."
      },
      {
        q: "[C.2b & C.2c] Jika kamu atau temanmu menjadi korban cyberbullying, langkah paling bijak adalah...",
        options: [
          "Membalas dengan kata lebih kasar",
          "Diam saja tanpa menyimpan bukti",
          "Tidak membalas emosi, screenshot bukti, blokir & report akun, lalu lapor ke orang tua/guru BK",
          "Menyebarkan ulang ejekan tersebut ke story"
        ],
        answer: 2,
        explain: "Dokumentasi bukti, blokir/report, dan melapor ke orang dewasa terpercaya adalah cara penanganan aman."
      },
      {
        q: "[C.2d] Cara menghentikan cyberbullying tanpa harus berhenti mengakses internet adalah...",
        options: [
          "Berhenti memakai internet selamanya",
          "Mengaktifkan filter komentar & akun privat, tidak ikut menyebar konten rundungan, dan melapor pelanggar",
          "Mengganti akun setiap hari",
          "Menyerang balik kolom komentar pelaku"
        ],
        answer: 1,
        explain: "Fitur keamanan platform, sikap upstander, dan pelaporan memungkinkan kita tetap aman di internet."
      },
      {
        q: "[C.2e] Langkah paling efektif mencegah informasi pribadi disalahgunakan di media sosial adalah...",
        options: [
          "Mengunggah foto kartu pelajar dan alamat rumah di profil publik",
          "Memakai tanggal lahir sebagai kata sandi semua akun",
          "Menjaga kerahasiaan data sensitif, mengatur akun privat, memakai sandi kuat + 2FA",
          "Menerima semua akun asing sebagai teman"
        ],
        answer: 2,
        explain: "Membatasi publikasi data pribadi dan mengaktifkan 2FA mencegah doxing dan pembobolan akun."
      }
    ]
  }
};
