const briefs=[
['frame.png','SolidWorks · Candidate 04','Academic reconstruction','Baseline frame','135.03 kg estimated CAD mass. The 355 kg module payload is an estimate.','Design constraints','Keep the mounting interfaces fixed. Compare frame mass, displacement and stress under equivalent supports.','Comparison','Use the original frame as the reference for Candidate 04.'],
['brief1.jpg','Seat height adjuster links','THB · Team of two','Geometry','4 mm steel link, 113 mm pivot spacing, Ø18 mm seats. Each 7 mm bushing runs on a Ø16 mm bolt.','Radial load per bushing','LF1 static 0.45 kN · LF2 driving 1.4 kN for 1 million cycles · LF3 adjustment 0.7 kN for 30,000 cycles · LF4 misuse 2.5 kN · LF5 crash about 9 kN at 20 g.','Acceptance criteria','Check clearance from −40 to +85 °C. In a crash the bushing may fail, but the lever must stay on the bolt. Maximum €0.62 per bushing.'],
['brief2.jpg','B-pillar door latch striker','THB · Individual assignment','Geometry','Ø7.5 ± 0.1 mm wire, 40 mm loop height and a 4 mm stamped plate. Two Ø10.2 mm mounting holes at 36 ± 0.2 mm spacing.','Original tensile loads','F1 applies 18 kN perpendicular to the plate, 6 mm from the inner leg face. F2 applies 20 kN parallel to the plate, 23 mm above the mounting face.','Acceptance criteria','No fracture or rivet release. Maximum €0.28 per part. The revised study increases both loads by 15%.'],
['brief3.jpg','Original aluminium bypass housing','THB · Team of three, one concept each','Geometry','Approx. 161 × 120 × 179 mm, 239 cm³. Flange about 114 × 120 mm with a Ø76 mm bore and Ø56 mm side port.','Operating conditions','Internal pressure only. Hot charge air with oil mist at 180 °C continuously. Check the port transitions for 300,000 cycles from 0 to 3 bar.','Cost target','Replace the €60 aluminium casting with a design costing at most €8 per part. The course assumes 50,000 units per year.']
]
function brief(i){
 const [img,title,source,...fields]=briefs[i]
 return '<details class="brief" open><summary>Engineering brief · '+source+'</summary><div><figure><a target="_blank" rel="noopener" href="'+img+'"><img alt="'+title+'" src="'+img+'"></a><figcaption>'+title+(i?' · THB project brief, WS 2026/27':'')+'</figcaption></figure><dl>'+[0,2,4].map(n=>'<dt>'+fields[n]+'</dt><dd>'+fields[n+1]+'</dd>').join('')+'</dl></div></details>'
}
const url=f=>files.indexOf(f)+'.png';const $=s=>document.querySelector(s)
const studies=[
  [
    "EV battery enclosure",
    "Estimated frame mass −20.0% · Simulated displacement +3.98% vs. baseline",
    "SolidWorks · ANSYS Mechanical · Granta EduPack",
    "WPA_Battery_Enclosure_Updated.pdf",
    "<b>Problem</b> · Reduce frame mass while limiting deflection under a 355 kg module payload.<br><b>Contribution</b> · Reconstructed the enclosure in SolidWorks and designed four rounded pockets while retaining the mounting interfaces.",
    "Method|Used topology optimization to guide the pocket layout and compared Candidate 04 with the original frame under the same mounting assumptions.",
    "Result|Estimated frame mass fell 20.0% from 135.03 to 108.02 kg. Simulated maximum displacement rose 3.98% from 3.194 to 3.321 mm. Simulated peak frame stress rose 25.06% from 6.796 to 8.499 MPa.",
    "Limitation|The geometry is an academic reconstruction. Other solver runs gave different results. A matched rerun with a finer mesh around the pockets would help isolate their effect."
  ],
  [
    "Seat adjuster lever",
    "Estimated bushing mass −84% vs. metal",
    "ANSYS Mechanical 2025 R2 · ISO 286",
    "Project_P1_Seat_Adjuster_Lever_Full_Report_v2.pdf",
    "<b>Problem</b> · Reduce bushing mass and cost while maintaining clearance and retaining the lever in a crash.<br><b>Contribution</b> · Compared polymer options with the metal bushing and selected PA66 with 15% PTFE for analysis.",
    "Method|Calculated ISO 286 clearances, simulated five load cases and checked mesh sensitivity with two radial layers across the 0.5 mm wall.",
    "Result|Estimated mass fell 84% from 13.74 to 2.17 g. Estimated cost was €0.20 per bushing against a €0.62 cap. Simulated LF4 stress was 23.84 MPa against a 42 MPa yield limit at 85 °C, giving a safety factor of 1.76.",
    "Limitation|Simulated plastic strain was zero in LF1 to LF4 but reached 3.76% locally in the 9.0 kN crash case. The model retained the lever. Physical wear and crash tests are still needed."
  ],
  [
    "Door lock striker",
    "Simulated loads 15% above original requirements",
    "ANSYS Mechanical 2025 R2 · Nonlinear contact",
    "Project_P2_Lock_Striker_Portfolio_Report_v3.pdf",
    "<b>Problem</b> · Assess higher crash loads without changing the supplied Ø 7.5 mm wire or 4.0 mm plate.<br><b>Contribution</b> · Compared steels and selected a 51CrV4 QT loop and S700MC plate for analysis.",
    "Method|Combined portal frame calculations with nonlinear contact simulation. Transverse load increased from 18.0 to 20.7 kN and longitudinal load from 20.0 to 23.0 kN.",
    "Result|Simulated reactions were 20,700.7 N and 23,000.1 N against applied loads of 20,700 N and 23,000 N. Estimated safety factors against failure were 4.20 for pull through, 3.55 for shear and 2.09 for bearing. Estimated cost was €0.260 per part against a €0.28 cap.",
    "Limitation|Sharp corners create local stress singularities. Physical pull tests are needed to assess plastic bending and retention."
  ],
  [
    "Charge-air bypass housing",
    "Estimated unit cost −92.3% vs. aluminium",
    "ANSYS Mechanical 2025 R2 · Series cost model",
    "Project_P3_Bypass_Housing_Portfolio_Report_v2.pdf",
    "<b>Problem</b> · Reduce the mass and cost of an aluminium housing exposed to 3 bar pressure, hot charge air and oil mist at 180 °C.<br><b>Contribution</b> · Compared PA66-GF35, welded stainless steel and a polymer design with metal inserts. PA66-GF35 was selected for further analysis.",
    "Method|Checked the port stress by hand and in ANSYS, assessed fatigue for 300,000 pressure cycles and estimated costs at 50,000 parts per year.",
    "Result|Estimated mass fell 48.2% from 650 to 337 g. Estimated unit cost fell 92.3% from €60.00 to €4.65. Simulated principal stress at the port was 5.88 MPa against a 32.0 MPa fatigue limit.",
    "Limitation|The fatigue estimate relies on material data and simulated stresses. Pressure cycling at 180 °C is still needed to test the design."
  ]
]
const sets=['Battery','P1','P2','P3'].map(k=>files.filter((f,n)=>![98,99,100,102,103,106,108,109,111,112].includes(n)&&f.includes('/'+k+'_')&&(k!=='Battery'||/_(TopIso|BottomUnderbody)\.png$/.test(f))))
const titles=['Mesh','Loads & supports','Von Mises stress','Plastic strain','Total deformation','Elastic strain','Reaction','Topology density','Principal stress']
function kind(f){return [/mesh/i,/loads/i,/von_mises|equivalent_stress|_stress_/i,/plastic/i,/deformation/i,/elastic/i,/reaction|rivet/i,/density/i,/principal/i].findIndex(r=>r.test(f))}
const nameOf=f=>f.split('/').pop().replace('.png','').replaceAll('_',' ')

