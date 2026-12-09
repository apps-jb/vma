const lenPt=(p,f)=>{let L=0;for(let i=1;i<p.length;i++)L+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);let d=L*f;for(let i=1;i<p.length;i++){const s=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(d<=s||i===p.length-1){const k=s?Math.min(1,d/s):0;return[p[i-1][0]+(p[i][0]-p[i-1][0])*k,p[i-1][1]+(p[i][1]-p[i-1][1])*k]}d-=s}return p[0]};
zApply=function(){const m=$('#mz');if(!m)return;m.style.willChange='transform';m.style.transform=`translate(${ZM.x}px,${ZM.y}px) scale(${ZM.k})`;clearTimeout(ZM.wt);ZM.wt=setTimeout(()=>{const q=$('#mz');if(q)q.style.willChange=''},280)};
const zReset=()=>{if(ZM.p.size){ZM.p.clear();ZM.g=null;ZM.mv=false}};
document.addEventListener('touchend',e=>{if(!e.touches||e.touches.length===0)zReset()},{passive:true});document.addEventListener('touchcancel',zReset,{passive:true});
window.addEventListener('blur',zReset);document.addEventListener('visibilitychange',()=>{if(document.hidden)zReset()});
const CNC={k:'',v:''};
const MHK={};
function mhFix(im,bg){const w=im.naturalWidth,h=im.naturalHeight;if(!w||!h)return;const H=Math.round(1000*h/w),j=J.find(x=>x.bg===bg),cur=MHK[bg]||(j&&j.mh)||1000;MHK[bg]=H;if(Math.abs(cur-H)>1&&view==='mapa')render()}
const zEnd=e=>{if(!ZM.p.has(e.pointerId))return;ZM.p.delete(e.pointerId);if(ZM.mv)LP.t=Date.now();if(ZM.p.size===0){ZM.g=null;ZM.mv=false}else if(ZM.p.size===1){const a=[...ZM.p.values()][0];ZM.g={sx:a.x,sy:a.y,x:ZM.x,y:ZM.y,pan:true};ZM.mv=true}};
document.addEventListener('pointerup',zEnd);document.addEventListener('pointercancel',zEnd);
document.addEventListener('wheel',e=>{const w=e.target.closest&&e.target.closest('#mwrap');if(!w)return;e.preventDefault();const r=w.getBoundingClientRect();zAt(ZM.k*(e.deltaY<0?1.2:1/1.2),e.clientX-r.left,e.clientY-r.top)},{passive:false});
document.addEventListener('input',e=>{if(e.target.id==='t_q'){TF.q=e.target.value;const q=TF.q.trim(),r=document.getElementById('tq_res'),nn=document.getElementById('tq_norm');if(r&&nn&&typeof tkResults==='function'){r.innerHTML=q?tkResults(q):'';nn.style.display=q?'none':'';return}const pos=e.target.selectionStart;render();const i=$('#t_q');if(i){i.focus();try{i.setSelectionRange(pos,pos)}catch{}}}});
const MU=[];MU.busy=0;
const TKS=['tickets','alltk'],anyCap=(l)=>TKS.some(x=>cap(x,l)),noPerm=()=>{try{toast('No tienes permiso para hacer este cambio')}catch(e){}};
(function(){const _s=save;save=async function(t,patch){try{if(ME&&patch&&typeof cap==='function'){const ks=Object.keys(patch);let ok;
  if(ks.includes('pts')&&ks.every(k=>k==='pts'||k==='log')){const c=T.find(x=>x.id===t.id)||t,l=!patch.pts?'b':!c.pts?'c':'e';ok=cap('mapa',l)||(l==='c'&&cap('mapa','e'))}
  else ok=anyCap('e');if(!ok){noPerm();return}}}catch(e){}try{if(patch&&Object.prototype.hasOwnProperty.call(patch,'pts')&&!MU.busy){const c=T.find(x=>x.id===t.id)||t;MU.push({id:t.id,job:c.job,pts:c.pts||''});if(MU.length>40)MU.shift()}}catch(e){}return _s.apply(this,arguments)}})();
