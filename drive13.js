const drive=document.querySelector('#drive')
function wheel(teeth,r){
 let d=''
 for(let i=0;i<teeth;i++)for(const [f,h] of [[0,-9],[.16,-9],[.23,-6],[.34,8],[.44,10],[.67,10],[.76,8],[.88,-6],[.94,-9]]){
 let a=(i+f)*2*Math.PI/teeth
 d+=(d?'L':'M')+((r+h)*Math.cos(a)).toFixed(2)+' '+((r+h)*Math.sin(a)).toFixed(2)}
 return '<path d="'+d+'Z" stroke-width="1.8"/>'+[r-16,r-21,r-46,r-48].map(n=>'<circle r="'+n+'"/>').join('')+'<circle r="'+(r-30)+'" stroke-dasharray="1 9" stroke-width="6"/>'+Array.from({length:12},(_,i)=>'<g transform="rotate('+30*i+')"><circle cy="'+(r-70)+'" r="10"/><circle cy="'+(r-70)+'" r="13"/><path d="M-23 '+(r-96)+'l-16 -84h78l-16 84Z"/></g>').join('')
}
drive.innerHTML='<svg viewBox="0 0 1440 380" fill="none" stroke="#ffac78" width="100%" aria-hidden="true"><g transform="translate(720 575)"><g id="gear">'+wheel(96,480)+'</g></g>'+[-1,1].map(x=>'<g transform="translate('+(720+x*720)+' 365)"><g class="pinion">'+wheel(54,270)+'</g></g>').join('')+'</svg>'
function syncGears(){const a=Math.min(scrollY/innerHeight,1)*9;document.querySelector('#gear').setAttribute('transform','rotate('+a+')');document.querySelectorAll('.pinion').forEach(e=>e.setAttribute('transform','rotate('+(1-a*96/54)+')'))}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){syncGears();addEventListener('scroll',syncGears,{passive:true})}
