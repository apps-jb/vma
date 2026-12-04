/* ================= REPORTES DIARIOS (pestana "Reportes") ================= */
const RP={ok:false,err:'',rows:[],wk:[],comps:[],grupos:[],hoy:'',v:'',yo:'',busy:false,when:0,cached:false,force:true};
const RPS={cl:new Set(),wk:'',day:'',open:false,edit:null,f:null,arm:false,sending:'',shown:1,prep:0,sel:null,rid:'',jf:'',dd:-1,wq:''};
const OCU0=['Supervisor','Operador','Ayudante','Chofer'];
const rpOK=()=>!!(ME&&ME.ve&&ME.ve.includes('repo'));
const IR={
 sup:"<svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 3 4 6v5c0 4.700 3.200 8.200 8 10 4.800-1.800 8-5.300 8-10V6l-8-3z'/></svg>",
 usr:"<svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='8' r='4'/><path d='M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1'/></svg>",
 bld:"<svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16M14 9h5a1 1 0 0 1 1 1v11M2 21h20M8 8h2M8 12h2M8 16h2'/></svg>",
 job:"<svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'/></svg>",
 grp:"<svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><circle cx='9' cy='8' r='3.500'/><path d='M2 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1M17 4.500a3.500 3.500 0 0 1 0 7M22 20v-1a5 5 0 0 0-3.500-4.800'/></svg>",
 cam:"<svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z'/><circle cx='12' cy='13.500' r='3.500'/></svg>",
 edit:"<svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 20h9M16.500 3.500a2.100 2.100 0 0 1 3 3L7 19l-4 1 1-4z'/></svg>",
 clock:"<svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='12' r='9'/><path d='M12 7v5l3 2'/></svg>",
 note:"<svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8zM14 3v5h5M9 13h6M9 17h4'/></svg>",
 rock:"<svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M3 17l4-9 5 3 4-6 5 12z'/></svg>",
 nav:"<svg viewBox='0 0 24 24' width='22' height='22' fill='none' stroke='currentColor' stroke-width='1.9' stroke-linecap='round' stroke-linejoin='round'><path d='M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8zM14 3v5h5M9 13h6M9 17h4'/></svg>"};
/* boton de la barra de abajo */
(function(){const mk=()=>{const n=document.querySelector('nav');if(!n)return false;if(n.querySelector('[data-v=repo]'))return true;const b=document.createElement('button');b.dataset.v='repo';b.innerHTML=IR.nav+'<span>Reportes</span>';b.style.display='none';n.appendChild(b);return true};
  if(!mk())document.addEventListener('DOMContentLoaded',mk)})();
(function(){const st=document.createElement('style');st.textContent=`
.rp-h{display:flex;align-items:center;gap:10px;margin:2px 0 4px}.rp-h h1{margin:0}
.rp-day{display:flex;align-items:center;gap:14px;padding:12px 14px;margin:9px 0;border-radius:20px;background:var(--card);border:1px solid var(--line);box-shadow:var(--sh);cursor:pointer;transition:transform .15s,border-color .15s}
.rp-day:active{transform:scale(.985)}.rp-day:hover{border-color:var(--acc2)}
.rp-dt{flex:none;width:54px;height:58px;border-radius:15px;background:linear-gradient(145deg,#2f2016,#573721);color:#f6cfa6;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}
.rp-dt b{font-size:22px;color:#fff}.rp-dt span{font-size:12px;text-transform:uppercase;letter-spacing:.8px;margin-top:4px}
.rp-dm{flex:1;min-width:0}.rp-dm b{font-size:16px}.rp-dm div{color:var(--mut);font-size:13px;margin-top:2px}
.rp-pills{display:flex;flex-wrap:wrap;gap:5px;margin-top:7px}
.rp-pl{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:99px;font-size:12px;font-weight:700;background:color-mix(in srgb,var(--acc) 12%,transparent);color:var(--acc)}
.rp-chev{font-style:normal;color:#f6cfa6;font-size:18px;transition:transform .2s;align-self:center}.rp-pl.rd{background:color-mix(in srgb,var(--bad) 13%,transparent);color:var(--bad)}.rp-pl svg{width:13px;height:13px}.rp-acc{margin:4px 0 8px}
.rp-top .rp-pl{font-size:12px;padding:2px 7px}.rp-top .rp-pills{gap:4px;flex-wrap:nowrap}.rp-jf.wr{flex-wrap:wrap;overflow:visible}
.card{border-radius:20px}.rp-day .rp-dm b{display:block}.rp-day.tkj{align-items:flex-start}.rp-day.tkj .rp-dt{height:54px}.rp-lb svg{width:16px;height:16px}.rp-fc .g2{gap:10px}
.rp-pl.pi{background:#5b7088;color:#fff}.rp-top .rp-pl{background:rgba(232,145,58,.38);color:#ffdcb8}.rp-top .rp-pl.pi{background:rgba(120,160,215,.38);color:#d9e8fb}.rp-top .rp-pl.g{background:rgba(31,157,85,.35);color:#c8f5d9}
.rp-acc{font-size:13px;padding:8px 11px;border-radius:12px;background:color-mix(in srgb,#1f9d55 11%,transparent);margin-bottom:6px}.rp-acc svg{vertical-align:-2px;color:#1f9d55}.rp-acc span{color:var(--mut)}
.rp-cnt{position:absolute;top:9px;right:12px;font-size:12px;font-weight:800;color:#1f9d55;background:color-mix(in srgb,#1f9d55 14%,transparent);padding:2px 9px;border-radius:99px}.rp-day{position:relative}
.rp-jf{display:flex;gap:6px;overflow-x:auto;padding:2px 0 6px;margin-top:8px}.rp-jf .rp-ch{flex:none;white-space:nowrap;margin:0}
.rp-pl.g{background:color-mix(in srgb,#6b4423 14%,transparent);color:#6b4423}
.rp-tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(78px,1fr));gap:8px;margin:12px 0 4px}
.rp-tl{padding:10px 8px;border-radius:16px;background:var(--card);border:1px solid var(--line);text-align:center;box-shadow:var(--sh)}
.rp-tl b{display:block;font-size:20px;color:var(--ink)}.rp-tl span{font-size:12px;color:var(--mut);text-transform:uppercase;letter-spacing:.4px}
.rp-card{margin:14px 0;border-radius:22px;overflow:hidden;background:var(--card);border:1px solid var(--line);box-shadow:var(--sh)}
.rp-top{padding:14px 16px;background:linear-gradient(135deg,#2f2016,#573721);color:#f6cfa6;display:flex;gap:10px;align-items:flex-start}
.rp-top .a{flex:1;min-width:0}.rp-top b{display:block;font-size:19px;color:#fff;word-break:break-word}.rp-top .s{display:flex;align-items:center;gap:6px;margin-top:3px;font-size:14px}
.rp-ib{flex:none;width:36px;height:36px;padding:0;border-radius:11px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.13);border:0;color:#f6cfa6;box-shadow:none}
.rp-bd{padding:12px 16px 14px}
.rp-ch{display:inline-flex;align-items:center;gap:5px;padding:6px 12px;margin:3px 5px 3px 0;border-radius:99px;font-size:14px;font-weight:600;background:var(--bg);border:1px solid var(--line);color:var(--ink);box-shadow:none}
.rp-ch.on{background:linear-gradient(135deg,var(--acc),var(--acc2));border-color:transparent;color:#fff}
.rp-ch.sm{padding:3px 10px;font-size:12.5px;margin:2px 4px 2px 0}.rp-ch.sm.sp{min-height:0;padding:3px 6px;gap:3px;font-size:11.5px;margin:2px 3px 2px 0;max-width:calc((100% - 14px)/3);min-width:0;white-space:nowrap}.rp-ch.sm.sp svg{width:12px;height:12px;flex:none}.rp-ch.sm.sp{overflow:hidden;text-overflow:ellipsis}.rp-top b{font-size:21px}.rp-top .s{opacity:.85;font-size:13px}
.rp-gr{margin:12px 0 0;padding:12px;border-radius:16px;border:1px solid var(--line);border-left:4px solid var(--acc2);background:color-mix(in srgb,var(--bg) 60%,var(--card))}
.rp-gt{display:flex;align-items:center;gap:8px;font-weight:800;font-size:15px}.rp-gt .tp{margin-left:auto;font-size:12px;padding:2px 9px;border-radius:99px;background:var(--line);color:var(--ink);text-transform:uppercase;letter-spacing:.5px}.rp-gt .tp.pi{background:#573721;color:#f6cfa6}
.rp-ft{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.rp-ft span{padding:5px 10px;border-radius:12px;background:var(--card);border:1px solid var(--line);font-size:13px;color:var(--mut)}.rp-ft span b{color:var(--ink);font-size:15px;margin-left:3px}
.rp-ph{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:8px}
.rp-ph img,.rp-ph .e{width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px;background:var(--line);display:block;cursor:pointer}
.rp-wk{display:flex;align-items:flex-start;gap:6px;margin:8px 0 0;font-size:13px;color:#573721;background:color-mix(in srgb,#f6cfa6 35%,transparent);padding:6px 10px;border-radius:10px;word-break:break-word}.rp-ob{margin:8px 0 0;font-size:14px;line-height:1.4;white-space:pre-wrap;word-break:break-word}
.rp-fin{margin-top:12px;padding:11px 13px;border-radius:14px;background:color-mix(in srgb,var(--acc) 9%,transparent);font-size:14px;line-height:1.4;white-space:pre-wrap;word-break:break-word}
.rp-fin b{display:flex;align-items:center;gap:6px;font-size:12px;text-transform:uppercase;letter-spacing:.5px;color:var(--acc);margin-bottom:3px}
.rp-mod{display:flex;align-items:center;gap:5px;margin-top:11px;font-size:12px;color:var(--mut)}
.rp-sec{margin:16px 0 6px;font-weight:800;font-size:15px;display:flex;align-items:center;gap:8px;color:var(--ink)}.rp-sec i{font-style:normal;font-weight:600;font-size:12px;color:var(--mut)}
.rp-fc{padding:14px 16px;border-radius:20px;background:var(--card);border:1px solid var(--line);box-shadow:var(--sh);margin:12px 0}
.rp-lb{display:flex;align-items:center;gap:7px;font-weight:700;font-size:14px;margin-bottom:8px;color:var(--ink)}.rp-lb svg{color:var(--acc2)}.rp-lb i{font-style:normal;font-weight:500;color:var(--mut);font-size:12px;margin-left:auto}
.rp-in{width:100%;box-sizing:border-box}
.rp-sg{margin-top:7px;display:flex;flex-wrap:wrap;align-items:center}.rp-new{font-size:11px;color:var(--ok);font-weight:600;margin-top:2px}
.rp-seg{display:flex;padding:3px;gap:3px;border-radius:13px;background:var(--bg);border:1px solid var(--line)}.rp-seg button{flex:1;padding:8px 0;border-radius:10px;border:0;background:none;box-shadow:none;font-weight:700;font-size:14px;color:var(--mut)}
.rp-seg button.on{background:linear-gradient(135deg,var(--acc),var(--acc2));color:#fff}.rp-seg button.on.pi{background:linear-gradient(135deg,#2f2016,#573721);color:#f6cfa6}
.rp-g2{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}.rp-g2 label{font-size:12px;color:var(--mut);font-weight:600;display:block;margin-bottom:3px}
.rp-badge{flex:none;width:26px;height:26px;border-radius:9px;background:linear-gradient(135deg,var(--acc),var(--acc2));color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:13px;font-weight:800}
.rp-pf{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:6px}
.rp-pf .p{position:relative}.rp-pf img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px;display:block;background:var(--line)}
.rp-pf .x{position:absolute;top:3px;right:3px;width:22px;height:22px;padding:0;border-radius:50%;background:rgba(0,0,0,.65);color:#fff;border:0;font-size:12px;line-height:1;display:flex;align-items:center;justify-content:center;box-shadow:none}
.rp-pf label{aspect-ratio:1;border-radius:12px;border:2px dashed var(--line);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;color:var(--acc2);font-size:12px;font-weight:700;cursor:pointer}
.rp-nx{margin:12px 0 0;padding:9px;border-radius:14px;border:1.5px dashed var(--line);text-align:center;color:var(--mut);font-size:13px}
#rpbox{position:fixed;inset:0;z-index:80;background:rgba(10,6,3,.94);display:flex;flex-direction:column;align-items:center;justify-content:center}
#rpbox img{max-width:100%;max-height:80vh;object-fit:contain}#rpbox .c{position:absolute;top:calc(env(safe-area-inset-top,0px) + 12px);right:12px}
#rpbox .n{position:absolute;top:50%;width:44px;height:44px;margin-top:-22px;padding:0;border-radius:50%;background:rgba(255,255,255,.14);color:#fff;border:0;font-size:22px;display:flex;align-items:center;justify-content:center}
#rpbox .cp{color:#f6cfa6;font-size:13px;margin-top:10px;text-align:center;padding:0 16px}
.ocu{display:flex;flex-wrap:nowrap;gap:4px;margin-top:6px}.ocu .rp-ch.sm{padding:3px 8px;font-size:12px;margin:0;flex:none}
`;document.head.appendChild(st)})();

/* ---- datos ---- */
function rpSet(r){RP.rows=(r.rows||[]).map(x=>{let g=[];try{g=JSON.parse(x.grupos||'[]')||[]}catch(e){}return{...x,sup:x.supervisores?x.supervisores.split(',').filter(Boolean):[],gr:g}});
  RP.wk=(r.workers||[]).map(w=>({name:w.nombre,on:!/^(no|n|0|false|inactivo)$/i.test((w.activo||'').trim()),oc:(w.ocupacion||'').split(',').filter(Boolean)}));
  RP.comps=r.comps||[];RP.grupos=r.grupos||[];RP.hoy=r.hoy||RP.hoy;RP.yo=r.yo||RP.yo;RP.ok=true;RP.err='';try{rsFromRows()}catch(e){}try{rnUpdate()}catch(e){}}
async function rpCache(){const c=await cget('pl:repo');if(!c||!c.r)return false;rpSet(c.r);RP.when=c.when||0;RP.cached=true;return true}
async function rpLoad(force){if(RP.busy||RPS.sending)return;if(!force&&!RP.force&&RP.ok&&!RP.cached&&Date.now()-RP.when<15000)return;RP.busy=true;
  try{
    if(!RP.ok&&!offNow()&&(await rpCache())&&view==='repo')rp(false);
    if(offNow()){if(!(await rpCache()))RP.err='Sin conexión y sin copia guardada. Abre esta pestaña una vez con internet.'}
    else{const r=await rpc('rpt_list',{v:(force||RP.force||RP.cached)?'':RP.v});
      if(!r.ok)throw new Error(r.error||'No se pudo cargar');
      if(r.same){RP.when=Date.now();RP.cached=false}
      else{{const sg=JSON.stringify(r);if(sg!==RP.sg){window.__rpch=true;RP.sg=sg}}RP.v=r.v||'';RP.force=false;rpSet(r);RP.when=Date.now();RP.cached=false;cput('pl:repo',{when:RP.when,r})}}
  }catch(e){if(!(await rpCache()))RP.err=emsg(e)}
  RP.busy=false;rpWarm();if(view==='repo')rp(false);else if(view==='tickets'&&window.__rpch&&!(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName)))render();window.__rpch=false}
