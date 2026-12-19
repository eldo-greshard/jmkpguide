// Kamus istilah: satu sumber untuk halaman Kamus dan daftar "Arti istilah" di halaman lain.
// Isi tiap baris: [istilah, pola pencarian, arti sederhana]
const ISTILAH=[
 ['Kata dalam peraturan',[
  ['Permenkes',/Permenkes/,'Peraturan Menteri Kesehatan. “Permenkes 2/2023” artinya peraturan nomor 2 yang dibuat tahun 2023.'],
  ['UU dan PP',/\b(UU|PP) \d/,'Undang-Undang dan Peraturan Pemerintah. Kedudukannya di atas Permenkes. Permenkes mengatur rincian teknisnya.'],
  ['Pasal',/\bPasal/,'Bagian bernomor di isi utama peraturan, berisi kalimat aturan. Seperti nomor bab di buku.'],
  ['Lampiran',/Lampiran/,'Bagian belakang peraturan yang berisi rincian: tabel, angka, dan cara. Contoh: suhu 60°C ditulis di Lampiran, bukan di Pasal.'],
  ['Dicabut sebagian',/dicabut|mencabut/i,'Dicabut artinya tidak berlaku lagi. Dicabut sebagian artinya ada bagian yang sudah tidak berlaku dan ada bagian yang masih berlaku.'],
  ['jo. (juncto)',/\bjo\./,'Dibaca “yunto”, artinya dibaca bersama. “PP 86/2019 jo. PP 1/2026” artinya PP 86/2019 yang sudah diubah oleh PP 1/2026.'],
  ['Tanda ≥, ≤, &lt;',/[≥≤<]/,'≥ 60 artinya 60 atau lebih. ≤ 4 artinya 4 atau kurang. &lt; 25 artinya di bawah 25.'],
  ['hlm.',/hlm\./,'Singkatan “halaman”. Di panduan ini artinya halaman pada berkas PDF peraturan.']]],
 ['Surat dan izin usaha',[
  ['SLHS',/SLHS/,'Sertifikat Laik Higiene Sanitasi. Surat bukti bahwa tempat makan memenuhi syarat kebersihan dan kesehatan. Antara lain untuk restoran dan katering.'],
  ['Label HSP',/Label/,'Label Higiene Sanitasi Pangan. Bukti serupa SLHS dengan syarat lebih ringan. Antara lain untuk warung makan dan makanan keliling.'],
  ['IKL',/\bIKL\b/,'Inspeksi Kesehatan Lingkungan. Pemeriksaan tempat memakai formulir daftar periksa yang menghasilkan nilai. Nilai minimal 80.'],
  ['Penilaian mandiri',/penilaian mandiri/i,'Anda memeriksa tempat sendiri lebih dulu dengan formulir, sebelum petugas datang.'],
  ['Pengawasan internal',/pengawasan (IKL )?internal/i,'Pemeriksaan oleh pihak tempat usaha sendiri, bukan oleh petugas pemerintah.'],
  ['OSS',/\bOSS\b/,'Online Single Submission. Situs pemerintah untuk mengurus izin usaha.'],
  ['NIB',/\bNIB\b/,'Nomor Induk Berusaha. Nomor identitas usaha, seperti KTP untuk usaha.'],
  ['KBLI',/\bKBLI\b/,'Klasifikasi Baku Lapangan Usaha Indonesia. Kode angka yang menunjukkan jenis usaha, misalnya restoran atau katering.'],
  ['Denda administratif',/denda administratif/i,'Denda uang yang dikenakan pemerintah karena melanggar aturan izin, bukan hukuman penjara.']]],
 ['Orang dan tempat',[
  ['Tempat pengelolaan pangan (TPP)',/tempat pengelolaan pangan|\bTPP\b/i,'Semua tempat yang menyiapkan makanan atau minuman untuk orang lain: restoran, katering, kantin, warung, depot air minum.'],
  ['Penjamah pangan',/penjamah/i,'Orang yang memegang atau menyentuh makanan dan alatnya: juru masak, petugas cuci piring, petugas pengemasan.'],
  ['Jasa boga',/jasa boga/i,'Katering: usaha yang memasak lalu mengantar makanan ke tempat pemesan.'],
  ['Golongan A, B, C',/golongan [ABC]|boga [ABC]/i,'Pembagian katering. A: paling banyak 750 porsi sehari. B: di atas 750 porsi sehari. C: untuk angkutan umum internasional dan pesawat.'],
  ['Fasilitas pelayanan kesehatan',/fasilitas pelayanan kesehatan/i,'Tempat berobat: puskesmas, klinik, rumah sakit.'],
  ['Dinas Kesehatan',/Dinas Kesehatan/,'Kantor pemerintah daerah yang mengurus kesehatan dan memeriksa tempat makan.']]],
 ['Keracunan dan kuman',[
  ['KLB keracunan pangan',/KLB/,'Kejadian Luar Biasa. Dua orang atau lebih sakit dengan gejala serupa setelah makan, dan penyelidikan membuktikan makanan itu penyebabnya.'],
  ['Analisis epidemiologi',/epidemiologi/i,'Penyelidikan petugas kesehatan untuk mencari penyebab: siapa yang sakit, makan apa, kapan, dan siapa yang tidak sakit.'],
  ['E. coli',/E\. coli/,'Kuman dari kotoran manusia atau hewan. Bila ditemukan, artinya makanan atau air tercemar kotoran.'],
  ['Total coliform',/coliform/i,'Kelompok kuman yang dipakai sebagai tanda air tidak bersih. E. coli termasuk di dalamnya.'],
  ['Salmonella dan Listeria',/Salmonella|Listeria/,'Kuman penyebab sakit. Salmonella sering dari telur dan ayam mentah. Listeria masih bisa tumbuh di kulkas.'],
  ['S. aureus dan B. cereus',/S\. aureus|B\. cereus/,'S. aureus banyak terdapat di kulit, hidung, dan luka manusia. B. cereus sering ditemukan pada nasi yang lama di suhu ruang.'],
  ['MPN dan CFU',/\b(MPN|CFU)\b/,'Satuan untuk menghitung kuman di laboratorium. Makin besar angkanya, makin banyak kumannya. “0 CFU/100 ml” artinya kuman tidak ditemukan dalam 100 ml air.'],
  ['Parameter',/parameter/i,'Hal yang diperiksa di laboratorium, misalnya E. coli atau formalin. Parameter khusus hanya diperiksa bila ada risikonya.'],
  ['Boraks, formalin, rhodamin B, metanil yellow',/boraks|formalin|rhodamin|metanil/i,'Bahan kimia yang dilarang dalam makanan. Boraks untuk pembersih, formalin pengawet mayat, rhodamin B pewarna merah tekstil, metanil yellow pewarna kuning tekstil.'],
  ['BTP',/\bBTP\b|Bahan Tambahan Pangan/,'Bahan Tambahan Pangan, seperti pengawet, pemanis, dan pewarna. Yang diizinkan pun punya batas takaran.'],
  ['Vektor',/vektor/i,'Hewan pembawa penyakit, seperti lalat, kecoa, dan nyamuk. Tikus disebut binatang pembawa penyakit.']]],
 ['Pekerjaan di dapur',[
  ['Pangan siap saji',/siap saji/i,'Makanan atau minuman yang sudah bisa langsung dimakan.'],
  ['Zona atau suhu bahaya',/(zona|suhu) bahaya/i,'Suhu di antara dingin dan panas, kira-kira di atas 4°C sampai di bawah 60°C. Di suhu ini kuman cepat bertambah.'],
  ['Suhu ruang',/suhu ruang/i,'Suhu biasa di ruangan, tanpa kulkas dan tanpa pemanas.'],
  ['FIFO',/FIFO/,'First In, First Out: yang masuk dulu, dipakai dulu.'],
  ['FEFO',/FEFO/,'First Expired, First Out: yang paling dekat kedaluwarsa, dipakai dulu.'],
  ['Thawing',/thawing|mencairkan/i,'Mencairkan bahan beku sebelum dimasak, misalnya ayam beku.'],
  ['Sampel pertinggal (bank sample)',/sampel pertinggal|bank sample/i,'Satu porsi contoh dari tiap menu yang sengaja disimpan di kulkas. Bila ada yang sakit, contoh ini diperiksa di laboratorium.'],
  ['Batch',/\bbatch\b/i,'Satu kali masak. Nasi yang dimasak jam 6 dan jam 9 adalah dua batch berbeda.'],
  ['Ditelusuri',/ditelusuri/i,'Bisa dilacak balik: makanan ini dimasak kapan, oleh siapa, dari bahan mana.'],
  ['Distribusi',/distribusi/i,'Pengiriman atau pembagian makanan ke pelanggan.'],
  ['Wadah berinsulasi',/berinsulasi/i,'Kotak yang menahan suhu, seperti termos besar. Makanan panas lebih lama panas.'],
  ['Sanitasi alat dan disinfeksi',/dan sanitasi\.|disinfeksi/i,'Mematikan kuman setelah kotoran dibersihkan, misalnya dengan air panas atau klorin sesuai takaran.'],
  ['Uji usap',/uji usap/i,'Permukaan alat diusap dengan kapas steril, lalu kapasnya diperiksa di laboratorium untuk melihat ada kuman atau tidak.'],
  ['Verifikasi',/verifikasi/i,'Memeriksa kembali apakah pekerjaan benar-benar berhasil, bukan hanya sudah dikerjakan.'],
  ['Grease trap',/grease trap/i,'Alat penangkap lemak di saluran cuci piring, supaya lemak tidak menyumbat saluran.'],
  ['Lux',/\blux\b/i,'Satuan terang cahaya. Makin besar angkanya, makin terang.']]],
 ['Singkatan buatan panduan ini, jangan disebut ke asesor',[
  ['PSO-SAS',/PSO-SAS/,'Alat bantu hafalan, bukan istilah resmi. Huruf depan enam langkah: Pilih bahan, Simpan bahan, Olah, Simpan makanan matang, Angkut, Sajikan. Ke asesor, sebut “enam prinsip higiene sanitasi pangan”.'],
  ['Harus, Batas, Izin',/Harus, Batas, Izin/,'Pengingat tiga Permenkes: 3/2026 berisi keharusan, 2/2023 berisi batas angka, 11/2025 berisi izin.'],
  ['4A',/\b4A\b/,'Pengingat urutan menjawab: Aturan, Angka, Alasan, Aksi.']]]
];
const daftarArti=rows=>`<dl>${rows.map(([t,,d])=>`<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>`;
const istilahDalam=text=>ISTILAH.flatMap(([,rows])=>rows).filter(([,pola])=>pola.test(text));

{
const wadah=document.getElementById('r-kamus'),cari=document.getElementById('r-cari'),kosong=document.getElementById('r-kosong');
wadah.innerHTML=ISTILAH.map(([judul,rows])=>`<section><h2>${judul}</h2>${daftarArti(rows)}</section>`).join('');
cari.oninput=()=>{
  const q=cari.value.trim().toLowerCase();
  for(const s of wadah.children){
    const baris=[...s.querySelectorAll('dl>div')];
    for(const d of baris)d.hidden=!d.textContent.toLowerCase().includes(q);
    s.hidden=baris.every(d=>d.hidden);
  }
  kosong.hidden=[...wadah.children].some(s=>!s.hidden);
};
}
