import React, { useState } from 'react';
import { 
  BookOpen, ChevronDown, ChevronUp, Lightbulb, 
  Calculator, BrainCircuit, Users, Dice5,
  Award, ArrowRight, AlertTriangle, CheckCircle2, Info,
  FileText, Download, Printer, Eye, EyeOff, Home, Sparkles
} from 'lucide-react';

// --- KOMPONEN BANTUAN TUTOR (UI) ---
const TutorNote = ({ title, type, children }) => {
  const styles = {
    warning: "bg-red-50 border-red-200 text-red-800",
    tip: "bg-emerald-50 border-emerald-200 text-emerald-800",
    info: "bg-blue-50 border-blue-200 text-blue-800"
  };
  
  const icons = {
    warning: <AlertTriangle size={20} className="text-red-500 flex-shrink-0" />,
    tip: <CheckCircle2 size={20} className="text-emerald-500 flex-shrink-0" />,
    info: <Info size={20} className="text-blue-500 flex-shrink-0" />
  };

  return (
    <div className={`p-3 md:p-4 my-3 rounded-lg border ${styles[type]} flex gap-3 items-start print:hidden`}>
      <div className="mt-0.5">{icons[type]}</div>
      <div className="min-w-0">
        <h4 className="font-bold mb-1 text-sm md:text-base">{title}</h4>
        <div className="text-xs md:text-sm space-y-1 break-words">{children}</div>
      </div>
    </div>
  );
};

