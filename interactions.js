const $=s=>document.querySelector(s)
const briefs=['frame.png','brief1.jpg','brief2.jpg','brief3.jpg'].map(x=>[x])
const url=f=>files.indexOf(f)+'.png'
const sets=['Battery','P1','P2','P3'].map(k=>files.filter((f,n)=>![98,99,100,102,103,106,108,109,111,112].includes(n)&&f.includes('/'+k+'_')&&(k!=='Battery'||/_(TopIso|BottomUnderbody)\.png$/.test(f))))
const titles=['Mesh','Loads & supports','Von Mises stress','Plastic strain','Total deformation','Elastic strain','Reaction','Topology density','Principal stress']
function kind(f){return [/mesh/i,/loads/i,/von_mises|equivalent_stress|_stress_/i,/plastic/i,/deformation/i,/elastic/i,/reaction|rivet/i,/density/i,/principal/i].findIndex(r=>r.test(f))}
const nameOf=f=>f.split('/').pop().replace('.png','').replaceAll('_',' ')


const scenes=[]
document.querySelectorAll('.chapter').forEach((root,i)=>{
 const $=s=>root.querySelector(s),list=sets[i],box=$('.viewport'),fallback=box.innerHTML
 let turn=()=>{}
 try{turn=view(box,i)}catch(err){box.innerHTML=fallback}
 scenes.push([$('.lead'),turn,document.querySelectorAll('nav a')[i]])
 let angle='TopIso',type=2
  const select=$('select')
 function show(){
 let f=files[parseInt(select.value)],base=!i&&f.includes('/E_')&&list.find(q=>q.includes('/B_')&&!q.includes('_03_0')&&kind(q)===type&&(angle?q.endsWith(angle+'.png'):!/TopIso|BottomUnderbody/.test(q)))
 $('.plot').innerHTML='<img loading="lazy" alt="Selected ANSYS plot" src="'+url(f)+'">'+(base?'<img loading="lazy" class="before" alt="Baseline plot" src="'+url(base)+'">':'')
 $('.compare').innerHTML=base?'<div class="row">Baseline · est. 135.03 kg<input aria-label="Baseline share" type="range" value="50">Candidate 04 · est. 108.02 kg</div>':''
 if(base)$('.compare input').oninput=e=>$('.before').style.clipPath='inset(0 '+(100-e.target.value)+'% 0 0)'
 $('.enlarge').onclick=()=>window.open(url(f),'_blank','noopener')
 }
 function render(){
 let options=list.filter(f=>kind(f)===type&&(i|| (angle?f.endsWith(angle+'.png'):!/TopIso|BottomUnderbody/.test(f)))).sort((a,b)=>Number(b.includes('/E_'))-Number(a.includes('/E_')))
 if(!options.length)options=list.filter(f=>kind(f)===type)
 select.innerHTML=options.map(f=>'<option value="'+url(f)+'">'+nameOf(f)+'</option>').join('')
 root.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',+b.value===type));show()
 }
 titles.forEach((x,j)=>{if(list.some(f=>kind(f)===j)){let b=document.createElement('button');b.value=j;b.textContent=x;b.onclick=()=>{type=j;render()};$('.tabs').append(b)}})
 if(!i)$('.angle').onchange=e=>{angle=e.target.value;render()}
 select.onchange=show;render();$('.gallery').classList.add('ready')
})
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const cover=$('.cover'),intro=$('.intro')
function scrollStory(){
 const H=innerHeight
 const t=Math.min(1,scrollY/cover.offsetHeight)
 if(!reduced.matches)intro.style.transform='translateY('+t*H*.24+'px) scale('+(1-.14*t)+')'
 for(const [lead,turn,link] of scenes){
 const r=lead.parentNode.getBoundingClientRect(),height=lead.offsetHeight
 const here=r.top<H*.5&&lead.parentNode.getBoundingClientRect().bottom>H*.5
 link.classList.toggle('here',here)
 if(here)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')
 if(r.top>H||r.top+height<0||reduced.matches)continue
 const p=(H-r.top)/(H+height)
 turn(p)
 lead.style.setProperty('--shift',Math.max(0,.45-p)*120+'px')
 lead.style.setProperty('--zoom',Math.min(1,.83+p*.39))
 }}
let scheduled=false
addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;scrollStory()})}},{passive:true})
scrollStory()


