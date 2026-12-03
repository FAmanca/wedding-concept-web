/* ==========================================================================
   Feastory Shared Configuration & Data
   ========================================================================== */

(function (global) {
  const CONFIG = {
    // Isi nomor WhatsApp format internasional tanpa +, mis. '6281234567890'
    whatsappNumber: ''
  };

  const CITIES = [
    { id: 'bandung', name: 'Bandung', multiplier: 1 },
    { id: 'jakarta', name: 'Jakarta', multiplier: 1.35 },
    { id: 'bogor', name: 'Bogor', multiplier: 0.95 },
    { id: 'yogyakarta', name: 'Yogyakarta', multiplier: 0.9 },
    { id: 'surabaya', name: 'Surabaya', multiplier: 1.1 },
    { id: 'bali', name: 'Bali', multiplier: 1.45 },
    { name: 'Semarang', soon: true },
    { name: 'Makassar', soon: true }
  ];

  const CATEGORIES = [
    {
      id: 'venue',
      name: 'Venue',
      unit: 'per hari',
      perPax: false,
      packages: [
        ['Pendopo dan taman', 'Halaman terbuka dengan pendopo, muat sekitar 300 tamu.', 12e6, 18e6],
        ['Gedung serbaguna', 'Ber-AC, parkir luas, muat sekitar 500 tamu.', 25e6, 40e6],
        ['Ballroom hotel', 'Termasuk ruang rias dan kamar pengantin.', 55e6, 90e6]
      ]
    },
    {
      id: 'katering',
      name: 'Katering',
      unit: 'per pax',
      perPax: true,
      packages: [
        ['Prasmanan tradisional', 'Lima menu utama, sup, buah, dan minuman segar.', 65e3, 85e3],
        ['Prasmanan dan pondokan', 'Enam menu pilihan, tiga pondokan, dessert corner.', 95e3, 130e3],
        ['Banquet dan stall eksekutif', 'Menu Indonesia dan Western, lima stall, koordinator meja VIP.', 145e3, 210e3]
      ]
    },
    {
      id: 'dekorasi',
      name: 'Dekorasi',
      unit: 'per paket',
      perPax: false,
      packages: [
        ['Pelaminan klasik', 'Pelaminan, backdrop akad, dan bunga meja utama.', 13.5e6, 21e6],
        ['Dekor taman', 'Gapura bunga, aisle, dan area foto tamu.', 22e6, 38e6],
        ['Dekor mewah', 'Pelaminan megah, lighting, dan dekor seluruh ruangan.', 45e6, 80e6]
      ]
    },
    {
      id: 'rias',
      name: 'Busana dan rias',
      unit: 'per paket',
      perPax: false,
      packages: [
        ['Akad', 'Rias pengantin dan busana akad.', 2.5e6, 4e6],
        ['Akad dan resepsi', 'Dua kali rias, termasuk keluarga inti.', 5e6, 9e6],
        ['Rias adat', 'Rias dan busana adat lengkap dengan aksesori.', 8e6, 15e6]
      ]
    },
    {
      id: 'media',
      name: 'Foto dan video',
      unit: 'per paket',
      perPax: false,
      packages: [
        ['Foto satu fotografer', 'Dokumentasi akad atau resepsi, 6 jam.', 3e6, 5e6],
        ['Foto dan video', 'Foto seharian dan video highlight.', 9e6, 16e6],
        ['Sinematik lengkap', 'Prewedding, hari-H, video sinematik, dan drone.', 18e6, 34e6]
      ]
    },
    {
      id: 'musik',
      name: 'MC dan musik',
      unit: 'per sesi',
      perPax: false,
      packages: [
        ['MC', 'Pembawa acara 4 jam.', 1.5e6, 3e6],
        ['MC dan keyboard', 'MC dengan penyanyi dan keyboard.', 4e6, 7e6],
        ['MC dan band', 'MC, band penuh, dan sound system.', 9e6, 18e6]
      ]
    },
    {
      id: 'wo',
      name: 'Wedding organizer',
      unit: 'per paket',
      perPax: false,
      packages: [
        ['Hari-H', 'Tim pendamping selama akad dan resepsi.', 4e6, 7e6],
        ['Paket parsial', 'Perencanaan tiga bulan dan koordinasi vendor.', 9e6, 16e6],
        ['Paket penuh', 'Perencanaan dan eksekusi dari awal.', 20e6, 45e6]
      ]
    }
  ];

  const ARTICLES = [
    {
      id: 'atur-budget-per-komponen',
      category: 'Panduan Budget',
      title: 'Cara Membagi Budget Pernikahan Agar Tidak Membengkak di Katering',
      summary: 'Urutan prioritas dari jumlah tamu ke pemilihan venue, katering per pax, hingga cadangan biaya tak terduga.',
      readTime: '4 menit baca',
      img: 'assets/img/hero1.jpg',
      imgAlt: 'Pasangan pengantin berpegangan tangan di padang rumput saat matahari terbit',
      body: [
        'Pos biaya terbesar dalam acara pernikahan hampir selalu berada pada katering dan venue. Sebelum memilih dekorasi atau dokumentasi, tentukan lebih dulu jumlah tamu yang realistis karena angka ini langsung mengalikan biaya makanan per pax.',
        'Pada kalkulator Feastory, komponen yang sifatnya per paket seperti rias, foto, dan wedding organizer relatif tetap meskipun jumlah tamu berubah. Sebaliknya, kenaikan 100 tamu pada paket katering menengah langsung menambah anggaran secara signifikan.',
        'Sisakan selisih antara estimasi terendah dan tertinggi sebagai ruang penyesuaian untuk kebutuhan teknis lokasi, lembur gedung, atau tambahan porsi keluarga inti.'
      ],
      points: [
        'Kunci jumlah undangan sebelum survei venue agar kapasitas ruangan sesuai.',
        'Pisahkan pos biaya tetap (per paket) dan biaya variabel (per pax).',
        'Bandingkan selisih total terendah dan tertinggi di nota estimasi sebelum mengunci vendor.'
      ]
    },
    {
      id: 'pilih-venue-sesuai-tamu',
      category: 'Venue',
      title: 'Pendopo Taman, Gedung Serbaguna, atau Ballroom: Mana yang Lebih Efisien?',
      summary: 'Pertimbangan kapasitas, kebutuhan dekorasi tambahan, dan kenyamanan tamu untuk tiap tipe lokasi.',
      readTime: '3 menit baca',
      img: 'assets/img/hero2.jpg',
      imgAlt: 'Pasangan pengantin berdiri di tepi danau berlatar langit senja',
      body: [
        'Venue terbuka seperti pendopo dan taman terasa lega untuk acara di bawah 300 tamu dan memberi latar alami sehingga kebutuhan dekorasi dinding lebih ringan. Namun, pertimbangkan tenda cadangan jika acara berlangsung di musim hujan.',
        'Gedung serbaguna menawarkan kontrol suhu ruangan dan parkir luas untuk sekitar 500 tamu tanpa risiko cuaca. Sementara ballroom hotel memangkas banyak urusan logistik karena biasanya sudah mencakup ruang rias dan kamar pengantin.',
        'Saat membandingkan harga sewa venue, hitung juga biaya dekorasi penyesuaian ruang agar total anggarannya setara saat dibandingkan.'
      ],
      points: [
        'Cek apakah harga sewa sudah termasuk listrik tambahan untuk sound system band.',
        'Pastikan akses loading dekorasi dan waktu persiapan malam sebelumnya.',
        'Sesuaikan konsep rias dan busana dengan kondisi ruangan indoor atau outdoor.'
      ]
    },
    {
      id: 'hitung-porsi-katering',
      category: 'Katering',
      title: 'Menentukan Rasio Prasmanan dan Pondokan Berdasarkan Jam Resepsi',
      summary: 'Cara membaca kecukupan menu utama dan pondokan supaya antrean tamu tetap rapi sepanjang acara.',
      readTime: '3 menit baca',
      img: '',
      imgAlt: '',
      body: [
        'Pada resepsi siang hari, tamu cenderung mengonsumsi porsi makan utama lebih banyak dibandingkan resepsi malam yang singkat. Memadukan prasmanan utama dengan tiga pondokan membantu memecah antrean di meja buffet.',
        'Jika jumlah tamu melebihi 400 pax, bagi penempatan meja prasmanan menjadi dua jalur atau tambah variasi stall agar area makan tidak menumpuk di satu sisi ruangan.',
        'Untuk acara dengan tamu VIP terpisah, paket banquet dengan koordinator meja VIP menjaga alur penyajian tanpa mengganggu alur tamu umum.'
      ],
      points: [
        'Gunakan jumlah pax undangan dikali dua sebagai patokan awal tamu hadir.',
        'Tempatkan pondokan di sisi berlawanan dari meja prasmanan utama.',
        'Konfirmasikan jumlah porsi cadangan dari pihak katering sebelum hari-H.'
      ]
    },
    {
      id: 'persiapan-hari-h-kota',
      category: 'Persiapan',
      title: 'Mengapa Tarif Paket Pernikahan Berbeda di Tiap Kota',
      summary: 'Memahami faktor biaya operasional, logistik vendor, dan standar harga antara Bandung, Jakarta, hingga Bali.',
      readTime: '3 menit baca',
      img: '',
      imgAlt: '',
      body: [
        'Tarif layanan pernikahan di setiap kota dipengaruhi oleh harga sewa lokasi, ongkos angkut perlengkapan, serta ketersediaan tenaga produksi lokal. Kota seperti Yogyakarta dan Bogor cenderung memiliki tarif dasar lebih rendah dibanding Jakarta atau Bali.',
        'Memilih kota langsung di halaman utama Feastory menyesuaikan seluruh daftar harga dan kalkulator budget secara serentak sehingga kamu tidak perlu mengonversi manual.',
        'Jika berencana mengadakan acara di luar domisili, diskusikan jadwal survei lokasi sejak awal bersama tim wedding organizer.'
      ],
      points: [
        'Pilih kota acara terlebih dahulu sebelum mencatat estimasi ke nota.',
        'Perhitungkan akomodasi jika membawa vendor inti dari luar kota.',
        'Kirim ringkasan nota melalui WhatsApp agar tim dapat mencocokkan ketersediaan tanggal.'
      ]
    },
    {
      id: 'timeline-wo-parsial-vs-penuh',
      category: 'Persiapan',
      title: 'Kapan Cukup Pakai Tim Hari-H dan Kapan Butuh Wedding Organizer Penuh?',
      summary: 'Membandingkan beban koordinasi vendor pada paket Hari-H, parsial tiga bulan, dan perencanaan penuh.',
      readTime: '4 menit baca',
      img: '',
      imgAlt: '',
      body: [
        'Jika seluruh vendor utama seperti venue, katering, dekorasi, dan rias sudah kamu pilih sendiri jauh hari, tim pendamping Hari-H umumnya sudah memadai untuk menyusun rundown dan menjaga alur acara.',
        'Paket parsial tiga bulan cocok saat vendor besar sudah terkunci namun kamu butuh bantuan menyatukan teknis antarvendor, membuat daftar kebutuhan keluarga, serta memimpin technical meeting.',
        'Paket penuh relevan ketika jadwal kerja padat atau acara digelar di luar kota sehingga pencarian vendor, penyusunan jadwal bayar, dan supervisi persiapan perlu ditangani satu pintu.'
      ],
      points: [
        'Cek apakah venue mewajibkan pendampingan WO profesional saat acara berlangsung.',
        'Siapkan kontak penanggung jawab keluarga di luar tim WO untuk urusan tamu VIP.',
        'Tanyakan jumlah kru lapangan yang bertugas pada saat akad dan resepsi.'
      ]
    },
    {
      id: 'checklist-dokumentasi-media',
      category: 'Panduan Budget',
      title: 'Menyesuaikan Paket Foto, Video, dan Drone dengan Alur Acara',
      summary: 'Agar biaya dokumentasi tepat sasaran tanpa membayar durasi atau perangkat yang tidak terpakai.',
      readTime: '3 menit baca',
      img: '',
      imgAlt: '',
      body: [
        'Untuk acara akad dan syukuran intim selama sekitar enam jam, paket satu fotografer sudah cukup menangkap momen inti tanpa membuat ruangan terasa penuh kru.',
        'Acara seharian dengan pergantian busana atau sesi temu keluarga lebih terbantu oleh paket foto dan video agar rekaman ucapan serta detail suasana tetap terdokumentasi.',
        'Pengambilan gambar drone efektif dipakai pada venue taman atau pendopo terbuka yang memiliki area luar luas, sedangkan pada ballroom tertutup manfaatnya hampir tidak ada.'
      ],
      points: [
        'Sesuaikan jam kerja kru foto dengan jadwal rias pengantin di pagi hari.',
        'Pastikan izin terbang drone jika venue berada di kawasan padat atau dekat bandara.',
        'Minta estimasi waktu penyerahan foto edit dan video highlight sejak awal.'
      ]
    }
  ];

  const formatRupiah = (amount) => 'Rp ' + Math.round(amount).toLocaleString('id-ID');

  const getCleanWhatsAppNumber = () => CONFIG.whatsappNumber.replace(/\D/g, '');

  const buildWhatsAppUrl = (message) => {
    const cleanNumber = getCleanWhatsAppNumber();
    const encoded = encodeURIComponent(message);
    return cleanNumber
      ? `https://wa.me/${cleanNumber}?text=${encoded}`
      : `https://wa.me/?text=${encoded}`;
  };

  global.FEASTORY = {
    CONFIG,
    CITIES,
    CATEGORIES,
    ARTICLES,
    formatRupiah,
    getCleanWhatsAppNumber,
    buildWhatsAppUrl
  };
})(window);