// --- DATA MASTERCLASS (7 TOPICS: Cover + 5 Materi + 1 Latihan) ---
const topicsData = [
  {
    id: 'cover',
    title: 'Beranda Utama',
    icon: <Home size={22} />,
    isCover: true
  },
  {
    id: 'dasar',
    title: '1. Aturan Pencacahan Dasar',
    icon: <Calculator size={22} />,
    theory: (
      <div className="space-y-4 text-gray-700">
        <p className="text-base md:text-lg">Selamat datang di kelas Olimpiade! Sebelum masuk ke rumus-rumus rumit, senjata utama kita adalah <strong>Aturan Pencacahan Dasar</strong> (Aturan Penjumlahan & Perkalian). Jangan remehkan ini, 60% soal kombinatorika SMP bisa diselesaikan murni pakai logika dasar ini!</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
          <div className="bg-white p-4 rounded-xl border-2 border-indigo-100 shadow-sm">
            <h4 className="font-bold text-indigo-700 text-base md:text-lg border-b border-indigo-100 pb-2 mb-2">Aturan Penjumlahan (+)</h4>
            <p className="text-sm">Dipakai untuk kejadian yang <strong>SALING LEPAS</strong> (tidak bisa terjadi bersamaan).<br/>🔑 <strong>Kata Kunci: "ATAU"</strong>.</p>
          </div>
          <div className="bg-white p-4 rounded-xl border-2 border-pink-100 shadow-sm">
            <h4 className="font-bold text-pink-700 text-base md:text-lg border-b border-pink-100 pb-2 mb-2">Aturan Perkalian (×)</h4>
            <p className="text-sm">Dipakai untuk kejadian yang terjadi <strong>BERURUTAN / BERSAMAAN</strong>.<br/>🔑 <strong>Kata Kunci: "DAN" / "LALU"</strong>.</p>
          </div>
        </div>

        <TutorNote type="tip" title="TIPS TUTOR: Kapan dipakai & kapan TIDAK dipakai?">
          <ul className="list-disc pl-4 md:pl-5">
            <li><strong>Gunakan:</strong> Saat membuat bilangan, rute jalan, memilih pakaian, sandi/password.</li>
            <li><strong>JANGAN gunakan (Gunakan manual/kuli):</strong> Jika syaratnya terlalu aneh atau jumlah kasusnya sedikit (misal: "susun angka genap tapi tidak boleh ada angka 3 bersebelahan"). Mending didata manual (diagram pohon) biar tidak salah hitung!</li>
          </ul>
        </TutorNote>

        <TutorNote type="warning" title="HATI-HATI (Jebakan Umum)!">
          <ul className="list-disc pl-4 md:pl-5">
            <li><strong>Angka 0 di depan:</strong> Saat menyusun bilangan ratusan/ribuan, angka 0 TIDAK BOLEH ditaruh di depan (012 bukan ratusan, tapi puluhan). <strong>Selalu isi kotak digit pertama lebih dulu!</strong></li>
            <li><strong>Syarat Ganda:</strong> Jika soal minta "Bilangan Genap" dan "Angka beda", <strong>isi kotak satuan dulu</strong>, baru kotak ribuan/ratusan.</li>
          </ul>
        </TutorNote>
      </div>
    ),
    problems: [
      {
        q: "Budi memiliki 4 kemeja, 3 kaos, dan 5 celana panjang. Jika ia ingin pergi ke acara menggunakan atasan (kemeja ATAU kaos) dan bawahan (celana panjang), berapa banyak kombinasi pakaian Budi?",
        a: "Langkah 1: Pilih Atasan (Aturan Penjumlahan)\nBudi bisa memakai Kemeja ATAU Kaos. (Tidak mungkin dipakai dobel).\nTotal Atasan = 4 + 3 = 7 pilihan.\n\nLangkah 2: Pilih Setelan (Aturan Perkalian)\nBudi memakai Atasan DAN Bawahan.\nTotal Kombinasi = (Total Atasan) × (Total Bawahan) = 7 × 5 = 35 cara."
      },
      {
        q: "Terdapat 4 jalan dari Kota A ke B, dan 3 jalan dari Kota B ke C. Berapa banyak rute berbeda dari Kota A ke C melewati B, dan KEMBALI lagi ke A melewati B TANPA melewati jalan yang sama saat pergi?",
        a: "Ini adalah kejadian berurutan (Pergi LALU Pulang), gunakan aturan perkalian.\n\nPerjalanan Pergi (A -> B -> C):\n- A ke B = 4 jalan\n- B ke C = 3 jalan\n\nPerjalanan Pulang (C -> B -> A) SYARAT: jalan berkurang 1 karena tidak boleh dilewati lagi:\n- C ke B = 3 - 1 = 2 jalan tersisa\n- B ke A = 4 - 1 = 3 jalan tersisa\n\nTotal Rute Keseluruhan = 4 × 3 × 2 × 3 = 72 cara."
      },
      {
        q: "Dari angka 1, 2, 3, 4, 5, 6 akan dibentuk bilangan RATUSAN GENAP tanpa angka berulang. Ada berapa bilangan yang bisa dibuat?",
        a: "Tips: Buat 3 kotak [Ratusan] [Puluhan] [Satuan].\nSyaratnya: Genap (ditentukan digit belakang) & Tidak Berulang.\nSELALU kerjakan dari yang bersyarat paling ketat dulu!\n\n1. Kotak Satuan (Genap): Harus diisi 2, 4, atau 6.\n=> Ada 3 pilihan.\n\n2. Kotak Ratusan:\nTotal ada 6 angka. 1 angka sudah dipakai di satuan. Tersisa 6 - 1 = 5 pilihan.\n\n3. Kotak Puluhan:\nTotal 6 angka. 2 angka sudah dipakai (di satuan dan ratusan). Tersisa 6 - 2 = 4 pilihan.\n\nTotal = Ratusan × Puluhan × Satuan = 5 × 4 × 3 = 60 bilangan."
      },
      {
        q: "Berapa banyak bilangan bulat positif kurang dari 1000 yang bisa dibentuk dari angka 0, 1, 2, 3, 4 jika angka BOLEH berulang?",
        a: "Bilangan kurang dari 1000 berarti bisa berupa bilangan 1 digit (satuan), 2 digit (puluhan), atau 3 digit (ratusan).\n\nKasus 1: Bilangan 1 digit\nDari angka {0,1,2,3,4}, bilangan bulat positif 1 digit ada 4 (yaitu 1, 2, 3, 4).\n=> 4 bilangan\n\nKasus 2: Bilangan 2 digit [Puluhan] [Satuan]\n- Puluhan tidak boleh 0. Pilihan: 1, 2, 3, 4 => 4 pilihan.\n- Satuan boleh 0 dan boleh berulang => 5 pilihan.\n=> 4 × 5 = 20 bilangan.\n\nKasus 3: Bilangan 3 digit [Ratusan] [Puluhan] [Satuan]\n- Ratusan tidak boleh 0 => 4 pilihan.\n- Puluhan boleh 0 => 5 pilihan.\n- Satuan boleh 0 => 5 pilihan.\n=> 4 × 5 × 5 = 100 bilangan.\n\nTotal Keseluruhan (Aturan Penjumlahan) = 4 + 20 + 100 = 124 bilangan."
      },
      {
        q: "Berapa banyak faktor positif dari 360?",
        a: "Trik Olimpiade: Gunakan Faktorisasi Prima!\n\nLangkah 1: Faktorisasi 360\n360 = 36 × 10 = (2² × 3²) × (2 × 5) = 2³ × 3² × 5¹\n\nLangkah 2: Menghitung pembagi (faktor)\nSetiap faktor dari 360 pasti berbentuk 2^a × 3^b × 5^c.\nBerapa banyak pilihan untuk pangkatnya?\n- Untuk 'a' (pangkat 2): bisa 0, 1, 2, 3 => (3 + 1) = 4 pilihan.\n- Untuk 'b' (pangkat 3): bisa 0, 1, 2 => (2 + 1) = 3 pilihan.\n- Untuk 'c' (pangkat 5): bisa 0, 1 => (1 + 1) = 2 pilihan.\n\nTotal faktor = Kalikan semua pilihan pangkat yang sudah ditambah 1\nTotal = 4 × 3 × 2 = 24 faktor."
      },
      {
        q: "Plat nomor polisi suatu daerah terdiri atas 1 huruf di depan, 4 angka di tengah, dan 2 huruf di belakang (Contoh: B 1234 XY). Jika angka pertama tidak boleh 0, berapa banyak plat nomor yang bisa dibuat?",
        a: "Kita susun bagian per bagian. Total huruf alfabet = 26. Total angka (0-9) = 10.\n\n[Huruf 1] [Angka 1] [Angka 2] [Angka 3] [Angka 4] [Huruf 2] [Huruf 3]\n\nKarena tidak ada syarat 'huruf/angka beda', maka boleh berulang.\n- Huruf 1: 26 pilihan\n- Angka 1: 9 pilihan (karena tidak boleh 0)\n- Angka 2: 10 pilihan\n- Angka 3: 10 pilihan\n- Angka 4: 10 pilihan\n- Huruf 2: 26 pilihan\n- Huruf 3: 26 pilihan\n\nTotal plat = 26 × 9 × 10 × 10 × 10 × 26 × 26 = 9 × 10³ × 26³ plat nomor."
      },
      {
        q: "Terdapat 5 cat warna berbeda. Kita ingin mewarnai peta yang terdiri dari 4 wilayah: A, B, C, D. Wilayah A bersebelahan dengan B, C, dan D. Wilayah B, C, D saling terpisah. Jika wilayah yang bersebelahan tidak boleh berwarna sama, berapa banyak cara mewarnai peta?",
        a: "Aturan prioritas: Warnai wilayah yang bersebelahan dengan paling banyak wilayah lain terlebih dahulu!\nDi sini, A bersebelahan dengan semuanya. Warnai A dulu.\n\n- Wilayah A: 5 pilihan warna.\n- Wilayah B: 4 pilihan (semua boleh kecuali warna A).\n- Wilayah C: 4 pilihan (semua boleh kecuali warna A. Boleh sama dengan B karena tidak bersebelahan).\n- Wilayah D: 4 pilihan (semua boleh kecuali warna A).\n\nTotal cara = 5 × 4 × 4 × 4 = 320 cara."
      },
      {
        q: "Sebuah dadu bersisi enam dan sebuah koin dilempar bersamaan. Dari titik sampel yang muncul, berapa banyak yang menampilkan angka pada koin ATAU mata dadu genap?",
        a: "Ini menggunakan Prinsip Inklusi-Eksklusi (Himpunan Dasar).\n\nTotal kejadian koin (Angka/Gambar) = 2. Total dadu = 6.\nTotal ruang sampel = 2 × 6 = 12.\n\nSyarat: Muncul 'Angka' (A) ATAU 'Dadu Genap' (G).\nBanyak(A atau G) = Banyak(A) + Banyak(G) - Banyak(A dan G)\n\n- Banyak(A): (A,1), (A,2), (A,3), (A,4), (A,5), (A,6) => 6 kejadian.\n- Banyak(G): (A,2), (G,2), (A,4), (G,4), (A,6), (G,6) => 6 kejadian.\n- Banyak(A dan G): (A,2), (A,4), (A,6) => 3 kejadian (irisan).\n\nBanyak(A atau G) = 6 + 6 - 3 = 9 kejadian.\n\n(Bisa juga didata kuli: (A,1),(A,2),(A,3),(A,4),(A,5),(A,6),(G,2),(G,4),(G,6) = 9 cara)."
      },
      {
        q: "Sandi (password) sebuah email terdiri dari 4 karakter. Karakter pertama harus huruf vokal, dan 3 karakter berikutnya bebas bisa huruf apa saja atau angka (0-9). Boleh berulang. Berapa banyak sandi yang mungkin?",
        a: "Vokal = {A, E, I, O, U} => 5 pilihan.\nHuruf alfabet total = 26.\nAngka (0-9) total = 10.\nKarakter bebas (huruf/angka) = 26 + 10 = 36 pilihan.\n\nSusunan: [Vokal] [Bebas] [Bebas] [Bebas]\nPilihan: 5 × 36 × 36 × 36\nTotal sandi = 5 × 36³."
      },
      {
        q: "Berapa banyak susunan bilangan 4 digit ganjil yang nilainya LEBIH DARI 3000, dengan asumsi angka tidak boleh berulang?",
        a: "Ini soal klasik Olimpiade yang menjebak karena SYARATNYA BERPOTONGAN (angka di depan dan angka di belakang memperebutkan angka ganjil).\nKita bagi kasus berdasarkan angka depan (ribuan):\n\nKasus 1: Angka depannya Genap (Hanya angka 4, 6, 8 karena harus > 3000).\n- Ribuan: Pilih dari {4, 6, 8} => 3 pilihan.\n- Satuan: Harus ganjil {1, 3, 5, 7, 9} => 5 pilihan (karena ribuan genap, tidak ada bentrok).\n- Ratusan: Sisa 8 angka (10 - 2 yang sudah dipakai) => 8 pilihan.\n- Puluhan: Sisa 7 angka => 7 pilihan.\nBanyaknya = 3 × 8 × 7 × 5 = 840 bilangan.\n\nKasus 2: Angka depannya Ganjil (Hanya angka 3, 5, 7, 9 karena harus > 3000).\n- Ribuan: Pilih dari {3, 5, 7, 9} => 4 pilihan.\n- Satuan: Harus ganjil. Dari 5 angka ganjil total, 1 sudah dipakai jadi ribuan. Sisa => 4 pilihan.\n- Ratusan: Sisa 8 angka => 8 pilihan.\n- Puluhan: Sisa 7 angka => 7 pilihan.\nBanyaknya = 4 × 8 × 7 × 4 = 896 bilangan.\n\nTotal = 840 + 896 = 1736 bilangan."
      }
    ]
  },
  {
    id: 'permutasi',
    title: '2. Permutasi (Urutan Diperhatikan)',
    icon: <Users size={22} />,
    theory: (
      <div className="space-y-4 text-gray-700">
        <p className="text-base md:text-lg"><strong>Permutasi = Aturan Pencacahan level Mahir.</strong> Kata kuncinya: <strong>URUTAN BERPENGARUH</strong>. Artinya, kejadian (A, B) dianggap BERBEDA dengan (B, A). Contoh: Juara 1 si A dan Juara 2 si B beda nasibnya dengan Juara 1 si B dan Juara 2 si A.</p>
        
        <div className="flex flex-col gap-3 mt-3 text-sm md:text-base">
          <div className="bg-indigo-50 border-l-4 border-indigo-500 p-3 rounded-r break-words">
            <strong>Permutasi Biasa (Memilih r dari n):</strong> P(n, r) = n! / (n-r)!
          </div>
          <div className="bg-emerald-50 border-l-4 border-emerald-500 p-3 rounded-r break-words">
            <strong>Permutasi Unsur Sama (Ada unsur kembar):</strong> n! / (k₁! × k₂! × ...)
          </div>
          <div className="bg-orange-50 border-l-4 border-orange-500 p-3 rounded-r break-words">
            <strong>Permutasi Siklis (Melingkar):</strong> P = (n - 1)!
          </div>
        </div>

        <TutorNote type="tip" title="TIPS TUTOR: Kapan Pakai yang Mana?">
          <ul className="list-disc pl-4 md:pl-5">
            <li><strong>Jabatan / Posisi Berbeda:</strong> Gunakan Permutasi Biasa (Ketua, Wakil, Bendahara).</li>
            <li><strong>Susun Kata (Anagram):</strong> Pasti pakai Permutasi Unsur Sama jika ada huruf dobel.</li>
            <li><strong>Meja Bundar / Gelang:</strong> Pasti Siklis. TAPI, jika soal Gelang/Kalung yang bisa dibalik (atas-bawah), rumusnya dibagi 2: <code>(n-1)! / 2</code>.</li>
          </ul>
        </TutorNote>

        <TutorNote type="warning" title="TEKNIK BLOK / MENGIKAT (Sering keluar di Olimpiade!)">
          <p>Jika ada syarat <strong>"Harus Berdampingan/Berkelompok"</strong>, jadikan mereka 1 blok (1 unsur). Susun total bloknya, lalu kalikan dengan susunan di dalam blok itu sendiri (n!).</p>
        </TutorNote>
      </div>
    ),
    problems: [
      {
        q: "Dari 10 kandidat, akan dipilih Ketua, Wakil, dan Bendahara kelas. Berapa susunan pengurus yang bisa terjadi?",
        a: "Urutan penting (Ketua A beda dengan Ketua B). Kita pilih 3 dari 10.\n\nCara 1 (Rumus Permutasi):\nP(10, 3) = 10! / (10 - 3)! = 10! / 7! = 10 × 9 × 8 = 720.\n\nCara 2 (Aturan Pencacahan Dasar - lebih direkomendasikan):\n- Kursi Ketua: 10 pilihan\n- Kursi Wakil: 9 pilihan\n- Kursi Bendahara: 8 pilihan\nTotal = 10 × 9 × 8 = 720 susunan."
      },
      {
        q: "Berapa banyak kata (meskipun tidak bermakna) yang bisa dibentuk dari huruf-huruf pada kata 'SURABAYA'?",
        a: "Ini adalah kasus susun unsur secara keseluruhan, tapi ada unsur (huruf) yang KEMBAR. Gunakan Permutasi Unsur Sama.\n\nTotal huruf (n) = 8.\nHuruf kembar:\n- A = 3 huruf\n- Huruf lain (S, U, R, B, Y) masing-masing 1.\n\nBanyak kata = Total! / (kembar!)\n= 8! / 3!\n= (8 × 7 × 6 × 5 × 4 × 3!) / 3!\n= 8 × 7 × 6 × 5 × 4 = 6.720 kata."
      },
      {
        q: "Dalam rapat RW, 7 orang (termasuk Pak RT dan Bu RT) duduk mengelilingi meja bundar. Berapa banyak formasi duduk jika Pak RT dan Bu RT HARUS duduk bersebelahan?",
        a: "Gunakan Teknik BLOK pada Permutasi Siklis.\n\nLangkah 1: Ikat Pak RT dan Bu RT.\nMereka berdua diikat jadi 1 blok. Maka unsur yang mau disusun sekarang ada: 1 blok (RT) + 5 orang lain = 6 unsur.\n\nLangkah 2: Susun melingkar ke-6 unsur tersebut.\nP_siklis = (6 - 1)! = 5! = 5 × 4 × 3 × 2 × 1 = 120 cara.\n\nLangkah 3: Susun internal di dalam blok.\nDi kursi mereka, bisa [PakRT - BuRT] atau [BuRT - PakRT] = 2! = 2 cara.\n\nTotal cara = 120 × 2 = 240 formasi duduk."
      },
      {
        q: "Sama seperti soal sebelumnya, ada 7 orang duduk melingkar. Tapi sekarang pertanyaannya: Berapa formasi jika Pak RT dan Bu RT TIDAK BOLEH duduk bersebelahan?",
        a: "Teknik Komplemen (Total dikurangi yang dilarang).\nSangat mudah kalau kita sudah menghitung kondisi bersebelahan.\n\nLangkah 1: Hitung total susunan tanpa syarat.\nAda 7 orang duduk melingkar. Total = (7 - 1)! = 6! = 720 cara.\n\nLangkah 2: Hitung saat mereka bersebelahan.\nDari soal sebelumnya, ada 240 cara.\n\nLangkah 3: Kurangkan.\nBanyak cara = Total Cara - Cara Bersebelahan\nBanyak cara = 720 - 240 = 480 formasi duduk."
      },
      {
        q: "Terdapat 4 buku Matematika, 3 buku Fisika, dan 2 buku Biologi (semua judul beda) yang akan disusun di rak. Berapa banyak cara menyusunnya jika buku sejenis HARUS berkelompok?",
        a: "Gunakan Teknik BLOK berganda.\n\nLangkah 1: Susun ke-3 blok mata pelajaran (Mat, Fis, Bio) di rak.\nSusunan blok = 3! = 6 cara.\n\nLangkah 2: Susun acak (internal) buku di dalam masing-masing blok.\n- Matematika (4 buku) = 4! = 24 cara.\n- Fisika (3 buku) = 3! = 6 cara.\n- Biologi (2 buku) = 2! = 2 cara.\n\nTotal Cara = 3! × 4! × 3! × 2!\nTotal = 6 × 24 × 6 × 2 = 1.728 cara."
      },
      {
        q: "Berapa banyak susunan huruf dari kata 'MISSISSIPPI'?",
        a: "Permutasi unsur sama.\nTotal huruf n = 11.\nUnsur kembar:\n- I = 4 huruf\n- S = 4 huruf\n- P = 2 huruf\n- M = 1 huruf\n\nSusunan = 11! / (4! × 4! × 2!)\n= (11 × 10 × 9 × 8 × 7 × 6 × 5 × 4!) / (24 × 2 × 4!)\n= (11 × 10 × 9 × 8 × 7 × 6 × 5) / 48\nSederhanakan (8 × 6 = 48 bisa dicoret dengan 48 di bawah).\n= 11 × 10 × 9 × 7 × 5 = 34.650 susunan."
      },
      {
        q: "Sebuah kalung akan dibuat dari 8 buah manik-manik berbeda warna. Berapa banyak kalung berbeda yang dapat dibuat?",
        a: "Ini adalah Permutasi Siklis, TETAPI dengan satu syarat tambahan: Kalung dapat dibalik di ruang 3 Dimensi (atas ke bawah).\nJika kalung diletakkan di meja, urutan A-B-C searah jarum jam akan menjadi A-C-B jika kalung dibalik. Keduanya menghasilkan kalung fisik yang sama.\n\nRumus Kalung / Gelang: (n - 1)! / 2\n= (8 - 1)! / 2\n= 7! / 2\n= 5040 / 2 = 2.520 kalung."
      },
      {
        q: "Terdapat 5 pria dan 4 wanita akan duduk sebaris. Berapa banyak susunan jika para wanita TIDAK ADA YANG BOLEH DUDUK BERDAMPINGAN SATU SAMA LAIN?",
        a: "Teknik PENYISIPAN / CELAH (Sangat sering diujikan).\nJangan gunakan blok kompleks, gunakan celah.\n\nLangkah 1: Susun unsur mayoritas/bebas dulu (Pria).\nAda 5 Pria disusun berjajar = 5! = 120 cara.\nSusunannya:  _ P _ P _ P _ P _ P _\n\nLangkah 2: Hitung celah yang tercipta.\nAda 6 celah (kiri, kanan, dan di antara para pria). Wanita harus duduk di celah ini agar tidak bersebelahan.\n\nLangkah 3: Masukkan wanita ke dalam celah.\nAda 4 wanita akan menempati 4 dari 6 celah (urutan penting). Ini adalah Permutasi.\nP(6, 4) = 6! / (6 - 4)! = 6 × 5 × 4 × 3 = 360 cara.\n\nTotal susunan = Susunan Pria × Penempatan Wanita\nTotal = 120 × 360 = 43.200 susunan."
      },
      {
        q: "Terdapat angka 1, 2, 2, 3, 4, 4, 4. Berapa banyak bilangan 7 digit yang bisa dibentuk dari angka-angka tersebut?",
        a: "Ini kombinasi menyusun bilangan dengan unsur KEMBAR.\nGunakan rumus permutasi unsur sama.\n\nTotal n = 7 digit.\nAngka kembar:\n- Angka '2' = 2 buah\n- Angka '4' = 3 buah\n\nBanyak bilangan = 7! / (2! × 3!)\n= (7 × 6 × 5 × 4 × 3!) / (2 × 1 × 3!)\n= (7 × 6 × 5 × 4) / 2\n= 840 / 2 = 420 bilangan."
      },
      {
        q: "Terdapat 3 orang duduk berjajar di 5 buah kursi kosong. Berapa banyak cara formasi duduk mereka?",
        a: "Masalah ini bisa dipandang dengan dua cara, tapi yang termudah adalah memandang 'Siapa yang menempati 5 kursi'.\n\nCara termudah: Ini sama dengan Memilih 3 kursi dari 5 kursi, dan URUTANNYA PENTING (karena orang yang duduk berbeda-beda).\nGunakan Permutasi memilih r dari n:\nP(5, 3) = 5! / (5 - 3)! = 5! / 2! = 5 × 4 × 3 = 60 formasi.\n\n(Bisa juga pakai logika dasar pencacahan: Orang ke-1 bisa milih 5 kursi, orang ke-2 sisa 4 kursi, orang ke-3 sisa 3 kursi => 5 × 4 × 3 = 60)."
      }
    ]
  },
  {
    id: 'kombinasi',
    title: '3. Kombinasi (Urutan Tidak Diperhatikan)',
    icon: <BrainCircuit size={22} />,
    theory: (
      <div className="space-y-4 text-gray-700">
        <p className="text-base md:text-lg">Kombinasi adalah seni memilih <strong>TANPA peduli urutan</strong>. Coba bayangkan kamu mengambil segenggam kelereng dari dalam karung. Apakah penting kelereng mana yang terambil duluan? Tidak. Yang penting hasil akhirnya di tanganmu ada kelereng apa saja.</p>
        
        <div className="bg-gradient-to-r from-teal-50 to-emerald-50 border border-teal-200 p-4 md:p-5 rounded-xl text-center shadow-sm overflow-x-auto">
          <code className="text-teal-800 font-bold text-lg md:text-2xl whitespace-nowrap">C(n, r) = n! / [r! × (n - r)!]</code>
          <p className="text-xs md:text-sm mt-2 text-teal-700">Ini adalah rumus ajaib kita. Cara bacanya: Memilih 'r' objek dari total 'n' objek.</p>
        </div>

        <TutorNote type="tip" title="TIPS TUTOR: Kapan Pakai Kombinasi?">
          <ul className="list-disc pl-4 md:pl-5">
            <li><strong>Tim / Kelompok / Komite:</strong> Selama tidak ada jabatan (Ketua/Wakil), gunakan Kombinasi.</li>
            <li><strong>Geometri:</strong> Membuat garis butuh pilih 2 titik: C(n, 2). Membuat segitiga butuh 3 titik: C(n, 3).</li>
            <li><strong>Jabat tangan / Pertandingan:</strong> Mempertemukan 2 entitas: C(n, 2).</li>
            <li><strong>Mengambil Sekaligus:</strong> "Diambil 3 bola sekaligus secara acak".</li>
          </ul>
        </TutorNote>

        <TutorNote type="info" title="TRIK OLIMPIADE (Wajib Hafal di Luar Kepala)">
          <ul className="list-disc pl-4 md:pl-5">
            <li>C(n, 1) selalu sama dengan <strong>n</strong>. Contoh: C(5,1) = 5.</li>
            <li>C(n, n) selalu sama dengan <strong>1</strong>. Contoh: C(5,5) = 1.</li>
            <li>C(n, r) = C(n, n-r). Ini berguna kalau angkanya besar! Contoh: C(100, 98) itu pusing dihitung. Ubah jadi C(100, 2), hasilnya pasti sama dan hitungnya jauh lebih gampang!</li>
          </ul>
        </TutorNote>
      </div>
    ),
    problems: [
      {
        q: "Dalam sebuah pesta terdapat 12 orang. Jika setiap orang saling bersalaman tepat satu kali, berapa total salaman yang terjadi?",
        a: "Salaman dilakukan oleh 2 orang. (Salaman A dan B = B dan A, urutan tidak penting -> Kombinasi).\nMaka kita memilih 2 orang dari 12 orang.\n\nC(12, 2) = 12! / (2! × 10!)\n= (12 × 11 × 10!) / (2 × 1 × 10!)\n= (12 × 11) / 2 = 66 salaman.\n\nTips Cepat: Untuk C(n, 2), rumusnya selalu (n × (n-1)) / 2."
      },
      {
        q: "Dari 8 siswa putra dan 6 siswa putri, akan dibentuk tim cerdas cermat beranggotakan 5 orang. Berapa banyak cara membentuk tim jika tim harus terdiri dari 3 putra dan 2 putri?",
        a: "Ini adalah penggabungan Kombinasi dengan Aturan Perkalian (karena butuh Putra DAN Putri).\n\nLangkah 1: Pilih 3 Putra dari 8 Putra.\nC(8, 3) = (8 × 7 × 6) / (3 × 2 × 1) = 56 cara.\n\nLangkah 2: Pilih 2 Putri dari 6 Putri.\nC(6, 2) = (6 × 5) / (2 × 1) = 15 cara.\n\nLangkah 3: Kalikan keduanya.\nTotal = 56 × 15 = 840 cara membentuk tim."
      },
      {
        q: "Sebuah segi-8 (oktagon) beraturan. Berapa banyak garis diagonal yang bisa digambar di dalam segi-8 tersebut?",
        a: "Rumus Cepat untuk Diagonal Poligon segi-n: C(n, 2) - n.\n\nPenjabaran Logika:\nSebuah garis dibentuk dengan menghubungkan 2 titik. Dari 8 titik, banyak total garis yang bisa ditarik adalah:\nTotal garis = C(8, 2) = (8 × 7) / 2 = 28 garis.\n\nTetapi, 28 garis itu termasuk SISI dari oktagon (ada 8 sisi).\nKarena kita HANYA mencari diagonal (garis yang melintas di dalam), kita harus kurangi dengan jumlah sisi poligon tersebut.\n\nBanyak Diagonal = Total Garis - Jumlah Sisi\nDiagonal = 28 - 8 = 20 diagonal."
      },
      {
        q: "Dari 10 soal ujian matematika, siswa HANYA wajib mengerjakan 7 soal. Namun, soal nomor 1 sampai 3 WAJIB dikerjakan. Berapa banyak variasi pilihan soal yang bisa dikerjakan siswa?",
        a: "Soal wajib tidak perlu dipilih lagi (sudah pasti dikerjakan). Kita kurangi target dan stoknya.\n\nTarget awal: Mengerjakan 7 soal.\nStok soal: 10 soal.\n\nKondisi baru:\nKarena 3 soal (no 1-3) SUDAH PASTI dikerjakan, maka sisa soal yang harus dikerjakan adalah 7 - 3 = 4 soal lagi.\nStok pilihan soal yang tersisa untuk dipilih adalah 10 - 3 = 7 soal (yaitu no 4 sampai 10).\n\nBanyak cara memilih sisanya:\nC(7, 4) = 7! / (4! × 3!)\nC(7, 4) = (7 × 6 × 5) / (3 × 2 × 1) = 35 variasi pilihan."
      },
      {
        q: "Disediakan 6 titik pada keliling sebuah lingkaran. Berapa banyak segitiga dan segi empat yang bisa dibentuk?",
        a: "Karena titik terletak pada lingkaran, dipastikan tidak ada 3 titik yang segaris (kolinier).\n\n- Membentuk Segitiga (Butuh 3 titik):\nPilih 3 dari 6 titik.\nC(6, 3) = (6 × 5 × 4) / (3 × 2 × 1) = 20 segitiga.\n\n- Membentuk Segi Empat (Butuh 4 titik):\nPilih 4 dari 6 titik.\nTrik Olimpiade: C(6, 4) = C(6, 2) biar gampang dihitung.\nC(6, 2) = (6 × 5) / (2 × 1) = 15 segi empat."
      },
      {
        q: "Seorang pelatih basket ingin memilih 5 pemain utama dari 12 pemain yang ada. Jika sang Kapten Tim sudah dipastikan terpilih sebagai salah satu pemain utama, ada berapa cara pelatih memilih anggota timnya?",
        a: "Sama seperti soal nomor wajib sebelumnya.\nTotal pemain yang harus dipilih (Target) = 5 orang.\nTotal stok pemain = 12 orang.\n\nKarena Kapten sudah otomatis masuk (1 orang sudah terpilih), maka:\n- Sisa bangku kosong = 5 - 1 = 4 bangku.\n- Sisa stok pemain = 12 - 1 = 11 pemain.\n\nPelatih tinggal memilih sisanya:\nC(11, 4) = (11 × 10 × 9 × 8) / (4 × 3 × 2 × 1)\n= 330 cara."
      },
      {
        q: "Dari 5 pria dan 4 wanita, akan dibentuk kepanitiaan berjumlah 3 orang. Berapa banyak cara membentuk panitia jika MINIMAL terdapat 1 wanita di dalam panitia tersebut?",
        a: "Soal dengan syarat 'MINIMAL' sangat disarankan menggunakan Komplemen (Total - Yang dilarang).\n\nSyarat: Minimal 1 wanita.\nYang DILARANG adalah: Panitia isinya PRIA SEMUA (0 wanita).\n\nLangkah 1: Hitung total susunan panitia (tanpa syarat).\nTotal orang = 9. Pilih 3.\nTotal C(9, 3) = (9 × 8 × 7) / (3 × 2 × 1) = 84 cara.\n\nLangkah 2: Hitung panitia Pria Semua (Pilih 3 pria dari 5 pria).\nC(5, 3) = (5 × 4) / 2 = 10 cara.\n\nLangkah 3: Kurangkan.\nPanitia minimal 1 wanita = Total - Pria Semua\n= 84 - 10 = 74 cara."
      },
      {
        q: "Hitung nilai dari C(100, 98) + C(100, 99) + C(100, 100) tanpa menggunakan kalkulator!",
        a: "Gunakan Sifat Simetri Kombinasi: C(n, r) = C(n, n-r).\n\n- C(100, 98) = C(100, 2) = (100 × 99) / 2 = 4950.\n- C(100, 99) = C(100, 1) = 100.\n- C(100, 100) = C(100, 0) = 1.\n\nJumlahkan semuanya:\n4950 + 100 + 1 = 5051."
      },
      {
        q: "Terdapat 10 kelereng identik (sama persis) yang akan dimasukkan ke dalam 3 buah kotak (A, B, C). Kotak boleh kosong. Berapa banyak cara memasukkan kelereng tersebut?",
        a: "Ini adalah materi lanjut Kombinasi: Bintang dan Garis (Stars and Bars). Cocok untuk soal level lanjut!\n\nRumus objek identik n dimasukkan ke k wadah (boleh kosong):\nC(n + k - 1, k - 1)\n\nDi sini:\nn = 10 kelereng\nk = 3 kotak\n\nRumusnya: C(10 + 3 - 1, 3 - 1) = C(12, 2)\nC(12, 2) = (12 × 11) / 2 = 66 cara."
      },
      {
        q: "Sebuah bidak berada di koordinat (0,0) di atas papan catur/grid. Bidak hanya boleh bergerak ke kanan (X) atau ke atas (Y) sebanyak 1 langkah tiap gerakan. Berapa banyak rute untuk mencapai koordinat (4, 3)?",
        a: "Ini kombinasi pada Grid Geometri.\nUntuk mencapai (4, 3) dari (0, 0), bidak PASTI harus melangkah ke Kanan sebanyak 4 kali, dan melangkah ke Atas sebanyak 3 kali.\nTotal langkah yang harus dilakukan = 4 + 3 = 7 langkah.\n\nPertanyaannya, di urutan langkah ke berapa kita memutuskan untuk belok Kanan (atau belok Atas)?\n\nKita bisa memilih 4 posisi 'Kanan' dari total 7 'Langkah' secara keseluruhan.\nGunakan Kombinasi:\nBanyak rute = C(Total Langkah, Kanan) = C(7, 4)\nC(7, 4) = C(7, 3) = (7 × 6 × 5) / (3 × 2 × 1) = 35 rute."
      }
    ]
  },
  {
    id: 'pigeonhole',
    title: '4. Prinsip Sangkar Burung (Pigeonhole)',
    icon: <BookOpen size={22} />,
    theory: (
      <div className="space-y-4 text-gray-700">
        <p className="text-base md:text-lg">Prinsip Sangkar Burung (PHP) adalah logika murni. Inti dari prinsip ini sangat sederhana: <strong>Jika jumlah burung lebih banyak dari sangkarnya, pasti ada satu sangkar yang diisi oleh 2 burung atau lebih.</strong> Soal PHP biasanya meminta jumlah "Minimum" untuk memastikan sebuah kondisi terjadi.</p>
        
        <TutorNote type="warning" title="SENJATA UTAMA: Kondisi Paling Sial (Worst Case Scenario)">
          <p>Jika soal bertanya "Berapa pengambilan minimal agar PASTI...", maka cara berpikirmu harus begini: <br/><strong>"Gimana ya caranya aku ambil bola terus-terusan tapi aku SELALU GAGAL mencapai target? Kondisi apa yang paling mentok / sial?"</strong> <br/>Angka mentok itulah ditambah 1, dan kamu menemukan jawabannya.</p>
        </TutorNote>

        <div className="bg-slate-100 p-4 rounded-lg border-l-4 border-slate-500 my-4 text-sm font-mono break-words">
          Contoh Singkat:<br/>
          Target: Dapat 2 warna bola sama. Stok: Merah, Kuning, Biru.<br/>
          Paling sial: Ambil ke-1 Merah (gagal), Ambil ke-2 Kuning (gagal dapet sama), Ambil ke-3 Biru (gagal dapet sama). <br/>
          Mentok sial = 3 bola. Tarikan ke-4 pasti bikin salah satu warna dobel. Jawaban = 4.
        </div>
      </div>
    ),
    problems: [
      {
        q: "Dalam sebuah laci gelap, terdapat 10 kaos kaki hitam dan 10 kaos kaki putih. Berapa minimal kaos kaki yang harus diambil secara acak agar PASTI mendapat sepasang kaos kaki dengan warna SAMA?",
        a: "Target: 2 warna sama.\n\nKondisi Paling Sial (Worst Case):\n- Ambil ke-1: Dapat Hitam. (Belum sepasang)\n- Ambil ke-2: Dapat Putih. (Belum sepasang, ini paling sial karena beda warna)\n\nSekarang di tanganmu ada 1 Hitam dan 1 Putih. Kondisi mentok gagal telah tercapai (jumlah 2 barang).\n\nPengambilan berikutnya (ambil ke-3), warna apapun yang keluar (entah Hitam atau Putih), PASTI akan punya pasangan dengan yang ada di tanganmu.\n\nJadi minimal butuh 3 pengambilan."
      },
      {
        q: "Sama seperti laci sebelumnya (10 Hitam, 10 Putih). TAPI, sekarang targetnya diubah: Berapa minimal diambil agar PASTI mendapat sepasang kaos kaki yang BERBEDA warna?",
        a: "Target: 1 warna A, 1 warna B.\n\nKondisi Paling Sial (Worst Case):\nKamu narik terus, tapi yang keluar warnanya SAMA TERUS karena nasibmu sangat buruk.\n\nKamu ambil 1 Hitam, ke-2 Hitam, ke-3 Hitam... sampai semua Hitam habis di laci. \nTotal Hitam yang terambil = 10.\nSampai sini, kamu punya 10 kaos kaki hitam, belum punya warna beda.\n\nAmbilan ke-11, karena kaos kaki hitam sudah habis, pastilah kamu menarik Putih. Boom! Target tercapai.\n\nJadi minimal butuh 11 pengambilan."
      },
      {
        q: "Berapa jumlah orang minimum dalam satu ruangan agar kita bisa memastikan minimal ada 2 orang yang memiliki BULAN kelahiran yang sama?",
        a: "Identifikasi Sangkar dan Burung:\n- Sangkar = Bulan Lahir (Ada 12 bulan dalam setahun).\n- Burung = Orang.\n\nKondisi Paling Sial: Masukkan 12 orang ke ruangan, dan secara ajaib masing-masing lahir di 12 bulan yang berbeda (Jan, Feb... Des).\n\nOrang ke-13 yang masuk, bulan kelahirannya hanya punya 12 pilihan (Jan-Des), sehingga pasti akan bertepatan (kembar) dengan salah satu dari 12 orang sebelumnya.\n\nJadi minimum 13 orang."
      },
      {
        q: "Dalam kantong terdapat 20 bola merah, 20 biru, 20 hijau. Berapa minimal diambil agar pasti dapat 6 bola dengan warna SAMA?",
        a: "Target: 6 bola identik warnanya.\n\nKondisi Paling Sial: Kamu menumpuk bola untuk masing-masing warna mendekati target, tapi tidak pernah sampai target (selalu mentok di angka 5).\n\n- Dapat Merah = 5\n- Dapat Biru = 5\n- Dapat Hijau = 5\nTotal bola gagal di tangan = 5 + 5 + 5 = 15 bola.\n\nAmbilan ke-16, bolanya pasti salah satu dari merah/biru/hijau, sehingga genaplah warna tersebut menjadi 6 bola.\n\nJadi butuh minimal 16 bola."
      },
      {
        q: "Himpunan A = {1, 2, 3, ..., 10}. Akan dipilih n bilangan bulat berbeda dari A. Berapa n terkecil agar selalu ada 2 bilangan yang jumlahnya 11?",
        a: "Buatlah 'Sangkar' berupa pasangan bilangan yang menjumlah 11:\nS1 = {1, 10}\nS2 = {2, 9}\nS3 = {3, 8}\nS4 = {4, 7}\nS5 = {5, 6}\n(Total ada 5 sangkar/pasangan).\n\nKondisi Paling Sial: Kamu memilih 5 bilangan sedemikian rupa sehingga tidak ada satupun yang berada di sangkar yang sama (alias ambil 1 biji saja dari tiap pasang). Contohnya kamu ambil {1, 2, 3, 4, 5}.\n\nAngka ke-6 yang kamu ambil pasti merupakan belahan jiwa dari salah satu dari ke-5 angka tadi (contoh ambil 9, pasangannya 2 sudah ada). Jumlahnya pasti 11.\n\nJadi minimal mengambil 6 bilangan."
      },
      {
        q: "Pada bilangan bulat, jika kita memilih 5 bilangan bulat sembarang, buktikan bahwa pasti ada 2 bilangan yang selisihnya habis dibagi 4.",
        a: "Logika Sisa Pembagian (Modulo): Pembagian dengan angka 4 akan menyisakan 4 kemungkinan nilai sisa, yaitu: {0, 1, 2, 3}. Inilah 4 sangkar kita.\n\nJika kita memilih 5 bilangan (ada 5 burung), maka berdasarkan Prinsip Pigeonhole (Burung 5 > Sangkar 4), pasti ada minimal 2 bilangan yang memiliki 'sisa pembagian dengan 4' yang SAMA.\n\nJika 2 bilangan (A dan B) punya sisa yang sama jika dibagi 4 (Misal A = 4x + 1 dan B = 4y + 1), maka selisihnya:\nA - B = (4x + 1) - (4y + 1) = 4x - 4y = 4(x - y)\n\nHasilnya adalah kelipatan 4, yang berarti HABIS dibagi 4. Terbukti. Minimum angka yang dibutuhkan selalu (Pembagi + 1)."
      },
      {
        q: "Di laci terdapat 8 pasang sepatu (total 16 keping sepatu, masing-masing pasang terdiri dari kiri dan kanan). Ruangan gelap. Berapa minimal keping sepatu yang diambil agar pasti dapat sepasang sepatu (kiri-kanan) yang pas?",
        a: "Target: Dapat Kiri dan Kanan dari model yang sama.\n\nKondisi Paling Sial:\nKamu narik terus sepatu, tapi ternyata yang terambil selalu bagian KIRI SEMUA dari 8 model yang berbeda. \nTotal di tangan = 8 keping sepatu Kiri.\nKondisi ini belum ada yang sepasang.\n\nTarikan ke-9, kamu pasti terpaksa menarik bagian KANAN dari laci. Kanan ini pasti merupakan pasangan dari salah satu ke-8 Kiri yang kamu pegang.\n\nJadi minimal ambil 9 keping."
      },
      {
        q: "Dari 27 kata bahasa inggris, apakah dapat dipastikan ada 2 kata yang memiliki huruf awal yang sama?",
        a: "Kita identifikasi:\n- Burung = Kata (ada 27)\n- Sangkar = Huruf awal alfabet bahasa Inggris.\nAlfabet hanya ada 26 huruf (A sampai Z).\n\nKarena ada 27 kata yang dimasukkan ke dalam 26 kategori huruf awal (27 > 26), maka menurut Prinsip Sangkar Burung, dipastikan minimal ada satu huruf (sangkar) yang berisi lebih dari 1 kata.\n\nJawabannya: Ya, pasti ada."
      },
      {
        q: "Berapa minimal jumlah orang yang perlu hadir agar PASTI ada yang lahir pada hari yang sama dalam sepekan?",
        a: "Burung = Orang.\nSangkar = Hari dalam sepekan (Senin, Selasa, Rabu, Kamis, Jumat, Sabtu, Minggu) = 7 hari.\n\nKondisi Paling Sial: 7 orang terkumpul, dan ajaibnya 7 orang ini lahir di 7 hari yang berbeda.\n\nOrang ke-8 datang, hari lahirnya (hanya ada 7 pilihan) pasti akan kembar dengan salah satu dari 7 orang di dalam.\n\nMinimal dibutuhkan 8 orang."
      },
      {
        q: "Di kompetisi, 51 titik diletakkan di dalam sebuah persegi dengan panjang sisi 1 meter. Tunjukkan bahwa pasti ada setidaknya 3 titik yang berada di dalam luasan yang cukup berdekatan (bisa dilingkupi lingkaran kecil). *Gunakan Logika PHP membagi bangun*",
        a: "Soal PHP Geometri level Lanjut.\nBagi persegi 1m x 1m tersebut menjadi persegi-persegi kecil.\nKita buat kotak kecil ukuran 0,2m x 0,2m.\nBanyaknya kotak kecil = (1 / 0,2) × (1 / 0,2) = 5 × 5 = 25 buah kotak kecil (Sangkar).\n\nKita memiliki 51 titik (Burung).\nMenurut PHP yang diperluas, jika ada n=51 objek dimasukkan ke k=25 wadah, maka minimal akan ada wadah yang berisi: \nceil(n / k) = ceil(51 / 25) = ceil(2,04) = 3 titik.\n\nJadi terbukti pasti ada setidaknya satu kotak kecil 0.2x0.2 yang menampung minimal 3 titik di dalamnya. (Dan otomatis titik-titik itu sangat berdekatan)."
      }
    ]
  },
  {
    id: 'peluang',
    title: '5. Peluang (Probabilitas)',
    icon: <Dice5 size={22} />,
    theory: (
      <div className="space-y-4 text-gray-700">
        <p className="text-base md:text-lg">Peluang adalah gabungan semua skill kombinatorika yang sudah kita pelajari, dibagi dengan <strong>Ruang Sampel (Total Kemungkinan)</strong>.</p>
        
        <div className="bg-white border-2 border-slate-300 p-4 md:p-6 rounded-xl flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 text-lg md:text-xl">
          <span className="font-bold text-slate-800">P(A) = </span>
          <div className="flex flex-col items-center">
            <span className="border-b-2 border-slate-800 px-2 font-mono text-blue-700 text-center break-words w-full">n(A) [Kasus yg diminta]</span>
            <span className="px-2 font-mono text-red-700 mt-1 text-center break-words w-full">n(S) [Total Kemungkinan]</span>
          </div>
        </div>

        <TutorNote type="tip" title="TIPS TUTOR: Peluang Komplemen">
          <p>Seringkali soal peluang menjebak dengan kata <strong>"PALING SEDIKIT"</strong>. Menghitung kejadian "Paling sedikit 1 rusak dari 10 mesin" itu capek karena harus hitung: 1 rusak, 2 rusak, 3 rusak, dst.<br/><br/>
          Lebih baik hitung sebaliknya: Cari peluang <strong>TIDAK ADA SAMA SEKALI</strong> yang rusak. Lalu kurangi angka 1 dengan peluang tersebut.<br/>
          <code>P(Minimal 1) = 1 - P(Nol / Tidak ada sama sekali)</code></p>
        </TutorNote>

        <TutorNote type="info" title="Mengenal Ruang Sampel Klasik n(S)">
          <ul className="list-disc pl-4 md:pl-5 text-sm md:text-base">
            <li>1 Koin = 2. Jika n koin = 2ⁿ</li>
            <li>1 Dadu = 6. Jika 2 dadu = 36</li>
            <li>1 Set Kartu Remi/Bridge = 52 (Tanpa Joker)</li>
            <li>Mengambil r dari n acak = Gunakan rumus Kombinasi C(n, r)</li>
          </ul>
        </TutorNote>
      </div>
    ),
    problems: [
      {
        q: "Dua buah dadu bermata enam dilempar bersamaan. Berapakah peluang muncul mata dadu berjumlah 8?",
        a: "Langkah 1: Cari n(S) (Total Kemungkinan).\n2 Dadu = 6 × 6 = 36.\n\nLangkah 2: Cari n(A) (Jumlah angka 8).\nList manual yang berjumlah 8: (2,6), (3,5), (4,4), (5,3), (6,2).\nAda 5 kejadian.\n\nLangkah 3: Peluang P(A) = n(A) / n(S) = 5 / 36."
      },
      {
        q: "Tiga buah uang logam dilempar undi bersama. Berapakah peluang muncul tepat 2 Angka (A)?",
        a: "Ruang Sampel koin 3 = 2³ = 8. (n(S) = 8)\nRuang sampel lengkapnya: AAA, AAG, AGA, GAA, AGG, GAG, GGA, GGG.\n\nKejadian n(A) 'Tepat 2 Angka':\nCari yang A nya ada 2: AAG, AGA, GAA. (Ada 3 kejadian).\n\nPeluang = 3 / 8."
      },
      {
        q: "Dari 1 set kartu bridge (52 kartu), diambil 1 kartu secara acak. Berapa peluang terambilnya kartu As ATAU kartu berwarna Merah?",
        a: "Inklusi-Eksklusi dalam peluang. n(S) = 52.\n\nKartu As ada 4 buah. -> n(As) = 4.\nKartu Merah (Hati & Diamond) ada 26 buah. -> n(Merah) = 26.\nKartu As yang berwarna Merah ada 2 buah (As Hati, As Diamond) -> Irisan n(As dan Merah) = 2.\n\nn(A) = n(As) + n(Merah) - Irisan\nn(A) = 4 + 26 - 2 = 28.\n\nPeluang = 28 / 52 = 7 / 13."
      },
      {
        q: "Dalam kotak terdapat 5 kelereng merah dan 4 kelereng putih. Diambil 2 kelereng SEKALIGUS. Berapa peluang keduanya warna merah?",
        a: "Karena diambil sekaligus (urutan bebas), gunakan KOMBINASI.\n\nLangkah 1: n(S)\nAmbil 2 dari total 9 kelereng.\nC(9, 2) = (9 × 8) / 2 = 36 cara.\n\nLangkah 2: n(A)\nAmbil 2 merah dari stok 5 merah.\nC(5, 2) = (5 × 4) / 2 = 10 cara.\n\nPeluang = 10 / 36 = 5 / 18."
      },
      {
        q: "Sama seperti sebelumnya (5 merah, 4 putih), tapi pertanyaannya diganti: Diambil 2 kelereng, berapa peluang terambil 1 Merah DAN 1 Putih?",
        a: "n(S) masih sama = C(9, 2) = 36.\n\nLangkah 2: n(A)\n- Ambil 1 merah dari 5 merah = C(5, 1) = 5.\n- Ambil 1 putih dari 4 putih = C(4, 1) = 4.\nKarena 'DAN', kalikan keduanya: 5 × 4 = 20 cara.\n\nPeluang = 20 / 36 = 5 / 9."
      },
      {
        q: "Lima buah uang koin dilempar bersamaan. Berapakah peluang muncul PALING SEDIKIT 1 Gambar?",
        a: "Pakai jurus Komplemen! 'Paling sedikit 1 Gambar'.\nDaripada hitung 1 Gambar, 2 Gambar, ... 5 Gambar.\nLebih baik hitung kebalikannya: Peluang TIDAK ADA GAMBAR SAMA SEKALI (alias Angka semua = AAAAA).\n\nn(S) = 2⁵ = 32.\nn(Semua Angka) = cuma 1 kejadian (AAAAA).\nPeluang Semua Angka = 1 / 32.\n\nPeluang(Paling Sedikit 1 Gambar) = 1 - Peluang(Semua Angka)\n= 1 - (1 / 32)\n= 31 / 32."
      },
      {
        q: "Budi berpeluang lulus ujian matematika sebesar 0,8. Peluang ia lulus fisika sebesar 0,7. Berapa peluang Budi HANYA lulus pada SATU mata pelajaran saja?",
        a: "Lulus M = 0.8, Tidak lulus M (M') = 0.2\nLulus F = 0.7, Tidak lulus F (F') = 0.3\n\nKejadian 'Hanya lulus satu':\nBisa (Lulus M DAN Gagal F) ATAU (Gagal M DAN Lulus F).\n\n- Peluang (Lulus M, Gagal F) = 0.8 × 0.3 = 0.24\n- Peluang (Gagal M, Lulus F) = 0.2 × 0.7 = 0.14\n\nTotal Peluang = 0.24 + 0.14 = 0.38."
      },
      {
        q: "Sebuah kantong berisi 4 bola merah dan 3 bola biru. Budi mengambil satu bola tanpa mengembalikannya, lalu mengambil bola kedua. Berapa peluang bola pertama merah dan bola kedua biru?",
        a: "Ini peluang bersyarat (Pengambilan TANPA PENGEMBALIAN).\n\nLangkah 1: Pengambilan pertama (Merah)\nP(M1) = 4 (Merah) / 7 (Total) = 4/7.\nKarena tidak dikembalikan, sisa bola di kantong tinggal 6 (3 Merah, 3 Biru).\n\nLangkah 2: Pengambilan kedua (Biru)\nP(B2) = 3 (Biru) / 6 (Total tersisa) = 3/6 = 1/2.\n\nPeluang gabungan = P(M1) × P(B2)\n= (4/7) × (1/2) = 4 / 14 = 2 / 7."
      },
      {
        q: "Dalam sebuah kotak berisi huruf-huruf pada kata 'MATEMATIKA'. Diambil secara acak 1 huruf. Peluang terambilnya huruf VOKAL adalah?",
        a: "Kata 'MATEMATIKA' ada 10 huruf. Jadi n(S) = 10.\n\nHuruf vokal = A, E, I, O, U.\nCek vokal di MATEMATIKA: A (ada 3), E (ada 1), I (ada 1).\nTotal huruf vokal n(A) = 3 + 1 + 1 = 5.\n\nPeluang = 5 / 10 = 1 / 2."
      },
      {
        q: "Budi dan Iwan secara bergantian melempar sebuah dadu. Pemenangnya adalah yang pertama kali memunculkan angka 6. Jika Budi melempar pertama kali, berapa peluang Budi memenangkan permainan ini pada lemparan PERTAMA atau lemparan KETIGANYA?",
        a: "Peluang menang (dapat angka 6) = 1/6.\nPeluang kalah/gagal (angka 1-5) = 5/6.\n\nSkenario Budi menang di lemparan Pertama:\nBudi langsung lempar dapat 6.\nPeluang = 1/6.\n\nSkenario Budi menang di lemparan Ketiganya:\nBerarti lemparan Budi ke-1 gagal (5/6), Iwan ke-1 gagal (5/6), Budi ke-2 gagal (5/6), Iwan ke-2 gagal (5/6), baru Budi ke-3 berhasil (1/6).\n=> Terjadi 4 kegagalan berturut-turut, lalu Budi sukses.\nPeluang = (5/6)⁴ × 1/6.\n\nTotal Peluang Budi = (1/6) + ((5/6)⁴ × 1/6).\nIni adalah soal Olimpiade yang memperkenalkan deret geometri dalam peluang."
      }
    ]
  },
  {
    id: 'latihan-mandiri',
    title: '6. Ujian Latihan Mandiri (30 Soal)',
    icon: <FileText size={22} />,
    isExam: true,
    theory: (
      <div className="space-y-4 text-gray-700">
        <p className="text-base md:text-lg"><strong>Selamat datang di Ujian Akhir Kombinatorika!</strong> Ujian ini berisi 30 campuran soal dari seluruh bab yang telah kita pelajari.</p>
        
        <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded-r shadow-sm">
          <p className="font-bold text-indigo-800 text-sm md:text-base">ATURAN UJIAN:</p>
          <ul className="list-disc pl-4 md:pl-5 mt-2 text-indigo-700 text-xs md:text-sm space-y-1">
            <li>Kerjakan semua soal di kertas buram terlebih dahulu tanpa melihat jawaban.</li>
            <li>Pada mode ini, <strong>soal sengaja dikunci</strong> dan tidak bisa ditekan satu per satu untuk melatih kemandirian.</li>
            <li>Klik tombol <strong>"Tampilkan Kunci Jawaban"</strong> di bagian bawah halaman <em>hanya jika</em> kamu sudah selesai mengerjakan semuanya!</li>
          </ul>
        </div>
      </div>
    ),
    problems: [
      { 
        q: "Berapa banyak susunan kata yang dapat dibentuk dari kata 'KOMBINA'?", 
        a: "💡 TIPS TUTOR: Selalu hitung total huruf dua kali untuk menghindari kesalahan ketelitian.\n\nLangkah 1: Total huruf (n) pada 'KOMBINA' adalah 7.\nLangkah 2: Data huruf yang KEMBAR:\n- Semua huruf berbeda (K, O, M, B, I, N, A).\nLangkah 3: Gunakan Rumus Permutasi Biasa.\nSusunan = 7! = 7 × 6 × 5 × 4 × 3 × 2 × 1 = 5.040 susunan kata." 
      },
      { 
        q: "Ada 6 orang ingin duduk di kursi melingkar. Jika Budi dan Iwan bermusuhan dan TIDAK MAU duduk bersebelahan, berapa banyak posisi duduk mereka?", 
        a: "⚡ TRIK OLIMPIADE: Untuk syarat \"Tidak Bersebelahan\", selalu gunakan komplemen: (Total Susunan) - (Susunan Bersebelahan).\n\nLangkah 1: Total susunan melingkar (tanpa syarat)\n(6 - 1)! = 5! = 120 formasi.\n\nLangkah 2: Susunan jika mereka BERSEBELAHAN\nIkat Budi & Iwan jadi 1 blok. Maka ada 5 unsur (1 blok + 4 orang lain) yang disusun melingkar.\nSusunan blok = (5 - 1)! = 4! = 24.\nPosisi internal Budi & Iwan bertukar tempat = 2! = 2.\nTotal bersebelahan = 24 × 2 = 48 formasi.\n\nLangkah 3: Kurangkan.\nPosisi duduk tidak bersebelahan = 120 - 48 = 72 formasi." 
      },
      { 
        q: "Sebuah panitia beranggotakan 4 orang dipilih dari 5 siswa kelas VII, 4 siswa kelas VIII, dan 3 siswa kelas IX. Berapa cara menyusun jika harus tepat 2 siswa kelas VII yang terpilih?", 
        a: "Langkah 1: Amankan target kelas VII terlebih dahulu.\nKita butuh 2 siswa dari total 5 siswa kelas VII.\nC(5, 2) = (5 × 4) / 2 = 10 cara.\n\nLangkah 2: Selesaikan sisa kursi panitia.\nPanitia butuh 4 orang, baru terisi 2. Kurang 2 orang lagi.\nSisa 2 orang ini WAJIB bukan dari kelas VII. Artinya kita harus gabungkan anak kelas VIII (4 org) dan IX (3 org).\nStok tersisa = 4 + 3 = 7 siswa gabungan.\nKita butuh memilih 2 dari 7 siswa tersebut.\nC(7, 2) = (7 × 6) / 2 = 21 cara.\n\nLangkah 3: Gunakan Aturan Perkalian.\nTotal susunan = 10 × 21 = 210 cara." 
      },
      { 
        q: "Berapa banyak diagonal pada segi-12 (Dodekagon) beraturan?", 
        a: "💡 TIPS TUTOR: Diagonal adalah semua garis yang menghubungkan 2 titik di dalam bangun datar, MELAINKAN garis tepi (sisi) bangun tersebut.\nRumus Cepat: C(n, 2) - n\n\nLangkah 1: Hitung semua garis yang bisa dibentuk dari 12 titik.\nC(12, 2) = (12 × 11) / 2 = 66 garis.\n\nLangkah 2: Kurangi dengan jumlah sisi yang membingkai segi-12 (yaitu 12 sisi).\nBanyak Diagonal = 66 - 12 = 54 diagonal." 
      },
      { 
        q: "Di sebuah pesta, semua hadirin saling berjabat tangan 1 kali. Jika total jabat tangan yang terjadi adalah 190 kali, berapa jumlah orang dalam pesta tersebut?", 
        a: "Langkah 1: Jabarkan rumus Kombinasi untuk salaman.\nSalaman butuh 2 orang. Banyak salaman = C(n, 2).\nDiketahui C(n, 2) = 190.\n(n × (n - 1)) / 2 = 190\nn × (n - 1) = 380.\n\nLangkah 2: Lakukan uji coba angka (Trial & Error yang terarah).\nKita mencari dua bilangan berurutan (n dan n-1) yang hasil kalinya 380.\nKarena 20 × 20 = 400, maka bilangannya pasti berdekatan dengan 20.\nCoba: 20 × 19 = 380 (Tepat!).\nMaka n (bilangan yang lebih besar) adalah 20 orang." 
      },
      { 
        q: "Berapa banyak bilangan positif ganjil yang terdiri dari 3 angka (digit) dan tidak memuat angka 0?", 
        a: "Langkah 1: Definisikan slot dan syaratnya.\nKita punya 3 kotak: [Ratusan] [Puluhan] [Satuan].\nAngka tersedia: 1, 2, 3, 4, 5, 6, 7, 8, 9 (total 9 angka).\nSyarat penting: Ganjil (ditentukan digit terakhir) & boleh berulang (karena soal tidak menyebutkan \"angka berbeda\").\n\nLangkah 2: Isi dari syarat terdalam (Satuan).\n- Satuan HARUS ganjil: bisa diisi {1, 3, 5, 7, 9} => Ada 5 pilihan.\n- Ratusan bebas dari angka tersedia => Ada 9 pilihan.\n- Puluhan bebas dari angka tersedia => Ada 9 pilihan.\n\nTotal bilangan = 9 × 9 × 5 = 405 bilangan." 
      },
      { 
        q: "Dari angka 1, 2, 3, 4, 5, 6 dibuat bilangan kurang dari 500 tanpa pengulangan angka. Berapa banyak bilangan yang bisa dibuat?", 
        a: "⚡ TRIK OLIMPIADE: \"Kurang dari 500\" berarti bilangannya bisa terdiri dari 1 digit, 2 digit, atau 3 digit. Jangan hanya menghitung yang 3 digit!\n\nKasus 1: Bilangan 1 digit (Satuan)\nSemua angka {1,2,3,4,5,6} valid. => 6 bilangan.\n\nKasus 2: Bilangan 2 digit (Puluhan)\n[Puluhan] (6 pilihan) × [Satuan] (sisa 5) => 30 bilangan.\n\nKasus 3: Bilangan 3 digit (Ratusan)\n[Ratusan] [Puluhan] [Satuan]\nAgar kurang dari 500, ratusan HANYA bisa diisi {1, 2, 3, 4} => 4 pilihan.\nPuluhan = sisa 5 angka.\nSatuan = sisa 4 angka.\nBanyak = 4 × 5 × 4 = 80 bilangan.\n\nTotal = 6 + 30 + 80 = 116 bilangan." 
      },
      { 
        q: "Berapa banyak bilangan prima genap?", 
        a: "Ini adalah soal pemahaman logika matematika murni.\nBilangan prima adalah bilangan yang hanya memiliki tepat dua faktor positif, yaitu 1 dan bilangan itu sendiri.\nBilangan genap adalah bilangan yang bisa dibagi 2.\nSatu-satunya bilangan yang \"bisa dibagi 2\" TAPI \"faktornya cuma dua biji\" adalah angka 2 itu sendiri.\n\nJadi, hanya ada 1 buah bilangan prima genap, yaitu angka 2." 
      },
      { 
        q: "Hitung nilai dari C(50, 0) + C(50, 1) + ... + C(50, 50).", 
        a: "💡 TIPS TUTOR: Menghitung manual soal ini sangat tidak efisien! Gunakan Identitas Teorema Binomial Newton.\n\nTeori: Penjumlahan dari seluruh kombinasi n unsur mulai dari dipilih 0 hingga dipilih n sekaligus, merepresentasikan \"total himpunan bagian dari sebuah himpunan dengan n anggota\".\nRumus cepatnya SELALU = 2^n.\n\nKarena di soal n = 50, maka jawabannya adalah 2^50." 
      },
      { 
        q: "Terdapat 7 titik A, B, C, D, E, F, G pada bidang datar tanpa 3 titik yang segaris. Berapa banyak segitiga yang mengandung titik A sebagai salah satu titik sudutnya?", 
        a: "Langkah 1: Pahami syarat pembuatan segitiga.\nMembuat segitiga butuh 3 titik. Target kita C(n, 3).\n\nLangkah 2: Ikuti syarat soal.\nSoal mensyaratkan Titik A HARUS ikut. Berarti dari 3 \"kursi kosong\" titik segitiga, kursi pertama sudah diduduki secara permanen oleh Titik A.\nSisa \"kursi kosong\" = 3 - 1 = 2 titik.\nStok titik yang tersisa (karena A sudah dipakai) = 7 - 1 = 6 titik (yaitu B, C, D, E, F, G).\n\nLangkah 3: Hitung kombinasi sisa.\nKita hanya perlu mencari 2 titik tambahan dari 6 titik yang ada.\nC(6, 2) = (6 × 5) / 2 = 15 segitiga." 
      },
      { 
        q: "Berapa banyak minimal kartu remi yang harus diambil dari 1 set kartu standar (52 kartu) agar PASTI mendapat 3 kartu dengan *suit* (kembang) yang sama?", 
        a: "Prinsip Sangkar Burung (Pigeonhole)!\nTarget: 3 kartu kembar *suit*.\n\nKondisi Paling Sial (Worst Case):\nKamu menarik kartu, tapi yang terambil kembangnya selalu merata dan tidak pernah mau menyentuh angka 3. Kartu remi punya 4 suit (Hati, Sekop, Wajik, Keriting).\n- Dapat 2 Hati\n- Dapat 2 Sekop\n- Dapat 2 Wajik\n- Dapat 2 Keriting\nTotal kartu di tangan = 2 + 2 + 2 + 2 = 8 kartu. (Target 3 kembar belum tercapai, ini adalah puncak kesialan).\n\nTarikan ke-9 pastilah salah satu dari 4 kembang tersebut. Kembang apapun yang keluar, akan membuat stok kembang tersebut di tanganmu menjadi genap 3 buah.\nJadi, butuh minimal 9 kartu." 
      },
      { 
        q: "Seorang anak memasukkan 101 bola ke dalam 10 kotak. Buktikan ada 1 kotak yang berisi minimal 11 bola.", 
        a: "Gunakan The Generalized Pigeonhole Principle.\nJika n burung dimasukkan ke dalam k sangkar, maka setidaknya ada satu sangkar yang menampung minimal: ceil(n / k) burung.\n(Fungsi 'ceil' artinya pembulatan selalu ke atas).\n\nn = 101 bola (burung)\nk = 10 kotak (sangkar)\n\nHitung = ceil(101 / 10) = ceil(10,1).\nKarena pembulatan harus ke ATAS menuju bilangan bulat (karena bola tidak bisa pecah/desimal), maka 10,1 dibulatkan menjadi 11.\nTerbukti pasti ada 1 kotak yang memuat minimal 11 bola." 
      },
      { 
        q: "Diketahui himpunan H = {1, 2, 3, ..., 20}. Diambil n buah bilangan berbeda secara acak. Berapa n minimum agar PASTI ada 2 bilangan yang berjumlah 21?", 
        a: "Langkah 1: Buat kelompok Sangkar.\nKelompokkan angka-angka yang jika dijumlahkan hasilnya 21.\nS1 = {1, 20}, S2 = {2, 19}, S3 = {3, 18}, ... , S10 = {10, 11}.\nTotal ada 10 sangkar.\n\nLangkah 2: Kondisi Worst Case.\nKamu mengambil angka sedemikian rupa sehingga tidak ada satupun yang berasal dari sangkar yang sama (kamu hanya mengambil 1 perwakilan dari tiap sangkar). Contoh: kamu mengambil angka 1 sampai 10 saja.\nTotal angka mentok = 10 bilangan. Di tanganmu belum ada yang jumlahnya 21.\n\nLangkah 3: Tambah 1.\nAngka ke-11 yang kamu ambil pasti merupakan belahan jiwa/pasangan dari salah satu 10 angka yang sudah kamu pegang.\nJadi butuh minimal 11 bilangan." 
      },
      { 
        q: "Ada 5 siswa berprestasi. Akan dipilih untuk mewakili lomba Fisika, Matematika, dan Biologi. Satu anak TIDAK boleh rangkap jabatan. Berapa cara memilih?", 
        a: "Karena jabatannya BEDA-BEDA (Lomba Fisika tentu beda prestisenya dengan Matematika), dan tidak boleh rangkap, maka urutan berpengaruh. Ini adalah soal Permutasi.\n\nMemilih 3 posisi berderet dari 5 stok siswa:\nP(5, 3) = 5 × 4 × 3 = 60 formasi.\n(Atau bayangkan ada 3 bangku: Bangku pertama 5 pilihan siswa, bangku kedua sisa 4, bangku ketiga sisa 3)." 
      },
      { 
        q: "Sama seperti soal di atas (5 siswa). Tetapi, 1 anak BOLEH memegang lebih dari 1 lomba (rangkap jabatan dibolehkan). Berapa banyak formasi yang mungkin?", 
        a: "Karena boleh rangkap (berulang), jangan pakai permutasi/kombinasi biasa, kembalilah ke Aturan Perkalian Dasar!\n\nSiapkan 3 lomba:\n- Lomba Fisika: Bisa dipilih dari siapa saja => 5 pilihan anak.\n- Lomba Matematika: Karena boleh rangkap, si pemenang fisika boleh ikut lagi => Tetap 5 pilihan anak.\n- Lomba Biologi: Tetap 5 pilihan anak.\n\nTotal formasi = 5 × 5 × 5 = 125 cara." 
      },
      { 
        q: "Diambil 3 bola secara acak SEKALIGUS dari kantong berisi 4 bola merah dan 5 bola putih. Berapa peluang mendapatkan minimal 2 bola putih?", 
        a: "⚡ TRIK OLIMPIADE: \"Minimal 2 putih\" dari tarikan 3 bola berarti kemungkinannya: (2 Putih & 1 Merah) ATAU (3 Putih).\n\nLangkah 1: Ruang Sampel (Total tarikan 3 bola dari 9 bola)\nn(S) = C(9, 3) = (9 × 8 × 7) / (3 × 2 × 1) = 84.\n\nLangkah 2: Kejadian 1 (2P dan 1M)\n= C(5, 2) × C(4, 1) = 10 × 4 = 40 cara.\n\nLangkah 3: Kejadian 2 (3P)\n= C(5, 3) = 10 cara.\n\nLangkah 4: Hitung peluang total.\nTotal kejadian n(A) = 40 + 10 = 50.\nPeluang = 50 / 84, disederhanakan menjadi 25 / 42." 
      },
      { 
        q: "Empat uang logam dilempar undi bersama. Berapa peluang muncul kembar (semua Angka atau semua Gambar)?", 
        a: "Langkah 1: Ruang sampel lempar 4 koin.\nn(S) = 2⁴ = 16 kemungkinan.\n\nLangkah 2: Titik sampel 'kembar semua'.\nHanya ada dua kejadian yang memnuhi: (A, A, A, A) dan (G, G, G, G).\nn(A) = 2.\n\nPeluang = 2 / 16 = 1 / 8." 
      },
      { 
        q: "Tentukan banyaknya penyelesaian bilangan bulat NON-NEGATIF (boleh 0) untuk persamaan x + y + z = 10.", 
        a: "💡 TIPS TUTOR: Ini adalah rumus kombinatorika tingkat lanjut bernama 'Stars and Bars' (Bintang dan Garis). Jika ditanya solusi persamaan x₁ + x₂ + ... + xₖ = n dengan x boleh 0, gunakan rumus:\nC(n + k - 1, k - 1)\n\nDiketahui:\nNilai n = 10 (angka yang dibagi)\nNilai k = 3 (variabel x, y, z)\n\nMasukkan rumus:\nC(10 + 3 - 1, 3 - 1)\n= C(12, 2)\n= (12 × 11) / 2 = 66 penyelesaian." 
      },
      { 
        q: "Tentukan banyaknya penyelesaian bilangan bulat POSITIF (tidak boleh 0) untuk persamaan x + y + z = 10.", 
        a: "Karena bilangan bulat POSITIF (artinya x,y,z minimal 1), kita tidak bisa langsung pakai rumus Stars and Bars biasa.\nTriknya: Kita 'tabungkan/sumbangkan' masing-masing nilai 1 ke x, y, dan z terlebih dahulu agar syarat 'tidak boleh nol' aman terpenuhi.\n\nSisa nilai target (n) sekarang:\n10 - 1(untuk x) - 1(untuk y) - 1(untuk z) = 7.\n\nSekarang persamaannya berubah menjadi: a + b + c = 7 (di mana a,b,c sekarang boleh 0).\nLalu hajar lagi dengan rumus Stars and Bars:\nC(7 + 3 - 1, 3 - 1)\n= C(9, 2)\n= (9 × 8) / 2 = 36 penyelesaian." 
      },
      { 
        q: "Berapa banyak lintasan terpendek dari koordinat (0,0) menuju (5,4) pada bidang kartesius jika DILARANG melewati titik (2,2)?", 
        a: "Langkah 1: Cari total rute bebas hambatan (dari 0,0 ke 5,4).\nHarus jalan ke Kanan 5 kali, Atas 4 kali. Total 9 langkah.\nTotal = C(Total langkah, Kanan) = C(9, 5) = C(9, 4) = 126 rute.\n\nLangkah 2: Cari rute yang justru melewati (2,2). Kita akan kurangkan nanti.\n- Rute dari (0,0) ke (2,2): Kanan 2, Atas 2. C(4, 2) = 6.\n- Rute dari (2,2) ke (5,4): Sisa jalan => Kanan (5-2=3), Atas (4-2=2). C(5, 2) = 10.\n- Rute menabrak larangan = 6 × 10 = 60 rute.\n\nLangkah 3: Kurangkan.\nRute aman = Total Bebas - Rute Melanggar\nRute aman = 126 - 60 = 66 rute." 
      },
      { 
        q: "Sebuah rak berisi 5 buku bersampul merah dan 4 buku bersampul biru. Jika diambil 2 buku secara berurutan TANPA pengembalian, berapa peluang kedua buku berbeda warna?", 
        a: "Berurutan tanpa pengembalian berarti ada \"kasus/urutan\". Berbeda warna memiliki 2 skenario:\n\nSkenario 1: Terambil Merah, lalu Biru.\n- Ambil Merah: 5/9.\n- Ambil Biru: 4/8 (sisa buku 8).\nP(M lalu B) = 5/9 × 4/8 = 20/72.\n\nSkenario 2: Terambil Biru, lalu Merah.\n- Ambil Biru: 4/9.\n- Ambil Merah: 5/8.\nP(B lalu M) = 4/9 × 5/8 = 20/72.\n\nJumlahkan kedua skenario:\nTotal Peluang = 20/72 + 20/72 = 40/72.\nDisederhanakan bagi 8 = 5 / 9." 
      },
      { 
        q: "Dalam suatu ruangan ada n orang. Jika probabilitas 2 orang memiliki ulang tahun di hari yang sama adalah lebih dari 50%, berapa jumlah minimal orang n tersebut? (Asumsi 1 tahun = 365 hari).", 
        a: "💡 INFO TAMBAHAN: Ini adalah paradoks probabilitas yang sangat terkenal bernama 'Birthday Paradox'. Sering muncul sebagai soal konsep Olimpiade.\n\nKonsepnya: Menghitung secara langsung peluang \"minimal 2 orang ultah sama\" itu sangat sulit. Kita harus hitung komplemennya: \"Peluang semua orang ultah di hari yang BERBEDA\".\n\n- Orang ke-1 bebas: 365/365\n- Orang ke-2 harus beda: 364/365\n- Orang ke-3 harus beda: 363/365... dst.\nPeluang 100% semua beda akan terus menurun jika dikalikan.\n\nSecara matematis, saat n mencapai angka 23, peluang (semua beda) turun menjadi 49,2%. Ini berarti peluang (ada yang sama) naik menjadi 100% - 49,2% = 50,8% (sudah lewat 50%!).\n\nJadi, n minimum yang dihafalkan adalah 23 orang." 
      },
      { 
        q: "Nomor registrasi terdiri dari 3 huruf kapital (boleh sama) diikuti 2 angka berbeda. Berapa peluang nomor registrasi tersebut diakhiri dengan angka 5?", 
        a: "Perhatikan bahwa huruf di depan sama sekali TIDAK MEMPENGARUHI syarat di belakang. Abaikan bagian huruf!\n\nFokus ke 2 angka berbeda di belakang: [_] [_]\nLangkah 1: Ruang Sampel (Menyusun 2 angka berbeda dari 0-9).\nP(10, 2) = 10 × 9 = 90 kemungkinan.\n\nLangkah 2: Kejadian yang diminta.\nSyarat: Diakhiri angka 5. Bentuknya: [_] [5].\nKarena angka harus berbeda, digit pertama tidak boleh 5. Dari 10 angka total, 1 sudah dikunci (angka 5). Sisa 9 angka (0-4 dan 6-9) untuk mengisi slot puluhan.\nBanyak kejadian n(A) = 9.\n\nPeluang = n(A) / n(S) = 9 / 90 = 1 / 10." 
      },
      { 
        q: "Sebuah dadu dilempar dua kali. Jika DIBERITAHUKAN (diketahui pasti) bahwa mata dadu pertama yang muncul adalah genap, berapa peluang jumlah kedua mata dadu lebih dari 8?", 
        a: "⚡ TRIK OLIMPIADE: Ini Peluang Bersyarat. Jika ada kata \"diketahui bahwa...\", maka Ruang Sampel n(S) LANGSUNG MENCIUT menyesuaikan informasi tersebut.\n\nn(S) awal = 36. \nTapi karena \"dadu pertama pasti genap (2,4,6)\", ruang sampel kita hanya:\n{2,1}, {2,2}... {2,6}\n{4,1}, {4,2}... {4,6}\n{6,1}, {6,2}... {6,6}\nn(S) baru = 3 × 6 = 18.\n\nSekarang cari n(A) yang jumlahnya > 8 dari 18 sampel tersebut:\n- Jika dadu 1 genap 2: (Gagal semua, maksimal 2+6=8).\n- Jika dadu 1 genap 4: {4,5}, {4,6} => 2 kejadian.\n- Jika dadu 1 genap 6: {6,3}, {6,4}, {6,5}, {6,6} => 4 kejadian.\nTotal n(A) = 2 + 4 = 6.\n\nPeluang baru = 6 / 18 = 1 / 3." 
      },
      { 
        q: "Tentukan banyak cara membagikan 8 mainan BERBEDA kepada 3 anak, dimana masing-masing anak boleh mendapat berapa saja (termasuk tidak dapat).", 
        a: "Jika barangnya BERBEDA, kita pandang dari sudut si barang. (Barang yang memilih tuan, bukan tuan yang memilih barang).\n\n- Mainan 1 mau diberikan ke siapa? Ada 3 pilihan anak.\n- Mainan 2 mau diberikan ke siapa? Ada 3 pilihan anak.\n... dan seterusnya.\nSetiap mainan memiliki 3 probabilitas.\n\nBanyak cara = 3 × 3 × 3 ... (sebanyak 8 kali).\n= 3⁸\n= 6.561 cara." 
      },
      { 
        q: "Sama seperti soal di atas (8 mainan kepada 3 anak). TAPI mainannya sekarang IDENTIK (sama persis). Berapa banyak cara membaginya?", 
        a: "Jika barangnya IDENTIK/SAMA PERSIS, maka kita tidak bisa memakai Aturan Perkalian eksponensial. Mainan 1 diberikan ke A dan Mainan 2 ke B sama bentuknya dengan Mainan 2 diberikan ke A dan Mainan 1 ke B.\n\nIni kembali ke rumus ajaib Stars and Bars (Bintang dan Garis)!\nn = 8 bintang (mainan), k = 3 wadah (anak).\n\nC(n + k - 1, k - 1)\n= C(8 + 3 - 1, 3 - 1)\n= C(10, 2)\n= (10 × 9) / 2 = 45 cara." 
      },
      { 
        q: "Di laci A ada 3 koin emas dan 2 koin perak. Di laci B ada 2 koin emas dan 5 koin perak. Diambil satu koin secara acak dari Laci A lalu dimasukkan ke Laci B. Setelah itu, diambil satu koin acak dari Laci B. Berapa peluang koin yang terambil dari Laci B adalah emas?", 
        a: "Ini Hukum Peluang Total (Tingkat Lanjut). Ada dua skenario masa depan yang bisa terjadi dari Laci A ke Laci B.\n\nSkenario 1 (Nasib baik): Dari Laci A terambil Emas (Peluang 3/5).\nKoin Emas ini masuk ke B. Sekarang isi Laci B menjadi: 3 Emas, 5 Perak (Total 8 koin).\nPeluang ambil emas dari laci B sekarang = 3/8.\nPeluang gabungan skenario 1 = (3/5) × (3/8) = 9/40.\n\nSkenario 2 (Nasib buruk): Dari Laci A terambil Perak (Peluang 2/5).\nKoin Perak ini masuk ke B. Sekarang isi Laci B menjadi: 2 Emas, 6 Perak (Total 8 koin).\nPeluang ambil emas dari laci B sekarang = 2/8.\nPeluang gabungan skenario 2 = (2/5) × (2/8) = 4/40.\n\nGabungkan semua kemungkinan masa depan:\nTotal Peluang = 9/40 + 4/40 = 13/40." 
      },
      { 
        q: "Jika kita melempar dadu secara berulang-ulang, berapakah perkiraan/ekspektasi jumlah lemparan yang dibutuhkan sampai munculnya angka 6 untuk PERTAMA KALINYA?", 
        a: "💡 INFO OLIMPIADE: Ini materi Ekspektasi Nilai Harapan (Expected Value) dari Distribusi Geometrik (Percobaan sampai sukses pertama).\nRumus cepatnya sangat sederhana, yaitu 1 / p (kebalikan dari peluang suksesnya).\n\nPeluang sukses (mendapatkan angka 6) dalam satu lemparan adalah p = 1/6.\n\nMaka Ekspektasi (rata-rata lemparan yang dibutuhkan) adalah E = 1 / (1/6) = 6 lemparan.\nLogis bukan? Secara statistik, butuh rata-rata 6 kali lempar untuk mencetak angka 6 di dadu." 
      },
      { 
        q: "Dalam kompetisi balap lari 10 orang, Juara 1, 2, dan 3 akan mendapatkan medali Emas, Perak, dan Perunggu. Ada dua pembalap kembar identik dalam balapan tersebut. Berapa peluang kedua pembalap kembar tersebut MENDAPATKAN MEDALI?", 
        a: "Langkah 1: Ruang sampel membagikan 3 medali berbeda (Emas, Perak, Perunggu) ke 10 orang.\nn(S) = P(10, 3) = 10 × 9 × 8 = 720 formasi juara.\n\nLangkah 2: Skenario kejadian n(A).\nSyaratnya si Kembar A dan Kembar B HARUS dapat medali. Ada 3 medali, berarti 2 medali diambil si kembar, sisa 1 medali lagi diambil orang lain.\n\n- Berapa cara si kembar mengambil 2 medali dari 3 yang ada?\nPilih medali (E, P, Pe), urutan penting. \nP(3, 2) = 3 × 2 = 6 cara (Misal A Emas B Perak, A Perak B Emas, dll).\n- Sisa 1 medali lagi dibagikan ke siapa?\nTentu ke sisa pembalap lainnya (10 orang total - 2 si kembar) = 8 orang. Jadi ada 8 pilihan orang.\n\nBanyak kejadian n(A) = 6 × 8 = 48 cara kembar mendominasi podium.\n\nPeluang = 48 / 720 = 1 / 15." 
      },
      { 
        q: "Buktikan menggunakan prinsip pigeonhole bahwa dalam grup yang terdiri dari n orang (n ≥ 2), selalu ada minimal 2 orang yang memiliki jumlah kenalan (teman) yang SAMA di dalam grup tersebut.", 
        a: "Ini adalah teori graf murni pembuktian Olimpiade.\n\nLangkah 1: Cek variasi jumlah kenalan seseorang (Sangkar).\nDi dalam ruangan berisi n orang, seseorang paling minimal kenal 0 orang (kuper), dan maksimal kenal (n-1) orang (kenal semua orang di ruangan selain dirinya). \nJadi ada n variasi angka kenalan: 0, 1, 2, ..., (n-1).\n\nLangkah 2: Cek kontradiksi (Jebakan PHP).\nTAPI! Skenario seseorang punya 0 kenalan DAN skenario seseorang lain punya (n-1) kenalan TIDAK BISA terjadi bersamaan di satu ruangan.\n(Kalau Si B kenal semua orang, tidak mungkin Si A bilang dia tidak punya teman sama sekali, karena B pasti berteman dengan A!).\n\nLangkah 3: Kurangi jumlah Sangkar.\nKarena 0 dan (n-1) eksklusif (tidak bisa bareng), maka maksimal variasi angka kenalan yang eksis di ruangan itu hanya n-1 buah.\nJumlah burung (orang) = n.\nKarena n (Orang) > n-1 (Variasi Angka Kenalan), pasti ada minimal dua orang yang menempati angka kenalan yang sama. Terbukti." 
      }
    ]
  }
];