const rpNk=x=>String(x||'').replace(/\s+/g,' ').trim().toLowerCase();
const rpNum=v=>{const n=parseFloat(String(v==null?'':v).replace(',','.'));return isFinite(n)?n:0};
const rpFmt=n=>n.toLocaleString('en-US',{maximumFractionDigits:1});
const rpStamp=iso=>{const d=new Date(iso);if(isNaN(d))return '';return d.toLocaleString('es-US',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})};
const rpSups=()=>RP.wk.filter(w=>w.on&&w.oc.some(o=>o.toLowerCase()==='supervisor')).map(w=>w.name).sort((a,b)=>a.localeCompare(b,'es'));
const gHas=g=>!!(g&&(g.c||g.ff||g.fp||g.ffp||g.fpp||g.o||(g.ph||[]).length));
function gShown(f){let n=1;f.gr.forEach((g,i)=>{if(gHas(g))n=Math.min(5,i+2)});return n}
const blankG=()=>({c:'',w:'',t:'normal',ff:'',fp:'',ffp:'',fpp:'',o:'',ph:[]});
const jobNames=()=>[...new Set((J||[]).map(j=>String(j.name||'').replace(/\s+/g,' ').trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'es'));

/* ---- fotos ---- */
const phK=i=>'pl:ph_'+String(i).replace(/[^A-Za-z0-9_-]/g,'_');
const PH={},PHF={};let PHQ=[],PHB=0;
function phImg(p,cls){const u=p.u||PH[p.id];return u?`<img src='${u}' alt='' ${cls||''}>`:`<img data-ph='${esc(p.id)}' alt='' ${cls||''} src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">`}
function phNeed(){document.querySelectorAll('img[data-ph]').forEach(el=>{const id=el.dataset.ph;if(PH[id]){el.src=PH[id];el.removeAttribute('data-ph');return}if(PH[id]===undefined&&!PHQ.includes(id))PHQ.push(id)});phPump();phPump()}
async function phPump(){if(PHB>=2)return;const id=PHQ.shift();if(!id)return;PHB++;PH[id]=null;
  try{let c=null;try{c=await cget(phK(id))}catch(e){}
    if(c)PH[id]=c;else if(offNow())PH[id]=undefined;
    else{const r=await rpc('rpt_photo',{id,thumb:1});if(r.ok){PH[id]='data:image/jpeg;base64,'+r.data;cput(phK(id),PH[id])}else PH[id]=undefined}}catch(e){PH[id]=undefined}
  PHB--;if(PH[id])document.querySelectorAll('img[data-ph]').forEach(el=>{if(el.dataset.ph===id){el.src=PH[id];el.removeAttribute('data-ph')}});phPump()}
function rpImg(file){return new Promise((ok,no)=>{const u=URL.createObjectURL(file),im=new Image();
  im.onload=()=>{try{const mk=(mx,q)=>{const s=Math.min(1,mx/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.naturalWidth*s));c.height=Math.max(1,Math.round(im.naturalHeight*s));const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/jpeg',q).split(',')[1]};
    const d=mk(1280,.72),th=mk(360,.7);URL.revokeObjectURL(u);ok({d,th})}catch(e){URL.revokeObjectURL(u);no(e)}};
  im.onerror=()=>{URL.revokeObjectURL(u);no(new Error('No pude leer la foto'))};im.src=u})}

/* ---- pantalla principal ---- */
function vRepo(){return RPS.open?vRpForm():vRpList()}
function rp(force){if(view!=='repo')return;const m=$('#main');if(!m)return;if(!force&&RPS.open)return;const ae=document.activeElement;
  if(!force&&ae&&m.contains(ae)&&/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName))return;
  const y=window.scrollY;document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===view));
  m.innerHTML=vRepo();m.dataset.v='repo';window.scrollTo(0,y);phNeed()}
{const _r=render;render=function(){const m=$('#main');if(view==='repo'){if(m&&m.dataset.v==='repo')return;if(m)return rp(true)}return _r.apply(this,arguments)}}
{const _s=salir,_a=arrancar;
 salir=function(){RP.v='';RP.ok=false;RP.rows=[];RP.force=true;RP.cached=false;RPS.open=false;RPS.f=null;RPS.day='';const b=$('#rpbox');if(b)b.remove();return _s.apply(this,arguments)};
 arrancar=async function(){rsLoad();const r=await _a.apply(this,arguments);if(rpOK())rpLoad(true);else rsLoad();return r}}
setInterval(()=>{if(!document.hidden&&!offNow()&&!rpOK()&&ME)rsLoad()},45000);
setInterval(()=>{if(view==='repo'&&rpOK()&&!offNow()&&!document.hidden&&!RPS.open)rpLoad(false)},20000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&view==='repo'&&rpOK()&&!RPS.open)rpLoad(true)});

function rpTot(rs){const t={ff:0,fp:0,ffp:0,fpp:0,g:0};rs.forEach(r=>r.gr.forEach(g=>{t.g++;t.ff+=rpNum(g.ff);t.fp+=rpNum(g.fp);t.ffp+=rpNum(g.ffp);t.fpp+=rpNum(g.fpp)}));return t}
const rpFtHtml=g=>[['Fibra',g.ff],['Pipe',g.fp]].concat(g.t==='piedra'?[['Fibra piedra',g.ffp],['Pipe piedra',g.fpp]]:[]).filter(x=>x[1]!==''&&x[1]!=null).map(x=>`<span>${x[0]}<b>${esc(x[1])}</b> ft</span>`).join('');
const rpT=rs=>{const t=rpTot(rs);const n=t.ff+t.fp,p=t.ffp+t.fpp;return{n,p,t:n+p,g:t.g}};
const rpLines=g=>{const L=[['Fibra',g.ff],['Pipe',g.fp]].concat(g.t==='piedra'?[['Fibra piedra',g.ffp],['Pipe piedra',g.fpp]]:[]).filter(x=>x[1]!==''&&x[1]!=null).map(x=>`<div class='rp-l'>${x[0]}: <b>${esc(x[1])}</b> ft</div>`);if(!L.length)L.push(`<div class='rp-l mut'>Sin pies registrados</div>`);if(g.o)L.push(`<div class='rp-l o'>Observaci\u00f3n: ${esc(g.o)}</div>`);return `<div style='margin-top:8px'>${L.join('')}</div>`};
const rpTotHtml=t=>`<div class='rp-tot'><span class='n'>Total Normal: ${rpFmt(t.n)} ft</span><span class='p'>Total Piedra: ${rpFmt(t.p)} ft</span><span class='t'>Total: ${rpFmt(t.t)} ft</span></div>`;
const rpPills=t=>`<span class='rp-pl'>Normal ${rpFmt(t.n)} ft</span><span class='rp-pl pi'>Piedra ${rpFmt(t.p)} ft</span><span class='rp-pl g'>Total ${rpFmt(t.t)} ft</span>`;
const rpJob=n=>(J||[]).find(j=>rpNk(j.name)===rpNk(n));
const rpAcc=r=>rpT(RP.rows.filter(x=>rpNk(x.trabajo)===rpNk(r.trabajo)&&x.fecha<=r.fecha));
function rpCard(r){const open=!RPS.cl.has(r.id),tt=rpT([r]),ac=rpAcc(r);
  return `<div class='rp-card'><div class='rp-top' data-rpt='${esc(r.id)}' style='cursor:pointer'><div class='a'><b>${esc(r.trabajo)}${rnMod(r)?"<span class='rp-mdf'>Modificado</span>":rnTag(r)}</b><div class='s'>${IR.bld}<span>${esc(r.compania)}</span></div><div class='rp-pills' style='margin-top:9px'>${rpPills(tt)}</div></div>${procBtn('rep',r.id,!!r.procesado)}${cap('repo','e')?`<button class='rp-ib' data-rpe='${esc(r.id)}' aria-label='Editar' title='Editar'>${IR.edit}</button>`:''}<i class='rp-chev' style='transform:rotate(${open?180:0}deg)'>\u25be</i></div>
${open?rpBody(r,ac):`<div class='rp-bd' style='padding:9px 16px'><div style='display:flex;flex-wrap:wrap;align-items:center;gap:2px'>${r.sup.map(s=>`<span class='rp-ch sm on sp'>${IR.sup}${esc(s)}</span>`).join('')||`<span class='mut' style='font-size:13px'>Sin supervisor</span>`}<span class='mut' style='font-size:12px;margin-left:auto'>${r.gr.length} grupo${r.gr.length===1?'':'s'} \u00b7 toca para ver</span></div></div>`}</div>`}
const rpGI=g=>rpNum(g.ff)+rpNum(g.fp)+rpNum(g.ffp)+rpNum(g.fpp)>0||!!(g.o&&String(g.o).trim())||(g.f||[]).length>0;
function rpBody(r,ac){const can=cap('repo','e'),flat=[];r.gr.forEach((g,gi)=>(g.f||[]).forEach((id,pi)=>flat.push({id,gi,pi})));
  return `<div class='rp-bd'>
<div style='display:flex;flex-wrap:wrap;align-items:center'>${r.sup.map(s=>`<span class='rp-ch sm on sp'>${IR.sup}${esc(s)}</span>`).join('')||`<span class='mut' style='font-size:13px'>Sin supervisor</span>`}</div>
<div class='mut' style='font-size:13px;margin:4px 0 0;display:flex;align-items:center;gap:5px'>${IR.usr} Reporta: ${esc(r.responsable||'—')}${rnMod(r)&&r.creado?` <span style='opacity:.75'>\u00b7 ${esc(rpStamp(r.creado))}</span>`:''}</div>
${r.gr.map((g,gi)=>({g,gi})).filter(x=>rpGI(x.g)).map(({g,gi})=>`<div class='rp-gr'><div class='rp-gt'><span class='rp-badge'>${gi+1}</span>${esc(g.c||'Grupo '+(gi+1))}<span class='tp ${g.t==='piedra'?'pi':''}'>${g.t==='piedra'?'Piedra':'Normal'}</span></div>
${rpLines(g)}${rpTotHtml(rpT([{gr:[g]}]))}
${(g.f||[]).length?`<div class='rp-ph'>${g.f.map((id,pi)=>phImg({id},`data-lb='${esc(r.id)}|${flat.findIndex(x=>x.gi===gi&&x.pi===pi)}'`)).join('')}</div>`:''}</div>`).join('')}
${r.obs_final?`<div class='rp-fin'><b>${IR.note} Observaciones</b>${esc(r.obs_final)}</div>`:''}
<div class='rp-mod'>${IR.clock}<span>${rnMod(r)?'Modificado':'Realizado'} ${esc(rpStamp(r.modificado||r.creado))} · ${esc(rnNm(rnMod(r)?(r.mod_por||'—'):(r.creado_por||r.mod_por||'—')))}</span></div>${chgBox(r.cambios,rnMod(r))}${cap('repo','b')?`<div class='xdl'><button type='button' data-xdel='rep|${esc(r.id)}' aria-label='Borrar reporte'>${ICT}<span>Borrar</span></button></div>`:''}</div>`}
function vRpList(){
  const head=`<h1>Reportes</h1>`;
  if(!RP.ok)return head+`<div class='card as-empty'>${RP.err?`${esc(RP.err)}<br><button id='rp_retry' style='margin-top:10px'>Reintentar</button>`:'Cargando...'}</div>`;
  const can=cap('repo','c'),hoy=RP.hoy||today(),nb=can?`<button id='rp_new2' class='tkb p'>+ Nuevo</button>`:'',newBtn=can?`<div style='display:flex;justify-content:flex-end;margin:6px 0'>${nb}</div>`:'';
  if(RPS.day){const d=RPS.day,L0=RP.rows.filter(r=>r.fecha===d),jobsD=[...new Set(L0.map(r=>r.trabajo))].sort(),L=L0.filter(r=>!RPS.jf||r.trabajo===RPS.jf).sort((a,b)=>String(b.modificado).localeCompare(String(a.modificado))),t=rpTot(L),tn=rpT(L);
    return `<button data-rpback='' style='padding:8px 14px;margin-bottom:6px'>‹ Semana</button><h1 style='margin:4px 0 0'>${esc(cap1(fdlong(d)))}</h1>${d===hoy?`<p class='mut' style='margin:2px 0'>Hoy</p>`:''}${newBtn}
${jobsD.length>1?`<div class='rp-jf wr'><button class='rp-ch ${RPS.jf?'':'on'}' data-jf=''>Todos (${L0.length})</button>${jobsD.map(j=>`<button class='rp-ch ${RPS.jf===j?'on':''}' data-jf='${esc(j)}'>${esc(j)}</button>`).join('')}</div>`:''}${(()=>{const jn=jobsD.length===1?jobsD[0]:RPS.jf,jo=jn&&rpJob(jn);return jo&&window.rpJobBar?window.rpJobBar(jo,2):''})()}
${L.length?`<div class='rp-tiles' style='grid-template-columns:repeat(4,1fr)'><div class='rp-tl'><b>${L.length}</b><span>Reportes</span></div><div class='rp-tl'><b style='color:var(--acc)'>${rpFmt(tn.n)}</b><span>Normal</span></div><div class='rp-tl'><b style='color:#5b7088'>${rpFmt(tn.p)}</b><span>Piedra</span></div><div class='rp-tl' style='border-color:var(--acc)'><b style='color:#6b4423'>${rpFmt(tn.t)}</b><span>Total ft</span></div></div>`:''}
${(()=>{const js=RPS.jf?[RPS.jf]:jobsD;if(!js.length||!L.length)return '';return `<div class='rp-acc'>${IR.rock}<span class='at'>Acumulado</span>${js.map(jn=>`<span class='ai'>${esc(jn)} <b>${rpFmt(rpAcc({trabajo:jn,fecha:d}).t)}</b></span>`).join('')}<span class='au'>ft</span></div>`})()}
${L.map(rpCard).join('')||`<div class='card as-empty'>Todavía no hay reportes este día</div>`}`}
  if(RP.rows.length&&(!RPS.wk||!RP.rows.some(r=>monOf(r.fecha)===RPS.wk))){RPS.wk='';return hdrNew(head,nb)+`<p class='mut' style='margin-top:6px'>Toca una semana para ver sus reportes.</p>`+wkCards(RP.rows,'data-rpwk',rnP)}
  const WR=RP.rows.filter(r=>!RPS.wk||monOf(r.fecha)===RPS.wk),jobsW=[...new Set(WR.map(r=>r.trabajo))].sort();if(RPS.jf&&!jobsW.includes(RPS.jf))RPS.jf='';
  const WF=WR.filter(r=>!RPS.jf||r.trabajo===RPS.jf),days=[...new Set(WF.map(r=>r.fecha))].sort().reverse(),wt=rpT(WF),wl=jobsW.filter(j=>!RPS.jf||j===RPS.jf),wd=WF.map(r=>r.fecha).sort().pop();
  const wkTop=RPS.wk&&WR.length?(jobsW.length>1?`<div class='rp-jf wr'><button class='rp-ch ${RPS.jf?'':'on'}' data-jf=''>Todos (${WR.length})</button>${jobsW.map(j=>`<button class='rp-ch ${RPS.jf===j?'on':''}' data-jf='${esc(j)}'>${esc(j)}</button>`).join('')}</div>`:'')+`<div class='rp-tiles' style='grid-template-columns:repeat(4,1fr)'><div class='rp-tl'><b>${WF.length}</b><span>Reportes</span></div><div class='rp-tl'><b style='color:var(--acc)'>${rpFmt(wt.n)}</b><span>Normal</span></div><div class='rp-tl'><b style='color:#5b7088'>${rpFmt(wt.p)}</b><span>Piedra</span></div><div class='rp-tl' style='border-color:var(--acc)'><b style='color:#6b4423'>${rpFmt(wt.t)}</b><span>Total ft</span></div></div>`+(wl.length?`<div class='rp-acc'>${IR.rock}<span class='at'>Acumulado</span>${wl.map(j=>`<span class='ai'>${esc(j)} <b>${rpFmt(rpAcc({trabajo:j,fecha:wd||'9999'}).t)}</b></span>`).join('')}<span class='au'>ft</span></div>`:''):'';
  return hdrNew(head,nb)+(RPS.wk?wkHead(RPS.wk,'data-rpwb'):'')+wkTop+(days.length?days.map(d=>{const L=WF.filter(r=>r.fecha===d),t=rpTot(L),dt=pdt(d),jobs=[...new Set(L.map(r=>r.trabajo))];
    return `<div class='rp-day' data-rpday='${d}'><div class='rp-dt'><b>${dt.getUTCDate()}</b><span>${MESL[dt.getUTCMonth()].slice(0,3)}</span></div><div class='rp-dm'><b>${esc(cap1(DNL[(dt.getUTCDay()+6)%7]))}${d===hoy?' · Hoy':''}${L.some(r=>rnP(r)&&!rnMod(r))?"<span class='rp-new'>Nuevo</span>":''}${L.some(r=>rnP(r)&&rnMod(r))?"<span class='rp-new mod'>Modificaci\u00f3n</span>":''}</b><div style='white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#e8680f;font-weight:800'>${esc(jobs.join(' · '))}</div><div class='rp-pills'>${rpPills(rpT(L))}</div></div><span class='rp-cnt'><b class='c1' title='Reportes'>${L.length}</b><span class='c2' title='Grupos'>${IR.grp}${t.g}</span></span></div>`}).join(''):`<div class='card as-empty'>Aún no hay reportes${can?'. Toca «+ Nuevo» para empezar.':''}</div>`)+(RP.cached?`<p class='mut'>Datos guardados · sin conexión</p>`:'')}

