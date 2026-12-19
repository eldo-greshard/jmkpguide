// Isi dan latihan halaman peraturan
{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const N=t=>`<button class="n">${t}</button>`;
const table=(id,rows)=>{const el=$('#r-'+id),h=[...el.closest('table').tHead.rows[0].cells].map(c=>c.textContent);
  el.innerHTML=rows.map(r=>'<tr>'+r.map((c,i)=>`<td data-l="${h[i]}">${c}</td>`).join('')+'</tr>').join('')};

table('modul',[
 ['1 dan 2. Keamanan pangan dan bahaya','PP 86/2019 jo. PP 1/2026; Tabel 23 Lampiran 2/2023','Jenis bahaya dan batas cemarannya'],
 ['3. Air dan lingkungan','Lampiran 2/2023, media air dan fasilitas sanitasi','E. coli air, sampah, grease trap'],
 ['4. Enam prinsip','Lampiran 2/2023, hlm. 59–62','Suhu, waktu, FIFO/FEFO'],
 ['5. Higiene personal','Lampiran 2/2023, hlm. 58–59; Permenkes 11/2025, hlm. 515','Periksa kesehatan dan sertifikat'],
 ['6. Pencucian alat dan bahan kimia','Lampiran 2/2023, hlm. 56–57','Tiga proses cuci, label bahan kimia'],
 ['7. Pengendalian vektor','Lampiran 2/2023, hlm. 57','Tidak ada tanda hama, ada jadwal']]);
table('dukung',[
 ['<b>UU 18/2012</b> tentang Pangan','Ditanya payung hukum pangan paling atas'],
 ['<b>PP 86/2019 jo. PP 1/2026</b> tentang Keamanan Pangan','Keracunan pangan: definisi KLB dan kewajiban melapor (Pasal 72)'],
 ['<b>PP 28/2025</b> tentang Perizinan Berusaha Berbasis Risiko','Ditanya mengapa SLHS diajukan lewat OSS'],
 ['<b>Permenkes 2/2013</b> tentang KLB Keracunan Pangan','Penanganan kejadian keracunan. Jangan tertukar dengan 2/2023'],
 ['<b>Permenkes 1/2026</b> tentang KLB, Wabah, dan Krisis Kesehatan','Aturan umum KLB. Tidak mencabut Permenkes 2/2013'],
 ['<b>Permenkes 033/2012</b> tentang Bahan Tambahan Pangan','Boraks, formalin, pewarna tekstil, dan takaran BTP']]);

$('#r-groups').innerHTML=[
 ['Jarak rak','Dari yang dekat ke yang jauh.',[[N('5 cm'),'dari dinding'],[N('15 cm'),'dari lantai'],[N('60 cm'),'dari langit-langit']],'Lampiran 2/2023, hlm. 60'],
 ['Keluarga angka 2','Banyak batas waktu memakai angka 2.',[[N('2 × 24 jam'),'sampel pertinggal di kulkas, 1 porsi tiap menu (hlm. 61)'],[N('2 kali setahun'),'pengawasan internal dengan formulir IKL (hlm. 92)'],[N('2 bulan'),'masa pakai hasil uji lab untuk SLHS (Permenkes 11/2025, hlm. 518)'],[N('2 m²'),'lantai bebas per penjamah, jasa boga B dan C (hlm. 55)']],'Lampiran 2/2023, kecuali disebut lain'],
 ['Batas kuman dan kimia','Tabel 23 ditambah tabel air.',[[N('&lt; 3,6 MPN/g atau &lt; 1,1 CFU/g'),'<i>E. coli</i> pangan siap saji'],[N('0 CFU/100 ml'),'<i>E. coli</i> dan total coliform dalam air'],[N('Negatif/25 g'),'boraks, formalin, rhodamin B, metanil yellow, Salmonella, Listeria'],[N('< 100 CFU/g'),'<i>S. aureus</i> dan <i>B. cereus</i>']],'Lampiran 2/2023, hlm. 29, 33, 52–53'],
 ['Orang dan bangunan','',[[N('1 kali setahun'),'periksa kesehatan penjamah'],[N('50%'),'penjamah bersertifikat, minimal, untuk SLHS'],[N('110–220–540'),'lux, batas paling terang: area lain, ruang kerja, persiapan pangan'],[N('1 × 24 jam'),'sampah dikosongkan minimal']],'Lampiran 2/2023, hlm. 55–59; Permenkes 11/2025, hlm. 515']
].map(([h,d,l,s])=>`<div class="card"><h3>${h}</h3>${d?`<p class="hint">${d}</p>`:''}<ul>${l.map(x=>`<li>${x[0]} ${x[1]}</li>`).join('')}</ul><p class="src">${s}</p></div>`).join('');

table('izin',[
 ['Nilai IKL minimal',N('80'),N('80')],
 ['Lama penerbitan',N('30 hari'),N('15 hari')],
 ['Ajukan perpanjangan, paling lambat',N('3 bulan sebelum habis'),N('2 bulan sebelum habis')],
 ['Masa berlaku',N('5 tahun'),N('2 tahun')],
 ['Penjamah pangan','Sertifikat kursus atau kompetensi, minimal '+N('50%'),'Penyuluhan untuk semua penjamah'],
 ['Uji laboratorium','Wajib','Tidak tercantum sebagai dokumen wajib'],
 ['Contoh usaha','Restoran, jasa boga, kafe, depot air minum','Warung makan, makanan keliling, tahu, tempe, es']]);

table('beda',[
 ['Makanan panas saat disajikan','≥ 63°C','≥ 60°C (hlm. 62)','“Minimal 60°C; target internal saya 63°C.”'],
 ['Makanan matang dingin saat diangkut','< 10°C','≤ 4°C (hlm. 62)','Sebut ≤ 4°C. Angka modul lebih longgar.'],
 ['Pemanasan ulang','Minimal 70°C','Wajib setelah 4 jam di suhu ruang, tanpa angka suhu (hlm. 62)','Sebut 70°C sebagai acuan modul, bukan Permenkes.'],
 ['Batas 4 jam','Untuk makanan di atas 60°C','Untuk pangan mudah rusak di suhu ruang (hlm. 62)','Jelaskan kondisi suhunya, jangan hanya “4 jam”.'],
 ['Sertifikat penjamah','Tidak dibahas','Lampiran 2/2023: memiliki sertifikat. Permenkes 11/2025: minimal 50% untuk SLHS','“Syarat SLHS minimal 50%, target saya semua.”'],
 ['Pengawasan IKL internal','Tidak dibahas','Dilakukan 2 kali setahun (2/2023, hlm. 92); dilaporkan 1 kali setahun (11/2025, hlm. 520)','“Saya lakukan dua kali, saya laporkan sekali.”']]);
table('lama',[
 ['Permenkes 1096/2011','Higiene sanitasi jasa boga','Lampiran Permenkes 2/2023'],
 ['Kepmenkes 1098/2003','Rumah makan dan restoran','Lampiran Permenkes 2/2023'],
 ['Kepmenkes 942/2003','Makanan jajanan','Lampiran Permenkes 2/2023'],
 ['Permenkes 492/2010 dan 32/2017','Kualitas air minum dan air higiene sanitasi','Lampiran Permenkes 2/2023'],
 ['Permenkes 43/2014','Depot air minum','Lampiran Permenkes 2/2023'],
 ['Permenkes 14/2021 dan 17/2024','Standar perizinan, untuk hal yang kini diatur 11/2025','Permenkes 11/2025'],
 ['Permenkes 1501/2010','Penyakit yang dapat menimbulkan wabah','Permenkes 1/2026']]);

/* q: id tetap dipakai untuk menyimpan tanda "sudah bisa" */
const Q=[
 ['dasar',1,'Apa dasar hukum higiene sanitasi pangan siap saji yang Anda gunakan?','Permenkes 3/2026 Pasal 57 mewajibkan pengelola tempat pengelolaan pangan. Ukurannya ada di Lampiran Permenkes 2/2023. Izinnya, yaitu SLHS dan Label HSP, diatur Permenkes 11/2025.','Apakah Permenkes 2/2023 masih berlaku? Sebagian. Pasal 12, 21, 23, 29, 32, 39, 45 dan Lampirannya masih berlaku.'],
 ['enam',1,'Sebutkan enam prinsip higiene sanitasi pangan.','PSO-SAS: pemilihan/penerimaan bahan, penyimpanan bahan, pengolahan, penyimpanan pangan matang, pengangkutan, dan penyajian.','Mana yang paling kritis di tempat Anda? Pilih satu, lalu jelaskan dengan bukti dari kasus.'],
 ['suhu',1,'Berapa suhu aman pangan panas dan dingin?','Panas 60°C atau lebih saat diangkut dan disajikan. Pangan matang dingin diangkut pada 4°C atau kurang. Beku pada −18°C atau lebih rendah.','Bagaimana jika makanan tiba pada 45°C? Tahan, jangan disajikan dulu, periksa lama waktunya, putuskan dengan kriteria tertulis, lalu catat.'],
 ['empatjam',1,'Berapa lama makanan matang boleh berada di suhu ruang?','Pangan matang yang mudah rusak harus sudah dikonsumsi 4 jam setelah matang. Bila masih akan dikonsumsi, harus dipanaskan ulang.','Dihitung sejak kapan? Sejak matang, bukan sejak tiba di pelanggan. Karena itu jam matang harus dicatat.'],
 ['slhs',1,'Apa syarat mendapatkan SLHS?','Perizinan berusaha (misalnya NIB), penilaian mandiri dengan formulir IKL, sertifikat pengelola dan minimal 50% penjamah, keterangan sehat penjamah, hasil IKL minimal 80, dan hasil uji laboratorium. Diajukan lewat OSS.','Berapa lama hasil lab berlaku? Paling lama 2 bulan sejak tanggal hasil pemeriksaan.'],
 ['beda',1,'Apa beda SLHS dan Label HSP?','Keduanya bukti pemenuhan persyaratan kesehatan. SLHS antara lain untuk restoran dan jasa boga, dengan uji laboratorium dan sertifikat penjamah. Label HSP antara lain untuk warung makan dan makanan keliling, cukup dengan penyuluhan. Nilai IKL minimal keduanya 80.','Restoran dan jasa boga muncul di kedua daftar. Bagaimana memilihnya? Saya memastikan KBLI dan skala usaha di OSS atau Dinas Kesehatan.'],
 ['sampel',1,'Bagaimana aturan sampel pertinggal (bank sample)?','Jasa boga menyimpan 1 porsi dari setiap menu di kulkas selama 2 × 24 jam. Gunanya untuk konfirmasi bila terjadi KLB keracunan pangan.','Apa yang Anda tulis pada label? Nama menu, tanggal, jam, dan batch, supaya dapat ditelusuri. Rincian label ini praktik baik, bukan bunyi Permenkes.'],
 ['klb',1,'Sebanyak 26 orang mual dan diare setelah makan. Apa tindakan Anda?','Pastikan korban ditangani, laporkan ke fasilitas pelayanan kesehatan dan koordinasi dengan Dinas Kesehatan, hentikan distribusi, amankan sisa makanan dan sampel pertinggal, kumpulkan catatan suhu dan distribusi. PP 1/2026 Pasal 72: dugaan keracunan pada lebih dari 1 orang harus dilaporkan ke fasilitas pelayanan kesehatan.','Apakah ini sudah KLB keracunan pangan? Belum bisa dipastikan. Definisinya dua orang atau lebih dengan gejala serupa, dan analisis epidemiologi membuktikan pangan sebagai sumbernya.'],
 ['air',1,'Apa syarat air untuk pengolahan pangan?','E. coli dan total coliform harus 0 CFU/100 ml menurut tabel air pada Lampiran Permenkes 2/2023. Air pengolahan ikut diuji laboratorium untuk SLHS.','Hasil uji sumur bor menemukan E. coli. Apa langkah Anda? Hentikan pemakaian untuk pangan, pakai sumber yang memenuhi syarat, perbaiki dan disinfeksi, lalu uji ulang.'],
 ['sehat',1,'Apa ketentuan kesehatan dan kompetensi penjamah pangan?','Bebas penyakit menular, tidak mengolah pangan saat sakit, periksa kesehatan minimal 1 kali setahun, dan memakai celemek, masker, serta tutup kepala. Untuk SLHS, minimal 50% penjamah bersertifikat.','Ada penjamah yang diare tetapi tetap ingin bekerja? Tidak boleh mengolah pangan sampai sehat kembali.'],
 ['parameter',1,'Parameter apa yang diuji pada pangan siap saji?','Wajib biologi: E. coli kurang dari 3,6 MPN/g atau kurang dari 1,1 CFU/g. Kimia: boraks, formalin, metanil yellow, dan rhodamin B negatif, sesuai risiko jenis pangannya.','Kapan Salmonella diuji? Salmonella termasuk parameter khusus, jadi diuji sesuai risiko atau kondisi tertentu.'],
 ['simpan',0,'Bagaimana cara menyimpan bahan pangan di gudang?','Rak sekitar 15 cm dari lantai, 5 cm dari dinding, 60 cm dari langit-langit. Suhu gudang kering di bawah 25°C. Terapkan FIFO dan FEFO.','Apa beda FIFO dan FEFO? FIFO: yang masuk dulu dipakai dulu. FEFO: yang kedaluwarsanya paling dekat dipakai dulu.'],
 ['thaw',0,'Bagaimana mencairkan bahan beku dengan benar?','Tiga cara: pindahkan ke lemari pendingin sekitar 8–9 jam, pakai microwave, atau pakai air mengalir. Bahan tetap tertutup atau terbungkus.','Mengapa tidak di suhu ruang? Bagian luar masuk suhu bahaya saat bagian dalam masih beku. Pangan matang beku yang sudah dilunakkan juga tidak boleh dibekukan lagi.'],
 ['gol',0,'Jasa boga 1.600 porsi per hari termasuk golongan apa?','Golongan B, bila melayani masyarakat umum di atas 750 porsi per hari. Golongan A paling banyak 750 porsi. Golongan C melayani angkutan umum internasional dan pesawat udara (Lampiran 2/2023, hlm. 51).','Apa akibatnya? Ada syarat khusus golongan B dan C, misalnya lantai bebas 2 m² per penjamah, termometer yang akurat, dan jadwal pemeliharaan.'],
 ['internal',0,'Seberapa sering Anda melakukan pengawasan internal?','Dua kali setahun dengan formulir IKL, menurut Lampiran Permenkes 2/2023. Setelah punya SLHS, hasil IKL dilaporkan setiap tahun dan pengujian sampel dilaporkan 2 tahun sekali.','Apakah cukup? Tidak. Suhu dan kebersihan tetap dipantau harian sebagai kendali internal.'],
 ['sanksi',0,'Apa sanksi bila tidak memenuhi ketentuan?','Permenkes 3/2026 Pasal 90: teguran lisan, teguran tertulis, penghentian sementara, sampai pencabutan izin. Untuk perizinan, Permenkes 11/2025 Pasal 28 juga memuat denda administratif.','Berapa lama waktu perbaikan setelah peringatan pertama? Paling lambat 14 hari (Permenkes 11/2025 Pasal 30).'],
 ['pindah',0,'Dapur pindah lokasi. Apakah SLHS lama masih bisa dipakai?','Tidak. Perubahan alamat yang mengubah koordinat lokasi wajib diajukan sebagai SLHS baru (Permenkes 11/2025, hlm. 519).','Apa yang Anda siapkan lebih dulu? Penilaian mandiri IKL di lokasi baru, lalu menutup temuan sebelum inspeksi.'],
 ['angkut',0,'Apa syarat mengangkut makanan matang?','Kendaraan khusus pangan matang, bersih, tidak diisi penuh, suhu panas 60°C atau lebih dan dingin 4°C atau kurang, serta ada dokumentasi pengangkutan.','Kendaraan tidak punya pemanas? Pakai wadah berinsulasi yang sudah diuji, ukur suhu saat muat dan tiba, dan batasi waktunya.'],
 ['cuci',0,'Bagaimana proses pencucian peralatan?','Permenkes menyebut tiga proses: pencucian, pembersihan, dan sanitasi. Tempatnya terpisah dari pencucian bahan pangan. Modul merincinya menjadi enam langkah.','Bagaimana Anda memverifikasi hasilnya? Periksa secara visual, raba, dan cium seperti di modul, lalu uji usap bila risikonya tinggi.'],
 ['hama',0,'Apa persyaratan pengendalian vektor?','Tidak ada vektor atau tanda keberadaannya, dan ada dokumentasi atau jadwal pengendalian.','Bahan kimianya disimpan di mana? Berlabel dan terpisah dari penyimpanan bahan, pengolahan, dan penyajian pangan.']
];
const KEY='hafalan-hsp-bisa'; let ok=new Set();
try{ok=new Set(JSON.parse(localStorage.getItem(KEY))||[])}catch{}
$('#r-list').innerHTML=Q.map(([id,hi,q,a,p])=>`<details id="q-${id}"><summary><span class="tag ${hi?'hi':''}">${hi?'Paling mungkin':'Mungkin'}</span><span>${q}</span></summary><div class="ans"><p>${a}</p><div class="probe"><b>Pertanyaan lanjutan:</b> ${p}</div><div><button class="btn" data-ok="${id}">Saya sudah bisa</button></div></div></details>`).join('');
const on=b=>b.getAttribute('aria-pressed')==='true';
const draw=()=>{for(const [id,hi] of Q){const d=$('#q-'+id),y=ok.has(id);d.classList.toggle('done',y);d.querySelector('[data-ok]').setAttribute('aria-pressed',y);d.hidden=(on($('#r-top'))&&!hi)||(on($('#r-left'))&&y)}
  $('#r-count').textContent=`${ok.size} dari ${Q.length} sudah bisa`};
for(const b of [$('#r-top'),$('#r-left')])b.onclick=()=>{b.setAttribute('aria-pressed',!on(b));draw()};
$('#r-list').onclick=e=>{const id=e.target.dataset.ok;if(!id)return;ok.has(id)?ok.delete(id):ok.add(id);try{localStorage.setItem(KEY,JSON.stringify([...ok]))}catch{}draw()};
$('#r-rand').onclick=()=>{const c=$$('#r-list details').filter(d=>!d.hidden);if(!c.length)return;$$('#r-list details').forEach(d=>d.open=false);const d=c[Math.floor(Math.random()*c.length)];d.scrollIntoView({block:'center'});d.querySelector('summary').focus()};
draw();

$('#r-hide').onclick=e=>{const h=!on(e.currentTarget);e.currentTarget.setAttribute('aria-pressed',h);e.currentTarget.textContent=h?'Tampilkan semua angka':'Sembunyikan angka';$('#v-angka').classList.toggle('hide',h);$$('.n').forEach(n=>{n.classList.remove('show');h?n.setAttribute('aria-label','Angka tersembunyi, tekan untuk membuka'):n.removeAttribute('aria-label')})};
$('#v-angka').addEventListener('click',e=>{const n=e.target.closest('.n');if(n&&$('#v-angka').classList.contains('hide')){n.classList.toggle('show');n.classList.contains('show')?n.removeAttribute('aria-label'):n.setAttribute('aria-label','Angka tersembunyi, tekan untuk membuka')}});
}