// --- KOMPONEN KARTU SOAL ---
const ProblemCard = ({ problem, index, isExam, globalReveal }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  // Pada mode Ujian (isExam), kartu HANYA mematuhi state globalReveal.
  const displayOpen = isExam ? globalReveal : isOpen;

  return (
    <div className={`bg-white rounded-xl shadow-sm border ${displayOpen ? 'border-indigo-300 ring-2 ring-indigo-50' : 'border-slate-200'} overflow-hidden mb-4 md:mb-5 transition-all duration-300 break-inside-avoid print:border-slate-300 print:shadow-none print:ring-0`}>
      <div 
        className={`p-4 md:p-5 flex gap-3 md:gap-4 items-start print:pb-2 ${isExam ? 'cursor-default' : 'cursor-pointer hover:bg-slate-50'}`}
        onClick={() => {
          if (!isExam) setIsOpen(!isOpen);
        }}
      >
        <div className="flex-shrink-0 mt-0.5 w-7 h-7 md:w-8 md:h-8 bg-gradient-to-br from-indigo-500 to-blue-600 text-white shadow-inner rounded-full flex items-center justify-center font-bold text-xs md:text-sm print:bg-none print:border-2 print:border-slate-800 print:text-slate-800 print:shadow-none">
          {index + 1}
        </div>
        <div className="flex-grow min-w-0">
          <p className="text-gray-800 text-sm md:text-base font-medium leading-relaxed break-words">{problem.q}</p>
        </div>
        
        {!isExam && (
          <div className="flex-shrink-0 text-slate-400 mt-1 bg-slate-100 p-1 rounded-full print:hidden">
            {displayOpen ? <ChevronUp size={20} className="text-indigo-600 w-4 h-4 md:w-5 md:h-5" /> : <ChevronDown size={20} className="w-4 h-4 md:w-5 md:h-5" />}
          </div>
        )}

        {isExam && !displayOpen && (
          <div className="flex-shrink-0 text-slate-400 mt-1 print:hidden" title="Kerjakan dulu secara mandiri, jawaban terkunci!">
            <span className="text-[10px] md:text-xs bg-slate-100 border border-slate-200 px-1.5 py-1 md:px-2 rounded text-slate-500 font-medium flex items-center gap-1">
              🔒 <span className="hidden sm:inline">Terkunci</span>
            </span>
          </div>
        )}
      </div>

      {displayOpen && (
        <div className="bg-gradient-to-br from-slate-50 to-indigo-50/30 p-4 md:p-6 border-t border-indigo-100 animate-fade-in print:bg-transparent print:border-dashed print:border-slate-300 print:pt-2">
          <div className="flex items-center gap-2 mb-3 md:mb-4 text-indigo-700 font-bold bg-indigo-100/50 inline-flex px-2 md:px-3 py-1 md:py-1.5 rounded-lg text-xs md:text-sm print:bg-transparent print:px-0 print:text-slate-600">
            <Lightbulb size={16} className="text-yellow-500 print:text-slate-600 md:w-[18px] md:h-[18px]" />
            <span>KUNCI & PEMBAHASAN:</span>
          </div>
          <div className="text-gray-800 whitespace-pre-line leading-relaxed text-xs md:text-sm lg:text-base font-medium break-words">
            {problem.a}
          </div>
        </div>
      )}
    </div>
  );
};

