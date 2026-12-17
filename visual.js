const totalByType=categories.map((_,j)=>counts.reduce((a,v)=>a+v[j],0))
const totalTests=totalByType.reduce((a,b)=>a+b)
const palette=['#67edce','#91acff','#ffb18c']
const arc=$('#radial')
let start=0
arc.innerHTML='<circle r="151" stroke="#ffffff44" fill="none" stroke-dasharray="1 6"/><circle r="94" fill="none" stroke="#ffffff33"/>'
const segments=totalByType.map((v,j)=>{
 const angle=360*v/totalTests
 const ticks=Math.round(angle/2)
 const gap=3.6
 const group='<g stroke="currentColor" data-id="'+j+'" style="color:'+palette[j]+'">'+repeat(ticks,(i)=>'<path d="M0 -103V-139" stroke-width="2.7" stroke-linecap="round" transform="rotate('+(start+gap/2+i*(angle-gap)/(ticks-1))+')"/>')+'</g>'
 start+=angle
 return group
})
arc.innerHTML+=segments.join('')
$('#keys').innerHTML=categories.map((c,j)=>`<button style="--tone:${palette[j]}"><span></span>${c} <b>${persen(totalByType[j],totalTests)}%</b></button>`).join('')
function choose(j){
 $('#focus').innerHTML=`<small>KOGNITIF</small><b>${persen(totalByType[j],totalTests)}%</b><div>Kategori ${categories[j].toLowerCase()}</div><em>${totalByType[j]} hasil tes</em>`
 document.querySelectorAll('#keys button').forEach((e,i)=>e.setAttribute('aria-pressed',i===j))
 arc.querySelectorAll('g').forEach((e,i)=>e.classList.toggle('selected',i===j))
}
document.querySelectorAll('#keys button').forEach((e,i)=>e.onclick=()=>choose(i))
arc.querySelectorAll('g').forEach((e,i)=>e.onclick=()=>choose(i))
choose(0)
function progressBar(){$('#progress').style.width=100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%'}
addEventListener('scroll',progressBar,{passive:true});progressBar()
for(const selector of ['#ri','#sq']){
 const limit=selector==='#ri'?50:25
 document.querySelectorAll(selector+' td').forEach(td=>{
 if(td.textContent.endsWith('%'))td.style.backgroundColor='rgba(49,106,225,'+(.025+.29*parseInt(td.textContent)/limit)+')'
 })
}
const first=$('#story>div')
const columns=document.createElement('div')
columns.className='columns'
first.querySelectorAll('.row').forEach((row,i)=>{
 const value=row.lastElementChild.lastChild.textContent.trim()
 const label=row.firstChild.textContent.split(" · ")[0]+"<br>"+row.firstChild.textContent.split(" · ")[1].split(" ")[0]+" siswa"
 columns.insertAdjacentHTML('beforeend',`<div><div style="height:${parseInt(value)}%;flex-shrink:0"><b>${value}</b></div>${label}</div>`)
})
first.querySelector('aside').before(columns)