/* ---- formulario ---- */
const jobCo=n=>{n=String(n||'').trim().toLowerCase();if(!n)return '';const jb=J.find(x=>String(x.name||'').trim().toLowerCase()===n);if(jb&&jb.comp)return jb.comp;const r=(RP.rows||[]).filter(x=>String(x.trabajo||'').trim().toLowerCase()===n&&x.compania).sort((a,b)=>String(b.fecha).localeCompare(String(a.fecha)))[0];return r?r.compania:''};
const CBL={};
function cbHtml(id,val,list,ph){CBL[id]=list;return `<div><input id='${id}' class='rp-in' value='${esc(val)}' placeholder='${esc(ph)}' autocomplete='off' maxlength='80'><div class='rp-sg' id='${id}_s'>${sgHtml(id,val)}</div></div>`}
function sgHtml(id,val){const list=CBL[id]||[],q=String(val||'').trim().toLowerCase(),L=list.map((x,i)=>[x,i]).filter(x=>!q||x[0].toLowerCase().includes(q)).slice(0,10),exact=list.some(x=>x.toLowerCase()===q);
  return L.map(x=>`<button type='button' class='rp-ch sm ${x[0].toLowerCase()===q?'on':''}' data-cb='${id}' data-ci='${x[1]}'>${esc(x[0])}</button>`).join('')+(q&&!exact?`<span class='rp-new'>+ Nueva · se guardará en la lista</span>`:'')}
function rpOpenNew(){RPS.dd=-1;RPS.wq='';RPS.open=true;RPS.edit=null;RPS.arm=false;RPS.sending='';RPS.f={fecha:RP.hoy||today(),sup:[],comp:'',trab:'',gr:[blankG()],of:''};RPS.shown=1;window.scrollTo(0,0);rp(true)}
function rpOpenEdit(id){const r=RP.rows.find(x=>x.id===id);if(!r)return;RPS.open=true;RPS.edit=id;RPS.arm=false;RPS.sending='';
  RPS.f={fecha:r.fecha,sup:r.sup.slice(),comp:r.compania,trab:r.trabajo,gr:r.gr.map(g=>({c:g.c||'',w:g.w||'',t:g.t==='piedra'?'piedra':'normal',ff:g.ff||'',fp:g.fp||'',ffp:g.ffp||'',fpp:g.fpp||'',o:g.o||'',ph:(g.f||[]).map(i=>({id:i}))})),of:r.obs_final||''};
  if(!RPS.f.gr.length)RPS.f.gr=[blankG()];RPS.shown=gShown(RPS.f);window.scrollTo(0,0);rp(true)}
function rpRepaint(){const ae=document.activeElement,id=ae&&ae.id,s=ae&&ae.selectionStart,e=ae&&ae.selectionEnd,y=window.scrollY;const m=$('#main');if(!m)return;m.innerHTML=vRpForm();window.scrollTo(0,y);phNeed();
  if(id){const n=document.getElementById(id);if(n){n.focus();try{n.setSelectionRange(s,e)}catch(x){}}}}
const gwList=g=>String(g.w||'').split(',').map(x=>x.trim()).filter(Boolean);
function gwSel(g,i){const sel=new Set(gwList(g)),all=(RP.wk||[]).filter(w=>w.on).map(w=>w.name),extra=[...sel].filter(x=>!all.includes(x)),pool=all.concat(extra),q=RPS.wq.trim().toLowerCase(),vis=pool.filter(x=>!q||x.toLowerCase().includes(q)),n=sel.size,open=RPS.dd===i;
  const rows=vis.map(x=>{const on=sel.has(x);return `<button type='button' class='wd-r ${on?'on':''}' data-gwr='${i}|${esc(x)}'><span class='wd-ck'>${on?'\u2713':''}</span><span class='wd-nm'>${esc(x)}</span></button>`}).join('');
  const tags=[...sel].map(x=>`<button type='button' class='wd-tag' data-gwr='${i}|${esc(x)}'>${esc(x)} <b>\u00d7</b></button>`).join('');
  if(!pool.length)return `<p class='mut' style='margin:4px 0'>Todav\u00eda no hay trabajadores. Agr\u00e9galos en la Base de Datos, pesta\u00f1a Trabajadores.</p>`;
  return `<button type='button' class='wd-bt ${open?'open':''}' data-gwd='${i}'><span>${n?n+' seleccionado'+(n>1?'s':''):'Elegir trabajadores'}</span><svg viewBox='0 0 24 24' width='18' height='18' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M6 9l6 6 6-6'/></svg></button>${open?`<div class='wd-pn'><input id='rp_wq' placeholder='Buscar trabajador' value='${esc(RPS.wq)}'><div class='wd-ac'><button type='button' data-gwall='${i}'>Elegir todos</button><button type='button' data-gwnone='${i}'>Ninguno</button></div><div class='wd-ls'>${rows||`<span class='mut' style='padding:10px'>Sin resultados</span>`}</div><button type='button' class='p wd-ok' data-gwok='${i}'>Listo${n?' ('+n+')':''}</button></div>`:''}${tags?`<div class='wd-sel'>${tags}</div>`:''}`}
function vRpForm(){const f=RPS.f,E=RPS.edit?RP.rows.find(x=>x.id===RPS.edit):null,sups=rpSups(),allS=[...new Set(sups.concat(f.sup))],jn=jobNames(),n=gShown(f),canB=E&&cap('repo','b'),busy=!!RPS.sending;RPS.shown=n;
  const sec=(ic,t,x)=>`<div class='rp-lb'>${ic}${t}${x?`<i>${x}</i>`:''}</div>`;
  const gcard=(g,i)=>{const pi=g.t==='piedra',ph=g.ph||[];
    return `<div class='rp-gr' style='margin-top:14px'><div class='rp-gt'><span class='rp-badge'>${i+1}</span>Grupo ${i+1}</div>
<div style='margin-top:10px'>${sec(IR.grp,'Grupo o contratista')}${cbHtml('rp_g'+i+'c',g.c,RP.grupos,'Escribe o escoge un grupo')}</div>
<div style='margin-top:12px' class='rp-seg'><button type='button' data-gt='${i}|normal' class='${pi?'':'on'}'>Normal</button><button type='button' data-gt='${i}|piedra' class='${pi?'on pi':''}'>Piedra</button></div>
<div class='rp-g2'><div><label>Ft Fibra</label><input id='rp_g${i}ff' class='rp-in' inputmode='decimal' value='${esc(g.ff)}' placeholder='0'></div><div><label>Ft Pipe</label><input id='rp_g${i}fp' class='rp-in' inputmode='decimal' value='${esc(g.fp)}' placeholder='0'></div>
${pi?`<div><label>Ft Fibra piedra</label><input id='rp_g${i}ffp' class='rp-in' inputmode='decimal' value='${esc(g.ffp)}' placeholder='0'></div><div><label>Ft Pipe piedra</label><input id='rp_g${i}fpp' class='rp-in' inputmode='decimal' value='${esc(g.fpp)}' placeholder='0'></div>`:''}</div>
<div style='margin-top:12px'>${sec(IR.note,'Observación')}<textarea id='rp_g${i}o' class='rp-in' rows='2' placeholder='Qué se hizo, novedades...'>${esc(g.o)}</textarea></div>
<div style='margin-top:10px'>${sec(IR.cam,'Fotos',ph.length+'/4')}<div class='rp-pf'>${ph.map((p,k)=>`<div class='p'>${phImg(p)}<button type='button' class='x' data-px='${i}|${k}' aria-label='Quitar'>✕</button></div>`).join('')}${ph.length<4?`<label>${IR.cam}<span>Agregar</span><input type='file' accept='image/*' multiple hidden id='rp_g${i}f'></label>`:''}</div></div></div>`};
  const groups=f.gr.slice(0,5);while(groups.length<n)groups.push(blankG());f.gr=groups;
  return `<button data-rpcancel='' style='padding:8px 14px;margin-bottom:6px'>‹ ${E?'Cancelar':'Volver'}</button><h1 style='margin:4px 0 8px'>${E?'Editar reporte':'Nuevo reporte'}</h1>
<div class='rp-fc'>${sec(IR.clock,'Fecha')}<input type='date' id='rp_fecha' class='rp-in' value='${esc(f.fecha)}' max='${esc(RP.hoy||today())}'></div>
<div class='rp-fc'>${sec(IR.sup,'Supervisor','puedes escoger varios')}<div>${allS.map(s=>`<button type='button' class='rp-ch ${f.sup.includes(s)?'on':''}' data-sp='${esc(s)}'>${esc(s)}</button>`).join('')||`<span class='mut' style='font-size:13px'>No hay supervisores. En el menú → Trabajadores marca la ocupación «Supervisor».</span>`}</div></div>
<div class='rp-fc'>${sec(IR.job,'Nombre del trabajo')}<div>${(jn.includes(f.trab)||!f.trab?jn:jn.concat([f.trab])).map(j=>`<button type='button' class='rp-ch ${j===f.trab?'on':''}' data-jb='${esc(j)}'>${esc(j)}</button>`).join('')||`<span class='mut' style='font-size:13px'>Primero crea el trabajo en la pesta\u00f1a Trabajos.</span>`}</div></div>
<div class='rp-fc'>${sec(IR.bld,'Compañía','según el trabajo')}${(()=>{const jco=jobCo(f.trab);if(!f.trab)return `<span class='mut' style='font-size:13px'>Primero escoge el trabajo.</span>`;if(jco)return `<span class='rp-ch on' style='margin:0'>${IR.bld}${esc(jco)}</span>`;const cs=coList();return `<div>${cs.map(c=>`<button type='button' class='rp-ch ${c===f.comp?'on':''}' data-cpk='${esc(c)}'>${esc(c)}</button>`).join('')||`<span class='mut' style='font-size:13px'>Este trabajo no tiene compañía. Asígnala en Trabajos.</span>`}</div>${cs.length?`<div class='mut' style='font-size:12px;margin-top:4px'>Este trabajo aún no tiene compañía: escoge una.</div>`:''}`})()}</div>
<div class='rp-fc'>${sec(IR.usr,'Responsable','quien hace el reporte')}<span class='rp-ch on' style='margin:0'>${IR.usr}${esc(E?(E.responsable||'—'):(ME.nombre||ME.correo||RP.yo||'Tú'))}</span></div>
<div class='rp-sec'>${IR.grp} Grupos <i>hasta 5 · el siguiente aparece al llenar el anterior</i></div>
${groups.slice(0,n).map(gcard).join('')}${n<5?`<div class='rp-nx'>Al llenar este grupo aparecerá el Grupo ${n+1}</div>`:''}
<div class='rp-fc' style='margin-top:16px'>${sec(IR.note,'Observaciones')}<textarea id='rp_of' class='rp-in' rows='3' placeholder='Resumen del día, pendientes...'>${esc(f.of)}</textarea></div>
<div class='rp-mod' style='margin:0 0 10px'>${IR.clock}<span>${E?`Última modificación: ${esc(rpStamp(E.modificado))} · ${esc(E.mod_por||'—')}. Al guardar quedará con tu nombre y la fecha de hoy.`:'Al guardar quedará con tu nombre y la hora.'}</span></div>
<button id='rp_save' class='p big' style='width:100%' ${busy?'disabled':''}>${busy?esc(RPS.sending):'Guardar reporte'}</button>
${canB?`<button id='rp_del' class='dng-b' ${busy?'disabled':''}>${ICT} Borrar reporte</button>`:''}`}

