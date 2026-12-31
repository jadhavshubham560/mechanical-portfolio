const $=s=>document.querySelector(s)
const briefs=['frame.png','brief1.jpg','brief2.jpg','brief3.jpg'].map(x=>[x])
const scenes=[]
document.querySelectorAll('.chapter').forEach((root,i)=>{
 const $=s=>root.querySelector(s),box=$('.viewport'),fallback=box.innerHTML
 let turn=()=>{}
 try{turn=view(box,i)}catch(err){box.innerHTML=fallback}
 scenes.push([$('.lead'),turn,document.querySelectorAll('nav a')[i]])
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


