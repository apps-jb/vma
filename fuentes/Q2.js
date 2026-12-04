const zEnd=e=>{if(!ZM.p.has(e.pointerId))return;ZM.p.delete(e.pointerId);if(ZM.mv)LP.t=Date.now();if(ZM.p.size===0){ZM.g=null;ZM.mv=false}else if(ZM.p.size===1){const a=[...ZM.p.values()][0];ZM.g={sx:a.x,sy:a.y,x:ZM.x,y:ZM.y,pan:true};ZM.mv=true}};
document.addEventListener('pointerup',zEnd);document.addEventListener('pointercancel',zEnd);
document.addEventListener('wheel',e=>{const w=e.target.closest&&e.target.closest('#mwrap');if(!w)return;e.preventDefault();const r=w.getBoundingClientRect();zAt(ZM.k*(e.deltaY<0?1.2:1/1.2),e.clientX-r.left,e.clientY-r.top)},{passive:false});
document.addEventListener('input',e=>{if(e.target.id==='t_q'){TF.q=e.target.value;const pos=e.target.selectionStart;render();const i=$('#t_q');if(i){i.focus();try{i.setSelectionRange(pos,pos)}catch{}}}});
const GR={tm:null,id:'',x0:0,y0:0,cx:0,cy:0,on:false,dx:0,dy:0};
document.addEventListener('pointerdown',e=>{
  const s=e.target.closest&&e.target.closest('#msvg');if(!s||MS.draw||MS.nm)return;
  const el=e.target.closest('[data-open]');if(!el)return;
  const q=spt(e);GR.id=el.dataset.open;GR.x0=q.x;GR.y0=q.y;GR.cx=e.clientX;GR.cy=e.clientY;GR.on=false;GR.dx=0;GR.dy=0;clearTimeout(GR.tm);
  GR.tm=setTimeout(()=>{GR.on=true;try{if(navigator.vibrate)navigator.vibrate(30)}catch{}document.querySelectorAll(`[data-g='${GR.id}']`).forEach(g=>g.style.filter='drop-shadow(0 0 8px #19c0d4)')},450)});
document.addEventListener('pointermove',e=>{
  if(!GR.id)return;
  if(!GR.on){if(Math.hypot(e.clientX-GR.cx,e.clientY-GR.cy)>10){clearTimeout(GR.tm);GR.id=''}return}
  const q=spt(e);GR.dx=q.x-GR.x0;GR.dy=q.y-GR.y0;document.querySelectorAll(`[data-g='${GR.id}']`).forEach(g=>g.setAttribute('transform',`translate(${GR.dx} ${GR.dy})`))});
async function endp2(){
  clearTimeout(GR.tm);if(!GR.id)return;const id=GR.id,on=GR.on,dx=GR.dx,dy=GR.dy;GR.id='';GR.on=false;
  if(!on)return;LP.t=Date.now();
  const t=T.find(x=>x.id===id);
  if(t&&(Math.abs(dx)>3||Math.abs(dy)>3))await save(t,{pts:P(t).map(q=>Math.round(q[0]+dx)+','+Math.round(q[1]+dy)).join(';')},'mapa','tramo movido');
  else{MS.menu=id;render()}}
document.addEventListener('pointerup',endp2);document.addEventListener('pointercancel',endp2);
async function planUp(f){pend++;toast('Subiendo plano...');try{
  const im=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=URL.createObjectURL(f)});
  const w=Math.min(1800,im.naturalWidth),h=Math.round(w*im.naturalHeight/im.naturalWidth),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);
  const data=c.toDataURL('image/jpeg',.85).split(',')[1];
  const r=await rpc('plan_up',{name:'plano-'+Date.now()+'.jpg',mime:'image/jpeg',data});
  if(!r.ok)throw new Error(r.error);
  PL[r.id]='data:image/jpeg;base64,'+data;
  return{bg:r.id,mh:Math.round(1000*h/w)}}catch(e){const m=String((e&&e.message)||e||'error');toast('No se pudo subir el plano');showConn('No se pudo subir el plano: '+m,false);return null}finally{pend--}}
