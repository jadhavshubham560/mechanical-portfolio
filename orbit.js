// Surface of quadratic tetrahedra from Candidate 04 and P2 Workbench solver inputs.
// Vertex coordinates are stored as hundredths of a millimetre. No inferred components.
function unpack(data,striker,extra){
 const bytes=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0)).buffer
 let out=[]
 for(const [index,[a,b]] of data.entries()){
 const pos=new Int32Array(bytes(a)),tri=new Uint16Array(bytes(b))
 const point=i=>{let [x,y,z]=[0,1,2].map(j=>pos[3*i+j]/100)
 return extra?[x,y,z]:striker?[-z*38,(x-17)*38,(y-15)*38]:[x+100,-z,y-52]}
 for(let t=0;t<tri.length;t+=3){
 let v=[0,1,2].map(k=>point(tri[t+k]))
 let [x,y,z]=v[1].map((n,k)=>n-v[0][k]),[u,w,r]=v[2].map((n,k)=>n-v[0][k])
 let normal=[y*r-z*w,z*u-x*r,x*w-y*u]
 for(let j=0;j<3;j++)out.push(...v[j],...normal,index,j)
 }}
 return new Float32Array(out)
}
let meshes=[]
function view(el,i){
 const iModel=i,striker=i===2, extra=i===1||i===3
 let mesh=meshes[i]??=unpack([frameData,leverData,strikerData,housingData][i],striker,extra)
 el.innerHTML='<div class="read"><b>'+(['Candidate 04','Lever & bushings','Striker','Housing'][i])+'</b><button class="inspect">Inspect 3D</button></div><canvas aria-label="Rotate the actual solver geometry"></canvas><div class="pins"></div><div class="modes">'+(i===3?['Solid','Mesh']:i?['Assembly','Exploded','Mesh']:['Frame','Assembly','Exploded','Mesh']).map(x=>'<button>'+x+'</button>').join('')+'</div><label></label>'
 const canvas=el.querySelector('canvas'),inspect=el.querySelector('.inspect'),gl=canvas.getContext('webgl',{antialias:true,alpha:true})
 let mode=0,zoom=1,active=false,a=-.51,b=.59,A=a,B=b,lift=0,target=0,visible=false,raf
 const buttons=[...el.querySelectorAll('.modes button')]
 function change(i){
 mode=i;target=i===2?1:0;buttons.forEach((q,j)=>q.classList.toggle('on',i===(iModel===3&&j===1?3:j+Number(iModel!==0))))
 el.querySelector('label').textContent=('ANSYS surface mesh')+' · Drag to orbit'
 draw()
 }
 if(!gl){canvas.outerHTML='<img class="fallback" src="'+(briefs[i][0])+'" alt="Engineering reference">';el.querySelector('label').textContent='WebGL unavailable · Project reference';el.querySelector('.modes').remove();inspect.remove();return ()=>{}}
 gl.getExtension('OES_standard_derivatives')
 let p=gl.createProgram()
 function shader(type,src){let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(p,s)}
 shader(gl.VERTEX_SHADER,`attribute vec3 pos,n;attribute vec2 part;uniform vec4 cam;uniform vec2 state;varying vec3 N,P;uniform float striker;varying vec2 id;
 vec3 rot(vec3 x){float c=cos(cam.x),s=sin(cam.x),u=cos(cam.y),v=sin(cam.y);float y=s*x.x+c*x.y;return vec3(c*x.x-s*x.y,v*y+u*x.z,u*y-v*x.z);}

 void main(){N=rot(normalize(n));id=part;
 P=part.y<.5?vec3(1,0,0):part.y<1.5?vec3(0,1,0):vec3(0,0,1);
 vec3 x=pos;float level=striker>.5?part.x-.5:part.x<.5?0.:part.x<1.5?-1.:1.;
 x.z+=level*state.x*450.;vec3 r=rot(x);gl_Position=vec4(r.xy*cam.zw,r.z/5000.,1.);}`)
 shader(gl.FRAGMENT_SHADER,`#extension GL_OES_standard_derivatives : enable
 precision highp float;varying vec3 N,P;varying vec2 id;uniform vec2 state;uniform float striker;
 void main(){
 if(state.y<.5&&id.x>.5)discard;
 vec3 n=normalize(N);if(n.z>0.)n=-n;
 float diff=max(0.,dot(n,normalize(vec3(-.5,.75,-.55))));
 float spec=pow(max(0.,dot(n,normalize(vec3(.12,.52,-.85)))),20.);
 vec3 base=id.x<.5?vec3(.69,.78,.88):id.x<1.5?vec3(.4,.51,.64):vec3(.62,.67,.73);
 if(striker>.5&&id.x>.5)base=vec3(.9,.75,.53);
 vec3 c=base*(.34+.67*diff)+spec*.24+.10*pow(1.-abs(n.z),2.);
 if(state.y>2.5){vec3 e=smoothstep(vec3(0),fwidth(P)*.86,P);c=mix(vec3(.035,.075,.09),c*vec3(.65,1.14,1.15),min(e.x,min(e.y,e.z)));}
 gl_FragColor=vec4(c,1.);}`)
 gl.linkProgram(p);gl.useProgram(p);gl.enable(gl.DEPTH_TEST)
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,mesh,gl.STATIC_DRAW)
 for(let [key,k,o] of [['pos',3,0],['n',3,12],['part',2,24]]){let j=gl.getAttribLocation(p,key);gl.enableVertexAttribArray(j);gl.vertexAttribPointer(j,k,gl.FLOAT,false,32,o)}
 function draw(){
 cancelAnimationFrame(raf);if(!visible)return
 let d=Math.min(2,devicePixelRatio),w=Math.round(canvas.clientWidth*d),h=Math.round(canvas.clientHeight*d)
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)}
 let speed=matchMedia('(prefers-reduced-motion: reduce)').matches?1:.13
 a+=(A-a)*speed;b+=(B-b)*speed;lift+=(target-lift)*speed;
 let scale=Math.min(w/1560,h/((i===3?1710:striker?1350:1180)+lift*355))*zoom
 gl.uniform4f(gl.getUniformLocation(p,'cam'),a,b,scale/w,scale/h)
 gl.uniform2f(gl.getUniformLocation(p,'state'),lift,mode);gl.uniform1f(gl.getUniformLocation(p,"striker"),Number(striker))
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.drawArrays(gl.TRIANGLES,0,mesh.length/8)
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
 buttons.forEach((q,j)=>q.onclick=()=>{stop();change((iModel===3&&j===1?3:j+Number(iModel!==0)))});change(1)
 inspect.onclick=()=>{stop();active=!active;inspect.textContent=active?'Reset view':'Inspect 3D';canvas.style.touchAction=active?'none':'pan-y';canvas.toggleAttribute('data-lenis-prevent',active);if(!active){zoom=1;A=-.51;B=.59;draw()}}
 canvas.onwheel=e=>{if(active){e.preventDefault();zoom=Math.min(3,Math.max(.5,zoom*Math.exp(-e.deltaY*.001)));draw()}}
 canvas.onpointerdown=e=>{stop();canvas.setPointerCapture(e.pointerId)}
 canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId)&&e.buttons){A+=e.movementX*.008;B+=e.movementY*.008;draw()}}

 return t=>{if(!manual){A=-.75+t*.85;B=(i===1?1.15:.45)+t*.32;draw()}}
}

