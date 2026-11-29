export interface AccessibleImage {
  src: string;
  alt: string;
  caption?: string;
  category?: string;
}

export const APP_IMAGES = {
  heroBraille: {
    src: "/images/hero_braille_display.jpg",
    alt: "Tampilan jarak dekat jari-jemari pengguna tunanetra membaca baris huruf timbul pada perangkat refreshable braille display di depan layar monitor komputer yang menampilkan materi digital.",
    caption: "Navigasi materi kuliah mandiri dengan refreshable braille display dan screen reader.",
    category: "hero",
  },
  quoteBraille: {
    src: "/images/quote_braille_hands.jpg",
    alt: "Jari-jemari seorang pembaca tunanetra menyusuri deretan titik timbul pada halaman buku cetak braille dengan pencahayaan lembut.",
    caption: "Menjembatani literasi taktil dan materi perkuliahan digital modern.",
    category: "editorial",
  },
  featureAudio: {
    src: "/images/feature_audio.jpg",
    alt: "Ilustrasi pengguna mengenakan headphone untuk mendengarkan narasi audio materi perkuliahan terstruktur.",
    caption: "Narasi audio natural berbahasa Indonesia dan Inggris per blok bacaan.",
    category: "feature",
  },
  featureScan: {
    src: "/images/feature_scan.jpg",
    alt: "Buku teks perkuliahan terbuka lebar dengan lembaran halaman berlatar langit biru, menggambarkan konversi dokumen cetak dan PDF menjadi teks digital terbuka.",
    caption: "Ekstraksi OCR dan restrukturisasi semantik dari PDF hasil scan.",
    category: "feature",
  },
  featureStudy: {
    src: "/images/feature_study.jpg",
    alt: "Ilustrasi pengguna dan volunteer berkolaborasi meninjau hasil konversi materi perkuliahan di meja kerja.",
    caption: "Kolaborasi verifikasi antara pengguna dan volunteer.",
    category: "feature",
  },
  featureBraille: {
    src: "/images/feature_braille.jpg",
    alt: "Tampilan makro deretan titik timbul huruf braille pada kertas krem di bawah cahaya hangat, melambangkan keterbacaan taktil dan dukungan perangkat braille.",
    caption: "Dukungan braille dan screen reader pada alur baca uji coba.",
    category: "feature",
  },
  testimonialStudent1: {
    src: "/images/testimonial_1.jpg",
    alt: "Ilustrasi pengguna tunanetra membaca materi dengan bantuan teknologi asistif.",
    name: "Alvino",
    role: "Pelajar Tunanetra",
    university: "Uji Coba Awal • Palembang",
    quote:
      "Alur baca yang terstruktur membantu saya belajar; fitur tanya-AI memberi ruang untuk menanyakan kembali bagian materi yang sulit dipahami.",
    rating: 5,
  },
  testimonialStudent2: {
    src: "/images/testimonial_2.jpg",
    alt: "Ilustrasi pengguna tunanetra bersama rekan belajar menggunakan laptop.",
    name: "Dewi",
    role: "Pelajar Tunanetra",
    university: "Uji Coba Awal • Palembang",
    quote:
      "Deskripsi visual di platform membantu mengakses informasi gambar yang sebelumnya sulit terbaca melalui TalkBack/screen reader. Perintah suara masih kami usulkan untuk memudahkan navigasi.",
    rating: 5,
  },
  testimonialVolunteer: {
    src: "/images/testimonial_3.jpg",
    alt: "Ilustrasi reviewer volunteer meninjau dokumen terstruktur di laptop.",
    name: "M. Faizal Mirzah",
    role: "Volunteer Reviewer",
    university: "Sistem Komputer • Universitas Sriwijaya",
    quote:
      "Alur peninjauan berdampingan membantu saya memeriksa teks, rumus, dan deskripsi gambar terhadap PDF sumber sebelum materi ditandai terverifikasi.",
    rating: 5,
  },
  courseCS: {
    src: "/images/course_cs.jpg",
    alt: "Layar laptop menampilkan potongan kode pemrograman terstruktur di atas meja kerja dengan pencahayaan kontras yang jelas.",
    caption: "CS 201: Struktur Data dan Algoritma",
  },
  courseMath: {
    src: "/images/course_math.jpg",
    alt: "Ilustrasi papan tulis akademis berisi grafik vektor ruang, koordinat kartesius, dan persamaan matematika kalkulus multivariabel.",
    caption: "MATH 105: Kalkulus Multivariabel & Aljabar Linier",
  },
  courseStat: {
    src: "/images/course_stat.jpg",
    alt: "Layar tablet menampilkan grafik garis tren dan diagram lingkaran distribusi data statistik dengan label angka yang terukur.",
    caption: "STAT 210: Teori Probabilitas & Inferensi Statistik",
  },
} as const;
