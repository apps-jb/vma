const REPLAY=!!window.__OFFR,W=window.__W||null;
const CFG={url:'',token:''};
const HAS_GS=REPLAY||!!(window.google&&google.script&&google.script.run);
const SHT={jobs:'Trabajos',tickets:'Tickets'},PL={};
let pend=0,lastW=0;
/* ---- sin parpadeo: al redibujar una ventana o la pantalla principal se conserva el scroll y no se repite la animacion ---- */
(()=>{const D=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');if(!D||!D.set)return;
Object.defineProperty(Element.prototype,'innerHTML',{configurable:true,enumerable:D.enumerable,get:D.get,set(v){
  const c=this.classList;
  if(c&&c.contains('sheet')){const w=this.firstElementChild,y=w?w.scrollTop:0,b=w&&w.firstElementChild,yb=b?b.scrollTop:0;D.set.call(this,v);const n=this.firstElementChild;if(w&&n){n.style.animation='none';n.scrollTop=y;const nb=n.firstElementChild;if(nb&&yb)nb.scrollTop=yb}return}
  if(this.id==='main'){const t=String(v);if(this.__h===t&&this.firstChild)return;this.__h=t;const y=window.scrollY;D.set.call(this,v);if(window.scrollY!==y)window.scrollTo(0,y);return}
  D.set.call(this,v)}})})();
/* ---- Modo sin conexion: copia local + solo ver ---- */
const OFFMSG='Necesitas internet para hacer cambios';
let LV='',PN=0,FORCE=0,FC=false,SNAPT=0,lastSig='',wid=0;const WREQ=new Map();
const offNow=()=>REPLAY||FC||navigator.onLine===false;
const noEdit=()=>REPLAY||navigator.onLine===false;   // solo bloquea editar si de verdad no hay internet; un fallo pasajero (volver de otra pagina) no bloquea
const _back=()=>{if(!document.hidden&&FC&&!REPLAY&&navigator.onLine!==false&&typeof pull==='function')pull(true)};document.addEventListener('visibilitychange',_back);window.addEventListener('focus',_back);window.addEventListener('pageshow',_back);
window.addEventListener('message',e=>{const d=e.data;if(!d||d.v811!=='got'||(W&&e.origin!==W))return;const f=WREQ.get(d.id);if(f){WREQ.delete(d.id);f(d.v)}});
function cget(k){if(REPLAY||!W)return idb(s=>s.get(k));return new Promise(ok=>{const id=++wid;WREQ.set(id,ok);setTimeout(()=>{if(WREQ.delete(id))ok(null)},5000);try{window.top.postMessage({v811:'get',k,id},W)}catch(e){WREQ.delete(id);ok(null)}})}
function cput(k,v){if(REPLAY)return;if(!W){idb(s=>{s.put(v,k)});return}try{window.top.postMessage({v811:'put',k,v},W)}catch(e){}}
function cwipe(){if(REPLAY||!W){idb(s=>{s.clear()});return}try{window.top.postMessage({v811:'wipe'},W)}catch(e){}}
async function offRpc(a,pl){const sn=await cget('snap');
  if(a==='whoami')return sn&&sn.me&&sn.me.ok?sn.me:{ok:false,error:'login'};
  if(a==='list')return sn?{ok:true,hoja:sn.hoja||'',jobs:sn.jobs,tickets:sn.tickets}:{ok:false,error:'Sin copia guardada'};
  if(a==='plan_get'){const v=await cget('pl:'+pl.id);const m=v&&/^data:([^;]+);base64,([\s\S]*)$/.exec(v);return m?{ok:true,mime:m[1],data:m[2]}:{ok:false,error:'Sin copia del plano'}}
  return{ok:false,error:OFFMSG}}