async function rpSave(){const f=RPS.f;if(offNow())return drOff('rep');
  {const c0=jobCo(f.trab);if(c0)f.comp=c0}
  if(!f.comp.trim())return toast('Escoge la compañía');if(!f.trab)return toast('Escoge el trabajo');
  if(!f.sup.length)return toast('Escoge al menos un supervisor');
  const gs=f.gr.filter(gHas);if(!gs.length)return toast('Llena al menos un grupo');
  if(gs.some(g=>!String(g.c||'').trim()))return toast('Escribe el nombre del grupo o contratista');
  if(!gs.some(g=>rpNum(g.ff)+rpNum(g.fp)+rpNum(g.ffp)+rpNum(g.fpp)>0))return toast('Pon los pies de al menos un grupo');
  const tot=gs.reduce((a,g)=>a+g.ph.filter(p=>!p.id).length,0);let k=0;RPS.sending='Guardando...';rpRepaint();
  try{const out=[];
    for(const g of gs){const ids=[];
      for(const p of g.ph){if(p.id){ids.push(p.id);continue}k++;RPS.sending='Subiendo foto '+k+' de '+tot+'...';const b=$('#rp_save');if(b)b.textContent=RPS.sending;
        const r=await rpc('rpt_photo_up',{data:p.d,thumb:p.th});if(!r.ok)throw new Error(r.error||'No se pudo subir la foto');p.id=r.id;PH[r.id]='data:image/jpeg;base64,'+p.th;cput(phK(r.id),PH[r.id]);ids.push(r.id)}
      out.push({c:g.c,t:g.t,ff:g.ff,fp:g.fp,ffp:g.ffp,fpp:g.fpp,o:g.o,f:ids})}
    const b=$('#rp_save');if(b)b.textContent='Guardando...';
    const jb1=J.find(x=>x.name===f.trab);const r=await rpc('rpt_save',{id:RPS.edit||'',fecha:f.fecha,supervisores:f.sup,compania:f.comp,trabajo:f.trab,grupos:out,obs_final:f.of});
    if(!r.ok)throw new Error(r.error||'No se pudo guardar');
    if(r.row)rnMark('rep',r.row.id,rnStamp(r.row));
    drClr('rep');RPS.sending='';RPS.open=false;RPS.edit=null;RPS.f=null;RPS.day=f.fecha;toast('Reporte guardado ✓');try{if(jb1&&!jb1.comp&&f.comp&&cap('tickets','e'))saveJob(jb1,{comp:f.comp})}catch(e){}RP.force=true;RP.v='';await rpLoad(true);window.scrollTo(0,0);rp(true)}
  catch(e){RPS.sending='';toast('No se pudo guardar: '+emsg(e));rpRepaint()}}

function rpLightbox(rid,k){const r=RP.rows.find(x=>x.id===rid);if(!r)return;const ids=[];r.gr.forEach((g,gi)=>(g.f||[]).forEach(id=>ids.push({id,t:(g.c||'Grupo '+(gi+1))})));if(!ids.length)return;
  let d=$('#rpbox');if(!d){d=document.createElement('div');d.id='rpbox';document.body.appendChild(d)}let i=Math.max(0,Math.min(ids.length-1,k));
  const show=async()=>{const it=ids[i];d.innerHTML=`<button class='c' id='rpbx'>Cerrar</button>${ids.length>1?`<button class='n' id='rpbp' style='left:10px'>‹</button><button class='n' id='rpbn' style='right:10px'>›</button>`:''}<img alt='' src='${PHF[it.id]||PH[it.id]||''}'><div class='cp'>${esc(it.t)} · foto ${i+1} de ${ids.length}</div>`;
    if(!PHF[it.id]&&!offNow()){const my=i;try{const r=await rpc('rpt_photo',{id:it.id});if(r.ok){PHF[it.id]='data:image/jpeg;base64,'+r.data;if(my===i&&$('#rpbox')){const im=d.querySelector('img');if(im)im.src=PHF[it.id]}}}catch(e){}}};
  d._go=n=>{i=(i+n+ids.length)%ids.length;show()};show()}

document.addEventListener('click',async e=>{const g=s=>e.target.closest&&e.target.closest(s);let el;
  if(g('#rpbx')){const d=$('#rpbox');if(d)d.remove();return}
  if(g('#rpbp')){$('#rpbox')._go(-1);return}if(g('#rpbn')){$('#rpbox')._go(1);return}
  if(el=g('nav button')){if(el.dataset.v==='repo'){rpLoad(false);RPS.open=false;RPS.f=null;RPS.edit=null;RPS.day='';RPS.wk='';setTimeout(()=>rp(true),0)}return}
  if(view!=='repo')return;
  if(g('#rp_retry')){RP.err='';rpLoad(true);return}
  if(g('#rp_new2')){rpOpenNew();return}
  if(g('[data-rpwb]')){RPS.wk='';RPS.jf='';window.scrollTo(0,0);return rp(true)}
  if(el=g('[data-rpwk]')){RPS.wk=el.dataset.rpwk;RPS.jf='';window.scrollTo(0,0);return rp(true)}
  if(el=g('[data-rpday]')){RPS.day=el.dataset.rpday;RPS.rid='';window.scrollTo(0,0);return rp(true)}
  if(g('[data-rpback]')){if(RPS.day)RPS.wk=monOf(RPS.day);RPS.day='';RPS.rid='';return rp(true)}
  if(el=g('[data-rpe]')){return rpOpenEdit(el.dataset.rpe)}
  if(el=g('[data-jf]')){RPS.jf=el.dataset.jf;RPS.rid='';return rp(true)}
  if(el=g('[data-rpt]')){{const k=el.dataset.rpt;if(!RPS.cl.has(k)){RPS.cl.add(k);if(RPS.rid===k)RPS.rid=''}else{RPS.cl.delete(k);RPS.rid=k;rnOpened(k)}}return rp(true)}
  if(el=g('[data-lb]')){const a=el.dataset.lb.split('|');return rpLightbox(a[0],+a[1])}
  if(!RPS.open)return;
  if(g('[data-rpcancel]')){RPS.open=false;RPS.f=null;RPS.edit=null;return rp(true)}
  if(el=g('[data-jb]')){RPS.f.trab=el.dataset.jb;RPS.f.comp=jobCo(RPS.f.trab);return rpRepaint()}
  if(el=g('[data-cpk]')){RPS.f.comp=el.dataset.cpk;return rpRepaint()}
  if(el=g('[data-sp]')){const s=el.dataset.sp,a=RPS.f.sup,i=a.indexOf(s);i<0?a.push(s):a.splice(i,1);return rpRepaint()}
  if(el=g('[data-cb]')){const id=el.dataset.cb,v=(CBL[id]||[])[+el.dataset.ci];if(v==null)return;const m=/^rp_g(\d)c$/.exec(id);if(m)RPS.f.gr[+m[1]].c=v;else RPS.f.comp=v;return rpRepaint()}
  if(el=g('[data-gt]')){const a=el.dataset.gt.split('|'),G=RPS.f.gr[+a[0]];G.t=a[1];if(a[1]==='normal'){G.ffp='';G.fpp=''}return rpRepaint()}
  if(el=g('[data-gwd]')){const i=+el.dataset.gwd;RPS.dd=RPS.dd===i?-1:i;RPS.wq='';return rpRepaint()}
  if(el=g('[data-gwok]')){RPS.dd=-1;RPS.wq='';return rpRepaint()}
  if(el=g('[data-gwall]')){const i=+el.dataset.gwall,G=RPS.f.gr[i],cur=new Set(gwList(G));(RP.wk||[]).filter(w=>w.on).forEach(w=>cur.add(w.name));G.w=[...cur].join(', ');return rpRepaint()}
  if(el=g('[data-gwnone]')){RPS.f.gr[+el.dataset.gwnone].w='';return rpRepaint()}
  if(el=g('[data-gwr]')){const a=el.dataset.gwr,k=a.indexOf('|'),i=+a.slice(0,k),nm=a.slice(k+1),G=RPS.f.gr[i],cur=gwList(G),L=document.querySelector('.wd-ls'),t0=L?L.scrollTop:0;G.w=(cur.includes(nm)?cur.filter(x=>x!==nm):cur.concat(nm)).join(', ');rpRepaint();const L1=document.querySelector('.wd-ls');if(L1)L1.scrollTop=t0;return}
  if(el=g('[data-px]')){const a=el.dataset.px.split('|');RPS.f.gr[+a[0]].ph.splice(+a[1],1);return rpRepaint()}
  if(g('#rp_save')){window.__rps=Date.now();return rpSave()}
  if(g('#rp_del')){if(offNow())return toast(OFFMSG);return confirmDel('Se borrar\u00e1 este reporte con sus fotos. No se puede deshacer.',()=>rpDoDel(RPS.edit))}
});
const _rpin=async e=>{const t=e.target;if(view!=='repo'||!RPS.open||!t||!t.id||!RPS.f)return;const f=RPS.f;let m;
  const chk=()=>{if(gShown(f)!==RPS.shown)rpRepaint()};
  if(t.id==='rp_fecha'){f.fecha=t.value;return}
  if(t.id==='rp_trab'){f.trab=t.value;return}
  if(t.id==='rp_of'){f.of=t.value;return}
  if(t.id==='rp_comp'&&e.type==='input'){f.comp=t.value;const s=document.getElementById('rp_comp_s');if(s)s.innerHTML=sgHtml('rp_comp',t.value);return}
  if(m=/^rp_g(\d)c$/.exec(t.id)){if(e.type!=='input')return;f.gr[+m[1]].c=t.value;const s=document.getElementById(t.id+'_s');if(s)s.innerHTML=sgHtml(t.id,t.value);return chk()}
  if(m=/^rp_g(\d)(ff|fp|ffp|fpp)$/.exec(t.id)){if(e.type!=='input')return;const v=t.value.replace(',','.').replace(/[^0-9.]/g,'');if(v!==t.value)t.value=v;f.gr[+m[1]][m[2]]=v;return chk()}
  if(t.id==='rp_wq'){if(e.type!=='input')return;RPS.wq=t.value;rpRepaint();const i=document.getElementById('rp_wq');if(i){i.focus();try{i.setSelectionRange(t.value.length,t.value.length)}catch(x){}}return}
  if(m=/^rp_g(\d)o$/.exec(t.id)){if(e.type!=='input')return;f.gr[+m[1]].o=t.value;return chk()}
  if((m=/^rp_g(\d)f$/.exec(t.id))&&e.type==='change'){const G=f.gr[+m[1]],files=[...t.files].slice(0,4-G.ph.length);t.value='';if(!files.length)return;toast('Preparando fotos...');
    for(const fl of files){try{const r=await rpImg(fl);G.ph.push({d:r.d,th:r.th,u:'data:image/jpeg;base64,'+r.th})}catch(x){toast('No pude leer una foto')}}
    return rpRepaint()}};
document.addEventListener('input',_rpin);document.addEventListener('change',_rpin);

/* ---- ocupacion en Trabajadores ---- */
function ocuAll(){const s=new Set(OCU0);AT.wk.forEach(w=>(w.ocup||'').split(',').filter(Boolean).forEach(o=>s.add(o)));return[...s]}
function ocuHtml(w,canE){const cur=(w.ocup||'').split(',').filter(Boolean);
  if(!canE)return cur.length?`<div class='ocu'>${cur.map(o=>`<span class='rp-ch sm on'>${esc(o)}</span>`).join('')}</div>`:'';
  return `<div class='ocu'>${ocuAll().map(o=>`<button type='button' class='rp-ch sm ${cur.includes(o)?'on':''}' data-wkoc='${esc(w.id)}' data-oc='${esc(o)}'>${esc(o)}</button>`).join('')}</div>`}
document.addEventListener('click',async e=>{const el=e.target.closest&&e.target.closest('[data-wkoc]');if(!el||!$('#wkmod'))return;
  if(offNow())return toast(OFFMSG);const id=el.dataset.wkoc,o=el.dataset.oc,w=AT.wk.find(x=>x.id===id);if(!w)return;
  const cur=(w.ocup||'').split(',').filter(Boolean),i=cur.indexOf(o);i<0?cur.push(o):cur.splice(i,1);const nv=cur.join(',');
  return wkRun(()=>{w.ocup=nv},()=>rpc('wk_set',{nombre:id,ocup:nv}).then(r=>{RP.force=true;RP.v='';return r}))});

/* ---- barra de avance por trabajo (FT del proyecto) ---- */
/* totales por trabajo guardados aparte (se ven sin internet y aunque el usuario no tenga la pestana Reportes) */
let RSUM={ok:false,s:{}};
function rsFromRows(){const s={};RP.rows.forEach(r=>{const k=rpNk(r.trabajo),t=rpT([r]);const o=s[k]||(s[k]={n:0,p:0});o.n+=t.n;o.p+=t.p});RSUM={ok:true,s,c:RSUM.c};cput('pl:rsum',s);try{if(RP.comps&&RP.comps.length)rsComps(RP.comps)}catch(e){}}
function rsComps(c){if(Array.isArray(c)){RSUM.c=c;cput('pl:comps',c)}}
function rsRefresh(){if(view!=='tickets')return;const a=document.activeElement;if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))return;try{render()}catch(e){}}
async function rsLoad(){try{if(!RSUM.c){const cc=await cget('pl:comps');if(Array.isArray(cc))RSUM.c=cc}if(!RSUM.ok){const c=await cget('pl:rsum');if(c&&typeof c==='object'){RSUM={ok:true,s:c,c:RSUM.c};rsRefresh()}}
  if(offNow())return;if(rpOK()&&RP.ok)return;const r=await rpc('rpt_sum',{});if(r&&r.ok&&r.sums){RSUM={ok:true,s:r.sums,c:RSUM.c};cput('pl:rsum',r.sums);rsComps(r.comps);rsRefresh()}}catch(e){}}
rsLoad();
window.rpJobBar=function(j,big){const ft=rpNum(j.ft);if(!(ft>0)||!RSUM.ok)return '';const sm=RSUM.s[rpNk(j.name)]||{n:0,p:0},t={n:sm.n,p:sm.p,t:sm.n+sm.p},pc=t.t/ft*100,tot=Math.max(ft,t.t),wn=t.n/tot*100,wp=t.p/tot*100;
  const bar=h=>`<div class='jb-b' style='height:${h}px;display:flex'><i style='width:${wn}%;background:linear-gradient(90deg,var(--acc),var(--acc2));border-radius:0'></i><i style='width:${wp}%;background:#5b7088;border-radius:0'></i></div>`;
  const pct=`<b style='color:${pc>=100?'#1f9d55':'var(--acc)'}'>${pc.toFixed(pc<10?1:0)}%</b>`;
  if(big===2)return `<div class='jb' style='max-width:none;margin:2px 0 10px;display:flex;align-items:center;gap:10px'><div style='flex:1'>${bar(10)}</div><span style='font-size:13px'>${pct}</span></div>`;
  return `<div class='jb big'><div class='jb-t'><span><b>${rpFmt(t.t)}</b> / ${rpFmt(ft)} ft</span>${pct}</div>${bar(12)}<div class='jb-pl'><span class='n'>Normal ${rpFmt(t.n)}</span><span class='p'>Piedra ${rpFmt(t.p)}</span><span class='f'>Faltan ${rpFmt(Math.max(0,ft-t.t))}</span><em>ft</em></div></div>`};
