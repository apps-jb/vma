/* ---- Editor del PDF del plano: marcas (lineas, resaltar, texto) que solo edita quien tenga el permiso; los demas ven la ultima version ---- */
const PEI={x:"<svg viewBox='0 0 24 24' width='18' height='18' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round'><path d='M6 6l12 12M18 6L6 18'/></svg>",
 mv:"<svg viewBox='0 0 24 24' width='19' height='19' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M9 11V5a1.5 1.5 0 013 0v5m0 0V4a1.5 1.5 0 013 0v7m0 0V6a1.5 1.5 0 013 0v8c0 4-2 7-6 7-3 0-4-1.5-6-4l-2-3a1.5 1.5 0 012.3-1.8L9 14'/></svg>",
 p:"<svg viewBox='0 0 24 24' width='19' height='19' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z'/></svg>",
 h:"<svg viewBox='0 0 24 24' width='19' height='19' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M9 11l-5 5v4h4l5-5M9 11l6-6 4 4-6 6zM3 21h8'/></svg>",
 l:"<svg viewBox='0 0 24 24' width='19' height='19' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round'><path d='M5 19L19 5'/></svg>",
 t:"<svg viewBox='0 0 24 24' width='19' height='19' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M5 6V4h14v2M12 4v16M9 20h6'/></svg>",
 e:"<svg viewBox='0 0 24 24' width='19' height='19' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M20 20H9l-5-5a2 2 0 010-2.8l8.5-8.5a2 2 0 012.8 0l5 5a2 2 0 010 2.8L13 20M7 10l7 7'/></svg>",
 u:"<svg viewBox='0 0 24 24' width='19' height='19' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M9 14L4 9l5-5M4 9h10a6 6 0 010 12h-3'/></svg>",
 pl:"<svg viewBox='0 0 24 24' width='18' height='18' fill='none' stroke='currentColor' stroke-width='2.6' stroke-linecap='round'><path d='M12 5v14M5 12h14'/></svg>",
 mi:"<svg viewBox='0 0 24 24' width='18' height='18' fill='none' stroke='currentColor' stroke-width='2.6' stroke-linecap='round'><path d='M5 12h14'/></svg>",
 sv:"<svg viewBox='0 0 24 24' width='17' height='17' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l5 5L20 7'/></svg>"};
const PE={job:null,doc:null,ann:{},tool:'mv',col:'#e8680f',wd:3,zoom:1,ro:true,undo:[],dirty:false,info:null,pg:{},busy:false,cur:null};
const peKey=id=>'pl:an_'+String(id).replace(/[^A-Za-z0-9_-]/g,'_');
const PECOL=['#e8680f','#d62f27','#1f6fe0','#1f9d55','#111111','#ffd23f'];
const peWhen=s=>{try{return new Date(s).toLocaleString('es',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})}catch(e){return ''}};
const peTO=(p,ms)=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(new Error('tard\u00f3 demasiado')),ms))]);
const peScript=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(new Error('script'));document.head.appendChild(s)});
async function peLib(){if(window.__pdfjs)return window.__pdfjs;
  try{return await peTO(peLib1(),12000)}catch(e){}
  const B='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';await peTO(peScript(B+'pdf.min.js'),15000);const wt=await peTO(fetch(B+'pdf.worker.min.js').then(r=>r.text()),15000);
  window.pdfjsLib.GlobalWorkerOptions.workerSrc=URL.createObjectURL(new Blob([wt],{type:'text/javascript'}));window.__pdfjs=window.pdfjsLib;return window.__pdfjs}
async function peLib1(){if(window.__pdfjs)return window.__pdfjs;
  const base='https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/legacy/build/',m=await import(base+'pdf.min.mjs'),wt=await(await fetch(base+'pdf.worker.min.mjs')).text();
  m.GlobalWorkerOptions.workerSrc=URL.createObjectURL(new Blob([wt],{type:'text/javascript'}));window.__pdfjs=m;return m}
const peCss=()=>{if(document.getElementById('pe-css'))return;const s=document.createElement('style');s.id='pe-css';s.textContent=`
#pdfe{position:fixed;inset:0;z-index:80;background:#1d130c;display:flex;flex-direction:column;color:#f6cfa6}
#pdfe .pe-top{display:flex;align-items:center;gap:8px;padding:max(8px,env(safe-area-inset-top)) 10px 8px;background:linear-gradient(135deg,#24160e,#4b2d1a 60%,#6b4024);border-bottom:1px solid #6b4024}
#pdfe .pe-top b{flex:1;min-width:0;font-size:14px;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#pdfe button{border:0;border-radius:11px;background:rgba(255,255,255,.12);color:#f6cfa6;min-width:36px;height:36px;padding:0 10px;display:inline-flex;align-items:center;justify-content:center;gap:5px;font-weight:700;font-size:13px;box-shadow:none}
#pdfe button.on{background:#e8680f;color:#fff}#pdfe button.sv{background:#e8680f;color:#fff}#pdfe button.sv.dirty{box-shadow:0 0 0 3px rgba(255,210,63,.55)}
#pdfe .pe-info{padding:6px 12px;font-size:12px;background:#2a1a10;color:#e6c9a4;display:flex;gap:6px;align-items:center;flex-wrap:wrap}
#pdfe .pe-info b{color:#ffd23f}
#pdfe .pe-sc{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;padding:10px;text-align:center;touch-action:none;position:relative;overscroll-behavior:contain}#pdfe .pe-wrap{transform-origin:0 0}#pe-selm{position:fixed;z-index:85;display:flex;gap:6px;padding:6px;border-radius:14px;background:linear-gradient(135deg,#24160e,#4b2d1a);border:1px solid #6b4024;box-shadow:0 8px 24px rgba(0,0,0,.5)}#pe-selm button{height:34px!important;font-size:12.5px!important}#pe-selm button.d{color:#ff8c84!important}
#pdfe .pe-pg{position:relative;display:inline-block;margin:0 auto 12px;background:#fff;box-shadow:0 4px 18px rgba(0,0,0,.5);vertical-align:top}
#pdfe .pe-pg canvas{display:block;position:absolute;left:0;top:0;width:100%;height:100%}
#pdfe .pe-pg .pe-o{touch-action:none}#pdfe.draw .pe-pg .pe-o{cursor:crosshair}
#pdfe .pe-pn{position:absolute;right:6px;bottom:6px;background:rgba(0,0,0,.55);color:#fff;font-size:12px;padding:1px 7px;border-radius:99px;z-index:2}
#pdfe .pe-bar{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap;padding:8px 8px max(8px,env(safe-area-inset-bottom));background:#2a1a10;border-top:1px solid #4b2d1a}
#pdfe .pe-col{width:26px!important;min-width:26px!important;height:26px!important;padding:0!important;border-radius:50%!important;border:2px solid rgba(255,255,255,.35)!important}
#pdfe .pe-col.on{border-color:#fff!important;transform:scale(1.15)}
#pdfe .pe-sep{width:1px;height:24px;background:rgba(255,255,255,.18);margin:0 2px}
#pdfe .pe-msg{margin:40px auto;color:#e6c9a4}
#pe-modal{position:fixed;inset:0;z-index:90;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:20px}
#pe-modal>div{background:var(--card,#fff);color:var(--tx,#2f2016);border-radius:18px;padding:16px;width:100%;max-width:340px;box-shadow:0 12px 40px rgba(0,0,0,.4)}
#pe-modal input{width:100%;margin:10px 0}#pe-modal .r{display:flex;gap:8px}#pe-modal .r button{flex:1}
`;document.head.appendChild(s)};
function peModal(html,ok){let m=document.getElementById('pe-modal');if(m)m.remove();m=document.createElement('div');m.id='pe-modal';m.innerHTML='<div>'+html+'</div>';document.body.appendChild(m);
  m.addEventListener('click',ev=>{const b=ev.target.closest('button');if(ev.target===m){m.remove();return}if(!b)return;if(b.dataset.k==='ok'){const v=(m.querySelector('input')||{}).value;m.remove();ok&&ok(v)}else if(b.dataset.k==='no'){m.remove()}else if(b.dataset.k==='x'){m.remove();ok&&ok('x')}});
  const i=m.querySelector('input');if(i)setTimeout(()=>i.focus(),50)}