const features=[
['Lightweight structures','−20.0%','Estimated frame mass','135.03 → 108.02 kg','+3.98%','Simulated displacement','3.194 → 3.321 mm'],
['Polymer bearings','−84%','Estimated bushing mass','13.74 → 2.17 g','€0.20','Estimated unit cost','€0.62 budget per part'],
['Crash loading','20.7 kN','Transverse simulation load','18.0 kN original requirement','23.0 kN','Longitudinal simulation load','20.0 kN original requirement'],
['Material substitution','−48.2%','Estimated housing mass','650 → 337 g','−92.3%','Estimated unit cost','€60.00 → €4.65']]
const scenes=[]
studies.forEach(([title,kpi,tools,pdf,intro,method,result,limit],i)=>{
 const f=features[i],list=sets[i],root=document.createElement('section')
 root.id='study'+i;root.className='chapter'
 const $=s=>root.querySelector(s)
 const copy=x=>x.split('|')[1]
 root.innerHTML=`<div class="lead"><article><small>0${i+1} / ${f[0]}</small><h2>${title}<em>.</em></h2><p>${intro.split('<br>')[0].split(' · ')[1]}</p><p>${intro.split('<br>')[1].split(' · ')[1]}</p><aside>${tools}</aside></article><div class="viewport"></div></div>
 <div class="sheet"><div class="inner"><div class="metrics">${[1,4].map(n=>'<div><strong>'+f[n]+'</strong><b>'+f[n+1]+'</b>'+f[n+2]+'</div>').join('')}</div>
 <div class="analysis"><div><h3>Method</h3><p>${copy(method)}</p></div><div><h3>Results</h3><p>${copy(result)}</p></div><div><h3>Limitations</h3><p>${copy(limit)}</p></div></div>
 ${brief(i).replace(' open','')}
 </div></div>
 <div class="gallery"><div class="row"><h3>ANSYS results</h3><a href="${pdf}" target="_blank" rel="noopener">View report ↗</a><a href="${pdf}" download>Download PDF ↓</a></div>
 ${i===2?'<p class="warning">Archived plots show earlier 24.5 and 27.0 kN cases. The report covers the revised 20.7 and 23.0 kN loads.</p>':''}
 <div class="tabs row"></div><div class="row"><select aria-label="Result file"></select>${i?'':'<select aria-label="Orientation" class="angle"><option value="TopIso">Top isometric</option><option value="BottomUnderbody">Bottom underbody</option></select>'}<button class="enlarge">Full size ↗</button></div><div class="plot"></div><div class="compare"></div>
 ${i?'':'<a class="movie" download href="candidate.avi">Download ANSYS deformation video · Candidate 04 · 355 kg · AVI, 5.3 MB ↓</a>'}</div>`
 document.querySelector('#work').append(root)
 scenes.push([$('.lead'),view($('.viewport'),i),document.querySelectorAll('nav a')[i]])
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
 select.onchange=show;render()
})
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const cover=$('.cover'),intro=$('.intro')
function scrollStory(){
 const H=innerHeight
 const t=Math.min(1,scrollY/cover.offsetHeight)
 if(!reduced.matches)intro.style.transform='translateY('+t*H*.24+'px) scale('+(1-.14*t)+')'
 for(const [lead,turn,link] of scenes){
 const r=lead.parentNode.getBoundingClientRect(),height=lead.offsetHeight
 link.classList.toggle('here',r.top<H*.5&&lead.parentNode.getBoundingClientRect().bottom>H*.5)
 if(r.top>H||r.top+height<0||reduced.matches)continue
 const p=(H-r.top)/(H+height)
 turn(p)
 lead.style.setProperty('--shift',Math.max(0,.45-p)*120+'px')
 lead.style.setProperty('--zoom',Math.min(1,.83+p*.39))
 }}
let scheduled=false
addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;scrollStory()})}},{passive:true})
scrollStory()

