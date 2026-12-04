const ST={sin_revisar:'Sin revisar',marcado:'Marcado',esperando:'Esperando','3hour':'Ped\u00ed 3-hour',problema:'Problema'};
const RES=['Sin responder','Sin conflicto','Marcado','Lo localiza su contratista'];
let db=null,T=[],J=[],jsel=null,njob=false,delJ=false,view='tickets',filt='todos',sel=null,adding=false,delArm=false,loaded=false;
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
const fd=v=>v?v.slice(5,7)+'/'+v.slice(8,10)+'/'+v.slice(2,4):'\u2014';
const dleft=v=>v?Math.round((new Date(v+'T00:00')-new Date(today()+'T00:00'))/864e5):null;
const unans=t=>(t.resp||[]).filter(r=>r.res==='Sin responder').length;
const needs=t=>t.status==='problema'||(dleft(t.exp)!==null&&dleft(t.exp)<=2)||unans(t)>0;
const toast=m=>{const e=$('#toast');e.textContent=m;e.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display='none',2200)};
const col=s=>({marcado:'var(--ok)',esperando:'var(--wait)','3hour':'var(--h3)',problema:'var(--bad)'}[s]||'#7b8794');
const link=t=>t.state==='SC'?'https://exactix.sc811.com/findTicketByNumberAndPhone':'https://diglogix.com/ticketaction';
async function save(t,patch,logS,logN){
  const log=[...(t.log||[])];
  if(logS)log.push({t:new Date().toISOString(),s:logS,n:logN||''});
  const nt={...t,...patch,log:log.slice(-30)};delete nt.id;
  const i=T.findIndex(x=>x.id===t.id);if(i>=0)T[i]={...nt,id:t.id};else T.push({...nt,id:t.id});
  render();
  if(db){try{await db.doc('tickets/'+t.id).set(nt)}catch(e){toast('No se pudo guardar')}}
}
const JF={st:'NC',s:'todos'};
const jst=j=>{const L=T.filter(t=>t.job===j.id);if(!L.length||L.every(t=>t.status==='sin_revisar'))return 'sin';return L.every(t=>t.status==='marcado')?'fin':'proc'};
const NP={r:null};
const LP={tm:null,fired:false,t:0,x:0,y:0,drag:null};
const spt=e=>{const s=$('#msvg'),r=s.getBoundingClientRect(),v=s.viewBox.baseVal;return{x:(e.clientX-r.left)/r.width*v.width,y:(e.clientY-r.top)/r.height*v.height}};
document.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest('#msvg'))e.preventDefault()});
document.addEventListener('pointerdown',e=>{if(1)return;
  const s=e.target.closest&&e.target.closest('#msvg');if(!s)return;
  if(MS.mv){const q=spt(e);LP.drag={x:q.x,y:q.y,dx:0,dy:0};try{s.setPointerCapture(e.pointerId)}catch{}return}
  if(MS.draw||MS.nm)return;
  const el=e.target.closest('[data-open]');if(!el)return;
  LP.x=e.clientX;LP.y=e.clientY;LP.fired=false;clearTimeout(LP.tm);
  LP.tm=setTimeout(()=>{LP.fired=true;MS.menu=el.dataset.open;render()},550)});
document.addEventListener('pointermove',e=>{if(1)return;
  if(LP.tm&&Math.hypot(e.clientX-LP.x,e.clientY-LP.y)>10){clearTimeout(LP.tm);LP.tm=null}
  if(LP.drag){const q=spt(e);LP.drag.dx=q.x-LP.drag.x;LP.drag.dy=q.y-LP.drag.y;document.querySelectorAll(`[data-g='${MS.mv}']`).forEach(g=>g.setAttribute('transform',`translate(${LP.drag.dx} ${LP.drag.dy})`))}});
async function endp(){clearTimeout(LP.tm);LP.tm=null;
  if(LP.fired){LP.t=Date.now();LP.fired=false}
  if(LP.drag){const d=LP.drag;LP.drag=null;LP.t=Date.now();const t=T.find(x=>x.id===MS.mv);MS.mv='';if(t&&(Math.abs(d.dx)>2||Math.abs(d.dy)>2))await save(t,{pts:P(t).map(q=>Math.round(q[0]+d.dx)+','+Math.round(q[1]+d.dy)).join(';')},'mapa','tramo movido');else render()}}
const ZM={k:1,x:0,y:0,p:new Map(),g:null,mv:false,job:''},DT={t:0,x:0,y:0};
function zClamp(){const w=$('#mwrap');if(!w)return;const r=w.getBoundingClientRect();ZM.k=Math.min(8,Math.max(1,ZM.k));ZM.x=Math.min(0,Math.max(r.width*(1-ZM.k),ZM.x));ZM.y=Math.min(0,Math.max(r.height*(1-ZM.k),ZM.y))}
function zApply(){const m=$('#mz');if(m)m.style.transform=`translate(${ZM.x}px,${ZM.y}px) scale(${ZM.k})`}
function zAt(k2,cx,cy){k2=Math.min(8,Math.max(1,k2));const px=(cx-ZM.x)/ZM.k,py=(cy-ZM.y)/ZM.k;ZM.k=k2;ZM.x=cx-px*k2;ZM.y=cy-py*k2;zClamp();zApply()}
document.addEventListener('pointerdown',e=>{
  const w=e.target.closest&&e.target.closest('#mwrap');if(!w||e.target.closest('button'))return;
  ZM.p.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(ZM.p.size===2){const [a,b]=[...ZM.p.values()];ZM.g={d:Math.hypot(a.x-b.x,a.y-b.y)||1,k:ZM.k,x:ZM.x,y:ZM.y,mx:(a.x+b.x)/2,my:(a.y+b.y)/2};clearTimeout(GR.tm);GR.id='';ZM.mv=true}
  else if(ZM.p.size===1){ZM.g={sx:e.clientX,sy:e.clientY,x:ZM.x,y:ZM.y,pan:true};ZM.mv=false}});
document.addEventListener('pointermove',e=>{
  if(!ZM.p.has(e.pointerId))return;ZM.p.set(e.pointerId,{x:e.clientX,y:e.clientY});
  const w=$('#mwrap');if(!w||!ZM.g)return;const r=w.getBoundingClientRect();
  if(ZM.p.size>=2&&ZM.g.d){const [a,b]=[...ZM.p.values()];const d=Math.hypot(a.x-b.x,a.y-b.y),mx=(a.x+b.x)/2,my=(a.y+b.y)/2,k2=Math.min(8,Math.max(1,ZM.g.k*d/ZM.g.d));const px=(ZM.g.mx-r.left-ZM.g.x)/ZM.g.k,py=(ZM.g.my-r.top-ZM.g.y)/ZM.g.k;ZM.k=k2;ZM.x=mx-r.left-px*k2;ZM.y=my-r.top-py*k2;zClamp();zApply();ZM.mv=true;return}
  if(ZM.g.pan&&!GR.id&&ZM.k>1){const dx=e.clientX-ZM.g.sx,dy=e.clientY-ZM.g.sy;if(Math.hypot(dx,dy)>6||ZM.mv){ZM.x=ZM.g.x+dx;ZM.y=ZM.g.y+dy;zClamp();zApply();ZM.mv=true}}});
window.__p=(window.__p||[]).concat('Pa1');