function peBox(it,W,H){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;const A=(x,y)=>{x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)};
  if(it.t==='p'||it.t==='h')(it.pts||[]).forEach(q=>A(q[0]*W,q[1]*H));else if(it.t==='l'){A(it.a[0]*W,it.a[1]*H);A(it.b[0]*W,it.b[1]*H)}
  else if(it.t==='x'){const px=it.s/1000*W,ls=String(it.tx||'').split('\n'),w=Math.max(1,...ls.map(t=>t.length))*px*.58,h=ls.length*px*1.2;A(it.x*W,it.y*H);A(it.x*W+w,it.y*H+h)}
  if(x0>x1){x0=y0=x1=y1=0}return{x0,y0,x1,y1}}
function peItem(it,c,W,H){c.save();c.lineCap='round';c.lineJoin='round';
  if(it.r){const b=peBox(it,W,H),cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2;c.translate(cx,cy);c.rotate(it.r);c.translate(-cx,-cy)}
  if(it.t==='p'||it.t==='h'){const P=it.pts;if(!P||!P.length){c.restore();return}c.strokeStyle=it.c;c.lineWidth=it.w/600*W*(it.t==='h'?5:1);if(it.t==='h'){c.globalAlpha=.38;c.lineCap='butt'}
    c.beginPath();c.moveTo(P[0][0]*W,P[0][1]*H);if(P.length===1)c.lineTo(P[0][0]*W+.1,P[0][1]*H);for(let i=1;i<P.length;i++)c.lineTo(P[i][0]*W,P[i][1]*H);c.stroke()}
  else if(it.t==='l'){c.strokeStyle=it.c;c.lineWidth=it.w/600*W;c.beginPath();c.moveTo(it.a[0]*W,it.a[1]*H);c.lineTo(it.b[0]*W,it.b[1]*H);c.stroke()}
  else if(it.t==='x'){const px=it.s/1000*W;c.font='800 '+px+'px system-ui,-apple-system,Segoe UI,sans-serif';c.textBaseline='top';c.lineWidth=px/5;c.strokeStyle='rgba(255,255,255,.9)';c.fillStyle=it.c;const ls=String(it.tx||'').split('\n');ls.forEach((t,i)=>{c.strokeText(t,it.x*W,it.y*H+i*px*1.2);c.fillText(t,it.x*W,it.y*H+i*px*1.2)})}
  c.restore()}
function peRedraw(n){const o=PE.pg[n];if(!o||!o.ov)return;const c=o.ov.getContext('2d'),W=o.ov.width,H=o.ov.height;c.clearRect(0,0,W,H);(PE.ann[n]||[]).forEach(it=>peItem(it,c,W,H));if(o.live)peItem(o.live,c,W,H);
  const g=peSelG(n);if(g){c.save();c.translate(g.cx,g.cy);c.rotate(g.rot);c.setLineDash([8*g.k,6*g.k]);c.lineWidth=2*g.k;c.strokeStyle='#1f6fe0';c.strokeRect(-g.hw,-g.hh,2*g.hw,2*g.hh);c.setLineDash([]);c.beginPath();c.moveTo(0,-g.hh);c.lineTo(0,-g.hl);c.stroke();c.beginPath();c.arc(0,-g.hl,13*g.k,0,7);c.fillStyle='#fff';c.fill();c.stroke();c.font='700 '+(17*g.k)+'px system-ui,sans-serif';c.fillStyle='#1f6fe0';c.textAlign='center';c.textBaseline='middle';c.fillText('\u21bb',0,-g.hl+g.k);c.restore()}}
function peSelG(n){const s=PE.sel;if(!s||s.n!==n)return null;const o=PE.pg[n];if(!o||!o.ov)return null;const it=(PE.ann[n]||[])[s.i];if(!it)return null;
  const W=o.ov.width,H=o.ov.height,r=o.ov.getBoundingClientRect(),k=W/(r.width||W),b=peBox(it,W,H),pad=10*k,cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2,hw=(b.x1-b.x0)/2+pad,hh=(b.y1-b.y0)/2+pad,rot=it.r||0,hl=hh+36*k;
  return{it,W,H,k,cx,cy,hw,hh,rot,hl,hx:cx+hl*Math.sin(rot),hy:cy-hl*Math.cos(rot)}}
async function peRender(n,pgEl){const o=PE.pg[n];if(!o)return;if(o.busy){o.again=true;return}o.busy=true;try{const pg=await PE.doc.getPage(n),v1=pg.getViewport({scale:1}),host=document.querySelector('#pdfe .pe-sc'),avail=Math.max(260,host.clientWidth-20),cw=Math.round(avail*PE.zoom),dpr=Math.min(window.devicePixelRatio||1,cw>1400?1:2),sc=cw/v1.width,vp=pg.getViewport({scale:sc*dpr});
  o.ar=v1.height/v1.width;pgEl.style.width=cw+'px';pgEl.style.height=Math.round(v1.height*sc)+'px';const cv=pgEl.querySelector('.pe-c'),ov=pgEl.querySelector('.pe-o'),tmp=document.createElement('canvas');tmp.width=Math.round(vp.width);tmp.height=Math.round(vp.height);
  await pg.render({canvasContext:tmp.getContext('2d'),viewport:vp}).promise;cv.width=tmp.width;cv.height=tmp.height;cv.getContext('2d').drawImage(tmp,0,0);ov.width=tmp.width;ov.height=tmp.height;o.ov=ov;o.done=true;peRedraw(n)}catch(e){}o.busy=false;if(o.again){o.again=false;o.done=false;peRender(n,pgEl)}}
