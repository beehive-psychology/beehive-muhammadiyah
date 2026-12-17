const programs=[
['Pembelajaran','Tugas bertingkat dengan tujuan yang sama','Guru kelas dan koordinator kurikulum','Pilih satu kompetensi, misalnya menjelaskan alasan di balik jawaban. Nilai satu tugas awal dengan rubrik bersama dan catat jenis bantuan yang dibutuhkan.','Selama empat pekan, tawarkan contoh bertahap, tugas mandiri, dan tantangan pengayaan. Siswa boleh berpindah pilihan sesuai kemajuan.','Berikan tugas setara dengan rubrik yang sama. Bandingkan proporsi siswa yang dapat menjelaskan alasan secara mandiri. Tinjau contoh jawaban yang masih memerlukan bantuan.','Jika siswa masih kesulitan pada langkah yang sama, perbaiki contoh dan uji kembali sebelum memperluas program.'],
['Minat & karier','Eksplorasi peran lintas minat','Guru BK dan pembina ekstrakurikuler','Petakan kegiatan yang tersedia. Tanyakan secara anonim kegiatan yang ingin dicoba siswa dan hambatan untuk ikut.','Adakan proyek kecil seperti audit sampah sekolah. Siswa bergilir mengamati, mengolah data, merancang poster dan mempresentasikan solusi.','Bandingkan jumlah siswa yang bisa menyebut dua bidang berbeda beserta alasannya sebelum dan sesudah proyek. Kumpulkan pilihan kegiatan berikutnya.','Jika banyak siswa ingin mencoba bidang yang belum tersedia, adakan sesi pengenalan bersama alumni sebelum membuka kegiatan rutin.'],
['Relasi sosial','Membangun rasa diterima di kelas','Wali kelas dan tim BK','Catat pola keterlibatan saat kerja kelompok. Gunakan pertanyaan anonim seperti “Apakah kamu mendapat kesempatan berbicara saat diskusi?” Sediakan jalur pribadi untuk meminta bantuan.','Rotasikan peran fasilitator, pencatat, dan penyaji. Setiap pekan, beri waktu refleksi singkat tentang pengalaman bekerja bersama.','Ulangi pertanyaan awal dan bandingkan persentase jawaban positif serta catatan keterlibatan kelas. Gunakan ringkasan kelompok tanpa nama.','Bila partisipasi belum merata, sesuaikan pembagian peran. Segera tindak lanjuti laporan bahaya atau perundungan sesuai prosedur sekolah tanpa menunggu evaluasi.']
]
function setPlan(i){
 document.querySelectorAll('#choices button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 document.querySelectorAll('.plan').forEach((p,j)=>p.hidden=i!==j)
}
$('#choices').innerHTML=programs.map(([name],i)=>`<button onclick="setPlan(${i})">${name}</button>`).join('')
$('#plans').innerHTML=programs.map(([name,title,owner,a,b,c,d])=>`<div class="plan"><h3>${title}</h3><p>Penanggung jawab · ${owner}</p><div class="steps">${[a,b,c].map((step,i)=>`<div><small>HARI ${['1–30','31–60','61–90'][i]}</small><b>${['Petakan kebutuhan','Uji di kelas','Tinjau hasil'][i]}</b>${step}</div>`).join('')}</div><aside><b>Keputusan sekolah</b> · ${d}</aside></div>`).join('')
setPlan(0)
function note(target,meaning,action,i){
 target.insertAdjacentHTML('beforeend',`<div class="reading"><div><b>Makna bagi sekolah</b>${meaning}</div><div><b>Langkah pertama</b>${action}<a href="#aksi" onclick="setPlan(${i})">Rencana 90 hari · ${programs[i][0]} ↓</a></div></div>`)
}
note($('#kognitif'),'Sebaran skor menunjukkan kebutuhan yang mungkin beragam dalam satu sekolah. Skor kelompok belum menjelaskan kesulitan belajar seorang anak.','Cocokkan dengan tugas kelas. Siapkan bantuan bertahap dan pengayaan untuk tujuan belajar yang sama tanpa membagi siswa secara permanen.',0)
const chapters=document.querySelectorAll('#story>div')
note(chapters[0],'Selisih antara kelas 2 dan 3 bertepatan dengan pergantian alat tes. Membaca grafik ini sebagai penurunan kemampuan dapat mengarahkan program ke sasaran yang keliru.','Minta guru kelas 2 dan 3 meninjau contoh tugas transisi bersama. Tentukan keterampilan yang perlu dilatih berdasarkan pekerjaan siswa.',0)
note(chapters[1],'Selisih rerata kelas 7 belum menjelaskan pengaruh sekolah asal. Dua siswa dari kelompok yang sama pun bisa membutuhkan dukungan berbeda.','Gunakan tugas orientasi yang sama bagi seluruh siswa. Tawarkan klinik belajar dan proyek pengayaan berdasarkan hasil tugas tersebut.',0)
note(chapters[2],'Persentase jawaban benar pada soal numerik mencapai 41%, sedangkan soal abstrak 76%. Tingkat kesulitan tiap bidang bisa berbeda. Hasil ini memberi arah untuk meninjau soal yang menantang.','Guru dapat mencoba latihan membaca tabel dan menjelaskan langkah berhitung. Tinjau apakah hambatan muncul saat memahami soal, memilih operasi, atau menghitung.',0)
function interpret(id){
 const interest=id==='interest',i=$('#'+id).selectedIndex
 const v=(interest?interests:sdq)[i],max=Math.max(...v)
 const labels=interest?['Realistic','Investigative','Artistic','Social','Enterprising','Conventional']:['emosi','perilaku','hiperaktivitas','hubungan teman sebaya','prososial']
 const top=labels.filter((_,k)=>v[k]===max).join(', ')
 const box=$(interest?'#profile':'#scales')
 box.querySelector('.reading')?.remove()
 if(interest)note(box,schools[i]+' · '+top+' memiliki porsi terbesar dalam catatan minat ('+max+'%). Minat dapat berubah seiring pengalaman dan tidak menentukan pilihan karier siswa.',v[3]===max?'Padukan kegiatan sosial dengan eksplorasi ilmiah. Misalnya, siswa mewawancarai teman, mengolah hasilnya, lalu mengusulkan perbaikan lingkungan sekolah.':'Coba proyek pengelolaan perpustakaan. Ajak siswa bergiliran menata koleksi, mewawancarai pembaca, dan merancang kampanye membaca.',1)
 else note(box,schools[i]+' · Proporsi tertinggi pada kategori yang perlu diperhatikan terdapat pada aspek '+top+' ('+max+'%). SDQ merupakan skrining awal. Angka ini tidak menetapkan diagnosis atau membuktikan perundungan.',i===2?'Amati bagaimana siswa menyampaikan emosi, mengikuti kesepakatan kelas, dan bergabung dengan teman. Bahas kebutuhan dukungan secara pribadi bersama guru BK dan orang tua.':'Amati siapa yang mendapat kesempatan berpartisipasi dalam kerja kelompok. Dengarkan pengalaman siswa secara pribadi dan sediakan cara aman untuk meminta bantuan.',2)
}
for(const id of ['interest','social']){
 const el=$('#'+id),initial=el.onchange
 el.onchange=()=>{initial();interpret(id)}
 interpret(id)
}
