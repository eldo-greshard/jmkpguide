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

const Q=TANYA_JAWAB;
const KEY='hafalan-hsp-bisa'; let ok=new Set();
try{ok=new Set(JSON.parse(localStorage.getItem(KEY))||[])}catch{}
const kartu=({id,hi,tanya,jawab,maksud,lanjut,balas,maksudLanjut})=>`<details id="q-${id}"><summary><span class="tag ${hi?'hi':''}">${hi?'Paling mungkin':'Mungkin'}</span><span>${tanya}</span></summary><div class="ans">
<p><b class="lbl">Jawaban untuk asesor</b>${jawab}</p>
<p class="maksud"><b class="lbl">Maksudnya</b>${maksud}</p>
<div class="probe"><p><b class="lbl">Asesor bisa bertanya lagi</b>${lanjut}</p><p><b class="lbl">Jawaban Anda</b>${balas}</p><p class="maksud"><b class="lbl">Maksudnya</b>${maksudLanjut}</p></div>
<div class="terms"></div>
<div><button class="btn" data-ok="${id}">Saya sudah bisa</button></div></div></details>`;
$('#r-list').innerHTML=Q.map(kartu).join('');
for(const d of $$('#r-list details')){const t=istilahDalam(d.textContent);if(t.length)d.querySelector('.terms').innerHTML='<b class="lbl">Arti istilah di atas</b>'+daftarArti(t)}
for(const d of $$('.reg>details.terms'))d.querySelector('.ans').innerHTML=daftarArti(istilahDalam(d.parentElement.textContent));
const on=b=>b.getAttribute('aria-pressed')==='true';
const draw=()=>{for(const {id,hi} of Q){const d=$('#q-'+id),y=ok.has(id);d.classList.toggle('done',y);d.querySelector('[data-ok]').setAttribute('aria-pressed',y);d.hidden=(on($('#r-top'))&&!hi)||(on($('#r-left'))&&y)}
  $('#r-count').textContent=`${ok.size} dari ${Q.length} sudah bisa`};
for(const b of [$('#r-top'),$('#r-left')])b.onclick=()=>{b.setAttribute('aria-pressed',!on(b));draw()};
$('#r-list').onclick=e=>{const id=e.target.dataset.ok;if(!id)return;ok.has(id)?ok.delete(id):ok.add(id);try{localStorage.setItem(KEY,JSON.stringify([...ok]))}catch{}draw()};
$('#r-rand').onclick=()=>{const c=$$('#r-list details').filter(d=>!d.hidden);if(!c.length)return;$$('#r-list details').forEach(d=>d.open=false);const d=c[Math.floor(Math.random()*c.length)];d.scrollIntoView({block:'center'});d.querySelector('summary').focus()};
draw();

$('#r-hide').onclick=e=>{const h=!on(e.currentTarget);e.currentTarget.setAttribute('aria-pressed',h);e.currentTarget.textContent=h?'Tampilkan semua angka':'Sembunyikan angka';$('#v-angka').classList.toggle('hide',h);$$('.n').forEach(n=>{n.classList.remove('show');h?n.setAttribute('aria-label','Angka tersembunyi, tekan untuk membuka'):n.removeAttribute('aria-label')})};
$('#v-angka').addEventListener('click',e=>{const n=e.target.closest('.n');if(n&&$('#v-angka').classList.contains('hide')){n.classList.toggle('show');n.classList.contains('show')?n.removeAttribute('aria-label'):n.setAttribute('aria-label','Angka tersembunyi, tekan untuk membuka')}});
}