function peLayout(){const sc=document.querySelector('#pdfe .pe-sc');if(!sc||!PE.doc)return;sc.innerHTML='';PE.pg={};PE.sel=null;PE.io&&PE.io.disconnect();const wr=document.createElement('div');wr.className='pe-wrap';sc.appendChild(wr);
  PE.io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){const n=+en.target.dataset.n;if(!PE.pg[n].done)peRender(n,en.target)}}),{root:sc,rootMargin:'600px 0px'});
  for(let n=1;n<=PE.doc.numPages;n++){const d=document.createElement('div');d.className='pe-pg';d.dataset.n=n;d.style.width=Math.round((sc.clientWidth-20)*PE.zoom)+'px';d.style.height=Math.round((sc.clientWidth-20)*PE.zoom*((PE.ars&&PE.ars[n])||1.294))+'px';d.innerHTML="<canvas class='pe-c'></canvas><canvas class='pe-o'></canvas><span class='pe-pn'>"+n+'/'+PE.doc.numPages+'</span>';wr.appendChild(d);PE.pg[n]={el:d};PE.io.observe(d);peBind(d,n)}}
function peXY(ev,ov){const r=ov.getBoundingClientRect();return[Math.min(1,Math.max(0,(ev.clientX-r.left)/r.width)),Math.min(1,Math.max(0,(ev.clientY-r.top)/r.height))]}
function peHit(n,x,y){const L=PE.ann[n]||[],o=PE.pg[n].ov,W=o.width,H=o.height,th=22*(W/(o.getBoundingClientRect().width||W));let best=-1,bd=1e9;
  L.forEach((it,i)=>{let qx=x,qy=y;if(it.r){const b=peBox(it,W,H),cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2,dx=x*W-cx,dy=y*H-cy,co=Math.cos(-it.r),si=Math.sin(-it.r);qx=(cx+dx*co-dy*si)/W;qy=(cy+dx*si+dy*co)/H}
    let d=1e9;const dist=(px,py)=>Math.hypot((px-qx)*W,(py-qy)*H);
    if(it.t==='p'||it.t==='h')it.pts.forEach(p=>{d=Math.min(d,dist(p[0],p[1]))});
    else if(it.t==='l'){for(let k=0;k<=12;k++){const f=k/12;d=Math.min(d,dist(it.a[0]+(it.b[0]-it.a[0])*f,it.a[1]+(it.b[1]-it.a[1])*f))}}
    else if(it.t==='x'){const b=peBox(it,W,H);if(qx*W>=b.x0-th/2&&qx*W<=b.x1+th/2&&qy*H>=b.y0-th/2&&qy*H<=b.y1+th/2)d=0}
    if(d<th&&d<bd){bd=d;best=i}});return best}
function peBind(d,n){const ov=d.querySelector('.pe-o');let cur=null,id=null;
  PE.pg[n].cancel=()=>{if(cur){cur=null;PE.pg[n].live=null;peRedraw(n)}};
  ov.addEventListener('pointerdown',ev=>{if(PE.ro||PE.tool==='mv'||(PE.ptrs&&PE.ptrs.size>1))return;ev.preventDefault();const[x,y]=peXY(ev,ov),o=PE.pg[n];
    if(PE.tool==='e'){const i=peHit(n,x,y);if(i>=0){const it=PE.ann[n].splice(i,1)[0];PE.undo.push({k:'del',n,it,i});peDirty();peRedraw(n)}return}
    if(PE.tool==='t'){peModal("<b>Escribe el texto</b><input id='pe_tx' maxlength='120' placeholder='Ej: Cruce aqu\u00ed'><div class='r'><button data-k='no'>Cancelar</button><button class='p' data-k='ok'>Poner</button></div>",v=>{v=(v||'').trim();if(!v)return;const it={t:'x',c:PE.col,s:PE.wd*5+8,x:+x.toFixed(4),y:+y.toFixed(4),tx:v};(PE.ann[n]=PE.ann[n]||[]).push(it);PE.undo.push({k:'add',n});peDirty();peRedraw(n)});return}
    id=ev.pointerId;try{ov.setPointerCapture(id)}catch(e){}
    cur=PE.tool==='l'?{t:'l',c:PE.col,w:PE.wd,a:[x,y],b:[x,y]}:{t:PE.tool,c:PE.tool==='h'&&PE.col==='#111111'?'#ffd23f':PE.col,w:PE.wd,pts:[[+x.toFixed(4),+y.toFixed(4)]]};o.live=cur;peRedraw(n)});
  ov.addEventListener('pointermove',ev=>{if(!cur||ev.pointerId!==id)return;ev.preventDefault();const[x,y]=peXY(ev,ov);if(cur.t==='l')cur.b=[x,y];else{const L=cur.pts[cur.pts.length-1];if(Math.hypot(x-L[0],y-L[1])>.0012)cur.pts.push([+x.toFixed(4),+y.toFixed(4)])}peRedraw(n)});
  const end=ev=>{if(!cur||(ev&&ev.pointerId!==id))return;const o=PE.pg[n];o.live=null;if(cur.t==='l'){cur.a=cur.a.map(v=>+v.toFixed(4));cur.b=cur.b.map(v=>+v.toFixed(4))}(PE.ann[n]=PE.ann[n]||[]).push(cur);PE.undo.push({k:'add',n});cur=null;peDirty();peRedraw(n)};
  ov.addEventListener('pointerup',end);ov.addEventListener('pointercancel',end)}