// --- KOMPONEN BERANDA (COVER) ---
const CoverPage = ({ onStart }) => {
  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-200 animate-fade-in print:hidden">
      <div className="bg-gradient-to-br from-slate-900 via-indigo-900 to-blue-900 p-6 sm:p-10 md:p-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==')] opacity-20"></div>
        <div className="relative z-10">
          <div className="inline-flex items-center justify-center p-3 md:p-4 bg-white/10 backdrop-blur-md rounded-2xl mb-4 md:mb-6 shadow-lg border border-white/20">
            <Award className="text-yellow-400 w-10 h-10 md:w-14 md:h-14" />
          </div>
          <h3 className="text-blue-300 font-semibold tracking-widest uppercase mb-2 text-xs sm:text-sm md:text-base">Materi Persiapan Olimpiade</h3>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-white mb-4 leading-tight break-words">Kombinatorika <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-teal-300">& Peluang</span></h1>
          <div className="w-16 md:w-24 h-1 md:h-1.5 bg-gradient-to-r from-yellow-400 to-yellow-600 mx-auto rounded-full mb-6 md:mb-8"></div>
          <p className="text-slate-300 text-sm sm:text-base md:text-xl max-w-2xl mx-auto font-light">
            Platform pembelajaran interaktif khusus untuk siswa-siswi <br className="hidden md:block"/><strong className="text-white font-semibold">Peserta Olimpiade Matematika</strong>
          </p>
        </div>
      </div>
      
      <div className="p-6 sm:p-8 md:p-12 bg-white">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
          <div className="bg-slate-50 p-5 md:p-6 rounded-2xl border border-slate-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
            <div className="bg-indigo-100 text-indigo-600 p-3 rounded-xl mb-3 md:mb-4"><BookOpen size={24} className="md:w-7 md:h-7" /></div>
            <h4 className="font-bold text-slate-800 mb-2 text-sm md:text-base">5 Bab Komprehensif</h4>
            <p className="text-xs md:text-sm text-slate-500">Materi disusun terstruktur dari dasar pencacahan hingga logika sangkar burung (Pigeonhole).</p>
          </div>
          <div className="bg-slate-50 p-5 md:p-6 rounded-2xl border border-slate-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
            <div className="bg-blue-100 text-blue-600 p-3 rounded-xl mb-3 md:mb-4"><Sparkles size={24} className="md:w-7 md:h-7" /></div>
            <h4 className="font-bold text-slate-800 mb-2 text-sm md:text-base">80+ Bank Soal</h4>
            <p className="text-xs md:text-sm text-slate-500">Kumpulan soal olimpiade pilihan yang dilengkapi dengan panduan langkah demi langkah.</p>
          </div>
          <div className="bg-slate-50 p-5 md:p-6 rounded-2xl border border-slate-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
            <div className="bg-teal-100 text-teal-600 p-3 rounded-xl mb-3 md:mb-4"><FileText size={24} className="md:w-7 md:h-7" /></div>
            <h4 className="font-bold text-slate-800 mb-2 text-sm md:text-base">Simulasi Ujian</h4>
            <p className="text-xs md:text-sm text-slate-500">Uji kemampuanmu di akhir bab. Tersedia fitur evaluasi untuk latihan mandiri.</p>
          </div>
        </div>
        
        <div className="text-center">
          <button 
            onClick={onStart}
            className="inline-flex items-center justify-center gap-2 md:gap-3 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white px-6 md:px-8 py-3 md:py-4 rounded-full font-bold text-base md:text-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 w-full sm:w-auto"
          >
            Mulai Belajar Sekarang <ArrowRight size={18} className="md:w-5 md:h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

// --- KOMPONEN UTAMA ---
export default function App() {
  const [activeTopic, setActiveTopic] = useState('cover');
  const currentTopicData = topicsData.find(t => t.id === activeTopic);
  const [showAllExamAnswers, setShowAllExamAnswers] = useState(false);

  const handleTopicChange = (id) => {
    // Gulir halus ke atas saat ganti topik, sangat membantu pengguna HP
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveTopic(id);
    setShowAllExamAnswers(false);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900 pb-12 print:bg-white print:pb-0 overflow-x-hidden">
      
      {/* HEADER UTAMA */}
      <header className="bg-slate-900 text-white shadow-xl sticky top-0 z-30 border-b-4 border-indigo-500 print:hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/50 to-purple-900/50 opacity-50"></div>
        <div className="max-w-6xl mx-auto px-4 py-4 md:py-6 relative z-10 flex flex-col md:flex-row items-center gap-3 md:gap-4 justify-between text-center md:text-left">
          <div className="flex items-center gap-3 md:gap-4 cursor-pointer" onClick={() => handleTopicChange('cover')}>
            <div className="bg-gradient-to-b from-yellow-300 to-yellow-600 p-2 rounded-xl shadow-lg border border-yellow-200 hover:scale-105 transition-transform hidden sm:block">
              <Award className="text-slate-900 w-7 h-7 md:w-9 md:h-9" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-200 to-white">
                MATERI PERSIAPAN OLIMPIADE
              </h1>
              <div className="flex items-center justify-center md:justify-start gap-2 mt-1">
                <span className="bg-indigo-600 text-[10px] md:text-xs font-bold px-2 py-0.5 rounded text-white">MATEMATIKA</span>
                <p className="text-blue-300 text-xs md:text-sm font-medium">Bab Kombinatorika</p>
              </div>
            </div>
          </div>
          <div className="hidden md:flex text-sm text-slate-400 gap-4">
            <div className="flex flex-col items-end">
              <span className="font-bold text-white">Menengah-Lanjut</span>
              <span className="text-xs">Level Olimpiade</span>
            </div>
          </div>
        </div>
      </header>

      {/* HEADER KHUSUS PRINT */}
      <div className="hidden print:block text-center mb-8 border-b-2 border-slate-800 pb-4">
        <h1 className="text-2xl font-bold uppercase tracking-wider">Latihan Ujian Olimpiade Matematika</h1>
        <h2 className="text-lg font-semibold mt-1">Surya Chandra</h2>
        <p className="text-slate-600 font-medium mt-2">Materi: Kombinatorika Dasar s/d Lanjut dan Peluang</p>
      </div>

      <main className="max-w-6xl mx-auto px-4 py-6 md:py-8 flex flex-col md:flex-row gap-6 md:gap-8 print:py-0">
        
        {/* SIDEBAR NAVIGATION */}
        <aside className="w-full md:w-80 flex-shrink-0 print:hidden">
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden relative md:sticky md:top-32 mb-2 md:mb-0">
            <div className="bg-slate-800 text-white px-4 md:px-5 py-3 md:py-4 font-bold flex items-center gap-2 text-sm md:text-base">
              <BookOpen size={18} className="text-blue-400 md:w-5 md:h-5" /> KURIKULUM
            </div>
            <nav className="p-2 md:p-3 flex flex-col gap-1 md:gap-1.5">
              {topicsData.map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => handleTopicChange(topic.id)}
                  className={`flex items-center gap-3 w-full text-left px-3 md:px-4 py-2.5 md:py-3.5 rounded-xl transition-all duration-200 ${
                    activeTopic === topic.id 
                      ? 'bg-indigo-50 text-indigo-700 shadow-sm border border-indigo-100 ring-1 ring-indigo-500/20 font-bold' 
                      : 'text-slate-600 hover:bg-slate-100 border border-transparent font-medium'
                  }`}
                >
                  <span className={`${activeTopic === topic.id ? 'text-indigo-600' : 'text-slate-400'}`}>
                    {React.cloneElement(topic.icon, { size: 18, className: "md:w-5 md:h-5" })}
                  </span>
                  <span className="text-xs md:text-sm leading-tight flex-grow">{topic.title}</span>
                  {activeTopic === topic.id && <ArrowRight size={16} className="text-indigo-500 flex-shrink-0 md:w-[18px] md:h-[18px]" />}
                </button>
              ))}
            </nav>
            <div className="p-3 bg-slate-50 border-t border-slate-200 text-[10px] md:text-xs text-slate-500 text-center">
              *Pilih materi untuk mulai belajar.
            </div>
          </div>
        </aside>

        {/* CONTENT AREA */}
        <section className="flex-grow min-w-0 print:w-full">
          
          {currentTopicData.isCover ? (
            <CoverPage onStart={() => handleTopicChange('dasar')} />
          ) : (
            <>
              {/* Theory / Tutor Section */}
              <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-5 md:p-8 mb-6 md:mb-8 relative overflow-hidden print:shadow-none print:border-none print:p-0 print:mb-6">
                <div className="absolute top-0 left-0 w-1.5 md:w-2 h-full bg-indigo-500 print:hidden"></div>
                
                <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-4 mb-5 md:mb-6 pb-5 md:pb-6 border-b border-slate-100 print:hidden">
                  <div className="p-3 md:p-4 bg-indigo-50 text-indigo-600 rounded-xl md:rounded-2xl border border-indigo-100 shadow-sm self-start">
                    {currentTopicData.icon}
                  </div>
                  <div>
                    <span className="text-[10px] md:text-xs font-bold tracking-widest text-slate-400 uppercase">
                      {currentTopicData.isExam ? "EVALUASI AKHIR" : "Teori Dasar & Tips"}
                    </span>
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-800 mt-1">{currentTopicData.title}</h2>
                  </div>
                </div>
                
                <div className="prose max-w-none text-slate-800 leading-relaxed text-sm md:text-base break-words">
                  {currentTopicData.theory}
                </div>
              </div>

              {/* Practice Problems Section */}
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 md:mb-6 gap-2 print:hidden">
                  <h3 className="text-lg md:text-2xl font-extrabold text-slate-800 flex items-center gap-2 md:gap-3">
                    <span className="bg-gradient-to-br from-indigo-600 to-blue-700 text-white w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl shadow flex items-center justify-center text-xs md:text-sm border border-indigo-400 flex-shrink-0">
                      {currentTopicData.problems.length}
                    </span> 
                    {currentTopicData.isExam ? "Soal Ujian" : "Bank Soal Olimpiade"}
                  </h3>
                  {!currentTopicData.isExam && (
                    <span className="text-xs md:text-sm font-medium text-slate-500 bg-white px-2 py-1 md:px-3 md:py-1.5 rounded-full border border-slate-200 shadow-sm inline-block self-start sm:self-auto">
                      Klik soal untuk pembahasan
                    </span>
                  )}
                </div>
                
                <div className="space-y-0 relative">
                  {/* Timeline line visual effect (hidden on mobile) */}
                  <div className="absolute left-9 top-10 bottom-10 w-0.5 bg-slate-200 -z-10 hidden md:block print:hidden"></div>
                  
                  {currentTopicData.problems.map((problem, index) => (
                    <div key={index} className="relative z-0">
                      <ProblemCard 
                        problem={problem} 
                        index={index} 
                        isExam={currentTopicData.isExam}
                        globalReveal={showAllExamAnswers} 
                      />
                    </div>
                  ))}
                </div>

                {/* ACTION BAR KHUSUS MODE UJIAN */}
                {currentTopicData.isExam && (
                  <div className="mt-6 md:mt-8 bg-slate-800 p-5 md:p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl print:hidden border-t-4 border-indigo-500">
                    <div className="text-white text-center md:text-left">
                      <h3 className="font-bold text-base md:text-lg flex items-center justify-center md:justify-start gap-2"><Award className="text-yellow-400 w-5 h-5 md:w-6 md:h-6" /> Ujian Selesai?</h3>
                      <p className="text-xs md:text-sm text-slate-300 mt-1 md:mt-0">Klik tombol di bawah/samping untuk mengoreksi.</p>
                    </div>
                    <button
                      onClick={() => setShowAllExamAnswers(!showAllExamAnswers)}
                      className={`w-full md:w-auto px-5 py-3 md:px-6 md:py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg text-sm md:text-base ${
                        showAllExamAnswers 
                          ? "bg-slate-700 hover:bg-slate-600 text-white border border-slate-500" 
                          : "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white"
                      }`}
                    >
                      {showAllExamAnswers ? (
                        <><EyeOff size={18} className="md:w-5 md:h-5" /> Tutup Pembahasan</>
                      ) : (
                        <><Eye size={18} className="md:w-5 md:h-5" /> Kunci Jawaban</>
                      )}
                    </button>
                  </div>
                )}
                
              </div>
            </>
          )}
        </section>
      </main>
      
      {/* FOOTER */}
      <footer className="mt-12 md:mt-16 bg-slate-900 border-t-4 border-indigo-500 text-center py-8 md:py-10 relative overflow-hidden print:hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==')] opacity-30"></div>
        <div className="relative z-10 flex flex-col items-center px-4">
          <Award className="text-yellow-500 mb-2 md:mb-3 w-8 h-8 md:w-10 md:h-10" />
          <h2 className="text-lg md:text-xl font-bold text-white tracking-wide">SURYA CHANDRA 2026</h2>
          <p className="text-slate-400 mt-2 text-xs md:text-sm max-w-md mx-auto leading-relaxed italic">
            "Kombinatorika bukan tentang menghitung dengan cepat, tapi menghitung tanpa ada satupun kemungkinan yang terlewat."
          </p>
        </div>
      </footer>
    </div>
  );
}