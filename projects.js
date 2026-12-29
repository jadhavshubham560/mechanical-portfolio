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
view($('#heroView'))
let stageView=view($('#stage'))
const views=[
['Frame geometry','Four rounded pockets','The topology study identified material that could be removed from the frame. The revised SolidWorks model keeps the mounting interfaces in their original positions.','Estimated frame mass','135.03 → 108.02 kg'],
['Assembly','Module loading','The static model applies an estimated 355 kg module payload. Both frames use the same B pillar and underbody supports so the comparison isolates the geometry change.','Simulated maximum displacement','3.194 → 3.321 mm'],
['Exploded view','Frame and covers','Separating the parts shows which mass changed. The 20.0% reduction applies to the frame alone. It excludes the covers and battery modules.','Estimated saving vs 135.03 kg frame','27.01 kg'],
['Surface mesh','Pocket edges','The simulated peak frame stress rose by 25.06%. A finer mesh around the pocket edges would help establish how sensitive that peak is to element size.','Simulated peak frame stress','6.796 → 8.499 MPa']]
function panel(i){
const [name,title,copy,label,value]=views[i]
$('#note').innerHTML='<span>0'+(i+1)+' / '+name+'</span><h3>'+title+'</h3><p>'+copy+'</p><div>'+label+'<strong>'+value+'</strong></div>'
document.querySelectorAll('#stage .modes button').forEach((b,j)=>b.setAttribute('aria-pressed',j===i))
}
document.querySelectorAll('#stage .modes button').forEach((b,i)=>b.onclick=()=>{stageView(i);panel(i)})
stageView(0);panel(0)
document.querySelectorAll('.check').forEach((b,i)=>b.onclick=()=>openStudy(i))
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
const dlg=$('dialog')
studies.forEach(([title,kpi,tools],i)=>{
 let img=sets[i].find(f=>[ /E_.*Stress_TopIso/,/Stress_LF5/,/Stress_F2/,/04_Stress/][i].test(f))
 let card=document.createElement('button');card.innerHTML='<div class="row"><small>0'+(i+1)+' / '+kpi+'</small><strong>↗</strong></div><img loading="lazy" src="'+url(img)+'" alt=""><h3>'+title+'</h3><span>'+tools+'</span>';card.onclick=()=>openStudy(i);$('#cards').append(card)
})
dlg.onclose=()=>{$('#p2view')?.release?.();document.body.style.overflow='';window.lenis?.start()}
function openStudy(i){
 const [title,kpi,tools,pdf,intro,...details]=studies[i],list=sets[i]
 let angle='TopIso',type=2
 dlg.innerHTML=`<div class="bar"><small>0${i+1} / Simulation</small><a class="primary" download href="${pdf}">Download report ↓</a><button aria-label="Close">✕</button></div><h2>${title}</h2><span>${tools}</span>${brief(i)}<p>${intro}</p>
 ${i===2?'<div id="p2view" class="viewport"></div><p class="warning">The five archived plots show the earlier 24.5 and 27.0 kN cases. See report v3 for the revised 20.7 and 23.0 kN checks.</p>':''}
 <div class="tabs row"></div><div class="row"><select aria-label="Result file"></select>${i?'':'<select aria-label="Orientation" id="angle"><option value="TopIso">Top isometric</option><option value="BottomUnderbody">Bottom underbody</option></select>'}<button id="enlarge">Full size ↗</button></div>
 <div class="plot"></div><div id="compare"></div><div class="details">${details.map(d=>'<div><b>'+d.split('|')[0]+'</b><p>'+d.split('|')[1]+'</p></div>').join('')}</div>${i?'':'<img width="100%" src="frame.png" alt="Candidate 04 in SolidWorks">'}`
 $('.bar button').onclick=()=>dlg.close()
 const select=$('dialog select')
 function show(){
 let f=files[parseInt(select.value)],base=!i&&f.includes('/E_')&&list.find(q=>q.includes('/B_')&&!q.includes('_03_0')&&kind(q)===type&&(angle?q.endsWith(angle+'.png'):!/TopIso|BottomUnderbody/.test(q)))
 $('.plot').innerHTML='<img alt="Selected ANSYS plot" src="'+url(f)+'">'+(base?'<img class="before" alt="Baseline plot" src="'+url(base)+'">':'')
 $('#compare').innerHTML=base?'<div class="row">Baseline · est. 135.03 kg<input aria-label="Baseline share" type="range" value="50">Candidate 04 · est. 108.02 kg</div>':''
 if(base)$('#compare input').oninput=e=>$('.before').style.clipPath='inset(0 '+(100-e.target.value)+'% 0 0)'
 $('#enlarge').onclick=()=>window.open(url(f),'_blank','noopener')
 }
 function render(){
 let options=list.filter(f=>kind(f)===type&&(i|| (angle?f.endsWith(angle+'.png'):!/TopIso|BottomUnderbody/.test(f)))).sort((a,b)=>Number(b.includes('/E_'))-Number(a.includes('/E_')))
 select.innerHTML=options.map(f=>'<option value="'+url(f)+'">'+nameOf(f)+'</option>').join('')
 document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',+b.value===type));show()
 }
 titles.forEach((x,j)=>{if(list.some(f=>kind(f)===j)){let b=document.createElement('button');b.value=j;b.textContent=x;b.onclick=()=>{type=j;render()};$('.tabs').append(b)}})
 if(!i)$('#angle').onchange=e=>{angle=e.target.value;render()}
 select.onchange=show;render();window.lenis?.stop();document.body.style.overflow='hidden';dlg.showModal();if(i===2)view($('#p2view'),true);dlg.scrollTop=0
}