function peDirty(){PE.dirty=true;const b=document.querySelector('#pdfe .sv');if(b)b.classList.add('dirty')}
function peInfo(){const e=document.querySelector('#pdfe .pe-info');if(!e)return;const i=PE.info;e.innerHTML=i&&i.cuando?`\u270e \u00daltima edici\u00f3n: <b>${esc(i.por||'')}</b> \u00b7 ${esc(peWhen(i.cuando))}${PE.ro?'':' <span style="opacity:.7">\u00b7 al dar Guardar todos ver\u00e1n tus marcas</span>'}`:(PE.ro?'Todav\u00eda no hay marcas en este plano.':'Todav\u00eda no hay marcas. Dibuja y toca Guardar para que todos las vean.')}
function peBar(){const e=document.querySelector('#pdfe .pe-bar');if(!e)return;if(PE.ro){e.style.display='none';return}e.style.display='flex';
  const tb=(k,i,t)=>`<button data-pt='${k}' class='${PE.tool===k?'on':''}' title='${t}' aria-label='${t}'>${PEI[i||k]}</button>`;
  e.innerHTML=tb('mv','mv','Seleccionar y mover')+tb('p','p','L\u00ednea libre')+tb('h','h','Resaltar')+tb('l','l','L\u00ednea recta')+tb('t','t','Texto')+tb('e','e','Borrar una marca')+`<span class='pe-sep'></span>`+PECOL.map(c=>`<button data-pc='${c}' class='pe-col ${PE.col===c?'on':''}' style='background:${c}' aria-label='Color'></button>`).join('')+`<span class='pe-sep'></span><button data-pw='1' title='Grosor'>${'\u25cf'.repeat(1)}<span style='font-size:${8+PE.wd*2}px;line-height:1'>\u25cf</span></button><button data-pu='1' title='Deshacer'>${PEI.u}</button>`;
  document.getElementById('pdfe').classList.toggle('draw',PE.tool!=='mv')}
async function peSave(){if(PE.busy||PE.ro)return;if(offNow())return toast(OFFMSG);PE.busy=true;const b=document.querySelector('#pdfe .sv');if(b)b.textContent='Guardando...';
  try{const data=JSON.stringify({v:1,pages:PE.ann}),r=await rpc('anot_save',{job:PE.job.id,data});if(!r.ok)throw new Error(r.error||'No se pudo guardar');
    PE.dirty=false;PE.info={por:r.por,cuando:r.cuando};const j=J.find(x=>x.id===PE.job.id);if(j){j.aid=r.id;j.apor=r.por;j.acu=r.cuando}try{cput(peKey(PE.job.id),JSON.stringify({data,por:r.por,cuando:r.cuando}))}catch(e){}peInfo();toast('Plano guardado \u2713');render()}
  catch(x){toast('No se pudo guardar: '+emsg(x))}PE.busy=false;const b2=document.querySelector('#pdfe .sv');if(b2){b2.innerHTML=PEI.sv+' Guardar';b2.classList.toggle('dirty',PE.dirty)}}
function peClose(force){const go=()=>{const e=document.getElementById('pdfe');if(e)e.remove();const sm=document.getElementById('pe-selm');if(sm)sm.remove();PE.sel=null;document.body.style.overflow='';PE.doc=null;PE.cur=null;PE.io&&PE.io.disconnect()};
  if(PE.dirty&&!force){peModal("<b>Tienes cambios sin guardar</b><p class='mut' style='margin:8px 0 12px'>Si sales ahora, se pierden las marcas nuevas.</p><div class='r'><button data-k='no'>Seguir editando</button><button data-k='x' style='color:#d62f27'>Salir sin guardar</button></div>",v=>{if(v==='x')go()});return}go()}
async function pdfEd(j){if(PE.cur)return;PE.cur=j.id;peCss();
  const prev=document.getElementById('pdfe');if(prev)prev.remove();
  const e=document.createElement('div');e.id='pdfe';PE.job=j;PE.ro=!cap('tickets','a');PE.tool='mv';PE.undo=[];PE.dirty=false;PE.zoom=1;PE.ann={};PE.info=j.acu?{por:j.apor,cuando:j.acu}:null;
  e.innerHTML=`<div class='pe-top'><button data-pcl='1' aria-label='Cerrar'>${PEI.x}</button><b>${esc(j.pdfn||j.name||'Plano')}</b><button data-pshare='1' aria-label='Compartir con las marcas' title='Compartir con las marcas'>${PEI.sh}</button><button data-pz='-1' aria-label='Alejar'>${PEI.mi}</button><button data-pz='1' aria-label='Acercar'>${PEI.pl}</button>${PE.ro?'':`<button class='sv' data-psv='1'>${PEI.sv} Guardar</button>`}</div><div class='pe-info'></div><div class='pe-sc'><p class='pe-msg'>Abriendo plano...</p></div><div class='pe-bar' style='display:none'></div>`;
  document.body.appendChild(e);document.body.style.overflow='hidden';peInfo();peBindSc(e.querySelector('.pe-sc'));PE.sel=null;PE.gest=null;PE.ptrs=null;
  try{const [lib,pdfR,anR]=await Promise.all([Promise.race([peLib(),new Promise((_,no)=>setTimeout(()=>no(new Error('tard\u00f3 demasiado')),25000))]),pdfBytes(j.pdf,pc=>{const m=document.querySelector('#pdfe .pe-msg');if(m)m.textContent='Descargando plano '+pc+'%'}).then(u=>({ok:true,u})),rpc('anot_get',{job:j.id}).catch(()=>null)]);
    if(!pdfR.ok)throw new Error(pdfR.error||'No se pudo abrir el PDF');
    let ad=anR&&anR.ok?anR:null;if(!ad){try{ad=JSON.parse(await cget(peKey(j.id))||'null')}catch(x){}}
    if(ad&&ad.data){try{PE.ann=(JSON.parse(ad.data).pages)||{}}catch(x){PE.ann={}}if(ad.por||ad.cuando)PE.info={por:ad.por,cuando:ad.cuando};try{cput(peKey(j.id),JSON.stringify({data:ad.data,por:ad.por,cuando:ad.cuando}))}catch(x){}}
    const u=pdfR.u;
    PE.doc=await lib.getDocument({data:u}).promise;if(!PE.cur)return;PE.ars={};try{for(let n=1;n<=Math.min(PE.doc.numPages,80);n++){const pg=await PE.doc.getPage(n),v=pg.getViewport({scale:1});PE.ars[n]=v.height/v.width}}catch(x){}peInfo();peBar();peLayout()}
  catch(x){PE.cur=null;const sc=document.querySelector('#pdfe .pe-sc');if(sc)sc.innerHTML=`<p class='pe-msg'>No se pudo abrir el plano dentro de la app (${esc(emsg(x))}).</p><button data-pfb='${esc(j.id)}' style='margin:0 auto'>Abrir PDF normal</button>`}}