function vMapa(){
  if(MS.nm&&MS.draw)MS.nm=false;
  const JL=J.filter(j=>j.state===MS.st),cj=JL.find(x=>x.id===MS.cur)||JL[0];
  if(cj)MS.cur=cj.id;
  if(cj&&ZM.job!==cj.id){ZM.k=1;ZM.x=0;ZM.y=0;ZM.job=cj.id}
  const H=cj&&cj.mh?cj.mh:1000,L=cj?T.filter(t=>t.job===cj.id):[],D=L.filter(t=>P(t).length>1);
  const segs=D.map(t=>{const d=dpath(P(t));return `<g data-g='${esc(t.id)}'><path d='${d}' fill='none' stroke-width='6.5' stroke-linecap='round' stroke-linejoin='round' style='stroke:#fff'/><path d='${d}' fill='none' stroke-width='4.5' stroke-linecap='round' stroke-linejoin='round' style='stroke:${STC[t.status]||STC.sin_revisar}'/><path d='${d}' fill='none' stroke-width='36' style='stroke:transparent;touch-action:none' data-open='${esc(t.id)}'/></g>`}).join('');
  const labs=D.map(t=>{const p=P(t),n=p.length-1,a=p[Math.floor(n/2)],b=p[Math.ceil(n/2)],x=(a[0]+b[0])/2,y=(a[1]+b[1])/2;return `<g data-open='${esc(t.id)}' data-g='${esc(t.id)}' style='touch-action:none'><rect x='${x-32}' y='${y-12}' width='64' height='24' rx='12' fill='#0b1f33'/><text x='${x}' y='${y+5}' font-size='13' fill='#fff' font-weight='700' text-anchor='middle'>\u2026${esc(String(curN(t)).slice(-4))}</text></g>`}).join('');
  const cur=MS.pts.length?`<path d='${dpath(MS.pts)}' fill='none' stroke-width='4' stroke-dasharray='8 6' stroke-linecap='round' style='stroke:#19c0d4'/>${MS.pts.map(q=>`<circle cx='${q[0]}' cy='${q[1]}' r='4' fill='#19c0d4'/>`).join('')}`:'';
  const names=((cj&&cj.streets)||'').split(';').filter(Boolean).map(s=>s.split('|')).map(([n,x,y,r])=>`<text x='${x}' y='${y}' transform='rotate(${r||0} ${x} ${y})' font-size='15' font-weight='600' text-anchor='middle' style='fill:#b7c3d1;stroke:#0b1424;stroke-width:4px;paint-order:stroke'>${esc(n)}</text>`).join('');
  const img=cj&&cj.bg?`<img src='${planSrc(cj.bg)}' alt='' draggable='false' style='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;${MS.dark?'filter:grayscale(1) invert(1) brightness(1.6);mix-blend-mode:lighten':''}'>`:'';
  const leg=Object.keys(ST).map(k=>`<span class='chip' style='background:${STC[k]};${k==='esperando'?'color:#1a1200':''}'>${k==='esperando'?'Esperando marcas':k==='3hour'?'3-hour pedido':ST[k]}</span>`).join('');
  return `<h1>Mapa</h1>
<div class='g2'><button data-mst='NC' class='${MS.st==='NC'?'p':''}'>Carolina del Norte</button><button data-mst='SC' class='${MS.st==='SC'?'p':''}'>Carolina del Sur</button></div>
${cj?`<select id='m_job' style='width:100%;margin:10px 0'>${JL.map(j=>`<option value='${esc(j.id)}' ${j.id===cj.id?'selected':''}>${esc(j.name)}</option>`).join('')}</select>`:'<p class="mut">No hay trabajos de este estado. Crea uno en la pesta\u00f1a Trabajos.</p>'}
${cj?`<div class='card'><b>Dibujar tramo</b>${D.length<L.length?`<p class='mut'>${D.length} de ${L.length} tickets dibujados. Elige un ticket y luego toca el icono / en el mapa.</p><a id='m_hacer' target='_blank' rel='noopener' href='https://claude.ai/new?q=${encodeURIComponent("Usa el skill hacer-tramos-811 para dibujar los tramos que faltan del trabajo "+cj.name)}' style='display:block;text-align:center;text-decoration:none;margin:0 0 8px;padding:11px;border-radius:12px;background:var(--acc);color:#fff;font-weight:700'>Hacer tramos</a><select id='m_sel' style='width:100%'><option value=''>Elige un ticket</option>${L.filter(t=>P(t).length<2).map(t=>`<option value='${esc(t.id)}' ${t.id===MS.tid?'selected':''}>${esc(String(curN(t)))}</option>`).join('')}</select>`:`<p class='mut' style='margin:6px 0 0'>${L.length?'Todos los tickets ya tienen su tramo ('+D.length+' de '+L.length+').':'Este trabajo a\u00fan no tiene tickets.'}</p>`}</div>${MS.draw?`<div class='card att'><b>Dibujando.</b> Toca el mapa para marcar puntos y toca el icono de guardar al terminar.</div>`:''}${MS.mv?`<div class='card att'><b>Arrastra el tramo con el dedo y su\u00e9ltalo donde va.</b> <button id='mn_mx'>Cancelar</button></div>`:''}<div id='mwrap' style='position:relative;width:100%;aspect-ratio:1000/${H};background:${MS.dark?'#0f1824':'var(--card)'};border:1px solid var(--line);border-radius:16px;overflow:hidden;touch-action:none;overscroll-behavior:contain'><div id='mz' style='position:absolute;inset:0;transform-origin:0 0;transform:translate(${ZM.x}px,${ZM.y}px) scale(${ZM.k})'>${img}<svg id='msvg' viewBox='0 0 1000 ${H}' preserveAspectRatio='xMidYMid meet' style='position:absolute;inset:0;width:100%;height:100%;touch-action:${MS.mv?'none':'manipulation'};-webkit-user-select:none;user-select:none;-webkit-touch-callout:none'>${names}${segs}${labs}${cur}</svg></div><div style='position:absolute;top:8px;right:8px;display:flex;flex-direction:column;gap:6px;z-index:5'><button id='m_slash' aria-label='Dibujar tramo' style='width:40px;height:40px;padding:0;display:flex;align-items:center;justify-content:center;color:#fff;background:${MS.draw?'var(--acc)':'rgba(22,33,47,.92)'};opacity:${MS.tid||MS.draw?1:.45}'><svg width='20' height='20' viewBox='0 0 20 20'><path d='M3 17L17 3' stroke='currentColor' stroke-width='3' stroke-linecap='round' fill='none'/></svg></button>${MS.draw?`<button id='m_save' aria-label='Guardar tramo' style='width:40px;height:40px;padding:0;display:flex;align-items:center;justify-content:center;color:#fff;background:#1f9d55'><svg width='20' height='20' viewBox='0 0 20 20'><path d='M4 10.5l4 4 8-9' stroke='currentColor' stroke-width='3' stroke-linecap='round' stroke-linejoin='round' fill='none'/></svg></button>`:''}</div></div>
${MS.menu?`<div class='sheet'><div><b style='font-size:22px'>${esc(curN(T.find(x=>x.id===MS.menu)))}</b><p>\u00bfQuieres eliminar este tramo?</p><button class='big' style='background:var(--bad)' id='mn_del'>Eliminar tramo</button><button class='big' style='background:var(--card);color:var(--ink);border:1px solid var(--line)' id='mn_x'>Cancelar</button></div></div>`:''}
<div style='display:flex;flex-wrap:wrap;gap:6px;margin:10px 0'>${leg}</div>`:''}`}
window.__p=(window.__p||[]).concat('Pa2');