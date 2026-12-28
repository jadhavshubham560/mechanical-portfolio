const url=f=>files.indexOf(f)+'.png';const $=s=>document.querySelector(s)
view($('#heroView'))
let stageView=view($('#stage'))
const stages=[
['CAD reconstruction','I reconstructed the battery frame in SolidWorks and kept the mounting interfaces fixed. For the lever, I checked the Ø 16 H10/c10 fit using ISO 286.'],
['Material & cost','I compared PA66-GF35, PA66 + PTFE and 51CrV4 QT for different load and temperature requirements, with series estimates for 50,000 to 250,000 parts per year.'],
['Mesh & contact','I checked convergence across the 0.5 mm bearing wall with two radial layers. For the striker, I used bilinear isotropic hardening (TB,BISO) and extracted rivet reactions.'],
['Loads & fatigue','The studies cover a 20 g crash, bearing clearance down to −40 °C and a housing fatigue calculation for 300,000 pressure cycles at 180 °C.'],
['Manufacturing review','I documented frame pockets, molded rib geometry and material choices. Prototype pull tests and pressure cycling remain necessary before production release.']]
stages.forEach(([h,t],i)=>$('#steps').insertAdjacentHTML('beforeend','<article><small>0'+(i+1)+' / 05</small><h3>'+h+'</h3><p>'+t+'</p></article>'))
let current=-1
function scrollStage(){let steps=[...document.querySelectorAll('#steps article')],i=steps.findLastIndex(e=>e.getBoundingClientRect().top<innerHeight*.63);if(i!==current&&i>=0){current=i;stageView(i);steps.forEach((s,j)=>s.classList.toggle('focus',j===i))}}
addEventListener('scroll',scrollStage);scrollStage()
const studies=[
['EV battery enclosure','20.0% lighter frame','SolidWorks · ANSYS Mechanical · Granta EduPack','WPA_Battery_Enclosure_Updated.pdf',
'This academic reconstruction explores a Model 3 inspired enclosure with a 355 kg module payload. I used the density field to guide four rounded pockets while retaining the mounts.',
'135.03 kg → 108.02 kg|Candidate 04 saves 27.01 kg of frame mass.',
'+3.98% displacement|Reported maximum static displacement change under equivalent mounting assumptions. Peak frame stress increased 25.06%, while the assembly peak changed by less than 1%.',
'Comparison limits|The report records discrepancies between solver runs. A matched rerun and local mesh refinement are needed to isolate the pocket effect. The 6061-T6 finish in the viewer is illustrative.'],
['Seat adjuster lever','84% lighter bushings','ANSYS Mechanical 2025 R2 · ISO 286','Project_P1_Seat_Adjuster_Lever_Full_Report_v2.pdf',
'I evaluated injection molded PA66 + 15% PTFE in place of sintered bronze across LF1 to LF5, including a 9.0 kN crash at 20 g and +85 °C.',
'0.20 €/part|68% below the 0.62 € ceiling. The pv check covered 30,000 wear cycles.',
'0.0000 plastic strain|Fully elastic response with SF = 1.76 against 42 MPa yield at +85 °C. Two radial layers across the 0.5 mm wall gave 18.93 MPa in the LF4 convergence check.',
'ISO 286 H10/c10|Running clearance was 0.164–0.304 mm at −40 °C and +0.028 to +0.168 mm at +85 °C. POM-C reached −0.002 mm interference.'],
['Door lock striker','+15% crash loads','ANSYS Mechanical 2025 R2 · Nonlinear contact','Project_P2_Lock_Striker_Portfolio_Report_v3.pdf',
'I retained the Ø 7.5 mm wire and 4.0 mm plate in the supplied STEP geometry. The upgraded cases were 20.7 kN transverse pull and 23.0 kN longitudinal shear and bending.',
'0.260 €/part|7.1% below the 0.28 € ceiling. Loop in 51CrV4 QT with yield / UTS of 1,350 / 1,600 MPa. S700MC plate at 700 / 800 MPa.',
'132,250 N·mm per leg|Double curvature portal frame estimate. Extracted rivet reactions were 20,700.7 N transverse and 23,000.1 N longitudinal.',
'Retention checks|Safety factors were 4.20 for pull through, 3.55 for shank shear and 2.09 for plate bearing. Sharp corners produce local singularities. Plastic bending warrants physical pull tests.'],
['Charge-air bypass housing','92.3% lower unit cost','ANSYS Mechanical 2025 R2 · Series cost model','Project_P3_Bypass_Housing_Portfolio_Report_v2.pdf',
'I compared A, PA66-GF35, with B, welded 1.4301 stainless steel, and C, polymer with metal inserts. The housing sees hot charge air and oil mist at 180 °C continuous service.',
'650 g → 337 g|48.2% lighter than the aluminum casting. At 50,000 parts/year the estimate fell from 60.00 € to 4.65 €/part, 41.9% below the 8.00 € cap.',
'3 bar / 0.30 MPa|Calculated notch stress was 9.08 MPa against 9.04 MPa equivalent stress in ANSYS. Maximum principal stress at the port was 5.88 MPa.',
'300,000 cycles|The fatigue assessment uses a pulsating stress limit. Rig testing at 180 °C is still needed.']]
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
 dlg.innerHTML=`<div class="bar"><small>0${i+1} / Inspection</small><a class="primary" download href="${pdf}">Download report ↓</a><button aria-label="Close">✕</button></div><h2>${title}</h2><span>${tools}</span><p>${intro}</p>
 ${i===2?'<div id="p2view" class="viewport"></div><p class="warning">The five archived plots show the earlier 24.5 and 27.0 kN cases. See report v3 for the revised 20.7 and 23.0 kN checks.</p>':''}
 <div class="tabs row"></div><div class="row"><select aria-label="Result file"></select>${i?'':'<select aria-label="Orientation" id="angle"><option value="TopIso">Top isometric</option><option value="BottomUnderbody">Bottom underbody</option></select>'}<button id="enlarge">Full size ↗</button></div>
 <div class="plot"></div><div id="compare"></div><div class="details">${details.map(d=>'<div><b>'+d.split('|')[0]+'</b><p>'+d.split('|')[1]+'</p></div>').join('')}</div>${i?'':'<img width="100%" src="frame.png" alt="Candidate 04 in SolidWorks">'}`
 $('.bar button').onclick=()=>dlg.close()
 const select=$('dialog select')
 function show(){
 let f=files[parseInt(select.value)],base=!i&&f.includes('/E_')&&list.find(q=>q.includes('/B_')&&!q.includes('_03_0')&&kind(q)===type&&(angle?q.endsWith(angle+'.png'):!/TopIso|BottomUnderbody/.test(q)))
 $('.plot').innerHTML='<img alt="Selected ANSYS plot" src="'+url(f)+'">'+(base?'<img class="before" alt="Baseline plot" src="'+url(base)+'">':'')
 $('#compare').innerHTML=base?'<div class="row">Baseline · 135.03 kg<input aria-label="Baseline share" type="range" value="50">Candidate 04 · 108.02 kg</div>':''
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