document.addEventListener('click',async ev=>{const e=document.getElementById('pdfe');if(!e||!e.contains(ev.target))return;const b=ev.target.closest('button');if(!b)return;
  if(b.dataset.pcl)return peClose();if(b.dataset.psv)return peSave();
  if(b.dataset.pt){PE.tool=b.dataset.pt;const o=PE.sel;PE.sel=null;if(o)peRedraw(o.n);peSelUI();return peBar()}
  if(b.dataset.sd){const t=PE.sel;if(!t)return;const L=PE.ann[t.n]||[],it=L[t.i];if(!it)return;const c=JSON.parse(JSON.stringify(it));peMoveIt(c,.03,.03);L.push(c);PE.undo.push({k:'add',n:t.n});PE.sel={n:t.n,i:L.length-1};peDirty();peRedraw(t.n);return peSelUI()}
  if(b.dataset.sx){const t=PE.sel;if(!t)return;const it=(PE.ann[t.n]||[]).splice(t.i,1)[0];if(it)PE.undo.push({k:'del',n:t.n,it,i:t.i});PE.sel=null;peDirty();peRedraw(t.n);return peSelUI()}
  if(b.dataset.pc){PE.col=b.dataset.pc;return peBar()}
  if(b.dataset.pw){PE.wd=PE.wd>=6?2:PE.wd+2;return peBar()}
  if(b.dataset.pu){const u=PE.undo.pop();if(!u)return;PE.sel=null;peSelUI();if(u.k==='add'){(PE.ann[u.n]||[]).pop()}else if(u.k==='mod'){(PE.ann[u.n]||[])[u.i]=u.before}else{(PE.ann[u.n]=PE.ann[u.n]||[]).splice(u.i,0,u.it)}peDirty();return peRedraw(u.n)}
  if(b.dataset.pz){const sc=document.querySelector('#pdfe .pe-sc'),z=Math.min(5,Math.max(.5,PE.zoom*(+b.dataset.pz>0?1.35:1/1.35)));if(!sc||z===PE.zoom)return;const f=z/PE.zoom,fx=sc.scrollLeft+sc.clientWidth/2,fy=sc.scrollTop+sc.clientHeight/2;PE.zoom=+z.toFixed(3);peRezoom();sc.scrollLeft=fx*f-sc.clientWidth/2;sc.scrollTop=fy*f-sc.clientHeight/2;return peSelUI()}
  if(b.dataset.pfb){const j=J.find(x=>x.id===b.dataset.pfb);peClose(true);if(j)pdfOld(j)}},true);

/* ---- borrar con confirmacion + menu al mantener presionada una tarjeta ---- */
const ICT="<svg viewBox='0 0 24 24' width='17' height='17' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M3 6h18M8 6V4a1 1 0 011-1h6a1 1 0 011 1v2M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6M10 11v6M14 11v6'/></svg>";
(()=>{const s=document.createElement('style');s.textContent=`.dng-b{width:100%;margin-top:12px;display:flex;align-items:center;justify-content:center;gap:8px;color:#d62f27;background:color-mix(in srgb,#d62f27 8%,transparent);border:1.5px solid color-mix(in srgb,#d62f27 55%,transparent);border-radius:14px;font-weight:800}
.rp-top[data-rpt],.rp-top[data-ra]{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}
#lpm{position:fixed;z-index:85;display:flex;gap:8px;padding:8px;border-radius:16px;background:linear-gradient(135deg,#24160e,#4b2d1a 60%,#6b4024);box-shadow:0 10px 28px rgba(0,0,0,.45);animation:rnin .18s ease-out}
#lpm button{border:0;box-shadow:none;border-radius:12px;min-width:46px;height:42px;display:flex;align-items:center;justify-content:center;gap:6px;font-weight:800;font-size:13px;background:rgba(255,255,255,.14);color:#f6cfa6;padding:0 12px}
#lpm button.d{background:#d62f27;color:#fff}#lpm button.e{background:#e8680f;color:#fff}`;document.head.appendChild(s)})();
function confirmDel(txt,cb){peCss();peModal(`<div style='display:flex;align-items:center;gap:10px;color:#d62f27'>${ICT}<b style='font-size:16px'>¿Borrar?</b></div><p class='mut' style='margin:10px 0 14px'>${esc(txt)}</p><div class='r'><button data-k='no'>Cancelar</button><button data-k='ok' style='background:#d62f27;color:#fff;border-color:#d62f27'>Sí, borrar</button></div>`,()=>cb())}
async function rpDoDel(id){if(!cap('repo','b'))return toast('No tienes permiso para borrar reportes');
  {const cr=RP.rows.find(x=>x.id===id);if(cr&&cr.procesado&&!rnOff()){toast('Pidiendo permiso a la oficina…');let r;try{r=await rpc('rpt_del',{id})}catch(e){r={ok:false,error:emsg(e)}}if(r.ok){RP.v='';RP.force=true;RPS.open=false;RPS.edit=null;RPS.f=null;RPS.rid='';rp(true);rpLoad(true);return toast('Reporte borrado')}return toast(r.error||'Reporte procesado: se pidió permiso a la oficina')}}
const bk=RP.rows.slice();RP.rows=RP.rows.filter(x=>x.id!==id);RPS.sending='';RPS.open=false;RPS.edit=null;RPS.f=null;RPS.rid='';toast('Reporte borrado');rp(true);
  try{const r=await rpc('rpt_del',{id});if(!r.ok)throw new Error(r.error||'No se pudo borrar');RP.v='';RP.when=0}
  catch(x){RP.rows=bk;toast('No se pudo borrar: '+emsg(x));RP.force=true;rp(true);rpLoad(true)}}
async function atDoDel(rid){if(!cap('rep','b'))return toast('No tienes permiso para borrar reportes');
  {const cg=atReports().find(x=>x.rid===rid);if(cg&&cg.proc&&!rnOff()){toast('Pidiendo permiso a la oficina…');let r;try{r=await rpc('att_del',{reporte:rid})}catch(e){r={ok:false,error:emsg(e)}}if(r.ok){AT.v='';AT.force=true;RF.open=false;RF.edit=null;rr(true);attLoad(true);return toast('Reporte borrado')}return toast(r.error||'Reporte procesado: se pidió permiso a la oficina')}}
const bk=AT.as.slice();AT.as=AT.as.filter(x=>x.rid!==rid);RF.open=false;RF.edit=null;RF.eInit='';RS.ox&&RS.ox.delete(rid);toast('Reporte borrado');rr(true);try{wkPaint()}catch(e){}
  let r;try{r=await rpc('att_del',{reporte:rid})}catch(x){r={ok:false,error:emsg(x)}}
  if(!r.ok){AT.as=bk;toast(r.error||'No se pudo borrar');AT.force=true;attLoad(true);return rr(true)}AT.v='';AT.when=0}