(function(){const st=document.createElement('style');st.textContent=`.jb{margin-top:7px;max-width:260px}.jb.big{max-width:none;margin-top:12px}.jb-t{display:flex;justify-content:space-between;font-size:12px;color:var(--mut);margin-bottom:4px}.jb.big .jb-t{font-size:13px}.jb-t span{white-space:nowrap}.jb-b{height:8px;border-radius:99px;background:var(--line);overflow:hidden}.jb.big .jb-b{height:12px}.jc{display:flex;align-items:center;gap:10px;margin:8px 0;padding:10px 12px;border-radius:18px;background:linear-gradient(135deg,#2f2016,#573721);color:#f6cfa6;cursor:pointer;box-shadow:var(--sh);border:1px solid #3a2616;transition:transform .15s}.jc:active{transform:scale(.99)}
.jc-ic{flex:none;width:38px;height:38px;border-radius:12px;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.3)}
.jc-m{flex:1;min-width:0}.jc-t{display:flex;align-items:center;gap:8px;justify-content:space-between}.jc-t b{color:#fff;font-size:16px;line-height:1.2;word-break:break-word;min-width:0}.jc-map{color:#f0913a;vertical-align:-2px}
.jc-cat{flex:none;font-size:12px;font-weight:800;padding:2px 8px;border-radius:99px;color:var(--c);background:color-mix(in srgb,var(--c) 20%,transparent);border:1px solid color-mix(in srgb,var(--c) 45%,transparent);white-space:nowrap}
.jc-s{font-size:12px;color:#cfae88;margin-top:1px}.jc-go{flex:none;color:#f6cfa6;font-size:22px;opacity:.8}
.jc .jb{margin-top:6px;max-width:none}.jc .jb-t{color:#e3c7a4;font-size:12px;margin-bottom:3px}.jc .jb-t b{color:#fff}.jc .jb-b{background:rgba(255,255,255,.16);height:8px}.jc .jb-b i:nth-child(2){background:#7d96b3!important}
.jc .jb-pl{margin-top:5px}.jc .jb-pl .n{background:rgba(240,145,58,.28);color:#ffc58a}.jc .jb-pl .p{background:rgba(125,150,179,.28);color:#c3d3e6}.jc .jb-pl .f{background:rgba(255,255,255,.12);color:#f6e3cc}.jc .jb-pl em{color:#cfae88}
.jchips{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}
.tkbar{display:flex;gap:5px;align-items:center;margin:2px 0 10px;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}.tkbar::-webkit-scrollbar{display:none}
.tkb{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:4px;padding:7px 8px;font-size:12px;font-weight:800;border-radius:999px;border:1px solid color-mix(in srgb,var(--acc) 40%,var(--line));background:var(--card);color:var(--acc2);text-decoration:none;white-space:nowrap;box-shadow:none;line-height:1;width:auto;min-height:0}
.tkb.p{background:linear-gradient(135deg,var(--acc2),var(--acc));color:#fff;border-color:transparent;box-shadow:0 2px 7px color-mix(in srgb,var(--acc) 35%,transparent)}
.tkb.br{background:linear-gradient(135deg,#2f2016,#573721);color:#f6cfa6;border-color:#3a2616}
.jh{display:flex;align-items:center;justify-content:space-between;margin:12px 4px 4px;font-size:14px}.jh span{font-size:12px;font-weight:800;color:var(--mut);background:var(--line);padding:1px 8px;border-radius:99px}
.mleg{display:flex;flex-wrap:nowrap;gap:4px;margin:10px 0;overflow-x:auto;scrollbar-width:none}.mleg::-webkit-scrollbar{display:none}
.mchip{flex:none;color:#fff;font-size:12px;font-weight:800;padding:3px 8px;border-radius:99px;white-space:nowrap;line-height:1.3}
.dchips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.dchip{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:700;padding:4px 10px;border-radius:99px;color:var(--c);background:color-mix(in srgb,var(--c) 14%,transparent);border:1px solid color-mix(in srgb,var(--c) 38%,transparent)}.dchip i{width:7px;height:7px;border-radius:50%;background:var(--c)}
.rsp-h{display:flex;align-items:center;gap:8px;margin:12px 0 0;padding:11px 14px;border-radius:16px;background:linear-gradient(135deg,#2f2016,#573721);color:#f6cfa6;font-weight:700;font-size:14.5px;cursor:pointer}.rsp-h span{flex:1;min-width:0}.rsp-h em{font-style:normal;font-size:12px;font-weight:800;padding:2px 8px;border-radius:99px;background:rgba(214,47,39,.35);color:#ffd6d2;white-space:nowrap}.rsp-h .cv{flex:none;transition:transform .2s;color:#f0913a}.rsp-h .cv.o{transform:rotate(180deg)}
.rsp-b{margin-top:6px}
.st-row{display:flex;gap:6px;margin:12px 0}.stb svg{flex:none;width:13px;height:13px}.stb{flex:1;min-width:0;display:inline-flex;align-items:center;justify-content:center;gap:3px;padding:10px 1px;font-size:12px;font-weight:800;border-radius:12px;border:0;color:#fff;background:linear-gradient(145deg,var(--c,#6b5a4c),color-mix(in srgb,var(--c,#6b5a4c) 70%,#2f2016));box-shadow:0 2px 7px color-mix(in srgb,var(--c,#000) 30%,transparent);line-height:1;white-space:nowrap;width:auto}.stb[data-st=esperando]{color:#1a1200}.stb.cp{flex:none;width:42px;background:var(--card);color:var(--acc2);border:1px solid var(--line);box-shadow:none}.stb.cp:only-child{width:auto;padding:10px 16px}
.wk-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(100px,1fr));gap:8px;margin:10px 0}
.wk-c{position:relative;display:flex;flex-direction:column;align-items:center;gap:1px;padding:9px 4px 8px;border-radius:16px;border:1px solid #3a2616;background:linear-gradient(145deg,#2f2016,#573721);color:#f6cfa6;box-shadow:0 3px 9px rgba(47,32,22,.28);cursor:pointer;min-width:0;transition:transform .15s}.wk-c:active{transform:scale(.97)}
.wk-c i{font-style:normal;font-size:19px;font-weight:800;color:#fff;letter-spacing:.3px;line-height:1.1}.wk-c b{font-size:12px;font-weight:700;color:#f6cfa6;white-space:nowrap}.wk-c span{margin-top:4px;font-size:12px;font-weight:800;padding:1px 8px;border-radius:99px;background:rgba(240,145,58,.28);color:#ffc58a;white-space:nowrap}
.wk-nw{position:absolute;top:6px;right:7px;width:9px;height:9px;border-radius:50%;background:#d62f27;box-shadow:0 0 0 2px #573721}
.wk-h{display:flex;align-items:center;gap:10px;margin:10px 0 6px}.wk-h button{padding:7px 12px;font-size:13px;flex:none}.wk-h div{display:flex;flex-direction:column;line-height:1.2}.wk-h b{font-size:18px}.wk-h span{font-size:12.5px;color:var(--mut)}
.jb-pl{display:flex;flex-wrap:nowrap;gap:4px;margin-top:6px;align-items:center;white-space:nowrap}.jb-pl span{font-size:12px;font-weight:800;padding:2px 7px;border-radius:99px;line-height:1.3;letter-spacing:.1px}.jb-pl .n{background:color-mix(in srgb,var(--acc) 22%,transparent);color:var(--acc2)}.jb-pl .p{background:rgba(91,112,136,.22);color:#5b7088}.jb-pl .f{background:var(--line);color:var(--ink)}.jb-pl em{font-size:12px;font-style:normal;color:var(--mut)}.jb-b i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#1f9d55,#4cc482)}`;document.head.appendChild(st)})();
document.addEventListener('change',e=>{const t=e.target;if(t&&t.id==='j_co'){const j=J.find(x=>x.id===jsel);if(j)saveJob(j,{comp:t.value.replace(/\s+/g,' ').trim().slice(0,80)});return}if(!t||t.id!=='j_ft')return;const j=J.find(x=>x.id===jsel);if(!j)return;const v=t.value.replace(',','.').replace(/[^0-9.]/g,'');t.value=v;saveJob(j,{ft:v})});


/* guarda las miniaturas dentro de la app (no en la galeria) para verlas sin internet */
function rpWarm(){if(offNow())return;RP.rows.forEach(r=>r.gr.forEach(g=>(g.f||[]).forEach(id=>{if(PH[id]===undefined&&!PHQ.includes(id))PHQ.push(id)})));phPump();phPump()}

/* Trabajos: estado con botones y PDF del plano */
const _b64=f=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=()=>no(new Error('No pude leer el archivo'));r.readAsDataURL(f)});
document.addEventListener('click',async e=>{const el=e.target.closest&&e.target.closest('[data-jcat],[data-jpdf]');if(!el||view!=='tickets')return;
  const j=J.find(x=>x.id===jsel);if(!j)return;
  if(el.dataset.jcat){return saveJob(j,{cat:el.dataset.jcat})}
  if(offNow())return toast(OFFMSG);if(!j.pdf)return;if(typeof pdfEd==='function')return pdfEd(j);return pdfOld(j)});
function pdfDb(){return new Promise(ok=>{try{const r=indexedDB.open('vma_pdf',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>ok(r.result);r.onerror=()=>ok(null);r.onblocked=()=>ok(null)}catch(e){ok(null)}})}
async function pdfC(k,v){const d=await pdfDb();if(!d)return null;return new Promise(ok=>{try{const t=d.transaction('f',v===undefined?'readonly':'readwrite'),st=t.objectStore('f');
  if(v===undefined){const q=st.get(k);q.onsuccess=()=>ok(q.result||null);q.onerror=()=>ok(null)}else{st.put(v,k);t.oncomplete=()=>ok(true);t.onerror=()=>ok(null);t.onabort=()=>ok(null)}}catch(e){ok(null)}})}
/* el plano se guarda en la pagina de afuera (la que esta en el icono), que NO se borra al actualizar la app; y ademas aqui adentro */
const pdfK=k=>'pl:pdf_'+String(k).replace(/[^A-Za-z0-9_-]/g,'_');
function pdfWget(key,ms){return new Promise(ok=>{if(typeof W==='undefined'||!W||REPLAY){ok(null);return}const id=++wid;WREQ.set(id,ok);setTimeout(()=>{if(WREQ.delete(id))ok(null)},ms||30000);try{window.top.postMessage({v811:'get',k:key,id},W)}catch(e){WREQ.delete(id);ok(null)}})}
async function pdfRead(key){try{const w=await pdfWget(pdfK(key));if(w&&w.byteLength>100)return w}catch(e){}return await pdfC(key)}
async function pdfHas(key){try{if((await cget(pdfK(key)+'_ok'))==='1')return true}catch(e){}try{return (await pdfC(key+'~ok'))==='1'}catch(e){}return false}
function pdfWrite(key,buf){try{if(typeof W!=='undefined'&&W&&!REPLAY){window.top.postMessage({v811:'put',k:pdfK(key),v:buf},W);window.top.postMessage({v811:'put',k:pdfK(key)+'_ok',v:'1'},W)}}catch(e){}
  pdfC(key,buf).then(()=>pdfC(key+'~ok','1'))}
const _u8=b=>{const by=atob(b),u=new Uint8Array(by.length);for(let i=0;i<by.length;i++)u[i]=by.charCodeAt(i);return u};
async function pdfRange(id,off,len){let er=null;for(let a=0;a<3;a++){try{const r=await rpc('plan_get',{id,off,len});if(r&&r.ok)return r;er=new Error((r&&r.error)||'No se pudo abrir')}catch(x){er=x}await new Promise(o=>setTimeout(o,900))}throw er}
async function pdfOne(id,prog){const CH=1800000,f=await pdfRange(id,0,CH);if(f.size===undefined)return _u8(f.data);   /* servidor viejo: llego todo */
  const N=Math.max(1,Math.ceil(f.size/CH)),P=new Array(N);P[0]=_u8(f.data);let done=1,nx=1;prog&&prog(Math.round(done*100/N));
  const w=async()=>{while(nx<N){const i=nx++;const r=await pdfRange(id,i*CH,CH);P[i]=_u8(r.data);done++;prog&&prog(Math.round(done*100/N))}};
  await Promise.all([w(),w(),w()]);const o=new Uint8Array(f.size);let k=0;P.forEach(u=>{o.set(u,k);k+=u.length});return o}
const PDFQ={};
function pdfBytes(ids,prog){const key=String(ids||'');let q=PDFQ[key];
  if(!q){q=PDFQ[key]={subs:[],last:0,p:null};q.p=(async()=>{try{const c=await pdfRead(key);if(c&&c.byteLength>100)return new Uint8Array(c.slice(0));
    const L=key.split(',').filter(Boolean),P=[];let n=0;const say=p=>{q.last=p;q.subs.forEach(f=>{try{f(p)}catch(e){}})};
    for(let i=0;i<L.length;i++){const u=await pdfOne(L[i],p=>say(Math.round((i*100+p)/L.length)));P.push(u);n+=u.length}
    let o;if(P.length===1)o=P[0];else{o=new Uint8Array(n);let k=0;P.forEach(u=>{o.set(u,k);k+=u.length})}
    pdfWrite(key,o.slice().buffer);return o}finally{delete PDFQ[key]}})()}
  if(prog){q.subs.push(prog);try{prog(q.last)}catch(e){}}
  return q.p.then(u=>u.slice())}
function pdfPre(){try{if(typeof peLib==='function'&&!window.__pdfjs)peLib().catch(()=>{});const j=J.find(x=>x.id===jsel);if(j&&j.pdf&&!offNow())pdfHas(String(j.pdf)).then(c=>{if(!c)pdfBytes(j.pdf).catch(()=>{})})}catch(e){}}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.jc'))setTimeout(pdfPre,700)});
/* baja en segundo plano los planos de todos los trabajos (uno a la vez) para que abran al instante */
let _pdfBg=false;setInterval(async()=>{if(_pdfBg||offNow()||document.hidden||typeof J==='undefined'||!Array.isArray(J))return;_pdfBg=true;
  try{for(const j of J){if(!j.pdf||offNow())continue;if(await pdfHas(String(j.pdf)))continue;if(PDFQ[String(j.pdf)])continue;try{await pdfBytes(j.pdf)}catch(e){}}}catch(e){}_pdfBg=false},15000);
async function pdfOld(j){toast('Abriendo PDF...');
  try{const u=await pdfBytes(j.pdf);const url=URL.createObjectURL(new Blob([u],{type:'application/pdf'}));
    const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.download=j.pdfn||'plano.pdf';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)}
  catch(x){toast(emsg(x))}}
