// Surface of quadratic tetrahedra from Candidate 04 and P2 Workbench solver inputs.
// Vertex coordinates are stored as hundredths of a millimetre. No inferred components.
function unpack(data,striker,extra){
 const bytes=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0)).buffer
 let out=[]
 for(const [index,[a,b,c,d]] of data.entries()){
 const scalar=d?new Float32Array(bytes(d)):null;const disp=c?new Int16Array(bytes(c)):null;const pos=new Int32Array(bytes(a)),tri=new Uint16Array(bytes(b))
 const point=i=>{let [x,y,z]=[0,1,2].map(j=>pos[3*i+j]/100)
 return extra?[x,y,z]:striker?[-z*38,(x-17)*38,(y-15)*38]:[x+100,-z,y-52]}
 for(let t=0;t<tri.length;t+=3){
 let v=[0,1,2].map(k=>point(tri[t+k]))
 let [x,y,z]=v[1].map((n,k)=>n-v[0][k]),[u,w,r]=v[2].map((n,k)=>n-v[0][k])
 let normal=[y*r-z*w,z*u-x*r,x*w-y*u]
 for(let j=0;j<3;j++)out.push(...v[j],...normal,index,j,...(disp?[0,1,2].map(k=>disp[tri[t+j]*3+k]/32000):[0,0,0]),scalar?.[2*tri[t+j]]||0,scalar?.[2*tri[t+j]+1]||0)
 }}
 return new Float32Array(out)
}
let meshes=[]
function view(el,i){
 const iModel=i,striker=i===2, extra=i===1||i===3
 const lab=!!window.field;let dx=0,dy=0,pan=false,amount=0,playing=false,phase=0
 let mesh=lab?unpack(field,false,true):meshes[i]??=unpack([frameData,leverData,strikerData,housingData][i],striker,extra)
 el.innerHTML='<div class="read"><b>'+(['Enclosure','Lever & bushings','Striker','Housing'][i])+'</b><button class="inspect">Reset view</button></div><canvas aria-label="Rotate the actual solver geometry"></canvas><div class="pins"></div><div class="modes">'+(i===3?['Assembly','Mesh']:i?['Assembly','Exploded view','Mesh']:['Assembly','Exploded view','Mesh','Frame']).map(x=>'<button>'+x+'</button>').join('')+'</div><label></label>'
 const canvas=el.querySelector('canvas'),inspect=el.querySelector('.inspect'),gl=canvas.getContext('webgl',{antialias:true,alpha:true})
 let mode=0,zoom=1,active=false,a=-.51,b=.59,A=a,B=b,lift=0,target=0,visible=false,raf
 const buttons=[...el.querySelectorAll('.modes button')]
 function change(i){
 mode=i;target=i===2?1:0;buttons.forEach((q,j)=>q.classList.toggle('on',i===(iModel===3&&j===1?3:(j+1)%4)))
 el.querySelector('label').textContent=('Shift + drag to pan')+' · Drag to orbit'
 draw()
 }
 if(!gl){canvas.outerHTML='<img class="fallback" src="'+(briefs[i][0])+'" alt="Engineering reference">';el.querySelector('label').textContent='WebGL unavailable · Project reference';el.querySelector('.modes').remove();inspect.remove();return ()=>{}}
 gl.getExtension('OES_standard_derivatives')
 let p=gl.createProgram()
 function shader(type,src){let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(p,s)}
 shader(gl.VERTEX_SHADER,`attribute vec3 pos,n,delta;attribute vec2 results;uniform vec3 move;varying float mag;attribute vec2 part;uniform vec4 cam;uniform vec2 state;varying vec3 N,P;uniform float striker;varying vec2 id;
 vec3 rot(vec3 x){float c=cos(cam.x),s=sin(cam.x),u=cos(cam.y),v=sin(cam.y);float y=s*x.x+c*x.y;return vec3(c*x.x-s*x.y,v*y+u*x.z,u*y-v*x.z);}

 void main(){N=rot(normalize(n));id=part;
 P=part.y<.5?vec3(1,0,0):part.y<1.5?vec3(0,1,0):vec3(0,0,1);
 mag=state.y>5.5?results.y:state.y>4.5?results.x:length(delta);vec3 x=pos+delta*move.z*210.;float level=striker>.5?part.x-.5:part.x<.5?0.:part.x<1.5?-1.:1.;
 x.z+=level*state.x*450.;vec3 r=rot(x);gl_Position=vec4(r.xy*cam.zw+move.xy,r.z/5000.,1.);}`)
 shader(gl.FRAGMENT_SHADER,`#extension GL_OES_standard_derivatives : enable
 precision highp float;varying float mag;varying vec3 N,P;varying vec2 id;uniform vec2 state;uniform float striker;
 void main(){
 if(state.y<.5&&id.x>.5)discard;
 vec3 n=normalize(N);if(n.z>0.)n=-n;
 float diff=max(0.,dot(n,normalize(vec3(-.5,.75,-.55))));
 float spec=pow(max(0.,dot(n,normalize(vec3(.12,.52,-.85)))),20.);
 vec3 base=id.x<.5?vec3(.69,.78,.88):id.x<1.5?vec3(.4,.51,.64):vec3(.62,.67,.73);
 if(striker>.5&&id.x>.5)base=vec3(.9,.75,.53);
 vec3 c=base*(.47+.62*diff)+spec*.24+.10*pow(1.-abs(n.z),2.);
 if(state.y>3.5){c=clamp(1.5-abs(4.*mag-vec3(3.,2.,1.)),0.,1.);c=mix(c,vec3(.18,.49,1.),.34*(1.-smoothstep(0.,.17,mag)));c=c*(.83+.24*diff)+vec3(.08*diff+.12*spec+.13*pow(1.-abs(n.z),2.));}else if(state.y>2.5){vec3 e=smoothstep(vec3(0),fwidth(P)*.86,P);c=mix(vec3(.035,.075,.09),c*vec3(.65,1.14,1.15),min(e.x,min(e.y,e.z)));}
 gl_FragColor=vec4(c,1.);}`)
 gl.linkProgram(p);gl.useProgram(p);gl.enable(gl.DEPTH_TEST)
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,mesh,gl.STATIC_DRAW)
 for(let [key,k,o] of [['pos',3,0],['n',3,12],['part',2,24],['delta',3,32],['results',2,44]]){let j=gl.getAttribLocation(p,key);gl.enableVertexAttribArray(j);gl.vertexAttribPointer(j,k,gl.FLOAT,false,52,o)}
 function draw(){
 cancelAnimationFrame(raf);if(!visible)return
 let d=Math.min(2,Math.max(1.5,devicePixelRatio)),w=Math.round(canvas.clientWidth*d),h=Math.round(canvas.clientHeight*d)
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)}
 let speed=matchMedia('(prefers-reduced-motion: reduce)').matches?1:.13
 a+=(A-a)*speed;b+=(B-b)*speed;lift+=(target-lift)*speed;
 let scale=Math.min(w/1560,h/((i===3?1710:striker?1350:1180)+lift*355))*zoom*(lab && !i ? 1.16 : 1)
 gl.uniform3f(gl.getUniformLocation(p,'move'),dx,dy,amount)
 gl.uniform4f(gl.getUniformLocation(p,'cam'),a,b,scale/w,scale/h)
 gl.uniform2f(gl.getUniformLocation(p,'state'),lift,mode);gl.uniform1f(gl.getUniformLocation(p,"striker"),Number(striker))
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,mesh.length/13)
 if(Math.abs(A-a)+Math.abs(B-b)+Math.abs(target-lift)>.001)raf=requestAnimationFrame(draw)
 }
 const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;draw()});io.observe(el)
 const ro=new ResizeObserver(draw);ro.observe(canvas);el.release=()=>{io.disconnect();ro.disconnect();cancelAnimationFrame(raf);gl.getExtension("WEBGL_lose_context")?.loseContext()}
 let manual=false,spin=false,clock=0
 const play=document.createElement('button')
 play.className='inspect'
 play.textContent='▷ Rotate'
 inspect.before(play)
 function stop(){manual=true;spin=false;play.textContent='▷ Rotate'}
 function tick(t){if(!spin)return
 if(visible){A+=Math.min(50,t-clock)*.00065;draw()}
 clock=t;requestAnimationFrame(tick)}
 play.onclick=()=>{if(spin)return stop();manual=true;spin=true;play.textContent='Ⅱ Pause';clock=performance.now();requestAnimationFrame(tick)}
 buttons.forEach((q,j)=>q.onclick=()=>{stop();change((iModel===3&&j===1?3:(j+1)%4))});change(1)
 inspect.onclick=()=>{stop();dx=dy=0;zoom=1;a=A=-.325;b=B=i===1?1.31:.61;lift=0;change(1);draw()}
 canvas.onwheel=e=>{if(e.shiftKey){e.preventDefault();zoom=Math.min(3,Math.max(.5,zoom*Math.exp(-e.deltaY*.001)));draw()}}
 let lastX,lastY;canvas.onpointerdown=e=>{lastX=e.clientX;lastY=e.clientY;stop();canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)){let mx=e.clientX-lastX,my=e.clientY-lastY;lastX=e.clientX;lastY=e.clientY;if(pan||e.shiftKey||e.buttons===4){dx+=2*mx/canvas.clientWidth;dy-=2*my/canvas.clientHeight;draw();return}A+=mx*.008;B+=my*.008;draw()}}

 if(lab){
 const btn=$('#animate'),legend=$('#legend')
 el.querySelector('.modes').remove();el.querySelector('.read').remove()
 canvas.style.touchAction='none';active=true;manual=true
 function pause(){playing=false;btn.textContent='▶ Play animation';cancelAnimationFrame(anim)}
 let anim,last=0
 function step(t){if(!playing)return;phase+=Math.min(50,t-last)/600;last=t;amount=(1-Math.cos(phase))/2;draw();anim=requestAnimationFrame(step)}
 let current=0
 function display(t){current=t;pause();const deform=t===4;amount=0
 if(t===9){A=-.52;B=i===1 ? 1.02 : i===2 ? .48 : .62;dx=dy=0;zoom=1}
 if(t===5&&i===0){A=0;B=-1.24}
 change(({9:1,2:5,5:6,4:4})[t]||3)
 legend.innerHTML=t===9?'3D geometry · Orthographic':t===2||t===5?(t===2?'Equivalent stress':'Elastic strain')+'<div class="scale"></div>0 to '+(t===2?ranges[0].toFixed(3)+' MPa':ranges[1].toPrecision(5)+' mm/mm'):deform?'Surface displacement · mm<div class="scale"></div>0 to '+peak.toFixed(4)+' mm':'Orthographic surface mesh'
 el.querySelector('label').textContent=pan?'Drag to pan':'Drag to orbit · Shift + scroll to zoom'}
 btn.onclick=()=>{if(playing)return pause();if(mode!==4){display(4);phase=0}playing=true;btn.textContent='Ⅱ Pause animation';last=performance.now();anim=requestAnimationFrame(step)}
 $('#pan').onclick=e=>{pan=!pan;e.currentTarget.classList.toggle('on',pan);el.querySelector('label').textContent=pan?'Drag to pan':'Drag to orbit'}
 $('#flip').onclick=()=>{B=-B;A+=Math.PI;draw()}
 $('#plus').onclick=()=>{zoom=Math.min(5,zoom*1.25);draw()}
 $('#minus').onclick=()=>{zoom=Math.max(.35,zoom/1.25);draw()}
 $('#reset').onclick=()=>{pause();dx=dy=0;zoom=1;A=-.52;B=i===1?1.02:i===2?.48:.62;if(pan)$('#pan').click();display(current)}
 el.display=display;display(9)
 }

 return t=>{if(!manual){A=-.75+t*.85;B=(i===1?1.15:.45)+t*.32;draw()}}
}