const LPR={t:null,x:0,y:0,fired:0,m:null};
function lpClose(){const m=document.getElementById('lpm');if(m)m.remove()}
function lpShow(el,kind,id){lpClose();const canE=kind==='rep'?cap('repo','e'):cap('rep','e'),canB=kind==='rep'?cap('repo','b'):cap('rep','b');if(!canE&&!canB)return;
  const r=el.getBoundingClientRect(),m=document.createElement('div');m.id='lpm';m.innerHTML=`${canE?`<button class='e' data-lpe='1'>${PEI.p} Editar</button>`:''}${canB?`<button class='d' data-lpd='1'>${ICT} Borrar</button>`:''}<button data-lpx='1' aria-label='Cerrar'>${PEI.x}</button>`;
  document.body.appendChild(m);const w=m.offsetWidth;m.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+'px';m.style.top=Math.max(8,Math.min(innerHeight-60,r.top-66))+'px';
  m._k=kind;m._id=id}
document.addEventListener('pointerdown',ev=>{const el=ev.target.closest&&ev.target.closest('.rp-top[data-rpt],.rp-top[data-ra]');if(!el||ev.target.closest('button,a'))return;if(offNow()&&false)return;
  LPR.x=ev.clientX;LPR.y=ev.clientY;clearTimeout(LPR.t);LPR.t=setTimeout(()=>{LPR.t=null;const k=el.dataset.rpt?'rep':'asis',id=el.dataset.rpt||el.dataset.ra;LPR.fired=Date.now();try{navigator.vibrate&&navigator.vibrate(18)}catch(e){}lpShow(el,k,id)},520)},true);
['pointerup','pointercancel'].forEach(t=>document.addEventListener(t,()=>{clearTimeout(LPR.t);LPR.t=null},true));
document.addEventListener('pointermove',ev=>{if(LPR.t&&Math.hypot(ev.clientX-LPR.x,ev.clientY-LPR.y)>9){clearTimeout(LPR.t);LPR.t=null}},true);
document.addEventListener('scroll',()=>{clearTimeout(LPR.t);LPR.t=null},true);
document.addEventListener('contextmenu',ev=>{if(ev.target.closest&&ev.target.closest('.rp-top[data-rpt],.rp-top[data-ra]'))ev.preventDefault()},true);
document.addEventListener('click',ev=>{if(LPR.fired&&Date.now()-LPR.fired<1200&&!ev.target.closest('#lpm')){ev.preventDefault();ev.stopPropagation();return}
  const m=document.getElementById('lpm');if(!m)return;const b=ev.target.closest('#lpm button');if(!b){if(!ev.target.closest('#lpm'))lpClose();return}
  ev.stopPropagation();const k=m._k,id=m._id;lpClose();
  if(b.dataset.lpe){if(k==='rep'){return rpOpenEdit(id)}RF.open=true;RF.edit=id;RF.eInit='';RF.q='';RF.arm=false;window.scrollTo(0,0);return rr(true)}
  if(b.dataset.lpd){if(offNow())return toast(OFFMSG);return confirmDel(k==='rep'?'Se borrará este reporte con sus fotos. No se puede deshacer.':'Se borrará este reporte de asistencia completo. No se puede deshacer.',()=>k==='rep'?rpDoDel(id):atDoDel(id))}},true);

(()=>{const st=document.createElement('style');st.textContent=`.xdl{display:flex;justify-content:flex-end;margin-top:10px}.xdl button{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;font-size:12.5px;font-weight:700;color:#d62f27;background:color-mix(in srgb,#d62f27 8%,transparent);border:1.5px solid color-mix(in srgb,#d62f27 50%,transparent);border-radius:999px;box-shadow:none}.xdl button svg{width:15px;height:15px}`;document.head.appendChild(st)})();
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-xdel]');if(!b)return;e.preventDefault();e.stopPropagation();
  const [k,id]=b.dataset.xdel.split('|');if(offNow())return toast(OFFMSG);
  confirmDel(k==='rep'?'Se borrar\u00e1 este reporte con sus fotos. No se puede deshacer.':'Se borrar\u00e1 este reporte de asistencia completo. No se puede deshacer.',()=>k==='rep'?rpDoDel(id):atDoDel(id))},true);

PEI.sh="<svg viewBox='0 0 24 24' width='18' height='18' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 16V4M7 9l5-5 5 5M5 14v5a1 1 0 001 1h12a1 1 0 001-1v-5'/></svg>";
function peBuildPdf(pgs){const enc=new TextEncoder(),ch=[],offs=[];let len=0;const push=x=>{const u=typeof x==='string'?enc.encode(x):x;ch.push(u);len+=u.length};
  const obj=(id,fn)=>{offs[id]=len;push(id+' 0 obj\n');fn();push('\nendobj\n')},n=pgs.length;push('%PDF-1.4\n');
  obj(1,()=>push('<< /Type /Catalog /Pages 2 0 R >>'));obj(2,()=>push('<< /Type /Pages /Count '+n+' /Kids ['+pgs.map((_,i)=>(5+3*i)+' 0 R').join(' ')+'] >>'));
  pgs.forEach((p,i)=>{const im=3+3*i,ct=4+3*i,pg=5+3*i,cs='q '+p.pw.toFixed(2)+' 0 0 '+p.ph.toFixed(2)+' 0 0 cm /Im0 Do Q';
    obj(im,()=>{push('<< /Type /XObject /Subtype /Image /Width '+p.w+' /Height '+p.h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+p.jpg.length+' >>\nstream\n');push(p.jpg);push('\nendstream')});
    obj(ct,()=>push('<< /Length '+cs.length+' >>\nstream\n'+cs+'\nendstream'));
    obj(pg,()=>push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+p.pw.toFixed(2)+' '+p.ph.toFixed(2)+'] /Resources << /XObject << /Im0 '+im+' 0 R >> >> /Contents '+ct+' 0 R >>'))});
  const tot=3+3*n,xr=len;push('xref\n0 '+tot+'\n0000000000 65535 f \n');for(let i=1;i<tot;i++)push(String(offs[i]).padStart(10,'0')+' 00000 n \n');
  push('trailer\n<< /Size '+tot+' /Root 1 0 R >>\nstartxref\n'+xr+'\n%%EOF');const o=new Uint8Array(len);let k=0;ch.forEach(u=>{o.set(u,k);k+=u.length});return o}
