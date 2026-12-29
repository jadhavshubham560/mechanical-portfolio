(()=>{
const el=document.querySelector('#engine'),cv=el.querySelector('canvas'),power=$('#power'),sound=$('#audioSwitch'),rev=$('#speed'),note=$('#motorNote')
const gl=cv.getContext('webgl',{antialias:true,alpha:true})
let running=false,muted=false,fast=false,ctx,gain,voice,visible=false,raf,theta=.6,rpm=0,last=0,yaw=-.64,pitch=.36
function audio(){
 if(!ctx){
 ctx=new AudioContext()
 const sr=ctx.sampleRate,len=Math.round(sr*120/900),buf=ctx.createBuffer(1,len,sr),wave=buf.getChannelData(0)
 // Two crank turns, eight combustion events. Decaying exhaust pulse and filtered turbulence.
 let seed=342,noise=0
 for(let i=0;i<len;i++){
 let t=i/len*8,k=Math.floor(t),u=t-k
 seed=seed*16807%2147483647;noise=.65*noise+.35*(2*seed/2147483647-1)
 wave[i]=(.88+.08*Math.cos(k*2.356)+.04*Math.sin(k*1.571))*Math.exp(-u*4.6)*(Math.sin(6.283*u*1.38)+.58*Math.sin(6.283*u*3.85)+.32*Math.sin(6.283*u*8)+.33*noise)*.56
 }
 voice=ctx.createBufferSource();voice.buffer=buf;voice.loop=true
 let low=ctx.createBiquadFilter();low.type='lowpass';low.frequency.value=2100
 gain=ctx.createGain();gain.gain.value=0;voice.connect(low).connect(gain).connect(ctx.destination);voice.start()
 }
 ctx.resume().catch(()=>{note.textContent='Audio unavailable · Animation only'})
}
function volume(){if(gain)gain.gain.setTargetAtTime(running&&!muted&&visible?.22:0,ctx.currentTime,.028)}
function stop(){
 running=fast=false;rpm=0;power.textContent='▶ Start engine';rev.disabled=true;rev.textContent='Rev';volume();note.textContent='Ferrari-inspired concept · Synthesized sound';cancelAnimationFrame(raf);draw()
}
$('#battery').onclick=()=>{stop();el.hidden=true;el.style.display='none';$('#evWrap').hidden=false}
$('#backV8').onclick=()=>{$('#evWrap').hidden=true;el.hidden=false;el.style.display='';draw()}
if(!gl){power.disabled=rev.disabled=sound.disabled=true;note.textContent='WebGL unavailable · Select EV enclosure for a reference image';return}
const pr=gl.createProgram()
function shader(type,src){let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(pr,s)}
shader(gl.VERTEX_SHADER,`attribute vec3 p,n,c;uniform vec4 cam,pose; varying vec3 N,C,V;
vec3 rx(vec3 a,float t){return vec3(a.x,a.y*cos(t)-a.z*sin(t),a.y*sin(t)+a.z*cos(t));}
vec3 world(vec3 a){float x=cos(cam.x),y=sin(cam.x);return rx(vec3(x*a.x+y*a.z,a.y,-y*a.x+x*a.z),cam.y);}
void main(){V=world(rx(p,pose.w)+pose.xyz-vec3(0.,35.,0.));N=world(rx(n,pose.w));C=c;gl_Position=vec4(V.xy*cam.zw,-V.z/550.,1.);}`)
shader(gl.FRAGMENT_SHADER,`precision highp float; varying vec3 N,C,V;
void main(){vec3 n=normalize(N);if(n.z<0.)n=-n;
 float spec=pow(max(0.,dot(n,normalize(vec3(-.25,.62,.9)))),38.)+.5*pow(max(0.,dot(n,normalize(vec3(.8,.1,.5)))),28.);
 float env=.36+.39*max(0.,dot(n,normalize(vec3(-.4,.85,.35))))+.23*abs(n.y)+.16*cos(12.*n.x+V.x*.014);
 vec3 col=C*env+spec*.52+vec3(.18,.22,.3)*pow(1.-abs(n.z),2.);
 gl_FragColor=vec4(col,1.);}`)
gl.linkProgram(pr);gl.useProgram(pr);gl.enable(gl.DEPTH_TEST)
const metal=[.82,.88,.94],dark=[.21,.26,.33],steel=[.48,.57,.67],orange=[1,.32,.068],black=[.065,.08,.105]
let verts=[],shapes={}
function begin(name){shapes[name]={start:verts.length/9}}
function end(name){shapes[name].count=verts.length/9-shapes[name].start}
// Revolved machined profiles. X is the crankshaft axis.
function turn(axis,x,y,z,profile,color,count=48){
 const trans=(a,b,c)=>axis==='x'?[a,b,c]:[b,a,c]
 for(let j=1;j<profile.length;j++){
 let [a,r]=profile[j-1],[b,s]=profile[j],l=Math.hypot(s-r,b-a)||1
 for(let i=0;i<count;i++){
 const point=(k,h,d)=>{let t=k*Math.PI*2/count,u=Math.cos(t),v=Math.sin(t),q=trans(h,d*u,d*v);verts.push(q[0]+x,q[1]+y,q[2]+z,...trans((r-s)/l,(b-a)*u/l,(b-a)*v/l),...color)}
 point(i,a,r);point(i,b,s);point(i+1,b,s);point(i,a,r);point(i+1,b,s);point(i+1,a,r)
 }
 }
}
function cyl(axis,x,y,z,h,r,c,b=.55,k=48){
 let t=h/2,e=Math.min(b,t*.6,r*.35)
 turn(axis,x,y,z,[[-t,0],[-t,r-e],[-t+e,r],[t-e,r],[t,r-e],[t,0]],c,k)
}
function bar(x,y,z,w,h,d,c){
 let pts=Array.from({length:8},(_,i)=>[x+(i&1?w:-w)/2,y+(i&2?h:-h)/2,z+(i&4?d:-d)/2])
 for(let [a,b,f,g,n] of [[0,2,6,4,[-1,0,0]],[1,3,7,5,[1,0,0]],[0,1,5,4,[0,-1,0]],[2,3,7,6,[0,1,0]],[0,1,3,2,[0,0,-1]],[4,5,7,6,[0,0,1]]])for(let i of [a,b,f,a,f,g])verts.push(...pts[i],...n,...c)
}
begin('piston')
cyl('y',0,4,0,36,32,metal,1.2)
for(let h of [9,13,17])cyl('y',0,h,0,1.65,32.13,black,.12)
cyl('y',0,19.5,0,1.2,32.15,orange,.15)
cyl('y',0,22,0,1,28,steel)
cyl('y',0,22.55,0,.7,24,metal)
for(let side of [-1,1]){
 cyl('x',side*30,0,0,5,8,steel)
 cyl('x',side*32.6,0,0,.5,6.6,black)
 cyl('x',side*33,0,0,.55,4.7,dark)
}
end('piston')
begin('rod')
bar(0,49,0,6,90,8,steel)
for(let s of [-1,1])bar(0,49,s*5,10,89,2.4,metal)
cyl('x',0,0,0,12,16,steel)
cyl('x',0,98,0,11,11,steel)
for(let s of [-1,1]){
 cyl('x',s*6,0,0,1.6,12,metal)
 cyl('x',s*7,0,0,1.1,10,dark)
 cyl('y',0,-2,s*14,13,3.8,metal,.3,6)
}
end('rod')
begin('shaft')
const R=29,L=98,bays=[-129,-43,43,129],signs=[1,-1,-1,1]
for(let i=0;i<4;i++){
 let x=bays[i],s=signs[i]
 cyl('x',x,R*s,0,38,10,metal)
 for(let side of [-1,1]){
 let a=x+side*23
 cyl('x',a,-s*13,0,12,25,dark)
 bar(a,s*13,0,12,36,29,steel)
 cyl('x',a,s*R,0,12,15,steel)
 cyl('x',a+side*6.2,s*R,0,1,7,dark)
 cyl('x',a+side*6.8,s*R,0,1,4.3,metal,.2,6)
 }
}
for(let x of [-172,-86,0,86,172]){
 cyl('x',x,0,0,30,13,metal);cyl('x',x,0,0,15,16,dark);cyl('x',x,0,0,2,16.3,orange)
}
for(let i=0;i<4;i++)cyl('x',190+i*3,0,0,2,29,steel)
cyl('x',196,0,0,16,26,dark);cyl('x',205,0,0,5,14,orange);cyl('x',209,0,0,4,9,metal,.5,6)
cyl('x',-190,0,0,8,43,steel)
for(let i=0;i<12;i++)cyl('x',-195,Math.cos(i*Math.PI/6)*32,Math.sin(i*Math.PI/6)*32,3,4,dark,.3,6)
end('shaft')
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.STATIC_DRAW);verts=null
;['p','n','c'].forEach((key,i)=>{let j=gl.getAttribLocation(pr,key);gl.enableVertexAttribArray(j);gl.vertexAttribPointer(j,3,gl.FLOAT,false,36,i*12)})
let pose=gl.getUniformLocation(pr,'pose'),cam=gl.getUniformLocation(pr,'cam')
function part(name,x,y,z,a){gl.uniform4f(pose,x,y,z,a);let s=shapes[name];gl.drawArrays(gl.TRIANGLES,s.start,s.count)}
function draw(now=performance.now()){
 cancelAnimationFrame(raf);if(!visible||!gl)return
 let dt=Math.min(.06,(now-last)/1000);last=now
 if(running){
 let target=fast?3900:920+Math.max(0,1-(now-started)/850)*650
 rpm+=(target-rpm)*(1-Math.exp(-dt*5))
 theta=(theta+dt*rpm*Math.PI/30/24)%(2*Math.PI)
 if(voice)voice.playbackRate.setTargetAtTime(Math.max(.23,rpm/900),ctx.currentTime,.03)
 note.textContent='Ferrari-inspired V8 · '+Math.round(rpm)+' rpm · Motion 1/24×'
 }
 const d=Math.min(1.7,devicePixelRatio),w=Math.round(cv.clientWidth*d),h=Math.round(cv.clientHeight*d)
 if(!w||!h)return
 if(w!==cv.width||h!==cv.height){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}
 let scale=Math.min(w/233,h/168)
 gl.uniform4f(cam,yaw,pitch,scale/w,scale/h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)
 part('shaft',0,0,0,theta)
 for(let i=0;i<4;i++)for(let side of [-1,1]){
 let x=bays[i]+side*7.7,a=side*Math.PI/4,u=Math.cos(a),v=Math.sin(a)
 let y=signs[i]*R*Math.cos(theta),z=signs[i]*R*Math.sin(theta)
 let along=y*u+z*v,offset=z*u-y*v,height=along+Math.sqrt(L*L-offset*offset)
 part('rod',x,y,z,Math.atan2(height*v-z,height*u-y))
 part('piston',x,height*u,height*v,a)
 }
 if(running)raf=requestAnimationFrame(draw)
}
let started=0
rev.disabled=true
power.onclick=()=>{
 if(running)return stop()
 running=true;started=last=performance.now();power.textContent='■ Stop engine';rev.disabled=false
 try{if(!muted)audio();volume()}catch{muted=true;sound.textContent='No audio';sound.disabled=true}
 draw()
}
sound.onclick=()=>{muted=!muted;sound.textContent=muted?'Unmute':'Mute';sound.setAttribute('aria-pressed',String(muted));if(!muted&&running)audio();volume()}
rev.onclick=()=>{fast=!fast;rev.textContent=fast?'Idle':'Rev'}
cv.onpointerdown=e=>cv.setPointerCapture(e.pointerId)
cv.onpointermove=e=>{if(cv.hasPointerCapture(e.pointerId)&&e.buttons){yaw+=e.movementX*.009;pitch=Math.max(-1.3,Math.min(1.3,pitch+e.movementY*.009));draw()}}
new ResizeObserver(()=>draw()).observe(cv)
new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(!visible)stop();else draw()}).observe(el)
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
window.addEventListener('pagehide',stop)
})()