function fmtWhen(ms){try{return new Date(ms).toLocaleString('es',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'})}catch(e){return new Date(ms).toISOString()}}
function offBar(){const on=offNow();document.body.classList.toggle('off',on);let b=$('#offbar');
  if(!on){if(b)b.remove();return}
  const h=document.querySelector('header');if(!h)return;
  if(!b){b=document.createElement('div');b.id='offbar';h.after(b)}
  const msg='Sin conexión · datos del '+(SNAPT?fmtWhen(SNAPT):'—'),rt=FC&&!REPLAY&&navigator.onLine!==false,key=msg+(rt?'|r':'');
  if(b.dataset.m!==key){b.dataset.m=key;b.textContent=msg;if(rt){const x=document.createElement('button');x.id='rtry';x.textContent='Reintentar';b.appendChild(x)}}}
const OFFSEL='#add,#tadd,#njob,#n_ok,#a_ok,#tnou,#jdel,#del,[data-st],#r_add,#m_save,#m_slash,#mn_move,#mn_del,#m_ok,#m_clr,#m_nmb,#m_nmu,#m_draw,#m_hacer,#t_rev,.lblbtn,.chk,#drw_us,#u_ok,[data-rsave],#rp_send,#at_del,[data-adel]';
function offHit(e){if(!noEdit())return null;const t=e.target;if(!t||!t.closest)return null;
  let h=t.closest(OFFSEL);if(h)return h;
  if(t.closest('#sheet')&&e.clientX!==undefined){const x=e.clientX,y=e.clientY;h=[...document.querySelectorAll('#sheet input:disabled,#sheet select:disabled,#sheet textarea:disabled')].find(c=>{const r=c.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom})}
  return h||null}
document.addEventListener('click',e=>{const h=offHit(e);if(!h)return;e.preventDefault();e.stopImmediatePropagation();toast(OFFMSG)},true);
document.addEventListener('pointerdown',()=>{if(offNow()){clearTimeout(GR.tm);GR.id='';GR.on=false}});
window.addEventListener('offline',()=>{offBar()});
window.addEventListener('online',()=>{offBar();if(!REPLAY)pull(true)});
{const _s=save,_sj=saveJob,_pu=planUp;
 save=function(...a){if(noEdit()){toast(OFFMSG);return Promise.resolve()}return _s.apply(this,a)};
 saveJob=function(...a){if(noEdit()){toast(OFFMSG);return Promise.resolve()}return _sj.apply(this,a)};
 planUp=async function(f){const r=await _pu(f);try{if(r&&r.bg&&PL[r.bg])cput('pl:'+r.bg,PL[r.bg])}catch(e){}return r}}

function rpc(action,pl){if(REPLAY)return offRpc(action,pl);const body=JSON.stringify({action,token:CFG.token,u:CR,...pl});
  return new Promise((ok,no)=>{if(HAS_GS)google.script.run.withSuccessHandler(r=>{try{ok(JSON.parse(r))}catch(e){no(e)}}).withFailureHandler(no).api(body);
    else fetch(CFG.url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body}).then(r=>r.json()).then(ok,no)})}
/* lecturas con tiempo maximo: si la conexion no responde, se usa la copia guardada */
{const _rpc0=rpc;rpc=function(a,pl){const p=_rpc0.apply(this,arguments);if(REPLAY||!/^(whoami|list|att_list|rpt_list|rpt_photo|plan_get|us_list|roles_get)$/.test(a))return p;return Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(new Error('Sin respuesta (conexi\u00f3n lenta)')),a==='rpt_photo'||a==='plan_get'?60000:20000))])}}
function rowOf(c,id,o){
  if(c==='jobs'){const l=o.last||{};return{id,nombre:o.name||'',estado:o.state||'',creado:o.created||'',no_updates:o.nou?'TRUE':'FALSE',categoria:o.cat||'',ult_work:l.work||'',ult_update:l.upd||'',ult_exp:l.exp||'',plano_id:o.bg||'',plano_alto:o.mh||'',calles:o.streets||'',ft:o.ft||'',pdf_id:o.pdf||'',pdf_nombre:o.pdfn||'',compania:o.comp||'',anot_id:o.aid||'',anot_por:o.apor||'',anot_cuando:o.acu||'',tel_miembros:o.tel||''}}
  return{id,trabajo_id:o.job||'',estado:o.state||'',numero_original:o.num||id,update1:o.u1||'',update2:o.u2||'',update3:o.u3||'',estatus:o.status||'sin_revisar',work:o.work||'',update:o.upd||'',expiracion:o.exp||'',descripcion:o.addr||'',nota:o.note||'',tramo:o.pts||'',respuestas:JSON.stringify(o.resp||[]),historial:JSON.stringify(o.log||[]),marcas:o.mk||''}}
function objOf(c,r){const js=(v,d)=>{try{return v?JSON.parse(v):d}catch{return d}};
  if(c==='jobs')return{id:r.id,name:r.nombre,state:r.estado,created:r.creado,nou:r.no_updates==='TRUE',cat:r.categoria||'',last:{work:r.ult_work,upd:r.ult_update,exp:r.ult_exp},bg:r.plano_id,mh:Number(r.plano_alto)||0,streets:r.calles,ft:r.ft||'',pdf:r.pdf_id||'',pdfn:r.pdf_nombre||'',comp:r.compania||'',aid:r.anot_id||'',apor:r.anot_por||'',acu:r.anot_cuando||'',tel:r.tel_miembros||''};
  return{id:r.id,num:r.numero_original||r.id,job:r.trabajo_id,state:r.estado,u1:r.update1,u2:r.update2,u3:r.update3,status:r.estatus||'sin_revisar',work:r.work,upd:r.update,exp:r.expiracion,addr:r.descripcion,note:r.nota,mk:r.marcas||'',pts:r.tramo,resp:js(r.respuestas,[]),log:js(r.historial,[])}}
function planSrc(id){if(!id)return '';if(PL[id])return PL[id];if(PL[id]===undefined){PL[id]=null;
  const fromCache=()=>cget('pl:'+id).then(v=>{if(v){PL[id]=v;if(view==='mapa')render()}else PL[id]=undefined}).catch(()=>{PL[id]=undefined});
  if(offNow()){fromCache();return ''}
  rpc('plan_get',{id}).then(r=>{if(r.ok){const v='data:'+r.mime+';base64,'+r.data;PL[id]=v;cput('pl:'+id,v);if(view==='mapa')render()}else fromCache()}).catch(fromCache)}return ''}
let PFB=false;
function prefetchPlans(){if(PFB||REPLAY||offNow())return;PFB=true;const ids=[...new Set(J.map(j=>j.bg).filter(x=>x&&PL[x]===undefined))];let i=0;
  const nx=async()=>{if(offNow()||i>=ids.length){PFB=false;return}const id=ids[i++];
    try{const c=await cget('pl:'+id);if(c){PL[id]=c}else{planSrc(id);await new Promise(r=>setTimeout(r,1500))}}catch(e){}nx()};nx()}