async function peExport(){if(PE.xb||!PE.doc)return;PE.xb=true;const b=document.querySelector('#pdfe [data-pshare]'),old=b?b.innerHTML:'';
  const set=t=>{if(b)b.innerHTML="<span style='font-size:12px;font-weight:800'>"+t+"</span>"};
  try{const N=PE.doc.numPages,pgs=[];for(let n=1;n<=N;n++){set(n+'/'+N);const pg=await PE.doc.getPage(n),v1=pg.getViewport({scale:1}),vp=pg.getViewport({scale:Math.min(2.2,1700/v1.width)});
      const cv=document.createElement('canvas');cv.width=Math.round(vp.width);cv.height=Math.round(vp.height);const cx=cv.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,cv.height);
      await pg.render({canvasContext:cx,viewport:vp}).promise;(PE.ann[n]||[]).forEach(it=>peItem(it,cx,cv.width,cv.height));
      const bl=await new Promise(r=>cv.toBlob(r,'image/jpeg',.84));pgs.push({w:cv.width,h:cv.height,pw:v1.width,ph:v1.height,jpg:new Uint8Array(await bl.arrayBuffer())});cv.width=cv.height=1}
    const nm=String((PE.job&&PE.job.pdfn)||'plano').replace(/\.pdf$/i,'')+' (con marcas).pdf',fl=new File([peBuildPdf(pgs)],nm,{type:'application/pdf'});
    const dl=()=>{const u=URL.createObjectURL(fl),a=document.createElement('a');a.href=u;a.download=nm;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)};
    window.__peFile=fl;
    peModal(`<p style='margin:0 0 12px;font-weight:700'>Listo: el plano con tus marcas</p><p class='pe-mut' style='margin:0 0 14px;font-size:13px;opacity:.8'>${esc(nm)} · ${(fl.size/1048576).toFixed(1)} MB</p><div style='display:flex;gap:8px;flex-wrap:wrap'><button data-k='ok'>Compartir</button><button data-k='x'>Descargar</button><button data-k='no'>Cerrar</button></div>`,async v=>{
      if(v==='x')return dl();try{if(navigator.canShare&&navigator.canShare({files:[fl]}))await navigator.share({files:[fl],title:nm});else dl()}catch(x){if(!x||x.name!=='AbortError')dl()}})}
  catch(x){toast('No se pudo preparar el PDF: '+emsg(x))}
  PE.xb=false;if(b)b.innerHTML=old}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-pshare]')){e.preventDefault();e.stopPropagation();peExport()}},true);

PEI.cp="<svg viewBox='0 0 24 24' width='16' height='16' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><rect x='9' y='9' width='11' height='11' rx='2'/><path d='M5 15V6a2 2 0 012-2h9'/></svg>";
function peMoveIt(it,dx,dy){if(it.t==='p'||it.t==='h')it.pts=it.pts.map(q=>[+(q[0]+dx).toFixed(4),+(q[1]+dy).toFixed(4)]);else if(it.t==='l'){it.a=[+(it.a[0]+dx).toFixed(4),+(it.a[1]+dy).toFixed(4)];it.b=[+(it.b[0]+dx).toFixed(4),+(it.b[1]+dy).toFixed(4)]}else if(it.t==='x'){it.x=+(it.x+dx).toFixed(4);it.y=+(it.y+dy).toFixed(4)}}
function peSelUI(){let m=document.getElementById('pe-selm');const s=PE.sel,g=s&&!PE.gest&&!PE.mvg&&PE.pg[s.n]&&peSelG(s.n);if(!g){if(m)m.remove();return}
  const r=PE.pg[s.n].ov.getBoundingClientRect();if(!m){m=document.createElement('div');m.id='pe-selm';m.innerHTML="<button data-sd='1'>"+PEI.cp+" Duplicar</button><button data-sx='1' class='d'>"+ICT+" Eliminar</button>";document.getElementById('pdfe').appendChild(m)}
  const ext=Math.max(g.hw,g.hh)/g.k,cxs=r.left+g.cx/g.k,cys=r.top+g.cy/g.k,w=m.offsetWidth||190;let y=cys+ext+14;if(y>innerHeight-150)y=Math.min(innerHeight-150,cys-ext-70);y=Math.max(80,y);
  m.style.left=Math.max(8,Math.min(innerWidth-w-8,cxs-w/2))+'px';m.style.top=y+'px'}
function peRezoom(){const sc=document.querySelector('#pdfe .pe-sc');if(!sc||!PE.doc||!PE.io)return;const cw=Math.round(Math.max(260,sc.clientWidth-20)*PE.zoom);
  Object.entries(PE.pg).forEach(([n,o])=>{if(!o.el)return;o.el.style.width=cw+'px';o.el.style.height=Math.round(cw*((PE.ars&&PE.ars[n])||o.ar||1.294))+'px';o.done=false});
  PE.io.disconnect();Object.values(PE.pg).forEach(o=>o.el&&PE.io.observe(o.el))}
