const $=s=>document.querySelector(s), main=$('#main'), modal=$('#modal'), code='20261216-71', link=location.protocol==='file:'?'https://muhammadiyah.psikologibeehive.com/demo.html#daftar':new URL('demo.html#daftar',location.href).href
const qrImage=demoQR(link)
const pad=n=>String(n).padStart(2,'0'), pupils=Array.from({length:30},(_,i)=>({name:'DEMO '+pad(i+1),id:code+'-0'+pad(i+1),nisn:'SIM-'+pad(i+1),grade:['X','XI','XII'][Math.floor(i/10)]}))
const key='cfit-simulasi-v2',fresh=()=>({registered:19,here:[0,1,2,4,5,6,7,8,9,10,11,12,13,14],tick:0,q:[47,28,0,50,-1,12,18,36,6,50,50,50,50,50,50,50,0,0,-1,...Array(11).fill(0)]})
let state=JSON.parse(localStorage.getItem(key)||'null')||fresh(),filter=0,current=0,notifyTimer
const save=()=>localStorage.setItem(key,JSON.stringify(state))
function theme(dark){
 document.body.classList.toggle('dark',dark)
 localStorage.setItem('demo-theme',dark?'dark':'light')
 document.querySelectorAll('.group button').forEach((e,i)=>e.setAttribute('aria-pressed',dark===!!i))
}
theme(localStorage.getItem('demo-theme')==='dark')
function notify(text){
 let box=modal.open?$('#message'):$('#toast')
 clearTimeout(notifyTimer);box.textContent=text;notifyTimer=setTimeout(()=>box.textContent='',3000)
}
function reset(){sessionStorage.removeItem("prep");activity="";speed=1;state=fresh();save();filter=0;home();notify('Data awal demo dipulihkan.')}
function login(){pause();
 $('#account').textContent='';$('#exit').hidden=true
 main.innerHTML=`<div class="split"><div><div class="tag">Beehive Psikologi　 /　 Simulasi</div><h1>Platform asesmen sekolah Muhammadiyah</h1><p>Pantau sesi, tandai kehadiran, dan lihat contoh laporan dari satu tempat.</p><a href="index.html">← Kembali ke laporan Muhammadiyah</a></div><div class="box"><h2>Masuk ke dashboard demo</h2><p>Akun simulasi sudah disiapkan. Semua peserta fiktif. Perubahan hanya tersimpan di browser ini.</p><label for="mail">Email demo</label><input id="mail" readonly value="guru@example.com"><label for="pass">Kata sandi demo</label><div class="line"><input id="pass" type="password" readonly autocomplete="off" value="DemoCFIT"><button style="margin-bottom:8px" onclick="togglePass(this)">Lihat</button></div><button class="primary wide" onclick="enter()">Masuk demo →</button></div></div>`
}
function togglePass(b){const p=$('#pass');p.type=p.type==='text'?'password':'text';b.textContent=p.type==='text'?'Tutup':'Lihat'}
function enter(){sessionStorage.setItem('demo-active','1');filter=0;home()}
$('#exit').onclick=()=>{sessionStorage.removeItem('demo-active');login()}
const done=i=>state.q[i]===50
const statusOf=i=>done(i)?'Selesai':state.q[i]===-1?'Tidak mengikuti':state.q[i]?'Mengerjakan':'Belum mulai'
const nStatus=s=>state.q.slice(0,state.registered).filter((_,i)=>statusOf(i)===s).length
const finished=()=>nStatus('Selesai')
const ended=()=>finished()+nStatus('Tidak mengikuti')===state.registered
const rate=()=>Math.round(100*finished()/state.registered)
let timer=null,speed=1,activity=''
function tabs(labels,active,handler,wide=false){return '<div class="tabs '+(wide?'wide':'')+'">'+labels.map((label,i)=>`<button aria-pressed="${i===active}" onclick="${handler}(${i})">${label}</button>`).join('')+'</div>'}
function home(f=filter){
 pause();filter=f;$('#exit').hidden=false;$('#account').textContent='Guru demo'
 main.innerHTML=`<h1>Sesi asesmen sekolah</h1><p>Sesi yang disiapkan Beehive untuk Demo CFIT. Buka sesi untuk memantau siswa, menandai kehadiran, dan membaca laporan.</p>
 ${tabs(['Semua','Berlangsung','Belum dimulai','Selesai'],f,'home')}
 <div class="sessions">${(f===0||f===(ended()?3:1))?`<div class="card box"><button class="open" onclick="detail(0)"><span class="line"><b style="font-size:19px">DEMO CFIT · Demo CFIT</b><code class="dot">${ended()?'Selesai':'Berlangsung'}　›</code></span><code>${code}</code><br><br><span class="big">${finished()}</span> dari ${state.registered} siswa selesai<div class="track"><div style="width:${100*finished()/state.registered}%"></div></div><p>${Math.round(100*finished()/state.registered)}% selesai</p><small>Kemampuan Kognitif</small></button><div class="foot buttons" style="margin:0"><button class="primary" onclick="detail(0);play()">${ended()?"Ulangi":"Mulai"} simulasi</button><button onclick="shareDialog()">▦　QR & tautan pendaftaran</button></div></div>`:f===1?'<div class="box center"><h2>Simulasi sudah selesai</h2><button onclick="detail(0);play()">Ulangi simulasi</button></div>':''}
 ${f===0||f===2?sampleCard(2):''}${f===0||f===3?sampleCard(3):''}${f===0||f===3?mentalCard():''}</div>
 <div class="buttons"><a href="index.html">← Laporan Muhammadiyah</a><button onclick="reset()">Atur ulang demo</button></div>`
}
function detail(t){
 pause();current=t
 main.innerHTML=`<button class="back" onclick="home()">‹　Semua sesi</button><div class="line between"><h1>DEMO CFIT · Demo CFIT</h1><div><b id="rate" class="big">${rate()}%</b> selesai</div></div><code>${code} · <span id="stage">${ended()?"Selesai":"Berlangsung"}</span></code><p>Kemampuan Kognitif</p>
 ${tabs(['Pantau siswa <span class="badge">'+state.registered+'</span>','Belum daftar <span class="badge">'+(30-state.registered)+'</span>','Kehadiran','Tautan pendaftaran'],t,'detail',true)}
 <div id="content"></div>`
 const area=$('#content')
 if(t===3){area.innerHTML=shareMarkup();return}
 if(t===2){
 area.innerHTML=`<p>Ketik nomor peserta dari kartu siswa atau pilih langsung pada daftar.</p><form class="tools" id="check"><input required id="number" aria-label="Nomor peserta" placeholder="Nomor peserta, mis. ${code}-001"><button class="primary">Tandai hadir</button></form><p id="summary"></p><div class="box list" id="rows"></div>`
 $('#check').onsubmit=e=>{e.preventDefault();const i=pupils.findIndex(p=>p.id===$('#number').value.trim());if(i<0||i>=state.registered)return notify('Nomor peserta tidak terdaftar.');if(state.here.includes(i))return notify('Peserta sudah hadir.');mark(i);$('#number').value=''}
 }else{
 area.innerHTML=(t?'<p>Siswa berikut belum terdaftar dalam sesi ini. Gunakan tab Tautan pendaftaran untuk mencoba proses daftar.</p>':panel())+`
 <div class="tools"><input type="search" aria-label="Cari siswa" id="search" placeholder="Cari nama atau ${t?'NISN simulasi':'nomor peserta'}" oninput="draw()"><select id="grade" aria-label="Kelas" onchange="draw()"><option value="">Semua kelas</option><option>X</option><option>XI</option><option>XII</option></select>${t?'':'<select id="status" aria-label="Status" onchange="draw()"><option value="">Semua status</option><option>Belum mulai</option><option>Mengerjakan</option><option>Selesai</option><option>Tidak mengikuti</option></select><button onclick="downloadRows()">⇩　Unduh Excel</button>'}</div>
 <p id="summary"></p><div class="box list" id="rows"></div>`
 }
 draw()
}
function visible(){
 const q=$('#search')?.value.trim().toLowerCase()||'',g=$('#grade')?.value,s=$('#status')?.value
 return pupils.map((p,i)=>({...p,i})).filter((p,i)=>(current===1?i>=state.registered:i<state.registered)&&(!g||p.grade===g)&&(!s||s===statusOf(i))&&(p.name+' '+(current===1?p.nisn:p.id)).toLowerCase().includes(q))
}
function mark(i){if(state.q[i]<0){state.q[i]=0;activity=pupils[i].name+" hadir dan siap memulai."}
 state.here=state.here.includes(i)?state.here.filter(j=>i!==j):state.here.concat(i);save();draw()
}
function draw(){
 let rows=visible(),t=current
 $('#summary').textContent=t===2?state.here.length+' dari '+state.registered+' siswa sudah hadir.':t===1?(30-state.registered)+' dari 30 siswa belum mendaftar. · '+rows.length+' ditampilkan.':''
 const headings=t===0?['Siswa','Kelas','Status','Progres pengerjaan','Hadir','Laporan']:['Siswa','Kelas',t===2?'Kehadiran':'']
 $('#rows').innerHTML=rows.length?'<table class="view-'+t+'"><thead><tr>'+headings.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(({name,id,i,nisn,grade})=>{
 const here=state.here.includes(i)
 return `<tr><td><b>${name}</b><br><code>${t===1?'NISN '+nisn:id}</code></td><td>${grade}</td>${t===1?'<td></td>':t===2?`<td><button onclick="mark(${i})">${here?'✓ Hadir · Batalkan':'Tandai hadir'}</button></td>`:`<td class="st" data-s="${statusOf(i)}">${statusOf(i)}</td><td>${progress(i)}</td><td>${here?'Ya':'–'}</td><td>${done(i)?'<button data-report="'+i+'" onclick="report('+i+')">Lihat laporan</button>':state.q[i]<0?'Tidak tersedia':'Belum selesai'}</td>`}</tr>`
 }).join('')+'</tbody></table>':'<div class="center">Tidak ada siswa yang sesuai.</div>'
}
function downloadRows(){
 const rows=visible()
 if(!rows.length)return notify('Tidak ada siswa untuk diunduh.')
 sendFile(makeExcel([['Siswa demo','Nomor peserta','Kelas','Status','Terjawab','Tahap','Kehadiran'],...rows.map(p=>[p.name,p.id,p.grade,statusOf(p.i),Math.max(0,state.q[p.i])+"/50",step(p.i),state.here.includes(p.i)?'Hadir':'Belum ditandai'])]),'Demo-CFIT.xlsx')
}
function popup(html){
 modal.innerHTML='<button aria-label="Tutup" class="close" onclick="modal.close()">×</button>'+html+'<div role="status" id="message"></div>'
 if(!modal.open)modal.showModal()
}
function report(i){if(!done(i))return;pause();if($("#play"))refresh();
 showResult(pupils[i],i)
}
function showResult(p,i){
 popup(`<div class="report"><div class="tag">Beehive · Laporan simulasi</div><h1>${p.name} · Kelas ${p.grade}</h1><code>${p.id}</code><p>Contoh tampilan hasil kemampuan kognitif. Semua angka fiktif dan tidak dapat digunakan untuk keputusan pendidikan.</p><h2>Contoh hasil per bagian</h2>${['Seri','Klasifikasi','Matriks','Topologi'].map((l,j)=>{let n=45+(i*7+j*13)%50;return l+' · '+n+'%<div class="track"><div style="width:'+n+'%"></div></div>'}).join('')}<p>Contoh tindak lanjut · Ajak siswa menjelaskan cara menemukan pola dan mencoba strategi lain dengan bantuan gambar.</p><button class="primary" onclick="window.print()">Cetak laporan demo</button></div>`)
}
function shareMarkup(){return `<div class="share"><div class="box"><h2>Bagikan ke siswa</h2><p>QR dan tautan ini membuka pendaftaran simulasi. Data hanya berubah di browser yang sama. Gunakan data simulasi saja.</p><div class="tools"><input readonly aria-label="Tautan simulasi" value="${link}"><button class="primary" onclick="copyLink()">Salin tautan</button></div><div class="buttons"><button onclick="shareLink()">Bagikan</button><button onclick="popup('&lt;img class=giant src=${qrImage} alt=QR&gt;')">Tampilkan QR layar penuh</button><button onclick="poster()">Unduh poster QR</button></div><a href="#daftar" onclick="document.querySelector('dialog').close()">Coba pendaftaran di browser ini ↗</a></div><div class="qr"><img src="${qrImage}" alt="QR pendaftaran simulasi"></div></div>`}
function shareDialog(){popup('<h2>DEMO CFIT · Demo CFIT</h2><p>'+code+'</p>'+shareMarkup())}
async function copyLink(){try{await navigator.clipboard.writeText(link);notify('Tautan disalin.')}catch{document.querySelector('.share input').select();notify('Salin teks yang dipilih.')}}
async function shareLink(){if(!navigator.share)return copyLink();try{await navigator.share({title:'Demo CFIT',url:link})}catch(e){if(e.name!=='AbortError')copyLink()}}
function sendFile(blob,name){let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
function poster(){
 const c=document.createElement('canvas');c.width=1000;c.height=1300;const ctx=c.getContext('2d')
 ctx.fillStyle='#fff';ctx.fillRect(0,0,1000,1300);ctx.fillStyle='#102440';ctx.textAlign='center';ctx.font='bold 65px Arial';ctx.fillText('Beehive · DEMO CFIT',500,145);ctx.font='36px Arial';ctx.fillText('Simulasi pendaftaran · '+code,500,225);ctx.imageSmoothingEnabled=false;ctx.drawImage(document.querySelector('.qr img'),100,265,800,800);ctx.fillText('Pindai untuk mencoba demo',500,1140);ctx.fillText('Gunakan data fiktif saja',500,1200);c.toBlob(b=>sendFile(b,'Poster-Demo-CFIT.png'))
}
function route(){pause();
 modal.close()
 state=JSON.parse(localStorage.getItem(key)||'null')||fresh()
 if(location.hash!=='#daftar')return sessionStorage.getItem('demo-active')?home():login()
 $('#account').textContent='';$('#exit').hidden=true
 main.innerHTML=`<div class="box report"><div class="tag">Demo CFIT · Pendaftaran simulasi</div><h1>${state.registered===30?'Semua peserta terdaftar':'Daftar sebagai '+pupils[state.registered].name}</h1><p>Gunakan identitas fiktif yang disediakan. Perubahan tersimpan di browser ini saja.</p>${state.registered<30?'<button class="primary" onclick="enrol()">Daftar dan lihat kartu</button>':''}<p><a href="#">← Kembali ke dashboard demo</a></p></div>`
}
function enrol(){
 const p=pupils[state.registered++];activity='';save()
 main.innerHTML=`<div class="box report"><div class="tag">Kartu peserta simulasi · CFIT</div><h1>${p.name}</h1><h2>${p.id}</h2><p>Kelas ${p.grade} · Berhasil terdaftar</p><a href="#">Kembali ke dashboard demo →</a></div>`
}
addEventListener('hashchange',route)
addEventListener('storage',e=>{if(e.key===key){activity='';route()}})
route()

function step(i){
 const q=state.q[i]
 if(q<=0||done(i))return statusOf(i)
 const j=[13,27,40,50].findIndex(end=>q<end)
 return ['Seri','Klasifikasi','Matriks','Topologi'][j]+' · Soal '+(q+1-[0,13,27,40][j])+'/'+[13,14,13,10][j]
}
function progress(i){
 const q=state.q[i]
 if(q<0)return '—'
 return `<div class="meter"><b>${q*2}%</b> · ${q}/50 terjawab<div class="track"><div style="width:${q*2}%"></div></div>${q>0&&q<50?'<small>'+step(i)+'</small>':''}</div>`
}
function stats(){
 return ['Terdaftar','Belum mulai','Mengerjakan','Selesai','Tidak mengikuti'].map((s,i)=>`<div><small>${s}</small><b>${i?nStatus(s):state.registered}</b></div>`).join('')
}
function panel(){
 return `<div class="box sim"><div class="line between"><b>Simulasi pemantauan</b><div class="buttons"><button class="primary" id="play" onclick="play()">${ended()?'Ulangi simulasi':state.tick?'Lanjutkan':'Mulai simulasi'}</button><button id="speed" onclick="faster()">Kecepatan ${speed}×</button><button onclick="restart()">↻ Ulangi</button><button onclick="tour(0)">Tur dashboard</button></div></div>
 <small id="live" role="status">${activity||'Pilih Mulai simulasi untuk melihat progres siswa. Laporan terbuka setelah 50 soal selesai.'}</small></div><div class="stats" id="counts">${stats()}</div>`
}
function pause(){if(timer)activity="Simulasi dijeda. Pilih Lanjutkan untuk meneruskan.";clearInterval(timer);timer=null}
function refresh(){
 $('#counts').innerHTML=stats()
 $('#rate').textContent=rate()+'%'
 $('#stage').textContent=ended()?'Selesai':'Berlangsung'
 $('#play').textContent=timer?'Jeda simulasi':ended()?'Ulangi simulasi':state.tick?'Lanjutkan':'Mulai simulasi'
 $('#speed').textContent='Kecepatan '+speed+'×'
 $('#live').textContent=activity
 const focus=document.activeElement?.dataset?.report
 draw()
 if(focus)document.querySelector('[data-report="'+focus+'"]')?.focus({preventScroll:true})
}
function tick(){
 state.tick++
 const events=[]
 for(let i=0;i<state.registered;i++){
 const q=state.q[i]
 if(q<0||q===50)continue
 if(!q){
 if(state.tick<2+i%8)continue
 if(!state.here.includes(i))state.here.push(i)
 events.push(pupils[i].name+' mulai mengerjakan.')
 }
 state.q[i]=Math.min(50,q+1+(i+state.tick)%3)
 if(done(i))events.unshift(pupils[i].name+' selesai. Laporan tersedia.')
 }
 if(events.length)activity=events.join(' ')
 if(ended()){
 pause()
 activity='Simulasi selesai · '+finished()+' laporan tersedia, '+nStatus('Tidak mengikuti')+' siswa tidak mengikuti. Persentase dihitung dari seluruh peserta terdaftar.'
 }
 save();refresh()
}
function play(){
 if(timer){pause();activity='Simulasi dijeda. Pilih Lanjutkan untuk meneruskan.'}
 else{
 if(ended())restart()
 activity='Simulasi berjalan · Pantau jumlah soal terjawab dan posisi siswa dalam tiap bagian.'
 timer=setInterval(tick,2000/speed)
 }
 refresh()
}
function faster(){
 speed=speed===4?1:speed*2
 if(timer){pause();timer=setInterval(tick,2000/speed)}
 refresh()
}
function restart(){
 pause()
 const initial=fresh()
 state={...initial,registered:state.registered}
 save();activity='Progres dan kehadiran diulang. Daftar peserta tetap sama.'
 $('#search').value=$('#grade').value=$('#status').value=''
 refresh()
}
function tour(n){
 pause();refresh()
 const steps=[
 ['Sesi sekolah','Pilih sesi pada halaman Semua sesi. Persentase menunjukkan siswa yang selesai dari seluruh peserta terdaftar.'],
 ['Pantau siswa','Mulai simulasi. Di kolom progres, 47/50 berarti 47 soal sudah dijawab. Bagian dan nomor soal menunjukkan posisi berikutnya.'],
 ['Kenali status','Belum daftar berarti belum masuk sesi. Belum mulai berarti sudah terdaftar. Tidak mengikuti menandai peserta yang absen dalam contoh ini.'],
 ['Kehadiran','Buka tab Kehadiran dan masukkan nomor peserta. Menandai siswa yang absen sebagai hadir membuatnya siap memulai.'],
 ['Laporan siswa','Saat progres mencapai 100%, pilih Lihat laporan untuk membuka hasil fiktif. Pemantauan dijeda saat laporan dibuka.'],
 ['Unduh rekap','Gunakan filter kelas atau status, lalu pilih Unduh Excel. File berisi peserta yang tampil dan progres saat itu.']]
 popup(`<div class="report"><div class="tag">Tur dashboard · ${n+1} / 6</div><h2>${steps[n][0]}</h2><p>${steps[n][1]}</p><div class="buttons">${n?'<button onclick="tour('+(n-1)+')">Kembali</button>':''}<button class="primary" onclick="${n===5?'modal.close()':'tour('+(n+1)+')'}">${n===5?'Selesai':'Berikutnya →'}</button></div></div>`)
}

function sampleSession(t){
 const future=t===2,grade=future?'XI':'XII',n=future?20:24
 const id=future?'20261221-72':'20261210-70'
 return {future,grade,n,id,title:(future?'DEMO Minat dan Bakat':'DEMO Psikotes SMA')+' · Kelas '+grade,status:future?'Belum dimulai':'Selesai',
 date:future?'21 Desember 2026 · 08.00 WIB':'10 Desember 2026 · 09.00 WIB',
 rows:Array.from({length:n},(_,i)=>({name:'DEMO '+grade+'-'+pad(i+1),grade,id:id+'-0'+pad(i+1),i}))}
}
function sampleCard(t){
 const {future,n,id,title,status,date}=sampleSession(t)
 return `<div class="card box"><button class="open" onclick="sampleDetail(${t})"><span class="line"><b style="font-size:19px">${title}</b><code class="dot ${future?'upcoming':'closed'}">${status}　›</code></span><code>${id}</code><br><br><span class="big">${future?0:n}</span> dari ${n} siswa selesai<div class="track"><div style="width:${future?0:100}%"></div></div><p>${future?'0% selesai':'100% selesai'} · ${date}</p><small>${future?"Eksplorasi minat dan bakat":"Pemetaan bakat dan potensi"}</small></button><div class="foot"><button onclick="sampleDetail(${t})">${future?'Lihat persiapan':'Lihat hasil asesmen'} →</button></div></div>`
}
function sampleDetail(t){
 const {future,n,id,title,status,date}=sampleSession(t)
 const checks=JSON.parse(sessionStorage.getItem('prep')||'[]')
 main.innerHTML=`<button class="back" onclick="home()">‹　Semua sesi</button><div class="line between"><h1>${title}</h1><b class="big">${future?0:100}%</b></div><code>${id} · ${status}</code><p>${future?"Eksplorasi minat dan bakat":"Pemetaan bakat dan potensi"} · ${date} · Jadwal simulasi</p>
 <div class="box"><h2>${future?'Persiapan sesi':'Hasil asesmen'}</h2>
 ${future?`<p>${n} siswa terdaftar. Laporan tersedia setelah siswa menyelesaikan tes. Gunakan daftar ini untuk mencoba persiapan sesi.</p><div class="checks">${['Periksa daftar peserta','Pastikan perangkat siap','Sampaikan jadwal kepada siswa'].map((s,i)=>'<label><input type="checkbox" onchange="savePrep()" '+(checks.includes(i)?'checked':'')+'>'+s+'</label>').join('')}</div><small id="prepCount">${checks.length} dari 3 langkah siap</small>`:`<p>Seluruh ${n} siswa hadir dan menyelesaikan asesmen. Pilih nama peserta melalui pencarian, lalu buka contoh laporan individual.</p><button class="primary" onclick="sampleExport(3)">Unduh Excel</button>`}</div>
 <div class="tools"><input type="search" id="sampleSearch" aria-label="Cari siswa" placeholder="Cari nama atau nomor peserta" oninput="sampleRows(${t})">${future?'<button onclick="sampleExport(2)">Unduh daftar peserta</button>':''}</div><div class="box list" id="sampleList"></div>`
 sampleRows(t)
 window.scrollTo(0,0)
}
function savePrep(){
 const list=Array.from(document.querySelectorAll('.checks input')).flatMap((b,i)=>b.checked?[i]:[])
 sessionStorage.setItem('prep',JSON.stringify(list))
 $('#prepCount').textContent=list.length+' dari 3 langkah siap'
}
function sampleFiltered(t){
 const q=$('#sampleSearch').value.trim().toLowerCase()
 return sampleSession(t).rows.filter(p=>(p.name+' '+p.id).toLowerCase().includes(q))
}
function sampleRows(t){
 const rows=sampleFiltered(t)
 $('#sampleList').innerHTML=rows.length?`<table><thead><tr><th>Siswa</th><th>Kelas</th><th>Status</th><th>Laporan</th></tr></thead><tbody>${rows.map(p=>`<tr><td><b>${p.name}</b><br><code>${p.id}</code></td><td>${p.grade}</td><td>${t===2?'Belum mulai':'Selesai · 100%'}</td><td>${t===2?'Belum tersedia':'<button onclick="schoolReport('+p.i+')">Lihat laporan</button>'}</td></tr>`).join('')}</tbody></table>`:'<div class="center">Tidak ada siswa yang sesuai.</div>'
}
function sampleExport(t){
 const rows=sampleFiltered(t)
 if(!rows.length)return notify('Tidak ada peserta yang sesuai.')
 sendFile(makeExcel([['Siswa demo','Nomor peserta','Kelas','Status','Progres'],...rows.map(p=>[p.name,p.id,p.grade,t===2?'Belum mulai':'Selesai',t===2?'0%':'100%'])]),'Demo-'+sampleSession(t).id+'.xlsx')
}
