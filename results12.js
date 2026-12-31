const $=s=>document.querySelector(s)
const briefs=['frame.png','brief1.jpg','brief2.jpg','brief3.jpg'].map(x=>[x])
const url=f=>files.indexOf(f)+'.png'
const sets=['Battery','P1','P2','P3'].map(k=>files.filter((f,n)=>![98,99,100,102,103,106,108,109,111,112].includes(n)&&f.includes('/'+k+'_')&&(k!=='Battery'||/_(TopIso|BottomUnderbody)\.png$/.test(f))))
const titles=['Mesh','Loads & supports','Von Mises stress','Plastic strain','Total deformation','Elastic strain','Reaction','Topology density','Principal stress']
function kind(f){return [/mesh/i,/loads/i,/von_mises|equivalent_stress|_stress_/i,/plastic/i,/deformation/i,/elastic/i,/reaction|rivet/i,/density/i,/principal/i].findIndex(r=>r.test(f))}
const nameOf=f=>f.split('/').pop().replace('.png','').replaceAll('_',' ')


const root=document.querySelector('main'),i=+root.dataset.study,list=sets[i],box=$('#model')
let angle='TopIso',type=0
try{view(box,i)}catch(err){console.error(err)}
const archive=$('.archive'),select=$('select')
$('.enlarge').insertAdjacentHTML('beforebegin','<button class="closer">Zoom +</button><button class="fit">Fit</button>')
 function show(){
 const f=files[parseInt(select.value)]
 if(!f)return
 $('.plot').innerHTML='<img alt="ANSYS '+titles[type]+'" src="'+url(f)+'">'
 const img=$('.plot img');img.draggable=false
 let scale=1,x=0,y=0
 function apply(){img.style.transform='translate('+x+'px,'+y+'px) scale('+scale+')';img.style.touchAction=scale>1?'none':'pan-y'}
 $('.closer').onclick=()=>{scale=Math.min(5,scale+.5);apply()}
 $('.fit').onclick=()=>{scale=1;x=y=0;apply()}
 img.onpointerdown=e=>img.setPointerCapture(e.pointerId)
 img.onpointermove=e=>{if(scale>1&&img.hasPointerCapture(e.pointerId)&&e.buttons){x+=e.movementX;y+=e.movementY;apply()}}
 $('.enlarge').onclick=()=>window.open(url(f),'_blank','noopener')
}
function render(){
 let options=list.filter(f=>kind(f)===type&&(i||f.endsWith(angle+'.png'))).sort((a,b)=>Number(b.includes('/E_'))-Number(a.includes('/E_')))
 select.innerHTML=options.map(f=>'<option value="'+url(f)+'">'+nameOf(f)+'</option>').join('')
 archive.hidden=!options.length
 const live=(type===0||type===4)&&!!box.display
 $('.lab').hidden=!live;$('.note').hidden=!live;archive.open=!live
 if(box.display)box.display(type===4)
 document.querySelectorAll('.tabs button').forEach(b=>{b.classList.toggle('on',+b.value===type);b.setAttribute('aria-pressed',+b.value===type)})
 show()
}
titles.forEach((x,j)=>{if(!j||list.some(f=>kind(f)===j)){let b=document.createElement('button');b.value=j;b.textContent=x;b.onclick=()=>{type=j;render()};$('.tabs').append(b)}})
if(!i)$('.angle').onchange=e=>{angle=e.target.value;render()}
select.onchange=show;render();$('.gallery').classList.add('ready')
if(box.display){const play=$('#animate'),start=play.onclick;play.onclick=()=>{if(type!==4){type=4;render()}start()}}