function peBindSc(sc){const P=new Map();let st=null,inr=0;PE.ptrs=P;
  const stopI=()=>{if(inr){cancelAnimationFrame(inr);inr=0}};
  const clampZ=z=>Math.min(5,Math.max(.5,z));
  const startPinch=()=>{const a=[...P.values()],mx=(a[0].x+a[1].x)/2,my=(a[0].y+a[1].y)/2,d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1,rc=sc.getBoundingClientRect(),wr=sc.querySelector('.pe-wrap');
    st=null;PE.mvg=false;let an=null,bd=1e9;Object.values(PE.pg).forEach(o=>{if(!o.el)return;const r=o.el.getBoundingClientRect(),dy=my<r.top?r.top-my:my>r.bottom?my-r.bottom:0;if(dy<bd){bd=dy;an={el:o.el,fx:(mx-r.left)/r.width,fy:(my-r.top)/r.height}}});
    PE.gest={d0:d,mx,my,lmx:mx,lmy:my,s:1,fx:sc.scrollLeft+mx-rc.left,fy:sc.scrollTop+my-rc.top,z0:PE.zoom,wr,an};
    if(wr){wr.style.transformOrigin=(PE.gest.fx-wr.offsetLeft)+'px '+(PE.gest.fy-wr.offsetTop)+'px';wr.style.willChange='transform'}peSelUI()};
  const endPinch=()=>{const g=PE.gest;if(!g)return;PE.gest=null;if(g.wr){g.wr.style.transform='';g.wr.style.willChange=''}const z=clampZ(g.z0*g.s);let f=1;
    if(Math.abs(z/g.z0-1)>.02){f=z/g.z0;PE.zoom=+z.toFixed(3);peRezoom()}const rc=sc.getBoundingClientRect();if(g.an&&g.an.el.isConnected){const r=g.an.el.getBoundingClientRect();sc.scrollLeft+=(r.left+g.an.fx*r.width)-g.lmx;sc.scrollTop+=(r.top+g.an.fy*r.height)-g.lmy}else{sc.scrollLeft=g.fx*f-(g.lmx-rc.left);sc.scrollTop=g.fy*f-(g.lmy-rc.top)}peSelUI()};
  const inertia=(vx,vy)=>{stopI();const step=()=>{if(Math.abs(vx)<.02&&Math.abs(vy)<.02){inr=0;peSelUI();return}sc.scrollLeft-=vx*16;sc.scrollTop-=vy*16;vx*=.94;vy*=.94;inr=requestAnimationFrame(step)};inr=requestAnimationFrame(step)};
  sc.addEventListener('pointerdown',ev=>{if(ev.target.closest&&ev.target.closest('button'))return;stopI();P.set(ev.pointerId,{x:ev.clientX,y:ev.clientY});
    if(P.size===2){Object.values(PE.pg).forEach(o=>o.cancel&&o.cancel());startPinch();return}
    if(P.size>2||PE.gest)return;
    st={mode:'pan',id:ev.pointerId,x0:ev.clientX,y0:ev.clientY,t0:Date.now(),moved:false,lx:ev.clientX,ly:ev.clientY,v:[]};
    if(PE.tool!=='mv'){st.mode='draw';return}
    try{sc.setPointerCapture(ev.pointerId)}catch(e){}
    const pgEl=ev.target.closest&&ev.target.closest('.pe-pg');if(!pgEl||PE.ro)return;const n=+pgEl.dataset.n,o=PE.pg[n];if(!o||!o.ov)return;
    const rr=o.ov.getBoundingClientRect(),[x,y]=peXY(ev,o.ov),g=PE.sel&&PE.sel.n===n&&peSelG(n);
    if(g){const px=(ev.clientX-rr.left)*g.k,py=(ev.clientY-rr.top)*g.k;
      if(Math.hypot(px-g.hx,py-g.hy)<=30*g.k){st.mode='rot';st.n=n;st.before=JSON.stringify(g.it);return}
      const dx=px-g.cx,dy=py-g.cy,co=Math.cos(-g.rot),si=Math.sin(-g.rot),lx=dx*co-dy*si,ly=dx*si+dy*co;
      if(Math.abs(lx)<=g.hw&&Math.abs(ly)<=g.hh){st.mode='move';st.n=n;st.before=JSON.stringify(g.it);PE.mvg=true;peSelUI();return}}
    const h=peHit(n,x,y);if(h>=0){const old=PE.sel;PE.sel={n,i:h};if(old&&old.n!==n)peRedraw(old.n);peRedraw(n);st.mode='move';st.n=n;st.before=JSON.stringify(PE.ann[n][h]);PE.mvg=true;peSelUI()}else st.tapDesel=true});
  sc.addEventListener('pointermove',ev=>{if(!P.has(ev.pointerId))return;P.set(ev.pointerId,{x:ev.clientX,y:ev.clientY});
    if(PE.gest){const g=PE.gest,a=[...P.values()];if(a.length<2)return;const d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1,mx=(a[0].x+a[1].x)/2,my=(a[0].y+a[1].y)/2;
      g.s=clampZ(g.z0*d/g.d0)/g.z0;g.lmx=mx;g.lmy=my;if(g.wr)g.wr.style.transform='translate('+(mx-g.mx)+'px,'+(my-g.my)+'px) scale('+g.s+')';return}
    if(!st||ev.pointerId!==st.id||st.mode==='draw')return;const dx=ev.clientX-st.lx,dy=ev.clientY-st.ly;
    if(!st.moved&&Math.hypot(ev.clientX-st.x0,ev.clientY-st.y0)<6)return;st.moved=true;st.lx=ev.clientX;st.ly=ev.clientY;
    if(st.mode==='pan'){sc.scrollLeft-=dx;sc.scrollTop-=dy;const t=performance.now();st.v.push([t,dx,dy]);while(st.v.length>5)st.v.shift();return}
    const n=st.n,o=PE.pg[n],it=PE.sel&&(PE.ann[n]||[])[PE.sel.i];if(!o||!it)return;const rr=o.ov.getBoundingClientRect();
    if(st.mode==='move'){peMoveIt(it,dx/rr.width,dy/rr.height);peRedraw(n)}
    else if(st.mode==='rot'){const g=peSelG(n);if(!g)return;let ang=Math.atan2(ev.clientY-(rr.top+g.cy/g.k),ev.clientX-(rr.left+g.cx/g.k))+Math.PI/2;const q=Math.round(ang/(Math.PI/12))*(Math.PI/12);if(Math.abs(ang-q)<.06)ang=q;it.r=+ang.toFixed(4);peRedraw(n)}});
  const up=ev=>{if(!P.has(ev.pointerId))return;P.delete(ev.pointerId);
    if(PE.gest){if(P.size<2){endPinch();st=null}if(!P.size)PE.mvg=false;return}
    if(!st||ev.pointerId!==st.id){return}const s0=st;st=null;PE.mvg=false;
    if(s0.mode==='pan'){const q=ev.type==='pointerup';if(!s0.moved&&q&&s0.tapDesel&&PE.sel){const o=PE.sel;PE.sel=null;peRedraw(o.n);peSelUI();return}
      if(s0.moved&&q&&s0.v.length>1){const a=s0.v[0],b=s0.v[s0.v.length-1],dt=Math.max(16,b[0]-a[0]),sx=s0.v.slice(1).reduce((u,w)=>u+w[1],0),sy=s0.v.slice(1).reduce((u,w)=>u+w[2],0);if(performance.now()-b[0]<80)inertia(sx/dt,sy/dt)}return}
    if(s0.mode==='move'||s0.mode==='rot'){if(s0.moved&&PE.sel){PE.undo.push({k:'mod',n:s0.n,i:PE.sel.i,before:JSON.parse(s0.before)});peDirty()}}peSelUI()};
  sc.addEventListener('pointerup',up);sc.addEventListener('pointercancel',up);
  sc.addEventListener('scroll',()=>{if(PE.sel)peSelUI()},{passive:true});
  sc.addEventListener('wheel',ev=>{if(!ev.ctrlKey||!PE.doc)return;ev.preventDefault();const z=clampZ(PE.zoom*(ev.deltaY<0?1.12:1/1.12)),f=z/PE.zoom,rc=sc.getBoundingClientRect(),fx=sc.scrollLeft+ev.clientX-rc.left,fy=sc.scrollTop+ev.clientY-rc.top;if(f===1)return;PE.zoom=+z.toFixed(3);peRezoom();sc.scrollLeft=fx*f-(ev.clientX-rc.left);sc.scrollTop=fy*f-(ev.clientY-rc.top);peSelUI()},{passive:false})}
