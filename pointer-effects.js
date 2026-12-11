(() => {
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduce)return;
const cursor=document.createElement('div');cursor.className='cursor-effect';cursor.setAttribute('aria-hidden','true');document.body.appendChild(cursor);
const selector='#main-container .card, #main-container .lang-card, #main-container .challenge-card, .nav, .challenge-language, .ctrl-btn, .youtube-link';
let x=0,y=0,frame=0;
function update(){frame=0;cursor.style.left=x+'px';cursor.style.top=y+'px';cursor.classList.add('is-visible');document.querySelectorAll(selector).forEach(el=>{const r=el.getBoundingClientRect();const dx=Math.max(r.left-x,0,x-r.right),dy=Math.max(r.top-y,0,y-r.bottom),d=Math.hypot(dx,dy),range=135;const scale=d<range?1+(1-d/range)*.025:1;el.style.setProperty('--pointer-scale',scale.toFixed(3));if(d<range)el.classList.add('pointer-target');else el.classList.remove('pointer-target')})}
window.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;x=e.clientX;y=e.clientY;if(!frame)frame=requestAnimationFrame(update)},{passive:true});
window.addEventListener('pointerleave',()=>{cursor.classList.remove('is-visible');document.querySelectorAll('.pointer-target').forEach(el=>{el.classList.remove('pointer-target');el.style.removeProperty('--pointer-scale')})});
})();