(function(){if(typeof saveJob!=='function')return;const _j=saveJob;saveJob=async function(j,patch){try{if(ME&&patch&&typeof cap==='function'){const ks=Object.keys(patch),ex=J.some(x=>x.id===j.id);let ok;
  if(!ex)ok=cap('tickets','c');else if(ks.every(k=>k==='last'||k==='nou'))ok=anyCap('e')||anyCap('c');else ok=cap('tickets','e');if(!ok){noPerm();return}}}catch(e){}return _j.apply(this,arguments)}})();
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#m_fs');if(!b)return;e.preventDefault();e.stopPropagation();MS.fs=!MS.fs;ZM.k=1;ZM.x=0;ZM.y=0;try{document.documentElement.style.overflow=MS.fs?'hidden':''}catch(x){}render()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&MS.fs){MS.fs=false;ZM.k=1;ZM.x=0;ZM.y=0;try{document.documentElement.style.overflow=''}catch(x){}render()}});
setInterval(()=>{if(typeof view!=='undefined'&&view!=='mapa'&&(MS.hl||MS.q)){MS.hl=null;MS.q='';MS.qn=''}if(MS.fs&&!document.getElementById('mwrap')){MS.fs=false;try{document.documentElement.style.overflow=''}catch(x){}}},800);
const PASTE_ICO="<svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><rect x='8' y='3' width='8' height='4' rx='1'/><path d='M16 5h2a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2'/></svg>";
(function(){if(document.getElementById('mhl-css'))return;const st=document.createElement('style');st.id='mhl-css';st.textContent='.mhg{animation:mbl .85s ease-in-out infinite}@keyframes mbl{0%,100%{opacity:1}50%{opacity:.12}}';document.head.appendChild(st)})();
async function vmaPaste(i){if(!i)return;let tx='';try{tx=await navigator.clipboard.readText()}catch(e){}
  if(!tx){try{i.focus()}catch(e){}return toast('Mantén presionado en el cuadro y elige Pegar')}
  i.value=tx.replace(/\s+/g,' ').trim();i.dispatchEvent(new Event('input',{bubbles:true}));try{i.focus()}catch(e){}}
function mapHlApply(){const svg=document.getElementById('msvg');if(svg){svg.querySelectorAll('.mhg').forEach(n=>n.remove());
  if(MS.hl&&MS.hl.size)MS.hl.forEach(id=>{svg.querySelectorAll('g[data-g]').forEach(g=>{if(g.getAttribute('data-g')!==id)return;
    if(g.hasAttribute('data-open')){const r=g.querySelector('rect');if(r){const c=r.cloneNode();c.setAttribute('class','mhg');c.setAttribute('fill','#22e06b');c.removeAttribute('stroke');c.style.pointerEvents='none';r.after(c)}}
    else{const p=g.querySelector('path'),h=g.querySelector('path[data-open]');if(p&&h){const c=p.cloneNode();c.setAttribute('class','mhg');c.setAttribute('stroke-width','8');c.style.cssText='stroke:#22e06b;pointer-events:none';h.before(c)}}})})}
  const n=document.getElementById('m_qn');if(n)n.textContent=MS.qn||''}