const PDFUP={j:'',txt:'',err:''};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-jpdel]');if(!b)return;e.preventDefault();e.stopPropagation();const j=J.find(x=>x.id===b.dataset.jpdel);if(!j)return;if(offNow())return toast(OFFMSG);
  confirmDel('Se quitar\u00e1 el PDF de este trabajo (el archivo sigue en tu Drive). Las marcas guardadas tambi\u00e9n dejar\u00e1n de verse.',async()=>{try{await saveJob(j,{pdf:'',pdfn:''});toast('PDF quitado');try{render()}catch(x){}}catch(x){toast(emsg(x))}})},true);
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('#j_lnk_b');if(!b)return;const j=J.find(x=>x.id===(b.dataset.pj||jsel)),inp=document.getElementById('j_lnk');if(!j||!inp)return;
  const v=(inp.value||'').trim(),m=v.match(/\/d\/([A-Za-z0-9_-]{15,})/)||v.match(/[?&]id=([A-Za-z0-9_-]{15,})/);
  if(!m)return toast('Pega el enlace completo del archivo en Drive');if(offNow())return toast(OFFMSG);
  b.disabled=true;const t0=b.textContent;b.textContent='Revisando\u2026';
  try{const r=await rpc('plan_chk',{id:m[1]});if(!r.ok)throw new Error(r.error||'No pude abrir ese archivo');
    if(r.mime&&r.mime!=='application/pdf')throw new Error('Ese archivo no es un PDF');
    await saveJob(j,{pdf:m[1],pdfn:r.name||'plano.pdf'});toast('PDF guardado \u2713');try{render()}catch(x){}}
  catch(x){PDFUP.err=emsg(x);pdfUpUI();toast(emsg(x))}
  b.disabled=false;b.textContent=t0});
function pdfUpUI(){const t=document.getElementById('j_pdf_t'),l=document.getElementById('j_pdf_l'),e=document.getElementById('j_pdf_e');
  if(t&&PDFUP.txt)t.textContent=PDFUP.txt;if(l)l.style.opacity=PDFUP.txt?'.7':'';
  if(e){e.textContent=PDFUP.err;e.style.display=PDFUP.err?'block':'none'}}
document.addEventListener('change',async e=>{const t=e.target;if(!t||t.id!=='j_pdf'||!t.files||!t.files[0])return;const f=t.files[0],j=J.find(x=>x.id===(t.dataset.pj||jsel));t.value='';if(!j)return;
  if(PDFUP.txt)return;
  if(offNow())return toast(OFFMSG);if(f.type!=='application/pdf'&&!/\.pdf$/i.test(f.name))return toast('Escoge un archivo PDF');
  const CH=1500000,N=Math.max(1,Math.ceil(f.size/CH)),ids=[];PDFUP.j=j.id;PDFUP.err='';
  try{
    // 1) subida directa a Drive (rapida, sin partes); si falla, se usa la subida por partes
    let fid=null;try{PDFUP.txt='Subiendo 0%';pdfUpUI();
      const ini=await rpc('plan_init',{name:f.name,mime:'application/pdf',origin:location.origin});if(!ini||!ini.ok||!ini.url)throw new Error((ini&&ini.error)||'sin sesion');
      fid=await new Promise((ok,no)=>{const x=new XMLHttpRequest();x.open('PUT',ini.url);x.setRequestHeader('Content-Type','application/pdf');
        x.upload.onprogress=ev=>{if(ev.lengthComputable){PDFUP.txt='Subiendo '+Math.round(ev.loaded*100/ev.total)+'%';pdfUpUI()}};
        x.onload=()=>{try{const o=JSON.parse(x.responseText);if(x.status<300&&o.id)ok(o.id);else no(new Error('Drive '+x.status))}catch(e){no(new Error('respuesta rara'))}};
        x.onerror=()=>no(new Error('red'));x.ontimeout=()=>no(new Error('tiempo'));x.send(f)});
      }
    catch(x){fid=null;console.warn('directa fallo',x)}
    if(fid){PDFUP.txt='Guardando\u2026';pdfUpUI();await saveJob(j,{pdf:fid,pdfn:f.name});PDFUP.txt='';PDFUP.err='';toast('PDF guardado \u2713');try{render()}catch(x){}return}
    for(let i=0;i<N;i++){PDFUP.txt='Subiendo '+(i+1)+'/'+N+'…';pdfUpUI();
      const data=await _b64(f.slice(i*CH,Math.min(f.size,(i+1)*CH)));let r=null,er=null;
      for(let a=0;a<3&&!(r&&r.ok);a++){try{r=await rpc('plan_up',{name:(N>1?'p'+(i+1)+'_':'')+f.name,mime:'application/pdf',data});if(!r||!r.ok)er=new Error((r&&r.error)||'No se pudo subir')}catch(x){er=x;r=null}if(!(r&&r.ok))await new Promise(o=>setTimeout(o,1200))}
      if(!(r&&r.ok))throw er||new Error('No se pudo subir');ids.push(r.id)}
    PDFUP.txt='Guardando…';pdfUpUI();
    await saveJob(j,{pdf:ids.join(','),pdfn:f.name});PDFUP.txt='';PDFUP.err='';toast('PDF guardado ✓');
    try{render()}catch(x){}
  }catch(x){PDFUP.txt='';PDFUP.err='No se pudo subir el PDF: '+emsg(x);pdfUpUI();toast('No se pudo subir el PDF')}
  PDFUP.txt='';pdfUpUI()});

/* ---- al tocar una pestaña: vuelve a su pantalla inicial ---- */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('nav button');if(!b)return;const v=b.dataset.v;
  try{
    sel=null;adding=false;njob=false;delArm=false;delJ=false;const sh=document.getElementById('sheet');if(sh)sh.innerHTML='';
    if(v==='tickets')jsel=null;
    else if(v==='asis'){AV.sel=new Set();AV.f='';AV.wk='cur';AV.t={};AV.open=new Set()}
    else if(v==='rep'){RF.open=false;RF.edit=null;RF.eInit='';RS.day='';RS.wk=''}
    else if(v==='repo'){RPS.open=false;RPS.f=null;RPS.edit=null;RPS.day='';RPS.wk=''}
    const m=document.getElementById('main');if(m)delete m.dataset.v;window.scrollTo(0,0);
  }catch(_){}},true);

/* ---- quien esta conectado (ping cada minuto; el admin lo ve en el Menu > Conectados) ---- */
const VN={tickets:'Trabajos',alltk:'Tickets',mapa:'Mapa',asis:'Panel Admin',rep:'Asistencia',repo:'Reportes'};
function pingNow(){if(!ME||!ME.correo||offNow()||document.hidden)return;rpc('ping',{v:view}).catch(()=>{})}
setInterval(pingNow,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)pingNow()});
{const _a2=arrancar;arrancar=async function(){const r=await _a2.apply(this,arguments);pingNow();return r}}
const PR={d:null,t:null};
function prHtml(){const d=PR.d;if(!d)return `<p class='mut'>Cargando...</p>`;const now=d.now,ago=ms=>{const m=Math.round(ms/60000);return m<1?'justo ahora':m<60?'hace '+m+' min':m<1440?'hace '+Math.round(m/60)+' h':'hace '+Math.round(m/1440)+' d'};
  const L=d.users.map(u=>({...u,on:u.t&&now-u.t<150000})).sort((a,b)=>(b.on-a.on)||(b.t-a.t)||a.nombre.localeCompare(b.nombre,'es'));
  const n=L.filter(u=>u.on).length;
  return `<p class='mut' style='margin:0 0 8px'>${n} en línea ahora${PR.off?' · <b>sin conexión: datos guardados</b>':''}</p>`+L.map(u=>`<div class='pr-it'><i class='pr-dot ${u.on?'on':''}'></i><div style='flex:1;min-width:0'><b>${esc(u.nombre)}</b><div class='mut' style='font-size:12px'>${esc(ROLN[u.rol]||u.rol||'')}${u.on&&u.v?' · viendo '+esc(VN[u.v]||u.v):''}</div></div><span class='pr-st ${u.on?'on':''}'>${u.on?'Online':'Offline'}<small>${u.on?'':(u.t?ago(now-u.t):'nunca')}</small></span></div>`).join('')}
function prPaint(){const m=$('#onmod');if(m){const b=m.querySelector('.pr-b');if(b)b.innerHTML=prHtml()}}
async function prLoad(){try{if(offNow()){PR.off=true;if(!PR.d){const c=await cget('pl:pres');if(c)PR.d={...c,now:Date.now()-0}}prPaint();return}PR.off=false;const r=await rpc('pres_list',{});if(r.ok){PR.d=r;cput('pl:pres',r)}}catch(e){PR.off=true;if(!PR.d){try{const c=await cget('pl:pres');if(c)PR.d=c}catch(_){}}}prPaint()}
function prClose(){clearInterval(PR.t);const m=$('#onmod');if(m)m.remove()}
{const _d=drawer;drawer=function(open){_d.apply(this,arguments);if(!open||!ME||ME.rol!=='admin'||ME.abierto)return;const us=$('#drw_us');if(!us||$('#drw_on'))return;const b=document.createElement('button');b.id='drw_on';b.className='dr-it';b.innerHTML=`<svg width='22' height='22' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0'/><circle cx='12' cy='19.5' r='1' fill='currentColor'/></svg><span>Conectados</span><i>›</i>`;us.parentNode.insertBefore(b,us)}}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#drw_on,#on_x');if(!t)return;
  if(t.id==='on_x')return prClose();
  const dr=$('#drw');if(dr)dr.remove();prClose();const d=document.createElement('div');d.id='onmod';d.className='sheet';d.style.zIndex=45;d.innerHTML=`<div><div class='row'><b style='font-size:20px'>Conectados</b><button id='on_x'>Cerrar</button></div><div class='pr-b' style='margin-top:8px'></div></div>`;document.body.appendChild(d);prPaint();prLoad();PR.t=setInterval(prLoad,15000)});
(function(){const st=document.createElement('style');st.textContent=`.pr-it{display:flex;align-items:center;gap:12px;padding:10px 12px;margin:6px 0;border-radius:14px;background:var(--card);border:1px solid var(--line)}.pr-dot{flex:none;width:12px;height:12px;border-radius:50%;background:#d62f27;box-shadow:0 0 0 3px rgba(214,47,39,.18)}.pr-dot.on{background:#1f9d55;box-shadow:0 0 0 3px rgba(31,157,85,.25),0 0 10px #1f9d55;animation:prp 2s infinite}@keyframes prp{50%{box-shadow:0 0 0 6px rgba(31,157,85,.12),0 0 14px #1f9d55}}.pr-st{flex:none;text-align:right;font-size:12px;font-weight:800;color:#d62f27}.pr-st.on{color:#1f9d55}.pr-st small{display:block;font-size:12px;font-weight:600;color:var(--mut)}`;document.head.appendChild(st)})();

/* ---- desplegable de companias (funciona en iPhone y Android) ---- */
(function(){const st=document.createElement('style');st.textContent=`.cbw{position:relative;width:190px;max-width:100%}.cbw input{width:100%}.cbl{display:none;position:absolute;left:0;right:0;top:100%;z-index:30;margin-top:4px;max-height:190px;overflow:auto;background:var(--card);border:1px solid var(--line);border-radius:12px;box-shadow:var(--sh)}.cbl.on{display:block}.cbo{padding:10px 12px;font-size:15px;border-bottom:1px solid var(--line);cursor:pointer}.cbo:last-child{border:0}.cbo.nw{color:var(--acc2);font-weight:700}
.rp-pl{white-space:nowrap}.rp-day .rp-pills,.rp-top .rp-pills,.jb-pl{flex-wrap:nowrap;overflow:hidden}.rp-day .rp-pl{font-size:clamp(9.5px,2.9vw,11px);padding:2px 7px}.jb-pl span{font-size:clamp(9.5px,2.8vw,10.5px)}.rp-dm{min-width:0}`;document.head.appendChild(st)})();
function cbFill(inp){const l=inp.parentNode.querySelector('.cbl');if(!l)return;const q=inp.value.trim().toLowerCase(),all=coList(),m=all.filter(x=>!q||x.toLowerCase().includes(q));
  l.innerHTML=m.map(x=>`<div class='cbo' data-cbv='${esc(x)}'>${esc(x)}</div>`).join('')+(q&&!all.some(x=>x.toLowerCase()===q)?`<div class='cbo nw' data-cbv='${esc(inp.value.trim())}'>+ Agregar “${esc(inp.value.trim())}”</div>`:'');
  l.classList.toggle('on',!!l.innerHTML)}
document.addEventListener('focusin',e=>{if(e.target&&e.target.matches&&e.target.matches('[data-cb]'))cbFill(e.target)});
document.addEventListener('input',e=>{if(e.target&&e.target.matches&&e.target.matches('[data-cb]'))cbFill(e.target)});
document.addEventListener('focusout',e=>{if(e.target&&e.target.matches&&e.target.matches('[data-cb]')){const l=e.target.parentNode.querySelector('.cbl');setTimeout(()=>{if(l)l.classList.remove('on')},180)}});
document.addEventListener('pointerdown',e=>{const o=e.target.closest&&e.target.closest('.cbo');if(!o)return;e.preventDefault();const inp=o.closest('.cbw').querySelector('input');inp.value=o.dataset.cbv;o.parentNode.classList.remove('on');inp.dispatchEvent(new Event('change',{bubbles:true}));inp.blur()},true);

