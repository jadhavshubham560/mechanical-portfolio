// Coordinates in mm. Each extrusion carries its assembly level and surface finish.
function tray(){
 const v=[]
 function part(x,y,z,w,d,h,r=2,t=0,m=0,n=2){
 const ring=(a,b)=>Array.from({length:4*(n+1)},(_,i)=>{
 let k=Math.floor(i/(n+1)),u=(k+i%(n+1)/n)*Math.PI/2
 return [x+(k===0||k===3?1:-1)*(w/2-r)+(r-a)*Math.cos(u),y+(k<2?1:-1)*(d/2-r)+(r-a)*Math.sin(u),z+b]})
 function tri(a,b,c){let [i,j,k]=b.map((q,l)=>q-a[l]),[p,q,s]=c.map((q,l)=>q-a[l]),N=[j*s-k*q,k*p-i*s,i*q-j*p];for(let pt of [a,b,c])v.push(...pt,...N,t,m)}
 let e=Math.min(r*.55,h*.35,4),A=ring(0,0),B=ring(0,h-e),C=ring(e,h)
 A.forEach((a,i)=>{let j=(i+1)%A.length;tri([x,y,z],A[j],a);tri([x,y,z+h],C[i],C[j]);for(let [f,g] of [[A,B],[B,C]]){tri(f[i],f[j],g[j]);tri(f[i],g[j],g[i])}})
 }
 part(0,0,-55,2632,1484,20,76)
 part(0,0,-35,2520,1370,9,38,0,1)
 for(let s of [-1,1]){
 part(0,s*684,-35,2480,78,88,10)
 part(0,s*710,53,2450,10,5,3,0,1)
 part(s*1245,0,-35,64,1300,88,12)
 for(let i=-5;i<=5;i++){
 let x=i*222,y=s*740
 part(x,y,-44,124,94,23,21)
 part(x,y,-21,48,48,7,24,0,1,6)
 part(x,y,-14,30,30,10,15,0,0,1)
 part(x,s*681,53,22,22,5,11,0,1,4)
 }
 for(let i=-1.5;i<2;i++){
 let x=i*596,y=s*310
 part(x,y,-12,554,570,80,22,2,1)
 part(x,y,68,536,552,6,16,2,0)
 for(let j=-5;j<=5;j++)part(x+j*45,y,74,36,480,9,4,2,3)
 part(x,y+s*256,74,419,14,9,4,2,2)
 part(x-225,y+s*256,74,28,30,12,6,2,2)
 part(x,0,-25,516,46,74,6,1)
 }
 }
 for(let i=-1;i<=1;i++)part(i*596,0,-25,32,1280,83,6,1)
 part(0,0,86,2500,1370,12,52,3)
 for(let i=-4;i<=4;i++)part(i*242,0,98,170,1220,11,34,3)
 return new Float32Array(v)
}
const mesh=tray()
function view(el){
 el.innerHTML='<div class="read"><b>FIG. 01 &nbsp; / &nbsp; EV ENCLOSURE</b><button class="inspect">Inspect 3D</button></div><canvas aria-label="Drag to rotate the battery assembly"></canvas><div class="pins"></div><div class="modes">'+['Solid CAD','Exploded view','Topology / FEA'].map(x=>'<button>'+x+'</button>').join('')+'</div><label>Parametric illustration · Drag to orbit</label>'
 const canvas=el.querySelector('canvas'),inspect=el.querySelector('.inspect'),gl=canvas.getContext('webgl',{antialias:true,alpha:true})
 let mode=0,zoom=1,active=false,a=-.51,b=.59,A=a,B=b,lift=0,target=0,heat=0,visible=false,raf
 const buttons=[...el.querySelectorAll('.modes button')]
 function change(i,spread=i===1?1:0){
 mode=i;target=spread;buttons.forEach((q,j)=>q.classList.toggle('on',i===j))
 el.querySelector('.pins').innerHTML=i===1?'<i>Al 6061-T6</i><i>355 kg payload</i><i>27.01 kg saved</i>':i===2?'<i>Candidate 04</i><i>+3.98% deflection</i>':''
 el.querySelector('label').innerHTML=i===2?'<u></u> Illustrative field · See ANSYS plots below':'Parametric illustration · Drag to orbit'
 draw()
 }
 if(!gl){canvas.outerHTML='<img class="fallback" src="public/frame.png" alt="SolidWorks frame">';el.querySelector('label').textContent='WebGL unavailable · SolidWorks reference';el.querySelector('.modes').remove();inspect.remove();return ()=>{}}
 let p=gl.createProgram()
 function shader(type,src){let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(p,s)}
 shader(gl.VERTEX_SHADER,`attribute vec3 pos,n;attribute vec2 part;uniform vec4 cam;uniform vec2 state;varying vec3 N,P;varying vec2 id;
 vec3 rot(vec3 x){float c=cos(cam.x),s=sin(cam.x),u=cos(cam.y),v=sin(cam.y);float y=s*x.x+c*x.y;return vec3(c*x.x-s*x.y,v*y+u*x.z,u*y-v*x.z);}
 void main(){P=pos;N=rot(normalize(n));id=part;vec3 x=pos;x.z+=(part.x-1.5)*state.x*380.;vec3 r=rot(x);gl_Position=vec4(r.xy*cam.zw,r.z/5000.,1.);}`)
 shader(gl.FRAGMENT_SHADER,`precision highp float;varying vec3 N,P;varying vec2 id;uniform vec2 state;
 void main(){
 if(id.x>2.5&&state.x<.025)discard;
 if(state.y>.5&&id.x>1.5)discard;
 vec3 n=normalize(N);float l=max(dot(n,normalize(vec3(-.4,.75,-.6))),0.);
 float h=pow(max(0.,dot(n,normalize(vec3(.08,.51,-.86)))),18.);
 float g=.48+.20*sin(P.x*.003+P.y*.002)+.025*sin(P.y*2.);
 vec3 col=vec3(.69,.77,.86)*(.24+.67*l+g*.34);
 if(id.y>.5)col*=.24;
 if(id.y>1.5)col=vec3(1.,.28,.035)*(.65+.45*l);
 if(id.y>2.5)col=vec3(.25,.33,.41)*(.55+.55*l+g*.52);
 col+=h*.28+pow(1.-abs(n.z),4.)*.14;
 float f=clamp(.15+.72*abs(sin(P.x*.004)*cos(P.y*.004))+.12*cos(P.x*.009),0.,1.);
 vec3 stress=mix(mix(vec3(0.,.65,1.),vec3(.13,.78,.37),smoothstep(.15,.55,f)),mix(vec3(1.,.68,.04),vec3(.96,.15,.08),smoothstep(.75,.95,f)),smoothstep(.5,.75,f));
 if(state.y>.5&&abs(P.x)<1090.&&abs(P.y)<590.&&id.x<.5){vec2 q=abs(abs(P.xy)-vec2(555.,305.))-vec2(437.,204.);if(length(max(q,0.))<54.)discard;}
 gl_FragColor=vec4(mix(col,stress*(.45+.65*l),state.y),1.);}`)
 gl.linkProgram(p);gl.useProgram(p);gl.enable(gl.DEPTH_TEST)
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,mesh,gl.STATIC_DRAW)
 for(let [key,k,o] of [['pos',3,0],['n',3,12],['part',2,24]]){let j=gl.getAttribLocation(p,key);gl.enableVertexAttribArray(j);gl.vertexAttribPointer(j,k,gl.FLOAT,false,32,o)}
 function draw(){
 cancelAnimationFrame(raf);if(!visible)return
 let d=Math.min(2,devicePixelRatio),w=Math.round(canvas.clientWidth*d),h=Math.round(canvas.clientHeight*d)
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)}
 let speed=matchMedia('(prefers-reduced-motion: reduce)').matches?1:.13
 a+=(A-a)*speed;b+=(B-b)*speed;lift+=(target-lift)*speed;heat+=((mode===2?1:0)-heat)*speed
 let scale=Math.min(w/1600,h/(1120+lift*355))*zoom
 gl.uniform4f(gl.getUniformLocation(p,'cam'),a,b,scale/w,scale/h)
 gl.uniform2f(gl.getUniformLocation(p,'state'),lift,heat)
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,mesh.length/8)
 if(Math.abs(A-a)+Math.abs(B-b)+Math.abs(target-lift)+Math.abs((mode===2?1:0)-heat)>.001)raf=requestAnimationFrame(draw)
 }
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;draw()}).observe(el)
 new ResizeObserver(draw).observe(canvas)
 buttons.forEach((q,j)=>q.onclick=()=>change(j));change(0)
 inspect.onclick=()=>{active=!active;inspect.textContent=active?'Reset view':'Inspect 3D';canvas.style.touchAction=active?'none':'pan-y';canvas.toggleAttribute('data-lenis-prevent',active);if(!active){zoom=1;A=-.51;B=.59;draw()}}
 canvas.onwheel=e=>{if(active){e.preventDefault();zoom=Math.min(3,Math.max(.5,zoom*Math.exp(-e.deltaY*.001)));draw()}}
 canvas.onpointerdown=e=>canvas.setPointerCapture(e.pointerId)
 canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)&&e.buttons){A+=e.movementX*.008;B+=e.movementY*.008;draw()}}
 return i=>{A=-.51+i*.38;B=i===3?1:.59;change([0,1,1,2,0][i],[0,.55,1,0,0][i])}
}