function mapSearch(){clearTimeout(MS.swt);const q=(MS.q||'').trim(),tk=typeof tkNorm==='function'?tkNorm(q).split(/\s+/).filter(Boolean):[];
  if(!tk.length){MS.hl=null;MS.qn='';return mapHlApply()}
  const JL=J.filter(inCo),cur=JL.find(x=>x.id===MS.cur)||JL[0],ms=T.filter(t=>J.some(j=>j.id===t.job)&&tkHit(t,tk)),dr=t=>P(t).length>=2;
  if(!ms.length){MS.hl=null;MS.qn='Sin resultados';return mapHlApply()}
  const inCur=ms.filter(t=>cur&&t.job===cur.id&&dr(t));
  if(!inCur.length){const o=ms.find(dr);
    if(!o){MS.hl=null;MS.qn=ms.length+' encontrado'+(ms.length===1?'':'s')+', pero sin tramo dibujado';return mapHlApply()}
    clearTimeout(MS.swt);MS.hl=null;MS.qn='Buscando en otros trabajos...';mapHlApply();const q0=MS.q;
    MS.swt=setTimeout(()=>{if(MS.q!==q0||view!=='mapa')return;const nj=J.find(x=>x.id===o.job);if(nj&&!inCo(nj)){CF.v='';try{localStorage.setItem('vma_cof','')}catch(x){}}
      const y=window.scrollY,ae=document.getElementById('m_q'),had=ae&&document.activeElement===ae;
      MS.cur=o.job;MS.hl=new Set(ms.filter(t=>t.job===o.job&&dr(t)).map(t=>t.id));MS.qn='Mostrando el trabajo '+(nj?nj.name:'');render();window.scrollTo(0,y);
      const i=document.getElementById('m_q');if(i&&had){try{i.focus({preventScroll:true});i.setSelectionRange(i.value.length,i.value.length)}catch(e){}}window.scrollTo(0,y)},120);return}
  MS.hl=new Set(inCur.map(t=>t.id));MS.qn=inCur.length+' tramo'+(inCur.length===1?'':'s')+' en verde'+(ms.length>inCur.length?' · '+(ms.length-inCur.length)+' más sin tramo o en otro trabajo':'');mapHlApply()}
document.addEventListener('input',e=>{if(e.target&&e.target.id==='m_q'){MS.q=e.target.value;mapSearch()}});
document.addEventListener('click',e=>{const t=e.target;if(!t||!t.closest)return;
  if(t.closest('#m_paste')){e.preventDefault();e.stopPropagation();return vmaPaste(document.getElementById('m_q'))}
  if(t.closest('#t_paste')){e.preventDefault();e.stopPropagation();return vmaPaste(document.getElementById('t_q'))}
  if(t.closest('#m_kb')){e.preventDefault();MS.kb=!MS.kb;const i=document.getElementById('m_q');if(i){i.inputMode=MS.kb?'text':'numeric';t.closest('#m_kb').textContent=MS.kb?'123':'Aa';i.blur();setTimeout(()=>i.focus(),30)}return}
  if(MS.hl&&t.closest('#msvg [data-open]')){MS.hl=null;MS.qn='';mapHlApply()}
  if(t.closest('nav button')&&(MS.hl||MS.q)){MS.hl=null;MS.q='';MS.qn=''}},true);
const mapaCan=l=>typeof cap==='function'&&cap('mapa',l);
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('#m_undo');if(!b)return;e.preventDefault();e.stopPropagation();
  if(!(mapaCan('e')||mapaCan('c')||mapaCan('b')))return toast('No tienes permiso para esto en el Mapa');
  if(MS.draw)return toast('Termina o cancela el dibujo primero');
  if(typeof noEdit==='function'&&noEdit())return toast(OFFMSG);
  let i=-1;for(let k=MU.length-1;k>=0;k--)if(MU[k].job===MS.cur){i=k;break}
  if(i<0)return toast('No hay cambios para deshacer');
  const u=MU.splice(i,1)[0],t=T.find(x=>x.id===u.id);if(!t)return toast('Ese ticket ya no existe');
  b.disabled=true;MU.busy=1;try{await save(t,{pts:u.pts},'mapa','cambio deshecho');toast('Cambio deshecho')}catch(x){toast('No se pudo deshacer')}finally{MU.busy=0;if(view==='mapa')render()}},true);
const GR={tm:null,id:'',x0:0,y0:0,cx:0,cy:0,on:false,dx:0,dy:0};
document.addEventListener('pointerdown',e=>{
  const s=e.target.closest&&e.target.closest('#msvg');if(!s||MS.draw||MS.nm)return;
  if(!(mapaCan('e')||mapaCan('b')))return;
  const el=e.target.closest('[data-open]');if(!el)return;
  const q=spt(e);GR.id=el.dataset.open;GR.x0=q.x;GR.y0=q.y;GR.cx=e.clientX;GR.cy=e.clientY;GR.on=false;GR.dx=0;GR.dy=0;clearTimeout(GR.tm);
  GR.tm=setTimeout(()=>{GR.on=true;try{if(navigator.vibrate)navigator.vibrate(30)}catch{}document.querySelectorAll(`[data-g='${GR.id}']`).forEach(g=>g.style.filter='drop-shadow(0 0 8px #19c0d4)')},450)});