/* ---- avisos push al celular (ntfy) ---- */
async function ntOpen(test){const m=$('#ntmod');const b=m&&m.querySelector('.nt-b');if(!b)return;
  if(offNow()){b.innerHTML=`<p class='mut'>Necesitas internet para ver o activar los avisos.</p>`;return}
  try{const r=await rpc('ntfy_info',test?{test:1}:{});if(!r.ok)throw new Error(r.error||'Error');
    b.innerHTML=`<ol class='nt-ol'><li>Instala gratis la app <b>ntfy</b> (App Store o Google Play).</li><li>Ábrela, toca <b>+</b> y escribe este tema:<div class='nt-t'><code id='nt_c'>${esc(r.topic)}</code><button id='nt_cp' class='tkb'>Copiar</button></div></li><li>Acepta las notificaciones. Listo: cada reporte nuevo te llega al celular; al tocarlo se abre la app.</li></ol><p class='mut'>Cada persona de oficina que quiera el aviso hace estos 3 pasos en su celular.</p><button id='nt_test' class='tkb p' style='margin-top:6px'>Enviar prueba</button>${test?`<p style='color:var(--ok);font-weight:700;margin-top:8px'>${r.enviado?'Prueba enviada ✓':'No se envió'}</p>`:''}`}
  catch(e){b.innerHTML=`<p class='red'>${esc(emsg(e))}</p>`}}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#drw_nt,#nt_x,#nt_test,#nt_cp');if(!t)return;
  if(t.id==='nt_x'){const m=$('#ntmod');if(m)m.remove();return}
  if(t.id==='nt_test')return ntOpen(true);
  if(t.id==='nt_cp'){const c=$('#nt_c');if(c&&navigator.clipboard)navigator.clipboard.writeText(c.textContent).then(()=>toast('Tema copiado')).catch(()=>{});return}
  const dr=$('#drw');if(dr)dr.remove();const d=document.createElement('div');d.id='ntmod';d.className='sheet';d.style.zIndex=45;d.innerHTML=`<div><div class='row'><b style='font-size:20px'>Avisos al celular</b><button id='nt_x'>Cerrar</button></div><div class='nt-b' style='margin-top:8px'><p class='mut'>Cargando...</p></div></div>`;document.body.appendChild(d);ntOpen(false)});
(function(){const st=document.createElement('style');st.textContent=`.nt-ol{padding-left:20px;margin:6px 0;line-height:1.45}.nt-ol li{margin:8px 0}.nt-t{display:flex;align-items:center;gap:8px;margin-top:6px}.nt-t code{flex:1;min-width:0;padding:8px 10px;border-radius:10px;background:var(--card);border:1px solid var(--line);font-size:14px;word-break:break-all}`;document.head.appendChild(st)})();

/* ---- aviso de reportes nuevos: "Nuevo" hasta que oficina/admin lo abra (se guarda en la hoja, lo ven todos) ---- */
const RN={last:null,CUT:'2026-11-22T15:00:00Z'};
const rnOff=()=>!!ME&&(ME.rol==='admin'||ME.rol==='editor');
const rnMod=r=>!!r.modificado&&!!r.creado&&String(r.modificado)!==String(r.creado);
const RSN=(()=>{try{return JSON.parse(localStorage.getItem('vma_rnseen')||'{}')||{}}catch(e){return {}}})();
function rnIsSeen(t,id,s){return !!RSN[t+'|'+id+'|'+s]}
function rnMark(t,id,s){RSN[t+'|'+id+'|'+s]=Date.now();const k=Object.keys(RSN);if(k.length>500)k.sort((a,b)=>RSN[a]-RSN[b]).slice(0,k.length-400).forEach(x=>delete RSN[x]);try{localStorage.setItem('vma_rnseen',JSON.stringify(RSN))}catch(e){}try{cput('pl:rnseen',RSN)}catch(e){}}
setTimeout(async()=>{try{const c=await cget('pl:rnseen');if(c&&typeof c==='object'){let n=0;Object.keys(c).forEach(k=>{if(!RSN[k]){RSN[k]=c[k];n++}});if(n){rnBar();rnBadge();rnUpdate&&rnUpdate()}}}catch(e){}},300);
const rnMine=w=>{const a=String(w||'').trim().toLowerCase();return !!a&&!!ME&&(a===String(ME.nombre||'').trim().toLowerCase()||a===String(ME.correo||'').trim().toLowerCase())};
const rnStamp=r=>rnMod(r)?String(r.modificado):String(r.creado||'');
const rnNm=x=>{const k=String(x||'').trim().toLowerCase();const n=ME&&ME.nm&&ME.nm[k];return n||(k.includes('@')?k.split('@')[0]:String(x||''))};
const rnWho=r=>rnMod(r)?(r.mod_por||''):(r.creado_por||r.responsable||'');
const rnDay=f=>{const p=String(f||'').split('-');return p.length===3&&MESL[+p[1]-1]?(+p[2])+' '+MESL[+p[1]-1].slice(0,3).toLowerCase():''};
const rnP=r=>{const s=rnStamp(r);return s>=RN.CUT&&!rnIsSeen('rep',r.id,s)&&r.visto!=='A'};
const rnBl=()=>rnOff()?' bl':'';
const rnTag=r=>rnP(r)?(rnMod(r)?`<span class='rp-new mod${rnBl()}'>Modificaci\u00f3n</span>`:`<span class='rp-new${rnBl()}'>Nuevo</span>`):'';
function rnBadge(){const set=(v,c)=>{const b=document.querySelector("nav button[data-v="+v+"]");if(!b)return;let n=b.querySelector('.nb');if(!c){if(n)n.remove();return}if(!n){n=document.createElement('b');n.className='nb';b.appendChild(n)}n.textContent=c>9?'9+':c};
  set('repo',rnOff()&&RP.ok?RP.rows.filter(rnP).length:0);set('rep',rnOff()&&AT.ok?atReports().filter(aP).length:0)}
function rnUpdate(){if(!RP.ok)return;const nw=RP.rows.filter(rnP);
  RN.last=nw.length;rnBadge();rnBar()}
const rnKey=x=>(x.k||'')+x.t+'|'+x.id+'|'+x.s;
function rnItems(){const o=[];if(!rnOff()||offNow())return o;
  const dpj=v=>{try{return JSON.parse(v)||{}}catch(e){return {}}};
  if(RP.ok)RP.rows.filter(r=>r.del_pide).forEach(r=>{const d=dpj(r.del_pide);o.push({t:'rep',k:'del',id:r.id,s:String(d.cuando||'0'),a:r.trabajo||'',b:r.compania||'',f:r.fecha,w:d.por||''})});
  if(AT.ok)atReports().filter(g=>g.dp).forEach(g=>{const d=dpj(g.dp);o.push({t:'as',k:'del',id:g.rid,s:String(d.cuando||'0'),a:(g.tipo==='salida'?'Salida ':'Entrada ')+g.hora,b:'',f:g.fecha,w:d.por||''})});
  if(RP.ok)RP.rows.filter(rnP).forEach(r=>o.push({t:'rep',id:r.id,m:rnMod(r),s:rnStamp(r),a:r.trabajo||'',b:r.compania||'',f:r.fecha,w:rnNm(rnWho(r))}));
  if(AT.ok)atReports().filter(aP).forEach(g=>o.push({t:'as',id:g.rid,m:aMod(g),s:String(g.mod||g.at),a:(g.tipo==='salida'?'Salida ':'Entrada ')+g.hora,b:'',f:g.fecha,w:rnNm(g.mod?(g.modp||''):(g.rep||''))}));
  return o.sort((x,y)=>(y.k==='del')-(x.k==='del')||y.s.localeCompare(x.s))}
const RB={dis:new Set(),cur:null};
function rnBar(){let b=document.getElementById('rnbar');const L=rnItems().filter(x=>!RB.dis.has(rnKey(x)));
  if(!L.length){if(b)b.remove();RB.cur=null;return}
  const x=L[0];RB.cur=x;if(!b){b=document.createElement('div');b.id='rnbar';document.body.appendChild(b)}
  const h=document.querySelector('header'),top=h?Math.round(h.getBoundingClientRect().bottom)+6:64;b.style.top=top+'px';
  const html=x.k==='del'?`<div class='rnb-i' data-rngo='1'><span class='rnb-d mod'></span><div class='rnb-t'><b>Permiso para borrar \u00b7 ${x.t==='rep'?'Reporte':'Asistencia'}</b><span>${esc(x.a)}${x.b?' \u00b7 '+esc(x.b):''}</span><span class='rnb-w'>${esc(rnDay(x.f))}${x.w?(rnDay(x.f)?' \u00b7 ':'')+'Lo pide '+esc(x.w):''}</span></div>${L.length>1?`<em>+${L.length-1}</em>`:''}<span class='rnb-bt'><button class='rnb-ok' data-rnok='1'>Permitir</button><button class='rnb-no' data-rnno='1'>Cancelar</button></span></div><button class='rnb-x' data-rnx='1' aria-label='Cerrar'>\u2715</button>`:`<div class='rnb-i' data-rngo='1'><span class='rnb-d ${x.m?'mod':''}'></span><div class='rnb-t'><b>${x.m?'Modificaci\u00f3n':'Nuevo'} \u00b7 ${x.t==='rep'?'Reporte':'Asistencia'}</b><span>${esc(x.a)}${x.b?' \u00b7 '+esc(x.b):''}</span><span class='rnb-w'>${esc(rnDay(x.f))}${x.w?(rnDay(x.f)?' \u00b7 ':'')+(x.m?'Modific\u00f3 ':'Por ')+esc(x.w):''}</span></div>${L.length>1?`<em>+${L.length-1}</em>`:''}<i>Ver</i></div><button class='rnb-x' data-rnx='1' aria-label='Cerrar'>\u2715</button>`;
  if(b.dataset.h!==html){b.dataset.h=html;b.innerHTML=html}}
function rnGo(x){if(!x)return;const nav=t=>document.querySelector('nav button[data-v='+t+']');
  if(x.t==='rep'){RPS.open=false;RPS.f=null;const b=nav('repo');if(b)b.click();setTimeout(()=>{view='repo';RPS.wk=monOf(x.f);RPS.day=x.f;RPS.jf='';RPS.cl.delete(x.id);RPS.rid=x.id;rnOpened(x.id);rp(true);setTimeout(()=>{const e=document.querySelector('[data-rpt="'+x.id+'"]');if(e)e.scrollIntoView({block:'start'});window.scrollBy(0,-125)},80)},120)}
  else{RF.open=false;RF.edit=null;const b=nav('rep');if(b)b.click();setTimeout(()=>{view='rep';RS.wk=monOf(x.f);RS.day=x.f;RS.cl.delete(x.id);RS.ox.add(x.id);rnOpenedA(x.id);rr(true);setTimeout(()=>{const e=document.querySelector('[data-ra="'+x.id+'"]');if(e)e.scrollIntoView({block:'start'});window.scrollBy(0,-125)},80)},120)}}
function rnOpenedA(rid){const g=atReports().find(x=>x.rid===rid);if(!g)return;const st=String(g.mod||g.at||'');if(rnIsSeen('as',rid,st))return;rnMark('as',rid,st);rnBar();rnBadge()}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#rnbar');if(!t)return;e.stopPropagation();if(e.target.closest('[data-rnno]')){const x=RB.cur;if(x&&x.k==='del')rnDelNo(x);return}if(e.target.closest('[data-rnok]')){const x=RB.cur;if(x&&x.k==='del')rnDelOk(x);return}if(e.target.closest('[data-rnx]')){rnItems().forEach(x=>RB.dis.add(rnKey(x)));return rnBar()}if(e.target.closest('[data-rngo]'))rnGo(RB.cur)},true);
setInterval(()=>{if(ME){rnBadge();rnBar()}},3000);
function rnOpened(id){const r=RP.rows.find(x=>x.id===id);if(!r)return;const st=rnStamp(r);if(rnIsSeen('rep',id,st))return;rnMark('rep',id,st);rnUpdate()}
setInterval(()=>{if(rpOK()&&!offNow()&&!document.hidden&&view!=='repo'&&!RPS.open)rpLoad(false)},45000);
(function(){const st=document.createElement('style');st.textContent=`nav button{position:relative}nav .nb{position:absolute;top:4px;left:calc(50% + 6px);min-width:16px;height:16px;padding:0 4px;border-radius:99px;background:#d62f27;color:#fff;font-size:11px;font-weight:800;line-height:16px;text-align:center;box-shadow:0 0 0 2px var(--card);animation:rnblink 5s infinite}.rp-new{display:inline-block;margin-left:6px;font-size:12px;font-weight:800;padding:1px 7px;border-radius:99px;background:#d62f27;color:#fff;vertical-align:2px}.rp-new.bl{animation:rnblink 5s infinite}.rp-new.mod{background:#e8680f}@keyframes prp2{50%{opacity:.55}}@keyframes rnblink{0%{opacity:1}4%{opacity:.2}8%{opacity:1}12%{opacity:.2}16%,100%{opacity:1}}
#rnbar{position:fixed;left:10px;right:10px;z-index:60;display:flex;align-items:stretch;border-radius:16px;background:radial-gradient(120% 140% at 100% 0%,rgba(240,145,58,.4),transparent 55%),linear-gradient(135deg,#24160e,#4b2d1a 60%,#6b4024);color:#f6cfa6;box-shadow:0 8px 22px rgba(47,32,22,.45);border:1px solid #6b4024;animation:rnin .28s ease-out,rnblink 5s 1.2s infinite;max-width:560px;margin:0 auto}
@keyframes rnin{from{transform:translateY(-14px);opacity:0}}
.rnb-i{flex:1;min-width:0;display:flex;align-items:center;gap:10px;padding:10px 6px 10px 12px;cursor:pointer}
.rnb-d{flex:none;width:10px;height:10px;border-radius:50%;background:#ff5a4f;box-shadow:0 0 0 4px rgba(255,90,79,.28);animation:rnblink 5s infinite}.rnb-d.mod{background:#ff9a3d;box-shadow:0 0 0 4px rgba(255,154,61,.3)}
.rnb-t{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.25}.rnb-t b{font-size:13.5px;color:#fff}.rnb-t .rnb-w{opacity:.8;font-size:12px}.rnb-t span{font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rnb-i em{font-style:normal;font-size:12px;font-weight:800;background:rgba(255,255,255,.16);border-radius:99px;padding:1px 7px;color:#fff}.rnb-i i{font-style:normal;font-size:12px;font-weight:800;color:#24160e;background:#f6cfa6;border-radius:99px;padding:4px 11px}
.rnb-x{flex:none;border:0;background:none;color:#f6cfa6;font-size:15px;padding:0 13px;box-shadow:none;min-width:0}
.rp-cnt{display:flex;flex-direction:column;align-items:flex-end;line-height:1.25}.rp-cnt small{font-size:12px;font-weight:700;opacity:.75}
.rp-mdf{display:inline-block;vertical-align:middle;margin-left:7px;padding:1px 7px;border-radius:99px;background:#ffd23f;color:#5a4300;font-size:11px;font-weight:800;letter-spacing:.2px}
.chg{margin:12px 0 4px;padding:9px 11px;border-radius:12px;background:color-mix(in srgb,#e8680f 11%,var(--card));border:1px solid color-mix(in srgb,#e8680f 45%,transparent)}
.chg-h{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;margin-bottom:6px}.chg-h b{font-size:14px;color:#c4560a}.chg-h i{font-style:normal;font-size:12px;color:var(--mut,#8a7766)}
.chg-r{display:flex;flex-wrap:wrap;align-items:baseline;gap:5px;padding:5px 0;border-top:1px dashed color-mix(in srgb,#e8680f 30%,transparent);font-size:13px}.chg-r:first-of-type{border-top:0}
.chg-r span{font-weight:800;width:100%}.chg-r u{color:#9a8a7b;text-decoration:line-through;word-break:break-word}.chg-r em{font-style:normal;color:#e8680f;font-weight:800}.chg-r b{color:#1f9d55;word-break:break-word}
.wk-c,.rp-dt,.as-hd,.rsp-h,.rp-top{background:radial-gradient(130% 120% at 100% 0%,rgba(240,145,58,.34),transparent 58%),linear-gradient(135deg,#24160e 0%,#4b2d1a 55%,#6b4024 100%)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.12),0 3px 10px rgba(47,32,22,.28)}
.rp-card .rp-top{box-shadow:inset 0 1px 0 rgba(255,255,255,.12)}
`;document.head.appendChild(st)})();

