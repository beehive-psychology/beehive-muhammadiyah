const $=s=>document.querySelector(s),repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const colors=['#1c63be','#dedfe2','#cd383d'],categories=['Atas','Rata-rata','Bawah']
$('#legend').innerHTML=categories.map((n,i)=>`<div><i style="background:${colors[i]}"></i>${n}</div>`).join('')
let table=false
function render(){
$('#graph').setAttribute('aria-pressed',!table);$('#grid').setAttribute('aria-pressed',table)
$('#legend').style.display=table?'none':'flex'
const rows=counts.map((v,i)=>{
if($('#level').selectedIndex&&[1,1,1,2,3,3,4][i]!==$('#level').selectedIndex)return ''
let total=v.reduce((a,b)=>a+b)
if(table)return '<tr>'+[schools[i],tests[i],registered[i],total,...v,iq[i]].map(x=>'<td>'+x+'</td>').join('')+'</tr>'
return `<div class=row><div>${schools[i]}<em>${total.toLocaleString('id-ID')} hasil · ${tests[i]}</em></div><div class=bar>${v.map((n,j)=>n?`<span title="${categories[j]} · ${n} hasil · ${persen(n,total)}%" style="flex:${n};min-width:0;font-size:clamp(9px,1vw,13px);background:${colors[j]};color:${j===1?'#192539':'white'}" aria-label="${categories[j]} ${persen(n,total)}%"><b>${persen(n,total)}%</b></span>`:'').join('')}</div></div>`
}).join('')
const tabular='<table><tr><th>Kelompok</th><th>Alat</th><th>Terdaftar</th><th>Dievaluasi</th><th>Atas</th><th>Rata-rata</th><th>Bawah</th><th>Rerata IQ</th></tr>'+rows+'</table>'
$('#chart').innerHTML=table?tabular:rows
}
$('#level').onchange=render;$('#grid').onclick=()=>{table=true;render()};$('#graph').onclick=()=>{table=false;render()};render()
function bars(labels,v){return labels.map((l,i)=>`<div class=row>${l}<div style="display:grid;grid-template-columns:1fr 46px;gap:12px"><div class=bar><div style="background:#1c63be;width:${v[i]}%;height:15px;border-radius:5px"></div></div>${v[i]}%</div></div>`).join('')}
function story(i){
return i===0?'<h3>SD Muhammadiyah Plus · Proporsi kategori atas per kelas</h3><p>Kelas 1–2 memakai CPM, kelas 3–6 memakai CFIT 2A. Perbedaan alat dan norma dapat menjelaskan selisih antarkelas. Angka ini tidak menunjukkan penurunan kemampuan anak.</p>'+bars([223,192,174,155,181,194].map((n,j)=>'Kelas '+(j+1)+' · '+n+' siswa'),[91,93,60,42,30,22]):i===1?'<h3>SMP Muhammadiyah Plus · Selisih rata-rata IQ kedua kelompok sebesar 9,7 poin</h3><p>Dalam tes CFIT 3B kelas 7, rata-rata IQ 94 lulusan SD Muhammadiyah Plus adalah 116,1 dan 58 siswa lainnya 106,4. Selang kepercayaan 95% untuk selisih ini sebesar 4,8–14,5 poin. Penyebabnya belum diketahui.</p><p>Ke-94 lulusan juga tercatat saat kelas 6. Alat tes saat itu berbeda, sehingga perubahan skor belum menunjukkan perkembangan kemampuan. Pencocokan berdasarkan nama mungkin melewatkan sebagian lulusan.</p>':'<h3>SMA Saintek Ahmad Dahlan · Rata-rata IQ naik 6,5 poin pada 41 peserta kedua tes</h3><p>Rata-rata IQ berubah dari 93,9 menjadi 100,4. Skor 27 siswa naik, 2 tetap dan 12 turun. Pengalaman mengerjakan soal serta kecenderungan skor ekstrem kembali ke tengah dapat memengaruhi hasil. Rerata seluruh 42 peserta Tes 2 adalah 100,5.</p><h3>Tes bakat · Rata-rata jawaban benar pada Tes 2</h3>'+bars(['Abstrak','Bahasa','Verbal','Ruang','Mekanik','Numerik'],[76,66,61,57,55,41])+'<em>Jumlah soal tiap bidang diperkirakan dari total 54 soal dan format tes SMP Plus.</em>'
}
function matrix(headers,rows){
return '<div class="matrix" tabindex="0"><table><thead><tr>'+headers.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
}
const pct=v=>v.map(x=>x+'%')
$('#story').innerHTML='<div>'+story(0)+'<aside>Enam kelas ini mencakup dua kelompok tes. Kategori atas mencapai 92% di kelas 1–2 dan 38% di kelas 3–6.</aside></div><div>'+story(1)+matrix(['Asal siswa kelas 7','Peserta','Rata-rata IQ','Kategori atas'],[['SD Muhammadiyah Plus',94,'116,1','64%'],['Sekolah lain',58,'106,4','36%']])+'<aside>Pada kelompok 94 siswa, rata-rata IQ kelas 6 sebesar 104,6 memakai CFIT 2A. Di kelas 7 mereka memakai CFIT 3B. Seleksi masuk dan latar belakang keluarga juga dapat memengaruhi selisih antarkelompok.</aside></div><div>'+story(2).replace('<h3>Tes bakat',matrix(['Seluruh peserta','Atas','Rata-rata','Bawah'],[['Tes 1 · 42 siswa','17%','50%','33%'],['Tes 2 · 42 siswa','24%','55%','21%']])+'<h3>Perubahan berdasarkan kategori awal</h3>'+matrix(['Kategori Tes 1','Peserta','IQ Tes 1','IQ Tes 2','Selisih'],[['Bawah',14,'76,1','91,7','+15,6'],['Rata-rata',20,'98,4','103,2','+4,8'],['Atas',7,'116,6','109,7','−6,9']])+'<aside>Selang kepercayaan 95% untuk kenaikan rata-rata adalah 2,2–10,8 poin. Rekap awal tidak mencantumkan alat Tes 1 secara eksplisit. Skornya sesuai dengan norma CFIT 3B usia 14–16 tahun.</aside><h3>Tes bakat')+'</div>'
$('#ri').innerHTML=matrix(['Sekolah / angkatan','Realistic','Investigative','Artistic','Social','Enterprising','Conventional'],interests.map((v,i)=>[schools[i],...pct(v)]))+'<aside>SD dan MI menghitung semua tipe berkategori tinggi. SMP memakai satu minat dominan, SMA Saintek memakai huruf pertama kode RIASEC, dan kedua sekolah di Andong menghitung semua skor tertinggi yang seri.</aside><h3>Rincian minat per kelompok</h3>'
$('#sq').innerHTML=matrix(['Sekolah / angkatan','Anak','Emosi','Perilaku','Hiperaktif','Teman sebaya','Prososial'],sdq.map((v,i)=>[schools[i],['1.042',47,48][i],...pct(v)]))+'<h3>Rincian SDQ per kelompok</h3>'
let prev
window.onbeforeprint=()=>{prev=[$('#level').selectedIndex,table];$('#level').selectedIndex=0;table=true;render();$('#full').innerHTML=$('#chart').innerHTML;table=false;render()}
window.onafterprint=()=>{if(prev){[$('#level').selectedIndex,table]=prev;render()}}
for(let id of ['interest','social']){
let el=$('#'+id),m=id==='interest'
el.innerHTML=schools.slice(0,m?7:3).map(n=>'<option>'+n+'</option>').join('')
el.onchange=()=>{let i=el.selectedIndex;$(m?'#profile':'#scales').innerHTML=m?bars(['Realistic','Investigative','Artistic','Social','Enterprising','Conventional'],interests[i])+'<p>'+(i<3?'Semua tipe berkategori tinggi dihitung.':i===3?'Satu minat dominan per siswa.':i===4?'Huruf pertama kode RIASEC per siswa.':'Semua skor tertinggi yang seri dihitung.')+' Pembulatan dapat membuat total berbeda dari 100%.</p>':bars(['Emosi','Perilaku','Hiperaktivitas','Teman sebaya','Prososial'],sdq[i])+'<p>Jumlah peserta SDQ · '+['1.042',47,48][i]+' anak</p>'};el.onchange()
}

function active(){let links=[...document.querySelectorAll('nav a')],a=links.filter(x=>$(x.hash).getBoundingClientRect().top<160).pop()||links[0];if(innerHeight+scrollY>=document.body.scrollHeight-2)a=links.at(-1);links.forEach(x=>x.classList.toggle('active',x===a))}
onscroll=active;active()

const levels=['SD/MI','SMP','SMA','SMK']
const byLevel=[[0,1,2],[3],[4,5],[6]].map(ids=>ids.reduce((sum,id)=>sum+counts[id].reduce((a,b)=>a+b),0))
const allResults=byLevel.reduce((sum,n)=>sum+n,0)
$('#jenjang').innerHTML=levels.map((name,i)=>{
 const n=byLevel[i]
 return `<button class="levelRow" onclick="showLevel(${i})" aria-label="Lihat data kognitif ${name}, ${n} hasil"><b>${name}</b><span class="bar"><span style="width:${100*n/allResults}%"></span></span><span>${n.toLocaleString('id-ID')} hasil</span><b>${persen(n,allResults)}% ↘</b></button>`
}).join('')
function showLevel(i){
 $('#level').selectedIndex=i+1
 render()
 $('#kognitif').scrollIntoView()
 $('#level').focus({preventScroll:true})
}