document.addEventListener('pointermove',e=>{
  if(!GR.id)return;
  if(!GR.on){if(Math.hypot(e.clientX-GR.cx,e.clientY-GR.cy)>10){clearTimeout(GR.tm);GR.id=''}return}
  if(!mapaCan('e'))return;
  const q=spt(e);GR.dx=q.x-GR.x0;GR.dy=q.y-GR.y0;document.querySelectorAll(`[data-g='${GR.id}']`).forEach(g=>g.setAttribute('transform',`translate(${GR.dx} ${GR.dy})`))});
async function endp2(){
  clearTimeout(GR.tm);if(!GR.id)return;const id=GR.id,on=GR.on,dx=GR.dx,dy=GR.dy;GR.id='';GR.on=false;
  if(!on)return;LP.t=Date.now();
  const t=T.find(x=>x.id===id);
  if(t&&(Math.abs(dx)>3||Math.abs(dy)>3)){if(!mapaCan('e')){render();return}await save(t,{pts:P(t).map(q=>Math.round(q[0]+dx)+','+Math.round(q[1]+dy)).join(';')},'mapa','tramo movido')}
  else if(mapaCan('b')){MS.menu=id;render()}}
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
  const JL=J.filter(inCo),cj=JL.find(x=>x.id===MS.cur)||JL[0];
  if(cj)MS.cur=cj.id;
  if(cj&&ZM.job!==cj.id){ZM.k=1;ZM.x=0;ZM.y=0;ZM.job=cj.id}
  const H=(cj&&cj.bg&&MHK[cj.bg])||(cj&&cj.mh)||1000,L=cj?T.filter(t=>t.job===cj.id):[],D=L.filter(t=>P(t).length>1);
  const HL=MS.hl instanceof Set?MS.hl:new Set();const segs=D.map(t=>{const d=dpath(P(t));return `<g data-g='${esc(t.id)}'><path d='${d}' fill='none' stroke-width='9.5' stroke-linecap='round' stroke-linejoin='round' style='stroke:#fff'/><path d='${d}' fill='none' stroke-width='6.5' stroke-linecap='round' stroke-linejoin='round' style='stroke:${stCol(t)}'/>${mkOn(t,'rx')&&t.status!=='marcado'?`<path d='${d}' fill='none' stroke-width='6.5' stroke-linecap='butt' style='stroke:#111;stroke-dasharray:7 9;pointer-events:none'/>`:''}${h3(t)&&t.status==='marcado'?`<path d='${d}' fill='none' stroke-width='6.5' stroke-linecap='butt' style='stroke:#e53935;stroke-dasharray:7 9;pointer-events:none'/>`:''}${HL.has(t.id)?`<path class='mhg' d='${d}' fill='none' stroke-width='8' stroke-linecap='round' stroke-linejoin='round' style='stroke:#22e06b;pointer-events:none'/>`:''}<path d='${d}' fill='none' stroke-width='36' style='stroke:transparent;touch-action:none' data-open='${esc(t.id)}'/></g>`}).join('');
  const LW=78,LH=28,samp=[];D.forEach(t=>{const p=P(t);for(let i=1;i<p.length;i++){const n=Math.max(1,Math.ceil(Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])/10));for(let k=0;k<=n;k++)samp.push([p[i-1][0]+(p[i][0]-p[i-1][0])*k/n,p[i-1][1]+(p[i][1]-p[i-1][1])*k/n,t.id])}});
  const anc=D.map(t=>({t,a:lenPt(P(t),.5)})),placed=[],fits=(x,y,id,m)=>{if(x<LW/2+2||x>1000-LW/2-2||y<LH/2+2||y>H-LH/2-2)return false;if(placed.some(q=>Math.abs(q[0]-x)<LW+6&&Math.abs(q[1]-y)<LH+6))return false;return !samp.some(q=>q[2]!==id&&Math.abs(q[0]-x)<LW/2+m&&Math.abs(q[1]-y)<LH/2+m)};
  const crowd=o=>anc.filter(z=>z!==o&&Math.hypot(z.a[0]-o.a[0],z.a[1]-o.a[1])<130).length;
  const order=[...anc].sort((u,v)=>crowd(v)-crowd(u)),pos=new Map();
  order.forEach(o=>{const id=o.t.id,[ax,ay]=o.a;let best=null;
    if(fits(ax,ay,id,6))best={x:ax,y:ay,lead:false};
    else{let cx=0,cy=0,k=0;anc.forEach(z=>{if(z!==o){const d=Math.hypot(z.a[0]-ax,z.a[1]-ay);if(d<220){cx+=z.a[0];cy+=z.a[1];k++}}});const pref=k?Math.atan2(ay-cy/k,ax-cx/k):0;let bs=1e9;
      for(const r of [70,100,130,165,205,250,300])for(let i=0;i<24;i++){const ang=pref+(i%2?1:-1)*Math.ceil(i/2)*Math.PI/12,x=ax+Math.cos(ang)*r,y=ay+Math.sin(ang)*r;if(!fits(x,y,id,12))continue;const sc=r+Math.abs(Math.ceil(i/2))*14;if(sc<bs){bs=sc;best={x,y,lead:true}}}
      if(!best)best={x:Math.min(1000-LW/2-2,Math.max(LW/2+2,ax)),y:Math.min(H-LH/2-2,Math.max(LH/2+2,ay)),lead:false}}
    placed.push([best.x,best.y]);pos.set(id,best)});
  const leads=anc.map(o=>{const b=pos.get(o.t.id);if(!b.lead)return '';const col=stCol(o.t),dx=b.x-o.a[0],dy=b.y-o.a[1],d=Math.hypot(dx,dy)||1,ex=b.x-dx/d*Math.min(LW/2,LH/2+4),ey=b.y-dy/d*(LH/2);return `<g data-g='${esc(o.t.id)}' style='pointer-events:none'><line x1='${o.a[0]}' y1='${o.a[1]}' x2='${b.x}' y2='${b.y}' stroke-width='3.6' stroke='#fff' stroke-linecap='round'/><line x1='${o.a[0]}' y1='${o.a[1]}' x2='${b.x}' y2='${b.y}' stroke-width='1.6' stroke='#0b1f33' stroke-linecap='round'/><circle cx='${o.a[0]}' cy='${o.a[1]}' r='4' fill='#0b1f33' stroke='#fff' stroke-width='1.5'/></g>`}).join('');
  const labs=leads+anc.map(o=>{const t=o.t,b=pos.get(t.id),x=b.x,y=b.y;return `<g data-open='${esc(t.id)}' data-g='${esc(t.id)}' style='touch-action:none'><rect x='${x-39}' y='${y-14}' width='78' height='28' rx='14' fill='#0b1f33'${b.lead?` stroke='#fff' stroke-width='1.5'`:''}/>${HL.has(t.id)?`<rect class='mhg' x='${x-39}' y='${y-14}' width='78' height='28' rx='14' fill='#22e06b' style='pointer-events:none'/>`:''}<text x='${x}' y='${y+6}' font-size='16' fill='#fff' font-weight='700' text-anchor='middle'>…${esc(String(curN(t)).slice(-4))}</text></g>`}).join('');
  const cnk=(cj?cj.id:'')+'|'+H+'|'+(MS.dark?1:0)+'|'+D.map(t=>t.id+':'+(t.pts||'')+':'+(t.addr||'')).join('~')+'|'+[...pos.values()].map(b=>Math.round(b.x)+','+Math.round(b.y)).join(';');
  const cn=CNC.k===cnk?CNC.v:(()=>{const FS=16,CW=9.8,G=new Map();
    D.forEach(t=>{const m=String(t.addr||'').match(/\bON\s+(.+?)(?:\s+FOR\b|\s+APPROX|\s*[,.;]|$)/i);if(!m)return;const nm=m[1].replace(/\s+/g,' ').trim().toUpperCase();if(!nm||nm.length>40)return;const p=P(t);let ln=0;for(let i=1;i<p.length;i++)ln+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);if(!G.has(nm))G.set(nm,[]);G.get(nm).push({ln,p})});
    const chips=[...pos.values()],taken=[],out=[];
    const pts=(cx,cy,dx,dy,hw)=>{const a=[];for(let k=-4;k<=4;k++)a.push([cx+dx*hw*k/4,cy+dy*hw*k/4]);return a};
    const GRD=new Map();samp.forEach(q=>{const k=Math.floor(q[0]/14)+','+Math.floor(q[1]/14);(GRD.get(k)||GRD.set(k,[]).get(k)).push(q)});const cost=a=>{let c=0;for(const [x,y] of a){const gx=Math.floor(x/14),gy=Math.floor(y/14);for(let u=gx-1;u<=gx+1;u++)for(let v=gy-1;v<=gy+1;v++){const bk=GRD.get(u+','+v);if(bk)for(const q of bk)if(Math.hypot(q[0]-x,q[1]-y)<13)c+=1}for(const h of chips)if(Math.abs(h.x-x)<LW/2+8&&Math.abs(h.y-y)<LH/2+8)c+=6;for(const o of taken)for(const [u,v] of o)if(Math.hypot(u-x,v-y)<20)c+=12}return c};
    [...G.entries()].map(([nm,l])=>[nm,l.sort((a,b)=>b.ln-a.ln).slice(0,3)]).sort((u,v)=>v[1][0].ln-u[1][0].ln).forEach(([nm,list])=>{const w=nm.length*CW;let best=null;
      list.forEach((g,gi)=>{if(g.ln<28)return;const hw=Math.min(w,Math.max(g.ln,w*.8))/2;
        for(let f=.5,n=0;n<13;n++,f=.5+(n%2?1:-1)*Math.ceil(n/2)*.065){if(f<.04||f>.96)continue;const c=lenPt(g.p,f),c2=lenPt(g.p,Math.min(1,f+.03)),c1=lenPt(g.p,Math.max(0,f-.03));let dx=c2[0]-c1[0],dy=c2[1]-c1[1];const d=Math.hypot(dx,dy);if(d<1e-6)continue;dx/=d;dy/=d;
          for(const side of [1,-1])for(const off of [19,27,36]){const cx=c[0]-dy*side*off,cy=c[1]+dx*side*off;if(cx<hw+4||cx>1000-hw-4||cy<12||cy>H-12)continue;
            const a=pts(cx,cy,dx,dy,hw),sc=cost(a)*10+off*.6+Math.abs(f-.5)*25+gi*8;if(!best||sc<best.sc)best={sc,cx,cy,dx,dy,a}}}});
      if(!best)return;let ang=Math.atan2(best.dy,best.dx)*180/Math.PI;if(ang>90)ang-=180;else if(ang<-90)ang+=180;taken.push(best.a);
      out.push(`<text x='${best.cx.toFixed(1)}' y='${best.cy.toFixed(1)}' transform='rotate(${ang.toFixed(1)} ${best.cx.toFixed(1)} ${best.cy.toFixed(1)})' font-size='${FS}' font-weight='700' text-anchor='middle' dominant-baseline='central' letter-spacing='.3' style='pointer-events:none;fill:${MS.dark?'#f6e7cf':'#111'};stroke:${MS.dark?'#0b1424':'#fff'};stroke-width:3.5px;paint-order:stroke;stroke-linejoin:round'>${esc(nm)}</text>`)});
    return out.join('')})();CNC.k=cnk;CNC.v=cn;
  const cur=MS.pts.length?`<path d='${dpath(MS.pts)}' fill='none' stroke-width='4' stroke-dasharray='8 6' stroke-linecap='round' style='stroke:#19c0d4'/>${MS.pts.map(q=>`<circle cx='${q[0]}' cy='${q[1]}' r='4' fill='#19c0d4'/>`).join('')}`:'';
  const names=((cj&&cj.streets)||'').split(';').filter(Boolean).map(s=>s.split('|')).map(([n,x,y,r])=>`<text x='${x}' y='${y}' transform='rotate(${r||0} ${x} ${y})' font-size='15' font-weight='600' text-anchor='middle' style='fill:#b7c3d1;stroke:#0b1424;stroke-width:4px;paint-order:stroke'>${esc(n)}</text>`).join('');
  const img=cj&&cj.bg?`<img src='${planSrc(cj.bg)}' onload="mhFix(this,'${esc(cj.bg)}')" alt='' draggable='false' style='position:absolute;inset:0;width:100%;height:100%;object-fit:contain;pointer-events:none;${MS.dark?'filter:grayscale(1) invert(1) brightness(1.6);mix-blend-mode:lighten':''}'>`:'';
  const leg=Object.keys(ST).map(k=>`<span class='mchip' style='background:${STC[k]};${k==='esperando'?'color:#1a1200':''}'>${k==='esperando'?'Esperando':k==='3hour'?'3-hour':ST[k]}</span>`).join('')+`<span class='mchip' style='background:repeating-linear-gradient(135deg,${STC.marcado} 0 7px,${STC['3hour']} 7px 12px);text-shadow:0 1px 2px rgba(0,0,0,.55)'>Marcado + 3H</span>`;
  return `<h1>Mapa</h1>
${fbar('map')}${cj?'':'<p class="mut">No hay trabajos con este filtro. Crea uno en la pestaña Trabajos.</p>'}
${cj?`<div style='position:relative;margin:8px 0 2px'><input id='m_q' inputmode='${MS.kb?'text':'numeric'}' enterkeyhint='search' autocomplete='off' placeholder='Buscar en el mapa: número, calle, nota...' value='${esc(MS.q||'')}' style='width:100%;box-sizing:border-box;padding-right:98px'><button id='m_paste' type='button' title='Pegar' aria-label='Pegar' style='position:absolute;right:52px;top:50%;transform:translateY(-50%);padding:6px 9px;border-radius:10px;display:flex;align-items:center'>${PASTE_ICO}</button><button id='m_kb' type='button' title='Cambiar teclado' aria-label='Cambiar teclado' style='position:absolute;right:6px;top:50%;transform:translateY(-50%);padding:6px 10px;font-size:13px;font-weight:800;border-radius:10px'>${MS.kb?'123':'Aa'}</button></div><div id='m_qn' class='mut' style='font-size:12px;min-height:16px;margin:0 2px 4px'>${esc(MS.qn||'')}</div>`:''}
${cj?`${D.length<L.length&&(mapaCan('e')||mapaCan('c'))?`<div class='card'><b>Dibujar tramo</b>${D.length<L.length?`<p class='mut'>${D.length} de ${L.length} tickets dibujados. Elige un ticket y luego toca el icono / en el mapa.</p><a id='m_hacer' target='_blank' rel='noopener' href='https://claude.ai/new?q=${encodeURIComponent("Usa el skill hacer-tramos-811 para dibujar los tramos que faltan del trabajo "+cj.name)}' style='display:block;text-align:center;text-decoration:none;margin:0 0 8px;padding:11px;border-radius:12px;background:var(--acc);color:#fff;font-weight:700'>Hacer tramos</a><select id='m_sel' style='width:100%'><option value=''>Elige un ticket</option>${L.filter(t=>P(t).length<2).map(t=>`<option value='${esc(t.id)}' ${t.id===MS.tid?'selected':''}>${esc(String(curN(t)))}</option>`).join('')}</select>`:`<p class='mut' style='margin:6px 0 0'>${L.length?'Todos los tickets ya tienen su tramo ('+D.length+' de '+L.length+').':'Este trabajo aún no tiene tickets.'}</p>`}</div>`:''}${MS.draw?`<div class='card att'><b>Dibujando.</b> Toca el mapa para marcar puntos y toca el icono de guardar al terminar.</div>`:''}${MS.mv?`<div class='card att'><b>Arrastra el tramo con el dedo y suéltalo donde va.</b> <button id='mn_mx'>Cancelar</button></div>`:''}<div id='mwrap' style='${MS.fs?'position:fixed;inset:0;width:100%;height:100%;z-index:18;border:0;border-radius:0;':'position:relative;width:100%;aspect-ratio:1000/'+H+';border:1px solid var(--line);border-radius:16px;'}background:${MS.dark?'#0f1824':'var(--card)'};overflow:hidden;touch-action:none;overscroll-behavior:contain'><div id='mz' style='position:absolute;inset:0;transform-origin:0 0;transform:translate(${ZM.x}px,${ZM.y}px) scale(${ZM.k})'>${img}<svg id='msvg' viewBox='0 0 1000 ${H}' preserveAspectRatio='xMidYMid meet' style='position:absolute;inset:0;width:100%;height:100%;touch-action:${MS.mv?'none':'manipulation'};-webkit-user-select:none;user-select:none;-webkit-touch-callout:none'>${names}${segs}${cn}${labs}${cur}</svg></div><div style='position:absolute;top:${MS.fs?'calc(10px + env(safe-area-inset-top))':'8px'};right:${MS.fs?'calc(10px + env(safe-area-inset-right))':'8px'};display:flex;flex-direction:column;gap:6px;z-index:5'><button id='m_fs' aria-label='${MS.fs?'Achicar mapa':'Ampliar mapa'}' title='${MS.fs?'Achicar mapa':'Ampliar mapa'}' style='width:40px;height:40px;padding:0;display:flex;align-items:center;justify-content:center;color:#fff;background:rgba(22,33,47,.92)'>${MS.fs?"<svg width='20' height='20' viewBox='0 0 20 20' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M8 3v5H3M12 17v-5h5M3 12h5v5M17 8h-5V3'/></svg>":"<svg width='20' height='20' viewBox='0 0 20 20' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M3 8V3h5M17 12v5h-5M12 3h5v5M8 17H3v-5'/></svg>"}</button><button id='m_slash' aria-label='Dibujar tramo' style='width:40px;height:40px;padding:0;display:flex;align-items:center;justify-content:center;color:#fff;background:${MS.draw?'var(--acc)':'rgba(22,33,47,.92)'};opacity:${MS.tid||MS.draw?1:.45}'><svg width='20' height='20' viewBox='0 0 20 20'><path d='M3 17L17 3' stroke='currentColor' stroke-width='3' stroke-linecap='round' fill='none'/></svg></button>${(mapaCan('e')||mapaCan('c')||mapaCan('b'))?`<button id='m_undo' aria-label='Deshacer' title='Deshacer' style='width:40px;height:40px;padding:0;display:flex;align-items:center;justify-content:center;color:#fff;background:rgba(22,33,47,.92);opacity:${MU.some(u=>u.job===(cj&&cj.id))&&!MS.draw?1:.45}'><svg width='20' height='20' viewBox='0 0 20 20' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M3.5 3.5v4.5h4.5'/><path d='M4.2 8A7 7 0 1 1 5 13.6'/></svg></button>`:''}${MS.draw?`<button id='m_save' aria-label='Guardar tramo' style='width:40px;height:40px;padding:0;display:flex;align-items:center;justify-content:center;color:#fff;background:#1f9d55'><svg width='20' height='20' viewBox='0 0 20 20'><path d='M4 10.5l4 4 8-9' stroke='currentColor' stroke-width='3' stroke-linecap='round' stroke-linejoin='round' fill='none'/></svg></button>`:''}</div></div>
${MS.menu?`<div class='sheet'><div><b style='font-size:22px'>${esc(curN(T.find(x=>x.id===MS.menu)))}</b><p>¿Quieres eliminar este tramo?</p><button class='big' style='background:var(--bad)' id='mn_del'>Eliminar tramo</button><button class='big' style='background:var(--card);color:var(--ink);border:1px solid var(--line)' id='mn_x'>Cancelar</button></div></div>`:''}
<div class='mleg'>${leg}</div>`:''}`}
window.__p=(window.__p||[]).concat('Pa2');