/* ---- "procesado" (oficina/admin) y borrado protegido ---- */
const PRC={t:{},man:new Set()};
const rnPro=()=>!!ME&&ME.rol==='editor';
const procBtn=(t,id,on)=>rnPro()?`<button class='rp-ck${on?' on':''}' data-proc='${t}|${esc(id)}' aria-label='Procesado' title='Procesado'><svg viewBox='0 0 24 24' width='16' height='16' fill='none' stroke='currentColor' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12.5l4.5 4.5L19 7.5'/></svg></button>`:'';
function procOn(t,id){if(t==='rep'){const r=RP.rows.find(x=>x.id===id);return !!(r&&r.procesado)}const g=atReports().find(x=>x.rid===id);return !!(g&&g.proc)}
function procLocal(t,id,v){try{PRC.t&&0}catch(e){}if(t==='rep'){const r=RP.rows.find(x=>x.id===id);if(r){r.procesado=v;if(!v)r.del_pide=''}}else AT.as.forEach(r=>{if(ridOf(r)===id){r.proc=v;if(!v)r.dp=''}});
  document.querySelectorAll('[data-proc]').forEach(b=>{if(b.dataset.proc===t+'|'+id)b.classList.toggle('on',!!v)})}
async function procSet(t,id,on){const was=procOn(t,id);procLocal(t,id,on?new Date().toISOString():'');
  try{const r=await rpc('proc_set',{t,id,on:on?1:0});if(!r||!r.ok)throw new Error((r&&r.error)||'No se pudo')}catch(e){procLocal(t,id,was?new Date().toISOString():'');toast('No se pudo marcar: '+emsg(e))}}
async function rnDelNo(x){RB.dis.add(rnKey(x));
  if(x.t==='rep'){const r=RP.rows.find(y=>y.id===x.id);if(r)r.del_pide=''}else AT.as.forEach(r=>{if(ridOf(r)===x.id)r.dp=''});rnBar();rnBadge();
  try{const r=await rpc('del_no',{t:x.t,id:x.id});if(!r||!r.ok)throw new Error((r&&r.error)||'No se pudo')}catch(e){RB.dis.delete(rnKey(x));toast('No se pudo cancelar: '+emsg(e));return}
  toast('Pedido rechazado')}
async function rnDelOk(x){RB.dis.add(rnKey(x));rnBar();toast('Borrando…');
  try{const r=await rpc('del_ok',{t:x.t,id:x.id});if(!r||!r.ok)throw new Error((r&&r.error)||'No se pudo borrar');toast('Reporte borrado')}catch(e){toast(emsg(e))}
  if(x.t==='rep'){RP.v='';RP.force=true;try{await rpLoad(true)}catch(e){}if(view==='repo')rp(true)}else{AT.v='';AT.force=true;try{await attLoad(true)}catch(e){}if(view==='rep')rr(true)}rnBar();rnBadge()}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-proc]');if(!b)return;e.stopPropagation();e.preventDefault();
  const i=b.dataset.proc.indexOf('|'),t=b.dataset.proc.slice(0,i),id=b.dataset.proc.slice(i+1);PRC.man.add(t+'|'+id);procSet(t,id,!procOn(t,id))},true);
setInterval(()=>{if(!ME||!rnPro()||offNow()||document.hidden)return;const now=Date.now(),op=new Set();
  if(view==='repo'&&RPS.rid&&!RPS.open)op.add('rep|'+RPS.rid);
  if(view==='rep'&&RS.day&&RS.ox&&RS.ox.size)op.add('as|'+[...RS.ox].pop());   // solo la ultima abierta cuenta como "viendo"; al abrir otra, la anterior queda procesada
  Object.keys(PRC.t).forEach(k=>{if(!op.has(k)){const man=PRC.man.has(k);delete PRC.t[k];PRC.man.delete(k);if(!man){const i=k.indexOf('|'),t=k.slice(0,i),id=k.slice(i+1);if(!procOn(t,id)&&(t==='rep'?RP.rows.some(x=>x.id===id):atReports().some(x=>x.rid===id)))procSet(t,id,true)}}});
  op.forEach(k=>{if(!PRC.t[k])PRC.t[k]=now})},250);
(function(){const st=document.createElement('style');st.textContent=`.rp-ck{flex:none;width:30px;height:30px;padding:0;margin-right:6px;border-radius:99px;display:inline-flex;align-items:center;justify-content:center;background:rgba(255,255,255,.1);border:1.5px solid rgba(246,207,166,.55);color:transparent;box-shadow:none;cursor:pointer}.rp-ck.on{background:#1f9d55;border-color:#1f9d55;color:#fff}.rnb-bt{display:flex;flex-direction:column;gap:5px;align-self:center;margin:6px 8px 6px 4px}.rnb-bt .rnb-ok{margin:0}.rnb-no{padding:7px 14px;border-radius:11px;border:1.5px solid rgba(214,47,39,.7);background:transparent;color:#d62f27;font-weight:800;font-size:13px;white-space:nowrap}.rnb-ok{align-self:center;margin:6px 8px 6px 4px;padding:8px 14px;border-radius:11px;border:0;background:linear-gradient(135deg,#f0913a,#e8680f);color:#fff;font-weight:800;font-size:14px;white-space:nowrap}`;document.head.appendChild(st)})();
// avisos: con las tarjetas abiertas por defecto, ver el dia = haber visto sus reportes (solo Admin/Oficina)
setInterval(()=>{if(!ME||!rnOff()||document.hidden)return;
  if(view==='repo'&&RPS.day&&!RPS.open&&RP.ok)RP.rows.forEach(r=>{if(r.fecha===RPS.day&&!RPS.cl.has(r.id))rnOpened(r.id)});
  if(view==='rep'&&RS.day&&AT.ok)atReports().forEach(g=>{if(g.fecha===RS.day&&!RS.cl.has(g.rid))rnOpenedA(g.rid)})},400);

/* ===== Borradores sin internet: Reportes (nuevo) y Asistencia (nueva) ===== */
const DRF={rep:null,asis:null,ok:false};
const drMe=()=>String((ME&&ME.correo)||'').toLowerCase();
const drPut=()=>{try{cput('pl:drafts',{rep:DRF.rep,asis:DRF.asis})}catch(e){}};
function drClr(k){if(DRF[k]){DRF[k]=null;drPut()}drBar()}
const drRepFull=f=>!!f&&!!(f.comp||f.trab||(f.sup&&f.sup.length)||f.of||(f.gr||[]).some(g=>g.c||g.w||g.ff||g.fp||g.ffp||g.fpp||g.o||(g.ph&&g.ph.length)));
const drAsFull=()=>RF.sel.size>0||!!(RF.obs&&RF.obs.trim());
function drSnap(){if(!ME||!ME.correo||!DRF.ok)return;let ch=false;
  if(RPS.open&&!RPS.edit&&RPS.f&&drRepFull(RPS.f)){const j=JSON.stringify(RPS.f);if(!DRF.rep||DRF._r!==j){DRF._r=j;DRF.rep={u:drMe(),at:Date.now(),f:JSON.parse(j),pend:!!(DRF.rep&&DRF.rep.pend)};ch=true}}
  if(RF.open&&!RF.edit&&drAsFull()){const d={tipo:RF.tipo,hora:RF.hora,fecha:RF.fecha,obs:RF.obs,sel:[...RF.sel],tt:RF.tt,ty:RF.ty},j=JSON.stringify(d);if(!DRF.asis||DRF._a!==j){DRF._a=j;DRF.asis={u:drMe(),at:Date.now(),d,pend:!!(DRF.asis&&DRF.asis.pend)};ch=true}}
  if(ch)drPut()}
function drOff(k){drSnap();if(DRF[k]){DRF[k].pend=true;drPut()}
  toast(DRF[k]?'Sin internet. Lo que llevas quedó guardado en tu celular. Cuando vuelva la conexión te avisamos para enviarlo.':'Sin internet. Intenta de nuevo cuando vuelva la conexión.')}
const DRN={rep:'Reporte',asis:'Asistencia'};
function drBar(){let b=document.getElementById('drbar');
  const L=['rep','asis'].filter(k=>DRF[k]&&DRF[k].u===drMe()&&!(k==='rep'?(RPS.open&&!RPS.edit):(RF.open&&!RF.edit)));
  if(!ME||!ME.correo||offNow()||!L.length){if(b)b.remove();return}
  const k=L[0],d=DRF[k];if(!b){b=document.createElement('div');b.id='drbar';b.style.cssText='position:fixed;left:10px;right:10px;z-index:8500;background:#3b2616;color:#fff;border:1px solid #c2570c;border-radius:14px;padding:10px 12px;display:flex;align-items:center;gap:10px;box-shadow:0 6px 18px rgba(0,0,0,.35);font-size:14px';document.body.appendChild(b)}
  const h=document.querySelector('header');b.style.top=(h?Math.round(h.getBoundingClientRect().bottom)+6:64)+'px';
  const nm=k==='rep'?(d.f.trab||'sin trabajo'):((d.d.sel||[]).length+' trabajador'+((d.d.sel||[]).length===1?'':'es'));
  const html=`<span style='flex:1;min-width:0'><b>${DRN[k]} ${d.pend?'sin enviar':'sin terminar'}</b><br><span style='opacity:.8;font-size:12.5px'>${esc(nm)}${L.length>1?' · +'+(L.length-1)+' más':''}</span></span><button type='button' data-drgo='${k}' style='padding:7px 12px;border-radius:10px;background:#d9640f;color:#fff;border:0;font-weight:700'>Continuar</button><button type='button' data-drno='${k}' aria-label='Descartar' style='padding:7px 10px;border-radius:10px;background:transparent;color:#fff;border:1px solid #6b5a4a'>✕</button>`;
  if(b.dataset.h!==html){b.dataset.h=html;b.innerHTML=html}}
function drGo(k){const d=DRF[k];if(!d)return;const nav=t=>document.querySelector('nav button[data-v='+t+']');
  if(k==='rep'){const b=nav('repo');if(b)b.click();setTimeout(()=>{view='repo';rpOpenNew();RPS.f=JSON.parse(JSON.stringify(d.f));RPS.shown=Math.max(1,(RPS.f.gr||[]).length);rp(true);d.pend=false;drPut();drBar()},250)}
  else{const b=nav('asis');if(b)b.click();setTimeout(()=>{view='asis';RF.dd=false;RF.open=true;RF.edit=null;RF.eInit='';RF.q='';RF.ty=!!d.d.ty;RF.tt=!!d.d.tt;RF.tipo=d.d.tipo||'';RF.hora=d.d.hora||'';RF.fecha=d.d.fecha||'';RF.obs=d.d.obs||'';RF.sel=new Set(d.d.sel||[]);geoWarm();window.scrollTo(0,0);rr(true);d.pend=false;drPut();drBar()},250)}}
document.addEventListener('click',e=>{const g=e.target.closest&&e.target.closest('[data-drgo],[data-drno]');if(!g)return;e.preventDefault();e.stopPropagation();
  if(g.dataset.drgo)drGo(g.dataset.drgo);else{const k=g.dataset.drno;if(g.dataset.arm!=='1'){g.dataset.arm='1';g.textContent='\u00bfBorrar?';setTimeout(()=>{if(g.isConnected){g.dataset.arm='';g.textContent='\u2715'}},3500);return}drClr(k);toast('Borrador descartado')}},true);
setTimeout(async()=>{try{const c=await cget('pl:drafts');if(c&&typeof c==='object'){DRF.rep=DRF.rep||c.rep||null;DRF.asis=DRF.asis||c.asis||null}}catch(e){}DRF.ok=true;drBar()},1200);
setInterval(()=>{drSnap();drBar()},1500);
window.addEventListener('online',()=>setTimeout(drBar,800));

;(()=>{const st=document.createElement('style');st.textContent=`
.rp-acc{display:flex;align-items:center;gap:6px 10px;flex-wrap:wrap;font-size:12.5px;padding:8px 12px;margin:8px 0 10px;border-radius:14px;background:color-mix(in srgb,var(--acc) 9%,var(--card));border:1px solid color-mix(in srgb,var(--acc) 26%,var(--line))}
.rp-acc svg{flex:none;color:var(--acc);vertical-align:0}
.rp-acc .at{flex:none;font-weight:800;color:var(--acc);text-transform:uppercase;letter-spacing:.4px;font-size:11px}
.rp-acc .ai{color:var(--mut);padding-left:10px;border-left:1px solid color-mix(in srgb,var(--acc) 30%,transparent)}.rp-acc .ai:nth-of-type(1){border-left:0;padding-left:0}
.rp-acc .ai b{color:#6b4423;font-weight:800}[data-theme=dark] .rp-acc .ai b,.dark .rp-acc .ai b{color:#f1c9a0}
.rp-acc .au{flex:none;color:var(--mut);font-size:11px}
.rp-day .rp-cnt{position:static;flex:none;align-self:center;display:flex;flex-direction:column;align-items:center;gap:5px;padding:0;background:none;margin-left:auto}
.rp-day .rp-pills{flex-wrap:wrap!important;overflow:visible!important;row-gap:4px}.rp-day .rp-dm>div:nth-of-type(1){white-space:normal!important;overflow:visible!important}.rp-cnt .c1{min-width:30px;text-align:center;font-size:17px;font-weight:800;line-height:1;padding:6px 9px;border-radius:99px;color:var(--acc);background:color-mix(in srgb,var(--acc) 14%,transparent)}
.rp-cnt .c2{display:inline-flex;align-items:center;gap:4px;font-size:14px;font-weight:800;color:#6b4423;line-height:1}[data-theme=dark] .rp-cnt .c2,.dark .rp-cnt .c2{color:#f1c9a0}
.rp-cnt .c2 svg{width:16px;height:16px;flex:none}
.rp-jf.wr .rp-ch{font-size:12.5px;padding:6px 11px}.rp-top .rp-pills{flex-wrap:wrap!important;overflow:visible!important;row-gap:4px}.rp-top .rp-pl.g{background:rgba(255,255,255,.16);color:#f6cfa6}
`;document.head.appendChild(st)})();
