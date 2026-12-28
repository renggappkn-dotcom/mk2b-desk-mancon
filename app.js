/* ============================================================================
   MK2B DESK — ENGINE REAL-TIME SERVERLESS (OPSI 4: FIREBASE + GAS BRIDGE)
   KKN Berdampak 2026/2027 • Kelompok 2 Desa Mancon, Kec. Wilangan, Nganjuk
   ============================================================================ */
(function () {
  'use strict';

  // ==========================================================================
  // 1. KONFIGURASI DEFAULT (BISA DIISI DI SINI ATAU LEWAT MENU PENGATURAN APP)
  // ==========================================================================
  const DEFAULT_FIREBASE_CONFIG = {
    apiKey: 'AIzaSyCCGhTpGybcfXR17zU_DUOYQh0XLntAuRM',
    authDomain: 'mk2b-desk.firebaseapp.com',
    projectId: 'mk2b-desk',
    storageBucket: 'mk2b-desk.firebasestorage.app',
    messagingSenderId: '194131217198',
    appId: '1:194131217198:web:3f48f5743430a3fa8348bf'
  };
  const DEFAULT_GAS_BRIDGE_URL = 'https://script.google.com/macros/s/AKfycbzs8LN9hAyfX2MFVLuaFBzJ3X7eCjOeDo4zzA0eLCyEICVyKBdF2yvIaCFObei485hV/exec';

  const LS_KEYS = {
    THEME: 'mk2b_theme',
    CONFIG: 'mk2b_conn_config_v4',
    STORE: 'mk2b_swr_store_v4_live',
    SESSION: 'mk2b_local_session_v4'
  };

  // ==========================================================================
  // 2. DATA NYATA DESA MANCON (MATRIKS KKN DESA MANCON.xlsx & PRESENTASI PDF)
  // ==========================================================================
  const REAL_DUSUN = [
    { id: 'DSN-01', nama: 'Dusun Mancon', status: 'Aktif' },
    { id: 'DSN-02', nama: 'Dusun Manggarejo', status: 'Aktif' },
    { id: 'DSN-03', nama: 'Dusun Awar-Awar', status: 'Aktif' },
    { id: 'DSN-04', nama: 'Dusun Dawuhan', status: 'Aktif' },
    { id: 'DSN-05', nama: 'Dusun Jajar', status: 'Aktif' }
  ];

  // 18 Mahasiswa Nyata (Roster Resmi KKN 2026/2027 UPMS — Desa Mancon)
  const REAL_STUDENTS = [
    { id: 'MHS-01', username: 'Ayuk Putri Pratiwi', prodi: 'Akuntansi', fakultas: 'FEB', nim: '202312023', primaryId: 'P-01', secondaryId: null, flagship: 'Ya' },
    { id: 'MHS-02', username: "Orys Diah Khoirun Nissa'", prodi: 'Manajemen', fakultas: 'FEB', nim: '2311021', primaryId: 'P-02', secondaryId: null, flagship: 'Ya' },
    { id: 'MHS-03', username: 'Ismiatin', prodi: 'Matematika', fakultas: 'FKIP', nim: '202310301215', primaryId: 'P-03', secondaryId: 'P-05', flagship: 'Ya' },
    { id: 'MHS-04', username: 'Jihan Puspita Wardani', prodi: 'Matematika', fakultas: 'FKIP', nim: '202310301216', primaryId: 'P-04', secondaryId: null, flagship: 'Ya' },
    { id: 'MHS-05', username: 'Hanisa Valentina Prabasanti', prodi: 'Ekonomi', fakultas: 'FKIP', nim: '202310201120', primaryId: 'P-06', secondaryId: null, flagship: 'Ya' },
    { id: 'MHS-06', username: 'Putri Rahayu Ningrum', prodi: 'IPA', fakultas: 'FKIP', nim: '202310500156', primaryId: 'P-07', secondaryId: null, flagship: 'Ya' },
    { id: 'MHS-07', username: 'Laila Fitriana', prodi: 'IPA', fakultas: 'FKIP', nim: '202310500152', primaryId: 'P-08', secondaryId: null, flagship: 'Ya' },
    { id: 'MHS-08', username: 'Yulianingsih', prodi: 'Akuntansi', fakultas: 'FEB', nim: '202312020', primaryId: 'P-09', secondaryId: null, flagship: 'Ya' },
    { id: 'MHS-09', username: 'Setyawati Adinda', prodi: 'Ekonomi', fakultas: 'FKIP', nim: '202310201136', primaryId: 'P-10', secondaryId: null, flagship: 'Ya' },
    { id: 'MHS-10', username: 'Affi Wahyu Andika Putra', prodi: 'Manajemen', fakultas: 'FEB', nim: '2311033', primaryId: 'P-11', secondaryId: null, flagship: 'Ya' },
    { id: 'MHS-11', username: 'Intan Permatasari', prodi: 'Manajemen', fakultas: 'FEB', nim: '2311047', primaryId: 'P-12', secondaryId: null, flagship: 'Ya' },
    { id: 'MHS-12', username: 'Nabilla Dwi Nur Ilahi', prodi: 'Bahasa Inggris', fakultas: 'FKIP', nim: '202310402312', primaryId: 'P-13', secondaryId: null, flagship: 'Ya' },
    { id: 'MHS-13', username: 'M. Wahyuda Pratama', prodi: 'Manajemen', fakultas: 'FEB', nim: '2311014', primaryId: 'P-14', secondaryId: null, flagship: 'Ya' },
    { id: 'MHS-14', username: 'Eni Wulandari', prodi: 'Manajemen', fakultas: 'FEB', nim: '2311012', primaryId: 'P-15', secondaryId: null, flagship: 'Ya' },
    { id: 'MHS-15', username: 'Anisa Prastiwi', prodi: 'PPKn', fakultas: 'FKIP', nim: '202310100484', primaryId: 'P-16', secondaryId: null, flagship: 'Ya' },
    { id: 'MHS-16', username: 'Eka Gustina Dyah Pitaloka', aliases: ['Eka Gustina Dyah'], prodi: 'Ekonomi', fakultas: 'FKIP', nim: '202310201115', primaryId: 'P-17', secondaryId: null, flagship: 'Ya' },
    { id: 'MHS-17', username: 'Murtada Mutahari', prodi: 'PPKn', fakultas: 'FKIP', nim: '202310100489', primaryId: 'P-18', secondaryId: null, flagship: 'Ya' },
    { id: 'MHS-18', username: 'Esadewa Maulana', prodi: 'Bahasa Inggris', fakultas: 'FKIP', nim: '202310402293', primaryId: 'P-19', secondaryId: null, flagship: 'Ya' }
  ];

  // 20 Program Kerja Nyata (19 Individual 'I' + 1 Unggulan 'U' Bank Sampah)
  const REAL_PROGRAMS = [
    { id: 'P-01', no: 1, jenis: 'I', nama: 'Workshop dan Pendampingan Aktivasi NIK sebagai NPWP bagi Masyarakat Desa Mancon', pjId: 'MHS-01', pjNama: 'Ayuk Putri Pratiwi (FEB)', waktu: 'Minggu 2–3', biaya: 'Rp 250.000', lokasi: 'Balai Desa Mancon & Dsn. Manggarejo', indicators: [
      { slot: 1, tipe: 'Output', nama: 'Terlaksananya workshop & pendampingan aktivasi NIK-NPWP (orang)', baseline: 0, target: 40 },
      { slot: 2, tipe: 'Hasil', nama: 'Masyarakat berhasil aktivasi NIK sebagai NPWP (orang)', baseline: 45, target: 50 },
      null
    ]},
    { id: 'P-02', no: 2, jenis: 'I', nama: 'Pelatihan Pembuatan Bros dari Manik-Manik bagi Ibu-Ibu PKK Desa Mancon', pjId: 'MHS-02', pjNama: "Orys Diah Khoirun Nissa' (FEB)", waktu: 'Minggu 3', biaya: 'Rp 60.000', lokasi: 'Balai Desa Mancon', indicators: [
      { slot: 1, tipe: 'Output', nama: 'Menghasilkan bros manik-manik (buah)', baseline: 0, target: 20 },
      { slot: 2, tipe: 'Hasil', nama: 'Meningkatnya pengetahuan & keterampilan peserta (orang)', baseline: 0, target: 20 },
      null
    ]},
    { id: 'P-03', no: 3, jenis: 'I', nama: 'ECOBAG (Kreasi Totebag Ecoprint sebagai Media Kreativitas Anak SD)', pjId: 'MHS-03', pjNama: 'Ismiatin (FKIP)', waktu: 'Minggu 3', biaya: 'Rp 150.000', lokasi: 'SD Negeri 2 Mancon', indicators: [
      { slot: 1, tipe: 'Output', nama: 'Jumlah totebag ecoprint yang berhasil dibuat (buah)', baseline: 0, target: 15 },
      { slot: 2, tipe: 'Hasil', nama: 'Siswa mampu praktik pembuatan totebag ecoprint (orang)', baseline: 0, target: 15 },
      null
    ]},
    { id: 'P-04', no: 4, jenis: 'I', nama: 'Pelatihan Pembuatan Nugget Daun Kelor sebagai Inovasi Olahan Pangan Lokal', pjId: 'MHS-04', pjNama: 'Jihan Puspita Wardani (FKIP)', waktu: 'Minggu 2–4', biaya: 'Rp 200.000', lokasi: 'Balai Desa Mancon & Dsn. Dawuhan', indicators: [
      { slot: 1, tipe: 'Output', nama: 'Terlaksananya pelatihan nugget daun kelor (kali)', baseline: 0, target: 1 },
      { slot: 2, tipe: 'Hasil', nama: 'Masyarakat terampil mengolah daun kelor (orang)', baseline: 0, target: 20 },
      { slot: 3, tipe: 'Hasil 2', nama: 'Terciptanya produk nugget daun kelor (produk)', baseline: 0, target: 1 }
    ]},
    { id: 'P-05', no: 5, jenis: 'I', nama: 'NUMERIKA FUN (Literasi Numerasi Ceria Berbasis Metode Jarimatika)', pjId: 'MHS-03', pjNama: 'Ismiatin (FKIP)', waktu: 'Minggu 2–4', biaya: 'Rp 50.000', lokasi: 'SD Negeri 2 Mancon', indicators: [
      { slot: 1, tipe: 'Output', nama: 'Siswa mengikuti pembelajaran jarimatika (orang)', baseline: 0, target: 15 },
      { slot: 2, tipe: 'Hasil', nama: 'Siswa mampu mempraktikkan metode jarimatika (orang)', baseline: 0, target: 15 },
      null
    ]},
    { id: 'P-06', no: 6, jenis: 'I', nama: 'Pengembangan Kue Ku Karakter sebagai Produk Ekonomi Kreatif Desa Mancon', pjId: 'MHS-05', pjNama: 'Hanisa Valentina Prabasanti (FKIP)', waktu: 'Minggu 2', biaya: 'Rp 473.000', lokasi: 'Balai Desa Mancon', indicators: [
      { slot: 1, tipe: 'Output', nama: 'Produk Kue Ku Karakter (buah)', baseline: 0, target: 20 },
      { slot: 2, tipe: 'Hasil', nama: 'Peserta terampil mengolah kue modern (orang)', baseline: 0, target: 20 },
      { slot: 3, tipe: 'Hasil 2', nama: 'Munculnya usaha baru (unit usaha)', baseline: 0, target: 1 }
    ]},
    { id: 'P-07', no: 7, jenis: 'I', nama: 'Pelatihan Pembuatan Kerajinan Kain Flanel (Gantungan Kunci) untuk Anak', pjId: 'MHS-06', pjNama: 'Putri Rahayu Ningrum (FKIP)', waktu: 'Minggu 2–3', biaya: 'Rp 250.000', lokasi: 'SD Negeri 2 Mancon', indicators: [
      { slot: 1, tipe: 'Output', nama: 'Produk kerajinan gantungan kunci (buah)', baseline: 0, target: 30 },
      { slot: 2, tipe: 'Hasil', nama: 'Anak terlatih motorik halus & kreativitas (orang)', baseline: 0, target: 30 },
      null
    ]},
    { id: 'P-08', no: 8, jenis: 'I', nama: 'Arab Fun Class untuk Meningkatkan Minat & Kemampuan Dasar Bahasa Arab', pjId: 'MHS-07', pjNama: 'Laila Fitriana (FKIP)', waktu: 'Minggu 2–3', biaya: 'Rp 150.000', lokasi: 'SD Negeri 2 Mancon', indicators: [
      { slot: 1, tipe: 'Output', nama: 'Peserta menguasai mufrodat dasar (orang)', baseline: 0, target: 50 },
      { slot: 2, tipe: 'Hasil', nama: 'Peserta praktik percakapan bahasa Arab dasar (orang)', baseline: 0, target: 50 },
      null
    ]},
    { id: 'P-09', no: 9, jenis: 'I', nama: 'Pendampingan Aplikasi BukuWarung dan Pengecekan Stok Otomatis UMKM', pjId: 'MHS-08', pjNama: 'Yulianingsih (FEB)', waktu: 'Minggu 1–5', biaya: 'Rp 20.000', lokasi: 'Dsn. Manggarejo, Awar-Awar, Mancon, Jajar', indicators: [
      { slot: 1, tipe: 'Output', nama: 'Pendampingan & instalasi BukuWarung (kali)', baseline: 0, target: 12 },
      { slot: 2, tipe: 'Hasil', nama: 'Pemilik warung mampu catat transaksi & stok mandiri (orang)', baseline: 0, target: 10 },
      null
    ]},
    { id: 'P-10', no: 10, jenis: 'I', nama: 'Pembuatan Banner sebagai Media Promosi dan Pengenalan UMKM', pjId: 'MHS-09', pjNama: 'Setyawati Adinda (FKIP)', waktu: 'Minggu 1–2', biaya: 'Rp 20.000/banner', lokasi: 'Dsn. Manggarejo, Awar-Awar, Mancon', indicators: [
      { slot: 1, tipe: 'Output', nama: 'Banner UMKM terpasang di lokasi usaha (unit)', baseline: 0, target: 3 },
      { slot: 2, tipe: 'Hasil', nama: 'UMKM memiliki media promosi menarik (unit)', baseline: 3, target: 3 },
      null
    ]},
    { id: 'P-11', no: 11, jenis: 'I', nama: 'Penguatan Potensi & Bakat Anak Muda lewat Ekstrakurikuler Sepak Bola & Voli', pjId: 'MHS-10', pjNama: 'Affi Wahyu Andika Putra (FEB)', waktu: 'Minggu 2–4', biaya: 'Rp 250.000', lokasi: 'Lapangan Desa Mancon', indicators: [
      { slot: 1, tipe: 'Output', nama: 'Sesi pelatihan olahraga terselenggara (kali)', baseline: 0, target: 10 },
      { slot: 2, tipe: 'Hasil', nama: 'Anak muda aktif berlatih & ikut mini turnamen (orang)', baseline: 0, target: 10 },
      null
    ]},
    { id: 'P-12', no: 12, jenis: 'I', nama: 'Pemanfaatan Kaleng Bekas Menjadi Celengan Kreatif Edukasi Menabung', pjId: 'MHS-11', pjNama: 'Intan Permatasari (FEB)', waktu: 'Minggu 3', biaya: 'Rp 100.000', lokasi: 'SD Negeri 2 Mancon', indicators: [
      { slot: 1, tipe: 'Output', nama: 'Celengan kreatif yang dihasilkan (buah)', baseline: 0, target: 25 },
      { slot: 2, tipe: 'Hasil', nama: 'Siswa memahami pentingnya menabung sejak dini (orang)', baseline: 0, target: 25 },
      null
    ]},
    { id: 'P-13', no: 13, jenis: 'I', nama: 'Pelatihan Seni Tari untuk Kreativitas & Pelestarian Budaya Lokal SDN 2 Mancon', pjId: 'MHS-12', pjNama: 'Nabilla Dwi Nur Ilahi (FKIP)', waktu: 'Minggu 2–4', biaya: 'Rp 0', lokasi: 'SD Negeri 2 Mancon', indicators: [
      { slot: 1, tipe: 'Output', nama: 'Sesi pelatihan seni tari terlaksana (kali)', baseline: 0, target: 10 },
      { slot: 2, tipe: 'Hasil', nama: 'Murid mampu praktik gerakan dasar tari (orang)', baseline: 0, target: 10 },
      null
    ]},
    { id: 'P-14', no: 14, jenis: 'I', nama: 'Pemasangan Plang Edukasi Pencegahan Pembuangan Sampah di Aliran Sungai', pjId: 'MHS-13', pjNama: 'M. Wahyuda Pratama (FEB)', waktu: 'Minggu 1–4', biaya: 'Rp 200.000–400.000', lokasi: 'Dsn. Dawuhan & Dsn. Manggarejo', indicators: [
      { slot: 1, tipe: 'Output', nama: 'Plang edukasi terpasang di titik sungai (unit)', baseline: 0, target: 2 },
      { slot: 2, tipe: 'Hasil', nama: 'Titik sungai terpantau bebas buang sampah (titik)', baseline: 0, target: 2 },
      null
    ]},
    { id: 'P-15', no: 15, jenis: 'I', nama: 'Digitalisasi UMKM melalui Pendampingan Pendaftaran Lokasi pada Google Maps', pjId: 'MHS-14', pjNama: 'Eni Wulandari (FEB)', waktu: 'Minggu 1–4', biaya: 'Rp 0', lokasi: 'Desa Mancon', indicators: [
      { slot: 1, tipe: 'Output', nama: 'Pendampingan pendaftaran Google Maps (kali)', baseline: 0, target: 5 },
      { slot: 2, tipe: 'Hasil', nama: 'UMKM terdaftar aktif di Google Maps (unit)', baseline: 0, target: 5 },
      null
    ]},
    { id: 'P-16', no: 16, jenis: 'I', nama: 'Kreasi Cinta Alam: Pot Bunga Botol Plastik Bekas Berbasis Nilai Pancasila', pjId: 'MHS-15', pjNama: 'Anisa Prastiwi (FKIP)', waktu: 'Minggu 3', biaya: 'Rp 100.000', lokasi: 'Posko KKN Kelompok 2', indicators: [
      { slot: 1, tipe: 'Output', nama: 'Pot bunga kreatif berhasil dibuat (buah)', baseline: 0, target: 15 },
      { slot: 2, tipe: 'Hasil', nama: 'Peserta lulus post-test peduli lingkungan >= 70 (orang)', baseline: 0, target: 12 },
      null
    ]},
    { id: 'P-17', no: 17, jenis: 'I', nama: 'Pendampingan Registrasi, Edukasi, dan Evaluasi Penggunaan QRIS pada UMKM', pjId: 'MHS-16', pjNama: 'Eka Gustina Dyah Pitaloka (FKIP)', waktu: 'Minggu 2', biaya: 'Rp 50.000', lokasi: 'Desa Mancon', indicators: [
      { slot: 1, tipe: 'Output', nama: 'UMKM didampingi pendaftaran QRIS (unit)', baseline: 0, target: 5 },
      { slot: 2, tipe: 'Hasil', nama: 'UMKM aktif menerima pembayaran QRIS (unit)', baseline: 0, target: 5 },
      null
    ]},
    { id: 'P-18', no: 18, jenis: 'I', nama: "SERAMBI ILMU: Pendampingan Belajar Al-Qur'an dan Pendidikan Keislaman", pjId: 'MHS-17', pjNama: 'Murtada Mutahari (FKIP)', waktu: '2x Seminggu', biaya: 'Rp 0', lokasi: 'Madrasah Diniyah Desa Mancon', indicators: [
      { slot: 1, tipe: 'Output', nama: 'Sesi pendampingan belajar rutin (sesi)', baseline: 0, target: 10 },
      { slot: 2, tipe: 'Hasil', nama: "Anak meningkat kemampuan baca Iqra'/Al-Qur'an (orang)", baseline: 0, target: 10 },
      null
    ]},
    { id: 'P-19', no: 19, jenis: 'I', nama: 'Seni Kontemporer Cabang Seni Rupa untuk Kreativitas & Ekspresi Anak SD', pjId: 'MHS-18', pjNama: 'Esadewa Maulana (FKIP)', waktu: 'Minggu 2–4', biaya: 'Rp 100.000', lokasi: 'SD Negeri 2 Mancon', indicators: [
      { slot: 1, tipe: 'Output', nama: 'Sesi pengenalan seni rupa modern (sesi)', baseline: 0, target: 10 },
      { slot: 2, tipe: 'Hasil', nama: 'Anak mempresentasikan karya seni rupa (orang)', baseline: 0, target: 10 },
      null
    ]},
    { id: 'P-20', no: 20, jenis: 'U', nama: 'Optimalisasi Pengelolaan Sampah Plastik melalui Program Bank Sampah di Desa Mancon', pjId: 'MHS-13', pjNama: 'M. Wahyuda Pratama (FEB) & Tim Kel. 2', waktu: '22 Des 2026 – 22 Jan 2027', biaya: 'Rp 1.550.000', lokasi: 'Desa Mancon (Seluruh Dusun)', indicators: [
      { slot: 1, tipe: 'Output', nama: 'Terbentuk lokasi Bank Sampah sederhana Desa Mancon (unit)', baseline: 0, target: 1 },
      { slot: 2, tipe: 'Hasil', nama: 'Tersedia sarana prasarana pengumpulan sampah plastik (paket)', baseline: 0, target: 1 },
      null
    ]}
  ];

  const REAL_SURVEYS = [
    { id: 'SRV-01', masalah: 'Pengembangan keterampilan, kreativitas, literasi dasar, numerasi, bahasa, serta karakter anak usia sekolah masih perlu dioptimalkan.', potensi: 'Tersedianya SDN 2 Mancon & anak usia sekolah yang antusias.', dusun: '4 Dusun', sumber: 'Observasi', gate: 'E3', status: 'Verified', ip: 84.0, adjudication: 'Ditetapkan (9 Proker I)', createdBy: 'MHS-03' },
    { id: 'SRV-02', masalah: 'Kapasitas pelaku UMKM dalam pembukuan digital, branding, QRIS, dan pemasaran Google Maps masih dapat ditingkatkan.', potensi: 'Banyak pelaku UMKM & usaha rumahan aktif di Desa Mancon.', dusun: '4 Dusun', sumber: 'Wawancara', gate: 'E3', status: 'Verified', ip: 86.25, adjudication: 'Ditetapkan (6 Proker I)', createdBy: 'MHS-08' },
    { id: 'SRV-03', masalah: 'Pemanfaatan bahan pangan lokal (daun kelor) & kuliner tradisional bernilai ekonomi belum optimal.', potensi: 'Tersedianya daun kelor & kader PKK aktif.', dusun: '4 Dusun', sumber: 'Observasi', gate: 'E2', status: 'Verified', ip: 77.5, adjudication: 'Ditetapkan (1 Proker I)', createdBy: 'MHS-04' },
    { id: 'SRV-04', masalah: 'Pengelolaan sampah plastik rumah tangga & pencegahan pembuangan sampah di aliran sungai belum terorganisasi.', potensi: 'Sampah anorganik bernilai jual + dukungan Pemdes & Karang Taruna.', dusun: 'Seluruh Dusun', sumber: 'Observasi & Wawancara', gate: 'E3', status: 'Verified', ip: 91.25, adjudication: 'Ditetapkan: Program Unggulan (U)', createdBy: 'MHS-13' },
    { id: 'SRV-05', masalah: 'Pemahaman masyarakat tentang administrasi perpajakan & aktivasi NIK sebagai NPWP masih perlu ditingkatkan.', potensi: 'Kegiatan Posyandu & kader desa sebagai titik jangkau.', dusun: '4 Dusun', sumber: 'Observasi & Wawancara', gate: 'E2', status: 'Verified', ip: 75.0, adjudication: 'Ditetapkan (1 Proker I)', createdBy: 'MHS-01' },
    { id: 'SRV-06', masalah: 'Kegiatan keagamaan, pembinaan karakter, & keterampilan sosial anak masih dapat diperkuat.', potensi: 'Madrasah Diniyah & partisipasi tokoh agama desa.', dusun: '4 Dusun', sumber: 'Observasi & Wawancara', gate: 'E2', status: 'Pending', ip: 73.75, adjudication: 'Menunggu Adjudikasi DPL', createdBy: 'MHS-17' }
  ];

  // ==========================================================================
  // 3. STATE APLIKASI & SWR LOCAL CACHE (0ms RENDER)
  // ==========================================================================
  function createInitialStore() {
    const executions = {};
    const achievements = {};
    REAL_PROGRAMS.forEach(p => {
      executions[p.id] = { programId: p.id, status: p.id === 'P-20' ? 'S' : null, updatedAt: '2026-12-28' };
      p.indicators.forEach(ind => {
        if (!ind) return;
        const key = `${p.id}_S${ind.slot}`;
        achievements[key] = {
          id: key, programId: p.id, slot: ind.slot, nama: ind.nama,
          baseline: ind.baseline, target: ind.target, realisasi: null,
          evidenceId: '', tindakLanjut: ''
        };
      });
    });

    return {
      dusun: REAL_DUSUN,
      students: REAL_STUDENTS,
      programs: REAL_PROGRAMS,
      surveys: REAL_SURVEYS,
      executions,
      achievements,
      logbooks: [
        { id: 'LOG-001', userId: 'MHS-13', userName: 'M. Wahyuda Pratama', tanggal: '2026-12-28', programId: 'P-20', aktivitas: 'Koordinasi lokasi penempatan bak Bank Sampah dengan perangkat Desa Mancon dan pengukuran besi siku.', refleksi: 'Perlu konfirmasi jadwal pengangkutan pengepul minggu ke-4.', status: 'Menunggu Cek' }
      ],
      leaves: [
        { id: 'IZN-001', userId: 'MHS-04', userName: 'Jihan Puspita Wardani', tanggal: '2026-12-29', tipe: 'izin', alasan: 'Urusan keluarga mendesak (privat)', coverage: 'Hanisa Valentina Prabasanti', status: 'Pending' }
      ],
      evidences: [
        { id: 'EV-001', fileName: 'RAB_Bank_Sampah_Mancon.pdf', programId: 'P-20', uploadedBy: 'MHS-13', visibility: 'PRIVATE', status: 'Verified', driveUrl: '' }
      ],
      k3Config: { status: 'Draft', lppmRef: '', bobotA: 0.4, bobotB: 0.4, bobotC: 0.2 },
      auditLogs: [
        { id: 'AUD-001', timestamp: '2026-12-28 08:00', actor: 'Sistem', action: 'BOOTSTRAP_SEED', detail: 'Memuat 20 Proker, 18 Mahasiswa, 6 Survei, 5 Dusun Desa Mancon' }
      ]
    };
  }

  let store = null;
  store = loadStore();
  let currentUser = null; // { id, username, role: 'dpl'|'mahasiswa', fakultas, nim, primaryId, secondaryId, flagship }
  let currentView = null;
  let db = null;
  let isLiveFirebase = false;
  let unsubscribeFns = [];

  function loadStore() {
    try {
      const raw = localStorage.getItem(LS_KEYS.STORE);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    const init = createInitialStore();
    saveStore(init);
    return init;
  }

  function saveStore(nextStore) {
    store = nextStore;
    try { localStorage.setItem(LS_KEYS.STORE, JSON.stringify(store)); } catch (_) {}
  }

  function loadConnConfig() {
    try {
      const raw = localStorage.getItem(LS_KEYS.CONFIG);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { firebaseConfig: DEFAULT_FIREBASE_CONFIG, gasBridgeUrl: DEFAULT_GAS_BRIDGE_URL };
  }

  // ==========================================================================
  // 4. FORMULA DETERMINISTIK PRD v2.0 (PARITY TESTED)
  // ==========================================================================
  function execToScore(status) {
    if (status === 'T') return 100;
    if (status === 'S') return 50;
    if (status === 'TT') return 0;
    return null; // Kosong tetap null
  }

  function calcIndicatorRatio(ach) {
    if (!ach) return null;
    const t = ach.target;
    const r = ach.realisasi;
    if (t === null || t === '' || Number(t) <= 0 || r === null || r === '') return null;
    if (!ach.evidenceId || String(ach.evidenceId).trim() === '') return 0; // Bukti kosong = 0%
    return Math.min(Number(r) / Number(t), 1);
  }

  function indicatorStatusLabel(ach) {
    const ratio = calcIndicatorRatio(ach);
    if (ratio === null) return { text: 'Kosong', cls: 'badge-neutral' };
    if (!ach.evidenceId) return { text: 'Bukti belum ada (0%)', cls: 'badge-danger' };
    if (ratio >= 1) return { text: 'Tercapai (100%)', cls: 'badge-success' };
    if (ratio >= 0.5) return { text: `Sebagian (${Math.round(ratio * 100)}%)`, cls: 'badge-warning' };
    return { text: `Belum tercapai (${Math.round(ratio * 100)}%)`, cls: 'badge-danger' };
  }

  function avgProgramAchievement(programId) {
    const ratios = Object.values(store.achievements)
      .filter(a => a.programId === programId)
      .map(calcIndicatorRatio)
      .filter(v => v !== null);
    if (!ratios.length) return 0;
    return ratios.reduce((s, v) => s + v, 0) / ratios.length;
  }

  function calcK3ForStudent(mhs) {
    const assignedIds = [mhs.primaryId, mhs.secondaryId].filter(Boolean);
    const execScores = assignedIds.map(pid => execToScore(store.executions[pid]?.status)).filter(v => v !== null);
    const A = execScores.length ? execScores.reduce((s, v) => s + v, 0) / execScores.length : 0;

    const achAvgs = assignedIds.map(pid => avgProgramAchievement(pid));
    const B = achAvgs.length ? (achAvgs.reduce((s, v) => s + v, 0) / achAvgs.length) * 100 : 0;

    const flagshipProg = store.programs.find(p => p.jenis === 'U');
    let C = 0;
    if (mhs.flagship === 'Ya' && flagshipProg) {
      const F_U = execToScore(store.executions[flagshipProg.id]?.status) || 0;
      const P_U = avgProgramAchievement(flagshipProg.id);
      C = (F_U + P_U * 100) / 2;
    }

    const cfg = store.k3Config;
    const score = (cfg.bobotA * A) + (cfg.bobotB * B) + (cfg.bobotC * C);
    const isOfficial = cfg.status === 'Approved' && Boolean(cfg.lppmRef && cfg.lppmRef.trim());
    return { A, B, C, score, status: isOfficial ? 'Resmi (Approved)' : 'Provisional' };
  }

  function calcPriorityIP(u, d, j, k, b) {
    const w = [0.20, 0.25, 0.15, 0.20, 0.20];
    const s = [u, d, j, k, b].map(Number);
    const ip = s.reduce((sum, val, idx) => sum + w[idx] * ((val - 1) / 4), 0) * 100;
    return Math.round(ip * 100) / 100;
  }

  // ==========================================================================
  // 5. KONEKSI FIREBASE REAL-TIME (OPSIONAL — FALLBACK DEMO OTOMATIS)
  // ==========================================================================
  function initFirebaseIfConfigured() {
    const conn = loadConnConfig();
    const fc = conn.firebaseConfig || {};
    const badge = document.getElementById('connection-status-badge');

    if (window.firebase && fc.apiKey && fc.projectId) {
      try {
        if (!firebase.apps.length) firebase.initializeApp(fc);
        db = firebase.firestore();
        isLiveFirebase = true;
        if (badge) {
          badge.className = 'badge badge-success hide-mobile';
          badge.innerHTML = '<span class="status-dot"></span> LIVE FIREBASE';
        }
        startRealtimeListeners();
        return true;
      } catch (err) {
        console.error('Firebase init error:', err);
      }
    }

    isLiveFirebase = false;
    if (badge) {
      badge.className = 'badge badge-warning hide-mobile';
      badge.innerHTML = '<span class="status-dot"></span> MODE DEMO (LOKAL)';
    }
    return false;
  }

  function startRealtimeListeners() {
    unsubscribeFns.forEach(fn => fn && fn());
    unsubscribeFns = [];
    if (!db) return;

    const bindCol = (colName, handler) => {
      const unsub = db.collection(colName).onSnapshot(snap => {
        if (snap.empty) return;
        handler(snap.docs.map(d => ({ id: d.id, ...d.data() })));
        saveStore(store);
        if (currentUser) renderCurrentPortal();
      }, err => console.warn(`Listener ${colName}:`, err.message));
      unsubscribeFns.push(unsub);
    };

    bindCol('users', rows => {
      const mhsRows = rows.filter(r => r.role === 'mahasiswa');
      if (mhsRows.length) store.students = mhsRows;
    });
    bindCol('k3_config', rows => {
      const active = rows.find(r => r.id === 'active');
      if (active) store.k3Config = active;
    });
    bindCol('audit_logs', rows => { store.auditLogs = rows; });
    bindCol('surveys', rows => { store.surveys = rows; });
    bindCol('logbooks', rows => { store.logbooks = rows; });
    bindCol('attendance_leaves', rows => { store.leaves = rows; });
    bindCol('evidence_files', rows => { store.evidences = rows; });
    bindCol('program_execution', rows => {
      rows.forEach(r => { store.executions[r.id] = r; });
    });
    bindCol('program_achievements', rows => {
      rows.forEach(r => { store.achievements[r.id] = r; });
    });
  }

  async function syncDocToFirebase(collection, docId, data) {
    if (!isLiveFirebase || !db) return;
    try {
      await db.collection(collection).doc(String(docId)).set(data, { merge: true });
    } catch (err) {
      showToast('Tersimpan lokal (sinkron Firebase tertunda: ' + err.message + ')');
    }
  }

  async function autoSetupDatabase() {
    if (!isLiveFirebase || !db) {
      showToast('Hubungkan Firebase Config terlebih dahulu di menu Sistem > Koneksi.');
      return;
    }
    try {
      const batch = db.batch();
      store.dusun.forEach(d => batch.set(db.collection('dusun_master').doc(d.id), d));
      store.students.forEach(s => batch.set(db.collection('users').doc(s.id), { ...s, role: 'mahasiswa', active: true }));
      store.programs.forEach(p => batch.set(db.collection('programs').doc(p.id), p));
      store.surveys.forEach(s => batch.set(db.collection('surveys').doc(s.id), s));
      Object.values(store.executions).forEach(ex => batch.set(db.collection('program_execution').doc(ex.programId), ex));
      Object.values(store.achievements).forEach(ac => batch.set(db.collection('program_achievements').doc(ac.id), ac));
      batch.set(db.collection('k3_config').doc('active'), store.k3Config);
      await batch.commit();
      addAudit('AUTO_SETUP_FIRESTORE', '20 Proker, 18 Mahasiswa, 6 Survei, 5 Dusun berhasil di-seed ke Firestore');
      showToast('Auto-Setup Firestore berhasil! Seluruh data nyata Desa Mancon telah terisi.');
    } catch (err) {
      showToast('Gagal Auto-Setup Firestore: ' + err.message);
    }
  }

  function addAudit(action, detail) {
    const item = {
      id: 'AUD-' + String(Date.now()).slice(-6),
      timestamp: new Date().toLocaleString('id-ID'),
      actor: currentUser ? `${currentUser.username} (${currentUser.role.toUpperCase()})` : 'Sistem',
      action,
      detail
    };
    store.auditLogs.unshift(item);
    saveStore(store);
    syncDocToFirebase('audit_logs', item.id, item);
  }

  // ==========================================================================
  // 6. KOMUNIKASI CORS-SAFE KE GAS MICRO-BRIDGE (DRIVE PRIVAT & HYBRID AI)
  // ==========================================================================
  async function callGasBridge(payload) {
    const { gasBridgeUrl } = loadConnConfig();
    if (!gasBridgeUrl) {
      return { ok: false, error: 'URL GAS Micro-Bridge belum diatur di menu Sistem > Koneksi.' };
    }
    const res = await fetch(gasBridgeUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    return await res.json();
  }

  // ==========================================================================
  // 7. NAVIGASI & RENDER UI TERISOLASI (MAHASISWA vs DPL)
  // ==========================================================================
  const NAV_CONFIG = {
    mahasiswa: [
      { id: 'mhs-beranda',   label: 'Beranda',   icon: 'layout-dashboard', title: 'Beranda Mahasiswa' },
      { id: 'mhs-proker',    label: 'Proker',    icon: 'folder-kanban',    title: 'Survei, Program & Capaian' },
      { id: 'mhs-aktivitas', label: 'Aktivitas', icon: 'book-open-check',  title: 'Aktivitas Harian' },
      { id: 'mhs-laporan',   label: 'Laporan',   icon: 'file-down',        title: 'Bukti & Laporan Saya' }
    ],
    dpl: [
      { id: 'dpl-monitoring', label: 'Monitoring', icon: 'activity',    title: 'Dashboard Monitoring DPL' },
      { id: 'dpl-verifikasi', label: 'Verifikasi', icon: 'list-checks', title: 'Verifikasi & Prioritas' },
      { id: 'dpl-proker',     label: 'Proker',     icon: 'layers',      title: 'Monitoring 20 Proker' },
      { id: 'dpl-k3',         label: 'K3 & Lapor', icon: 'award',       title: 'Evaluasi K3 & Laporan' },
      { id: 'dpl-sistem',     label: 'Sistem',     icon: 'settings',    title: 'Sistem, Koneksi & Audit' }
    ]
  };

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    document.getElementById('toast-text').textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 3000);
  }

  function renderIcons() {
    if (window.lucide) window.lucide.createIcons();
  }

  function esc(str) {
    return String(str ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function switchView(viewId) {
    if (!currentUser) return;
    const allowed = NAV_CONFIG[currentUser.role].map(n => n.id);
    if (!allowed.includes(viewId)) return; // Isolasi ketat antar role

    currentView = viewId;
    const portal = document.getElementById(currentUser.role === 'dpl' ? 'portal-dpl' : 'portal-mahasiswa');
    portal.querySelectorAll('.role-view').forEach(sec => {
      sec.classList.toggle('hidden', sec.dataset.view !== viewId);
    });
    const item = NAV_CONFIG[currentUser.role].find(n => n.id === viewId);
    document.getElementById('topbar-page-title').textContent = item ? item.title : 'MK2B DESK';
    document.querySelectorAll('#sidebar-nav .nav-item, #bottom-nav .bottom-nav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.nav === viewId);
    });
    try {
      const rawSess = localStorage.getItem(LS_KEYS.SESSION);
      if (rawSess) {
        const s = JSON.parse(rawSess);
        s.lastView = viewId;
        localStorage.setItem(LS_KEYS.SESSION, JSON.stringify(s));
      }
    } catch (_) {}
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function renderCurrentPortal() {
    if (!currentUser) return;
    if (currentUser.role === 'mahasiswa') renderMahasiswaPortal();
    else renderDplPortal();
    renderIcons();
  }

  function renderMahasiswaPortal() {
    const mhs = currentUser;
    const myProgs = store.programs.filter(p => p.id === mhs.primaryId || p.id === mhs.secondaryId || (mhs.flagship === 'Ya' && p.jenis === 'U'));
    const myLogs = store.logbooks.filter(l => l.userId === mhs.id);
    const myEvs = store.evidences.filter(e => e.uploadedBy === mhs.id);

    document.getElementById('kpi-mhs-proker').textContent = myProgs.length;
    document.getElementById('kpi-mhs-logbook').textContent = myLogs.length;

    // Populate dropdowns
    const prokerSelects = [document.getElementById('log-proker'), document.getElementById('ev-program')];
    prokerSelects.forEach(sel => {
      if (!sel) return;
      sel.innerHTML = myProgs.map(p => `<option value="${p.id}">${p.id} (${p.jenis}) — ${esc(p.nama.slice(0, 48))}</option>`).join('') +
        '<option value="">Aktivitas Umum / Lintas Program</option>';
    });

    // Keterlaksanaan Table
    const ekBody = document.querySelector('#table-mhs-eksekusi tbody');
    if (ekBody) {
      ekBody.innerHTML = myProgs.map(p => {
        const cur = store.executions[p.id]?.status || '';
        const roleLabel = p.jenis === 'U' ? '<span class="badge badge-info">FLAGSHIP (U)</span>' :
          (p.id === mhs.primaryId ? '<span class="badge badge-primary">PRIMARY</span>' : '<span class="badge badge-neutral">SECONDARY</span>');
        return `
          <tr>
            <td><strong>${p.id}</strong> — ${esc(p.nama)}</td>
            <td>${roleLabel}</td>
            <td>
              <select class="select mhs-exec-select" data-prog="${p.id}" style="min-height:34px; max-width:190px;">
                <option value="" ${cur === '' ? 'selected' : ''}>— Belum Diisi —</option>
                <option value="T" ${cur === 'T' ? 'selected' : ''}>T — Terlaksana (100)</option>
                <option value="S" ${cur === 'S' ? 'selected' : ''}>S — Sebagian (50)</option>
                <option value="TT" ${cur === 'TT' ? 'selected' : ''}>TT — Tidak Terlaksana (0)</option>
              </select>
            </td>
            <td><button type="button" class="btn btn-secondary btn-sm btn-save-exec" data-prog="${p.id}">Simpan</button></td>
          </tr>`;
      }).join('');
    }

    // Capaian Indikator Select
    const capSel = document.getElementById('cap-indikator');
    if (capSel) {
      const myInds = Object.values(store.achievements).filter(a => myProgs.some(p => p.id === a.programId));
      capSel.innerHTML = myInds.map(a => `<option value="${a.id}">${a.programId} • Slot ${a.slot}: ${esc(a.nama)} (Target: ${a.target})</option>`).join('');
    }

    // Evidence Select
    const evSel = document.getElementById('cap-bukti');
    if (evSel) {
      evSel.innerHTML = '<option value="">(Kosong — persentase otomatis 0%)</option>' +
        myEvs.map(e => `<option value="${e.id}">${e.id} — ${esc(e.fileName)} (${e.status})</option>`).join('');
    }

    // Tabel Logbook Saya
    const logBody = document.querySelector('#table-mhs-logbook tbody');
    if (logBody) {
      logBody.innerHTML = myLogs.length ? myLogs.map(l => `
        <tr>
          <td class="mono">${esc(l.tanggal)}</td>
          <td>${esc(l.programId || 'Umum')}</td>
          <td>${esc(l.aktivitas)}</td>
          <td><span class="badge badge-info">${esc(l.status)}</span></td>
        </tr>`).join('') :
        '<tr><td colspan="4" style="text-align:center; color:var(--text-muted);">Belum ada logbook tercatat.</td></tr>';
    }

    // Tabel Evidence Saya
    const evBody = document.querySelector('#table-mhs-evidence tbody');
    if (evBody) {
      evBody.innerHTML = myEvs.length ? myEvs.map(e => `
        <tr>
          <td class="mono">${esc(e.id)}</td>
          <td>${esc(e.fileName)}</td>
          <td>${esc(e.programId || '-')}</td>
          <td><span class="badge ${e.status === 'Verified' ? 'badge-success' : 'badge-warning'}">${esc(e.status)}</span></td>
        </tr>`).join('') :
        '<tr><td colspan="4" style="text-align:center; color:var(--text-muted);">Belum ada bukti diunggah.</td></tr>';
    }
  }

  function renderDplPortal() {
    const pendingSurveys = store.surveys.filter(s => s.status === 'Pending');
    const pendingLeaves = store.leaves.filter(l => l.status === 'Pending');
    const totalPending = pendingSurveys.length + pendingLeaves.length;

    document.getElementById('kpi-dpl-mahasiswa').textContent = `${store.students.length} / 18`;
    document.getElementById('kpi-dpl-proker').textContent = store.programs.length;
    document.getElementById('kpi-dpl-pending').textContent = totalPending;
    const isOfficial = store.k3Config.status === 'Approved' && Boolean(store.k3Config.lppmRef);
    const k3El = document.getElementById('kpi-dpl-k3-status');
    k3El.textContent = isOfficial ? 'Resmi (LPPM)' : 'Provisional';
    k3El.style.color = isOfficial ? 'var(--success)' : 'var(--warning)';

    // Antrean DPL
    const antBody = document.querySelector('#table-dpl-antrean tbody');
    if (antBody) {
      const rows = [
        ...pendingSurveys.map(s => `
          <tr>
            <td><span class="badge badge-info">Survei</span></td>
            <td>${esc(s.id)}</td>
            <td>${esc(s.masalah)}</td>
            <td><span class="badge badge-primary">${esc(s.gate)}</span></td>
            <td>
              <button type="button" class="btn btn-primary btn-sm btn-verify-survey" data-id="${s.id}" data-status="Verified">Verifikasi</button>
              <button type="button" class="btn btn-ghost btn-sm btn-verify-survey" data-id="${s.id}" data-status="Returned">Kembalikan</button>
            </td>
          </tr>`),
        ...pendingLeaves.map(l => `
          <tr>
            <td><span class="badge badge-warning">Izin</span></td>
            <td>${esc(l.userName)}</td>
            <td>Izin ${esc(l.tanggal)} • Coverage: ${esc(l.coverage)}</td>
            <td><span class="badge badge-neutral">Privat</span></td>
            <td>
              <button type="button" class="btn btn-primary btn-sm btn-approve-leave" data-id="${l.id}" data-status="Approved">Setujui</button>
              <button type="button" class="btn btn-danger-soft btn-sm btn-approve-leave" data-id="${l.id}" data-status="Rejected">Tolak</button>
            </td>
          </tr>`)
      ];
      antBody.innerHTML = rows.length ? rows.join('') :
        '<tr><td colspan="5" style="text-align:center; color:var(--text-muted);">Semua antrean survei & izin telah ditinjau.</td></tr>';
    }

    // Ranking & Adjudikasi (Competition Ranking — E0/E1 ditahan)
    const rankBody = document.querySelector('#table-dpl-ranking tbody');
    if (rankBody) {
      const eligible = store.surveys.filter(s => s.gate === 'E2' || s.gate === 'E3').sort((a, b) => b.ip - a.ip);
      const blocked = store.surveys.filter(s => s.gate === 'E0' || s.gate === 'E1');
      let lastScore = null, currentRank = 0;
      const rankedRows = eligible.map((s, idx) => {
        if (s.ip !== lastScore) { currentRank = idx + 1; lastScore = s.ip; }
        return `
          <tr>
            <td class="mono"><strong>#${currentRank}</strong></td>
            <td><strong>${esc(s.masalah)}</strong><br><span style="color:var(--text-muted);font-size:12px;">${esc(s.dusun)} • ${esc(s.sumber)}</span></td>
            <td><span class="badge badge-success">${esc(s.gate)}</span></td>
            <td class="mono"><strong>${Number(s.ip).toFixed(2)}</strong></td>
            <td><span class="badge badge-primary">${esc(s.adjudication)}</span></td>
          </tr>`;
      });
      const blockedRows = blocked.map(s => `
        <tr>
          <td class="mono" style="color:var(--text-muted);">—</td>
          <td>${esc(s.masalah)}</td>
          <td><span class="badge badge-danger">${esc(s.gate)} (Tertahan)</span></td>
          <td class="mono">${Number(s.ip).toFixed(2)}</td>
          <td><span class="badge badge-neutral">Evidence Gate belum cukup</span></td>
        </tr>`);
      rankBody.innerHTML = [...rankedRows, ...blockedRows].join('');
    }

    // Matriks 20 Proker
    const prokBody = document.querySelector('#table-monitoring-proker tbody');
    if (prokBody) {
      prokBody.innerHTML = store.programs.map(p => {
        const ex = store.executions[p.id]?.status || null;
        const pct = Math.round(avgProgramAchievement(p.id) * 100);
        const exBadge = ex === 'T' ? '<span class="badge badge-success">T (100)</span>' :
          ex === 'S' ? '<span class="badge badge-warning">S (50)</span>' :
          ex === 'TT' ? '<span class="badge badge-danger">TT (0)</span>' :
          '<span class="badge badge-neutral">Belum diisi</span>';
        return `
          <tr>
            <td class="mono"><span class="badge ${p.jenis === 'U' ? 'badge-primary' : 'badge-neutral'}">${p.id} (${p.jenis})</span></td>
            <td><strong>${esc(p.nama)}</strong><br><span style="font-size:12px;color:var(--text-muted);">${esc(p.lokasi)} • ${esc(p.waktu)}</span></td>
            <td>${esc(p.pjNama)}</td>
            <td>${exBadge}</td>
            <td>
              <div style="display:flex;align-items:center;gap:8px;">
                <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
                <span class="mono" style="font-size:12.5px;">${pct}%</span>
              </div>
            </td>
          </tr>`;
      }).join('');
    }

    // Tabel K3 18 Mahasiswa
    const k3Body = document.querySelector('#table-dpl-k3 tbody');
    if (k3Body) {
      k3Body.innerHTML = store.students.map(m => {
        const res = calcK3ForStudent(m);
        return `
          <tr>
            <td><strong>${esc(m.username)}</strong> <span style="color:var(--text-muted);font-size:12px;">(${m.fakultas})</span></td>
            <td class="mono">${res.A.toFixed(1)}</td>
            <td class="mono">${res.B.toFixed(1)}</td>
            <td class="mono">${res.C.toFixed(1)}</td>
            <td class="mono"><strong>${res.score.toFixed(2)}</strong></td>
            <td><span class="badge ${res.status.startsWith('Resmi') ? 'badge-success' : 'badge-warning'}">${res.status}</span></td>
          </tr>`;
      }).join('');
    }

    // Audit Trail
    const audBody = document.querySelector('#table-dpl-audit tbody');
    if (audBody) {
      audBody.innerHTML = store.auditLogs.slice(0, 20).map(a => `
        <tr>
          <td class="mono" style="font-size:12px;">${esc(a.timestamp)}</td>
          <td>${esc(a.actor)}</td>
          <td><span class="badge badge-neutral mono">${esc(a.action)}</span></td>
          <td>${esc(a.detail)}</td>
        </tr>`).join('');
    }

    // Form Config K3 & Connector
    const lppmInput = document.getElementById('cfg-lppm-ref');
    const k3Stat = document.getElementById('cfg-k3-status');
    if (lppmInput) lppmInput.value = store.k3Config.lppmRef || '';
    if (k3Stat) k3Stat.value = store.k3Config.status || 'Draft';
  }

  // ==========================================================================
  // 8. LOGIN & ISOLASI PORTAL
  // ==========================================================================
  function enterPortal(userObj, options) {
    currentUser = userObj;
    document.getElementById('view-login').classList.add('hidden');
    const shell = document.getElementById('app-shell');
    shell.classList.remove('hidden');
    shell.dataset.role = userObj.role;

    document.getElementById('portal-mahasiswa').classList.toggle('hidden', userObj.role !== 'mahasiswa');
    document.getElementById('portal-dpl').classList.toggle('hidden', userObj.role !== 'dpl');

    document.getElementById('sidebar-user-name').textContent = userObj.username;
    document.getElementById('sidebar-user-role').textContent = userObj.role === 'dpl' ? 'DPL Kelompok 2' : `${userObj.fakultas} • ${userObj.nim || 'NIM belum diimpor'}`;
    document.getElementById('sidebar-role-badge').textContent = userObj.role === 'dpl' ? 'DPL' : 'Mahasiswa';

    const items = NAV_CONFIG[userObj.role];
    document.getElementById('sidebar-nav').innerHTML = items.map(it => `
      <button type="button" class="nav-item" data-nav="${it.id}">
        <i data-lucide="${it.icon}" width="18" height="18"></i>
        <span>${it.label}</span>
      </button>`).join('');
    document.getElementById('bottom-nav').innerHTML = items.map(it => `
      <button type="button" class="bottom-nav-btn" data-nav="${it.id}">
        <i data-lucide="${it.icon}" width="20" height="20"></i>
        <span>${it.label}</span>
      </button>`).join('');

    document.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => switchView(btn.dataset.nav));
    });

    const opts = options || {};
    const targetView = (opts.restoreView && items.some(it => it.id === opts.restoreView)) ? opts.restoreView : items[0].id;
    try {
      localStorage.setItem(LS_KEYS.SESSION, JSON.stringify({
        user: userObj,
        lastView: targetView,
        expiresAt: Date.now() + (8 * 60 * 60 * 1000) // TTL 8 jam (PRD SESSION_TTL_MINUTES = 480)
      }));
    } catch (_) {}
    renderCurrentPortal();
    switchView(targetView);
    if (!opts.silent) {
      showToast(`Masuk sebagai ${userObj.role.toUpperCase()} (${userObj.username})`);
    }
  }

  function logout() {
    try { localStorage.removeItem(LS_KEYS.SESSION); } catch (_) {}
    currentUser = null;
    currentView = null;
    document.getElementById('app-shell').classList.add('hidden');
    document.getElementById('portal-mahasiswa').classList.add('hidden');
    document.getElementById('portal-dpl').classList.add('hidden');
    document.getElementById('view-login').classList.remove('hidden');
    document.getElementById('login-form').reset();
    showToast('Sesi berakhir. Anda telah keluar.');
  }

  // ==========================================================================
  // 9. EKSPOR LAPORAN XLSX (SheetJS) & PDF (PRINT A4)
  // ==========================================================================
  function exportK3ToXlsx() {
    if (!window.XLSX) { showToast('Library XLSX sedang dimuat...'); return; }
    const wb = XLSX.utils.book_new();
    const k3Rows = store.students.map(m => {
      const r = calcK3ForStudent(m);
      return {
        Nama_Mahasiswa: m.username,
        Fakultas: m.fakultas,
        NIM: m.nim || '-',
        Program_Primary: m.primaryId,
        Program_Secondary: m.secondaryId || '-',
        Kontribusi_Flagship_U: m.flagship,
        A_Keterlaksanaan: Number(r.A.toFixed(2)),
        B_Capaian_Indikator: Number(r.B.toFixed(2)),
        C_Flagship: Number(r.C.toFixed(2)),
        Skor_K3: Number(r.score.toFixed(2)),
        Status_Pengesahan: r.status
      };
    });
    const wsK3 = XLSX.utils.json_to_sheet(k3Rows);
    XLSX.utils.book_append_sheet(wb, wsK3, 'Nilai_K3_Desa_Mancon');

    const prokRows = store.programs.map(p => ({
      Kode: p.id, Jenis: p.jenis, Nama_Program: p.nama, PJ: p.pjNama,
      Lokasi: p.lokasi, Waktu: p.waktu, Biaya: p.biaya,
      Keterlaksanaan: store.executions[p.id]?.status || '-',
      Capaian_Persen: Math.round(avgProgramAchievement(p.id) * 100) + '%'
    }));
    const wsProk = XLSX.utils.json_to_sheet(prokRows);
    XLSX.utils.book_append_sheet(wb, wsProk, 'Monitoring_20_Proker');

    XLSX.writeFile(wb, 'Laporan_MK2B_DESK_Desa_Mancon.xlsx');
    addAudit('EXPORT_XLSX', 'DPL mengekspor laporan K3 & 20 Program Kerja ke XLSX');
    showToast('File Excel Laporan_MK2B_DESK_Desa_Mancon.xlsx berhasil diunduh.');
  }

  // ==========================================================================
  // 10. EVENT BINDINGS
  // ==========================================================================
  document.addEventListener('DOMContentLoaded', () => {
    // Theme
    const savedTheme = localStorage.getItem(LS_KEYS.THEME) || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    document.getElementById('btn-theme-toggle').addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem(LS_KEYS.THEME, next);
    });

    // Populate Dusun dropdown
    const dusunSel = document.getElementById('survei-dusun');
    if (dusunSel) {
      dusunSel.innerHTML = '<option value="">Pilih dusun...</option>' +
        store.dusun.map(d => `<option value="${esc(d.nama)}">${esc(d.nama)}</option>`).join('');
    }

    // Load saved connector config into inputs
    const conn = loadConnConfig();
    const fcInput = document.getElementById('cfg-firebase-json');
    const gasInput = document.getElementById('cfg-gas-url');
    if (fcInput && conn.firebaseConfig?.apiKey) fcInput.value = JSON.stringify(conn.firebaseConfig, null, 2);
    if (gasInput && conn.gasBridgeUrl) gasInput.value = conn.gasBridgeUrl;

    initFirebaseIfConfigured();

    // Pulihkan sesi login jika belum kedaluwarsa (anti logout saat refresh)
    try {
      const rawSess = localStorage.getItem(LS_KEYS.SESSION);
      if (rawSess) {
        const sess = JSON.parse(rawSess);
        if (sess && sess.user && sess.expiresAt && Date.now() < sess.expiresAt) {
          enterPortal(sess.user, { restoreView: sess.lastView, silent: true });
        } else {
          localStorage.removeItem(LS_KEYS.SESSION);
        }
      }
    } catch (_) {}

    // Login Form
    document.getElementById('login-form').addEventListener('submit', e => {
      e.preventDefault();
      const u = document.getElementById('input-username').value.trim();
      const p = document.getElementById('input-password').value.trim();
      const errBox = document.getElementById('login-error');
      errBox.classList.add('hidden');

      if (u.toLowerCase() === 'rengga' && p === '12345678') {
        enterPortal({ id: 'DPL-01', username: 'Rengga Yudha Santoso', role: 'dpl' });
        return;
      }
      const norm = s => String(s || '').toLowerCase().replace(/['`’]/g, '').replace(/\s+/g, ' ').trim();
      const nu = norm(u);
      const mhs = store.students.find(s =>
        norm(s.username) === nu ||
        (Array.isArray(s.aliases) && s.aliases.some(a => norm(a) === nu))
      );
      if (mhs && String(mhs.nim).trim() === p) {
        enterPortal({ ...mhs, role: 'mahasiswa' });
        return;
      }
      errBox.classList.remove('hidden'); // Pesan generik tanpa membocorkan eksistensi username
    });

    const btnDemoMhs = document.getElementById('btn-demo-mahasiswa');
    const btnDemoDpl = document.getElementById('btn-demo-dpl');
    if (btnDemoMhs) btnDemoMhs.addEventListener('click', () => enterPortal({ ...store.students[12], role: 'mahasiswa' }));
    if (btnDemoDpl) btnDemoDpl.addEventListener('click', () => enterPortal({ id: 'DPL-01', username: 'Rengga Yudha Santoso', role: 'dpl' }));
    document.getElementById('btn-logout-desktop').addEventListener('click', logout);
    document.getElementById('btn-logout-mobile').addEventListener('click', logout);

    // Subtabs
    document.querySelectorAll('.subtabs').forEach(group => {
      group.querySelectorAll('.subtab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const parent = group.parentElement;
          group.querySelectorAll('.subtab-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          parent.querySelectorAll('.subtab-panel').forEach(p => {
            p.classList.toggle('hidden', p.dataset.subtabPanel !== btn.dataset.subtab);
          });
        });
      });
    });

    // Quick jumps
    document.querySelectorAll('[data-jump]').forEach(btn => {
      btn.addEventListener('click', () => switchView(btn.dataset.jump));
    });

    // Mahasiswa: Submit Survei
    document.getElementById('form-input-survei').addEventListener('submit', e => {
      e.preventDefault();
      const newSrv = {
        id: 'SRV-' + String(store.surveys.length + 1).padStart(2, '0'),
        masalah: document.getElementById('survei-deskripsi').value.trim(),
        potensi: document.getElementById('survei-potensi').value.trim(),
        dusun: document.getElementById('survei-dusun').value,
        sumber: document.getElementById('survei-metode').value.trim(),
        gate: document.getElementById('survei-gate').value,
        status: 'Pending',
        ip: calcPriorityIP(4, 4, 3, 4, 4),
        adjudication: 'Menunggu Verifikasi DPL',
        createdBy: currentUser.id
      };
      store.surveys.unshift(newSrv);
      saveStore(store);
      syncDocToFirebase('surveys', newSrv.id, newSrv);
      addAudit('CREATE_SURVEY', `Temuan ${newSrv.id} di ${newSrv.dusun}`);
      e.target.reset();
      renderCurrentPortal();
      showToast('Temuan survei tersimpan & masuk antrean verifikasi DPL.');
    });

    // Mahasiswa: Save Keterlaksanaan (Event Delegation)
    document.addEventListener('click', e => {
      const btn = e.target.closest('.btn-save-exec');
      if (btn) {
        const pid = btn.dataset.prog;
        const sel = document.querySelector(`.mhs-exec-select[data-prog="${pid}"]`);
        const val = sel ? (sel.value || null) : null;
        store.executions[pid] = { programId: pid, status: val, updatedAt: new Date().toISOString().slice(0, 10), updatedBy: currentUser.id };
        saveStore(store);
        syncDocToFirebase('program_execution', pid, store.executions[pid]);
        addAudit('UPDATE_EXECUTION', `Keterlaksanaan ${pid} = ${val || 'kosong'}`);
        showToast(`Status keterlaksanaan ${pid} diperbarui.`);
      }

      const vBtn = e.target.closest('.btn-verify-survey');
      if (vBtn && currentUser?.role === 'dpl') {
        const srv = store.surveys.find(s => s.id === vBtn.dataset.id);
        if (srv) {
          srv.status = vBtn.dataset.status;
          srv.adjudication = srv.status === 'Verified' ? 'Lolos Verifikasi DPL' : 'Dikembalikan ke Mahasiswa';
          saveStore(store);
          syncDocToFirebase('surveys', srv.id, srv);
          addAudit('VERIFY_SURVEY', `${srv.id} -> ${srv.status}`);
          renderCurrentPortal();
          showToast(`Temuan ${srv.id} diubah menjadi ${srv.status}.`);
        }
      }

      const lBtn = e.target.closest('.btn-approve-leave');
      if (lBtn && currentUser?.role === 'dpl') {
        const lv = store.leaves.find(x => x.id === lBtn.dataset.id);
        if (lv) {
          lv.status = lBtn.dataset.status;
          saveStore(store);
          syncDocToFirebase('attendance_leaves', lv.id, lv);
          addAudit('APPROVE_LEAVE', `Izin ${lv.userName} -> ${lv.status} (tanpa penalti K3)`);
          renderCurrentPortal();
          showToast(`Pengajuan izin ${lv.userName}: ${lv.status}.`);
        }
      }
    });

    // Mahasiswa: Submit Capaian Indikator
    document.getElementById('form-capaian-indikator').addEventListener('submit', e => {
      e.preventDefault();
      const key = document.getElementById('cap-indikator').value;
      const ach = store.achievements[key];
      if (!ach) return;
      ach.realisasi = Number(document.getElementById('cap-realisasi').value);
      ach.evidenceId = document.getElementById('cap-bukti').value;
      ach.tindakLanjut = document.getElementById('cap-catatan').value.trim();
      saveStore(store);
      syncDocToFirebase('program_achievements', key, ach);
      addAudit('UPDATE_ACHIEVEMENT', `Capaian ${key}: realisasi=${ach.realisasi}, bukti=${ach.evidenceId || 'kosong'}`);
      renderCurrentPortal();
      const st = indicatorStatusLabel(ach);
      showToast(`Capaian disimpan (${st.text}).`);
    });

    // Mahasiswa: Submit Logbook
    document.getElementById('form-logbook-harian').addEventListener('submit', e => {
      e.preventDefault();
      const item = {
        id: 'LOG-' + String(Date.now()).slice(-5),
        userId: currentUser.id,
        userName: currentUser.username,
        tanggal: document.getElementById('log-tanggal').value,
        programId: document.getElementById('log-proker').value || null,
        aktivitas: document.getElementById('log-aktivitas').value.trim(),
        refleksi: document.getElementById('log-refleksi').value.trim(),
        status: 'Tercatat'
      };
      store.logbooks.unshift(item);
      saveStore(store);
      syncDocToFirebase('logbooks', item.id, item);
      e.target.reset();
      renderCurrentPortal();
      showToast('Logbook harian tersimpan secara instan.');
    });

    // Mahasiswa: Submit Izin
    document.getElementById('form-pengajuan-izin').addEventListener('submit', e => {
      e.preventDefault();
      const lv = {
        id: 'IZN-' + String(Date.now()).slice(-5),
        userId: currentUser.id,
        userName: currentUser.username,
        tanggal: document.getElementById('izin-tanggal').value,
        tipe: 'izin',
        coverage: document.getElementById('izin-coverage').value.trim(),
        alasan: document.getElementById('izin-alasan').value.trim(),
        status: 'Pending'
      };
      store.leaves.unshift(lv);
      saveStore(store);
      syncDocToFirebase('attendance_leaves', lv.id, lv);
      e.target.reset();
      showToast('Pengajuan izin terkirim privat ke DPL.');
    });

    // Mahasiswa: Upload Bukti ke Google Drive Privat via GAS Micro-Bridge
    document.getElementById('form-upload-evidence').addEventListener('submit', async e => {
      e.preventDefault();
      const fileInput = document.getElementById('ev-file');
      const file = fileInput.files[0];
      if (!file) { showToast('Pilih berkas bukti terlebih dahulu.'); return; }

      const progId = document.getElementById('ev-program').value;
      const btn = document.getElementById('btn-upload-ev');
      btn.disabled = true;

      const reader = new FileReader();
      reader.onload = async () => {
        const base64 = String(reader.result).split(',')[1] || '';
        const conn = loadConnConfig();
        let evRecord = {
          id: 'EV-' + String(Date.now()).slice(-4),
          fileName: file.name,
          programId: progId,
          uploadedBy: currentUser.id,
          visibility: 'PRIVATE',
          status: 'Pending',
          driveUrl: ''
        };

        if (conn.gasBridgeUrl) {
          const res = await callGasBridge({
            action: 'uploadEvidence',
            fileName: file.name,
            mimeType: file.type,
            base64Data: base64
          });
          if (!res.ok) {
            showToast('Gagal unggah ke Drive: ' + res.error);
            btn.disabled = false;
            return;
          }
          evRecord.driveUrl = res.driveUrl;
          evRecord.driveFileId = res.fileId;
        }

        store.evidences.unshift(evRecord);
        saveStore(store);
        syncDocToFirebase('evidence_files', evRecord.id, evRecord);
        renderCurrentPortal();
        e.target.reset();
        btn.disabled = false;
        showToast(conn.gasBridgeUrl ? 'Bukti tersimpan di Google Drive Privat!' : 'Bukti dicatat di Mode Demo (sambungkan GAS Bridge untuk simpan ke Drive).');
      };
      reader.readAsDataURL(file);
    });

    // DPL: Simpan Konfigurasi K3 LPPM
    document.getElementById('form-config-k3').addEventListener('submit', e => {
      e.preventDefault();
      store.k3Config.lppmRef = document.getElementById('cfg-lppm-ref').value.trim();
      store.k3Config.status = document.getElementById('cfg-k3-status').value;
      saveStore(store);
      syncDocToFirebase('k3_config', 'active', store.k3Config);
      addAudit('UPDATE_K3_CONFIG', `Status=${store.k3Config.status}, Ref=${store.k3Config.lppmRef || '-'}`);
      renderCurrentPortal();
      showToast('Konfigurasi pengesahan K3 LPPM diperbarui.');
    });

    // DPL: Import Roster NIM Mahasiswa
    document.getElementById('form-import-nim').addEventListener('submit', e => {
      e.preventDefault();
      const lines = document.getElementById('roster-nim-input').value.trim().split('\n');
      let updated = 0;
      lines.forEach(line => {
        const [nama, nim] = line.split(/[,;\t]/).map(s => (s || '').trim());
        if (!nama || !nim) return;
        const m = store.students.find(s => s.username.toLowerCase() === nama.toLowerCase());
        if (m) {
          m.nim = nim;
          updated++;
          syncDocToFirebase('users', m.id, { ...m, role: 'mahasiswa', active: true });
        }
      });
      saveStore(store);
      addAudit('IMPORT_ROSTER_NIM', `${updated} NIM mahasiswa diperbarui dari roster resmi`);
      showToast(`${updated} NIM mahasiswa berhasil diperbarui.`);
      e.target.reset();
    });

    // DPL: Simpan Konektor Firebase & GAS Micro-Bridge (In-App Emergency Connector)
    document.getElementById('form-connector').addEventListener('submit', e => {
      e.preventDefault();
      try {
        const rawJson = document.getElementById('cfg-firebase-json').value.trim();
        const firebaseConfig = rawJson ? JSON.parse(rawJson) : DEFAULT_FIREBASE_CONFIG;
        const gasBridgeUrl = document.getElementById('cfg-gas-url').value.trim();
        localStorage.setItem(LS_KEYS.CONFIG, JSON.stringify({ firebaseConfig, gasBridgeUrl }));
        const connected = initFirebaseIfConfigured();
        showToast(connected ? 'Terhubung ke LIVE FIREBASE!' : 'Konfigurasi tersimpan (Mode Demo aktif).');
      } catch (err) {
        showToast('Format JSON firebaseConfig tidak valid: ' + err.message);
      }
    });

    document.getElementById('btn-auto-setup-db').addEventListener('click', autoSetupDatabase);

    // DPL: Backup 1 Klik ke Google Sheets (6 Tab Lengkap di Drive Privat)
    const btnBackupSheets = document.getElementById('btn-backup-sheets');
    if (btnBackupSheets) {
      btnBackupSheets.addEventListener('click', async () => {
        const resBox = document.getElementById('backup-sheet-result');
        btnBackupSheets.disabled = true;
        showToast('Mengirim backup 6 tab ke Google Sheets...');

        const tabs = [
          {
            name: '1_Nilai_K3',
            headers: ['ID', 'Nama Mahasiswa', 'Prodi', 'Fakultas', 'NIM', 'Proker Primary', 'Proker Secondary', 'Flagship U', 'A (Eksekusi)', 'B (Capaian)', 'C (Flagship)', 'Skor K3', 'Status'],
            rows: store.students.map(m => {
              const r = calcK3ForStudent(m);
              return [m.id, m.username, m.prodi || '-', m.fakultas, m.nim || '-', m.primaryId, m.secondaryId || '-', m.flagship, Number(r.A.toFixed(2)), Number(r.B.toFixed(2)), Number(r.C.toFixed(2)), Number(r.score.toFixed(2)), r.status];
            })
          },
          {
            name: '2_20_Proker',
            headers: ['Kode', 'Jenis', 'Nama Program', 'Penanggung Jawab', 'Lokasi', 'Waktu', 'Biaya', 'Keterlaksanaan', 'Capaian (%)'],
            rows: store.programs.map(p => [p.id, p.jenis, p.nama, p.pjNama, p.lokasi, p.waktu, p.biaya, store.executions[p.id]?.status || '-', Math.round(avgProgramAchievement(p.id) * 100) + '%'])
          },
          {
            name: '3_Capaian_Indikator',
            headers: ['ID Indikator', 'Program', 'Slot', 'Indikator', 'Baseline', 'Target', 'Realisasi', 'ID Bukti', 'Status', 'Catatan'],
            rows: Object.values(store.achievements).map(a => [a.id, a.programId, a.slot, a.nama, a.baseline ?? '', a.target ?? '', a.realisasi ?? '', a.evidenceId || '-', indicatorStatusLabel(a).text, a.tindakLanjut || '-'])
          },
          {
            name: '4_Logbook_Harian',
            headers: ['ID', 'Tanggal', 'Mahasiswa', 'Program', 'Uraian Aktivitas', 'Refleksi', 'Status'],
            rows: store.logbooks.map(l => [l.id, l.tanggal, l.userName || l.userId, l.programId || 'Umum', l.aktivitas, l.refleksi || '-', l.status])
          },
          {
            name: '5_Survei_Prioritas',
            headers: ['ID', 'Permasalahan', 'Potensi', 'Dusun', 'Sumber', 'Evidence Gate', 'Skor IP', 'Status', 'Adjudikasi DPL'],
            rows: store.surveys.map(s => [s.id, s.masalah, s.potensi || '-', s.dusun, s.sumber, s.gate, s.ip, s.status, s.adjudication])
          },
          {
            name: '6_Izin_dan_Audit',
            headers: ['Kategori', 'Waktu/Tanggal', 'Aktor/Mahasiswa', 'Status/Aksi', 'Detail/Alasan'],
            rows: [
              ...store.leaves.map(l => ['IZIN', l.tanggal, l.userName, l.status, `Coverage: ${l.coverage} | Alasan: ${l.alasan}`]),
              ...store.auditLogs.map(a => ['AUDIT', a.timestamp, a.actor, a.action, a.detail])
            ]
          }
        ];

        try {
          const res = await callGasBridge({ action: 'backupToSheet', tabs });
          if (res.ok) {
            addAudit('BACKUP_TO_SHEETS', `Backup 6 tab berhasil ke ${res.spreadsheetName}`);
            if (resBox) {
              resBox.classList.remove('hidden');
              resBox.innerHTML = `<i data-lucide="check-circle" width="16" height="16"></i><span><strong>Backup Berhasil!</strong> File <strong>${esc(res.spreadsheetName)}</strong> diperbarui. <a href="${esc(res.spreadsheetUrl)}" target="_blank" rel="noopener" style="color:inherit;font-weight:700;text-decoration:underline;">Buka Google Sheets</a></span>`;
              renderIcons();
            }
            showToast('Backup 6 tab ke Google Sheets berhasil!');
          } else {
            showToast('Gagal backup: ' + (res.error || 'Cek deploy Kode.gs'));
          }
        } catch (err) {
          showToast('Gagal menghubungi GAS Micro-Bridge: ' + err.message);
        } finally {
          btnBackupSheets.disabled = false;
        }
      });
    }
    document.getElementById('btn-export-xlsx').addEventListener('click', exportK3ToXlsx);
    document.getElementById('btn-export-pdf').addEventListener('click', () => window.print());
    document.getElementById('btn-mhs-export-pdf').addEventListener('click', () => window.print());

    // DPL: Sintesis Narasi AI Selektif (via GAS Micro-Bridge — Bebas PII & Non-K3)
    document.getElementById('btn-run-ai-synthesis').addEventListener('click', async () => {
      const box = document.getElementById('ai-result-box');
      box.classList.remove('hidden');
      box.innerHTML = 'Memproses sintesis narasi statistik via Gemini 2.5 Flash...';

      const summaryPayload = {
        project: 'KKN Berdampak 2026/2027 Kelompok 2 Desa Mancon',
        totalPrograms: store.programs.length,
        verifiedSurveys: store.surveys.filter(s => s.status === 'Verified').length,
        executedPrograms: Object.values(store.executions).filter(x => x.status === 'T' || x.status === 'S').length,
        sourceIds: store.surveys.map(s => s.id)
      };

      const res = await callGasBridge({ action: 'aiSynthesis', summary: summaryPayload });
      if (!res.ok) {
        box.innerHTML = `<strong>Mode Advisory Offline:</strong> ${esc(res.error)}<br><em>(Ringkasan deterministik tetap berjalan 100% tanpa bergantung pada AI.)</em>`;
        return;
      }
      const a = res.analysis || {};
      box.innerHTML = `
        <h4>Sintesis Narasi AI (${esc(res.provider)} ${res.fromCache ? '• Cache 6 Jam' : ''})</h4>
        <p>${esc(a.summary_narrative || '')}</p>
        <strong>Rekomendasi:</strong><ul>${(a.recommendations || []).map(r => `<li>${esc(r)}</li>`).join('')}</ul>
        <p style="font-size:12px;color:var(--text-muted);"><strong>Validasi Manusia:</strong> ${esc(a.human_validation_required || 'Wajib diverifikasi DPL.')} • <strong>Review Groq:</strong> ${esc(res.reviewerNote)}</p>`;
      addAudit('RUN_AI_SYNTHESIS', 'Sintesis narasi advisory selesai (non-K3)');
    });

    renderIcons();
  });
})();

/* ============================================================================
   PWA REGISTRATION & ADD-TO-HOME-SCREEN PROMPT (GITHUB PAGES READY)
   ============================================================================ */
(function initPwaSupport() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(err => {
        console.warn('Service Worker gagal terdaftar:', err);
      });
    });
  }

  let deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferredPrompt = event;
    const btnInstall = document.getElementById('btnInstall');
    if (btnInstall) btnInstall.classList.remove('hidden');
  });

  document.addEventListener('click', async event => {
    const btnInstall = event.target.closest('#btnInstall');
    if (!btnInstall || !deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      btnInstall.classList.add('hidden');
    }
    deferredPrompt = null;
  });

  window.addEventListener('appinstalled', () => {
    const btnInstall = document.getElementById('btnInstall');
    if (btnInstall) btnInstall.classList.add('hidden');
    deferredPrompt = null;
  });
})();