let ctm=null,CERR=false;
function showConn(msg,ok){const c=$('#conn');if(!c)return;clearTimeout(ctm);c.style.display='block';c.style.background=ok?'#e3f6ea':'var(--bad2)';c.style.color=ok?'#14532d':'var(--bad)';c.innerHTML=esc(msg)+(ok?'':" <button id='rtry' style='margin-top:6px;padding:6px 12px;font-size:14px'>Reintentar</button>");if(ok)ctm=setTimeout(()=>{c.style.display='none'},4000)}
const emsg=e=>{const m=String((e&&e.message)||e||'');if(!m||/failed to fetch|network|load failed|timeout|no respondi|offline|ERR_|script\.google|Google Sheets/i.test(m))return 'Sin internet o la conexi\u00f3n est\u00e1 muy lenta. Revisa tu se\u00f1al y toca Reintentar.';return m.replace(/Google Sheets/gi,'Base de Datos')};
function mkdb(){return{collection(){return{onSnapshot(){return()=>{}}}},doc(p){const [c,id]=p.split('/');return{
  async set(o){pend++;try{const r=await rpc('set',{table:SHT[c],row:rowOf(c,id,o)});if(!r.ok)throw new Error(r.error)}catch(e){CERR=true;showConn('No se pudo guardar en la Base de Datos: '+emsg(e),false);throw e}finally{pend--;lastW=Date.now()}},
  async delete(){pend++;try{const r=await rpc('delete',{table:SHT[c],id});if(!r.ok)throw new Error(r.error)}catch(e){CERR=true;showConn('No se pudo borrar en la Base de Datos: '+emsg(e),false);throw e}finally{pend--;lastW=Date.now()}},
  onSnapshot(){return()=>{}}}},
  async setMany(c,list){if(c==='tickets'&&ME&&typeof cap==='function'&&!(cap('tickets','e')||cap('alltk','e')||cap('tickets','c')||cap('alltk','c')))throw new Error('No tienes permiso para hacer este cambio');for(let i=0;i<list.length;i+=60){pend++;try{const r=await rpc('set_many',{rows:list.slice(i,i+60).map(([id,o])=>rowOf(c,id,o))});if(!r.ok)throw new Error(r.error)}catch(e){CERR=true;showConn('No se pudo guardar en la Base de Datos: '+emsg(e),false);throw e}finally{pend--;lastW=Date.now()}}},
  async delMany(c,ids){if(ME&&typeof cap==='function'&&!(cap('tickets','b')||cap('alltk','b')))throw new Error('No tienes permiso para borrar');for(let i=0;i<ids.length;i+=100){pend++;try{const r=await rpc('delete_many',{ids:ids.slice(i,i+100)});if(!r.ok)throw new Error(r.error)}catch(e){CERR=true;showConn('No se pudo borrar en la Base de Datos: '+emsg(e),false);throw e}finally{pend--;lastW=Date.now()}}}}}
async function loadSnap(){
  const sn=await cget('snap');if(!sn||!sn.jobs||!sn.tickets)return false;
  const me=(CR&&CR.c)||'';if(sn.who&&me&&sn.who!==me)return false;
  const w=await cget('when');SNAPT=Math.max(+sn.when||0,+w||0);
  if(sn.me&&sn.me.ok)ME=sn.me;
  J=sn.jobs.map(x=>objOf('jobs',x));T=sn.tickets.map(x=>objOf('tickets',x));loaded=true;return true}
async function pull(first){
  if(REPLAY){if(first){await loadSnap();loaded=true;offBar();render()}return}
  if(pend>0||Date.now()-lastW<4000)return;
  if(navigator.onLine===false){if(!loaded){if(!(await loadSnap())){loaded=true;showConn('Sin conexi\u00f3n y sin copia guardada. Abre la app una vez con internet.',false)}offBar();render()}return}
  try{
    const full=FORCE>0&&(FORCE=0,1)||first||CERR||FC||!loaded||!LV||(++PN%4===0);const r=await Promise.race([rpc('list',{v:full?'':LV}),new Promise((_,no)=>setTimeout(()=>no(new Error('La Base de Datos no respondi\u00f3 en 20 segundos')),20000))]);
    if(!r.ok&&r.error==='login'){mostrarLogin();return}if(!r.ok)throw new Error(r.error||'error desconocido');
    if(r.same){SNAPT=Date.now();try{cput('when',SNAPT)}catch(x){}offBar();return}LV=r.v||'';
    J=r.jobs.map(x=>objOf('jobs',x));T=r.tickets.map(x=>objOf('tickets',x));loaded=true;
    const was=FC;const cerr0=CERR;FC=false;SNAPT=Date.now();let unchg=false;
    try{const sig=JSON.stringify([ME,r.jobs,r.tickets]);if(sig===lastSig)unchg=true;if(sig!==lastSig){lastSig=sig;cput('snap',{who:(CR&&CR.c)||ME.correo||'',when:SNAPT,me:ME,hoja:r.hoja||'',jobs:r.jobs,tickets:r.tickets})}cput('when',SNAPT)}catch(x){}
    if(first||CERR||was){const c=$('#conn');if(c)c.style.display='none'}CERR=false;offBar();setTimeout(prefetchPlans,2500);
    const ae=document.activeElement&&document.activeElement.id;
    if(first||!(unchg&&!was&&!cerr0)&&!(adding||njob||sel||MS.menu||MS.draw||MS.nm||GR.id||ZM.p.size||ae==='t_q'||ae==='m_q'||(window.__fp&&Date.now()-window.__fp<90000)))render()}
  catch(e){loaded=true;
    if(J.length||T.length||(await loadSnap())){const was=FC;FC=true;const c=$('#conn');if(c)c.style.display='none';offBar();if(!was)render();return}
    CERR=true;showConn('No se pudo conectar con la Base de Datos. '+emsg(e),false);render()}}
function setTheme(t){document.documentElement.setAttribute('data-theme',t);MS.dark=t==='dark';try{localStorage.setItem('th',t)}catch(e){}const b=$('#th');if(b)b.textContent=t==='dark'?'\u2600':'\u263e'}
setInterval(()=>{const c=$('#sv');if(!c)return;const o=offNow();c.textContent=o?'Solo ver':pend>0?'Guardando...':CERR?'Sin guardar':'Guardado';c.className='sv '+(o?'w':pend>0?'w':CERR?'e':'ok')},400);
let CR=null,ME={rol:'admin',correo:'',nombre:'',abierto:true,ve:['tickets','mapa','alltk','rep','asis','repo'],perm:{tickets:'ecb',mapa:'ecb',alltk:'ecb',rep:'ecb',asis:'ecb',repo:'ecb'}},US=[],uEd=null,uArm=false,started=false;
const credGet=()=>{try{const v=localStorage.getItem('cr');if(v)return JSON.parse(v)}catch(e){}try{const m=document.cookie.match(/(?:^|; )cr=([^;]*)/);if(m)return JSON.parse(decodeURIComponent(m[1]))}catch(e){}return null};
const idb=(f)=>new Promise(ok=>{try{const q=indexedDB.open('v811',1);q.onupgradeneeded=()=>q.result.createObjectStore('k');q.onerror=()=>ok(null);q.onsuccess=()=>{try{const db=q.result,tx=db.transaction('k','readwrite');const r=f(tx.objectStore('k'));tx.oncomplete=()=>ok(r&&r.result!==undefined?r.result:null);tx.onerror=()=>ok(null)}catch(e){ok(null)}}}catch(e){ok(null)}});
function credSave(){if(!CR)return;const j=JSON.stringify(CR);try{if(W&&!REPLAY)window.top.postMessage({v811:'cred',c:CR.c,k:CR.k},W)}catch(e){}try{localStorage.setItem('cr',j)}catch(e){}try{document.cookie='cr='+encodeURIComponent(j)+';max-age=31536000;path=/;SameSite=None;Secure'}catch(e){}idb(s=>{s.put(CR,'cr')});try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}}
function credClear(){try{localStorage.removeItem('cr')}catch(e){}try{document.cookie='cr=;max-age=0;path=/;SameSite=None;Secure'}catch(e){}return idb(s=>{s.delete('cr')})}
async function credLoad(){if(!CR)CR=credGet();if(!CR){const v=await idb(s=>s.get('cr'));if(v&&v.c)CR=v}}
CR=credGet();try{const U=window.__UK;if(U&&U.u&&U.k)CR={c:String(U.u).toLowerCase(),k:String(U.k)}}catch(e){}
let US_URL='',US_BASE='',urlSet=false;
const cleanB=v=>String(v||'').trim().split('?')[0].split('#')[0];
function uBase(){if(US_BASE)return cleanB(US_BASE);const w=window.__UK&&window.__UK.w;return(w&&/^https:\/\/[a-z0-9-]+\.github\.io\//i.test(w))?cleanB(w):'https://apps-jb.github.io/vma/'}
function uLink(e){return uBase()+'?u='+encodeURIComponent(e.correo)+'&k='+encodeURIComponent(e.clave)}
function uMsg(e){return 'Hola'+(e.nombre?' '+e.nombre:'')+', este es tu acceso a la app de tickets:\n'+uLink(e)+'\nEn iPhone: abre el link, toca Compartir y luego Agregar a pantalla de inicio.'}
function urlSave(){if(urlSet||!CR)return;urlSet=true;try{google.script.history.replace({},{u:CR.c,k:CR.k})}catch(e){}}
function salir(){LV='';{const m=document.getElementById('wkmod');if(m)m.remove()}cwipe();lastSig='';SNAPT=0;FC=false;CR=null;window.__UK=null;urlSet=false;try{google.script.history.replace({},{})}catch(e){}J=[];T=[];ME={rol:'ver',correo:'',nombre:'',abierto:false,ve:[],perm:{}};{let hecho=false;const fin=()=>{if(hecho)return;hecho=true;try{drawer(false);const u=$('#umod');if(u)u.remove();render()}catch(e){}mostrarLogin()};setTimeout(fin,700);return credClear().then(fin,fin)}}
const ROLN={admin:'Admin',editor:'Oficina',master:'Master',supervisor:'Supervisores',cuadrilla:'Colaboradores',ver:'Solo Ver'};
const ROLD={admin:'Acceso a todo: ver, editar, crear, borrar, cambiar la fecha de los reportes y administrar usuarios.',editor:'Oficina. Lo que ve y puede hacer se define en "Permisos por categoría".',master:'Master. Lo que ve y puede hacer se define en "Permisos por categoría".',supervisor:'Supervisores. Lo que ve y puede hacer se define en "Permisos por categoría".',cuadrilla:'Colaboradores. Lo que ve y puede hacer se define en "Permisos por categoría".',ver:'Solo Ver: mira lo que se le active, sin cambiar nada.'};
let RL=null,uMode='users';const RLB=['editor','master','supervisor','cuadrilla','ver'];const RLK=()=>RLB.concat(Object.keys(RL||{}).filter(k=>!RLB.includes(k)&&k!=='admin'));const ROLDX=k=>ROLD[k]||'Categor\u00eda creada por ti. Lo que ve y puede hacer se define en "Permisos por categor\u00eda".';
document.documentElement.lang='es';{const m=document.createElement('meta');m.name='google';m.content='notranslate';document.head.appendChild(m)}
(function(){
  const st=document.createElement('style');
  st.textContent='body.v-nc #tadd,body.v-nc #njob,body.v-nc #add,body.v-nc #m_hacer,body.v-nce #m_slash,body.v-nce #m_save,body.v-nce #m_sel,body.v-ne #tnou,body.v-ne .lblbtn,body.v-ne #mn_move,body.v-nb #jdel,body.v-nb #mn_del,body.s-nb #del,body.s-ne #sx_dt,body.s-ne #sx_upd,body.s-nb #sx_del,body.r-cu #njob,body.v-nc #a_ok{display:none!important}body.r-nd #t_rev{display:none!important}#offbar{padding:9px 14px;background:#ffe8a3;color:#4a3300;border-bottom:1px solid #e6c766;font-size:14px;font-weight:700;text-align:center;line-height:1.35}#offbar button{margin-left:8px;padding:4px 12px;font-size:13px;background:#fff;color:#4a3300;border-color:#e6c766}body.off #sheet :is(input,select,textarea):disabled,body.off #c_proc,body.off #c_fin{pointer-events:none;opacity:.7}header>div{flex-shrink:0}#logo{min-width:0;flex-shrink:1;object-fit:contain}body.v-ne #c_proc,body.v-ne #c_fin,body.s-ne #sheet :is(input,select,textarea,button):not(#x):not(#cp){pointer-events:none;opacity:.6}body.v-all #main::before{content:"Solo consulta: en esta pesta\\f1 a no puedes crear, borrar ni cambiar updates.";display:block;margin:10px 16px 0;padding:8px 12px;border-radius:12px;background:var(--card);border:1px solid var(--line);color:var(--mut);font-size:13px}';
  document.head.appendChild(st);
})();
const cap=(t,l)=>ME.rol==='admin'||((ME.perm||{})[t]||'').includes(l);
const capAny=(ts,l)=>ts.some(t=>cap(t,l));
function aplicar(){offBar();mkMenu();const b=document.body,v=view,TK=['tickets','alltk'],ce=cap(v,'e'),cc=cap(v,'c'),cb=cap(v,'b');
  const sE=v==='mapa'?capAny(TK,'e'):ce,sB=v==='mapa'?capAny(TK,'b'):cb,mapaDraw=cap('mapa','e')||cap('mapa','c');
  const T=(c,x)=>b.classList.toggle(c,!!x);
  T('v-nc',!cc&&v!=='mapa');T('v-ne',!ce);T('v-nb',!cb);T('v-nce',v==='mapa'&&!mapaDraw);T('s-ne',!sE&&!adding&&!njob);T('s-nb',!sB);T('r-cu',ME.rol==='cuadrilla');
  T('v-all',!ce&&!cc&&!cb);
  if(v==='mapa')T('v-nc',!cap('mapa','c'));
  document.querySelectorAll('nav button').forEach(n=>{n.style.display=(ME.ve||[]).includes(n.dataset.v)?'':'none'});
  if(!!sel&&!sE&&!adding)document.querySelectorAll('#sheet input,#sheet select,#sheet textarea,#sheet button').forEach(e=>{if(e.id!=='x'&&e.id!=='cp')e.disabled=true});
  if(!ce)document.querySelectorAll('#c_proc,#c_fin').forEach(e=>{e.disabled=true});
  if(noEdit()&&!adding)document.querySelectorAll('#sheet input,#sheet select,#sheet textarea,#c_proc,#c_fin').forEach(e=>{e.disabled=true})}
new MutationObserver(aplicar).observe(document.body,{childList:true,subtree:true});
function mkMenu(){if($('#mbtn'))return;const g=document.querySelector('header>div');if(!g)return;const b=document.createElement('button');b.id='mbtn';b.setAttribute('aria-label','Men\u00fa');b.style.cssText='width:42px;height:42px;padding:0;display:flex;align-items:center;justify-content:center';b.innerHTML="<svg width='22' height='22' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round'><path d='M4 7h16M4 12h16M4 17h16'/></svg>";g.appendChild(b)}
const DRI={wk:"<svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1M16 11l2 2 4-4'/></svg>",
 us:"<svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 3 4 6v5c0 4.700 3.200 8.200 8 10 4.800-1.800 8-5.300 8-10V6l-8-3z'/><path d='M9.500 12l2 2 3.500-4'/></svg>",
 out:"<svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9'/></svg>"};
(function(){const st=document.createElement('style');st.textContent=`.dr-it{display:flex;align-items:center;gap:12px;width:100%;padding:11px 12px;margin:6px 0;border-radius:14px;font-size:15px;font-weight:600;text-align:left;background:var(--card);border:1px solid var(--line);color:var(--ink);box-shadow:none}
.dr-it svg{flex:none;color:var(--acc2)}.dr-it i{margin-left:auto;font-style:normal;color:var(--mut);font-size:18px;line-height:1}
.dr-it.out{background:transparent;border-color:transparent;color:var(--bad);margin-top:14px}.dr-it.out svg{color:var(--bad)}.dr-it.out i{display:none}
.dr-x{width:36px;height:36px;padding:0;border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:16px}
.dr-me{display:flex;align-items:center;gap:12px;padding:12px;border-radius:16px;background:linear-gradient(135deg,#2f2016,#573721);color:#f6cfa6;margin:12px 0 8px}
.dr-me .av2{width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,.14);color:#fff;font-weight:800;flex:none}
.dr-me b{color:#fff;display:block;font-size:15px}.dr-me span{font-size:12px;opacity:.85;word-break:break-all}`;document.head.appendChild(st)})();
function drawer(open){let d=$('#drw');if(d)d.remove();if(!open)return;
  d=document.createElement('div');d.id='drw';d.style.cssText='position:fixed;inset:0;z-index:40;background:rgba(10,5,2,.55);display:flex;justify-content:flex-end';
  const nm=ME.nombre||ME.correo||'Admin',ini=String(nm).trim().split(/\s+/).slice(0,2).map(x=>x[0]||'').join('').toUpperCase()||'A';
  const it=(id,ic,tx,cl)=>`<button id='${id}' class='dr-it ${cl||''}'>${ic}<span>${tx}</span><i>›</i></button>`;
  d.innerHTML=`<div style='width:min(290px,85%);height:100%;background:var(--bg);border-left:2px solid var(--acc);padding:16px;overflow:auto'><div class='row'><b style='font-size:18px'>Menú</b><button id='drw_x' class='dr-x' aria-label='Cerrar'>✕</button></div>
<div class='dr-me'><div class='av2'>${esc(ini)}</div><div style='min-width:0'><b>${esc(nm)}</b><span>${esc(ROLN[ME.rol]||ME.rol)}${ME.correo?' · '+esc(ME.correo):''}</span></div></div>
${(cap('asis','c')||cap('asis','e'))?it('drw_wk',DRI.wk,'Trabajadores'):''}
${ME.rol==='admin'?it('drw_us',DRI.us,'Usuarios'):''}
${ME.abierto?`<p class='mut'>Todavía no hay usuarios: cualquiera con el link entra como Admin. Crea tu usuario en "Usuarios" para activar los roles.</p>`:it('drw_out',DRI.out,'Cerrar sesión','out')}</div>`;
  document.body.appendChild(d)}
function mostrarLogin(){let d=$('#lgin');if(d&&d.style.display!=='none')return;if(!d){d=document.createElement('div');d.id='lgin';d.style.cssText='position:fixed;inset:0;z-index:60;background:var(--bg);display:flex;align-items:center;justify-content:center;padding:20px';document.body.appendChild(d)}
  d.innerHTML=`<div class='card' style='width:100%;max-width:380px'><b style='font-size:20px'>Entrar</b><p class='mut'>Escribe tu correo y tu clave. Si no las tienes, p\u00eddeselas al administrador.</p><input id='lg_c' type='text' inputmode='email' autocomplete='username' autocapitalize='off' placeholder='Correo' value='${esc((CR&&CR.c)||'')}' style='width:100%;margin:6px 0'><input id='lg_k' type='password' autocomplete='current-password' placeholder='Clave' style='width:100%;margin:6px 0'><div id='lg_m' class='red' style='min-height:20px;font-size:14px'></div><button id='lg_ok' class='p' style='width:100%'>Entrar</button></div>`;d.style.display='flex'}
async function who(){try{const r=await rpc('whoami',{});if(r.ok){ME=r;Object.assign(ROLN,r.rn||{});if(CR){credSave();urlSave()}if(!(ME.ve||[]).includes(view)&&ME.ve&&ME.ve.length){view=ME.ve[0]}aplicar();mkMenu();render();if(ME.rol==='admin'&&!ME.abierto&&!window.__pf){window.__pf=1;setTimeout(async()=>{try{if(offNow())return;const a=await rpc('us_list',{});if(a.ok&&!US_OK){US=a.users;US_OK=true;US_URL=a.url||'';US_BASE=cleanB(a.base)}const b=await rpc('roles_get',{});if(b.ok&&!RL)RL=b.roles}catch(e){}},4000)}return true}if(r.error==='login'){mostrarLogin();return false}}catch(e){setTimeout(who,3000)}return true}
async function arrancar(){await credLoad();if(!loaded&&!REPLAY){try{if(await loadSnap()){aplicar();mkMenu();render()}}catch(e){}}if(!(await who()))return;await pull(true);if(!started){started=true;setInterval(()=>pull(false),12000)}}
const TABN=[['tickets','Trabajos'],['alltk','Tickets'],['mapa','Mapa'],['asis','Panel Admin'],['rep','Asistencia'],['repo','Reportes']];
function uPerm(u){const all=['tickets','mapa','alltk','rep','asis','repo'];let ve=['tickets','mapa','alltk'],perm={tickets:'',mapa:'',alltk:'',rep:'',asis:'',repo:''};if(u.rol==='editor'||u.rol==='cuadrilla'||!u.rol){if(u.ve==='-')ve=[];else if(u.ve)ve=u.ve.split(',');if(u.permisos){u.permisos.split(';').forEach(p=>{const kv=p.split(':');if(all.includes(kv[0]))perm[kv[0]]=kv[1]||''})}else{const ed=(u.pestanas===''||u.pestanas===undefined)&&u.rol==='editor'?all:(u.pestanas||'').split(',');all.forEach(t=>{if(ed.includes(t))perm[t]='ec'})}}return{ve,perm}}
const rlHtml=()=>{const row=(k,t,l)=>{const cf=RL[k]||{ve:'',permisos:''},ve=(cf.ve||'').split(',').includes(t),lt=((cf.permisos||'').split(';').find(p=>p.split(':')[0]===t)||'').split(':')[1]||'';
  return `<div style='margin:8px 0 2px;font-weight:700'>${l}</div><div style='display:flex;gap:14px;flex-wrap:wrap'><label style='display:flex;align-items:center;gap:6px'><input type='checkbox' data-rv='${k}|${t}' ${ve?'checked':''} style='width:auto'>Ve</label>${k==='ver'?'':[['e','Editar'],['c','Crear'],['b','Borrar']].concat(t==='rep'?[['f','Cambiar fecha'],['o','Solo los suyos']]:[]).concat(t==='tickets'?[['a','Editar PDF del plano']]:[]).concat(t==='asis'?[['p','Ver pagos']]:[]).map(([x,n])=>`<label style='display:flex;align-items:center;gap:6px'><input type='checkbox' data-rp='${k}|${t}|${x}' ${lt.includes(x)?'checked':''} style='width:auto'>${n}</label>`).join('')}</div>`};
  return `<div><div class='row'><b style='font-size:20px'>Permisos por categoría</b><button id='rl_x'>Volver</button></div><p class='mut'>Admin siempre tiene acceso a todo. En las demás categorías marca qué pestañas ve y qué puede hacer en cada una. Lo que no marques, solo lo podrá ver. Cada persona toma los permisos de su categoría.</p>
<div class='card' style='margin-bottom:12px'><b>Crear categor\u00eda nueva</b><div style='display:flex;gap:8px;margin-top:8px'><input id='rl_nn' placeholder='Ej: Ingenieros, Dibujantes...' maxlength='40' style='flex:1;min-width:0'><button class='p' id='rl_add' style='white-space:nowrap'>+ Crear</button></div></div>${RLK().map(k=>`<div class='card'><b style='font-size:17px'>${esc(ROLN[k]||k)}</b>${(RL[k]&&RL[k].custom)?`<span class='chip' style='margin-left:8px'>Creada por ti</span>`:''}${TABN.map(([t,l])=>row(k,t,l)).join('')}<button class='p' data-rsave='${k}' style='width:100%;margin-top:12px'>Guardar ${esc(ROLN[k]||k)}</button>${(RL[k]&&RL[k].custom)?`<button data-rdel='${k}' style='width:100%;margin-top:8px;color:#d62f27'>Borrar esta categor\u00eda</button>`:''}</div>`).join('')}</div>`};
const uPaint=()=>{let d=$('#umod');if(!d){d=document.createElement('div');d.id='umod';d.className='sheet';d.style.zIndex=45;document.body.appendChild(d)}
  if(uMode==='roles'&&RL){d.innerHTML=rlHtml();return}
  const e=uEd,jobs=J.slice().sort((a,b)=>a.name.localeCompare(b.name)),sj=e&&e.trabajos?e.trabajos.split(','):[];const pm=uPerm(e||{});
  const list=US.map(u=>`<div class='tk' data-ue='${esc(u.correo)}'><div class='row'><span class='num' style='font-size:16px'>${esc(u.nombre||u.correo)}</span><span class='chip'>${esc(ROLN[u.rol]||u.rol)}</span></div><div class='mut'>${esc(u.correo)}</div></div>`).join('');
  d.innerHTML=`<div><div class='row'><b style='font-size:20px'>Usuarios</b><button id='u_x'>Cerrar</button></div>
${ME.abierto?`<div class='card att'>Crea primero tu usuario Admin. Al guardarlo se activa el acceso con correo y clave.</div>`:''}
${e?`<div class='card'><div class='lbl'>Correo<input id='u_c' type='text' inputmode='email' autocapitalize='off' value='${esc(e.correo||'')}' ${e.correo&&e._old?'readonly':''}></div>
<div class='lbl'>Nombre<input id='u_n' value='${esc(e.nombre||'')}'></div>
<div class='lbl'>Rol<select id='u_r' ${ME.abierto?'disabled':''}>${Object.keys(ROLN).map(k=>`<option value='${k}' ${(e.rol||(ME.abierto?'admin':'ver'))===k?'selected':''}>${ROLN[k]}</option>`).join('')}</select></div>
<p class='mut' id='u_d'>${esc(ROLDX(e.rol||(ME.abierto?'admin':'ver')))}</p>
<div class='lbl'>Clave<input id='u_k' value='${esc(e.clave||'')}' placeholder='M\u00ednimo 4'></div><button id='u_gen' style='width:100%;margin-bottom:8px'>Generar clave</button>
<p class='mut'>Lo que ve y puede hacer esta persona depende de su categoría (menú Usuarios › Permisos por categoría).</p>
${e._old?`<div class='card'><b>Link personal</b><p class='mut'>Env\u00edaselo a esta persona. Al abrirlo entra sola, sin escribir nada. En iPhone: Compartir \u2192 Agregar a pantalla de inicio.</p><input id='u_lnk' readonly value='${esc(uLink(e))}' style='width:100%'><button id='u_copy' style='width:100%;margin-top:8px'>Copiar link</button><a id='u_wa' target='_blank' rel='noopener' href='https://wa.me/?text=${encodeURIComponent(uMsg(e))}' style='display:block;text-align:center;text-decoration:none;margin-top:8px;padding:11px;border-radius:12px;background:#1f9d55;color:#fff;font-weight:700'>Enviar por WhatsApp</a><details style='margin-top:10px'><summary class='mut'>Cambiar la direcci\u00f3n de la p\u00e1gina</summary><input id='u_base' value='${esc(uBase())}' style='width:100%;margin-top:6px'></details></div>`:''}
<button id='u_ok' class='p' style='width:100%;margin-top:10px' ${uSv==='saving'?'disabled':''}>${uSv==='saving'?'Guardando...':uSv==='saved'?'Guardado \u2713':'Guardar'}</button>${e._old?`<button id='u_del' style='width:100%;margin-top:8px;color:var(--bad)'>${uArm?'Toca otra vez para eliminar':'Eliminar usuario'}</button>`:''}</div>`
:`<button id='u_new' class='p' style='width:100%;margin:10px 0 6px'>+ Nuevo usuario</button><button id='rl_open' style='width:100%;margin:0 0 10px'>Permisos por categoría</button><div class='card'>${list||`<p class='mut'>${US_OK?'Sin usuarios.':'Cargando...'}</p>`}</div>`}</div>`}
let uSv='',US_OK=false;
const uTop=()=>{const w=$('#umod');if(w&&w.firstElementChild)w.firstElementChild.scrollTop=0};
function uBtn(){const b=$('#u_ok');if(!b)return;b.disabled=uSv==='saving';b.textContent=uSv==='saving'?'Guardando...':uSv==='saved'?'Guardado \u2713':'Guardar'}
async function uSave(){if(uSv==='saving')return;const row=uForm();if(!row.correo||!row.clave)return toast('Escribe correo y clave');
  const was=!!(uEd&&uEd._old),prev=uEd;uSv='saving';uEd=Object.assign({},uEd,row,{_old:true});uPaint();
  try{const l=$('#u_lnk');if(l)l.scrollIntoView({block:'center'})}catch(e){}
  let r;try{r=await Promise.race([rpc('us_set',{row}),new Promise((_,no)=>setTimeout(()=>no(new Error('TO')),25000))])}catch(e){
    if(String(e&&e.message)==='TO'){try{const c=await rpc('us_list',{});const k0=row.correo.toLowerCase();r=c.ok&&(c.users||[]).some(x=>String(x.correo).toLowerCase()===k0&&String(x.clave)===String(row.clave))?{ok:true}:{ok:false,error:'No hubo respuesta del servidor. Revisa tu conexi\u00f3n y vuelve a intentar'}}catch(x){r={ok:false,error:'No hubo respuesta del servidor. Revisa tu conexi\u00f3n y vuelve a intentar'}}}
    else r={ok:false,error:emsg(e)}}
  if(!r.ok){uSv='';uEd=Object.assign({},uEd,{_old:was});if($('#umod'))uPaint();return toast(r.error||'No se pudo guardar')}
  const k=row.correo.toLowerCase(),i=US.findIndex(x=>x.correo.toLowerCase()===k);if(i>=0)US[i]=Object.assign({},US[i],row);else US.push(Object.assign({},row));
  uSv='saved';uBtn();setTimeout(()=>{if(uSv==='saved'){uSv='';uBtn()}},2200);
  const mine=ME.abierto||(CR&&CR.c===k);if(mine){CR={c:k,k:row.clave};credSave();who().catch(()=>{})}
  render()}
async function uOpen(){uEd=null;uArm=false;uMode='users';uPaint();
  try{const r=await rpc('us_list',{});if(!r.ok)return toast(r.error||'No se pudo');Object.assign(ROLN,r.rn||{});US=r.users;US_OK=true;US_URL=r.url||'';US_BASE=cleanB(r.base);if(r.base&&cleanB(r.base)!==String(r.base).trim())rpc('base_set',{base:US_BASE});if($('#umod')&&!uEd&&uMode==='users')uPaint()}catch(e){toast(emsg(e))}}
function uForm(){const g=s=>($(s)||{}).value||'';return{correo:g('#u_c').trim(),nombre:g('#u_n').trim(),rol:ME.abierto?'admin':g('#u_r'),clave:g('#u_k').trim(),trabajos:''}}
document.addEventListener('change',e=>{if(e.target.id==='u_r'){$('#u_d').textContent=ROLDX(e.target.value)}});
document.addEventListener('input',e=>{if(e.target.id==='u_base'){US_BASE=cleanB(e.target.value);if(uEd){const l=$('#u_lnk');if(l)l.value=uLink(uEd);const a=$('#u_wa');if(a)a.href='https://wa.me/?text='+encodeURIComponent(uMsg(uEd))}}});
document.addEventListener('change',async e=>{if(e.target.id==='u_base'){const r=await rpc('base_set',{base:cleanB(e.target.value)});toast(r.ok?'Direcci\u00f3n guardada':(r.error||'No se pudo guardar'))}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id&&e.target.id.startsWith('lg_')){const b=$('#lg_ok');if(b)b.click()}});
document.addEventListener('click',async e=>{const g=s=>e.target.closest&&e.target.closest(s);let el;
  if(g('#mbtn'))return drawer(true);
  if(e.target.id==='drw'||g('#drw_x'))return drawer(false);
  if(g('#drw_out'))return salir();
  if(g('#drw_us')){drawer(false);return uOpen()}
  if(g('#u_x')){const d=$('#umod');if(d)d.remove();uMode='users';return}
  if(g('#rl_open')){uMode='roles';if(RL){uPaint();uTop();return}const d=$('#umod');if(d)d.innerHTML="<div><div class='row'><b style='font-size:20px'>Permisos por categor\u00eda</b><button id='rl_x'>Volver</button></div><p class='mut'>Cargando...</p></div>";const r=await rpc('roles_get',{});if(!r.ok){uMode='users';uPaint();return toast(r.error||'No se pudo')}RL=r.roles;Object.assign(ROLN,r.rn||{});if(uMode==='roles'&&$('#umod'))uPaint();return}
  if(g('#rl_x')){uMode='users';uPaint();return uTop()}
  if(g('#rl_add')){const i=$('#rl_nn'),nm=(i&&i.value||'').trim();if(nm.length<2)return toast('Escribe el nombre de la categor\u00eda');let r;try{r=await rpc('roles_new',{nombre:nm})}catch(x){r={ok:false,error:emsg(x)}}if(!r.ok)return toast(r.error||'No se pudo crear');RL=r.roles;Object.assign(ROLN,r.rn||{});uPaint();toast('Categor\u00eda creada \u2713');return}
  if(el=g('[data-rdel]')){const k=el.dataset.rdel;if(el.dataset.arm!=='1'){el.dataset.arm='1';el.textContent='Toca otra vez para borrar';return}let r;try{r=await rpc('roles_del',{rol:k})}catch(x){r={ok:false,error:emsg(x)}}if(!r.ok){el.dataset.arm='';el.textContent='Borrar esta categor\u00eda';return toast(r.error||'No se pudo borrar')}RL=r.roles;delete ROLN[k];uPaint();toast('Categor\u00eda borrada');return}
  if(el=g('[data-rsave]')){const k=el.dataset.rsave,ve=[...document.querySelectorAll("[data-rv^='"+k+"|']:checked")].map(x=>x.dataset.rv.split('|')[1]).join(','),pm=TABN.map(([t])=>t+':'+[...document.querySelectorAll("[data-rp^='"+k+"|"+t+"|']:checked")].map(x=>x.dataset.rp.split('|')[2]).join('')).join(';');
    if(el.disabled)return;el.disabled=true;el.textContent='Guardando...';let r;try{r=await rpc('roles_set',{rol:k,ve,permisos:pm})}catch(x){r={ok:false,error:emsg(x)}}el.disabled=false;if(!r.ok){toast(r.error||'No se pudo guardar');el.textContent='Guardar '+ROLN[k];return}RL=r.roles;el.textContent='Guardado \u2713';setTimeout(()=>{if(el.isConnected)el.textContent='Guardar '+ROLN[k]},2000);if(ME.rol===k){who().then(render)}return}
  if(g('#u_new')){uEd={correo:'',nombre:'',rol:ME.abierto?'admin':'ver',clave:'',trabajos:''};uArm=false;uPaint();return uTop()}
  if(el=g('[data-ue]')){const u=US.find(x=>x.correo===el.dataset.ue);uEd=Object.assign({_old:true},u);uArm=false;uPaint();return uTop()}
  if(g('#u_gen')){const c='abcdefghjkmnpqrstuvwxyz23456789';let k='';for(let i=0;i<6;i++)k+=c[Math.floor(Math.random()*c.length)];$('#u_k').value=k;return}
  if(g('#u_copy')){const i=$('#u_lnk');i.focus();i.select();let ok=false;try{ok=document.execCommand('copy')}catch(x){}if(!ok&&navigator.clipboard)try{await navigator.clipboard.writeText(i.value);ok=true}catch(x){}return toast(ok?'Link copiado':'Mant\u00e9n presionado el link para copiarlo')}
  if(g('#u_ok'))return uSave();
  if(g('#u_del')){if(!uArm){uArm=true;return uPaint()}const r=await rpc('us_del',{correo:uEd.correo});if(!r.ok){uArm=false;uPaint();return toast(r.error||'No se pudo')}
    if(CR&&CR.c===uEd.correo.toLowerCase())return salir();toast('Usuario eliminado');return uOpen()}
  if(g('#lg_ok')){const c=$('#lg_c').value.trim().toLowerCase(),k=$('#lg_k').value.trim(),m=$('#lg_m');if(!c||!k){m.textContent='Escribe correo y clave';return}
    CR={c,k};m.textContent='Verificando...';try{const r=await rpc('whoami',{});if(r.ok){credSave();$('#lgin').style.display='none';arrancar()}else{CR=null;m.textContent='Correo o clave incorrectos'}}catch(err){m.textContent='No se pudo conectar'}}
});
(async()=>{
  let t=null;try{t=localStorage.getItem('th')}catch(e){}
  setTheme(t==='dark'||t==='light'?t:'light');
  render();
  db=(HAS_GS||CFG.url)?mkdb():null;
  if(!db){loaded=true;render();return}
  arrancar();
})();

window.__p=(window.__p||[]).concat('Pa6');