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
const OFFSEL='#add,#tadd,#tnew,#njob,#n_ok,#a_ok,#tnou,#jdel,#del,[data-st],#r_add,#m_save,#m_slash,#mn_move,#mn_del,#m_ok,#m_clr,#m_nmb,#m_nmu,#m_draw,#m_hacer,#t_rev,.lblbtn,.chk,#drw_us,#u_ok,[data-rsave],#rp_send,#at_del,[data-adel]';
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
{const _rpc0=rpc;rpc=function(a,pl){const p=_rpc0.apply(this,arguments);if(REPLAY||!/^(whoami|list|att_list|rpt_list|rpt_photo|plan_get|us_list|roles_get)$/.test(a))return p;return Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(new Error('Sin respuesta (conexión lenta)')),a==='rpt_photo'||a==='plan_get'?60000:20000))])}}
function rowOf(c,id,o){
  if(c==='jobs'){const l=o.last||{};return{id,nombre:o.name||'',estado:o.state||'',creado:o.created||'',no_updates:o.nou?'TRUE':'FALSE',categoria:o.cat||'',ult_work:l.work||'',ult_update:l.upd||'',ult_exp:l.exp||'',plano_id:o.bg||'',plano_alto:o.mh||'',calles:o.streets||'',ft:o.ft||'',pdf_id:o.pdf||'',pdf_nombre:o.pdfn||'',compania:o.comp||'',anot_id:o.aid||'',anot_por:o.apor||'',anot_cuando:o.acu||'',anot_pgs:o.apg||'',tel_miembros:o.tel||'',precio_ft:o.pft||''}}
  return{id,trabajo_id:o.job||'',estado:o.state||'',numero_original:o.num||id,update1:o.u1||'',update2:o.u2||'',update3:o.u3||'',estatus:o.status||'sin_revisar',work:o.work||'',update:o.upd||'',expiracion:o.exp||'',descripcion:o.addr||'',nota:o.note||'',tramo:o.pts||'',respuestas:JSON.stringify(o.resp||[]),historial:JSON.stringify(o.log||[]),marcas:o.mk||''}}
function objOf(c,r){const js=(v,d)=>{try{return v?JSON.parse(v):d}catch{return d}};
  if(c==='jobs')return{id:r.id,name:String(r.nombre??'').toUpperCase(),state:r.estado,created:r.creado,nou:r.no_updates==='TRUE',cat:r.categoria||'',last:{work:r.ult_work,upd:r.ult_update,exp:r.ult_exp},bg:r.plano_id,mh:Number(r.plano_alto)||0,streets:r.calles,ft:r.ft||'',pdf:r.pdf_id||'',pdfn:r.pdf_nombre||'',comp:String(r.compania||'').toUpperCase(),aid:r.anot_id||'',apor:r.anot_por||'',acu:r.anot_cuando||'',apg:r.anot_pgs||'',tel:r.tel_miembros||'',pft:r.precio_ft||''};
  return{id:r.id,num:r.numero_original||r.id,job:r.trabajo_id,state:r.estado,u1:r.update1,u2:r.update2,u3:r.update3,status:r.estatus||'sin_revisar',work:r.work,upd:r.update,exp:r.expiracion,addr:r.descripcion,note:r.nota,mk:r.marcas||'',pts:r.tramo,resp:js(r.respuestas,[]),log:js(r.historial,[])}}
/* planos: en memoria solo los ultimos 3 (antes se cargaban TODOS y el celular se quedaba sin memoria); el resto vive en la copia local */
const PLK=[];function plKeep(id){const i=PLK.indexOf(id);if(i>=0)PLK.splice(i,1);PLK.push(id);while(PLK.length>3){const o=PLK.shift();if(PL[o])PL[o]=undefined}}
function planSrc(id){if(!id)return '';if(PL[id]){plKeep(id);return PL[id]}if(PL[id]===undefined){PL[id]=null;
  const set=v=>{PL[id]=v;plKeep(id);if(view==='mapa')render()};
  const fromCache=()=>cget('pl:'+id).then(v=>{if(v)set(v);else PL[id]=undefined}).catch(()=>{PL[id]=undefined});
  const fromNet=()=>rpc('plan_get',{id}).then(r=>{if(r.ok){const v='data:'+r.mime+';base64,'+r.data;cput('pl:'+id,v);set(v)}else fromCache()}).catch(fromCache);
  if(offNow()){fromCache();return ''}
  cget('pl:'+id).then(v=>{if(v)set(v);else fromNet()}).catch(fromNet)}return ''}
let PFB=false;const PFD=new Set();
function prefetchPlans(){if(PFB||REPLAY||offNow())return;PFB=true;const ids=[...new Set(J.map(j=>j.bg).filter(x=>x&&!PFD.has(x)))];let i=0;
  const nx=async()=>{if(offNow()||i>=ids.length){PFB=false;return}const id=ids[i++];
    try{const c=await cget('pl:'+id);if(!c){const r=await rpc('plan_get',{id});if(r.ok)cput('pl:'+id,'data:'+r.mime+';base64,'+r.data);await new Promise(r=>setTimeout(r,1500))}PFD.add(id)}catch(e){}nx()};nx()}
let ctm=null,CERR=false;
function showConn(msg,ok){const c=$('#conn');if(!c)return;clearTimeout(ctm);c.style.display='block';c.style.background=ok?'#e3f6ea':'var(--bad2)';c.style.color=ok?'#14532d':'var(--bad)';c.innerHTML=esc(msg)+(ok?'':" <button id='rtry' style='margin-top:6px;padding:6px 12px;font-size:14px'>Reintentar</button>");if(ok)ctm=setTimeout(()=>{c.style.display='none'},4000)}
const emsg=e=>{const m=String((e&&e.message)||e||'');if(!m||/failed to fetch|network|load failed|timeout|no respondi|offline|ERR_|script\.google|Google Sheets/i.test(m))return 'Sin internet o la conexión está muy lenta. Revisa tu señal y toca Reintentar.';return m.replace(/Google Sheets/gi,'Base de Datos')};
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
  if(navigator.onLine===false){if(!loaded){if(!(await loadSnap())){loaded=true;showConn('Sin conexión y sin copia guardada. Abre la app una vez con internet.',false)}offBar();render()}return}
  try{
    const full=FORCE>0&&(FORCE=0,1)||first||CERR||FC||!loaded||!LV||(++PN%4===0);const r=await Promise.race([rpc('list',{v:full?'':LV}),new Promise((_,no)=>setTimeout(()=>no(new Error('La Base de Datos no respondió en 20 segundos')),20000))]);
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
function setTheme(t){document.documentElement.setAttribute('data-theme',t);MS.dark=t==='dark';try{localStorage.setItem('th',t)}catch(e){}const b=$('#th');if(b)b.textContent=t==='dark'?'☀':'☾'}
setInterval(()=>{const c=$('#sv');if(!c)return;const o=offNow();c.textContent=o?'Solo ver':pend>0?'Guardando...':CERR?'Sin guardar':'Guardado';c.className='sv '+(o?'w':pend>0?'w':CERR?'e':'ok');c.style.display=o||CERR?'':'none'},400);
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
let RL=null,uMode='users';const RLB=['editor','master','supervisor','cuadrilla','ver'];const RLK=()=>RLB.concat(Object.keys(RL||{}).filter(k=>!RLB.includes(k)&&k!=='admin'));const ROLDX=k=>ROLD[k]||'Categoría creada por ti. Lo que ve y puede hacer se define en "Permisos por categoría".';
document.documentElement.lang='es';{const m=document.createElement('meta');m.name='google';m.content='notranslate';document.head.appendChild(m)}
(function(){
  const st=document.createElement('style');
  st.textContent='body.v-nc #tadd,body.v-nc #tnew,body.v-nc #njob,body.v-nc #add,body.v-nc #m_hacer,body.v-nce #m_slash,body.v-nce #m_save,body.v-nce #m_sel,body.v-ne #tnou,body.v-ne .lblbtn,body.v-ne #mn_move,body.v-nb #jdel,body.v-nb #mn_del,body.s-nb #del,body.s-ne #sx_dt,body.s-ne #sx_upd,body.s-nb #sx_del,body.r-cu #njob,body.v-nc #a_ok{display:none!important}body.r-nd #t_rev{display:none!important}#offbar{padding:9px 14px;background:#ffe8a3;color:#4a3300;border-bottom:1px solid #e6c766;font-size:14px;font-weight:700;text-align:center;line-height:1.35}#offbar button{margin-left:8px;padding:4px 12px;font-size:13px;background:#fff;color:#4a3300;border-color:#e6c766}body.off #sheet :is(input,select,textarea):disabled,body.off #c_proc,body.off #c_fin{pointer-events:none;opacity:.7}header>div{flex-shrink:0}#logo{min-width:0;flex-shrink:1;object-fit:contain}body.v-ne #c_proc,body.v-ne #c_fin,body.s-ne #sheet :is(input,select,textarea,button):not(#x):not(#cp){pointer-events:none;opacity:.6}body.v-all #main::before{content:"Solo consulta: en esta pesta\\f1 a no puedes crear, borrar ni cambiar updates.";display:block;margin:10px 16px 0;padding:8px 12px;border-radius:12px;background:var(--card);border:1px solid var(--line);color:var(--mut);font-size:13px}';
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
function mkMenu(){if($('#mbtn'))return;const g=document.querySelector('header>div');if(!g)return;const b=document.createElement('button');b.id='mbtn';b.setAttribute('aria-label','Menú');b.style.cssText='width:42px;height:42px;padding:0;display:flex;align-items:center;justify-content:center';b.innerHTML="<svg width='22' height='22' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round'><path d='M4 7h16M4 12h16M4 17h16'/></svg>";g.appendChild(b)}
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
const VMA_BUILD={n:'79',h:'98c1fdb',t:'2026-12-18T04:12:17Z'};/*VMA_BUILD*/
function vmaVer(){try{const d=new Date(VMA_BUILD.t);return 'PR #'+VMA_BUILD.n+' · '+d.toLocaleString('es',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})}catch(e){return 'PR #'+VMA_BUILD.n}}
function drawer(open){let d=$('#drw');if(d)d.remove();if(!open)return;
  d=document.createElement('div');d.id='drw';d.style.cssText='position:fixed;inset:0;z-index:40;background:rgba(10,5,2,.55);display:flex;justify-content:flex-end';
  const nm=ME.nombre||ME.correo||'Admin',ini=String(nm).trim().split(/\s+/).slice(0,2).map(x=>x[0]||'').join('').toUpperCase()||'A';
  const it=(id,ic,tx,cl)=>`<button id='${id}' class='dr-it ${cl||''}'>${ic}<span>${tx}</span><i>›</i></button>`;
  d.innerHTML=`<div style='width:min(290px,85%);height:100%;background:var(--bg);border-left:2px solid var(--acc);padding:16px;overflow:auto'><div class='row'><b style='font-size:18px'>Menú</b>${ME.rol==='admin'?`<span id='drw_v' title='Versión de la app y cuándo se actualizó' style='margin-left:8px;margin-right:auto;font-size:10.5px;color:var(--mut);opacity:.75;letter-spacing:.02em;white-space:nowrap'>${esc(vmaVer())}</span>`:''}<button id='drw_x' class='dr-x' aria-label='Cerrar'>✕</button></div>
<div class='dr-me'><div class='av2'>${esc(ini)}</div><div style='min-width:0'><b>${esc(nm)}</b><span>${esc(ROLN[ME.rol]||ME.rol)}${ME.correo?' · '+esc(ME.correo):''}</span></div></div>
${wkCan()?it('drw_wk',DRI.wk,'Trabajadores'):''}
${ME.rol==='admin'?it('drw_us',DRI.us,'Usuarios'):''}
${ME.abierto?`<p class='mut'>Todavía no hay usuarios: cualquiera con el link entra como Admin. Crea tu usuario en "Usuarios" para activar los roles.</p>`:it('drw_out',DRI.out,'Cerrar sesión','out')}</div>`;
  document.body.appendChild(d)}
function mostrarLogin(){let d=$('#lgin');if(d&&d.style.display!=='none')return;if(!d){d=document.createElement('div');d.id='lgin';d.style.cssText='position:fixed;inset:0;z-index:60;background:var(--bg);display:flex;align-items:center;justify-content:center;padding:20px';document.body.appendChild(d)}
  d.innerHTML=`<div class='card' style='width:100%;max-width:380px'><b style='font-size:20px'>Entrar</b><p class='mut'>Escribe tu correo y tu clave. Si no las tienes, pídeselas al administrador.</p><input id='lg_c' type='text' inputmode='email' autocomplete='username' autocapitalize='off' placeholder='Correo' value='${esc((CR&&CR.c)||'')}' style='width:100%;margin:6px 0'><input id='lg_k' type='password' autocomplete='current-password' placeholder='Clave' style='width:100%;margin:6px 0'><div id='lg_m' class='red' style='min-height:20px;font-size:14px'></div><button id='lg_ok' class='p' style='width:100%'>Entrar</button></div>`;d.style.display='flex'}
async function who(){try{const r=await rpc('whoami',{});if(r.ok){ME=r;Object.assign(ROLN,r.rn||{});if(CR){credSave();urlSave()}if(!(ME.ve||[]).includes(view)&&ME.ve&&ME.ve.some(v=>v!=='wk')){view=ME.ve.find(v=>v!=='wk')}aplicar();mkMenu();render();if(ME.rol==='admin'&&!ME.abierto&&!window.__pf){window.__pf=1;setTimeout(async()=>{try{if(offNow())return;const a=await rpc('us_list',{});if(a.ok&&!US_OK){US=a.users;US_WK=a.wks||[];US_OK=true;US_URL=a.url||'';US_BASE=cleanB(a.base)}const b=await rpc('roles_get',{});if(b.ok&&!RL)RL=b.roles}catch(e){}},4000)}return true}if(r.error==='login'){mostrarLogin();return false}}catch(e){setTimeout(who,3000)}return true}
async function arrancar(){await credLoad();if(!loaded&&!REPLAY){try{if(await loadSnap()){aplicar();mkMenu();render()}}catch(e){}}if(!(await who()))return;await pull(true);if(!started){started=true;setInterval(()=>pull(false),12000)}}
const TABN=[['tickets','Trabajos'],['alltk','Tickets'],['mapa','Mapa'],['asis','Panel Admin'],['rep','Asistencia'],['repo','Reportes'],['drl','Driles'],['wk','Trabajadores'],['ofi','Oficina (entrar a Driles y Panel Admin)']];
function uPerm(u){const all=['tickets','mapa','alltk','rep','asis','repo'];let ve=['tickets','mapa','alltk'],perm={tickets:'',mapa:'',alltk:'',rep:'',asis:'',repo:''};if(u.rol==='editor'||u.rol==='cuadrilla'||!u.rol){if(u.ve==='-')ve=[];else if(u.ve)ve=u.ve.split(',');if(u.permisos){u.permisos.split(';').forEach(p=>{const kv=p.split(':');if(all.includes(kv[0]))perm[kv[0]]=kv[1]||''})}else{const ed=(u.pestanas===''||u.pestanas===undefined)&&u.rol==='editor'?all:(u.pestanas||'').split(',');all.forEach(t=>{if(ed.includes(t))perm[t]='ec'})}}return{ve,perm}}
const rlHtml=()=>{const row=(k,t,l)=>{const cf=RL[k]||{ve:'',permisos:''},ve=(cf.ve||'').split(',').includes(t),lt=((cf.permisos||'').split(';').find(p=>p.split(':')[0]===t)||'').split(':')[1]||'';
  return `<div style='margin:8px 0 2px;font-weight:700'>${l}</div><div style='display:flex;gap:14px;flex-wrap:wrap'><label style='display:flex;align-items:center;gap:6px'><input type='checkbox' data-rv='${k}|${t}' ${ve?'checked':''} style='width:auto'>Ve</label>${k==='ver'||t==='ofi'?'':[['e','Editar'],['c','Crear'],['b','Borrar']].concat(t==='rep'?[['f','Cambiar fecha'],['o','Solo los suyos']]:[]).concat(t==='tickets'?[['d','Abrir el detalle del trabajo'],['a','Editar PDF del plano'],['v','Ver precio por FT']]:[]).concat(t==='asis'?[['p','Ver pagos']]:[]).concat(t==='repo'?[['i','Ver informe PDF de driles']]:[]).map(([x,n])=>`<label style='display:flex;align-items:center;gap:6px'><input type='checkbox' data-rp='${k}|${t}|${x}' ${lt.includes(x)?'checked':''} style='width:auto'>${n}</label>`).join('')}</div>`};
  return `<div><div class='row'><b style='font-size:20px'>Permisos por categoría</b><button id='rl_x'>Volver</button></div><p class='mut'>Admin siempre tiene acceso a todo. En las demás categorías marca qué pestañas ve y qué puede hacer en cada una. Lo que no marques, solo lo podrá ver. Cada persona toma los permisos de su categoría.</p>
<div class='card' style='margin-bottom:12px'><b>Crear categoría nueva</b><div style='display:flex;gap:8px;margin-top:8px'><input id='rl_nn' placeholder='Ej: Ingenieros, Dibujantes...' maxlength='40' style='flex:1;min-width:0'><button class='p' id='rl_add' style='white-space:nowrap'>+ Crear</button></div></div>${RLK().map(k=>`<div class='card'><b style='font-size:17px'>${esc(ROLN[k]||k)}</b>${(RL[k]&&RL[k].custom)?`<span class='chip' style='margin-left:8px'>Creada por ti</span>`:''}${TABN.map(([t,l])=>row(k,t,l)).join('')}<button class='p' data-rsave='${k}' style='width:100%;margin-top:12px'>Guardar ${esc(ROLN[k]||k)}</button>${(RL[k]&&RL[k].custom)?`<button data-rdel='${k}' style='width:100%;margin-top:8px;color:#d62f27'>Borrar esta categoría</button>`:''}</div>`).join('')}</div>`};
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
<div class='lbl'>Trabajador<select id='u_t'><option value=''>Ninguno</option>${[...new Set(US_WK.concat(e.trabajador?[e.trabajador]:[]))].sort().map(n=>`<option ${n===e.trabajador?'selected':''}>${esc(n)}</option>`).join('')}</select></div>
<p class='mut'>Si eliges un trabajador, en Asistencia esta persona solo verá y registrará la asistencia de ese trabajador.</p>
<div class='lbl'>Clave<input id='u_k' value='${esc(e.clave||'')}' placeholder='Mínimo 4'></div><button id='u_gen' style='width:100%;margin-bottom:8px'>Generar clave</button>
<p class='mut'>Lo que ve y puede hacer esta persona depende de su categoría (menú Usuarios › Permisos por categoría).</p>
${e._old?`<div class='card'><b>Link personal</b><p class='mut'>Envíaselo a esta persona. Al abrirlo entra sola, sin escribir nada. En iPhone: Compartir → Agregar a pantalla de inicio.</p><input id='u_lnk' readonly value='${esc(uLink(e))}' style='width:100%'><button id='u_copy' style='width:100%;margin-top:8px'>Copiar link</button><a id='u_wa' target='_blank' rel='noopener' href='https://wa.me/?text=${encodeURIComponent(uMsg(e))}' style='display:block;text-align:center;text-decoration:none;margin-top:8px;padding:11px;border-radius:12px;background:#1f9d55;color:#fff;font-weight:700'>Enviar por WhatsApp</a><details style='margin-top:10px'><summary class='mut'>Cambiar la dirección de la página</summary><input id='u_base' value='${esc(uBase())}' style='width:100%;margin-top:6px'></details></div>`:''}
<button id='u_ok' class='p' style='width:100%;margin-top:10px' ${uSv==='saving'?'disabled':''}>${uSv==='saving'?'Guardando...':uSv==='saved'?'Guardado ✓':'Guardar'}</button>${e._old?`<button id='u_del' style='width:100%;margin-top:8px;color:var(--bad)'>${uArm?'Toca otra vez para eliminar':'Eliminar usuario'}</button>`:''}</div>`
:`<button id='u_new' class='p' style='width:100%;margin:10px 0 6px'>+ Nuevo usuario</button><button id='rl_open' style='width:100%;margin:0 0 10px'>Permisos por categoría</button><div class='card'>${list||`<p class='mut'>${US_OK?'Sin usuarios.':'Cargando...'}</p>`}</div>`}</div>`}
let uSv='',US_OK=false,US_WK=[];
const uTop=()=>{const w=$('#umod');if(w&&w.firstElementChild)w.firstElementChild.scrollTop=0};
function uBtn(){const b=$('#u_ok');if(!b)return;b.disabled=uSv==='saving';b.textContent=uSv==='saving'?'Guardando...':uSv==='saved'?'Guardado ✓':'Guardar'}
async function uSave(){if(uSv==='saving')return;const row=uForm();if(!row.correo||!row.clave)return toast('Escribe correo y clave');
  const was=!!(uEd&&uEd._old),prev=uEd;uSv='saving';uEd=Object.assign({},uEd,row,{_old:true});uPaint();
  try{const l=$('#u_lnk');if(l)l.scrollIntoView({block:'center'})}catch(e){}
  let r;try{r=await Promise.race([rpc('us_set',{row}),new Promise((_,no)=>setTimeout(()=>no(new Error('TO')),25000))])}catch(e){
    if(String(e&&e.message)==='TO'){try{const c=await rpc('us_list',{});const k0=row.correo.toLowerCase();r=c.ok&&(c.users||[]).some(x=>String(x.correo).toLowerCase()===k0&&String(x.clave)===String(row.clave))?{ok:true}:{ok:false,error:'No hubo respuesta del servidor. Revisa tu conexión y vuelve a intentar'}}catch(x){r={ok:false,error:'No hubo respuesta del servidor. Revisa tu conexión y vuelve a intentar'}}}
    else r={ok:false,error:emsg(e)}}
  if(!r.ok){uSv='';uEd=Object.assign({},uEd,{_old:was});if($('#umod'))uPaint();return toast(r.error||'No se pudo guardar')}
  const k=row.correo.toLowerCase(),i=US.findIndex(x=>x.correo.toLowerCase()===k);if(i>=0)US[i]=Object.assign({},US[i],row);else US.push(Object.assign({},row));
  uSv='saved';uBtn();setTimeout(()=>{if(uSv==='saved'){uSv='';uBtn()}},2200);
  const mine=ME.abierto||(CR&&CR.c===k);if(mine){CR={c:k,k:row.clave};credSave();who().catch(()=>{})}
  render()}
async function uOpen(){uEd=null;uArm=false;uMode='users';uPaint();
  try{const r=await rpc('us_list',{});if(!r.ok)return toast(r.error||'No se pudo');Object.assign(ROLN,r.rn||{});US=r.users;US_WK=r.wks||[];US_OK=true;US_URL=r.url||'';US_BASE=cleanB(r.base);if(r.base&&cleanB(r.base)!==String(r.base).trim())rpc('base_set',{base:US_BASE});if($('#umod')&&!uEd&&uMode==='users')uPaint()}catch(e){toast(emsg(e))}}
function uForm(){const g=s=>($(s)||{}).value||'';return{correo:g('#u_c').trim(),nombre:g('#u_n').trim(),rol:ME.abierto?'admin':g('#u_r'),clave:g('#u_k').trim(),trabajos:'',trabajador:g('#u_t')}}
document.addEventListener('change',e=>{if(e.target.id==='u_r'){$('#u_d').textContent=ROLDX(e.target.value)}});
['input','change'].forEach(ev=>document.addEventListener(ev,e=>{const t=$('#u_t');if(e.target.id!=='u_n'||!t||(t.value&&!t.dataset.auto))return;const v=e.target.value.trim().toLowerCase(),w=US_WK.find(n=>n.toLowerCase()===v)||'';t.value=w;t.dataset.auto=w?'1':''}));   // usuario nuevo: el campo Trabajador toma solo el trabajador con el mismo nombre
document.addEventListener('input',e=>{if(e.target.id==='u_base'){US_BASE=cleanB(e.target.value);if(uEd){const l=$('#u_lnk');if(l)l.value=uLink(uEd);const a=$('#u_wa');if(a)a.href='https://wa.me/?text='+encodeURIComponent(uMsg(uEd))}}});
document.addEventListener('change',async e=>{if(e.target.id==='u_base'){const r=await rpc('base_set',{base:cleanB(e.target.value)});toast(r.ok?'Dirección guardada':(r.error||'No se pudo guardar'))}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id&&e.target.id.startsWith('lg_')){const b=$('#lg_ok');if(b)b.click()}});
document.addEventListener('click',async e=>{const g=s=>e.target.closest&&e.target.closest(s);let el;
  if(g('#mbtn'))return drawer(true);
  if(e.target.id==='drw'||g('#drw_x'))return drawer(false);
  if(g('#drw_out'))return salir();
  if(g('#drw_us')){drawer(false);return uOpen()}
  if(g('#u_x')){const d=$('#umod');if(d)d.remove();uMode='users';return}
  if(g('#rl_open')){uMode='roles';if(RL){uPaint();uTop();return}const d=$('#umod');if(d)d.innerHTML="<div><div class='row'><b style='font-size:20px'>Permisos por categoría</b><button id='rl_x'>Volver</button></div><p class='mut'>Cargando...</p></div>";const r=await rpc('roles_get',{});if(!r.ok){uMode='users';uPaint();return toast(r.error||'No se pudo')}RL=r.roles;Object.assign(ROLN,r.rn||{});if(uMode==='roles'&&$('#umod'))uPaint();return}
  if(g('#rl_x')){uMode='users';uPaint();return uTop()}
  if(g('#rl_add')){const i=$('#rl_nn'),nm=(i&&i.value||'').trim();if(nm.length<2)return toast('Escribe el nombre de la categoría');let r;try{r=await rpc('roles_new',{nombre:nm})}catch(x){r={ok:false,error:emsg(x)}}if(!r.ok)return toast(r.error||'No se pudo crear');RL=r.roles;Object.assign(ROLN,r.rn||{});uPaint();toast('Categoría creada ✓');return}
  if(el=g('[data-rdel]')){const k=el.dataset.rdel;if(el.dataset.arm!=='1'){el.dataset.arm='1';el.textContent='Toca otra vez para borrar';return}let r;try{r=await rpc('roles_del',{rol:k})}catch(x){r={ok:false,error:emsg(x)}}if(!r.ok){el.dataset.arm='';el.textContent='Borrar esta categoría';return toast(r.error||'No se pudo borrar')}RL=r.roles;delete ROLN[k];uPaint();toast('Categoría borrada');return}
  if(el=g('[data-rsave]')){const k=el.dataset.rsave,ve=[...document.querySelectorAll("[data-rv^='"+k+"|']:checked")].map(x=>x.dataset.rv.split('|')[1]).join(','),pm=TABN.map(([t])=>t+':'+[...document.querySelectorAll("[data-rp^='"+k+"|"+t+"|']:checked")].map(x=>x.dataset.rp.split('|')[2]).join('')).join(';');
    if(el.disabled)return;el.disabled=true;el.textContent='Guardando...';let r;try{r=await rpc('roles_set',{rol:k,ve,permisos:pm})}catch(x){r={ok:false,error:emsg(x)}}el.disabled=false;if(!r.ok){toast(r.error||'No se pudo guardar');el.textContent='Guardar '+ROLN[k];return}RL=r.roles;el.textContent='Guardado ✓';setTimeout(()=>{if(el.isConnected)el.textContent='Guardar '+ROLN[k]},2000);if(ME.rol===k){who().then(render)}return}
  if(g('#u_new')){uEd={correo:'',nombre:'',rol:ME.abierto?'admin':'ver',clave:'',trabajos:''};uArm=false;uPaint();return uTop()}
  if(el=g('[data-ue]')){const u=US.find(x=>x.correo===el.dataset.ue);uEd=Object.assign({_old:true},u);uArm=false;uPaint();return uTop()}
  if(g('#u_gen')){const c='abcdefghjkmnpqrstuvwxyz23456789';let k='';for(let i=0;i<6;i++)k+=c[Math.floor(Math.random()*c.length)];$('#u_k').value=k;return}
  if(g('#u_copy')){const i=$('#u_lnk');i.focus();i.select();let ok=false;try{ok=document.execCommand('copy')}catch(x){}if(!ok&&navigator.clipboard)try{await navigator.clipboard.writeText(i.value);ok=true}catch(x){}return toast(ok?'Link copiado':'Mantén presionado el link para copiarlo')}
  if(g('#u_ok'))return uSave();
  if(g('#u_del')){if(!uArm){uArm=true;return uPaint()}const r=await rpc('us_del',{correo:uEd.correo});if(!r.ok){uArm=false;uPaint();return toast(r.error||'No se pudo')}
    if(CR&&CR.c===uEd.correo.toLowerCase())return salir();toast('Usuario eliminado');return uOpen()}
  if(g('#lg_ok')){const c=$('#lg_c').value.trim().toLowerCase(),k=$('#lg_k').value.trim(),m=$('#lg_m');if(!c||!k){m.textContent='Escribe correo y clave';return}
    CR={c,k};m.textContent='Verificando...';try{const r=await rpc('whoami',{});if(r.ok){credSave();$('#lgin').style.display='none';arrancar()}else{CR=null;m.textContent='Correo o clave incorrectos'}}catch(err){m.textContent='No se pudo conectar'}}
});
/* Pa7: Reporte de entrada/salida (supervisores) y Asistencia (oficina) */
const AT={pn:0,pend:0,v:'',wk:[],as:[],hoy:'',when:0,ok:false,busy:false,err:'',cached:false,sig:''};
const RF={geoErr:'',open:false,edit:null,eInit:'',arm:false,tipo:'',ty:false,hora:'',tt:false,fecha:'',rep:null,obs:'',q:'',sel:new Set(),done:null,sending:false,geo:null,hist:false,dd:false};
const AV={sel:new Set(),wk:'cur',f:'',t:{},open:new Set(),mgr:false,arm:'',txt:'',ren:'',rv:''};
const DN=['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'],MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const CATS={h:{n:'Horas',c:'#5f7a96',s:'●',r:'1 a 3,99 h'},m:{n:'Medio día',c:'#d99a00',s:'◐',r:'4 a 5,99 h'},c:{n:'Día completo',c:'#1f9d55',s:'✓',r:'6 a 9 h'},x:{n:'Extras',c:'#7c4dff',s:'+',r:'9,1 h o más'},r:{n:'Revisar',c:'#d62f27',s:'!',r:''},o:{n:'En obra',c:'#c2570f',s:'•',r:''}};
const hasF=()=>((ME.perm||{}).rep||'').includes('f');
const dayTxt=(d,h)=>{const p=[];if(d>0)p.push(fdd(d)+(d===1?' día':' días'));if(h>0.004)p.push(fh(h)+' h');return p.length?p.join(' y '):'0 días'};
const TZ=16;
function mapThumb(lat,lng,sz){lat=+lat;lng=+lng;if(!isFinite(lat)||!isFinite(lng))return '';const n=Math.pow(2,TZ),x=(lng+180)/360*n,r=lat*Math.PI/180,y=(1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*n,xt=Math.floor(x),yt=Math.floor(y),h=sz/2,px=x*256,py=y*256;
  const xs=[xt,(x-xt<.5?xt-1:xt+1)],ys=[yt,(y-yt<.5?yt-1:yt+1)];let im='';xs.forEach(tx=>ys.forEach(ty=>{im+=`<img loading='lazy' alt='' src='https://tile.openstreetmap.org/${TZ}/${tx}/${ty}.png' style='position:absolute;width:256px;height:256px;left:${(h-(px-tx*256)).toFixed(1)}px;top:${(h-(py-ty*256)).toFixed(1)}px;max-width:none' onerror='this.style.display="none"'>`}));
  return `<a target='_blank' rel='noopener' href='https://www.google.com/maps?q=${encodeURIComponent(lat+','+lng)}' title='Abrir en el mapa' style='display:block;flex:none;position:relative;width:${sz}px;height:${sz}px;border-radius:14px;overflow:hidden;background:#d9d4cc;border:1px solid var(--line)'>${im}<span style='position:absolute;left:${h-7}px;top:${h-20}px;width:14px;height:14px;border-radius:50% 50% 50% 0;background:#d62f27;transform:rotate(-45deg);border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.4)'></span><i style='position:absolute;right:2px;bottom:0;font-size:8px;font-style:normal;color:#333;background:rgba(255,255,255,.7);padding:0 2px'>© OSM</i></a>`}
const pad2=n=>String(n).padStart(2,'0');
const hmm=s=>{const m=/^(\d{1,2}):(\d{2})/.exec(s||'');return m?(+m[1])*60+(+m[2]):null};
const fh=n=>n.toFixed(2).replace('.',',');
const fdd=n=>String(Math.round(n*2)/2).replace('.',',');
const catOf=h=>{const v=Math.round(h*100)/100;if(v>=9.1)return'x';if(v>=6)return'c';if(v>=4)return'm';if(v>=1)return'h';return'r'};
const pdt=s=>{const a=String(s).split('-').map(Number);return new Date(Date.UTC(a[0],a[1]-1,a[2]))};
const dsr=d=>d.toISOString().slice(0,10);
const monOf=s=>{const d=pdt(s);d.setUTCDate(d.getUTCDate()-((d.getUTCDay()+6)%7));return dsr(d)};
const addD=(s,n)=>{const d=pdt(s);d.setUTCDate(d.getUTCDate()+n);return dsr(d)};
const isoW=s=>{const d=pdt(s);d.setUTCDate(d.getUTCDate()-((d.getUTCDay()+6)%7)+3);const j=new Date(Date.UTC(d.getUTCFullYear(),0,4));j.setUTCDate(j.getUTCDate()-((j.getUTCDay()+6)%7));return 1+Math.floor((d-j)/6048e5)};
const fdl=s=>{const d=pdt(s);return DN[(d.getUTCDay()+6)%7]+' '+d.getUTCDate()+' '+MES[d.getUTCMonth()]};
const wrs=m=>{const a=pdt(m),b=pdt(addD(m,6));return a.getUTCDate()+(a.getUTCMonth()===b.getUTCMonth()?'':' '+MES[a.getUTCMonth()].slice(0,3))+'–'+b.getUTCDate()+' '+MES[b.getUTCMonth()].slice(0,3)};
const wrange=m=>{const a=pdt(m),b=pdt(addD(m,6));return a.getUTCDate()+(a.getUTCMonth()===b.getUTCMonth()?'':' '+MES[a.getUTCMonth()])+' – '+b.getUTCDate()+' '+MES[b.getUTCMonth()]};
const nowHM=()=>{const d=new Date();return pad2(d.getHours())+':'+pad2(d.getMinutes())};
const hoyS=()=>AT.hoy||today();
const byName=(a,b)=>a.name.localeCompare(b.name,'es');
const IC_IN="<svg width='17' height='17' viewBox='0 0 24 24' fill='none' stroke='#1f9d55' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M10 17l5-5-5-5M15 12H3M15 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4'/></svg>";
const IC_OUT="<svg width='17' height='17' viewBox='0 0 24 24' fill='none' stroke='#d62f27' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9'/></svg>";
const IC_LOCK="<svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><rect x='4' y='11' width='16' height='10' rx='2'/><path d='M8 11V7a4 4 0 0 1 8 0v4'/></svg>";
const IC_PIN="<svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.800 12 21 12 21z'/><circle cx='12' cy='9.5' r='2.5'/></svg>";
const IC_USER="<svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1M16 11l2 2 4-4'/></svg>";
(function(){const st=document.createElement('style');st.textContent=`
.rp-seg{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0}
.rp-seg button{padding:16px 8px;font-size:18px;border-radius:16px;display:flex;align-items:center;justify-content:center;gap:8px}
.rp-seg button.on{background:linear-gradient(135deg,var(--acc2),var(--acc));border-color:transparent;color:#fff;box-shadow:0 6px 16px color-mix(in srgb,var(--acc) 38%,transparent)}
.rp-seg button.on svg{stroke:#fff}
.as-chips{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.wd-bt{width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:11px 14px;border-radius:14px;font-weight:700;font-size:14px;background:var(--card);border:1.5px solid var(--line);color:var(--ink)}.wd-bt svg{transition:transform .2s;color:#573721}.wd-bt.open{border-color:#8a5a33}.wd-bt.open svg{transform:rotate(180deg)}
.wd-pn{margin-top:8px;border:1.5px solid #8a5a33;border-radius:16px;padding:10px;background:color-mix(in srgb,#f6cfa6 14%,var(--card));box-shadow:0 10px 26px -12px rgba(47,32,22,.45)}
.wd-pn input{width:100%;box-sizing:border-box}.wd-ac{display:flex;gap:8px;margin:8px 0}.wd-ac button{flex:1;padding:7px;font-size:13px;border-radius:10px}
.wd-ls{max-height:min(46vh,320px);overflow-y:auto;display:flex;flex-direction:column;gap:4px;-webkit-overflow-scrolling:touch}
.wd-r{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:10px;text-align:left;background:var(--card);border:1px solid var(--line);font-size:14px;width:100%}
.wd-ck{width:20px;height:20px;flex:none;border-radius:6px;border:1.5px solid #8a5a33;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:800;color:#fff}
.wd-r.on{background:linear-gradient(135deg,#2f2016,#573721);color:#f6cfa6;border-color:#573721}.wd-r.on .wd-ck{background:#e8903a;border-color:#e8903a}
.wd-nm{flex:1}.wd-r small{font-size:12px;opacity:.7}.wd-r.dis{opacity:.45}
.wd-ok{width:100%;margin-top:8px;padding:9px}
.wd-sel{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.wd-tag{padding:5px 10px;border-radius:999px;font-size:13px;background:linear-gradient(135deg,#2f2016,#573721);color:#f6cfa6;border:0}.wd-tag b{opacity:.7;margin-left:2px}
.as-chip{border-radius:999px;padding:9px 15px;font-weight:700;font-size:15px;background:var(--card);border:1.5px solid var(--line);color:var(--ink)}
.as-chip.on{background:linear-gradient(135deg,var(--acc2),var(--acc));border-color:transparent;color:#fff;box-shadow:0 3px 10px color-mix(in srgb,var(--acc) 35%,transparent)}
.as-chip.dis{opacity:.55;border-style:dashed}.as-chip small{font-weight:600;opacity:.85;margin-left:4px}
.as-lock{display:inline-flex;align-items:center;gap:6px;padding:11px 14px;border-radius:12px;background:var(--card);border:1.5px solid var(--line);font-weight:700;width:100%}
.as-lg{display:flex;align-items:center;gap:8px;padding:9px 12px;border-radius:14px;font-size:14px;text-align:left;border-width:1.5px}
.as-lg i{width:12px;height:12px;border-radius:50%;flex:none}.as-lg b{font-size:16px;margin-left:auto}
.as-lg.on{background:color-mix(in srgb,var(--c) 16%,var(--card));border-color:var(--c)}
.as-legend{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}
.as-wk{display:flex;gap:8px;align-items:center;margin:8px 0}.as-wk select{flex:1;min-width:0;font-weight:700}.as-wk button{width:44px;padding:10px 0}
.as-wh{display:flex;align-items:center;gap:8px;margin:22px 0 8px;font-weight:800;font-size:18px;letter-spacing:.2px}.as-wh span{color:var(--mut);font-weight:600;font-size:14px}
.as-hd{display:flex;align-items:center;gap:8px;padding:11px 14px;background:linear-gradient(135deg,#2f2016,#573721);color:#f6cfa6;font-weight:700;font-size:15px;cursor:pointer;border-radius:18px}.as-hd svg{color:#f0913a}.as-hd b.nm{color:#fff;font-weight:800;font-size:16px}
.as-hd .tot{margin-left:auto;white-space:nowrap}
.as-card{padding:0;overflow:hidden}
.as-strip{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;padding:10px 12px 4px}
.as-cell{border-radius:11px;padding:6px 0 5px;text-align:center;font-size:12px;color:var(--mut);background:color-mix(in srgb,var(--line) 55%,transparent);border:1.5px solid transparent;cursor:pointer;line-height:1.25}
.as-cell b{display:block;font-size:13px;color:var(--ink)}
.as-cell.k{background:color-mix(in srgb,var(--c) 18%,var(--card));border-color:color-mix(in srgb,var(--c) 55%,transparent)}
.as-day{display:flex;align-items:center;gap:10px;padding:11px 14px;border-top:1px solid var(--line);cursor:pointer;transition:background .15s}
.as-day:hover{background:color-mix(in srgb,var(--acc) 7%,transparent)}
.as-bd{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;flex:none}
.as-day .h{flex:1;min-width:0}.as-day .h b{font-size:17px}.as-day .h div{font-size:13px;color:var(--mut)}
.as-day .t{text-align:right;font-size:15px;font-weight:700;display:grid;gap:2px}.as-day .t div{display:flex;align-items:center;gap:6px;justify-content:flex-end}
.as-x{padding:4px 14px 12px;border-top:1px dashed var(--line);font-size:14px}
.as-rec{display:flex;gap:8px;align-items:flex-start;padding:8px 0;border-bottom:1px solid var(--line)}.as-rec:last-child{border:0}
.as-rec a{color:var(--acc2);font-weight:700;text-decoration:none}
.as-empty{text-align:center;color:var(--mut);padding:26px 10px}
.as-kpi{display:flex;gap:10px;flex-wrap:wrap;margin:6px 0 2px}.as-kpi div{flex:1;min-width:90px;padding:10px 12px;border-radius:14px;background:var(--card);border:1px solid var(--line)}.as-kpi b{display:block;font-size:22px}.as-kpi span{font-size:12px;color:var(--mut)}
body.off #rp_send,body.off #wk_add{opacity:.6}
.as-sel{width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;margin:8px 0 10px;padding:11px 14px;border-radius:14px;background:var(--card);border:1.5px solid var(--line);color:var(--ink);font-size:16px;text-align:left}
.as-sel .lb{display:flex;align-items:center;gap:10px;min-width:0}.as-sel .lb b{font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.as-sel .lb svg{color:var(--acc2);flex:none}.as-sel .cv{color:var(--mut);font-size:15px}
.as-chips{flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x proximity;margin:10px -16px;padding:4px 16px 8px;-webkit-overflow-scrolling:touch;scrollbar-width:none}
.as-chips::-webkit-scrollbar{display:none}
.as-chips .as-chip{flex:none;scroll-snap-align:start;display:flex;align-items:center;gap:8px;padding:6px 14px 6px 6px;font-size:14px;white-space:nowrap}
.as-chips .as-chip.all{padding:9px 16px;position:sticky;left:0;z-index:2;box-shadow:6px 0 8px -4px var(--bg)}
.as-chips .as-chip.all:not(.on){background:var(--card)}
.av{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:12px;font-weight:800;letter-spacing:.3px;background:color-mix(in srgb,var(--acc) 16%,var(--card));color:var(--acc2);flex:none}
.as-chip.on .av{background:rgba(255,255,255,.25);color:#fff}
.as-tb{width:44px;height:44px;padding:0;border-radius:14px;display:flex;align-items:center;justify-content:center;background:var(--card);border:1.5px solid var(--line);color:var(--ink)}
.as-tb.p{background:linear-gradient(135deg,var(--acc2),var(--acc));border-color:transparent;color:#fff;box-shadow:0 3px 9px color-mix(in srgb,var(--acc) 40%,transparent)}
.as-kpi{margin:2px 0 0}.as-kpi div{padding:6px 11px;flex:none;min-width:0;border-radius:12px}.as-kpi b{font-size:18px}.as-kpi span{font-size:12px}
.as-calc{margin-left:auto;flex:none;width:38px;height:38px;padding:0;border-radius:12px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,var(--acc2),var(--acc));color:#fff;border:0;box-shadow:0 3px 9px color-mix(in srgb,var(--acc) 45%,transparent)}
.as-wk2{display:flex;gap:6px;align-items:center;margin:8px 0 10px}.as-wk2 .as-wk{flex:1 1 auto;min-width:0;margin:0;gap:4px}.as-wk2 .as-wk select{font-size:13.5px;padding:10px 2px;text-align:center;text-align-last:center;text-overflow:clip;-webkit-appearance:none;appearance:none;background-image:none}.as-wk2 .as-wk button{width:34px;flex:none}
.as-wk2 .as-sel{width:auto;flex:none;max-width:38%;margin:0;padding:10px 9px;font-size:13.5px;gap:4px}.as-wk2 .as-sel .lb{gap:6px}
.as-kpi div b{font-size:16px;display:inline;margin-right:6px}.as-kpi div span{font-size:12px}
.wn-sm{display:inline-block;border-radius:999px;padding:2px 9px;font-size:12px;font-weight:700;line-height:1.35;background:color-mix(in srgb,var(--acc) 10%,var(--card));border:1px solid color-mix(in srgb,var(--acc) 30%,var(--line));color:var(--ink)}
.as-hd{gap:10px}
.py-pdf{flex:none;width:40px;height:40px;padding:0;border:0;border-radius:12px;display:flex;align-items:center;justify-content:center;background:linear-gradient(145deg,#ee4b3f,#b3201a);box-shadow:0 3px 9px rgba(214,47,39,.35)}.py-pdf svg{width:26px;height:26px}.py-pdf[disabled]{opacity:.4;box-shadow:none}
.as-ok{margin-left:auto;flex:none;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#1f9d55;box-shadow:0 0 0 3px rgba(31,157,85,.25)}.as-ok+.as-calc{margin-left:0}.as-hd .as-ok svg{color:#fff}
`;document.head.appendChild(st)})();

/* ---- datos ---- */
function attSet(r){if(Array.isArray(r.oficios))AT.ofi=r.oficios;AT.wk=(r.workers||[]).map(x=>({id:x.nombre,name:x.nombre,on:!/^(no|n|0|false|inactivo)$/i.test((x.activo||'').trim()),pago:x.pago||'',ocup:x.ocupacion||'',hist:(()=>{try{return JSON.parse(x.hist||'{}')||{}}catch(e){return{}}})()}));
  AT.as=(r.rows||[]).map(x=>({id:x.id,fecha:x.fecha,hora:x.hora,tipo:x.tipo,wid:x.trabajador,name:x.trabajador,rep:x.reporta,rid:x.reporte,obs:x.obs,lat:x.lat,lng:x.lng,mail:x.correo,at:x.creado,mod:x.modificado||'',modp:x.mod_por||'',vis:x.visto===undefined?(rnOff()?'1':''):x.visto,chg:x.cambios||'',proc:x.procesado||'',dp:x.del_pide||''}));
  AT.hoy=r.hoy||'';AT.ok=true;AT.err=''}
async function attCache(){const c=await cget('pl:asis');if(!c||!c.r)return false;attSet(c.r);AT.when=c.when||0;AT.cached=true;return true}
async function attLoad(force){if(AT.busy||AT.pend>0)return;if(!force&&AT.ok&&!AT.cached&&Date.now()-AT.when<20000)return;AT.busy=true;
  try{
    if(!AT.ok&&!offNow()&&(await attCache())){rr(false);wkPaint()}
    if(offNow()){if(!(await attCache()))AT.err='Sin conexión y sin copia guardada. Abre esta pestaña una vez con internet.'}
    else{const r=await rpc('att_list',{v:force===true&&AT.force?'':AT.v});AT.force=false;if(!r.ok)throw new Error(r.error||'error');
      if(r.same&&AT.ok&&!AT.cached){AT.when=Date.now();AT.busy=false;return}AT.v=r.v||'';
      const sig=(r.rows||[]).length+'|'+((r.rows||[]).slice(-1)[0]||{}).id+'|'+(r.workers||[]).map(w=>w.nombre+w.activo+(w.pago||'')+(w.hist||'')+(w.ocupacion||'')).join(',')+'|'+r.hoy+'|'+(r.rows||[]).filter(x=>x.visto).length+'|'+(r.rows||[]).map(x=>(x.procesado||'')+(x.del_pide||'')).join('')+'|'+(r.rows||[]).map(x=>x.modificado||'').sort().pop();
      const ch=sig!==AT.sig||AT.cached||!AT.ok;AT.sig=sig;attSet(r);AT.when=Date.now();AT.cached=false;cput('pl:asis',{when:AT.when,r});
      AT.busy=false;if(ch){rr(false);wkPaint()}return}
  }catch(e){if(!(await attCache()))AT.err=emsg(e)}
  AT.busy=false;rr(false);wkPaint()}
const attOK=()=>!!(ME&&ME.ve&&(ME.ve.includes('rep')||ME.ve.includes('asis')));
function atDays(){const m=new Map();
  AT.as.forEach(r=>{const k=r.wid+'|'+r.fecha;let d=m.get(k);if(!d){d={key:k,wid:r.wid,name:r.name,fecha:r.fecha,in:null,out:null,rows:[]};m.set(k,d)}d.rows.push(r);const t=hmm(r.hora);if(t==null)return;
    if(r.tipo==='entrada'){if(d.in==null||t<d.in)d.in=t}else{if(d.out==null||t>d.out)d.out=t}});
  const hoy=hoyS();
  m.forEach(d=>{d.h=0;if(d.in!=null&&d.out!=null&&d.out>d.in){d.h=(d.out-d.in)/60;d.cat=catOf(d.h);if(d.cat==='r')d.why='Menos de 1 hora'}
    else if(d.in!=null&&d.out==null&&d.fecha===hoy)d.cat='o';
    else{d.cat='r';d.why=d.in==null?'Falta la entrada':d.out==null?'Falta la salida':'La salida es antes que la entrada'}});
  return [...m.values()]}

/* ---- ubicacion (sin mostrarla en el formulario) ---- */
const GEOQ=new Map();let GEOWHY='';
window.addEventListener('message',e=>{const d=e.data;if(!d||(d.v811!=='geo_ack'&&d.v811!=='geo_r')||(W&&e.origin!==W))return;const q=GEOQ.get(d.id);if(!q)return;
  if(d.v811==='geo_ack'){q.ack=true;return}GEOQ.delete(d.id);if(!d.ok)GEOWHY='denied';q.fin(d.ok?{lat:d.lat,lng:d.lng,acc:d.acc}:null)});
function getGeo(ms){GEOWHY='';return new Promise(res=>{let done=false;const fin=v=>{if(!done){done=true;res(v)}};setTimeout(()=>{if(!done&&!GEOWHY)GEOWHY='slow';fin(null)},ms||9000);
  const own=()=>{try{navigator.geolocation.getCurrentPosition(p=>fin({lat:p.coords.latitude,lng:p.coords.longitude,acc:p.coords.accuracy}),()=>{if(!GEOWHY)GEOWHY='denied';fin(null)},{enableHighAccuracy:true,timeout:Math.max(4000,(ms||9000)-500),maximumAge:60000})}catch(e){GEOWHY='unavailable';fin(null)}};
  if(W&&!REPLAY){const id=++wid,q={fin,ack:false};GEOQ.set(id,q);try{window.top.postMessage({v811:'geo',id},W)}catch(e){GEOQ.delete(id);return own()}
    setTimeout(()=>{if(!q.ack&&GEOQ.delete(id)){GEOWHY='old';own()}},1800);return}
  own()})}
function geoWarm(){if(offNow())return;getGeo(20000).then(g=>{if(g){RF.geo=g;if(RF.geoErr){RF.geoErr='';rr(false)}}})}

/* ---- pintar ---- */
function rr(force){if(view!=='rep'&&view!=='asis')return;const m=$('#main');if(!m)return;const ae=document.activeElement;
  if(!force&&ae&&m.contains(ae)&&/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName))return;
  const y=window.scrollY;document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===view));
  m.innerHTML=view==='rep'?vRep():vAsis();m.dataset.v=view;window.scrollTo(0,y)}
{const _r=render;render=function(){const m=$('#main');if(view==='rep'||view==='asis'){if(m&&m.dataset.v===view)return;if(m)return rr(true)}if(m)m.dataset.v=view;return _r.apply(this,arguments)}}
{const _s=salir,_a=arrancar;
 salir=function(){AT.v='';AT.ok=false;AT.as=[];AT.wk=[];AT.sig='';AT.cached=false;RF.sel=new Set();RF.done=null;RF.rep=null;RF.open=false;RF.edit=null;RS.day='';AV.sel=new Set();const m=$('#main');if(m)m.dataset.v='';return _s.apply(this,arguments)};
 arrancar=async function(){const r=await _a.apply(this,arguments);if(attOK())attLoad(true);return r}}
setInterval(()=>{if((view==='rep'||view==='asis')&&!offNow()&&!document.hidden){if(++AT.pn%3===0)AT.force=true;attLoad(true)}},20000);
setInterval(()=>{if(view!=='rep'&&view!=='asis'&&attOK()&&!offNow()&&!document.hidden){if(++AT.pn%2===0)AT.force=true;attLoad(true)}},60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){FORCE=1;AT.force=true;if((view==='rep'||view==='asis'))attLoad(true)}});

const RS={day:'',wk:'',ox:new Set(),cl:new Set()},DNL=['lunes','martes','miércoles','jueves','viernes','sábado','domingo'],MESL=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const fdlong=s=>{const d=pdt(s);return DNL[(d.getUTCDay()+6)%7]+' '+d.getUTCDate()+' de '+MESL[d.getUTCMonth()]};
const cap1=t=>t.charAt(0).toUpperCase()+t.slice(1);
const ridOf=r=>r.rid||('L'+r.fecha+'|'+r.tipo+'|'+r.hora+'|'+r.rep);
function atReports(){const m=new Map();AT.as.forEach(r=>{const k=ridOf(r);let g=m.get(k);if(!g){g={rid:k,fecha:r.fecha,tipo:r.tipo,hora:r.hora,rep:r.rep,obs:r.obs,lat:r.lat,lng:r.lng,names:[],at:r.at||'',mod:'',modp:'',vis:'1',chg:'',proc:'',dp:'',adm:false};m.set(k,g)}if(!r.vis)g.vis='';if(r.vis==='A')g.adm=true;if(r.proc)g.proc=r.proc;if(r.dp&&!g.dp)g.dp=r.dp;if(r.mod&&String(r.mod)>String(g.mod)){g.mod=r.mod;g.modp=r.modp}if(r.chg&&!g.chg)g.chg=r.chg;g.names.push(r.name);if(!g.lat&&r.lat){g.lat=r.lat;g.lng=r.lng}});
  return [...m.values()].map(g=>(g.names.sort((a,b)=>a.localeCompare(b,'es')),g))}
const aMod=g=>!!g.mod;
const aP=g=>{const s=g.mod?String(g.mod):String(g.at||'');return s>=RN.CUT&&!rnIsSeen('as',g.rid,s)&&!g.adm};
const aTag=g=>aP(g)?(aMod(g)?`<span class='rp-new mod${rnBl()}'>Modificación</span>`:`<span class='rp-new${rnBl()}'>Nuevo</span>`):'';
const chgBox=(raw,mod)=>{if(!mod)return '';let c=null;try{c=JSON.parse(raw||'')}catch(e){}if(!c)return '';const l=c.l||[];
  return `<div class='chg'><div class='chg-h'><b>✎ Qué se modificó</b><i>${esc(c.por||'')}${c.cuando?' · '+esc(rpStamp(c.cuando)):''}</i></div>${l.length?l.map(x=>`<div class='chg-r'><span>${esc(x.k)}</span><u>${esc(x.a)}</u><em>→</em><b>${esc(x.d)}</b></div>`).join(''):`<div class='chg-r'><span>Se guardó sin cambiar datos</span></div>`}</div>`};
const hdrNew=(h,b)=>`<div class='row' style='align-items:center;gap:10px'>${h.replace(/^<h1>/,"<h1 style='margin:0'>")}${b}</div>`;

const wkCards=(R,attr,nw)=>{const m=new Map();R.forEach(r=>{const w=monOf(r.fecha);const o=m.get(w)||{n:0,x:false};o.n++;if(nw&&nw(r))o.x=true;m.set(w,o)});
  return `<div class='wk-grid'>`+[...m.keys()].sort().reverse().map(w=>{const o=m.get(w);return `<button class='wk-c' ${attr}='${w}'>${o.x?"<u class='wk-nw'></u>":''}<i>S${isoW(w)}</i><b>${wrs(w)}</b><span>${o.n} reporte${o.n===1?'':'s'}</span></button>`}).join('')+`</div>`};
const wkHead=(w,attr)=>`<div class='wk-h'><button ${attr}='1'>‹ Semanas</button><div><b>Semana ${isoW(w)}</b><span>${wrange(w)}</span></div></div>`;
function vRep(){return RF.open?vForm():vLista()}
function vLista(){
  const head=`<h1>Asistencia</h1>`;
  if(!AT.ok)return head+`<div class='card as-empty'>${AT.err?`${esc(AT.err)}<br><button id='at_retry' style='margin-top:10px'>Reintentar</button>`:'Cargando...'}</div>`;
  const R=atReports(),hoy=hoyS(),can=cap('rep','c'),ed=cap('rep','e'),bor=cap('rep','b');
  const nb=can?`<button id='rp_new' class='tkb p'>+ Nuevo</button>`:'',newBtn=can?`<div style='display:flex;justify-content:flex-end;margin:6px 0'>${nb}</div>`:'';
  if(RS.day){const d=RS.day,dr=R.filter(g=>g.fecha===d),en=dr.filter(g=>g.tipo==='entrada').sort((a,b)=>a.hora.localeCompare(b.hora)),sa=dr.filter(g=>g.tipo==='salida').sort((a,b)=>a.hora.localeCompare(b.hora));
    const card=g=>`<div class='rp-card'><div class='rp-top' data-ra='${esc(g.rid)}' style='align-items:center;cursor:pointer'><div class='a'><b>${esc(g.hora)}${aMod(g)?"<span class='rp-mdf'>Modificado</span>":aTag(g)}</b><div class='s'>${IC_USER} <span>Reporta: ${esc(g.rep||'—')}</span></div></div>${procBtn('as',g.rid,!!g.proc)}<span class='rp-pl g' style='background:rgba(31,157,85,.35);color:#c8f5d9'>${g.names.length} trabajador${g.names.length===1?'':'es'}</span></div><div class='rp-bd'><div style='display:flex;gap:12px;align-items:flex-start'><div style='flex:1;min-width:0'><div style='display:flex;flex-wrap:wrap;gap:4px'>${g.names.map(n=>`<span class='wn-sm'>${esc(n)}</span>`).join('')}</div>${g.obs?`<div style='margin-top:8px'>${esc(g.obs)}</div>`:''}<div class='row' style='margin-top:10px'><span class='mut'>${g.lat&&g.lng?`<a target='_blank' rel='noopener' style='color:var(--acc2);font-weight:700;text-decoration:none' href='https://www.google.com/maps?q=${encodeURIComponent(g.lat+','+g.lng)}'>${IC_PIN} Ver ubicación</a>`:'Sin ubicación'}</span>${ed?`<button data-re='${esc(g.rid)}' style='padding:7px 14px;font-size:13.5px'>Editar</button>`:''}</div></div>${g.lat&&g.lng?mapThumb(g.lat,g.lng,84):''}</div>${RS.ox&&!RS.cl.has(g.rid)?chgBox(g.chg,aMod(g)):''}${cap('rep','b')?`<div class='xdl'><button type='button' data-xdel='asis|${esc(g.rid)}' aria-label='Borrar reporte'>${ICT}<span>Borrar</span></button></div>`:''}</div>`;
    const sec=(t,l,ic)=>`<div class='rp-sec dy-sec'>${ic} ${t} <i>${l.length} reporte${l.length===1?'':'s'}</i></div>`+(l.length?l.map(card).join(''):`<div class='card as-empty'>Sin reportes de ${t.toLowerCase().slice(0,-1)||''}</div>`);
    return `<div class='dy-st'><button data-rday='' aria-label='Volver a la semana'>‹ Semana</button><b>${esc(cap1(fdlong(d)))}</b>${d===hoy?`<span class='dy-hoy'>Hoy</span>`:''}</div>${newBtn}<div class='rp-tiles' style='grid-template-columns:repeat(3,1fr)'><div class='rp-tl'><b style='color:#1f9d55'>${en.length}</b><span>Entradas</span></div><div class='rp-tl'><b style='color:var(--bad)'>${sa.length}</b><span>Salidas</span></div><div class='rp-tl'><b>${new Set(en.flatMap(g=>g.names)).size}</b><span>Trabajadores</span></div></div>${sec('Entradas',en,IC_IN)}${sec('Salidas',sa,IC_OUT)}`}
  if(!R.length)return hdrNew(head,nb)+`<div class='card as-empty'>Aún no hay reportes.</div>`;
  if(!RS.wk||!R.some(g=>monOf(g.fecha)===RS.wk)){RS.wk='';return hdrNew(head,nb)+`<p class='mut' style='margin-top:6px'>Toca una semana para ver sus reportes.</p>`+wkCards(R,'data-wkc',aP)}
  const days=[...new Set(R.map(g=>g.fecha))].filter(d=>monOf(d)===RS.wk).sort().reverse();
  return hdrNew(head,nb)+wkHead(RS.wk,'data-wkb')+days.map(d=>{const dr=R.filter(g=>g.fecha===d),ne=dr.filter(g=>g.tipo==='entrada').length,ns=dr.length-ne;
    const dt=pdt(d);return `<div class='rp-day' data-rday='${d}'><div class='rp-dt'><b>${dt.getUTCDate()}</b><span>${MESL[dt.getUTCMonth()].slice(0,3)}</span></div><div class='rp-dm'><b>${esc(cap1(DNL[(dt.getUTCDay()+6)%7]))}${d===hoy?' · Hoy':''}</b><div>Semana ${isoW(d)}</div>${dr.some(g=>aP(g)&&!aMod(g))?"<span class='rp-new'>Nuevo</span>":''}${dr.some(g=>aP(g)&&aMod(g))?"<span class='rp-new mod'>Modificación</span>":''}<div class='rp-pills'><span class='rp-pl g'>${IC_IN} ${ne} entrada${ne===1?'':'s'}</span><span class='rp-pl rd'>${IC_OUT} ${ns} salida${ns===1?'':'s'}</span></div></div></div>`}).join('')+(AT.cached?`<p class='mut'>Datos guardados el ${esc(fmtWhen(AT.when))}</p>`:'')}
function vForm(){
  const E=RF.edit?atReports().find(g=>g.rid===RF.edit):null;
  if(RF.edit&&!E){RF.open=false;RF.edit=null;return vLista()}
  if(E&&RF.eInit!==E.rid){RF.eInit=E.rid;RF.tipo=E.tipo;RF.ty=true;RF.hora=E.hora;RF.tt=true;RF.fecha=E.fecha;RF.obs=E.obs||'';RF.sel=new Set(E.names)}
  if(!E&&!RF.ty)RF.tipo=new Date().getHours()<12?'entrada':'salida';
  if(!E&&(!RF.tt||ME.trabajador))RF.hora=nowHM();   // usuario unido a un trabajador: hora de ahora, sin poder cambiarla
  RF.rep=E?E.rep:(ME.nombre||ME.correo||'');
  const canD=hasF(),hoy=hoyS(),f=(canD&&RF.fecha)?RF.fecha:(E?E.fecha:hoy),tipo=RF.tipo,can=E?cap('rep','e'):cap('rep','c');
  const head=`<button data-rback style='padding:8px 14px;margin-bottom:6px'>‹ Volver</button><h1 style='margin:4px 0'>${E?'Editar reporte':'Nuevo reporte'}</h1><p class='mut' style='margin-top:0'>${E?'Los cambios (hora, fecha, tipo, observación y trabajadores) se aplican a todo el reporte':'Entrada y salida de trabajadores'}</p>`;
  if(!AT.ok)return head+`<div class='card as-empty'>${AT.err?esc(AT.err):'Cargando trabajadores...'}</div>`;
  const inRep=n=>E&&E.names.includes(n);
  const ws=AT.wk.filter(w=>w.on||inRep(w.id)).sort(byName),tr=AT.as.filter(r=>r.fecha===f),has=(id,t)=>tr.find(r=>r.wid===id&&r.tipo===t&&(!E||ridOf(r)!==E.rid));
  const elig=w=>tipo==='entrada'||!!tr.find(r=>r.wid===w.id&&r.tipo==='entrada');
  const q=RF.q.trim().toLowerCase(),vis=ws.filter(w=>elig(w)&&(!q||w.name.toLowerCase().includes(q)));
  const fixW=ME.trabajador;if(fixW)RF.sel=new Set([fixW]);   // usuario unido a un trabajador: su nombre fijo, sin poder cambiarlo
  if(!fixW)[...RF.sel].forEach(id=>{if(!ws.some(w=>w.id===id)||has(id,tipo)||!elig({id}))RF.sel.delete(id)});
  const n=RF.sel.size,dl=cap1(fdlong(f)),pool=ws.filter(elig);
  const chips_unused=vis.map(w=>{const h=has(w.id,tipo),on=RF.sel.has(w.id);return `<button class='as-chip ${on?'on':''} ${h?'dis':''}' data-rw='${esc(w.id)}'>${on?'✓ ':''}${esc(w.name)}${h?`<small>✓ ${esc(h.hora)}</small>`:''}</button>`}).join('');
  const rows=vis.map(w=>{const h=has(w.id,tipo),on=RF.sel.has(w.id);return `<button class='wd-r ${on?'on':''} ${h?'dis':''}' data-rw='${esc(w.id)}'><span class='wd-ck'>${on?'✓':''}</span><span class='wd-nm'>${esc(w.name)}</span>${h?`<small>ya tiene ${esc(h.hora)}</small>`:''}</button>`}).join('');
  const selw=ws.filter(w=>RF.sel.has(w.id)).map(w=>`<button class='wd-tag' data-rw='${esc(w.id)}'>${esc(w.name)} <b>×</b></button>`).join('');
  const segDis='';
  return head+
`<div class='rp-seg'><button ${segDis} data-rt='entrada' class='${tipo==='entrada'?'on':''}'>${IC_IN} Entrada</button><button ${segDis} data-rt='salida' class='${tipo==='salida'?'on':''}'>${IC_OUT} Salida</button></div>
<div class='rp-fc'><div class='g2'><div><div class='rp-lb'>Fecha</div>${canD?`<input id='rp_fecha' type='date' value='${esc(f)}' max='${esc(hoy)}' style='width:100%'>`:`<div class='as-lock'>${IC_LOCK} ${f===hoy?'Hoy · ':''}${esc(dl)}</div>`}</div><div><div class='rp-lb'>Hora</div>${ME.trabajador?`<div class='as-lock'>${IC_LOCK} ${esc(RF.hora)}</div>`:`<input id='rp_hora' type='time' value='${esc(RF.hora)}' style='width:100%'>`}</div></div></div>
<div class='rp-fc'><div class='rp-lb'>${IC_USER}Trabajadores${fixW?'':`<i>${n} de ${pool.length}</i>`}</div>
${fixW?`<div class='as-lock'>${IC_LOCK} ${esc(fixW)}</div>`:ws.length&&!pool.length?`<p class='mut'>Todavía nadie tiene entrada ese día. Primero registra la entrada.</p>`:ws.length?`<button id='rp_wd' class='wd-bt ${RF.dd?'open':''}'><span>${n?n+' seleccionado'+(n>1?'s':''):'Elegir trabajadores'}</span><svg viewBox='0 0 24 24' width='18' height='18' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M6 9l6 6 6-6'/></svg></button>${RF.dd?`<div class='wd-pn'><input id='rp_q' placeholder='Buscar trabajador' value='${esc(RF.q)}'><div class='wd-ac'><button id='rp_all'>Elegir todos</button><button id='rp_none'>Ninguno</button></div><div class='wd-ls'>${rows||`<span class='mut' style='padding:10px'>Sin resultados</span>`}</div><button id='rp_wdok' class='p wd-ok'>Listo${n?' ('+n+')':''}</button></div>`:''}${selw?`<div class='wd-sel'>${selw}</div>`:''}`:`<p class='mut'>Todavía no hay trabajadores. Agégalos en la Base de Datos, pestaña Trabajadores (columna nombre).</p>`}</div>
<div class='rp-fc'><div class='rp-lb'>Quién hace el reporte</div><div class='as-lock'>${IC_LOCK} ${esc(RF.rep||'—')}</div><div class='rp-lb' style='margin-top:12px'>Observaciones</div><textarea id='rp_obs' placeholder='Opcional'>${esc(RF.obs)}</textarea></div>
${RF.geoErr?`<div class='card' style='border-color:var(--bad)'><b style='color:var(--bad)'>Falta la ubicación</b><p style='margin:6px 0'>${RF.geoErr==='old'?'Esta app no está al día para pedir la ubicación. Pide al administrador que suba a GitHub los archivos index.html y sw.js más nuevos, y vuelve a abrir la app.':RF.geoErr==='unavailable'?'Este aparato no permite obtener la ubicación.':'Activa la ubicación y permite que la app VMA la use (en el iPhone: Ajustes › Privacidad › Localización). Luego toca Reintentar.'}</p><button id='rp_geo' class='p' style='width:100%'>Reintentar ubicación</button></div>`:''}
${can?`<button id='rp_send' class='p big' ${n&&!RF.sending?'':'style="opacity:.55"'}>${RF.sending?'Guardando...':E?'Guardar cambios · '+n+(n===1?' trabajador':' trabajadores'):'Enviar '+(tipo==='entrada'?'entrada':'salida')+(n?' · '+n+(n===1?' trabajador':' trabajadores'):'')}</button>`:`<div class='card mut'>No tienes permiso para esto.</div>`}
${E&&cap('rep','b')?`<button id='rp_del' class='dng-b'>${ICT} Borrar reporte completo</button>`:''}`}

function vAsis(){
  const head=`<h1>Panel Admin</h1>`;
  if(!AT.ok)return head+`<div class='card as-empty'>${AT.err?`${esc(AT.err)}<br><button id='at_retry' style='margin-top:10px'>Reintentar</button>`:'Cargando...'}</div>`;
  const D=atDays(),hoy=hoyS(),hm=monOf(hoy),canW=cap('asis','c')||cap('asis','b');
  const ws=new Map();AT.wk.forEach(w=>ws.set(w.id,w));AT.as.forEach(r=>{if(!ws.has(r.wid))ws.set(r.wid,{id:r.wid,name:r.name,on:false})});
  const all=[...ws.values()].sort(byName),act=all.filter(w=>w.on||D.some(d=>d.wid===w.id));
  const weeks=[...new Set(D.map(d=>monOf(d.fecha)).concat([hm]))].sort().reverse();
  const wsel=AV.wk==='all'?weeks:[AV.wk==='cur'?hm:AV.wk];
  const scope=AV.sel.size?act.filter(w=>AV.sel.has(w.id)):act;
  const sd=D.filter(d=>wsel.includes(monOf(d.fecha))&&scope.some(w=>w.id===d.wid));
  const cnt={};let tot=0,dtot=0,htot=0;sd.forEach(d=>{cnt[d.cat]=(cnt[d.cat]||0)+1;tot+=d.h||0;dtot+=d.cat==='c'||d.cat==='x'?1:d.cat==='m'?.5:0;if(d.cat==='h')htot+=d.h});
  const opts=weeks.map(m=>`<option value='${m}' ${wsel.length===1&&wsel[0]===m?'selected':''}>S${isoW(m)} · ${wrs(m)}${m===hm?' ●':''}</option>`).join('')+`<option value='all' ${AV.wk==='all'?'selected':''}>Todas las semanas</option>`;
  AV.act=act.map(w=>({id:w.id,name:w.name}));
  const ini=n=>String(n).trim().split(/\s+/).slice(0,2).map(x=>x[0]||'').join('').toUpperCase();
  const wchips=`<button class='as-chip all ${AV.sel.size?'':'on'}' data-aw='*'>Todos</button>`+act.filter(w=>!AV.sel.size||AV.sel.has(w.id)).map(w=>`<button class='as-chip ${AV.sel.has(w.id)?'on':''}' data-aw='${esc(w.id)}'><i class='av'>${esc(ini(w.name))}</i>${esc(w.name)}</button>`).join('');
  const tb=(canPay()&&wsel.length===1?`<button id='as_inf' class='as-tb p' aria-label='Informe de pagos' title='Informe de pagos'>${IC_CALC}</button>`:'')+(wkCan()?`<button id='as_wk_btn' class='as-tb' aria-label='Trabajadores' title='Trabajadores'>${IC_USER}</button>`:'');
  const legend=['h','m','c','x','r'].map(k=>`<button class='as-lg ${AV.f===k?'on':''}' data-af='${k}' style='--c:${CATS[k].c}'><i style='background:${CATS[k].c}'></i><span>${CATS[k].n}${CATS[k].r?`<div class='mut' style='font-size:12px'>${CATS[k].r}</div>`:''}</span><b>${cnt[k]||0}</b></button>`).join('');
  let body='';
  wsel.forEach(wm=>{
    const wd=sd.filter(d=>monOf(d.fecha)===wm&&(!AV.f||d.cat===AV.f));
    const people=scope.filter(w=>wd.some(d=>d.wid===w.id));
    body+=`<div class='as-wh'>Semana ${isoW(wm)} <span>${wrange(wm)}</span></div>`;
    if(!people.length){body+=`<div class='card as-empty'>${AV.f?'No hay días de este tipo.':'Sin registros esta semana.'}</div>`;return}
    people.forEach(w=>{
      const mine=wd.filter(d=>d.wid===w.id).sort((a,b)=>b.fecha.localeCompare(a.fecha)),all7=D.filter(d=>d.wid===w.id&&monOf(d.fecha)===wm);
      const dias=all7.reduce((s,d)=>s+(d.cat==='c'||d.cat==='x'?1:d.cat==='m'?.5:0),0),hrs=all7.reduce((s,d)=>s+(d.cat==='h'?d.h:0),0);
      const key=wm+'|'+w.id,open=key in AV.t?AV.t[key]:true;
      const strip=[0,1,2,3,4,5,6].map(i=>{const f=addD(wm,i),d=all7.find(x=>x.fecha===f);return `<div class='as-cell ${d?'k':''}' ${d?`style='--c:${CATS[d.cat].c}' data-asc='${esc(d.key)}'`:''}>${DN[i][0]}<b>${d?(d.cat==='o'?'•':d.h?fh(d.h).replace(',00',''):'!'):'—'}</b></div>`}).join('');
      body+=`<div class='card as-card'><div class='as-hd' data-awk='${esc(key)}'>${IC_USER}<span style='min-width:0'>Semana ${isoW(wm)} · <b class='nm'>${esc(w.name)}</b> · ${dayTxt(dias,hrs)}</span>${canPay()&&(h=>h['c'+wm]&&h[wm]&&!payWeek(w.id,wm).rev)(((AT.wk.find(x=>x.id===w.id)||{}).hist)||{})?`<span class='as-ok' title='Cierre hecho' aria-label='Cierre hecho'><svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'><path d='m5 12.5 4.5 4.5L19 7.5'/></svg></span>`:''}${canPay()?`<button class='as-calc' data-pay='${esc(key)}' aria-label='Calcular pago' title='Calcular pago'>${IC_CALC}</button>`:''}</div><div class='as-strip'>${strip}</div>
${open?mine.map(d=>dayRow(d)).join(''):`<div class='mut' style='text-align:center;padding:6px 0 10px;font-size:13px'>Toca el nombre para ver los días</div>`}</div>`});
    if(wsel.length===1&&!AV.sel.size&&!AV.f){const sin=scope.filter(w=>!people.includes(w)&&w.on);if(sin.length)body+=`<p class='mut'>Sin registros: ${esc(sin.map(w=>w.name).join(', '))}</p>`}});
  const mgr='';
  return `<div class='row' style='align-items:center;gap:10px'><h1 style='margin:0'>Panel Admin</h1><span style='display:flex;gap:8px'>${tb}</span></div>`+`<p class='mut' style='margin-top:6px'>Horas por día, según la entrada y la salida que reportan los supervisores.${AT.cached?` <b>Datos guardados el ${esc(fmtWhen(AT.when))}.</b>`:''}</p>
<div class='as-wk2'><div class='as-wk'><button data-aw-prev aria-label='Semana anterior'>‹</button><select id='as_wk' aria-label='Semana'>${opts}</select><button data-aw-next aria-label='Semana siguiente'>›</button></div>
<button id='as_ws' class='as-sel' aria-label='Elegir trabajador'><span class='lb'>${AV.sel.size?`<i class='av'>${esc(ini((act.find(w=>AV.sel.has(w.id))||{name:'?'}).name))}</i><b>${esc((act.find(w=>AV.sel.has(w.id))||{name:''}).name)}</b>`:`${IC_USER}<b>Todos</b>`}</span><span class='cv'>▾</span></button></div>
<div class='as-kpi'>${AV.sel.size?`<div><b>${dayTxt(dtot,htot)}</b><span>trabajados</span></div><div><b>${sd.length}</b><span>días con registro</span></div>`:''}<div ${cnt.r?`data-kr='1' style='border-color:var(--bad);cursor:pointer${AV.f==='r'?";background:color-mix(in srgb,var(--bad) 12%,var(--card))":''}'`:''}><b ${cnt.r?"style='color:var(--bad)'":''}>${cnt.r||0}</b><span>por revisar${cnt.r?(AV.f==='r'?' ✕':' ›'):''}</span></div></div>
${body}${mgr}`}
function dayRow(d){const c=CATS[d.cat],op=AV.open.has(d.key),recs=d.rows.slice().sort((a,b)=>(hmm(a.hora)||0)-(hmm(b.hora)||0));
  const t=x=>x==null?'—':pad2(Math.floor(x/60))+':'+pad2(x%60);
  return `<div class='as-day' data-ad='${esc(d.key)}'><div class='as-bd' style='background:${c.c}'>${c.s}</div><div class='h'><b>${d.cat==='o'||(!d.h&&d.cat==='r')?esc(c.n):fh(d.h)+' h'}</b><div>${d.cat==='r'&&d.why?esc(d.why):esc(c.n)} · ${esc(fdl(d.fecha))}</div></div><div class='t'><div>${t(d.out)} ${IC_OUT}</div><div>${t(d.in)} ${IC_IN}</div></div></div>`+
  (op?`<div class='as-x'>${recs.map(r=>`<div class='as-rec'>${r.tipo==='entrada'?IC_IN:IC_OUT}<div style='flex:1;min-width:0'><b>${esc(r.hora)}</b> ${r.tipo==='entrada'?'Entrada':'Salida'} · reporta ${esc(r.rep||'—')}${r.obs?`<div>${esc(r.obs)}</div>`:''}<div class='mut'>${r.lat&&r.lng?`<a target='_blank' rel='noopener' href='https://www.google.com/maps?q=${encodeURIComponent(r.lat+','+r.lng)}'>${IC_PIN} Ver ubicación</a>`:'Sin ubicación'}</div></div></div>`).join('')}</div>`:'')}

/* ---- acciones ---- */
async function rpSend(){
  if(offNow())return drOff('asis');if(RF.sending)return;if(!RF.sel.size)return toast('Elige al menos un trabajador');
  if(!/^\d{1,2}:\d{2}$/.test(RF.hora))return toast('Escribe la hora');
  const tipo=RF.tipo,hora=RF.hora,ed=RF.edit;RF.sending=true;rr(true);
  let g=null;if(!ed){g=RF.geo||(await getGeo(30000));if(!g){RF.sending=false;RF.geoErr=GEOWHY||'denied';rr(true);return toast('Falta la ubicación: no se envió el reporte')}RF.geoErr=''}
  try{const r=ed?await rpc('att_edit',{reporte:ed,tipo,hora,fecha:hasF()?RF.fecha:'',obs:RF.obs.trim(),workers:[...RF.sel]}):await rpc('att_add',{tipo,hora,fecha:hasF()?RF.fecha:'',workers:[...RF.sel],obs:RF.obs.trim(),lat:g?g.lat:'',lng:g?g.lng:''});
    RF.sending=false;if(!r.ok){toast(r.error||'No se pudo guardar');return rr(true)}
    const fe=(hasF()&&RF.fecha)?RF.fecha:(ed?(atReports().find(x=>x.rid===ed)||{}).fecha:hoyS());
    drClr('asis');
    RF.dd=false;RF.open=false;RF.edit=null;RF.eInit='';RF.sel=new Set();RF.obs='';RF.tt=false;RF.ty=false;RF.arm=false;RF.geo=null;RS.day=r.fecha||fe||'';if(ed&&r.reporte&&r.mod)rnMark('as',r.reporte,String(r.mod));
    toast(ed?'Guardado: reporte actualizado':('Guardado: '+(tipo==='entrada'?'entrada enviada':'salida enviada'))+(r.omitidos&&r.omitidos.length?' (ya estaban: '+r.omitidos.join(', ')+')':''));
    if(!ed&&r.rows){r.rows.forEach(x=>AT.as.push({id:x.id,fecha:x.fecha,hora:x.hora,tipo:x.tipo,wid:x.trabajador,name:x.trabajador,rep:x.reporta,rid:x.reporte,obs:x.obs,lat:x.lat,lng:x.lng,mail:x.correo,at:x.creado,mod:x.modificado||'',modp:x.mod_por||'',vis:x.visto===undefined?(rnOff()?'1':''):x.visto,chg:x.cambios||'',proc:'',dp:''}));if(r.rows[0])rnMark('as',r.rows[0].reporte,String(r.rows[0].creado||''));AT.v='';AT.force=true;rr(true);attLoad(true);return}
    AT.v='';AT.force=true;await attLoad(true);rr(true)}
  catch(e){RF.sending=false;toast('No se pudo guardar: '+emsg(e));rr(true)}}
document.addEventListener('click',async e=>{const g=s=>e.target.closest&&e.target.closest(s);let el;
  if(el=g('nav button')){if(el.dataset.v==='rep'||el.dataset.v==='asis'){attLoad(false);if(el.dataset.v==='rep'){RF.open=false;RF.edit=null;RF.eInit='';RS.day='';RS.wk='';setTimeout(()=>rr(true),0)}}return}
  if(view!=='rep'&&view!=='asis')return;
  if(g('#at_retry')){AT.err='';attLoad(true);return}
  if(g('#rp_geo')){const b=g('#rp_geo');b.textContent='Buscando ubicación...';const gg=await getGeo(25000);if(gg){RF.geo=gg;RF.geoErr='';toast('Ubicación lista')}else RF.geoErr=GEOWHY||'denied';return rr(true)}
  if(g('#rp_new')){RF.dd=false;RF.open=true;RF.edit=null;RF.eInit='';RF.sel=new Set();RF.ty=false;RF.tt=false;RF.obs='';RF.q='';RF.fecha=RS.day||'';geoWarm();window.scrollTo(0,0);return rr(true)}
  if(g('[data-wkb]')){RS.wk='';window.scrollTo(0,0);return rr(true)}
  if(el=g('[data-wkc]')){RS.wk=el.dataset.wkc;window.scrollTo(0,0);return rr(true)}
  if(el=g('[data-rday]')){if(!el.dataset.rday&&RS.day)RS.wk=monOf(RS.day);RS.day=el.dataset.rday;window.scrollTo(0,0);return rr(true)}
  if(el=g('[data-ra]')){const k=el.dataset.ra;if(!RS.cl.has(k)){RS.cl.add(k);RS.ox.delete(k)}else{RS.cl.delete(k);RS.ox.add(k);rnOpenedA(k)}return rr(true)}
  if(el=g('[data-re]')){RF.dd=false;RF.open=true;RF.edit=el.dataset.re;RF.eInit='';RF.q='';RF.arm=false;window.scrollTo(0,0);return rr(true)}
  if(g('[data-rback]')){RF.open=false;RF.edit=null;RF.eInit='';RF.arm=false;return rr(true)}
  if(g('#rp_del')){if(offNow())return toast(OFFMSG);return confirmDel('Se borrará este reporte de asistencia completo. No se puede deshacer.',()=>atDoDel(RF.edit))}
  if(el=g('[data-rt]')){RF.tipo=el.dataset.rt;RF.ty=true;if(!RF.edit)RF.sel=new Set();return rr(true)}
  if(el=g('[data-rw]')){const id=el.dataset.rw;if(el.classList.contains('dis'))return toast('Ya tiene '+RF.tipo+' registrada ese día');const L0=$('.wd-ls'),t0=L0?L0.scrollTop:0;RF.sel.has(id)?RF.sel.delete(id):RF.sel.add(id);rr(true);const L1=$('.wd-ls');if(L1)L1.scrollTop=t0;return}
  if(g('#rp_all')){const E=RF.edit?atReports().find(x=>x.rid===RF.edit):null,f=(hasF()&&RF.fecha)?RF.fecha:(E?E.fecha:hoyS());AT.wk.filter(w=>w.on).forEach(w=>{if(!AT.as.some(r=>r.fecha===f&&r.wid===w.id&&r.tipo===RF.tipo&&(!E||ridOf(r)!==E.rid))&&(RF.tipo==='entrada'||AT.as.some(r=>r.fecha===f&&r.wid===w.id&&r.tipo==='entrada')))RF.sel.add(w.id)});return rr(true)}
  if(g('#rp_none')){RF.sel=new Set();return rr(true)}
  if(g('#rp_wd')){RF.dd=!RF.dd;return rr(true)}
  if(g('#rp_wdok')){RF.dd=false;return rr(true)}
  if(g('#rp_send'))return rpSend();
  if(el=g('details.card summary')){const d=el.parentElement;setTimeout(()=>{if(d.hasAttribute('data-mgr'))AV.mgr=d.open;else RF.hist=d.open},0);return}
  if(el=g('[data-aw]')){const id=el.dataset.aw;if(id==='*'||AV.sel.has(id))AV.sel=new Set();else AV.sel=new Set([id]);return rr(true)}
  if(g('[data-aw-prev]')||g('[data-aw-next]')){const d=g('[data-aw-prev]')?-7:7,cur=AV.wk==='all'||AV.wk==='cur'?monOf(hoyS()):AV.wk;const n=addD(cur,d);AV.wk=n===monOf(hoyS())?'cur':n;return rr(true)}
  if(g('[data-kr]')){AV.f=AV.f==='r'?'':'r';rr(true);if(AV.f)setTimeout(()=>{const t=document.querySelector('.as-wh');if(t)t.scrollIntoView({behavior:'smooth',block:'start'})},60);return}
  if(g('[data-af]')){const k=g('[data-af]').dataset.af;AV.f=AV.f===k?'':k;return rr(true)}
  if(el=g('[data-awk]')){const k=el.dataset.awk,cur=k in AV.t?AV.t[k]:true;AV.t[k]=!cur;return rr(true)}
  if(el=g('[data-asc]')){const k=el.dataset.asc,c=el.closest('.as-card'),h=c&&c.querySelector('[data-awk]');if(h){const wk=h.dataset.awk;AV.t[wk]=true}AV.open.add(k);return rr(true)}
  if(el=g('[data-ad]')){const k=el.dataset.ad;AV.open.has(k)?AV.open.delete(k):AV.open.add(k);return rr(true)}
});
const _rin=e=>{const t=e.target;if(!t||!t.id)return;
  if(t.id==='wk_txt'){AV.txt=t.value;return}if(t.id==='wk_rn'){AV.rv=t.value;return}
  if(t.id==='rp_obs')RF.obs=t.value;else if(t.id==='rp_hora'){RF.hora=t.value;RF.tt=true}
  else if(t.id==='rp_fecha'){RF.fecha=t.value;if(e.type==='change'){if(!RF.edit)RF.sel=new Set();rr(true)}}
  else if(t.id==='rp_q'&&e.type==='input'){RF.q=t.value;rr(true);const i=$('#rp_q');if(i){i.focus();try{i.setSelectionRange(t.value.length,t.value.length)}catch(x){}}}
  
  else if(t.id==='as_wk'&&e.type==='change'){AV.wk=t.value;rr(true)}};
document.addEventListener('input',_rin);document.addEventListener('change',_rin);

/* ---- Trabajadores (menu lateral) ---- */
const WK={ren:'',rv:'',txt:''};
const wkCan=()=>ME.rol==='admin'||((ME.ve||[]).includes('wk')&&!ME.trabajador);
function wkHtml(){const canA=cap('wk','c'),canE=cap('wk','e'),canB=cap('wk','b');
  const all=AT.wk.slice().sort(byName),n=all.filter(w=>w.on).length;
  return `<div><div class='row'><b style='font-size:20px'>Trabajadores</b><button id='wk_x'>Cerrar</button></div><p class='mut' style='margin:4px 0 8px'>${n} activo${n===1?'':'s'}${AT.cached?' · sin conexión':''}</p>
${canA?`<div class='card'><div class='mut' style='margin-bottom:4px'>Agregar: pega los nombres, uno por línea.</div><textarea id='wk_txt' placeholder='Miguel D&#10;Juan P&#10;Luis R'>${esc(WK.txt)}</textarea><button id='wk_add' class='p' style='width:100%;margin-top:8px'>Agregar trabajadores</button></div>`:''}
${canE?`<div class='card'><div class='mut' style='margin-bottom:6px'>Oficios: toca la ✕ para quitar uno. Supervisor siempre queda.</div><div class='ocu'>${ocuAll().map(o=>`<span class='rp-ch sm on'>${esc(o)}${o.toLowerCase()==='supervisor'?'':` <b data-ofdel='${esc(o)}' style='cursor:pointer;padding-left:4px'>✕</b>`}</span>`).join('')}</div><div class='row' style='gap:6px;margin-top:8px'><input id='of_txt' placeholder='Nuevo oficio' maxlength='30' style='flex:1;min-width:0'><button id='of_add' class='p' style='padding:8px 12px'>Agregar</button></div></div>`:''}
<div class='card'>${all.map(w=>WK.ren===w.id?`<div class='row' style='padding:6px 0;border-top:1px solid var(--line);gap:6px'><input id='wk_rn' value='${esc(WK.rv)}' style='flex:1;min-width:0'><button data-wksave='${esc(w.id)}' class='p' style='padding:8px 12px'>Guardar</button><button data-wkcan style='padding:8px 12px'>✕</button></div>`:`<div style='border-top:1px solid var(--line);padding:6px 0'><div class='row' style='gap:6px'><span style='flex:1;min-width:0;${w.on?'':'opacity:.5'}'>${esc(w.name)}${w.on?'':' (inactivo)'}</span>${canE?`<button data-wken='${esc(w.id)}' style='padding:6px 12px;font-size:13px'>Editar</button>`:''}${canB?`<button data-wko='${esc(w.id)}|${w.on?'no':'si'}' style='padding:6px 12px;font-size:13px'>${w.on?'Quitar':'Reactivar'}</button>`:''}</div>${ocuHtml(w,canE)}</div>`).join('')||`<p class='mut'>Todavía no hay trabajadores.</p>`}</div></div>`}
function wkPaint(){let d=$('#wkmod');if(!d)return;const ae=document.activeElement;if(ae&&d.contains(ae)&&/^(INPUT|TEXTAREA)$/.test(ae.tagName))return;const y=d.scrollTop;d.innerHTML=wkHtml();d.scrollTop=y}
async function wkOpen(){let d=$('#wkmod');if(!d){d=document.createElement('div');d.id='wkmod';d.className='sheet';d.style.zIndex=45;document.body.appendChild(d)}WK.ren='';d.innerHTML=wkHtml();await attLoad(true);wkPaint()}
async function wkRun(opt,call,okMsg){AT.pend++;opt();wkPaint();
  try{const r=await call();if(!r.ok)throw new Error(r.error||'No se pudo');if(okMsg)toast(typeof okMsg==='function'?okMsg(r):okMsg)}
  catch(e){toast(emsg(e));AT.pend--;AT.force=true;AT.v='';await attLoad(true);wkPaint();return}
  AT.pend--;AT.v='';cput('pl:asis',{when:Date.now(),r:{oficios:AT.ofi,workers:AT.wk.map(w=>({nombre:w.name,activo:w.on?'':'no',pago:w.pago||'',ocupacion:w.ocup||'',hist:JSON.stringify(w.hist||{})})),rows:AT.as.map(x=>({id:x.id,fecha:x.fecha,hora:x.hora,tipo:x.tipo,trabajador:x.name,reporta:x.rep,reporte:x.rid,obs:x.obs,lat:x.lat,lng:x.lng,correo:x.mail,creado:x.at})),hoy:AT.hoy}});
  rr(false);return true}
document.addEventListener('click',async e=>{const g=s=>e.target.closest&&e.target.closest(s);let el;
  if(g('#drw_wk')){drawer(false);return wkOpen()}
  if(g('#as_wk_btn'))return wkOpen();
  if(g('#wk_x')){const d=$('#wkmod');if(d)d.remove();rr(true);return}
  if(!$('#wkmod'))return;
  if(g('#wk_add')){if(offNow())return toast(OFFMSG);const names=[...new Set(($('#wk_txt').value||'').split(/[\n,;]+/).map(x=>x.replace(/\s+/g,' ').trim()).filter(Boolean))];if(!names.length)return toast('Escribe al menos un nombre');
    const have=new Set(AT.wk.map(w=>w.name.toLowerCase())),nw=names.filter(x=>!have.has(x.toLowerCase()));WK.txt='';const ta=$('#wk_txt');if(ta)ta.value='';
    return wkRun(()=>{nw.forEach(x=>AT.wk.push({id:x,name:x,on:true}));AT.wk.forEach(w=>{if(!w.on&&names.some(x=>x.toLowerCase()===w.name.toLowerCase()))w.on=true})},()=>rpc('wk_add',{names}),r=>r.n+' agregado'+(r.n===1?'':'s')+(r.rep?' ('+r.rep+' ya existía'+(r.rep===1?'':'n')+')':''))}
  if(g('#of_add')||(el=g('[data-ofdel]'))){if(offNow())return toast(OFFMSG);const del=!!el,o=del?el.dataset.ofdel:($('#of_txt').value||'').replace(/[,|]/g,' ').replace(/\s+/g,' ').trim();if(!o)return toast('Escribe el oficio');
    if(!del&&ocuAll().some(x=>x.toLowerCase()===o.toLowerCase()))return toast('Ese oficio ya existe');
    const prev=ocuAll().slice(),ti=$('#of_txt');if(ti){ti.value='';ti.blur()}
    return wkRun(()=>{AT.ofi=del?prev.filter(x=>x!==o):prev.concat(o);if(del)AT.wk.forEach(w=>{w.ocup=(w.ocup||'').split(',').filter(x=>x&&x!==o).join(',')})},()=>rpc(del?'ofi_del':'ofi_add',{nombre:o}).then(r=>{if(r.ok&&r.oficios)AT.ofi=r.oficios;RP.force=true;RP.v='';return r}),del?'Oficio quitado':'Oficio agregado')}
  if(el=g('[data-wken]')){WK.ren=el.dataset.wken;WK.rv=WK.ren;return wkPaint()}
  if(g('[data-wkcan]')){WK.ren='';return wkPaint()}
  if(el=g('[data-wksave]')){if(offNow())return toast(OFFMSG);const old=el.dataset.wksave,nw=($('#wk_rn').value||'').replace(/\s+/g,' ').trim();WK.ren='';if(!nw)return toast('Escribe el nombre');if(nw===old)return wkPaint();
    if(AT.wk.some(w=>w.name!==old&&w.name.toLowerCase()===nw.toLowerCase()))return toast('Ya existe un trabajador con ese nombre');
    return wkRun(()=>{AT.wk.forEach(w=>{if(w.name===old){w.name=nw;w.id=nw}});AT.as.forEach(r=>{if(r.name===old){r.name=nw;r.wid=nw}})},()=>rpc('wk_set',{nombre:old,nuevo:nw}),'Nombre cambiado (también en sus reportes)')}
  if(el=g('[data-wko]')){if(offNow())return toast(OFFMSG);const a=el.dataset.wko.split('|');
    return wkRun(()=>{AT.wk.forEach(w=>{if(w.id===a[0])w.on=a[1]==='si'})},()=>rpc('wk_set',{nombre:a[0],activo:a[1]}))}
});
document.addEventListener('input',e=>{const t=e.target;if(t&&t.id==='wk_txt')WK.txt=t.value;else if(t&&t.id==='wk_rn')WK.rv=t.value});
/* ---- Pagos (Panel Admin): solo Admin y quien tenga "Ver pagos" ---- */
const canPay=()=>!!(ME&&(ME.rol==='admin'||((ME.perm||{}).asis||'').includes('p')));
const IC_CALC="<svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><rect x='5' y='2.5' width='14' height='19' rx='3'/><rect x='8' y='5.8' width='8' height='3.4' rx='1' fill='currentColor' stroke='none' opacity='.9'/><path d='M8.5 13h.01M12 13h.01M15.5 13h.01M8.5 16.5h.01M12 16.5h.01M15.5 16.5h.01' stroke-width='2.6'/></svg>";
const money=n=>'$'+(Math.round((n||0)*100)/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const PY={mode:'',wm:'',wid:''};
const pnum=v=>{const n=parseFloat(String(v==null?'':v).replace(',','.'));return n>0?n:0};
const cents=n=>Math.round(n*100)/100;
function rateFor(w,wm){const h=(w&&w.hist)||{},all=Object.keys(h),ks=all.filter(k=>k<=wm).sort();return ks.length?pnum(h[ks[ks.length-1]]):(all.length?0:pnum(w&&w.pago))}
function payDay(d,V){if(!(V>0))return 0;if(d.cat==='c')return V;if(d.cat==='m')return V/2;if(d.cat==='h'||d.cat==='x')return cents(V/9*d.h);return 0}
function payWeek(wid,wm,ov){const w=AT.wk.find(x=>x.id===wid)||{id:wid,name:wid,pago:''},V=ov==null?rateFor(w,wm):ov;
  const days=atDays().filter(d=>d.wid===wid&&monOf(d.fecha)===wm).sort((a,b)=>a.fecha.localeCompare(b.fecha));
  let tot=0,dias=0,hrs=0,rev=0;
  const rows=days.map(d=>{const v=payDay(d,V);tot+=v;if(d.cat==='c'||d.cat==='x')dias++;else if(d.cat==='m')dias+=.5;else if(d.cat==='h')hrs+=d.h;if(d.cat==='r'||d.cat==='o')rev++;return{d,v}});
  return{w,V,rows,tot:cents(tot),dias,hrs,rev}}
const tm=x=>x==null?'-':pad2(Math.floor(x/60))+':'+pad2(x%60);
function payWeeks(){const wm=PY.wm;return 'Semana '+isoW(wm)+' · '+wrange(wm)}
const PYSI="<svg viewBox='0 0 24 24' width='22' height='22' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z'/><path d='M14 3v5h5M8 12h8M8 16h8M12 11v9'/></svg>";
const pyTop=(ti,cl,on)=>`<div class='row' style='gap:8px'><b style='font-size:20px;flex:1;min-width:0'>${ti}</b><button id='py_pdf' class='py-pdf' aria-label='Ver PDF' title='Ver vista previa del PDF' ${on?'':'disabled'}>${typeof PDFI==='string'?PDFI:'PDF'}</button><button id='py_sh' class='py-pdf' aria-label='Exportar a Google Sheets' title='Exportar a Google Sheets' ${on?'':'disabled'}>${PYSI}</button><button id='py_x' style='padding:8px 14px;font-size:14px'>${cl}</button></div>`;
function payRowsHtml(x){return `<div class='card' style='padding:0;overflow:hidden'><div style='display:grid;grid-template-columns:1.3fr .8fr .8fr 1fr;gap:6px;padding:10px 12px;font-size:12px;font-weight:800;background:var(--acc);color:#fff'><span>Día</span><span>Entrada</span><span>Salida</span><span style='text-align:right'>Valor</span></div>
${x.rows.length?x.rows.map(({d,v},q)=>{const c=CATS[d.cat];return `<div style='display:grid;grid-template-columns:1.3fr .8fr .8fr 1fr;gap:6px;padding:10px 12px;align-items:center;border-top:1px solid var(--line);${q%2?'':'background:color-mix(in srgb,var(--line) 22%,transparent)'}'><span><b>${esc(fdl(d.fecha))}</b><div style='font-size:12px;color:${c.c};font-weight:700'>${esc(c.n)}${d.h?' · '+fh(d.h)+' h':''}</div></span><span>${tm(d.in)}</span><span>${tm(d.out)}</span><b style='text-align:right;font-size:16px'>${d.cat==='r'||d.cat==='o'||!x.V?'—':money(v)}</b></div>`}).join(''):`<div class='as-empty'>Sin registros esta semana.</div>`}
<div style='display:flex;align-items:center;justify-content:space-between;padding:14px 14px;border-top:2px solid var(--acc);background:color-mix(in srgb,var(--acc) 9%,var(--card))'><b style='font-size:16px'>Total a pagar</b><b style='font-size:26px'>${x.V?money(x.tot):'—'}</b></div></div>
${x.rev?`<p style='color:var(--bad);margin:6px 2px'>Hay ${x.rev} día${x.rev===1?'':'s'} por revisar. No se pagan hasta corregir el reporte.</p>`:''}${x.V?'':`<p class='mut' style='color:#c27f05;margin:6px 2px'>Escribe cuánto se le paga por día y toca Guardar para ver el total.</p>`}`}
function payHtml(){
  if(PY.mode==='inf'){const all=[...new Set(atDays().filter(d=>monOf(d.fecha)===PY.wm).map(d=>d.wid))].sort((a,b)=>a.localeCompare(b,'es')).map(id=>payWeek(id,PY.wm));
    const sin=all.filter(x=>!x.V),gran=cents(all.reduce((s,x)=>s+x.tot,0));
    return `<div>${pyTop('Informe de pagos','Cerrar',all.length>0)}<p class='mut' style='margin:2px 0 10px'>${esc(payWeeks())}</p>
<div class='card' style='padding:0;overflow:hidden'><div style='display:grid;grid-template-columns:1fr auto;gap:2px 12px;padding:14px 16px;background:linear-gradient(135deg,var(--acc2),var(--acc));color:#fff'><span style='opacity:.9;font-weight:700'>Total payroll de la semana</span><b style='font-size:26px;text-align:right;grid-row:span 2;align-self:center'>${money(gran)}</b><span style='opacity:.85;font-size:13px'>${all.length} trabajador${all.length===1?'':'es'}</span></div>
${all.length?all.map(x=>`<div class='as-day' data-pyw='${esc(x.w.id)}'><div class='h'><b style='font-size:17px'>${esc(x.w.name)}</b><div>${esc(dayTxt(x.dias,x.hrs))}${x.rev?` · <span style='color:var(--bad)'>${x.rev} por revisar</span>`:''}</div></div><div class='t'><div style='font-size:17px'>${x.V?money(x.tot):`<span style='color:#c27f05;font-size:13px'>Sin valor</span>`}</div></div></div>`).join(''):`<div class='as-empty'>Sin registros esta semana.</div>`}</div>
${sin.length?`<p class='mut' style='color:#c27f05'>Sin valor de pago (no incluidos en el total): ${esc(sin.map(x=>x.w.name).join(', '))}. Toca su nombre para escribirlo.</p>`:''}
</div>`}
  const x=payWeek(PY.wid,PY.wm);
  return `<div>${pyTop('Pago de la semana',PY.back?'‹ Informe':'Cerrar',!!x.V)}<p class='mut' style='margin:2px 0 10px'>${esc(payWeeks())}</p>
<div class='card'><div style='font-size:22px;font-weight:800'>${esc(x.w.name)}</div><div class='mut' style='margin:8px 0 4px;font-weight:700'>Pago por día ($)</div><div class='row' style='gap:8px'><input id='py_in' inputmode='decimal' value='${x.V?esc(String(x.V)):''}' placeholder='Ej. 120' style='flex:1;min-width:0'><button id='py_sv' class='p' style='padding:10px 16px' ${x.rev?'disabled':''}>Guardar</button></div>${x.rev?`<div style='color:var(--bad);font-size:13px;margin-top:6px'>Corrige primero el reporte: hay ${x.rev} día${x.rev===1?'':'s'} por revisar y no se puede liquidar la semana.</div>`:''}<div class='mut' style='font-size:12px;margin-top:6px'>Solo cambia esta semana. Las demás semanas con valor no se tocan; las nuevas sin valor heredan el último.</div></div>
<div id='py_rows'>${payRowsHtml(x)}</div>
</div>`}
function payPaint(force){const d=$('#paymod');if(!d)return;const ae=document.activeElement;if(!force&&ae&&d.contains(ae)&&ae.tagName==='INPUT')return;const y=d.scrollTop;d.innerHTML=payHtml();d.scrollTop=y}
function payOpen(mode,wm,wid,back){PY.mode=mode;PY.wm=wm;PY.wid=wid||'';PY.back=!!back;let d=$('#paymod');if(!d){d=document.createElement('div');d.id='paymod';d.className='sheet';d.style.zIndex=46;document.body.appendChild(d)}d.innerHTML=payHtml();d.scrollTop=0}
/* PDF en tabla (a mano, sin librerias) */
function pdfTable(o){
  const W=612,H=792,M=54,TW=W-2*M,rh=24;
  const enc=s=>String(s).replace(/[^\x20-\xff]/g,'-').replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)');
  const cw=s=>{let w=0;for(const ch of String(s))w+=/[0-9$]/.test(ch)?.556:/[.,: ]/.test(ch)?.278:/[A-Z]/.test(ch)?.667:/[ilIjft]/.test(ch)?.25:.52;return w};
  const xs=[];let ax=0;o.cols.forEach(c=>{xs.push(ax);ax+=c.w});
  const lines=[];let cur='';String(o.title).split(' ').forEach(w=>{const t=cur?cur+' '+w:w;if(cur&&cw(t)*22>TW){lines.push(cur);cur=w}else cur=t});if(cur)lines.push(cur);
  const subs=o.subs||[];
  const y1=H-M-26*lines.length-14-18*subs.length-24;
  const r1=Math.max(1,Math.floor((y1-60)/rh)-1),r2=Math.floor((H-M-60)/rh)-1;
  const pg=[];let i=0;const rows=o.rows,cnt=rows.length;
  const cut=(a,n)=>{let e=Math.min(a+n,cnt);if(e<cnt&&rows[e].t==='note'&&e-1>a)e--;return rows.slice(a,e)};
  const first=cut(0,r1);pg.push({y:y1,items:first});i=first.length;
  while(i<cnt){const it=cut(i,r2);pg.push({y:H-M-6,items:it});i+=it.length}
  const N=pg.length,objs=[],add=s=>{objs.push(s);return objs.length};
  add('<< /Type /Catalog /Pages 2 0 R >>');add('');add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  const kids=[];
  const txt=(f,z,col,x,y,s)=>'BT /'+f+' '+z+' Tf '+col+' rg '+x.toFixed(1)+' '+y.toFixed(1)+' Td ('+enc(s)+') Tj ET\n';
  const put=(c,k,x,y,s,f,z,col)=>{const w=o.cols[k].w;const px=o.cols[k].r?M+x+w-8-cw(s)*z:M+x+8;return txt(f,z,col,px,y,s)};
  pg.forEach((p,k)=>{
    let c='';
    if(k===0){
      c+='0.91 0.41 0.06 rg 0 '+(H-8)+' '+W+' 8 re f\n';
      let y=H-M-14;
      lines.forEach(l=>{c+=txt('F2',22,'0.17 0.11 0.07',M,y,l);y-=26});
      subs.forEach(s=>{c+=txt('F1',12,'0.49 0.42 0.36',M,y-2,s);y-=18});
    }
    c+='0.263 0.165 0.106 rg '+M+' '+(p.y-7)+' '+TW+' '+rh+' re f\n';
    o.cols.forEach((cl,j)=>{c+=put(c,j,xs[j],p.y+1,cl.h,'F2',10,'1 1 1')});
    p.items.forEach((r,q)=>{
      const y=p.y-(q+1)*rh,tot=r.t==='tot';
      if(r.t==='note'){c+=txt('F1',8.5,'0.49 0.42 0.36',M+8,y+1,r.c[0]);return}
      if(tot)c+='0.965 0.925 0.88 rg '+M+' '+(y-7)+' '+TW+' '+rh+' re f\n0.263 0.165 0.106 RG 1.2 w '+M+' '+(y-7+rh)+' m '+(M+TW)+' '+(y-7+rh)+' l S\n';
      else{r.si=p.items.slice(0,q+1).filter(z=>z.t!=='note'&&z.t!=='tot').length;if(r.si%2===1)c+='0.985 0.955 0.93 rg '+M+' '+(y-7)+' '+TW+' '+rh+' re f\n';c+='0.93 0.87 0.82 RG 0.5 w '+M+' '+(y-7)+' m '+(M+TW)+' '+(y-7)+' l S\n'}
      r.c.forEach((s,j)=>{if(s==null||s==='')return;const b=tot||j===0||o.cols[j].b;c+=put(c,j,xs[j],y,s,b?'F2':'F1',tot?(j===r.c.length-1?15:12):(j===0?12:11),r.col&&r.col[j]?r.col[j]:'0.17 0.11 0.07')})});
    c+=txt('F1',9,'0.6 0.55 0.5',W/2-34,30,'P\xe1gina '+(k+1)+' de '+N);
    const co=add('<< /Length '+c.length+' >>\nstream\n'+c+'endstream');
    kids.push(add('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+W+' '+H+'] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents '+co+' 0 R >>')+' 0 R');
  });
  objs[1]='<< /Type /Pages /Count '+N+' /Kids ['+kids.join(' ')+'] >>';
  let out='%PDF-1.4\n';const off=[];
  objs.forEach((ob,k)=>{off.push(out.length);out+=(k+1)+' 0 obj\n'+ob+'\nendobj\n'});
  const xr=out.length;
  out+='xref\n0 '+(objs.length+1)+'\n0000000000 65535 f \n'+off.map(q=>String(q).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+(objs.length+1)+' /Root 1 0 R >>\nstartxref\n'+xr+'\n%%EOF';
  const u=new Uint8Array(out.length);for(let k=0;k<out.length;k++)u[k]=out.charCodeAt(k)&255;return u}
const CK={h:'0.37 0.48 0.59',m:'0.85 0.6 0',c:'0.12 0.62 0.33',x:'0.49 0.3 1',r:'0.84 0.18 0.15',o:'0.76 0.34 0.06'};
function payPdf(){
  if(PY.mode==='inf'){const all=[...new Set(atDays().filter(d=>monOf(d.fecha)===PY.wm).map(d=>d.wid))].sort((a,b)=>a.localeCompare(b,'es')).map(id=>payWeek(id,PY.wm));
    const gran=cents(all.reduce((s,x)=>s+x.tot,0)),sin=all.filter(x=>!x.V);
    const rows=all.map(x=>({c:[x.w.name,x.V?money(x.V):'Sin valor',dayTxt(x.dias,x.hrs)+(x.rev?' ('+x.rev+' por revisar)':''),x.V?money(x.tot):'-']}));
    rows.push({t:'tot',c:['Total payroll de la semana','','',money(gran)]});
    const subs=[wrange(PY.wm)+'  ·  '+all.length+' trabajador'+(all.length===1?'':'es')];if(sin.length)subs.push('Sin valor de pago (no incluidos): '+sin.map(x=>x.w.name).join(', '));
    const name='Payroll Semana '+isoW(PY.wm);
    const sp={title:name,subs,cols:[{h:'Trabajador',w:170},{h:'Pago por día',w:90,r:1},{h:'Días trabajados',w:152},{h:'Total',w:92,r:1,b:1}],rows};return{name,sp,bytes:pdfTable(sp)}}
  const x=payWeek(PY.wid,PY.wm);
  const ph=cents(x.V/9),rows=[];x.rows.forEach(({d,v})=>{rows.push({c:[fdl(d.fecha),tm(d.in),tm(d.out),CATS[d.cat].n,d.h?fh(d.h):'-',d.cat==='r'||d.cat==='o'?'-':money(v)],col:{3:CK[d.cat]}});
    if(x.V>0&&d.cat==='h')rows.push({t:'note',c:['('+fh(d.h)+' h trabajadas x '+money(ph)+' por hora = '+money(v)+')']});
    if(x.V>0&&d.cat==='x'){const ex=Math.max(0,d.h-9);rows.push({t:'note',c:['(9 h normales = '+money(x.V)+' + '+fh(ex)+' h extras x '+money(ph)+' por hora = '+money(cents(ex*x.V/9))+')']})}});
  rows.push({t:'tot',c:['Total a pagar','','','','',money(x.tot)]});
  const name='Pago Semana '+isoW(PY.wm)+' '+x.w.name;
  const subs=['Semana '+isoW(PY.wm)+'  ·  '+wrange(PY.wm),'Pago por día: '+money(x.V)];if(x.rev)subs.push(x.rev+' día'+(x.rev===1?'':'s')+' por revisar (no se pagan hasta corregir el reporte)');
  const sp={title:x.w.name,subs,cols:[{h:'Día',w:100},{h:'Entrada',w:70},{h:'Salida',w:70},{h:'Tipo',w:92},{h:'Horas',w:56,r:1},{h:'Valor',w:116,r:1,b:1}],rows};return{name,sp,bytes:pdfTable(sp)}}
const rgb=s=>'rgb('+String(s).split(' ').map(v=>Math.round(parseFloat(v)*255)).join(',')+')';
function payPaper(sp){const al=j=>sp.cols[j].r?'text-align:right;padding-right:9px;':'text-align:left;';
  return `<div style='height:8px;background:linear-gradient(90deg,#e8680f,#f0913a)'></div><div style='padding:20px 10px 22px'><div style='font-size:22px;font-weight:800;line-height:1.2;padding:0 6px'>${esc(sp.title)}</div>${(sp.subs||[]).map(s=>`<div style='color:#7d6b5b;font-size:13px;margin:4px 6px 0'>${esc(s)}</div>`).join('')}<table style='width:100%;table-layout:fixed;border-collapse:collapse;margin-top:14px;font-variant-numeric:tabular-nums'><thead><tr style='background:#432a1b;color:#fff;font-size:12px'>${sp.cols.map((c,j)=>`<th style='padding:8px 4px;${al(j)}width:${Math.round(c.w/504*100)}%'>${esc(c.h)}</th>`).join('')}</tr></thead><tbody>${sp.rows.map((r,q)=>{const tot=r.t==='tot';if(r.t==='note')return `<tr><td colspan='${sp.cols.length}' style='padding:0 8px 7px;font-size:12px;color:#7d6b5b;border-bottom:1px solid #f0e6dc'>${esc(r.c[0])}</td></tr>`;return `<tr style='${tot?'background:#f6ece2;border-top:2px solid #432a1b':q%2?'':'background:#fcf6f1'}'>${r.c.map((s,j)=>tot&&j>0&&j<r.c.length-1?'':`<td ${tot&&j===0?`colspan='${r.c.length-1}'`:''} style='padding:${tot?10:8}px 4px;${al(j)}font-size:${tot?(j===r.c.length-1?16:13):11.5}px;font-weight:${tot||j===0||sp.cols[j].b?800:500};color:${r.col&&r.col[j]?rgb(r.col[j]):'#2b1d12'};border-bottom:1px solid #f0e6dc'>${esc(s==null?'':s)}</td>`).join('')}</tr>`}).join('')}</tbody></table></div>`}
function payRows(){const n=v=>typeof v==='number'?v:v;
  if(PY.mode==='inf'){const all=[...new Set(atDays().filter(d=>monOf(d.fecha)===PY.wm).map(d=>d.wid))].sort((a,b)=>a.localeCompare(b,'es')).map(id=>payWeek(id,PY.wm));
    const gran=cents(all.reduce((s,x)=>s+x.tot,0)),rows=[['Payroll Semana '+isoW(PY.wm)],[wrange(PY.wm)],[],['Trabajador','Pago por día','Días trabajados','Por revisar','Total']];
    all.forEach(x=>rows.push([x.w.name,x.V||'Sin valor',dayTxt(x.dias,x.hrs),x.rev||0,x.V?x.tot:'']));
    rows.push(['Total payroll de la semana','','','',gran]);return{title:'Payroll Semana '+isoW(PY.wm),rows,hdr:[4],tot:[rows.length],ttl:[1]}}
  const x=payWeek(PY.wid,PY.wm),ph=cents(x.V/9),rows=[['Pago Semana '+isoW(PY.wm)+' - '+x.w.name],[wrange(PY.wm)],['Pago por día',x.V||'Sin valor'],[],['Día','Entrada','Salida','Tipo','Horas','Valor','Detalle']];
  x.rows.forEach(({d,v})=>{let det='';if(x.V>0&&d.cat==='h')det=fh(d.h)+' h trabajadas x '+money(ph)+' por hora = '+money(v);if(x.V>0&&d.cat==='x'){const ex=Math.max(0,d.h-9);det='9 h normales = '+money(x.V)+' + '+fh(ex)+' h extras x '+money(ph)+' por hora = '+money(cents(ex*x.V/9))}
    rows.push([fdl(d.fecha),tm(d.in),tm(d.out),CATS[d.cat].n,d.h?d.h:'',d.cat==='r'||d.cat==='o'||!x.V?'':v,det])});
  rows.push(['Total a pagar','','','','',x.tot,'']);return{title:'Pago Semana '+isoW(PY.wm)+' '+x.w.name,rows,hdr:[5],tot:[rows.length],ttl:[1]}}
async function paySheet(){if(offNow())return toast(OFFMSG);const b=$('#py_sh');let o;try{o=payRows()}catch(e){return toast('No se pudo preparar la hoja')}
  if(b){b.disabled=true;b.classList.add('busy')}toast('Creando la hoja de Google...');
  try{const r=await rpc('pay_sheet',{title:o.title,rows:o.rows,hdr:o.hdr,tot:o.tot,ttl:o.ttl});if(!r.ok)throw new Error(r.error||'No se pudo crear');
    const old=$('#pysh');if(old)old.remove();const v=document.createElement('div');v.id='pysh';v.style.cssText='position:fixed;inset:0;z-index:60;background:rgba(10,5,2,.7);display:flex;align-items:center;justify-content:center;padding:20px';
    v.innerHTML=`<div class='card' style='max-width:380px;width:100%;text-align:center'><div style='font-size:34px'>✅</div><b style='font-size:18px'>Hoja creada</b><p class='mut' style='margin:8px 0 14px'>${esc(o.title)}${r.msg?'<br>'+esc(r.msg):''}</p><a class='p' target='_blank' rel='noopener' href='${esc(r.url)}' style='display:block;padding:12px;border-radius:12px;text-decoration:none;font-weight:800'>Abrir en Google Sheets</a><button id='pysh_x' style='margin-top:10px;width:100%'>Cerrar</button></div>`;
    document.body.appendChild(v);v.querySelector('#pysh_x').onclick=()=>v.remove()}
  catch(e){toast(emsg(e))}
  if(b){b.disabled=false;b.classList.remove('busy')}}
function payPreview(){
  let o;try{o=payPdf()}catch(e){return toast('No se pudo crear el PDF')}
  const old=$('#pypv');if(old)old.remove();
  const v=document.createElement('div');v.id='pypv';
  v.style.cssText='position:fixed;inset:0;z-index:50;background:rgba(10,5,2,.78);backdrop-filter:blur(3px);display:flex;flex-direction:column';
  v.innerHTML=`<div style='display:flex;gap:8px;align-items:center;padding:12px 14px;padding-top:calc(12px + env(safe-area-inset-top,0px))'><button id='pp_x' style='padding:10px 14px'>✕ Cerrar</button><span style='flex:1;color:#fff;opacity:.85;font-size:13px;text-align:center'>Vista previa</span><button id='pp_sh' class='p' style='padding:10px 16px'>Enviar</button></div><div style='flex:1;overflow:auto;padding:4px 6px calc(24px + env(safe-area-inset-bottom,0px))'><div style='width:100%;max-width:720px;margin:0 auto;background:#fff;color:#2b1d12;border-radius:6px;box-shadow:0 10px 40px rgba(0,0,0,.45);overflow:hidden'>${payPaper(o.sp)}</div></div>`;
  document.body.appendChild(v);
  v.querySelector('#pp_x').onclick=()=>v.remove();
  v.querySelector('#pp_sh').onclick=()=>paySharePdf(o)}
async function paySharePdf(o0){
  let o=o0;if(!o){try{o=payPdf()}catch(e){return toast('No se pudo crear el PDF')}}
  const fname=o.name.replace(/[\\/:*?"<>|]/g,'')+'.pdf',blob=new Blob([o.bytes],{type:'application/pdf'});
  const r=(typeof shareFile==='function')?await shareFile(blob,fname):'fail';
  if(r==='fail'){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=fname;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);toast('PDF guardado: '+fname)}}
document.addEventListener('click',async e=>{const g=s=>e.target&&e.target.closest?e.target.closest(s):null;let el;
  if(el=g('[data-pay]')){e.stopPropagation();e.preventDefault();const k=el.dataset.pay;if(!canPay())return;return payOpen('w',k.slice(0,10),k.slice(11),false)}
  if(g('#as_inf')){e.stopPropagation();if(!canPay())return;const wm=AV.wk==='cur'||AV.wk==='all'?monOf(hoyS()):AV.wk;return payOpen('inf',wm,'',false)}
  if(!$('#paymod'))return;
  if(g('#py_x')){e.stopPropagation();if(PY.mode==='w'&&PY.back)return payOpen('inf',PY.wm,'',false);const d=$('#paymod');if(d)d.remove();return}
  if(el=g('[data-pyw]')){e.stopPropagation();return payOpen('w',PY.wm,el.dataset.pyw,true)}
  if(g('#py_pdf')){e.stopPropagation();return payPreview()}
  if(g('#py_sh')){e.stopPropagation();return paySheet()}
  if(g('#py_sv')){e.stopPropagation();if(offNow())return toast(OFFMSG);const w=AT.wk.find(x=>x.id===PY.wid);if(!w)return toast('No encontré al trabajador en la lista');
    const v=($('#py_in').value||'').replace(',','.').replace(/[^0-9.]/g,'');if(v!==''&&payWeek(PY.wid,PY.wm).rev)return toast('Corrige primero el reporte: hay días por revisar');const sem=PY.wm;const sb=$('#py_sv');if(sb){sb.disabled=true;sb.textContent='Guardando...'}
    const fz={};atDays().filter(d=>d.wid===w.id).map(d=>monOf(d.fecha)).filter((m,i,a)=>a.indexOf(m)===i&&m!==sem).forEach(m=>{if(!((w.hist||{})[m])){const r0=rateFor(w,m);if(r0>0)fz[m]=String(r0)}});
    const ok=await wkRun(()=>{w.hist=Object.assign({},w.hist||{},fz);if(v===''){delete w.hist[sem];delete w.hist['c'+sem]}else{w.hist[sem]=v;w.hist['c'+sem]='1'}},()=>rpc('wk_set',{nombre:w.name,pago:v,sem,fz}),'Pago guardado solo para esta semana');if(!$('#paymod'))return;if(!ok)return payPaint(true);if(PY.back)return payOpen('inf',PY.wm,'',false);$('#paymod').remove()}
},true);
document.addEventListener('input',e=>{if(!e.target||e.target.id!=='py_in'||PY.mode!=='w')return;const v=pnum(e.target.value),h=$('#py_rows');if(h)h.innerHTML=payRowsHtml(payWeek(PY.wid,PY.wm,v))});
(function(){let sx=0;document.addEventListener('scroll',e=>{const c=e.target;if(c&&c.classList&&c.classList.contains('as-chips'))sx=c.scrollLeft},true);
  const go=()=>{const m=document.getElementById('main');if(!m)return false;new MutationObserver(()=>{const c=m.querySelector('.as-chips');if(c&&!c._k){c._k=1;c.scrollLeft=sx}}).observe(m,{childList:true,subtree:true});return true};
  if(!go())document.addEventListener('DOMContentLoaded',go)})();
/* ---- selector de trabajador con buscador ---- */
function wsList(q){const L=(AV.act||[]).slice().sort(byName).filter(w=>!q||w.name.toLowerCase().includes(q.trim().toLowerCase()));
  const ini=n=>String(n).trim().split(/\s+/).slice(0,2).map(x=>x[0]||'').join('').toUpperCase();
  const ck="<span style='margin-left:auto;color:var(--acc2);font-weight:800;font-size:18px'>✓</span>";
  const all=!q?`<div class='as-day' data-wspick='*' style='border-top:0'><span style='display:flex;color:var(--acc2)'>${IC_USER}</span><div class='h'><b>Todos los trabajadores</b></div>${AV.sel.size?'':ck}</div>`:'';
  return all+(L.length?L.map(w=>`<div class='as-day' data-wspick='${esc(w.id)}' ${q?"style='border-top:0'":''}><i class='av' style='width:34px;height:34px'>${esc(ini(w.name))}</i><div class='h'><b>${esc(w.name)}</b></div>${AV.sel.has(w.id)?ck:''}</div>`).join(''):`<div class='as-empty'>No hay ningún nombre así.</div>`)}
function wsOpen(){let d=document.getElementById('wsmod');if(!d){d=document.createElement('div');d.id='wsmod';d.className='sheet';d.style.zIndex=44;document.body.appendChild(d)}
  d.innerHTML=`<div><div class='row'><b style='font-size:20px'>Trabajador</b><button id='ws_x'>Cerrar</button></div><input id='ws_q' type='search' autocomplete='off' placeholder='Buscar por nombre' style='margin:10px 0;width:100%'><div class='card' id='ws_l' style='padding:0;overflow:hidden'>${wsList('')}</div></div>`}
document.addEventListener('click',e=>{const g=s=>e.target&&e.target.closest?e.target.closest(s):null;let el;
  if(g('#as_ws')){e.stopPropagation();return wsOpen()}
  if(!document.getElementById('wsmod'))return;
  if(g('#ws_x')){e.stopPropagation();return document.getElementById('wsmod').remove()}
  if(el=g('[data-wspick]')){e.stopPropagation();const id=el.dataset.wspick;AV.sel=id==='*'?new Set():new Set([id]);document.getElementById('wsmod').remove();return rr(true)}
},true);
document.addEventListener('input',e=>{if(e.target&&e.target.id==='ws_q'){const l=document.getElementById('ws_l');if(l)l.innerHTML=wsList(e.target.value)}});

/* ================= REPORTES DIARIOS (pestana "Reportes") ================= */
const RP={ok:false,err:'',rows:[],wk:[],comps:[],grupos:[],hoy:'',v:'',yo:'',busy:false,when:0,cached:false,force:true};
const RPS={cl:new Set(),wk:'',day:'',open:false,edit:null,f:null,arm:false,sending:'',shown:1,prep:0,sel:null,rid:'',jf:'',dd:-1,wq:'',q:''};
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
.dy-st{position:sticky;top:60px;z-index:6;display:flex;align-items:center;gap:10px;height:48px;margin:0 -2px 4px;padding:0 2px;background:var(--bg);box-shadow:0 8px 8px -8px color-mix(in srgb,var(--ink) 18%,transparent)}.dy-st button{padding:8px 14px;flex:none}.dy-st b{font-size:17px;font-weight:800;letter-spacing:-.01em;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dy-hoy{flex:none;font-size:12px;font-weight:700;padding:2px 9px;border-radius:99px;color:var(--acc2);background:color-mix(in srgb,var(--acc) 14%,transparent)}
.dy-sec{position:sticky;top:108px;z-index:5;padding:6px 0;background:var(--bg)}.rp-sec{margin:16px 0 6px;font-weight:800;font-size:15px;display:flex;align-items:center;gap:8px;color:var(--ink)}.rp-sec i{font-style:normal;font-weight:600;font-size:12px;color:var(--mut)}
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
function rpSet(r){RP.rows=(r.rows||[]).map(x=>{let g=[];try{g=JSON.parse(x.grupos||'[]')||[]}catch(e){}return{...x,trabajo:String(x.trabajo??'').toUpperCase(),compania:String(x.compania??'').toUpperCase(),sup:x.supervisores?x.supervisores.split(',').filter(Boolean):[],gr:g}});
  RP.wk=(r.workers||[]).map(w=>({name:w.nombre,on:!/^(no|n|0|false|inactivo)$/i.test((w.activo||'').trim()),oc:(w.ocupacion||'').split(',').filter(Boolean)}));
  RP.comps=(r.comps||[]).map(c=>String(c).toUpperCase());RP.grupos=r.grupos||[];RP.hoy=r.hoy||RP.hoy;RP.yo=r.yo||RP.yo;RP.ok=true;RP.err='';try{rsFromRows()}catch(e){}try{rnUpdate()}catch(e){}}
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
function gShown(f){let n=1;f.gr.forEach((g,i)=>{if(gHas(g))n=Math.min(6,i+2)});return n}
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
const rpLines=g=>{const L=[['Fibra',g.ff],['Pipe',g.fp]].concat(g.t==='piedra'?[['Fibra piedra',g.ffp],['Pipe piedra',g.fpp]]:[]).filter(x=>x[1]!==''&&x[1]!=null).map(x=>`<div class='rp-l'>${x[0]}: <b>${esc(x[1])}</b> ft</div>`);if(!L.length)L.push(`<div class='rp-l mut'>Sin pies registrados</div>`);if(g.o)L.push(`<div class='rp-l o'>Observación: ${esc(g.o)}</div>`);return `<div style='margin-top:8px'>${L.join('')}</div>`};
const rpTotHtml=t=>`<div class='rp-tot'><span class='n'>Total Normal: ${rpFmt(t.n)} ft</span><span class='p'>Total Piedra: ${rpFmt(t.p)} ft</span><span class='t'>Total: ${rpFmt(t.t)} ft</span></div>`;
const rpPills=t=>`<span class='rp-pl'>Normal ${rpFmt(t.n)} ft</span><span class='rp-pl pi'>Piedra ${rpFmt(t.p)} ft</span><span class='rp-pl g'>Total ${rpFmt(t.t)} ft</span>`;
const rpJob=n=>(J||[]).find(j=>rpNk(j.name)===rpNk(n));
const rpAcc=r=>rpT(RP.rows.filter(x=>rpNk(x.trabajo)===rpNk(r.trabajo)&&x.fecha<=r.fecha));
function rpCard(r){const open=!RPS.cl.has(r.id),tt=rpT([r]),ac=rpAcc(r);
  return `<div class='rp-card'><div class='rp-top' data-rpt='${esc(r.id)}' style='cursor:pointer'><div class='a'><b>${esc(r.trabajo)}${rnMod(r)?"<span class='rp-mdf'>Modificado</span>":rnTag(r)}</b><div class='s'>${IR.bld}<span>${esc(r.compania)}</span></div><div class='rp-pills' style='margin-top:9px'>${rpPills(tt)}</div></div>${procBtn('rep',r.id,!!r.procesado)}${cap('repo','e')?`<button class='rp-ib' data-rpe='${esc(r.id)}' aria-label='Editar' title='Editar'>${IR.edit}</button>`:''}<i class='rp-chev' style='transform:rotate(${open?180:0}deg)'>▾</i></div>
${open?rpBody(r,ac):`<div class='rp-bd' style='padding:9px 16px'><div style='display:flex;flex-wrap:wrap;align-items:center;gap:2px'>${r.sup.map(s=>`<span class='rp-ch sm on sp'>${IR.sup}${esc(s)}</span>`).join('')||`<span class='mut' style='font-size:13px'>Sin supervisor</span>`}<span class='mut' style='font-size:12px;margin-left:auto'>${r.gr.length} grupo${r.gr.length===1?'':'s'} · toca para ver</span></div></div>`}</div>`}
const rpGI=g=>rpNum(g.ff)+rpNum(g.fp)+rpNum(g.ffp)+rpNum(g.fpp)>0||!!(g.o&&String(g.o).trim())||(g.f||[]).length>0;
function rpBody(r,ac){const can=cap('repo','e'),flat=[];r.gr.forEach((g,gi)=>(g.f||[]).forEach((id,pi)=>flat.push({id,gi,pi})));
  return `<div class='rp-bd'>
<div style='display:flex;flex-wrap:wrap;align-items:center'>${r.sup.map(s=>`<span class='rp-ch sm on sp'>${IR.sup}${esc(s)}</span>`).join('')||`<span class='mut' style='font-size:13px'>Sin supervisor</span>`}</div>
<div class='mut' style='font-size:13px;margin:4px 0 0;display:flex;align-items:center;gap:5px'>${IR.usr} Reporta: ${esc(r.responsable||'—')}${rnMod(r)&&r.creado?` <span style='opacity:.75'>· ${esc(rpStamp(r.creado))}</span>`:''}</div>
${r.gr.map((g,gi)=>({g,gi})).filter(x=>rpGI(x.g)).map(({g,gi})=>`<div class='rp-gr'><div class='rp-gt'><span class='rp-badge'>${gi+1}</span>${esc(g.c||'Grupo '+(gi+1))}<span class='tp ${g.t==='piedra'?'pi':''}'>${g.t==='piedra'?'Piedra':'Normal'}</span></div>
${rpLines(g)}${rpTotHtml(rpT([{gr:[g]}]))}
${(g.f||[]).length?`<div class='rp-ph'>${g.f.map((id,pi)=>phImg({id},`data-lb='${esc(r.id)}|${flat.findIndex(x=>x.gi===gi&&x.pi===pi)}'`)).join('')}</div>`:''}</div>`).join('')}
${r.obs_final?`<div class='rp-fin'><b>${IR.note} Observaciones</b>${esc(r.obs_final)}</div>`:''}
<div class='rp-mod'>${IR.clock}<span>${rnMod(r)?'Modificado':'Realizado'} ${esc(rpStamp(r.modificado||r.creado))} · ${esc(rnNm(rnMod(r)?(r.mod_por||'—'):(r.creado_por||r.mod_por||'—')))}</span></div>${chgBox(r.cambios,rnMod(r))}${cap('repo','b')?`<div class='xdl'><button type='button' data-xdel='rep|${esc(r.id)}' aria-label='Borrar reporte'>${ICT}<span>Borrar</span></button></div>`:''}</div>`}
/* buscador: por trabajo, compania o grupo, en todas las fechas */
const rpSq=()=>`<div style='position:relative;margin:10px 0 4px'><input id='rp_sq' class='rp-in' style='padding-right:44px' placeholder='Buscar trabajo o grupo' value='${esc(RPS.q)}' autocomplete='off'>${RPS.q?`<button type='button' id='rp_sqx' aria-label='Borrar búsqueda' style='position:absolute;right:6px;top:50%;transform:translateY(-50%);width:34px;height:34px;padding:0;border-radius:50%;font-size:16px;line-height:1'>✕</button>`:''}</div>`;
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#rp_sqx')){RPS.q='';rp(true)}});
function rpSr(){const q=rpNk(RPS.q),R=RP.rows.filter(r=>[r.trabajo,r.compania].concat(r.gr.map(g=>g.c)).some(x=>rpNk(x).includes(q))).sort((a,b)=>String(b.fecha).localeCompare(String(a.fecha)));
  if(!R.length)return `<div class='card as-empty'>Sin resultados</div>`;
  return `<div class='rp-pills' style='margin:4px 0'><span class='rp-pl'>${R.length} reporte${R.length===1?'':'s'}</span>${rpPills(rpT(R))}</div>`+R.slice(0,40).map(r=>`<div class='rp-sec'>${esc(cap1(fdlong(r.fecha)))}</div>`+rpCard(r)).join('')+(R.length>40?`<p class='mut'>Se muestran 40 de ${R.length}. Escribe más para afinar.</p>`:'')}
document.addEventListener('input',e=>{const t=e.target;if(!t||t.id!=='rp_sq')return;RPS.q=t.value;rp(true);const i=$('#rp_sq');if(i){i.focus();try{i.setSelectionRange(t.value.length,t.value.length)}catch(x){}}});
/* tarjetas pequeñas: acumulado total de cada trabajo (todas las semanas) */
function rpAccCard(){const m=new Map();RP.rows.forEach(r=>{const k=rpNk(r.trabajo);if(!m.has(k))m.set(k,{n:r.trabajo,R:[]});m.get(k).R.push(r)});
  const L=[...m.values()].map(o=>({n:o.n,t:rpT(o.R)})).sort((a,b)=>b.t.t-a.t.t);if(!L.length)return '';
  return `<div class='ra-l'>${IR.rock}Acumulado por trabajo</div><div class='ra'>`+L.map(o=>{const jo=rpJob(o.n),ft=jo?rpNum(jo.ft):0,tot=Math.max(o.t.t,ft)||1,pc=ft>0?o.t.t/ft*100:0;
    return `<div class='ra-c' title='${esc(o.n)}'><b>${esc(o.n)}</b><i>${rpFmt(o.t.t)}<small> ft</small></i><div class='ra-b'><i style='width:${o.t.n/tot*100}%'></i><i class='p' style='width:${o.t.p/tot*100}%'></i></div>${ft>0?`<span title='de ${rpFmt(ft)} ft'>${pc.toFixed(pc<10?1:0)}%</span>`:''}</div>`}).join('')+`</div>`}
(function(){const st=document.createElement('style');st.textContent=`.ra-l{display:flex;align-items:center;gap:6px;margin:10px 0 6px;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.5px;color:var(--acc)}
.ra{display:grid;grid-template-columns:repeat(auto-fill,minmax(80px,1fr));gap:6px;margin-bottom:6px}
.ra-c{min-width:0;display:flex;flex-direction:column;padding:6px 8px 6px;border-radius:12px;color:#fff;border:1px solid #c9540a;background:radial-gradient(130% 120% at 100% 0%,rgba(255,214,160,.45),transparent 60%),linear-gradient(135deg,#c9540a 0%,#e8680f 50%,#f0913a 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 3px 10px rgba(201,84,10,.3)}
.ra-c b{display:block;color:#fff;font-size:11.5px;line-height:1.2;overflow-wrap:anywhere}.ra-c>i{display:block;margin-top:auto;font-style:normal;font-size:15px;font-weight:800;color:#fff;line-height:1.2}.ra-c small{font-size:11px;color:#ffe6cc}
.ra-b{display:flex;height:5px;margin:3px 0 1px;border-radius:99px;overflow:hidden;background:rgba(47,32,22,.28)}.ra-b i{background:#fff}.ra-b i.p{background:#2f2016}
.ra-c span{display:block;font-size:10px;font-weight:700;color:#3a1e08;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`;document.head.appendChild(st)})();
function vRpList(){
  const head=`<h1>Reportes</h1>`;
  if(!RP.ok)return head+`<div class='card as-empty'>${RP.err?`${esc(RP.err)}<br><button id='rp_retry' style='margin-top:10px'>Reintentar</button>`:'Cargando...'}</div>`;
  const can=cap('repo','c'),hoy=RP.hoy||today(),nb=can?`<button id='rp_new2' class='tkb p'>+ Nuevo</button>`:'',newBtn=can?`<div style='display:flex;justify-content:flex-end;margin:6px 0'>${nb}</div>`:'';
  if(RPS.day){const d=RPS.day,L0=RP.rows.filter(r=>r.fecha===d),jobsD=[...new Set(L0.map(r=>r.trabajo))].sort(),L=L0.filter(r=>!RPS.jf||r.trabajo===RPS.jf).sort((a,b)=>String(b.modificado).localeCompare(String(a.modificado))),t=rpTot(L),tn=rpT(L);
    return `<div class='dy-st'><button data-rpback='' aria-label='Volver a la semana'>‹ Semana</button><b>${esc(cap1(fdlong(d)))}</b>${d===hoy?`<span class='dy-hoy'>Hoy</span>`:''}</div>${newBtn}
${jobsD.length>1?`<div class='rp-jf wr'><button class='rp-ch ${RPS.jf?'':'on'}' data-jf=''>Todos (${L0.length})</button>${jobsD.map(j=>`<button class='rp-ch ${RPS.jf===j?'on':''}' data-jf='${esc(j)}'>${esc(j)}</button>`).join('')}</div>`:''}${(()=>{const jn=jobsD.length===1?jobsD[0]:RPS.jf,jo=jn&&rpJob(jn);return jo&&window.rpJobBar?window.rpJobBar(jo,2):''})()}
${L.length?`<div class='rp-tiles' style='grid-template-columns:repeat(4,1fr)'><div class='rp-tl'><b>${L.length}</b><span>Reportes</span></div><div class='rp-tl'><b style='color:var(--acc)'>${rpFmt(tn.n)}</b><span>Normal</span></div><div class='rp-tl'><b style='color:#5b7088'>${rpFmt(tn.p)}</b><span>Piedra</span></div><div class='rp-tl' style='border-color:var(--acc)'><b style='color:#6b4423'>${rpFmt(tn.t)}</b><span>Total ft</span></div></div>`:''}
${(()=>{const js=RPS.jf?[RPS.jf]:jobsD;if(!js.length||!L.length)return '';return `<div class='rp-acc'>${IR.rock}<span class='at'>Acumulado</span>${js.map(jn=>`<span class='ai'>${esc(jn)} <b>${rpFmt(rpAcc({trabajo:jn,fecha:d}).t)}</b></span>`).join('')}<span class='au'>ft</span></div>`})()}
${L.map(rpCard).join('')||`<div class='card as-empty'>Todavía no hay reportes este día</div>`}`}
  if(RPS.q.trim()&&RP.rows.length)return hdrNew(head,nb)+rpSq()+rpSr();
  if(RP.rows.length&&(!RPS.wk||!RP.rows.some(r=>monOf(r.fecha)===RPS.wk))){RPS.wk='';return hdrNew(head,nb)+rpSq()+rpAccCard()+`<p class='mut' style='margin-top:6px'>Toca una semana para ver sus reportes.</p>`+wkCards(RP.rows,'data-rpwk',rnP)}
  const WR=RP.rows.filter(r=>!RPS.wk||monOf(r.fecha)===RPS.wk),jobsW=[...new Set(WR.map(r=>r.trabajo))].sort();if(RPS.jf&&!jobsW.includes(RPS.jf))RPS.jf='';
  const WF=WR.filter(r=>!RPS.jf||r.trabajo===RPS.jf),days=[...new Set(WF.map(r=>r.fecha))].sort().reverse(),wt=rpT(WF),wl=jobsW.filter(j=>!RPS.jf||j===RPS.jf),wd=WF.map(r=>r.fecha).sort().pop();
  const wkTop=RPS.wk&&WR.length?(jobsW.length>1?`<div class='rp-jf wr'><button class='rp-ch ${RPS.jf?'':'on'}' data-jf=''>Todos (${WR.length})</button>${jobsW.map(j=>`<button class='rp-ch ${RPS.jf===j?'on':''}' data-jf='${esc(j)}'>${esc(j)}</button>`).join('')}</div>`:'')+`<div class='rp-tiles' style='grid-template-columns:repeat(4,1fr)'><div class='rp-tl'><b>${WF.length}</b><span>Reportes</span></div><div class='rp-tl'><b style='color:var(--acc)'>${rpFmt(wt.n)}</b><span>Normal</span></div><div class='rp-tl'><b style='color:#5b7088'>${rpFmt(wt.p)}</b><span>Piedra</span></div><div class='rp-tl' style='border-color:var(--acc)'><b style='color:#6b4423'>${rpFmt(wt.t)}</b><span>Total ft</span></div></div>`+(wl.length?`<div class='rp-acc'>${IR.rock}<span class='at'>Acumulado</span>${wl.map(j=>`<span class='ai'>${esc(j)} <b>${rpFmt(rpAcc({trabajo:j,fecha:wd||'9999'}).t)}</b></span>`).join('')}<span class='au'>ft</span></div>`:'')+(cap('repo','i')?`<div class='rp-pdfw'><button data-rpdpdf class='rp-pdf'><svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z'/><path d='M14 3v5h5M9 13h6M9 17h4'/></svg>Informe PDF</button></div>`:''):'';
  return hdrNew(head,nb)+(RP.rows.length?rpSq():'')+(RPS.wk?wkHead(RPS.wk,'data-rpwb'):'')+wkTop+(days.length?days.map(d=>{const L=WF.filter(r=>r.fecha===d),t=rpTot(L),dt=pdt(d),jobs=[...new Set(L.map(r=>r.trabajo))];
    return `<div class='rp-day' data-rpday='${d}'><div class='rp-dt'><b>${dt.getUTCDate()}</b><span>${MESL[dt.getUTCMonth()].slice(0,3)}</span></div><div class='rp-dm'><b>${esc(cap1(DNL[(dt.getUTCDay()+6)%7]))}${d===hoy?' · Hoy':''}${L.some(r=>rnP(r)&&!rnMod(r))?"<span class='rp-new'>Nuevo</span>":''}${L.some(r=>rnP(r)&&rnMod(r))?"<span class='rp-new mod'>Modificación</span>":''}</b><div style='white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#e8680f;font-weight:800'>${esc(jobs.join(' · '))}</div><div class='rp-pills'>${rpPills(rpT(L))}</div></div><span class='rp-cnt'><b class='c1' title='Reportes'>${L.length}</b><span class='c2' title='Grupos'>${IR.grp}${t.g}</span></span></div>`}).join(''):`<div class='card as-empty'>Aún no hay reportes${can?'. Toca «+ Nuevo» para empezar.':''}</div>`)+(RP.cached?`<p class='mut'>Datos guardados · sin conexión</p>`:'')}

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
  const rows=vis.map(x=>{const on=sel.has(x);return `<button type='button' class='wd-r ${on?'on':''}' data-gwr='${i}|${esc(x)}'><span class='wd-ck'>${on?'✓':''}</span><span class='wd-nm'>${esc(x)}</span></button>`}).join('');
  const tags=[...sel].map(x=>`<button type='button' class='wd-tag' data-gwr='${i}|${esc(x)}'>${esc(x)} <b>×</b></button>`).join('');
  if(!pool.length)return `<p class='mut' style='margin:4px 0'>Todavía no hay trabajadores. Agrégalos en la Base de Datos, pestaña Trabajadores.</p>`;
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
  const groups=f.gr.slice(0,6);while(groups.length<n)groups.push(blankG());f.gr=groups;
  return `<button data-rpcancel='' style='padding:8px 14px;margin-bottom:6px'>‹ ${E?'Cancelar':'Volver'}</button><h1 style='margin:4px 0 8px'>${E?'Editar reporte':'Nuevo reporte'}</h1>
<div class='rp-fc'>${sec(IR.clock,'Fecha')}<input type='date' id='rp_fecha' class='rp-in' value='${esc(f.fecha)}' max='${esc(RP.hoy||today())}'></div>
<div class='rp-fc'>${sec(IR.sup,'Supervisor','puedes escoger varios')}<div>${allS.map(s=>`<button type='button' class='rp-ch ${f.sup.includes(s)?'on':''}' data-sp='${esc(s)}'>${esc(s)}</button>`).join('')||`<span class='mut' style='font-size:13px'>No hay supervisores. En el menú → Trabajadores marca la ocupación «Supervisor».</span>`}</div></div>
<div class='rp-fc'>${sec(IR.job,'Nombre del trabajo')}<div>${(jn.includes(f.trab)||!f.trab?jn:jn.concat([f.trab])).map(j=>`<button type='button' class='rp-ch ${j===f.trab?'on':''}' data-jb='${esc(j)}'>${esc(j)}</button>`).join('')||`<span class='mut' style='font-size:13px'>Primero crea el trabajo en la pestaña Trabajos.</span>`}</div></div>
<div class='rp-fc'>${sec(IR.bld,'Compañía','según el trabajo')}${(()=>{const jco=jobCo(f.trab);if(!f.trab)return `<span class='mut' style='font-size:13px'>Primero escoge el trabajo.</span>`;if(jco)return `<span class='rp-ch on' style='margin:0'>${IR.bld}${esc(jco)}</span>`;const cs=coList();return `<div>${cs.map(c=>`<button type='button' class='rp-ch ${c===f.comp?'on':''}' data-cpk='${esc(c)}'>${esc(c)}</button>`).join('')||`<span class='mut' style='font-size:13px'>Este trabajo no tiene compañía. Asígnala en Trabajos.</span>`}</div>${cs.length?`<div class='mut' style='font-size:12px;margin-top:4px'>Este trabajo aún no tiene compañía: escoge una.</div>`:''}`})()}</div>
<div class='rp-fc'>${sec(IR.usr,'Responsable','quien hace el reporte')}<span class='rp-ch on' style='margin:0'>${IR.usr}${esc(E?(E.responsable||'—'):(ME.nombre||ME.correo||RP.yo||'Tú'))}</span></div>
<div class='rp-sec'>${IR.grp} Grupos <i>hasta 6 · el siguiente aparece al llenar el anterior</i></div>
${groups.slice(0,n).map(gcard).join('')}${n<6?`<div class='rp-nx'>Al llenar este grupo aparecerá el Grupo ${n+1}</div>`:''}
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
  if(g('#rp_del')){if(offNow())return toast(OFFMSG);return confirmDel('Se borrará este reporte con sus fotos. No se puede deshacer.',()=>rpDoDel(RPS.edit))}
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
function ocuAll(){if(AT.ofi&&AT.ofi.length)return AT.ofi;const s=new Set(OCU0);AT.wk.forEach(w=>(w.ocup||'').split(',').filter(Boolean).forEach(o=>s.add(o)));return[...s]}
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
.jc-thw{margin-top:10px;height:150px;border-radius:12px;overflow:hidden;background:#fff;border:1px solid rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center;cursor:pointer}.jc-thw img{width:100%;height:100%;object-fit:cover;object-position:top left;display:block}.jc-thp{color:#8a7560;font-size:12px;display:flex;gap:6px;align-items:center}.jc-mp{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px;flex-wrap:wrap}.jc-mi{font-size:12px;color:#cfae88}.jc-mi b{color:#f6cfa6}.jc-mb{padding:6px 12px;font-size:13px;font-weight:700;border-radius:10px;border:0;color:#fff;background:linear-gradient(135deg,#e8903a,#c9702a);display:inline-flex;gap:5px;align-items:center}.jc-s{font-size:12px;color:#cfae88;margin-top:1px}.jc-go{flex:none;color:#f6cfa6;font-size:22px;opacity:.8}
.jc .jb{margin-top:6px;max-width:none}.jc .jb-t{color:#e3c7a4;font-size:12px;margin-bottom:3px}.jc .jb-t b{color:#fff}.jc .jb-b{background:rgba(255,255,255,.16);height:8px}.jc .jb-b i:nth-child(2){background:#7d96b3!important}
.jc .jb-pl{margin-top:5px}.jc .jb-pl .n{background:rgba(240,145,58,.28);color:#ffc58a}.jc .jb-pl .p{background:rgba(125,150,179,.28);color:#c3d3e6}.jc .jb-pl .f{background:rgba(255,255,255,.12);color:#f6e3cc}.jc .jb-pl em{color:#cfae88}
.jchips{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}
.tkbar{display:flex;gap:5px;align-items:center;margin:2px 0 10px;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}.tkbar::-webkit-scrollbar{display:none}
.tkb{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:4px;padding:7px 8px;font-size:12px;font-weight:800;border-radius:999px;border:1px solid color-mix(in srgb,var(--acc) 40%,var(--line));background:var(--card);color:var(--acc2);text-decoration:none;white-space:nowrap;box-shadow:none;line-height:1;width:auto;min-height:0}
.tkb.p{background:linear-gradient(135deg,var(--acc2),var(--acc));color:#fff;border-color:transparent;box-shadow:0 2px 7px color-mix(in srgb,var(--acc) 35%,transparent)}
.tkb.br{background:linear-gradient(135deg,#2f2016,#573721);color:#f6cfa6;border-color:#3a2616}
.jh{display:flex;align-items:center;justify-content:space-between;margin:12px 4px 4px;font-size:14px}.jh span{font-size:12px;font-weight:800;color:var(--mut);background:var(--line);padding:1px 8px;border-radius:99px}
.mleg{display:flex;flex-wrap:wrap;gap:5px;margin:10px 0}.mleg::-webkit-scrollbar{display:none}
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
document.addEventListener('change',e=>{const t=e.target;if(t&&t.id==='j_co'){const j=J.find(x=>x.id===jsel);if(j)saveJob(j,{comp:t.value.replace(/\s+/g,' ').trim().slice(0,80).toUpperCase()});return}if(!t||(t.id!=='j_ft'&&t.id!=='j_pft'))return;const j=J.find(x=>x.id===jsel);if(!j)return;const v=t.value.replace(',','.').replace(/[^0-9.]/g,'');t.value=v;saveJob(j,t.id==='j_pft'?{pft:v}:{ft:v})});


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
/* miniatura del mapa en la tarjeta: pagina 1 del PDF con las marcas; se rehace si cambia el PDF o alguien lo edita */
const TH={},THQ=[],THS=new Set();let THB=false;
const thKey=j=>j.id+'|'+j.pdf+'|'+(j.acu||'');
window.jcThumb=function(j){const k=thKey(j);if(TH[k])return TH[k];if(!THS.has(k)&&!REPLAY){THS.add(k);cget('th:'+k).then(v=>{if(v&&String(v).startsWith('data:')){TH[k]=v;thPaint(j.id,v)}else{THQ.push(j);thRun()}}).catch(()=>{THQ.push(j);thRun()})}return ''};
function thPaint(id,src){document.querySelectorAll("[data-thw='"+id+"']").forEach(w=>{w.innerHTML="<img src='"+src+"' alt='Mapa' draggable='false'>"})}
async function thRun(){if(THB)return;THB=true;try{while(THQ.length){const j=THQ.shift();if(offNow()){THS.delete(thKey(j));continue}
  try{const k=thKey(j),lib=await peLib(),u=await pdfBytes(j.pdf),doc=await lib.getDocument({data:u}).promise;let ann={};
    try{const a=await rpc('anot_get',{job:j.id});let ad=a&&a.ok?a:null;if(!ad)ad=JSON.parse(await cget(peKey(j.id))||'null');if(ad&&ad.data)ann=JSON.parse(ad.data).pages||{}}catch(e){}
    const pg=await doc.getPage(1),v1=pg.getViewport({scale:1}),vp=pg.getViewport({scale:Math.min(2,640/v1.width)}),cv=document.createElement('canvas');cv.width=Math.round(vp.width);cv.height=Math.round(vp.height);
    const cx=cv.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,cv.height);await pg.render({canvasContext:cx,viewport:vp}).promise;(ann[1]||[]).forEach(it=>peItem(it,cx,cv.width,cv.height));
    const src=cv.toDataURL('image/jpeg',.72);TH[k]=src;try{cput('th:'+k,src)}catch(e){}thPaint(j.id,src);try{doc.destroy()}catch(e){}}catch(e){THS.delete(thKey(j))}}}finally{THB=false}}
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
  confirmDel('Se quitará el PDF de este trabajo (el archivo sigue en tu Drive). Las marcas guardadas también dejarán de verse.',async()=>{try{await saveJob(j,{pdf:'',pdfn:''});toast('PDF quitado');try{render()}catch(x){}}catch(x){toast(emsg(x))}})},true);
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('#j_lnk_b');if(!b)return;const j=J.find(x=>x.id===(b.dataset.pj||jsel)),inp=document.getElementById('j_lnk');if(!j||!inp)return;
  const v=(inp.value||'').trim(),m=v.match(/\/d\/([A-Za-z0-9_-]{15,})/)||v.match(/[?&]id=([A-Za-z0-9_-]{15,})/);
  if(!m)return toast('Pega el enlace completo del archivo en Drive');if(offNow())return toast(OFFMSG);
  b.disabled=true;const t0=b.textContent;b.textContent='Revisando…';
  try{const r=await rpc('plan_chk',{id:m[1]});if(!r.ok)throw new Error(r.error||'No pude abrir ese archivo');
    if(r.mime&&r.mime!=='application/pdf')throw new Error('Ese archivo no es un PDF');
    await saveJob(j,{pdf:m[1],pdfn:r.name||'plano.pdf'});toast('PDF guardado ✓');try{render()}catch(x){}}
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
    if(fid){PDFUP.txt='Guardando…';pdfUpUI();await saveJob(j,{pdf:fid,pdfn:f.name});PDFUP.txt='';PDFUP.err='';toast('PDF guardado ✓');try{render()}catch(x){}return}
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
const rnTag=r=>rnP(r)?(rnMod(r)?`<span class='rp-new mod${rnBl()}'>Modificación</span>`:`<span class='rp-new${rnBl()}'>Nuevo</span>`):'';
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
  const html=x.k==='del'?`<div class='rnb-i' data-rngo='1'><span class='rnb-d mod'></span><div class='rnb-t'><b>Permiso para borrar · ${x.t==='rep'?'Reporte':'Asistencia'}</b><span>${esc(x.a)}${x.b?' · '+esc(x.b):''}</span><span class='rnb-w'>${esc(rnDay(x.f))}${x.w?(rnDay(x.f)?' · ':'')+'Lo pide '+esc(x.w):''}</span></div>${L.length>1?`<em>+${L.length-1}</em>`:''}<span class='rnb-bt'><button class='rnb-ok' data-rnok='1'>Permitir</button><button class='rnb-no' data-rnno='1'>Cancelar</button></span></div><button class='rnb-x' data-rnx='1' aria-label='Cerrar'>✕</button>`:`<div class='rnb-i' data-rngo='1'><span class='rnb-d ${x.m?'mod':''}'></span><div class='rnb-t'><b>${x.m?'Modificación':'Nuevo'} · ${x.t==='rep'?'Reporte':'Asistencia'}</b><span>${esc(x.a)}${x.b?' · '+esc(x.b):''}</span><span class='rnb-w'>${esc(rnDay(x.f))}${x.w?(rnDay(x.f)?' · ':'')+(x.m?'Modificó ':'Por ')+esc(x.w):''}</span></div>${L.length>1?`<em>+${L.length-1}</em>`:''}<i>Ver</i></div><button class='rnb-x' data-rnx='1' aria-label='Cerrar'>✕</button>`;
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
  if(g.dataset.drgo)drGo(g.dataset.drgo);else{const k=g.dataset.drno;if(g.dataset.arm!=='1'){g.dataset.arm='1';g.textContent='¿Borrar?';setTimeout(()=>{if(g.isConnected){g.dataset.arm='';g.textContent='✕'}},3500);return}drClr(k);toast('Borrador descartado')}},true);
setTimeout(async()=>{try{const c=await cget('pl:drafts');if(c&&typeof c==='object'){DRF.rep=DRF.rep||c.rep||null;DRF.asis=DRF.asis||c.asis||null}}catch(e){}DRF.ok=true;drBar()},1200);
setInterval(()=>{drSnap();drBar()},1500);
window.addEventListener('online',()=>setTimeout(drBar,800));

;(()=>{const st=document.createElement('style');st.textContent=`
.rp-acc{display:flex;align-items:center;gap:6px 10px;flex-wrap:wrap;font-size:12.5px;padding:8px 12px;margin:8px 0 10px;border-radius:14px;background:color-mix(in srgb,var(--acc) 9%,var(--card));border:1px solid color-mix(in srgb,var(--acc) 26%,var(--line))}
.rp-acc svg{flex:none;color:var(--acc);vertical-align:0}
.rp-pdfw{display:flex;justify-content:flex-end;margin:2px 0 6px}
.rp-pdf{display:inline-flex;align-items:center;gap:6px;padding:6px 12px 6px 10px;border-radius:99px;font-size:12.5px;font-weight:700;color:var(--acc);background:color-mix(in srgb,var(--acc) 10%,var(--card));border:1px solid color-mix(in srgb,var(--acc) 28%,var(--line));box-shadow:none;transition:transform 160ms cubic-bezier(.23,1,.32,1),background-color 150ms ease,opacity 150ms ease}
.rp-pdf svg{width:15px;height:15px;flex:none}
.rp-pdf:active{transform:scale(.97)}
.rp-pdf:disabled{opacity:.55}
@media (hover:hover) and (pointer:fine){.rp-pdf:hover{background:color-mix(in srgb,var(--acc) 17%,var(--card))}}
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
const PECOL=['#e8680f','#d62f27','#1f6fe0','#1f9d55','#111111','#ffd23f','#ffffff'];
const peFont=px=>'800 '+px+'px system-ui,-apple-system,Segoe UI,sans-serif';let peMC=null;
function peTxW(ls,px){try{peMC=peMC||document.createElement('canvas').getContext('2d');peMC.font=peFont(px);return Math.max(1,...ls.map(t=>peMC.measureText(t).width))}catch(e){return Math.max(1,...ls.map(t=>t.length))*px*.58}}
const peWhen=s=>{try{return new Date(s).toLocaleString('es',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})}catch(e){return ''}};
const peTO=(p,ms)=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(new Error('tardó demasiado')),ms))]);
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
#pdfe .pe-bar{display:flex;gap:6px;align-items:center;justify-content:center;flex-wrap:wrap;padding:8px 8px max(8px,env(safe-area-inset-bottom));background:#2a1a10;border-top:1px solid #4b2d1a}
#pdfe .pe-col{width:26px!important;min-width:26px!important;height:26px!important;padding:0!important;border-radius:50%!important;border:2px solid rgba(255,255,255,.35)!important}
#pdfe .pe-col.on{border-color:#fff!important;transform:scale(1.15)}
#pdfe .pe-col.w{box-shadow:inset 0 0 0 1px rgba(0,0,0,.18)!important}#pdfe .pe-col.w.on{border-color:#e8680f!important}
#pdfe .pe-sep{width:1px;height:24px;background:rgba(255,255,255,.18);margin:0 2px}
#pdfe .pe-msg{margin:40px auto;color:#e6c9a4}
#pe-modal{position:fixed;inset:0;z-index:90;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:20px}
#pe-modal>div{background:var(--card,#fff);color:var(--tx,#2f2016);border-radius:18px;padding:16px;width:100%;max-width:340px;box-shadow:0 12px 40px rgba(0,0,0,.4)}
#pe-modal input{width:100%;margin:10px 0}#pe-modal textarea{display:block;box-sizing:border-box;width:100%;margin:10px 0 4px;min-height:92px;max-height:40vh;padding:10px 12px;border-radius:12px;border:1.5px solid rgba(87,55,33,.35);font:700 16px/1.35 system-ui,-apple-system,Segoe UI,sans-serif;text-align:center;resize:none;background:var(--card,#fff);color:inherit}#pe-modal textarea:focus{outline:none;border-color:#e8680f;box-shadow:0 0 0 3px rgba(232,104,15,.18)}#pe-modal .pe-hint{margin:0 0 12px;font-size:12px;opacity:.7;text-align:center}#pe-modal .r{display:flex;gap:8px}#pe-modal .r button{flex:1}
`;document.head.appendChild(s)};
function peModal(html,ok){let m=document.getElementById('pe-modal');if(m)m.remove();m=document.createElement('div');m.id='pe-modal';m.innerHTML='<div>'+html+'</div>';document.body.appendChild(m);
  m.addEventListener('click',ev=>{const b=ev.target.closest('button');if(ev.target===m){m.remove();return}if(!b)return;if(b.dataset.k==='ok'){const v=(m.querySelector('input,textarea')||{}).value;m.remove();ok&&ok(v)}else if(b.dataset.k==='no'){m.remove()}else if(b.dataset.k==='x'){m.remove();ok&&ok('x')}});
  const i=m.querySelector('input,textarea');if(i)setTimeout(()=>i.focus(),50)}
function peBox(it,W,H){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;const A=(x,y)=>{x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)};
  if(it.t==='p'||it.t==='h')(it.pts||[]).forEach(q=>A(q[0]*W,q[1]*H));else if(it.t==='l'){A(it.a[0]*W,it.a[1]*H);A(it.b[0]*W,it.b[1]*H)}
  else if(it.t==='x'){const px=it.s/1000*W,ls=String(it.tx||'').split('\n'),w=peTxW(ls,px)+px*.2,h=ls.length*px*1.2;A(it.x*W,it.y*H);A(it.x*W+w,it.y*H+h)}
  if(x0>x1){x0=y0=x1=y1=0}return{x0,y0,x1,y1}}
function peItem(it,c,W,H){c.save();c.lineCap='round';c.lineJoin='round';
  if(it.r){const b=peBox(it,W,H),cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2;c.translate(cx,cy);c.rotate(it.r);c.translate(-cx,-cy)}
  if(it.t==='p'||it.t==='h'){const P=it.pts;if(!P||!P.length){c.restore();return}c.strokeStyle=it.c;c.lineWidth=it.w/600*W*(it.t==='h'?5:1);if(it.t==='h'){c.globalAlpha=.38;c.lineCap='butt'}
    c.beginPath();c.moveTo(P[0][0]*W,P[0][1]*H);if(P.length===1)c.lineTo(P[0][0]*W+.1,P[0][1]*H);for(let i=1;i<P.length;i++)c.lineTo(P[i][0]*W,P[i][1]*H);c.stroke()}
  else if(it.t==='l'){c.strokeStyle=it.c;c.lineWidth=it.w/600*W;c.beginPath();c.moveTo(it.a[0]*W,it.a[1]*H);c.lineTo(it.b[0]*W,it.b[1]*H);c.stroke()}
  else if(it.t==='x'){const px=it.s/1000*W,ls=String(it.tx||'').split('\n');c.font=peFont(px);c.textBaseline='top';c.lineWidth=px/5;c.strokeStyle=it.c==='#ffffff'?'rgba(0,0,0,.75)':'rgba(255,255,255,.9)';c.fillStyle=it.c;let x0=it.x*W;if(it.al==='c'){c.textAlign='center';x0+=(peTxW(ls,px)+px*.2)/2}ls.forEach((t,i)=>{c.strokeText(t,x0,it.y*H+i*px*1.2);c.fillText(t,x0,it.y*H+i*px*1.2)})}
  c.restore()}
function peRedraw(n){const o=PE.pg[n];if(!o||!o.ov)return;const c=o.ov.getContext('2d'),W=o.ov.width,H=o.ov.height;c.clearRect(0,0,W,H);(PE.ann[n]||[]).forEach(it=>peItem(it,c,W,H));if(o.live)peItem(o.live,c,W,H);
  const g=peSelG(n);if(g){c.save();c.translate(g.cx,g.cy);c.rotate(g.rot);c.setLineDash([8*g.k,6*g.k]);c.lineWidth=2*g.k;c.strokeStyle='#1f6fe0';c.strokeRect(-g.hw,-g.hh,2*g.hw,2*g.hh);c.setLineDash([]);c.beginPath();c.moveTo(0,-g.hh);c.lineTo(0,-g.hl);c.stroke();c.beginPath();c.arc(0,-g.hl,13*g.k,0,7);c.fillStyle='#fff';c.fill();c.stroke();c.font='700 '+(17*g.k)+'px system-ui,sans-serif';c.fillStyle='#1f6fe0';c.textAlign='center';c.textBaseline='middle';c.fillText('↻',0,-g.hl+g.k);
    if(g.isT){const R=12*g.k,a=4.5*g.k,h=3*g.k;c.beginPath();c.arc(g.hw,g.hh,R,0,7);c.fillStyle='#fff';c.fill();c.lineWidth=2*g.k;c.strokeStyle='#1f6fe0';c.stroke();c.translate(g.hw,g.hh);c.lineWidth=1.8*g.k;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(-a,-a);c.lineTo(a,a);c.moveTo(-a,-a+h);c.lineTo(-a,-a);c.lineTo(-a+h,-a);c.moveTo(a,a-h);c.lineTo(a,a);c.lineTo(a-h,a);c.stroke()}
    c.restore()}}
function peSelG(n){const s=PE.sel;if(!s||s.n!==n)return null;const o=PE.pg[n];if(!o||!o.ov)return null;const it=(PE.ann[n]||[])[s.i];if(!it)return null;
  const W=o.ov.width,H=o.ov.height,r=o.ov.getBoundingClientRect(),k=W/(r.width||W),b=peBox(it,W,H),pad=10*k,cx=(b.x0+b.x1)/2,cy=(b.y0+b.y1)/2,hw=(b.x1-b.x0)/2+pad,hh=(b.y1-b.y0)/2+pad,rot=it.r||0,hl=hh+36*k;
  const isT=it.t==='x',co=Math.cos(rot),si=Math.sin(rot);
  return{it,W,H,k,cx,cy,hw,hh,rot,hl,hx:cx+hl*Math.sin(rot),hy:cy-hl*Math.cos(rot),isT,sx:cx+hw*co-hh*si,sy:cy+hw*si+hh*co}}
async function peRender(n,pgEl){const o=PE.pg[n];if(!o)return;if(o.busy){o.again=true;return}o.busy=true;try{const pg=await PE.doc.getPage(n),v1=pg.getViewport({scale:1}),host=document.querySelector('#pdfe .pe-sc'),avail=Math.max(260,host.clientWidth-20),cw=Math.round(avail*PE.zoom),dpr=Math.min(window.devicePixelRatio||1,cw>1400?1:2),sc=cw/v1.width,ar0=v1.height/v1.width,pxW=Math.min(Math.max(cw*dpr,1600),Math.sqrt(5e6/ar0)),vp=pg.getViewport({scale:Math.max(sc*dpr,pxW/v1.width)});
  o.ar=v1.height/v1.width;pgEl.style.width=cw+'px';pgEl.style.height=Math.round(v1.height*sc)+'px';const cv=pgEl.querySelector('.pe-c'),ov=pgEl.querySelector('.pe-o'),tmp=document.createElement('canvas');tmp.width=Math.round(vp.width);tmp.height=Math.round(vp.height);
  await pg.render({canvasContext:tmp.getContext('2d'),viewport:vp}).promise;cv.width=tmp.width;cv.height=tmp.height;cv.getContext('2d').drawImage(tmp,0,0);ov.width=tmp.width;ov.height=tmp.height;tmp.width=tmp.height=0;o.ov=ov;o.done=true;peRedraw(n)}catch(e){}o.busy=false;if(o.again){o.again=false;o.done=false;peRender(n,pgEl)}}
function peLayout(){const sc=document.querySelector('#pdfe .pe-sc');if(!sc||!PE.doc)return;sc.innerHTML='';PE.pg={};PE.sel=null;PE.io&&PE.io.disconnect();const wr=document.createElement('div');wr.className='pe-wrap';sc.appendChild(wr);
  PE.io=new IntersectionObserver(es=>es.forEach(en=>{const n=+en.target.dataset.n,o=PE.pg[n];if(!o)return;if(en.isIntersecting){if(!o.done)peRender(n,en.target)}else if(o.done&&!o.busy&&!(PE.sel&&PE.sel.n===n)){const a=en.target.querySelector('.pe-c'),b=en.target.querySelector('.pe-o');if(a)a.width=a.height=0;if(b)b.width=b.height=0;o.done=false;o.ov=null}}),{root:sc,rootMargin:'600px 0px'});
  for(let n=1;n<=PE.doc.numPages;n++){const d=document.createElement('div');d.className='pe-pg';d.dataset.n=n;d.style.width=Math.round((sc.clientWidth-20)*PE.zoom)+'px';d.style.height=Math.round((sc.clientWidth-20)*PE.zoom*((PE.ars&&PE.ars[n])||1.294))+'px';d.innerHTML="<canvas class='pe-c'></canvas><canvas class='pe-o'></canvas>";wr.appendChild(d);PE.pg[n]={el:d};PE.io.observe(d);peBind(d,n)}}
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
    if(PE.tool==='t'){peModal("<b>Escribe el texto</b><textarea id='pe_tx' rows='3' maxlength='300' placeholder='Ej: Cruce aquí'></textarea><p class='pe-hint'>Toca Enter para pasar a otra línea. El texto queda centrado.</p><div class='r'><button data-k='no'>Cancelar</button><button class='p' data-k='ok'>Poner</button></div>",v=>{const ls=String(v||'').replace(/\r/g,'').split('\n').map(t=>t.replace(/\s+$/,''));while(ls.length&&!ls[0].trim())ls.shift();while(ls.length&&!ls[ls.length-1].trim())ls.pop();if(!ls.length)return;
      const s=PE.wd*5+8,o=PE.pg[n]||{},W=(o.ov&&o.ov.width)||1000,H=(o.ov&&o.ov.height)||W*((PE.ars&&PE.ars[n])||1.294),px=s/1000*W,wN=(peTxW(ls,px)+px*.2)/W,hN=ls.length*px*1.2/H,cx=Math.min(Math.max(0,x-wN/2),Math.max(0,1-wN)),cy=Math.min(Math.max(0,y-hN/2),Math.max(0,1-hN));
      const it={t:'x',c:PE.col,s,x:+cx.toFixed(4),y:+cy.toFixed(4),tx:ls.join('\n'),al:'c'};(PE.ann[n]=PE.ann[n]||[]).push(it);PE.undo.push({k:'add',n});PE.tool='mv';PE.sel={n,i:PE.ann[n].length-1};peDirty();peRedraw(n);peBar();peSelUI()});return}
    id=ev.pointerId;try{ov.setPointerCapture(id)}catch(e){}
    cur=PE.tool==='l'?{t:'l',c:PE.col,w:PE.wd,a:[x,y],b:[x,y]}:{t:PE.tool,c:PE.tool==='h'&&PE.col==='#111111'?'#ffd23f':PE.col,w:PE.wd,pts:[[+x.toFixed(4),+y.toFixed(4)]]};o.live=cur;peRedraw(n)});
  ov.addEventListener('pointermove',ev=>{if(!cur||ev.pointerId!==id)return;ev.preventDefault();const[x,y]=peXY(ev,ov);if(cur.t==='l')cur.b=[x,y];else{const L=cur.pts[cur.pts.length-1];if(Math.hypot(x-L[0],y-L[1])>.0012)cur.pts.push([+x.toFixed(4),+y.toFixed(4)])}peRedraw(n)});
  const end=ev=>{if(!cur||(ev&&ev.pointerId!==id))return;const o=PE.pg[n];o.live=null;if(cur.t==='l'){cur.a=cur.a.map(v=>+v.toFixed(4));cur.b=cur.b.map(v=>+v.toFixed(4))}(PE.ann[n]=PE.ann[n]||[]).push(cur);PE.undo.push({k:'add',n});cur=null;peDirty();peRedraw(n)};
  ov.addEventListener('pointerup',end);ov.addEventListener('pointercancel',end)}
function peDirty(){PE.dirty=true;const b=document.querySelector('#pdfe .sv');if(b)b.classList.add('dirty')}
function peInfo(){const e=document.querySelector('#pdfe .pe-info');if(!e)return;const i=PE.info;e.innerHTML=i&&i.cuando?`✎ Última edición: <b>${esc(i.por||'')}</b> · ${esc(peWhen(i.cuando))}${PE.ro?'':' <span style="opacity:.7">· al dar Guardar todos verán tus marcas</span>'}`:(PE.ro?'Todavía no hay marcas en este plano.':'Todavía no hay marcas. Dibuja y toca Guardar para que todos las vean.')}
function peBar(){const e=document.querySelector('#pdfe .pe-bar');if(!e)return;if(PE.ro){e.style.display='none';return}e.style.display='flex';
  const tb=(k,i,t)=>`<button data-pt='${k}' class='${PE.tool===k?'on':''}' title='${t}' aria-label='${t}'>${PEI[i||k]}</button>`;
  e.innerHTML=tb('mv','mv','Seleccionar y mover')+tb('p','p','Línea libre')+tb('h','h','Resaltar')+tb('l','l','Línea recta')+tb('t','t','Texto')+tb('e','e','Borrar una marca')+`<span class='pe-sep'></span>`+PECOL.map(c=>`<button data-pc='${c}' class='pe-col${c==='#ffffff'?' w':''} ${PE.col===c?'on':''}' style='background:${c}' aria-label='${c==='#ffffff'?'Color blanco':'Color'}'></button>`).join('')+`<span class='pe-sep'></span><button data-pw='1' title='Grosor'>${'●'.repeat(1)}<span style='font-size:${8+PE.wd*2}px;line-height:1'>●</span></button><button data-pu='1' title='Deshacer'>${PEI.u}</button>`;
  document.getElementById('pdfe').classList.toggle('draw',PE.tool!=='mv')}
async function peSave(){if(PE.busy||PE.ro)return;if(offNow())return toast(OFFMSG);PE.busy=true;const b=document.querySelector('#pdfe .sv');if(b)b.textContent='Guardando...';
  try{const data=JSON.stringify({v:1,pages:PE.ann}),r=await rpc('anot_save',{job:PE.job.id,data});if(!r.ok)throw new Error(r.error||'No se pudo guardar');
    PE.dirty=false;PE.info={por:r.por,cuando:r.cuando};const j=J.find(x=>x.id===PE.job.id);if(j){j.aid=r.id;j.apor=r.por;j.acu=r.cuando;j.apg=r.pgs||j.apg||''}try{cput(peKey(PE.job.id),JSON.stringify({data,por:r.por,cuando:r.cuando}))}catch(e){}peInfo();if(PE.tool==='t'){PE.tool='mv';peBar()}toast('Plano guardado ✓');render()}
  catch(x){toast('No se pudo guardar: '+emsg(x))}PE.busy=false;const b2=document.querySelector('#pdfe .sv');if(b2){b2.innerHTML=PEI.sv+' Guardar';b2.classList.toggle('dirty',PE.dirty)}}
function peClose(force){const go=()=>{const e=document.getElementById('pdfe');if(e)e.remove();const sm=document.getElementById('pe-selm');if(sm)sm.remove();PE.sel=null;document.body.style.overflow='';PE.doc=null;PE.cur=null;PE.io&&PE.io.disconnect()};
  if(PE.dirty&&!force){peModal("<b>Tienes cambios sin guardar</b><p class='mut' style='margin:8px 0 12px'>Si sales ahora, se pierden las marcas nuevas.</p><div class='r'><button data-k='no'>Seguir editando</button><button data-k='x' style='color:#d62f27'>Salir sin guardar</button></div>",v=>{if(v==='x')go()});return}go()}
async function pdfEd(j){if(PE.cur)return;PE.cur=j.id;peCss();
  const prev=document.getElementById('pdfe');if(prev)prev.remove();
  const e=document.createElement('div');e.id='pdfe';PE.job=j;PE.ro=!cap('tickets','a');PE.tool='mv';PE.undo=[];PE.dirty=false;PE.zoom=1;PE.ann={};PE.info=j.acu?{por:j.apor,cuando:j.acu}:null;
  e.innerHTML=`<div class='pe-top'><button data-pcl='1' aria-label='Cerrar'>${PEI.x}</button><b>${esc(j.pdfn||j.name||'Plano')}</b><button data-pshare='1' aria-label='Compartir con las marcas' title='Compartir con las marcas'>${PEI.sh}</button><button data-pz='-1' aria-label='Alejar'>${PEI.mi}</button><button data-pz='1' aria-label='Acercar'>${PEI.pl}</button>${PE.ro?'':`<button class='sv' data-psv='1'>${PEI.sv} Guardar</button>`}</div><div class='pe-info'></div><div class='pe-sc'><p class='pe-msg'>Abriendo plano...</p></div><div class='pe-bar' style='display:none'></div>`;
  document.body.appendChild(e);document.body.style.overflow='hidden';peInfo();peBindSc(e.querySelector('.pe-sc'));PE.sel=null;PE.gest=null;PE.ptrs=null;
  try{const [lib,pdfR,anR]=await Promise.all([Promise.race([peLib(),new Promise((_,no)=>setTimeout(()=>no(new Error('tardó demasiado')),25000))]),pdfBytes(j.pdf,pc=>{const m=document.querySelector('#pdfe .pe-msg');if(m)m.textContent='Descargando plano '+pc+'%'}).then(u=>({ok:true,u})),rpc('anot_get',{job:j.id}).catch(()=>null)]);
    if(!pdfR.ok)throw new Error(pdfR.error||'No se pudo abrir el PDF');
    let ad=anR&&anR.ok?anR:null;if(!ad){try{ad=JSON.parse(await cget(peKey(j.id))||'null')}catch(x){}}
    if(ad&&ad.data){try{PE.ann=(JSON.parse(ad.data).pages)||{}}catch(x){PE.ann={}}if(ad.por||ad.cuando)PE.info={por:ad.por,cuando:ad.cuando};try{cput(peKey(j.id),JSON.stringify({data:ad.data,por:ad.por,cuando:ad.cuando}))}catch(x){}}
    const u=pdfR.u;
    PE.doc=await lib.getDocument({data:u}).promise;if(!PE.cur)return;PE.ars={};try{for(let n=1;n<=Math.min(PE.doc.numPages,80);n++){const pg=await PE.doc.getPage(n),v=pg.getViewport({scale:1});PE.ars[n]=v.height/v.width}}catch(x){}peInfo();peBar();peLayout()}
  catch(x){PE.cur=null;const sc=document.querySelector('#pdfe .pe-sc');if(sc)sc.innerHTML=`<p class='pe-msg'>No se pudo abrir el plano dentro de la app (${esc(emsg(x))}).</p><button data-pfb='${esc(j.id)}' style='margin:0 auto'>Abrir PDF normal</button>`}}
document.addEventListener('click',async ev=>{const e=document.getElementById('pdfe');if(!e||!e.contains(ev.target))return;const b=ev.target.closest('button');if(!b)return;
  if(b.dataset.pcl)return peClose();if(b.dataset.psv)return peSave();
  if(b.dataset.pt){PE.tool=b.dataset.pt;const o=PE.sel;PE.sel=null;if(o)peRedraw(o.n);peSelUI();return peBar()}
  if(b.dataset.se){const t=PE.sel;if(!t||PE.ro)return;const it=(PE.ann[t.n]||[])[t.i];if(!it||it.t!=='x')return;const before=JSON.parse(JSON.stringify(it)),n=t.n,i=t.i;
    peModal("<b>Edita el texto</b><textarea id='pe_tx' rows='3' maxlength='300'></textarea><p class='pe-hint'>Toca Enter para pasar a otra línea.</p><div class='r'><button data-k='no'>Cancelar</button><button class='p' data-k='ok'>Guardar</button></div>",v=>{
      const ls=String(v||'').replace(/\r/g,'').split('\n').map(x=>x.replace(/\s+$/,''));while(ls.length&&!ls[0].trim())ls.shift();while(ls.length&&!ls[ls.length-1].trim())ls.pop();if(!ls.length||ls.join('\n')===before.tx)return;
      const cur=(PE.ann[n]||[])[i];if(!cur||cur.t!=='x')return;const o=PE.pg[n]||{},W=(o.ov&&o.ov.width)||1000,px=cur.s/1000*W,w0=(peTxW(String(cur.tx||'').split('\n'),px)+px*.2)/W,w1=(peTxW(ls,px)+px*.2)/W;
      cur.tx=ls.join('\n');cur.x=+Math.min(Math.max(0,cur.x+(w0-w1)/2),Math.max(0,1-w1)).toFixed(4);PE.undo.push({k:'mod',n,i,before});peDirty();peRedraw(n);peSelUI()});
    const ta=document.querySelector('#pe-modal textarea');if(ta){ta.value=before.tx||''}return}
  if(b.dataset.sd){const t=PE.sel;if(!t)return;const L=PE.ann[t.n]||[],it=L[t.i];if(!it)return;const c=JSON.parse(JSON.stringify(it));peMoveIt(c,.03,.03);L.push(c);PE.undo.push({k:'add',n:t.n});PE.sel={n:t.n,i:L.length-1};peDirty();peRedraw(t.n);return peSelUI()}
  if(b.dataset.sx){const t=PE.sel;if(!t)return;const it=(PE.ann[t.n]||[]).splice(t.i,1)[0];if(it)PE.undo.push({k:'del',n:t.n,it,i:t.i});PE.sel=null;peDirty();peRedraw(t.n);return peSelUI()}
  if(b.dataset.pc){PE.col=b.dataset.pc;return peBar()}
  if(b.dataset.pw){PE.wd=PE.wd>=6?2:PE.wd+2;return peBar()}
  if(b.dataset.pu){const u=PE.undo.pop();if(!u)return;PE.sel=null;peSelUI();if(u.k==='add'){(PE.ann[u.n]||[]).pop()}else if(u.k==='mod'){(PE.ann[u.n]||[])[u.i]=u.before}else if(u.k==='xfer'){(PE.ann[u.m]||[]).pop();(PE.ann[u.n]=PE.ann[u.n]||[]).splice(u.i,0,u.before);peRedraw(u.m)}else{(PE.ann[u.n]=PE.ann[u.n]||[]).splice(u.i,0,u.it)}peDirty();return peRedraw(u.n)}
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
  confirmDel(k==='rep'?'Se borrará este reporte con sus fotos. No se puede deshacer.':'Se borrará este reporte de asistencia completo. No se puede deshacer.',()=>k==='rep'?rpDoDel(id):atDoDel(id))},true);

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
      if(v==='x')return dl();try{if(navigator.canShare&&navigator.canShare({files:[fl]}))await navigator.share({files:[fl]});else dl()}catch(x){if(!x||x.name!=='AbortError')dl()}})}
  catch(x){toast('No se pudo preparar el PDF: '+emsg(x))}
  PE.xb=false;if(b)b.innerHTML=old}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-pshare]')){e.preventDefault();e.stopPropagation();peExport()}},true);

PEI.ed="<svg viewBox='0 0 24 24' width='16' height='16' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 20h9'/><path d='M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z'/></svg>";
PEI.cp="<svg viewBox='0 0 24 24' width='16' height='16' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><rect x='9' y='9' width='11' height='11' rx='2'/><path d='M5 15V6a2 2 0 012-2h9'/></svg>";
function peMoveIt(it,dx,dy){if(it.t==='p'||it.t==='h')it.pts=it.pts.map(q=>[+(q[0]+dx).toFixed(4),+(q[1]+dy).toFixed(4)]);else if(it.t==='l'){it.a=[+(it.a[0]+dx).toFixed(4),+(it.a[1]+dy).toFixed(4)];it.b=[+(it.b[0]+dx).toFixed(4),+(it.b[1]+dy).toFixed(4)]}else if(it.t==='x'){it.x=+(it.x+dx).toFixed(4);it.y=+(it.y+dy).toFixed(4)}}
function peSelUI(){let m=document.getElementById('pe-selm');const s=PE.sel,g=s&&!PE.gest&&!PE.mvg&&PE.pg[s.n]&&peSelG(s.n);if(!g){if(m)m.remove();return}
  const r=PE.pg[s.n].ov.getBoundingClientRect();if(!m){m=document.createElement('div');m.id='pe-selm';m.innerHTML="<button data-se='1'>"+PEI.ed+" Editar</button><button data-sd='1'>"+PEI.cp+" Duplicar</button><button data-sx='1' class='d'>"+ICT+" Eliminar</button>";document.getElementById('pdfe').appendChild(m)}
  {const be=m.querySelector('[data-se]'),itx=(PE.ann[s.n]||[])[s.i];if(be)be.style.display=itx&&itx.t==='x'?'':'none'}
  const ext=Math.max(g.hw,g.hh)/g.k,cxs=r.left+g.cx/g.k,cys=r.top+g.cy/g.k,w=m.offsetWidth||190;let y=cys+ext+(g.isT?30:14);if(y>innerHeight-150)y=Math.min(innerHeight-150,cys-ext-70);y=Math.max(80,y);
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
      if(g.isT&&Math.hypot(px-g.sx,py-g.sy)<=26*g.k){st.mode='size';st.n=n;st.before=JSON.stringify(g.it);st.s0=g.it.s;st.ccx=rr.left+g.cx/g.k;st.ccy=rr.top+g.cy/g.k;st.d0=Math.max(8,Math.hypot(ev.clientX-st.ccx,ev.clientY-st.ccy));PE.mvg=true;peSelUI();return}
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
    else if(st.mode==='size'){const W=o.ov.width,H=o.ov.height,b0=peBox(it,W,H),f=Math.hypot(ev.clientX-st.ccx,ev.clientY-st.ccy)/st.d0;it.s=+Math.min(220,Math.max(6,st.s0*f)).toFixed(1);const b1=peBox(it,W,H);it.x=+(it.x+((b0.x0+b0.x1)-(b1.x0+b1.x1))/2/W).toFixed(4);it.y=+(it.y+((b0.y0+b0.y1)-(b1.y0+b1.y1))/2/H).toFixed(4);peRedraw(n)}
    else if(st.mode==='rot'){const g=peSelG(n);if(!g)return;let ang=Math.atan2(ev.clientY-(rr.top+g.cy/g.k),ev.clientX-(rr.left+g.cx/g.k))+Math.PI/2;const q=Math.round(ang/(Math.PI/12))*(Math.PI/12);if(Math.abs(ang-q)<.06)ang=q;it.r=+ang.toFixed(4);peRedraw(n)}});
  const up=ev=>{if(!P.has(ev.pointerId))return;P.delete(ev.pointerId);
    if(PE.gest){if(P.size<2){endPinch();st=null}if(!P.size)PE.mvg=false;return}
    if(!st||ev.pointerId!==st.id){return}const s0=st;st=null;PE.mvg=false;
    if(s0.mode==='pan'){const q=ev.type==='pointerup';if(!s0.moved&&q&&s0.tapDesel&&PE.sel){const o=PE.sel;PE.sel=null;peRedraw(o.n);peSelUI();return}
      if(s0.moved&&q&&s0.v.length>1){const a=s0.v[0],b=s0.v[s0.v.length-1],dt=Math.max(16,b[0]-a[0]),sx=s0.v.slice(1).reduce((u,w)=>u+w[1],0),sy=s0.v.slice(1).reduce((u,w)=>u+w[2],0);if(performance.now()-b[0]<80)inertia(sx/dt,sy/dt)}return}
    let xf=false;   /* soltar un elemento sobre otra pagina = pasarlo a esa pagina */
    if(s0.mode==='move'&&s0.moved&&PE.sel){try{const n=s0.n,i=PE.sel.i,L=PE.ann[n]||[],it=L[i],pe=document.elementsFromPoint(ev.clientX,ev.clientY).map(e=>e.closest&&e.closest('.pe-pg')).find(Boolean),m=pe?+pe.dataset.n:n,om=PE.pg[m];
      if(it&&m!==n&&om&&om.ov&&PE.pg[n]&&PE.pg[n].ov){const rn=PE.pg[n].ov.getBoundingClientRect(),rm=om.ov.getBoundingClientRect(),ref=it.t==='x'?[it.x,it.y]:it.t==='l'?it.a:it.pts[0],cx=rn.left+ref[0]*rn.width,cy=rn.top+ref[1]*rn.height;
        peMoveIt(it,(cx-rm.left)/rm.width-ref[0],(cy-rm.top)/rm.height-ref[1]);L.splice(i,1);(PE.ann[m]=PE.ann[m]||[]).push(it);
        PE.undo.push({k:'xfer',n,i,m,before:JSON.parse(s0.before)});PE.sel={n:m,i:PE.ann[m].length-1};peDirty();peRedraw(n);peRedraw(m);xf=true}}catch(e){}}
    if(!xf&&(s0.mode==='move'||s0.mode==='rot'||s0.mode==='size')){if(s0.moved&&PE.sel){PE.undo.push({k:'mod',n:s0.n,i:PE.sel.i,before:JSON.parse(s0.before)});peDirty()}}peSelUI()};
  sc.addEventListener('pointerup',up);sc.addEventListener('pointercancel',up);
  sc.addEventListener('scroll',()=>{if(PE.sel)peSelUI()},{passive:true});
  sc.addEventListener('wheel',ev=>{if(!ev.ctrlKey||!PE.doc)return;ev.preventDefault();const z=clampZ(PE.zoom*(ev.deltaY<0?1.12:1/1.12)),f=z/PE.zoom,rc=sc.getBoundingClientRect(),fx=sc.scrollLeft+ev.clientX-rc.left,fy=sc.scrollTop+ev.clientY-rc.top;if(f===1)return;PE.zoom=+z.toFixed(3);peRezoom();sc.scrollLeft=fx*f-(ev.clientX-rc.left);sc.scrollTop=fy*f-(ev.clientY-rc.top);peSelUI()},{passive:false})}

/* ---- diseno: vista del trabajo + pantallas para computador ---- */
(()=>{const st=document.createElement('style');st.id='vma-resp';st.textContent=`
.jd-hero{position:relative;border-radius:20px;padding:12px 14px 15px;margin:2px 0 12px;color:#f6cfa6;background:linear-gradient(135deg,#2a1b11,#4b2d1a 62%,#6b4024);box-shadow:var(--sh);overflow:hidden}
.jd-hero::after{content:'';position:absolute;left:0;right:0;bottom:0;height:3px;background:linear-gradient(90deg,var(--acc),var(--acc2),transparent)}
.jd-top{display:flex;align-items:center;justify-content:space-between;gap:8px}
.jd-hero .jd-back{padding:6px 13px;font-size:13px;border-radius:999px;background:rgba(255,255,255,.1);border:1px solid rgba(246,207,166,.35);color:#f6cfa6;box-shadow:none}
.jd-hero #t_pdf{background:rgba(255,255,255,.12)!important;color:#f6cfa6!important;border:1px solid rgba(246,207,166,.35)!important;box-shadow:none!important}
.jd-name{margin:9px 0 7px;font-size:27px;line-height:1.1;color:#fff;overflow-wrap:anywhere;letter-spacing:-.3px}
.jd-pills{display:flex;flex-wrap:wrap;gap:6px}
.jd-pl{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:700;background:rgba(246,207,166,.14);color:#f6cfa6;border:1px solid rgba(246,207,166,.22)}
.jd-pl.co{background:rgba(226,121,42,.28);color:#ffd9b3;border-color:rgba(226,121,42,.5)}.jd-pl.no{background:rgba(214,47,39,.22);color:#ffb3ad;border-color:rgba(214,47,39,.45)}
.jd-dot{width:8px;height:8px;border-radius:50%;display:inline-block}
.jd-note{font-size:12px;margin:8px 0 0;color:#e6c9a4}
.jd-add{width:100%;margin-top:13px;padding:10px;font-size:14.5px;border-radius:12px}
.jd-grid{display:grid;grid-template-columns:1fr;gap:10px;align-items:start}
.jd-c{margin:0!important;padding:12px 13px!important;border-radius:16px!important}
.jd-t{font-size:14px;letter-spacing:.2px}
.jd-pdf{background:linear-gradient(145deg,#2f2016 0%,#573721 100%)!important;border:1px solid #7a4e2b!important;color:#f6cfa6!important;box-shadow:0 10px 24px -14px rgba(47,32,22,.8)!important;position:relative;overflow:hidden}
.jd-pdf:before{content:'';position:absolute;right:-30px;top:-30px;width:110px;height:110px;border-radius:50%;background:radial-gradient(circle,rgba(232,144,58,.28),transparent 70%);pointer-events:none}
.jd-pdf .jd-t{color:#f6cfa6!important;font-size:15px;letter-spacing:.3px}
.jd-pdf .chip{background:rgba(246,207,166,.16)!important;color:#f6cfa6!important;border:1px solid rgba(246,207,166,.35)}
.jd-pdf .chip[style*='--ok']{background:rgba(31,157,85,.25)!important;color:#b8f0cf!important;border-color:rgba(31,157,85,.5)}
.jd-pdf>div[style*='margin-top:10px']{background:rgba(246,207,166,.1)!important;border:1px solid rgba(246,207,166,.28)!important;border-radius:14px!important}
.jd-pdf>div[style*='margin-top:10px']>span{color:#fbe6cf}
.jd-pdf [data-jpdf]{background:linear-gradient(135deg,#e8903a,#c9702a)!important;color:#fff!important;border:0!important;border-radius:10px!important;font-weight:700;box-shadow:0 4px 10px -4px rgba(232,144,58,.8)}
.jd-pdf [data-jpdel]{color:#ffb3ad!important;background:rgba(214,47,39,.18)!important;border-color:rgba(255,120,110,.5)!important}
.jd-pdf .mut,.jd-pdf p.mut{color:rgba(246,207,166,.75)!important}
.jd-pdf a{color:#ffc27d!important}
.jd-pdf>div[style*='margin-top:12px']{margin-top:12px!important;padding-top:12px;border-top:1px dashed rgba(246,207,166,.28)}
.jd-pdf>div[style*='margin-top:12px']>div:first-child{color:#f6cfa6;font-size:13px!important}
.jd-pdf #j_lnk{background:rgba(255,255,255,.08)!important;color:#fbe6cf!important;border:1.5px solid rgba(246,207,166,.35)!important;border-radius:10px!important}
.jd-pdf #j_lnk::placeholder{color:rgba(246,207,166,.45)}
.jd-pdf #j_lnk_b{background:linear-gradient(135deg,#f6cfa6,#e8b57d)!important;color:#2f2016!important;border:0!important;border-radius:10px!important;font-weight:800}
.jd-pdf #j_pdf_e{color:#ffb3ad!important}
/* formularios */
.rp-fc{padding:12px 14px!important;border-radius:18px!important;margin:10px 0!important;border-left:4px solid #8a5a33!important}
.rp-lb{color:#573721!important}[data-theme=dark] .rp-lb,body.dark .rp-lb{color:#f6cfa6!important}
.rp-gr{border-left-color:#8a5a33!important;background:color-mix(in srgb,#f6cfa6 12%,var(--card))!important}
.rp-in,.rp-fc input,.rp-fc textarea,.rp-gr input,.rp-gr textarea{border-radius:12px!important;padding:9px 12px!important}
@media(max-width:899px){input:not([type=checkbox]):not([type=radio]),select,textarea{font-size:16px!important}input,select,textarea,button{touch-action:manipulation}}
.rp-fc textarea,.rp-gr textarea{min-height:64px}
header #vma-rl{background:rgba(255,255,255,.08)!important;border:1px solid rgba(246,207,166,.35)!important;color:#f6cfa6!important;box-shadow:none!important}#vma-rl{width:42px;height:42px;padding:0;display:inline-flex;align-items:center;justify-content:center;border-radius:12px}#vma-rl svg{transition:transform .5s}#vma-rl.spin svg{animation:vrl .8s linear infinite}@keyframes vrl{to{transform:rotate(360deg)}}
@media(min-width:900px){.rp-fc{max-width:760px}}
.jd-in{display:grid;grid-template-columns:minmax(0,1fr) 120px;gap:10px;margin-top:8px}
.jd-l{display:block;font-size:12px;text-transform:uppercase;letter-spacing:.7px;color:var(--mut);margin-bottom:3px;font-weight:800}
.jd-in input{width:100%;padding:8px 10px;font-size:14px;border-radius:10px}.jd-in .ftw{display:flex;align-items:center;gap:6px}
.jd-seg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px}
.jd-seg .rp-ch{margin:0;justify-content:center;padding:8px 4px;font-size:12.5px;width:100%;white-space:nowrap}
.jd-plr{display:flex;align-items:center;gap:10px;margin-top:8px}.jd-plr img{width:84px;height:52px;object-fit:cover;border-radius:10px;border:1px solid var(--line);flex:none}
.jd-plr .lblbtn{flex:1;margin:0;padding:9px 6px;font-size:13px}
.jd-tkc{margin:12px 0!important;padding:10px 14px!important;border-radius:16px!important}
.jd-h{display:flex;align-items:center;justify-content:space-between;margin-bottom:2px}
.jd-n{background:linear-gradient(135deg,var(--acc2),var(--acc));color:#fff;border-radius:999px;padding:1px 10px;font-size:12px;font-weight:800}
.jgrid{display:grid;grid-template-columns:1fr;gap:0 12px}
@media (min-width:900px){
 body{padding-bottom:24px}
 nav{top:61px;bottom:0;left:0;right:auto;width:96px;flex-direction:column;justify-content:flex-start;gap:4px;padding:12px 8px;border-top:0;border-right:1px solid var(--line)}
 nav button{flex:none;width:100%;border-radius:14px;padding:12px 0 10px}
 nav button.on{background:color-mix(in srgb,var(--acc) 11%,transparent)}
 nav button.on::before{top:22%;bottom:22%;left:-8px;right:auto;width:4px;height:auto;border-radius:0 4px 4px 0}
 main{max-width:none;width:min(960px,calc(100% - 96px));margin:0 0 0 calc(96px + (100% - 96px - min(960px,100% - 96px))/2);padding:24px 22px}
 main:has(.jd,.jgrid,.as-card,.wide){width:min(1200px,calc(100% - 96px));margin-left:calc(96px + (100% - 96px - min(1200px,100% - 96px))/2)}
 #toast{bottom:28px}
 #conn,#offbar{margin-left:112px!important}#rnbar{left:112px!important;right:16px!important;max-width:760px}
 #njob{width:auto!important;display:block;margin-left:auto!important;padding:10px 26px!important}
 .sheet{align-items:center;justify-content:center}.sheet>div{max-width:640px;border-radius:22px;max-height:88%;padding-bottom:20px}
 .jd-hero{display:grid;grid-template-columns:1fr auto;grid-template-areas:'top top' 'name add' 'pills add' 'note note';column-gap:20px;align-items:center;padding:16px 22px 20px}
 .jd-top{grid-area:top}.jd-name{grid-area:name;margin:12px 0 8px;font-size:34px}.jd-pills{grid-area:pills}.jd-note{grid-area:note}.jd-add{grid-area:add;width:auto;margin:0;padding:12px 28px;font-size:15px}
 .jd-grid{grid-template-columns:1fr 1fr;gap:12px}.jd-av{grid-column:1;grid-row:1}.jd-st{grid-column:1;grid-row:2}.jd-pl2{grid-column:1;grid-row:3}.jd-pdf{grid-column:2;grid-row:1/4}
 .jd-tk{display:grid;grid-template-columns:1fr 1fr;column-gap:26px}
 .jgrid{grid-template-columns:repeat(auto-fill,minmax(360px,1fr))}.jgrid .jc{margin:0 0 12px}
}
@media (min-width:1100px){
 main:has(.as-card){display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:16px;align-content:start}
 main:has(.as-card)>*{grid-column:1/-1}main:has(.as-card)>.as-card{grid-column:auto}
 .jd-grid{grid-template-columns:1.15fr 1fr}
}
`;document.head.appendChild(st)})();

;(()=>{const add=()=>{if(document.getElementById('vma-rl'))return true;const th=document.getElementById('th');if(!th||!th.parentNode)return false;const b=document.createElement('button');b.id='vma-rl';b.type='button';b.title='Actualizar datos';b.setAttribute('aria-label','Recargar la app');b.className=th.className;b.style.cssText=th.style.cssText;b.innerHTML="<svg viewBox='0 0 24 24' width='20' height='20' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M21 12a9 9 0 1 1-2.64-6.36'/><path d='M21 3v6h-6'/></svg>";let lp=null,lg=false;const soft=()=>{const PS=[];try{FC=false;CERR=false;FORCE=1}catch(e){}try{LV=''}catch(e){}try{lastW=0}catch(e){}try{PS.push(pull(true))}catch(e){}try{AT.when=0;PS.push(attLoad(true))}catch(e){}try{RP.when=0;RP.force=true;PS.push(rpLoad(true))}catch(e){}try{window.top.postMessage({v811:'update'},W||'*')}catch(e){}return Promise.race([Promise.allSettled(PS),new Promise(r=>setTimeout(r,9000))])};window.vmaSoft=soft;
b.onclick=async()=>{if(b.dataset.bz)return;b.dataset.bz='1';b.classList.add('spin');const t0=Date.now();try{await soft()}catch(e){}if(!W&&!REPLAY&&navigator.onLine!==false){try{window.top.location.reload()}catch(e){location.reload()}return}const w=Math.max(0,900-(Date.now()-t0));await new Promise(r=>setTimeout(r,w));b.classList.remove('spin');delete b.dataset.bz;let off=false;try{off=navigator.onLine===false||FC||CERR}catch(e){}try{toast(off?'Sin conexión con la base de datos. Se intentará de nuevo solo.':'✓ Todo actualizado')}catch(e){}};th.parentNode.insertBefore(b,th);return true};if(!add()){let n=0;const t=setInterval(()=>{if(add()||++n>40)clearInterval(t)},250)}})();

;(()=>{let d=0;document.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('#rp_save'))d=Date.now()},true);
document.addEventListener('pointerup',e=>{if(!d||!(e.target.closest&&e.target.closest('#rp_save')))return;const t=d;d=0;setTimeout(()=>{if((window.__rps||0)<t){window.__rps=Date.now();try{rpSave()}catch(x){}}},350)},true)})();
;(()=>{const css=document.createElement('style');css.textContent="#vma-rl{position:relative}#vma-dot{position:absolute;right:5px;top:5px;width:10px;height:10px;border-radius:50%;border:2px solid #2f2016;background:#1fcf6a;transition:background .3s}#vma-dot.y{background:#f2b705}#vma-dot.r{background:#e5392f}";document.head.appendChild(css);
setInterval(()=>{const b=document.getElementById('vma-rl');if(!b)return;let d=document.getElementById('vma-dot');if(!d){d=document.createElement('span');d.id='vma-dot';b.appendChild(d)}
let c='';try{if(navigator.onLine===false)c='r';else if(FC||CERR)c='y'}catch(e){}d.className=c;b.title=c==='r'?'Sin internet':c==='y'?'Sin conexión con la base de datos':'Conectado'},1000)})();

/* ---- botones Guardar / Borrar / Editar unificados (icono + progreso) ---- */
;(()=>{const M=(d)=>"url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'>"+d+"</svg>\")";
const IS=M("<path d='M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z'/><path d='M17 21v-8H7v8M7 3v5h8'/>"),IE=M("<path d='M12 20h9'/><path d='M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z'/>"),ID=M("<path d='M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6'/>");
const st=document.createElement('style');st.textContent=`
.vb{display:inline-flex!important;align-items:center;justify-content:center;gap:8px;font-weight:700!important;font-size:14.5px!important;border-radius:12px!important;min-height:42px;padding:9px 18px!important;line-height:1.1;cursor:pointer;transition:transform .12s,opacity .2s,box-shadow .2s;box-sizing:border-box;white-space:nowrap}
.vb:active{transform:scale(.97)}
.vb::before{content:'';width:17px;height:17px;flex:none;background:currentColor;-webkit-mask:var(--ic) center/contain no-repeat;mask:var(--ic) center/contain no-repeat}
.vb-save{--ic:${IS};background:linear-gradient(135deg,#e8903a,#c9702a)!important;color:#fff!important;border:0!important;box-shadow:0 6px 14px -8px rgba(201,112,42,.9)!important}
.vb-edit{--ic:${IE};background:linear-gradient(135deg,#2f2016,#573721)!important;color:#f6cfa6!important;border:0!important;box-shadow:0 5px 12px -8px rgba(47,32,22,.9)!important;min-height:36px;padding:7px 14px!important;font-size:13.5px!important}
.vb-del{--ic:${ID};background:color-mix(in srgb,#d62f27 9%,transparent)!important;color:#d62f27!important;border:1.5px solid color-mix(in srgb,#d62f27 55%,transparent)!important;box-shadow:none!important}
.vb-del:has(svg)::before,.vb-edit:has(svg)::before{display:none}
.vb-edit svg{display:none}.vb-edit[data-rpe]::before{display:block}
.vb-edit[data-rpe]::after{content:'Editar'}
.vb-edit[data-re]::after{content:none}
.vb.busy,.vb:disabled{opacity:.85;pointer-events:none}
.vb-save.busy::before,.vb-save:disabled::before,.vb-del.busy::before{display:block!important;-webkit-mask:none;mask:none;background:none;border:2.5px solid currentColor;border-right-color:transparent;border-radius:50%;width:15px;height:15px;animation:vbs .7s linear infinite}
.vb.busy svg,.vb-save:disabled svg{display:none}
.rp-ib.vb-edit{width:auto!important;height:34px!important;padding:0 13px!important;min-height:0!important;gap:6px;background:linear-gradient(135deg,#ffe2bd,#f0b878)!important;color:#2f2016!important;box-shadow:0 4px 10px -4px rgba(0,0,0,.5)!important;font-size:13px!important}
#as_inf{width:auto!important;height:40px!important;padding:0 14px 0 11px!important;display:inline-flex!important;align-items:center;gap:7px;background:linear-gradient(135deg,#e8903a,#c9702a)!important;color:#fff!important;border:0!important;border-radius:12px!important;box-shadow:0 6px 14px -8px rgba(201,112,42,.9)!important}
#as_inf svg{width:21px;height:21px}#as_inf::after{content:'Pagos';font-weight:800;font-size:13.5px}
.rp-l{margin:3px 0;font-size:14px;line-height:1.45;user-select:text;-webkit-user-select:text;word-break:break-word}.rp-l b{font-weight:800}.rp-l.o{white-space:pre-wrap}
.rp-tot{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}.rp-tot span{padding:5px 11px;border-radius:99px;font-size:13px;font-weight:800;user-select:text;-webkit-user-select:text}
.rp-tot .n{background:color-mix(in srgb,#e8903a 18%,transparent);color:#b4560b}.rp-tot .p{background:#5b7088;color:#fff}.rp-tot .t{background:color-mix(in srgb,#6b4423 16%,transparent);color:#6b4423}
@keyframes vbs{to{transform:rotate(360deg)}}
`;document.head.appendChild(st);
const MAP=[['save','#rp_save,#rp_send,#a_ok,#n_ok,#u_ok,#j_lnk_b,[data-wksave],#pe_save,[data-pesave]'],['del','#rp_del,#del,#jdel,#u_del,#mn_del,[data-xdel]'],['edit','[data-re],[data-rpe]']];
let busy=false;const run=()=>{if(busy)return;busy=true;try{MAP.forEach(([t,sel])=>document.querySelectorAll(sel).forEach(b=>{if(!b.classList.contains('vb')){b.classList.add('vb','vb-'+t);if(t!=='edit'&&b.id&&b.id!=='j_lnk_b')b.style.width='100%'}
 const tx=(b.textContent||'').trim();if(/^(Guardando|Subiendo|Enviando|Borrando)/.test(tx))b.classList.add('busy');else if(b.classList.contains('busy')&&b._vt&&Date.now()-b._vt>4000)b.classList.remove('busy')}))}catch(e){}busy=false};
const go=()=>{new MutationObserver(()=>run()).observe(document.body,{childList:true,subtree:true,characterData:true});run()};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.vb');if(!b||!b.classList.contains('vb-save'))return;b._vt=Date.now();b.classList.add('busy');setTimeout(()=>{if(b.isConnected&&!/^(Guardando|Subiendo|Enviando)/.test((b.textContent||'').trim()))b.classList.remove('busy')},2500)},true);
if(document.body)go();else document.addEventListener('DOMContentLoaded',go)})();

/* ---- ajustes: tarjetas, calculadora, respuestas del ticket ---- */
;(()=>{const st=document.createElement('style');st.textContent=`
.rp-bd .row:has([data-re]){display:flex;align-items:center;justify-content:space-between;gap:8px}
[data-re]{margin-left:auto}
[data-re],.xdl .vb-del,.xdl [data-xdel]{min-width:116px;justify-content:center}
.xdl{justify-content:flex-end}
.xdl [data-xdel]{height:36px;min-height:36px;padding:7px 14px!important;font-size:13.5px!important}
.as-calc{width:38px!important;height:38px!important;padding:0!important;display:inline-flex!important;align-items:center;justify-content:center;flex:none;border-radius:12px!important;border:0!important;background:linear-gradient(135deg,#f5a04a,#c9702a)!important;color:#fff!important;box-shadow:0 5px 12px -5px rgba(201,112,42,.95),inset 0 1px 0 rgba(255,255,255,.35)!important}
.as-calc svg{width:22px!important;height:22px!important;stroke:#fff!important;color:#fff!important}
.as-calc span,.as-calc b{display:none}
.sheet .tk .row{flex-wrap:wrap!important;gap:6px 10px}
.sheet .tk .row>div:first-child{flex:1 1 150px;min-width:0;word-break:break-word}
.sheet .tk .row>div[style*='text-align:right']{flex:0 1 auto;max-width:100%}
.sheet .tk .chip{white-space:normal!important;text-align:center;max-width:100%}
.sheet .tk select{max-width:100%}
.st-row{flex-wrap:wrap!important}
.st-row .stb{flex:1 1 calc(50% - 6px)!important;min-width:0;font-size:13px!important;padding:11px 6px!important;white-space:nowrap}
.st-row .stb svg{width:15px!important;height:15px!important}
.st-row .stb.cp{flex:1 1 100%!important;background:linear-gradient(135deg,#2f2016,#573721)!important;color:#f6cfa6!important}
`;document.head.appendChild(st)})();

/* ---- etiquetas de respuesta a la derecha + iconos de pestañas ---- */
;(()=>{const st=document.createElement('style');st.textContent=`
.sheet .tk .row{flex-wrap:nowrap!important;align-items:flex-start;gap:8px}
.sheet .tk .row>div:first-child{flex:1 1 0!important;min-width:0;word-break:break-word}
.sheet .tk .row>div[style*='text-align:right']{flex:none!important;max-width:52%;display:flex;flex-direction:column;align-items:flex-end;gap:5px}
.sheet .tk .row select{width:100%;max-width:none;min-width:136px;font-size:13px!important;padding:8px 22px 8px 8px!important}
.sheet .tk .row>div[style*='text-align:right'] br{display:none}
nav button svg{stroke:#e8903a!important;fill:none!important;color:#e8903a}
nav button.on svg{fill:#573721!important;stroke:#e8903a!important}
nav button svg *{stroke:#e8903a!important}
nav button.on svg *{fill:inherit}
`;document.head.appendChild(st)})();

;(()=>{const st=document.createElement('style');st.textContent='.jd-tk .tk{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}#py_sh{width:46px!important;background:linear-gradient(135deg,#1f9d55,#137a3f)!important;color:#fff!important;border:0!important;box-shadow:0 4px 10px -4px rgba(19,122,63,.8)!important}';document.head.appendChild(st)})();

;(()=>{const st=document.createElement('style');st.textContent=`.jd-tk .tk{position:relative}.vtag{position:absolute;top:0;right:12px;background:#d62f27;color:#fff;font-size:12px;font-weight:800;padding:2px 8px 3px;border-radius:0 0 8px 8px;letter-spacing:.3px;line-height:1.2}.jd-tk .tk .row{padding-top:6px}.jd-tk .tk.tk-due{background:color-mix(in srgb,#8a5a33 17%,var(--card));border-radius:12px}`;document.head.appendChild(st)})();

;(()=>{/* sin salto ni parpadeo al repintar la ficha; reintento al volver a la app */
const sh=document.getElementById('sheet');if(sh&&!sh.__nj){sh.__nj=1;const d=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');
 Object.defineProperty(sh,'innerHTML',{configurable:true,get(){return d.get.call(this)},set(v){const o=this.querySelector('.sheet>div'),had=!!o,top=o?o.scrollTop:0,ae=document.activeElement,aid=ae&&ae.id&&this.contains(ae)?ae.id:'',ss=aid&&ae.selectionStart!=null?[ae.selectionStart,ae.selectionEnd]:null;
  d.set.call(this,v);const n=this.querySelector('.sheet');if(had&&n&&v){n.style.animation='none';const nd=n.firstElementChild;if(nd){nd.style.animation='none';nd.scrollTop=top}if(aid){const e2=document.getElementById(aid);if(e2&&e2!==ae){try{e2.focus({preventScroll:true});if(ss)e2.setSelectionRange(ss[0],ss[1])}catch(e){}}}}}})}
const back=()=>{if(document.hidden)return;try{if(FC&&!REPLAY&&navigator.onLine!==false&&typeof pull==='function')pull(true)}catch(e){}};
document.addEventListener('visibilitychange',back);window.addEventListener('focus',back);window.addEventListener('online',back);window.addEventListener('pageshow',back)})();

;(()=>{/* 1) un solo toque en cualquier boton de formulario (no pierde el foco ni se corre la pantalla) 2) lo que alguien esta escribiendo no se pierde cuando la app se actualiza sola */
document.addEventListener('pointerdown',e=>{const b=e.target&&e.target.closest?e.target.closest('.sheet button,#sheet button'):null;if(b&&!b.disabled)e.preventDefault()},true);
/* respaldo: al cerrarse el teclado la pantalla se mueve y el clic se pierde (o el boton se vuelve a dibujar); si el dedo toco un boton de la hoja y casi no se movio, lo disparamos nosotros una sola vez */
{let pb=null,pid='',sx=0,sy=0,got=false;
const fire=(x,y)=>{const b=pb,id=pid;pb=null;if(!b||Math.hypot(x-sx,y-sy)>14)return;setTimeout(()=>{if(got)return;let t=b.isConnected?b:(id?document.getElementById(id):null);if(t&&!t.disabled&&!t.dataset.busy)t.click()},150)};
document.addEventListener('pointerdown',e=>{const b=e.target&&e.target.closest?e.target.closest('.sheet button,#sheet button'):null;pb=b&&!b.disabled&&e.pointerType!=='mouse'?b:null;pid=b?b.id:'';sx=e.clientX;sy=e.clientY;got=false},true);
document.addEventListener('click',()=>{got=true},true);
document.addEventListener('pointerup',e=>fire(e.clientX,e.clientY),true);
document.addEventListener('touchend',e=>{const c=e.changedTouches&&e.changedTouches[0];if(c)fire(c.clientX,c.clientY)},true);}
const sh=document.getElementById('sheet');if(!sh||sh.__dirty)return;sh.__dirty=1;const DV=new Map();
const rec=e=>{const t=e.target;if(!t||!t.id||!t.closest||!t.closest('#sheet'))return;if(!/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.type==='file')return;DV.set(t.id,t.type==='checkbox'||t.type==='radio'?t.checked:t.value)};
sh.addEventListener('input',rec,true);sh.addEventListener('change',rec,true);
const d=Object.getOwnPropertyDescriptor(sh,'innerHTML');
if(d&&d.set){const st=d.set;Object.defineProperty(sh,'innerHTML',{configurable:true,get:d.get,set(v){const had=!!this.querySelector('.sheet>div');st.call(this,v);if(!v){DV.clear();return}if(!had||!DV.size)return;DV.forEach((val,id)=>{const el=document.getElementById(id);if(!el||!this.contains(el))return;if(el.type==='checkbox'||el.type==='radio'){if(el.checked!==val){el.checked=val;el.dispatchEvent(new Event('change',{bubbles:true}))}}else if(el.value!==val){el.value=val;if(el.tagName==='TEXTAREA'){el.style.height='auto';el.style.height=Math.max(150,el.scrollHeight+4)+'px'}}})}})}})();

/* ---- botones mas faciles de tocar + pantalla encendida en campo ---- */
;(()=>{const st=document.createElement('style');st.id='vma-touch';st.textContent=`
.rp-ch.sm{padding:7px 12px;min-height:34px;font-size:13px}
.ocu .rp-ch.sm{padding:4px 8px;min-height:0;font-size:12px}
#t_paste,#t_kb,#m_paste,#m_kb{min-width:42px;min-height:38px}
.tkb{min-height:38px;padding:8px 12px}
.as-wk button{min-width:44px}
`;document.head.appendChild(st);
let wl=null;
async function acq(){try{if(wl||document.hidden||!navigator.wakeLock)return;wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null})}catch(e){wl=null}}
function rel(){try{wl&&wl.release()}catch(e){}wl=null}
function need(){try{return (view==='mapa'&&(MS.draw||MS.nm))||(view==='repo'&&RPS.open)||(view==='rep'&&RF.open)}catch(e){return false}}
setInterval(()=>{need()?acq():rel()},1500);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&need())acq()})})();

/* ===== Volver a la app despues de 2 min o mas en segundo plano = cerrarla y abrirla de nuevo ===== */
;(()=>{let h=0;
const busy=()=>{try{return !!((typeof sel!=='undefined'&&sel)||(typeof adding!=='undefined'&&adding)||(typeof RPS!=='undefined'&&RPS.open)||(typeof RF!=='undefined'&&RF.open)||document.querySelector('#pdfed,#u_ok,#jpick:not([hidden]),#dlbox'))}catch(e){return false}};
try{const s=JSON.parse(sessionStorage.getItem('vma_rv')||'null');sessionStorage.removeItem('vma_rv');if(s&&s.v&&Date.now()-s.t<60000)view=s.v}catch(e){}
const reopen=()=>{if(typeof vmaSoft!=='function')return;vmaSoft();
  if(!busy()&&!(typeof W!=='undefined'&&W)){setTimeout(()=>{try{sessionStorage.setItem('vma_rv',JSON.stringify({v:view,t:Date.now()}))}catch(e){}try{window.top.location.reload()}catch(e){location.reload()}},1200)}};
document.addEventListener('visibilitychange',()=>{if(document.hidden){h=Date.now();return}
  const t=h;h=0;if(!t||Date.now()-t<120000||!ME||navigator.onLine===false)return;
  if(busy()){try{FC=false;CERR=false;FORCE=1;LV='';lastW=0;pull(true)}catch(e){}try{AT.when=0;attLoad(true)}catch(e){}try{RP.when=0;RP.force=true;rpLoad(true)}catch(e){}return}
  reopen()})})();

/* ===== Driles (solo admin por ahora): gastos de cada drill vs produccion $ (FT de Reportes x precio por FT del trabajo) ===== */
const DL={ok:false,busy:false,err:'',g:[],d:[],dl:[],rep:[],pr:{},hoy:'',mes:'',fd:'',fr:'',f:null,maq:false,imp:'',del:false,up:''};
VN.drl='Driles';
(function(){const mk=()=>{const n=document.querySelector('nav');if(!n)return false;if(n.querySelector('[data-v=drl]'))return true;const b=document.createElement('button');b.dataset.v='drl';b.innerHTML="<svg viewBox='0 0 24 24' width='22' height='22' fill='none' stroke='currentColor' stroke-width='1.9' stroke-linecap='round' stroke-linejoin='round'><path d='M2 12h7'/><rect x='9' y='8.5' width='4' height='7' rx='1'/><path d='M13 9l9 3-9 3'/><path d='M16 10l-1 4M19 11l-.6 2'/></svg><span>Driles</span>";b.style.display=(ME&&(ME.ve||[]).includes('drl'))?'':'none';n.appendChild(b);return true};
  if(!mk())document.addEventListener('DOMContentLoaded',mk)})();
const dlN=x=>String(x||'').replace(/\s+/g,' ').trim().toLowerCase();
const dlM=n=>((Number(n)||0)<0?'-$':'$')+Math.abs(Number(n)||0).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const dlF=n=>(Number(n)||0).toLocaleString('en-US',{maximumFractionDigits:1});
const dlP=(a,b)=>b>0?Math.round(a/b*1000)/10+'%':'—';
const MESES=['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
const dlMes=m=>m?MESES[+m.slice(5,7)-1]+' '+m.slice(0,4):'Todo';
const dlHist=d=>{try{return JSON.parse(d.hist||'[]')||[]}catch(e){return []}};
// shortcut: antes del primer cambio registrado se asume el primer responsable; si hace falta mas exactitud, poner la fecha de entrega en Maquinas
const dlResp=(d,f)=>{const h=dlHist(d);let r=h.length?h[0].r:'';h.forEach(x=>{if(x.d<=f)r=x.r});return r};
const dlDrill=(c,f)=>{const n=dlN(c);return n?DL.d.find(d=>dlN(dlResp(d,f))===n):null};
const dlName=id=>{const d=DL.d.find(x=>x.id===id);return d?d.nombre:'(drill borrado)'};
async function dlLoad(){if(DL.busy)return;DL.busy=true;
  try{const r=await rpc('drl_list',{});if(!r.ok)throw new Error(r.error||'No se pudo cargar');
    DL.g=r.gastos||[];DL.d=(r.drills||[]).sort((a,b)=>a.nombre.localeCompare(b.nombre,'es'));DL.dl=r.drileros||[];DL.rep=r.rep||[];DL.pr=r.precio||{};DL.hoy=r.hoy||'';DL.ok=true;DL.err='';
    DL.mset=1}
  catch(e){DL.err=emsg(e)}
  DL.busy=false;if(view==='drl')dlDraw()}
/* produccion: cada grupo de cada reporte -> FT, $ y el drill que tenia ese responsable ese dia */
function dlItems(){const out=[];DL.rep.forEach(r=>{if(DL.mes&&String(r.f).slice(0,7)!==DL.mes)return;if(DL.ft&&r.t!==DL.ft)return;const p=DL.pr[String(r.t).replace(/\s+/g,' ').trim()]||0;
  r.g.forEach(([c,ft])=>{if(!(ft>0))return;const d=dlDrill(c,r.f);out.push({f:r.f,t:r.t,mt:String(r.f).slice(0,7)+'|'+r.t,c,ft,usd:ft*p,p,d:d?d.id:''})})});return out}
const dlMine=i=>(!DL.fd||i.d===DL.fd)&&(!DL.fr||dlN(i.c)===dlN(DL.fr));
const dlGas=()=>DL.g.filter(g=>(!DL.mes||String(g.fecha).slice(0,7)===DL.mes)&&(!DL.fd||g.drill===DL.fd)&&(!DL.fr||dlN(g.responsable)===dlN(DL.fr)));
const dlSum=(a,k)=>a.reduce((s,x)=>s+(Number(x[k])||0),0);
function dlResps(){const s=new Set(DL.dl);DL.d.forEach(d=>dlHist(d).forEach(h=>h.r&&s.add(h.r)));DL.g.forEach(g=>g.responsable&&s.add(g.responsable));return [...s].sort((a,b)=>a.localeCompare(b,'es'))}
/* tabla de % por grupo (dia o trabajo): total de todos los grupos y lo de cada drill */
const DLC=['#e2792a','#5b8fc7','#1f9d55','#9b6bff','#d9a400','#d65a4a','#2fa5a0','#b07a4f'];
const dlCol=id=>{const i=DL.d.findIndex(d=>d.id===id);return i<0?'#a89888':DLC[i%DLC.length]};
const dlIni=n=>String(n||'?').trim().split(/\s+/).slice(0,2).map(w=>w[0]||'').join('').toUpperCase()||'?';
(function(){const st=document.createElement('style');st.textContent=`
.dl-chips{display:flex;flex-wrap:wrap;gap:6px;padding:2px 0 4px}
.dl-chips .rp-ch{flex:none;margin:0;font-size:13px;padding:6px 12px}.rp-ch i.dt{width:9px;height:9px;border-radius:50%;display:inline-block}
.dl-fl{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.5px;color:var(--mut);margin:10px 2px 6px}
.dl-hero{border-radius:22px;padding:16px;background:linear-gradient(160deg,#2c1d13,#47301f);color:#f6cfa6;box-shadow:0 1px 2px rgba(0,0,0,.18),0 10px 24px -14px rgba(47,32,22,.7);margin:14px 0}
.dl-hero .lb{font-size:12px;text-transform:uppercase;letter-spacing:.6px;opacity:.8}.dl-hero .big{display:block;font-size:32px;font-weight:800;color:#fff;letter-spacing:-.03em;margin:2px 0 10px}
.dl-kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px}
.dl-kpi{background:rgba(255,255,255,.07);border-radius:14px;padding:9px 10px;min-width:0}.dl-kpi span{font-size:10.5px;text-transform:uppercase;letter-spacing:.4px;opacity:.75;display:block}.dl-kpi b{font-size:15px;color:#fff;white-space:nowrap}
.dl-bar{height:8px;border-radius:99px;background:rgba(255,255,255,.13);overflow:hidden;display:flex}.dl-bar i{display:block;height:100%}.dl-bar.l{background:color-mix(in srgb,var(--mut) 18%,transparent);height:10px}
.dl-cap{display:flex;justify-content:space-between;font-size:12px;margin-top:6px;opacity:.85}
.dl-card{border-radius:20px;overflow:hidden;background:var(--card);border:1px solid var(--line);box-shadow:var(--sh);margin:12px 0;cursor:pointer;transition:transform .16s cubic-bezier(.23,1,.32,1),border-color .2s}
.dl-card:active{transform:scale(.985)}@media (hover:hover){.dl-card:hover{border-color:var(--acc2)}}.dl-card.on{border:2px solid var(--c)}
.dl-top{padding:12px 14px;background:linear-gradient(135deg,#2f2016,#573721);display:flex;align-items:center;gap:10px;box-shadow:inset 5px 0 0 var(--c)}
.dl-top b{color:#fff;font-size:17px;flex:1;min-width:0}.dl-top .rp-pl{background:rgba(232,145,58,.38);color:#ffdcb8}
.dl-who{display:flex;align-items:center;gap:11px;padding:12px 14px;border-bottom:1px solid var(--line)}
.dl-av{width:42px;height:42px;border-radius:50%;background:var(--c);color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center;flex:none;font-size:15px;box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 2px 6px rgba(0,0,0,.18)}
.dl-who b{font-size:17px;display:block}.dl-who span{font-size:12px;color:var(--mut)}
.dl-st{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:12px 14px 8px}
.dl-st div{background:var(--bg);border:1px solid var(--line);border-radius:12px;padding:8px 10px}.dl-st span{font-size:10.5px;color:var(--mut);text-transform:uppercase;letter-spacing:.4px;display:block}.dl-st b{font-size:17px}
.dl-foot{padding:2px 14px 14px}.dl-foot .dl-cap{color:var(--mut);margin:0 0 5px}
.dl-row{padding:12px 0;border-bottom:1px solid var(--line)}.dl-row:last-child{border:0}.dl-row .row b{font-size:15px}
.dl-lg{display:flex;flex-wrap:wrap;gap:5px 12px;margin-top:7px;font-size:12.5px}.dl-lg span{display:inline-flex;align-items:center;gap:5px}.dl-lg i{width:9px;height:9px;border-radius:3px;display:inline-block}.dl-lg b{font-weight:800}
.dl-g{display:flex;gap:11px;align-items:flex-start;padding:12px 0;border-bottom:1px solid var(--line);cursor:pointer}.dl-g:last-child{border:0}
#dlview{position:fixed;inset:0;z-index:9999;background:var(--bg,#faf5f0);display:flex;flex-direction:column}.dlv-top{display:flex;justify-content:space-between;align-items:center;padding:calc(env(safe-area-inset-top) + 10px) 14px 10px;border-bottom:1px solid var(--line)}.dlv-top button{width:40px;height:40px;padding:0;border-radius:12px}.dlv-body{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;padding:10px;display:flex;flex-direction:column;align-items:center;gap:10px}.dlv-body canvas,.dlv-body img{max-width:100%;background:#fff;border-radius:6px;box-shadow:0 1px 4px rgba(0,0,0,.15)}.dlv-msg{color:var(--mut);margin-top:40px}
.dl-q{display:flex;align-items:center;gap:8px;padding:0 6px 0 12px;border:1px solid var(--line);border-radius:14px;background:var(--card,#fff);color:var(--mut)}.dl-q:focus-within{border-color:var(--acc2)}.dl-q input{flex:1;min-width:0;border:0!important;background:transparent!important;padding:12px 0;font-size:16px;outline:none;box-shadow:none!important;color:var(--ink)}.dl-q input::-webkit-search-cancel-button{display:none}.dl-q button{width:32px;height:32px;padding:0;border-radius:10px;flex:none}
.dl-inv{font-size:12.5px;color:var(--mut);margin-top:4px}.dl-inv b{color:var(--ink);font-weight:700;letter-spacing:.02em}.dl-clip{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;padding:0;margin-top:6px;margin-left:auto;border-radius:10px;color:var(--acc2);background:color-mix(in srgb,var(--acc) 10%,transparent);border:1px solid color-mix(in srgb,var(--acc) 25%,transparent);transition:transform .16s cubic-bezier(.23,1,.32,1)}.dl-clip:active,.dl-acts button:active{transform:scale(.95)}.dl-g .amt{display:flex;flex-direction:column;align-items:flex-end}
.dl-acts{display:flex;gap:6px}.dl-acts button{width:38px;height:38px;padding:0;display:inline-flex;align-items:center;justify-content:center;border-radius:12px;transition:transform .16s cubic-bezier(.23,1,.32,1)}.dl-acts button.warn{color:#fff;background:var(--bad);border-color:var(--bad)}.dl-warn{color:var(--bad);font-weight:600;margin:10px 0 0}.dl-dh{display:flex;justify-content:space-between;align-items:baseline;margin-top:14px}.dl-dh b{font-size:28px;font-weight:800}.dl-dh span{color:var(--mut)}.dl-dr{display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-top:1px solid var(--line);font-size:14px}.dl-dr span{color:var(--mut);flex:none}.dl-dr b{font-weight:600;text-align:right;overflow-wrap:anywhere}.dl-g .ic{width:36px;height:36px;border-radius:11px;flex:none;display:flex;align-items:center;justify-content:center;color:#fff;font-size:13px;font-weight:800}
.dl-g .tx{flex:1;min-width:0}.dl-g .tx>div:first-child{font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dl-g .amt{font-weight:800;font-size:16px;white-space:nowrap;text-align:right}.dl-g .amt span{display:block;font-size:12px;color:var(--mut);font-weight:500}
.dl-tags{display:flex;flex-wrap:wrap;gap:4px;margin-top:5px}.dl-tag{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:600;padding:2px 8px;border-radius:99px;background:var(--bg);border:1px solid var(--line);color:var(--ink)}
.dl-seg{margin:14px 0 4px;overflow-x:auto;scrollbar-width:none}.dl-seg::-webkit-scrollbar{display:none}.dl-seg button{font-size:13px;padding:8px 6px;white-space:nowrap;min-width:64px}
.dl-vc{display:flex;gap:4px;align-items:stretch;padding:6px 0 2px}.dl-vc::-webkit-scrollbar{display:none}
.dl-vb{flex:1 1 0;min-width:0;max-width:96px;display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 3px;border:1px solid transparent;border-radius:12px;background:none;box-shadow:none;font-weight:600;transition:opacity .2s,background .2s,transform .16s cubic-bezier(.23,1,.32,1)}
.dl-vb b{font-size:12.5px;white-space:nowrap}.dl-vb .pc{font-size:11px;color:var(--mut);font-weight:600}.dl-vb .bw{height:130px;width:100%;display:flex;align-items:flex-end;justify-content:center}.dl-vb .bw i{width:70%;max-width:34px;border-radius:7px 7px 3px 3px;display:block}
.dl-vb .lb{font-size:11px;line-height:1.2;color:var(--ink);text-align:center;height:2.4em;overflow:hidden;word-break:break-word}.dl-vb.off{opacity:.35}.dl-vb.on{background:color-mix(in srgb,var(--acc) 10%,transparent);border-color:var(--acc2)}
.dl-tot{font-size:12.5px;margin-top:3px}.dl-tot b{color:var(--ink);font-weight:700}.dl-bar.dl-bv{height:22px;border-radius:8px}.dl-bv i{font-style:normal;color:#fff;font-size:11.5px;font-weight:800;line-height:22px;padding:0 6px;white-space:nowrap;overflow:hidden;text-shadow:0 1px 2px rgba(0,0,0,.35)}.dl-bv em{font-style:normal;font-size:11.5px;font-weight:800;line-height:22px;padding:0 6px;white-space:nowrap;color:var(--ink)}
.dl-vs{margin-top:14px;padding:14px;border-radius:16px;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}.dl-vs-t{display:flex;flex-direction:column;gap:2px;padding-bottom:12px;margin-bottom:12px;border-bottom:1px solid rgba(255,255,255,.12)}.dl-vs-t span{font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;opacity:.8}.dl-vs-t b{font-size:30px;line-height:1.1;font-weight:800;color:#ffb36b;font-variant-numeric:tabular-nums}.dl-vs-t em{font-style:normal;font-size:14px;opacity:.85;font-variant-numeric:tabular-nums}
.dl-vs-h{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;font-size:12px;letter-spacing:.02em;opacity:.8;margin-bottom:10px}.dl-vs-h span:first-child{font-weight:700;text-transform:uppercase;letter-spacing:.06em}.dl-vs-bar{display:flex;height:14px;border-radius:99px;overflow:hidden;gap:3px}.dl-vs-bar i{display:block;height:100%;border-radius:99px;min-width:0}.dl-vs-bar i:first-child{background:linear-gradient(90deg,var(--acc2),#ffb36b)}.dl-vs-bar i:last-child{background:rgba(255,255,255,.22)}.dl-vs-c{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.dl-vs-c>div{display:flex;flex-direction:column;gap:2px}.dl-vs-c .o{text-align:right;align-items:flex-end}.dl-vs-c .k{font-size:12px;opacity:.85;display:inline-flex;align-items:center;gap:6px}.dl-vs-c .k i{width:9px;height:9px;border-radius:3px;background:#ffb36b;display:inline-block}.dl-vs-c .o .k i{background:rgba(255,255,255,.35)}.dl-vs-c b{font-size:26px;line-height:1.1;color:#fff;font-weight:800;font-variant-numeric:tabular-nums}.dl-vs-c small{font-size:12px;opacity:.8;font-variant-numeric:tabular-nums}
.dj{padding:16px 0;border-bottom:1px solid var(--line)}.dj:last-child{border:0;padding-bottom:4px}.dj-h{display:flex;justify-content:space-between;align-items:baseline;gap:12px}.dj-n{font-size:18px;font-weight:800;letter-spacing:-.01em;text-transform:uppercase;min-width:0;overflow-wrap:anywhere}.dj-t{text-align:right;flex:none;display:flex;flex-direction:column;font-variant-numeric:tabular-nums}.dj-t b{font-size:16px;font-weight:800}.dj-t span{font-size:13px;color:var(--mut)}.dj-s{font-size:12.5px;color:var(--mut);margin:2px 0 12px}
.dj-bar{display:flex;height:12px;border-radius:99px;overflow:hidden;gap:2px;background:color-mix(in srgb,var(--mut) 22%,transparent);margin-bottom:6px}.dj-bar i{display:block;height:100%;min-width:3px}
.dj-r{display:flex;align-items:center;gap:12px;padding:10px 0}.dj-r+.dj-r{border-top:1px solid color-mix(in srgb,var(--line) 60%,transparent)}.dj-sw{width:14px;height:14px;border-radius:5px;flex:none;background:color-mix(in srgb,var(--mut) 35%,transparent)}.dj-w{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}.dj-w b{font-size:16px;font-weight:700}.dj-w span{font-size:13px;color:var(--mut);font-variant-numeric:tabular-nums}.dj-p{font-size:26px;font-weight:800;letter-spacing:-.02em;font-variant-numeric:tabular-nums;flex:none}.dj-o .dj-w b{font-weight:600;color:var(--mut)}.dj-o .dj-p{font-size:20px;font-weight:700;color:var(--mut)}
.dl-pos{color:var(--ok)}.dl-neg{color:var(--bad)}.dl-hero .dl-pos{color:#8fe3b0}.dl-hero .dl-neg{color:#ff9d94}
`;document.head.appendChild(st)})();
const DLCLIP=`<svg viewBox='0 0 24 24' width='16' height='16' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M21.4 11.1l-9.2 9.2a6 6 0 01-8.5-8.5l9.2-9.2a4 4 0 015.7 5.7l-9.2 9.2a2 2 0 01-2.8-2.8l8.5-8.5'/></svg>`;
const dlNorm=x=>String(x||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const dlGasCard=g=>`<div class='dl-g' data-dl='det' data-id='${esc(g.id)}'><div class='ic' style='background:${dlCol(g.drill)}'>${esc(dlIni(g.responsable))}</div><div class='tx'><div>${esc(g.descripcion||'(sin descripción)')}</div><div class='dl-tags'><span class='dl-tag'>${esc(dlName(g.drill))}</span>${g.responsable?`<span class='dl-tag'>${esc(g.responsable)}</span>`:''}</div>${g.invoice?`<div class='dl-inv'>Invoice <b>${esc(g.invoice)}</b></div>`:''}</div><div class='amt'>${dlM(g.monto)}<span>${esc(g.fecha)}</span>${g.inv_id?`<button type='button' class='dl-clip' data-dl='ver' data-iv='${esc(g.inv_id)}' aria-label='Ver invoice'>${DLCLIP}</button>`:''}</div></div>`;
/* busca por palabras parciales en todo el gasto; sin filtro de drill ni busqueda no se muestra la lista */
function dlGasList(){const ws=dlNorm(DL.q).split(/\s+/).filter(Boolean);if(!ws.length&&!DL.fd&&!DL.fr)return `<p class='mut' style='margin:12px 0 4px'>Escribe arriba para buscar un gasto, o toca un drill o un grupo en la gráfica para ver sus gastos.</p>`;
  const L=(ws.length?DL.g.filter(g=>(!DL.mes||String(g.fecha).slice(0,7)===DL.mes)&&(!DL.fd||g.drill===DL.fd)&&(!DL.fr||dlN(g.responsable)===dlN(DL.fr))):dlGas()).filter(g=>{const t=dlNorm([g.descripcion,g.invoice,g.comentarios,g.responsable,dlName(g.drill),g.fecha,g.monto,dlM(g.monto)].join(' '));return ws.every(w=>t.includes(w))}).sort((a,b)=>String(b.fecha).localeCompare(String(a.fecha)));
  return `<div class='row' style='margin-top:10px'><b>${L.length} gasto(s)</b><b>${dlM(dlSum(L,'monto'))}</b></div>${L.slice(0,300).map(dlGasCard).join('')||`<p class='mut'>${ws.length?'No encontré gastos con esa búsqueda.':'Sin gastos en este periodo.'}</p>`}`}
document.addEventListener('input',e=>{if(e.target&&e.target.id==='dl_q'){DL.q=e.target.value;const l=document.getElementById('dlgl');if(l)l.innerHTML=dlGasList();const x=document.querySelector('[data-dlqx]');if(x)x.hidden=!DL.q}});
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-dlqx]')){DL.q='';const i=document.getElementById('dl_q');if(i){i.value='';i.focus()}const l=document.getElementById('dlgl');if(l)l.innerHTML=dlGasList();e.target.closest('[data-dlqx]').hidden=true}});
const dlSign=n=>n<0?'dl-neg':'dl-pos';
/* filas por trabajo o por dia: barra apilada con el % de cada drill sobre los FT de todos los grupos */
/* % de cada drill dentro de un trabajo, acumulado del mes, sobre los FT de todos los grupos y contratistas de ese trabajo */
function dlJobs(items,tot){const G={};items.forEach(i=>{const k=tot?'0000-00|'+i.t:i.mt,o=G[k]||(G[k]={k,ft:0,usd:0,by:{}});o.ft+=i.ft;o.usd+=i.usd;if(i.d&&dlMine(i))o.by[i.d]=(o.by[i.d]||0)+i.ft});return G}
function dlPct(items){const G=dlJobs(items,!DL.mes);
  return Object.values(G).filter(o=>!(DL.fd||DL.fr)||Object.keys(o.by).length).sort((a,b)=>b.k.slice(0,7).localeCompare(a.k.slice(0,7))||b.ft-a.ft).map(o=>{const by=Object.entries(o.by).sort((a,b)=>b[1]-a[1]),m=o.k.slice(0,7),t=o.k.slice(8);
  const usd=f=>dlM(o.ft?f*o.usd/o.ft:0),sum=by.reduce((x,y)=>x+y[1],0),rest=Math.max(0,o.ft-sum);
  return `<div class='dj'><div class='dj-h'><b class='dj-n'>${esc(t)}</b><div class='dj-t'><b>${dlF(o.ft)} ft</b><span>${dlM(o.usd)}</span></div></div>
<div class='dj-s'>${DL.mes?'Total del trabajo en '+dlMes(DL.mes):'Total del trabajo · todos los meses'}</div>
<div class='dj-bar' role='img'>${by.map(([d,ft])=>`<i style='width:${ft/o.ft*100}%;background:${dlCol(d)}'></i>`).join('')}</div>
${by.map(([d,ft])=>`<div class='dj-r'><i class='dj-sw' style='background:${dlCol(d)}'></i><div class='dj-w'><b>${esc(dlName(d))}</b><span>${dlF(ft)} ft · ${usd(ft)}</span></div><b class='dj-p'>${dlP(ft,o.ft)}</b></div>`).join('')}
<div class='dj-r dj-o'><i class='dj-sw'></i><div class='dj-w'><b>Otros grupos</b><span>${dlF(rest)} ft · ${usd(rest)}</span></div><b class='dj-p'>${dlP(rest,o.ft)}</b></div></div>`}).join('')||`<p class='mut'>Sin reportes en este periodo.</p>`}
/* graficas verticales (por drill y por grupo) con el valor arriba; tocar una barra filtra lo de abajo */
function dlChart(all){const by=DL.chv==='usd'?'usd':'ft',tot=dlSum(all,by),cp=v=>by==='usd'?(v>=1000?'$'+(v/1000).toFixed(1)+'k':'$'+Math.round(v)):dlF(v);
  const vb=(rows,kind)=>{const mx=Math.max(1,...rows.map(r=>r.v)),sel=kind==='fd'?DL.fd:DL.fr;
    return rows.length?`<div class='dl-vc'>${rows.map(r=>`<button type='button' class='dl-vb${sel&&sel!==r.k?' off':''}${sel===r.k?' on':''}' data-dlbar='${kind}' data-v='${esc(r.k)}' aria-label='${esc(r.l)}: ${esc(cp(r.v))}'><b>${cp(r.v)}</b><span class='pc'>${dlP(r.v,tot)}</span><span class='bw'><i style='height:${Math.max(2,r.v/mx*100)}%;background:${r.c}'></i></span><span class='lb'>${esc(r.l)}</span></button>`).join('')}</div>`:`<p class='mut'>Sin producción con estos filtros.</p>`};
  const D={},G={};all.forEach(i=>{if(i.d)D[i.d]=(D[i.d]||0)+i[by];const k=i.c.replace(/\s+/g,' ').trim();if(k&&i.d)G[k]=(G[k]||0)+i[by]});
  const dr=Object.entries(D).map(([k,v])=>({k,v,l:dlName(k),c:dlCol(k)})).sort((a,b)=>b.v-a.v);
  const gr=Object.entries(G).map(([k,v])=>{const d=all.find(i=>i.c.replace(/\s+/g,' ').trim()===k&&i.d);return{k,v,l:k,c:d?dlCol(d.d):'#a89888'}}).sort((a,b)=>b.v-a.v);
  return `<div class='card'><div class='rp-seg' style='margin-bottom:12px'><button type='button' class='${by==='ft'?'on':''}' data-dlch='ft'>Pies (FT)</button><button type='button' class='${by==='usd'?'on':''}' data-dlch='usd'>Producción $</button></div>
<div class='row'><b>Por drill</b><span class='mut' style='font-size:12px'>Toca una barra para filtrar</span></div>${vb(dr,'fd')}
<div class='row' style='margin-top:14px'><b>Por grupo o contratista</b><span class='mut' style='font-size:12px'>% del total</span></div>${vb(gr,'fr')}
${DL.fd||DL.fr?`<button type='button' data-dlbar='x' style='width:100%;margin-top:10px'>Quitar filtro: ${esc(DL.fd?dlName(DL.fd):DL.fr)} ✕</button>`:''}</div>`}
function vDrl(){
  if(!DL.ok)return `<h1>Driles</h1>${DL.err?`<div class='card' style='color:var(--bad)'>${esc(DL.err)} <button data-dl='reload'>Reintentar</button></div>`:`<p class='mut'>Cargando…</p>`}`;
  const all=dlItems(),it=all.filter(i=>(i.d||DL.fr)&&dlMine(i)),gs=dlGas(),prod=dlSum(it,'usd'),gas=dlSum(gs,'monto'),ft=dlSum(it,'ft'),tab=DL.tab||'res';
  const meses=[...new Set(DL.rep.filter(r=>!DL.ft||r.t===DL.ft).map(r=>String(r.f).slice(0,7)))].filter(m=>/^\d{4}-\d{2}$/.test(m)).sort().reverse();
  const sinP=[...new Set(all.filter(i=>i.d&&!i.p).map(i=>i.t))];
  const ch=(k,v,l,dot)=>`<button type='button' class='rp-ch ${DL[k]===v?'on':''}' data-dlc='${k}' data-v='${esc(v)}'>${dot?`<i class='dt' style='background:${DL[k]===v?'#fff':dot}'></i>`:''}${esc(l)}</button>`;
  const head=`${ofiBack()}<div class='rp-h'><h1>Driles</h1></div>
<div class='g2'>${cap('drl','c')?`<button class='p' data-dl='nuevo'>+ Gasto</button>`:''}${cap('drl','e')?`<button data-dl='maq'>Máquinas</button>`:''}</div>
<div class='dl-fl'>Trabajo</div><div class='dl-chips'>${ch('ft','','Todos')}${[...new Set(DL.rep.map(r=>r.t))].sort().map(t=>ch('ft',t,t)).join('')}</div>
<div class='dl-fl'>Mes</div><div class='dl-chips'>${ch('mes','','Todos')}${meses.map(m=>ch('mes',m,dlMes(m))).join('')}</div>
<div class='dl-hero'><span class='lb'>Producción de ${DL.fd||DL.fr?'este drill':'los driles'}${DL.ft?' · '+esc(DL.ft):''}${DL.fd?' · '+esc(dlName(DL.fd)):''}${DL.fr?' · '+esc(DL.fr):''}${DL.mes?' · '+dlMes(DL.mes):''}</span><b class='big'>${dlM(prod)}</b>
<div class='dl-kpis'><div class='dl-kpi'><span>Gastos</span><b>${dlM(gas)}</b></div><div class='dl-kpi'><span>Neto</span><b class='${dlSign(prod-gas)}'>${dlM(prod-gas)}</b></div><div class='dl-kpi'><span>FT</span><b>${dlF(ft)}</b></div></div>
<div class='dl-bar'><i style='width:${prod>0?Math.min(100,gas/prod*100):(gas>0?100:0)}%;background:linear-gradient(90deg,var(--acc2),#ff9d94)'></i></div>
<div class='dl-cap'><span>Gastos = ${prod>0?dlP(gas,prod):'—'} de la producción</span></div>${(()=>{const tf=dlSum(all,'ft'),tu=dlSum(all,'usd'),of=Math.max(0,tf-ft),ou=Math.max(0,tu-prod),w=tf>0?ft/tf*100:0,a=DL.fd||DL.fr?'Este drill':'Driles',b=DL.fd||DL.fr?'Todos los demás':'Otros grupos';
return `<div class='dl-vs'><div class='dl-vs-t'><span>Producción total${DL.ft?' de '+esc(DL.ft):''} · todos los grupos</span><b>${dlM(tu)}</b><em>${dlF(tf)} ft</em></div><div class='dl-vs-h'><span>${a} vs. ${b.toLowerCase()}</span></div>
<div class='dl-vs-bar' role='img' aria-label='${a} ${dlP(ft,tf)}, ${b} ${dlP(of,tf)}'><i style='width:${w}%'></i><i style='width:${100-w}%'></i></div>
<div class='dl-vs-c'><div><span class='k'><i></i>${a}</span><b>${dlP(ft,tf)}</b><small>${dlF(ft)} ft · ${dlM(prod)}</small></div><div class='o'><span class='k'><i></i>${b}</span><b>${dlP(of,tf)}</b><small>${dlF(of)} ft · ${dlM(ou)}</small></div></div></div>`})()}</div>
${sinP.length?`<div class='card att'><b>Trabajos sin precio por FT (${sinP.length})</b><p class='mut'>Su producción cuenta como $0. Ponle el precio en Trabajos: ${esc(sinP.join(', '))}</p></div>`:''}
${DL.d.length?'':`<div class='card att'><b>Aún no hay driles</b><p class='mut'>Toca <b>Máquinas</b> para agregarlos o importar tu hoja.</p></div>`}
${dlChart(all)}
<div class='rp-seg dl-seg'>${[['res','Driles'],['trab','Trabajos']].concat([['gas','Gastos']]).concat([['mes','Meses']]).map(([k,l])=>`<button type='button' class='${tab===k?'on':''}' data-dlt='${k}'>${l}</button>`).join('')}</div>`;
  let body='';
  if(tab==='res')body=DL.d.filter(d=>!DL.fd||d.id===DL.fd).map(d=>{const a=it.filter(i=>i.d===d.id),g=gs.filter(x=>x.drill===d.id),f=dlSum(a,'ft'),u=dlSum(a,'usd'),gg=dlSum(g,'monto'),r=dlResp(d,DL.hoy),h=dlHist(d),c=dlCol(d.id),lh=h.length?h[h.length-1]:null;
    if(DL.fr&&!a.length&&!g.length)return '';
    return `<div class='dl-card${DL.fd===d.id?' on':''}' style='--c:${c}' data-dl='fdrill' data-id='${esc(d.id)}'><div class='dl-top'><b>${esc(d.nombre)}</b></div>
<div class='dl-who'><div class='dl-av'>${esc(dlIni(r))}</div><div><b>${esc(r||'Sin responsable')}</b><span>Responsable${lh?' desde '+esc(lh.d):''}${h.length>1?' · '+(h.length-1)+' cambio(s)':''}</span></div></div>
${(()=>{const W={};a.forEach(i=>{W[i.c]=(W[i.c]||0)+i.ft});const w=Object.entries(W).sort((x,y)=>y[1]-x[1]);return w.length>1||(w.length&&dlN(w[0][0])!==dlN(r))?`<div class='dl-tags' style='padding:10px 14px 0'><span class='mut' style='font-size:12px'>A cargo en este periodo:</span>${w.map(([n,f])=>`<span class='dl-tag'>${esc(n)} · ${dlF(f)} ft</span>`).join('')}</div>`:''})()}${(()=>{const J=dlJobs(all),L=Object.values(J).filter(o=>o.by[d.id]).sort((x,y)=>y.k.localeCompare(x.k));return L.length?`<div class='dl-tags' style='padding:10px 14px 0'><span class='mut' style='font-size:12px'>% en cada trabajo (acumulado del mes):</span>${L.map(o=>`<span class='dl-tag'>${esc(o.k.slice(8))}${DL.mes?'':' · '+dlMes(o.k.slice(0,7))} · <b>${dlP(o.by[d.id],o.ft)}</b></span>`).join('')}</div>`:''})()}<div class='dl-st'><div><span>Producción</span><b>${dlM(u)}</b></div><div><span>Gastos</span><b>${dlM(gg)}</b></div><div><span>Neto</span><b class='${dlSign(u-gg)}'>${dlM(u-gg)}</b></div><div><span>FT</span><b>${dlF(f)}</b></div></div>
<div class='dl-foot'><div class='dl-cap'><span>Gastos vs producción</span><span>${u>0?dlP(gg,u):'—'}</span></div><div class='dl-bar l'><i style='width:${u>0?Math.min(100,gg/u*100):(gg>0?100:0)}%;background:${gg>u?'var(--bad)':c}'></i></div></div></div>`}).join('')||`<p class='mut'>Sin driles.</p>`;
  if(tab==='trab')body=`<div class='card'><p class='mut' style='margin:0 0 4px'>Cuánto del trabajo hizo cada drill, en % de los pies (FT) de todos los grupos${DL.mes?' en el mes':''}.</p>${dlPct(all)}</div>`;
  if(tab==='gas')body=`<div class='card'><div class='dl-q'><svg viewBox='0 0 24 24' width='18' height='18' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' aria-hidden='true'><circle cx='11' cy='11' r='7'/><path d='M21 21l-4.3-4.3'/></svg><input id='dl_q' type='search' enterkeyhint='search' autocomplete='off' placeholder='Buscar gasto: parte, invoice, comentario…' value='${esc(DL.q||'')}' aria-label='Buscar gasto'><button type='button' data-dlqx aria-label='Borrar búsqueda' ${DL.q?'':'hidden'}>✕</button></div><div id='dlgl'>${dlGasList()}</div></div>`;
  if(tab==='mes'){const M={};DL.rep.forEach(r=>{const m=String(r.f).slice(0,7),p=DL.pr[String(r.t).replace(/\s+/g,' ').trim()]||0;r.g.forEach(([c,f])=>{const d=dlDrill(c,r.f);const i={d:d?d.id:'',c};if(!(f>0)||!d||!dlMine(i))return;const o=M[m]||(M[m]={u:0,g:0,f:0});o.u+=f*p;o.f+=f})});
    DL.g.forEach(g=>{if((DL.fd&&g.drill!==DL.fd)||(DL.fr&&dlN(g.responsable)!==dlN(DL.fr)))return;const m=String(g.fecha).slice(0,7),o=M[m]||(M[m]={u:0,g:0,f:0});o.g+=Number(g.monto)||0});
    const mx=Math.max(1,...Object.values(M).map(o=>Math.max(o.u,o.g)));
    body=`<div class='card'>${Object.keys(M).sort().reverse().map(m=>`<div class='dl-row' data-dl='mes' data-m='${m}' style='cursor:pointer'><div class='row'><b>${dlMes(m)}</b><b class='${dlSign(M[m].u-M[m].g)}'>${dlM(M[m].u-M[m].g)}</b></div>
<div class='dl-cap' style='color:var(--mut)'><span>Producción ${dlM(M[m].u)}</span><span>${dlF(M[m].f)} ft</span></div><div class='dl-bar l' style='height:7px'><i style='width:${M[m].u/mx*100}%;background:var(--ok)'></i></div>
<div class='dl-cap' style='color:var(--mut)'><span>Gastos ${dlM(M[m].g)}</span></div><div class='dl-bar l' style='height:7px'><i style='width:${M[m].g/mx*100}%;background:var(--acc2)'></i></div></div>`).join('')||`<p class='mut'>Sin datos.</p>`}</div>`}
  return head+body}

function vDlForm(){const f=DL.f,opt=(v,l,s)=>`<option value='${esc(v)}'${v===s?' selected':''}>${esc(l)}</option>`,rs=dlResps();if(f.responsable&&!rs.includes(f.responsable))rs.unshift(f.responsable);
  return `<div class='row'><h2 style='margin:0'>${f.id?'Editar gasto':'Nuevo gasto'}</h2><button data-dl='x' aria-label='Cerrar'>✕</button></div>
<label class='lbl'>Fecha<input type='date' id='dl_fecha' value='${esc(f.fecha)}'></label>
<label class='lbl'>Drill<select id='dl_drill'>${opt('','Escoge',f.drill)}${DL.d.map(d=>opt(d.id,d.nombre,f.drill)).join('')}</select></label>
<label class='lbl'>Responsable<select id='dl_resp'>${opt('','Sin responsable',f.responsable)}${rs.map(r=>opt(r,r,f.responsable)).join('')}</select></label>
<div class='mut'>Descripción de la parte</div><textarea id='dl_desc'>${esc(f.descripcion)}</textarea>
<label class='lbl'>Monto ($)<input id='dl_monto' inputmode='decimal' value='${esc(f.monto)}' placeholder='0.00'></label>
<label class='lbl'>Invoice #<input id='dl_inv' value='${esc(f.invoice)}' placeholder='P51245'></label>
<div class='row' style='margin:8px 0'>${f.inv_id?`<button data-dl='ver' data-iv='${esc(f.inv_id)}'>📎 Ver invoice</button>`:`<span class='mut'>Sin archivo del invoice</span>`}<label class='lblbtn' style='margin:0'>${DL.up||(f.inv_id?'Cambiar archivo':'Subir PDF o foto')}<input type='file' id='dl_file' accept='application/pdf,image/*' hidden></label></div>
<div class='mut'>Comentarios</div><textarea id='dl_com'>${esc(f.comentarios)}</textarea>
<button class='p big' data-dl='save'>Guardar</button>
${f.id?`<button data-dl='del' style='width:100%;color:var(--bad)'>${DL.del?'Toca otra vez para borrar el gasto':'Borrar gasto'}</button>`:''}`}
function vDlDet(){const g=DL.det,r=(l,v)=>v?`<div class='dl-dr'><span>${l}</span><b>${v}</b></div>`:'';
  return `<div class='row'><h2 style='margin:0'>Gasto</h2><span class='dl-acts'>${cap('drl','e')?`<button type='button' data-dl='edit' data-id='${esc(g.id)}' aria-label='Editar'><svg viewBox='0 0 24 24' width='18' height='18' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M12 20h9'/><path d='M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z'/></svg></button>`:''}${cap('drl','b')?`<button type='button' data-dl='ddel' class='${DL.del?'warn':''}' aria-label='Borrar'><svg viewBox='0 0 24 24' width='18' height='18' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M3 6h18'/><path d='M8 6V4h8v2'/><path d='M19 6l-1 14H6L5 6'/></svg></button>`:''}<button type='button' data-dl='x' aria-label='Cerrar'>✕</button></span></div>
${DL.del?`<p class='dl-warn'>Toca otra vez la papelera para borrar este gasto.</p>`:''}
<div class='dl-dh'><b>${dlM(g.monto)}</b><span>${esc(g.fecha)}</span></div>
<p style='font-weight:600;margin:6px 0 12px'>${esc(g.descripcion||'(sin descripción)')}</p>
${r('Drill',esc(dlName(g.drill)))}${r('Responsable',esc(g.responsable))}${r('Invoice #',esc(g.invoice))}${r('Comentarios',esc(g.comentarios))}
${g.inv_id?`<button class='p big' data-dl='ver' data-iv='${esc(g.inv_id)}' style='margin-top:14px'>${DLCLIP} Ver invoice</button>`:`<p class='mut' style='margin-top:14px'>Este gasto no tiene archivo del invoice.</p>`}`}
function vDlMaq(){const rs=dlResps();
  return `<div class='row'><h2 style='margin:0'>Máquinas</h2><button data-dl='x' aria-label='Cerrar'>✕</button></div>
<p class='mut'>Cuando un drill cambie de responsable, escoge el nuevo y desde qué día. Así la producción de cada día se cuenta para el drill correcto.</p>
${DL.d.map(d=>`<div class='card'><input data-dln='${esc(d.id)}' value='${esc(d.nombre)}' aria-label='Nombre del drill' style='width:100%;font-weight:700'>
<div class='mut' style='margin:6px 0'>${dlHist(d).map(h=>`desde ${esc(h.d)}: <b>${esc(h.r)}</b>`).join(' → ')||'Sin responsable'}</div>
<div class='g2'><select id='dlr_${esc(d.id)}'><option value=''>Nuevo responsable</option>${rs.map(r=>`<option>${esc(r)}</option>`).join('')}</select><input type='date' id='dld_${esc(d.id)}' value='${esc(DL.hoy)}'></div>
<button data-dl='cambia' data-id='${esc(d.id)}' style='width:100%;margin-top:8px'>Cambiar responsable</button></div>`).join('')}
<div class='card'><b>Nuevo drill</b><input id='dl_nn' placeholder='Ej: Vermeer D20x22 ·6544' style='width:100%;margin-top:8px'><button data-dl='nuevomaq' style='width:100%;margin-top:8px'>Agregar</button></div>
<div class='card'><b>Importar tu hoja de gastos</b><p class='mut'>Pega el link de la hoja (una pestaña por drill). Lo que ya esté importado no se repite.</p><input id='dl_url' type='url' value='${esc(DL.imp)}' placeholder='https://docs.google.com/spreadsheets/d/...' style='width:100%'><button data-dl='imp' style='width:100%;margin-top:8px'>Importar</button></div>`}
/* visor dentro de la app: en el iPhone una ventana nueva despues de descargar queda bloqueada */
let DLVF=null;
async function dlVer(id,num,o){if(!o&&offNow())return toast(OFFMSG);DLVF=null;const v=document.createElement('div');v.id='dlview';v.innerHTML=`<div class='dlv-top'><b>${esc(o?o.title:'Invoice '+(num||''))}</b><span class='dl-acts'><button type='button' data-dlvs aria-label='Compartir' disabled><svg viewBox='0 0 24 24' width='18' height='18' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M12 3v13'/><path d='M7 8l5-5 5 5'/><path d='M5 13v6a2 2 0 002 2h10a2 2 0 002-2v-6'/></svg></button><button type='button' data-dlvx aria-label='Cerrar'>✕</button></span></div><div class='dlv-body'><p class='dlv-msg'>Abriendo…</p></div>`;document.body.appendChild(v);
  const body=v.querySelector('.dlv-body'),msg=t=>{const m=body.querySelector('.dlv-msg');if(m)m.textContent=t};
  try{const u=o?o.bytes:await pdfBytes(id,p=>msg('Descargando… '+p+'%'));if(!v.isConnected)return;const pdf=u[0]===0x25;DLVF=new File([u],o?o.name.replace(/[\\/:*?"<>|]/g,'')+'.pdf':'Invoice '+String(num||id).replace(/[^A-Za-z0-9 _-]/g,'')+(pdf?'.pdf':'.jpg'),{type:pdf?'application/pdf':'image/jpeg'});v.querySelector('[data-dlvs]').disabled=false;
    if(u[0]!==0x25){const url=URL.createObjectURL(new Blob([u],{type:'image/jpeg'}));body.innerHTML=`<img src='${url}' alt='Invoice'>`;return}
    msg('Preparando…');const lib=await peLib(),doc=await lib.getDocument({data:u}).promise;if(!v.isConnected)return;body.innerHTML='';
    const w=Math.min(body.clientWidth||window.innerWidth,900),dpr=Math.min(2,window.devicePixelRatio||1);
    for(let n=1;n<=Math.min(doc.numPages,30);n++){const pg=await doc.getPage(n),vp0=pg.getViewport({scale:1}),vp=pg.getViewport({scale:w/vp0.width*dpr}),c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;c.style.width=w+'px';body.appendChild(c);await pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;if(!v.isConnected)return}}
  catch(x){msg('No se pudo abrir: '+emsg(x))}}
/* compartir: la hoja del celular (WhatsApp, correo...) necesita el toque directo, por eso el archivo ya esta listo */
document.addEventListener('click',e=>{if(!(e.target.closest&&e.target.closest('[data-dlvs]'))||!DLVF)return;const f=DLVF;
  if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(()=>{});
  else{const url=URL.createObjectURL(f),a=document.createElement('a');a.href=url;a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);toast('Descargado')}});
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-dlvx]')){const v=document.getElementById('dlview');if(v)v.remove()}});
function dlBox(){let b=document.getElementById('dlbox');if(!DL.f&&!DL.maq&&!DL.det){if(b)b.remove();return}
  if(!b){b=document.createElement('div');b.id='dlbox';b.className='sheet';b.innerHTML='<div></div>';document.body.appendChild(b)}
  const y=b.firstChild.scrollTop;b.firstChild.innerHTML=DL.f?vDlForm():DL.det?vDlDet():vDlMaq();b.firstChild.scrollTop=y}
function dlDraw(){if(view!=='drl')return;const m=$('#main');if(!m)return;const y=window.scrollY;document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===view));m.innerHTML=vDrl();m.dataset.v='drl';window.scrollTo(0,y)}
{const _r=render;render=function(){if(view==='drl'){const m=$('#main');if(m&&m.dataset.v==='drl')return;return dlDraw()}DL.f=null;DL.maq=false;dlBox();return _r.apply(this,arguments)}}
{const _a=aplicar;aplicar=function(){const r=_a.apply(this,arguments);if(ME&&(ME.ve||[]).includes('drl')&&(!DL.ok||view==='drl'))dlLoad();return r}}
/* al entrar a Driles, traer siempre los reportes nuevos */
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('nav button[data-v=drl],[data-ofi=drl]'))setTimeout(()=>{if(view==='drl')dlLoad()},50)},true);
function dlRead(){const f=DL.f,v=id=>{const e=document.getElementById(id);return e?e.value:''};Object.assign(f,{fecha:v('dl_fecha'),drill:v('dl_drill'),responsable:v('dl_resp'),descripcion:v('dl_desc'),monto:v('dl_monto'),invoice:v('dl_inv'),comentarios:v('dl_com')})}
async function dlCall(a,pl,ok){if(offNow())return toast(OFFMSG);try{const r=await rpc(a,pl);if(!r.ok)throw new Error(r.error||'No se pudo guardar');if(ok)ok(r);await dlLoad()}catch(e){toast(emsg(e))}}
async function dlMaqSave(d,patch){await dlCall('drl_maq',{row:{...d,...patch}},()=>toast('Guardado ✓'));dlBox()}
document.addEventListener('click',e=>{if(view!=='drl'||!e.target.closest)return;const c=e.target.closest('[data-dlc]'),t=e.target.closest('[data-dlt]');if(c){DL[c.dataset.dlc]=c.dataset.v;if(c.dataset.dlc==='ft'&&DL.mes&&!DL.rep.some(r=>(!DL.ft||r.t===DL.ft)&&String(r.f).slice(0,7)===DL.mes))DL.mes='';if(c.dataset.dlc==='mes')DL.mset=1;return dlDraw()}if(t){DL.tab=t.dataset.dlt;return dlDraw()}const h=e.target.closest('[data-dlch]');if(h){DL.chv=h.dataset.dlch;return dlDraw()}const vb=e.target.closest('[data-dlbar]');if(vb){const k=vb.dataset.dlbar,v=vb.dataset.v;if(k==='x'){DL.fd='';DL.fr=''}else if(k==='fd'){DL.fr='';DL.fd=DL.fd===v?'':v}else{DL.fd='';DL.fr=DL.fr===v?'':v}return dlDraw()}});
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('[data-dl]');if(!b||view!=='drl')return;const k=b.dataset.dl;
  if(k==='reload')return dlLoad();
  if(k==='nuevo'){DL.f={id:'',fecha:DL.hoy,drill:DL.fd,responsable:'',descripcion:'',monto:'',invoice:'',inv_id:'',comentarios:''};const d=DL.d.find(x=>x.id===DL.fd);if(d)DL.f.responsable=dlResp(d,DL.hoy);DL.del=false;return dlBox()}
  if(k==='det'){const g=DL.g.find(x=>x.id===b.dataset.id);if(!g)return;DL.det=g;DL.f=null;DL.del=false;return dlBox()}
  if(k==='edit'){const g=DL.g.find(x=>x.id===b.dataset.id);if(!g)return;DL.f={...g};DL.det=null;DL.del=false;return dlBox()}
  if(k==='ddel'){if(!DL.del){DL.del=true;return dlBox()}const id=DL.det.id;await dlCall('drl_gasto_del',{id},()=>{toast('Gasto borrado');DL.det=null;DL.del=false});return dlBox()}
  if(k==='maq'){DL.maq=true;return dlBox()}
  if(k==='x'){DL.f=null;DL.det=null;DL.maq=false;DL.up='';DL.del=false;return dlBox()}
  if(k==='mes'){DL.mes=b.dataset.m;DL.mset=1;DL.tab='res';window.scrollTo(0,0);return dlDraw()}
  if(k==='fdrill'){DL.fd=DL.fd===b.dataset.id?'':b.dataset.id;return dlDraw()}
  if(k==='ver'){const g=DL.g.find(x=>x.inv_id===b.dataset.iv);return dlVer(b.dataset.iv,g&&g.invoice)}
  if(k==='save'){dlRead();const f=DL.f;b.disabled=true;await dlCall('drl_gasto',{row:f},()=>{toast('Gasto guardado ✓');DL.f=null});b.disabled=false;return dlBox()}
  if(k==='del'){dlRead();if(!DL.del){DL.del=true;return dlBox()}const id=DL.f.id;await dlCall('drl_gasto_del',{id},()=>{toast('Gasto borrado');DL.f=null});return dlBox()}
  if(k==='cambia'){const d=DL.d.find(x=>x.id===b.dataset.id),r=$('#dlr_'+b.dataset.id).value,f=$('#dld_'+b.dataset.id).value;if(!d)return;if(!r)return toast('Escoge el nuevo responsable');if(!f)return toast('Escoge la fecha');
    return dlMaqSave(d,{hist:JSON.stringify(dlHist(d).filter(h=>h.d!==f).concat({d:f,r}))})}
  if(k==='nuevomaq'){const n=$('#dl_nn').value.trim();if(!n)return toast('Escribe el nombre del drill');return dlMaqSave({id:'',nombre:n,hist:'[]'},{})}
  if(k==='imp'){DL.imp=$('#dl_url').value.trim();if(!DL.imp)return toast('Pega el link de la hoja');b.disabled=true;b.textContent='Importando…';
    await dlCall('drl_imp',{url:DL.imp},r=>toast('Importados '+r.n+' gastos y '+r.maqs+' drill(s) nuevos ✓'));dlBox()}});
document.addEventListener('change',async e=>{const t=e.target;if(!t||view!=='drl')return;
  if(t.dataset&&t.dataset.dln){const d=DL.d.find(x=>x.id===t.dataset.dln),n=t.value.trim();if(d&&n&&n!==d.nombre)dlMaqSave(d,{nombre:n});return}
  if(t.id==='dl_drill'||t.id==='dl_fecha'){dlRead();const d=DL.d.find(x=>x.id===DL.f.drill);if(d&&DL.f.fecha){const r=dlResp(d,DL.f.fecha);if(r)DL.f.responsable=r}return dlBox()}
  if(t.id==='dl_file'&&t.files&&t.files[0]){const f=t.files[0];t.value='';dlRead();if(offNow())return toast(OFFMSG);if(f.size>15e6)return toast('El archivo es muy grande (máx. 15 MB)');
    if(!/pdf|image/.test(f.type))return toast('Escoge un PDF o una foto');
    DL.up='Subiendo…';dlBox();try{const r=await rpc('plan_up',{name:'invoice_'+(DL.f.invoice||Date.now())+(f.type==='application/pdf'?'.pdf':'.jpg'),mime:f.type,data:await _b64(f)});if(!r.ok)throw new Error(r.error||'No se pudo subir');DL.f.inv_id=r.id;toast('Archivo subido. Toca Guardar ✓')}catch(x){toast(emsg(x))}
    DL.up='';return dlBox()}});

/* ===== Oficina: una sola pestaña que agrupa Driles y Panel Admin ===== */
VN.ofi='Oficina';
const OFV=['drl','asis'],ofiHas=()=>!!ME&&(ME.ve||[]).includes('ofi')&&(ME.ve||[]).some(v=>OFV.includes(v));
const OFI={nav:"<svg viewBox='0 0 24 24' width='22' height='22' fill='none' stroke='currentColor' stroke-width='1.9' stroke-linecap='round' stroke-linejoin='round'><path d='M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16M14 9h5a1 1 0 0 1 1 1v11M2 21h20M8 8h2M8 12h2M8 16h2'/></svg>",
 drl:"<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.9' stroke-linecap='round' stroke-linejoin='round'><path d='M2 12h7'/><rect x='9' y='8.5' width='4' height='7' rx='1'/><path d='M13 9l9 3-9 3'/><path d='M16 10l-1 4M19 11l-.6 2'/></svg>",
 asis:"<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='1.9' stroke-linecap='round' stroke-linejoin='round'><rect x='3' y='3' width='7' height='9' rx='1.5'/><rect x='14' y='3' width='7' height='5' rx='1.5'/><rect x='14' y='12' width='7' height='9' rx='1.5'/><rect x='3' y='16' width='7' height='5' rx='1.5'/></svg>"};
(function(){const st=document.createElement('style');st.textContent=`
.ofi-g{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px}
.ofi-t{display:flex;flex-direction:column;align-items:flex-start;gap:8px;padding:18px 16px;min-height:150px;border-radius:20px;border:0;text-align:left;color:#f6cfa6;background:linear-gradient(160deg,#2c1d13,#47301f);box-shadow:0 1px 2px rgba(0,0,0,.18),0 10px 24px -14px rgba(47,32,22,.7);transition:transform .16s cubic-bezier(.23,1,.32,1)}
.ofi-t:active{transform:scale(.97)}.ofi-t svg{box-sizing:content-box;width:26px;height:26px;padding:10px;border-radius:14px;background:rgba(255,255,255,.1);color:var(--acc2)}
.ofi-t b{color:#fff;font-size:18px}.ofi-t span{font-size:12.5px;font-weight:500;opacity:.8;line-height:1.3}
.ofi-back{display:inline-flex;align-items:center;gap:4px;margin:2px 0 6px;padding:6px 12px;border-radius:99px;font-size:13px;font-weight:700;color:var(--acc);background:color-mix(in srgb,var(--acc) 10%,transparent);border:0;box-shadow:none}
`;document.head.appendChild(st)})();
function ofiNav(){const n=document.querySelector('nav'),o=n&&n.querySelector('[data-v=ofi]');if(!o)return;
  OFV.forEach(v=>{const b=n.querySelector('[data-v='+v+']');if(b&&b.style.display!=='none')b.style.display='none'});
  const sh=ofiHas()?'':'none';if(o.style.display!==sh)o.style.display=sh;
  const on=view==='ofi'||OFV.includes(view);if(o.classList.contains('on')!==on)o.classList.toggle('on',on)}
(function(){const mk=()=>{const n=document.querySelector('nav');if(!n)return false;if(n.querySelector('[data-v=ofi]'))return true;
  const b=document.createElement('button');b.dataset.v='ofi';b.innerHTML=OFI.nav+'<span>Oficina</span>';b.style.display='none';n.appendChild(b);
  // las pestanas Driles y Panel Admin quedan escondidas en la barra: se entra a ellas desde Oficina
  new MutationObserver(ofiNav).observe(n,{subtree:true,attributes:true,attributeFilter:['class','style']});ofiNav();return true};
  if(!mk())document.addEventListener('DOMContentLoaded',mk)})();
const ofiBack=()=>ofiHas()?`<button type='button' class='ofi-back' data-ofiback='1'>← Oficina</button>`:'';
function vOfi(){const t=(v,l,d)=>(ME.ve||[]).includes(v)?`<button type='button' class='ofi-t' data-ofi='${v}'>${OFI[v]}<b>${l}</b><span>${d}</span></button>`:'';
  return `<h1>Oficina</h1><div class='ofi-g'>${t('drl','Driles','Gastos y producción de cada drill')}${t('asis','Panel Admin','Asistencia, trabajadores y pagos')}</div>`}
{const _r=render;render=function(){if(view==='ofi'){const m=$('#main');if(m){m.innerHTML=vOfi();m.dataset.v='ofi'}document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.v==='ofi'));return}return _r.apply(this,arguments)}}
{const _v=vAsis;vAsis=function(){return ofiBack()+_v.apply(this,arguments)}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-ofi],[data-ofiback]');if(!b)return;
  const nb=document.querySelector('nav button[data-v='+(b.dataset.ofi||'ofi')+']');if(nb)nb.click()});

(async()=>{
  let t=null;try{t=localStorage.getItem('th')}catch(e){}
  setTheme(t==='dark'||t==='light'?t:'light');
  render();
  db=(HAS_GS||CFG.url)?mkdb():null;
  if(!db){loaded=true;render();return}
  arrancar();
})();

/* ===== Reportes > semana: informe PDF de produccion de cada drilero (grupo o contratista) comparado con los demas ===== */
const DRW=["<<APPhX6@@DR<@<<PPPPPPPPPP<<RRRPqXX\\\\XT`\\<LXPd\\`X`\\XT\\XkXXT<<<JP@PPLPP<PP88L8dPPPP@L<PL\\LLL@;@R", "<@JPPh\\9@@DR<@<<PPPPPPPPPP@@RRRTn\\\\\\\\XT`\\<P\\Td\\`X`\\XT\\XkXXT@<@RP@PTPTP@TT<<P<hTTTTDP@TP`PPLD<DR"];
function drlRows(wk,jf){const m=new Map();RP.rows.forEach(r=>{if(monOf(r.fecha)!==wk||(jf&&r.trabajo!==jf))return;r.gr.forEach(g=>{const nm=String(g.c||'').replace(/\s+/g,' ').trim();if(!nm)return;const k=nm.toLowerCase(),n=rpNum(g.ff)+rpNum(g.fp),p=rpNum(g.ffp)+rpNum(g.fpp);let o=m.get(k);if(!o)m.set(k,o={n:nm,nr:0,pi:0,d:new Set()});o.nr+=n;o.pi+=p;if(n+p>0)o.d.add(r.fecha)})});
  return [...m.values()].map(o=>(o.t=o.nr+o.pi,o)).filter(o=>o.t>0).sort((a,b)=>b.t-a.t||a.n.localeCompare(b.n,'es'))}
// el logo es claro (para fondo oscuro): se pinta sobre el color de la franja del encabezado y se guarda como JPG
function drlLogo(bg){return new Promise(res=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0);res({b:atob(c.toDataURL('image/jpeg',.92).split(',')[1]),w:c.width,h:c.height})};im.onerror=()=>res(null);im.src=window.__logo||''})}
async function drlPdf(wk,jf){
  const R=drlRows(wk,jf);if(!R.length)return null;
  const W=612,H=792,M=40,TW=W-2*M,BAND='#2f2016',logo=await drlLogo(BAND);
  const PAL=['#e8680f','#3d7fc4','#1f9d55','#8b5cf6','#d9a400','#d6453d','#14a3a3','#b07a4f','#c2477f','#6e8f2a','#5562c9','#e0902f'];
  const col=i=>PAL[i%PAL.length],tot=R.reduce((s,o)=>s+o.t,0),avg=tot/R.length,fmt=rpFmt,pc=v=>tot?Math.round(v/tot*1000)/10+'%':'-';
  const C=h=>[1,3,5].map(i=>(parseInt(h.substr(i,2),16)/255).toFixed(3)).join(' '),f=v=>(+v).toFixed(2);
  const enc=s=>String(s).replace(/–/g,'\x96').replace(/…/g,'\x85').replace(/[^\x20-\xff]/g,'-').replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)');
  const tw=(s,z,b)=>{let w=0;for(const ch of String(s)){const k=(ch.normalize('NFD')[0]||' ').charCodeAt(0);w+=k>=32&&k<127?DRW[b?1:0].charCodeAt(k-32)-40:39}return w*.014*z};
  const fit=(s,z,b,mw)=>{s=String(s);if(tw(s,z,b)<=mw)return s;while(s.length>1&&tw(s+'…',z,b)>mw)s=s.slice(0,-1);return s.trim()+'…'};
  const pages=[];let c='';const Y=y=>H-y;
  const T=(s,x,y,z,cl,b,al)=>{const w=tw(s,z,b);if(al==='c')x-=w/2;if(al==='r')x-=w;c+='BT /'+(b?'F2':'F1')+' '+z+' Tf '+C(cl)+' rg '+f(x)+' '+f(Y(y))+' Td ('+enc(s)+') Tj ET\n'};
  const box=(x,y,w,h,cl)=>{c+=C(cl)+' rg '+f(x)+' '+f(Y(y+h))+' '+f(w)+' '+f(h)+' re f\n'};
  // rectangulo redondeado (y = borde de arriba); top=true: solo esquinas de arriba (barras)
  const rr=(x,y,w,h,r,cl,top)=>{r=Math.min(r,w/2,h);const b=top?0:Math.min(r,h/2),k=r*.552,kb=b*.552,y0=Y(y+h),y1=Y(y);
    c+=C(cl)+' rg '+[[x+b,y0,'m'],[x+w-b,y0,'l'],[x+w-b+kb,y0,x+w,y0+b-kb,x+w,y0+b,'c'],[x+w,y1-r,'l'],[x+w,y1-r+k,x+w-r+k,y1,x+w-r,y1,'c'],[x+r,y1,'l'],[x+r-k,y1,x,y1-r+k,x,y1-r,'c'],[x,y0+b,'l'],[x,y0+b-kb,x+b-kb,y0,x+b,y0,'c']].map(a=>a.slice(0,-1).map(f).join(' ')+' '+a[a.length-1]).join(' ')+' h f\n'};
  const ln=(x1,y1,x2,y2,cl,w,d)=>{c+='q '+C(cl)+' RG '+w+' w '+(d?'['+d+'] 0 d ':'')+f(x1)+' '+f(Y(y1))+' m '+f(x2)+' '+f(Y(y2))+' l S Q\n'};
  const sunday=pdt(addD(wk,6)),now=new Date();
  // encabezado
  box(0,0,W,96,BAND);box(0,96,W*.62,4,'#e8680f');box(W*.62,96,W*.38,4,'#f0913a');
  if(logo){const lh=56,lw=lh*logo.w/logo.h;c+='q '+f(lw)+' 0 0 '+f(lh)+' '+M+' '+f(Y(20+lh))+' cm /Im1 Do Q\n'}else T('VMA Construction',M,56,20,'#ffffff',1);
  T('INFORME SEMANAL DE PRODUCCIÓN',W-M,34,8.5,'#f0a35e',1,'r');T('Producción de driles',W-M,58,20,'#ffffff',1,'r');
  T('Semana '+isoW(wk)+'  ·  '+wrange(wk)+' '+sunday.getUTCFullYear(),W-M,78,10,'#f6cfa6',0,'r');
  T(jf?'Trabajo: '+jf:'Todos los trabajos',M,124,10,'#6b5a4b',1);T('Generado el '+now.getDate()+' '+MES[now.getMonth()]+' '+now.getFullYear(),W-M,124,9,'#9a8878',0,'r');
  // tarjetas
  const kp=[['TOTAL DE LA SEMANA',fmt(tot)+' ft'],['DRILEROS',String(R.length)],['PROMEDIO POR DRILERO',fmt(Math.round(avg*10)/10)+' ft'],['MEJOR DE LA SEMANA',R[0].n]],kw=(TW-30)/4;
  kp.forEach(([l,v],i)=>{const x=M+i*(kw+10);rr(x,138,kw,62,10,i===3?'#fdebdc':'#f7f1eb');box(x,138+14,3,34,i===3?'#e8680f':'#d9c7b5');T(l,x+12,160,7.5,'#8a7765',1);T(fit(v,i===3?13:17,1,kw-20),x+12,186,i===3?13:17,'#2f2016',1)});
  // grafica de barras verticales
  const cy=216,ch=300;rr(M,cy,TW,ch,12,'#eadfd3');rr(M+1,cy+1,TW-2,ch-2,11,'#ffffff');
  T('Pies por drilero',M+18,cy+28,13,'#2f2016',1);T('Total de la semana en pies (ft). Cada color es un drilero.',M+18,cy+43,8.5,'#9a8878');
  const x0=M+52,x1=W-M-18,yT=cy+70,yB=cy+ch-62,ph=yB-yT,mx=R[0].t;
  const st=(()=>{const raw=mx/4,p=Math.pow(10,Math.floor(Math.log10(raw||1))),n=raw/p;return (n<=1?1:n<=2?2:n<=2.5?2.5:n<=5?5:10)*p})(),top=Math.max(st,Math.ceil(mx*1.08/st)*st),sy=v=>yB-v/top*ph;
  for(let v=0;v<=top+1e-9;v+=st){ln(x0,sy(v),x1,sy(v),v?'#efe6dc':'#cdbfb1',v?.6:1);T(Math.round(v).toLocaleString('en-US'),x0-8,sy(v)+3,8,'#9a8878',0,'r')}
  const sl=(x1-x0)/R.length,bw=Math.min(54,sl*.6);
  R.forEach((o,i)=>{const cx=x0+sl*(i+.5),bx=cx-bw/2,by=sy(o.t);rr(bx,yT,bw,yB-yT,Math.min(8,bw/2),'#f8f3ee',1);rr(bx,by,bw,yB-by,Math.min(8,bw/2),col(i),1);
    T(fmt(o.t)+' FT',cx,by-6,R.length>9?7.5:9,'#2f2016',1,'c');
    const nz=R.length>9?7:8.5;T(fit(o.n,nz,1,sl-4),cx,yB+16,nz,'#2f2016',1,'c');T(pc(o.t),cx,yB+29,8,col(i),1,'c')});
  const ay=sy(avg);ln(x0,ay,x1,ay,'#e8680f',1,'4 3');T('Promedio '+fmt(Math.round(avg*10)/10)+' ft',x1,ay-4,7.5,'#e8680f',1,'r');
  T('El % es la parte de los pies de la semana que hizo cada drilero.',M+18,cy+ch-14,8,'#9a8878');
  // tabla
  const cols=[['#',24,0],['Drilero',158,0],['Días',44,1],['Normal ft',70,1],['Piedra ft',70,1],['Total ft',72,1],['Prom./día',58,1],['%',36,1]];
  const xs=[];let ax=M;cols.forEach(k=>{xs.push(ax);ax+=k[1]});
  const cell=(j,s,y,z,cl,b)=>T(cols[j][2]?s:fit(s,z,b,cols[j][1]-12),cols[j][2]?xs[j]+cols[j][1]-8:xs[j]+8,y,z,cl,b,cols[j][2]?'r':0);
  const head=y=>{rr(M,y,TW,22,6,BAND);cols.forEach((k,j)=>cell(j,k[0],y+14.5,8,'#f6cfa6',1));return y+22};
  let y=cy+ch+30;T('Detalle por drilero',M,y,12,'#2f2016',1);y=head(y+10);
  const newPage=()=>{pages.push(c);c='';y=head(M+10)};
  R.forEach((o,i)=>{if(y+20>H-58)newPage();if(i%2)box(M,y,TW,20,'#faf6f2');const b=y+13.5;
    cell(0,String(i+1),b,8.5,'#9a8878',1);rr(xs[1]+8,b-7.5,8,8,4,col(i));T(fit(o.n,9,1,cols[1][1]-30),xs[1]+21,b,9,'#2f2016',1);
    cell(2,String(o.d.size),b,9,'#2f2016');cell(3,fmt(o.nr),b,9,'#2f2016');cell(4,fmt(o.pi),b,9,'#5b7088');cell(5,fmt(o.t),b,9,'#2f2016',1);cell(6,o.d.size?fmt(Math.round(o.t/o.d.size*10)/10):'-',b,9,'#2f2016');cell(7,pc(o.t),b,9,col(i),1);y+=20});
  if(y+24>H-58)newPage();ln(M,y,M+TW,y,'#cdbfb1',1);const b=y+15;const sn=R.reduce((s,o)=>s+o.nr,0),sp=R.reduce((s,o)=>s+o.pi,0);
  T('Total',xs[1]+8,b,9.5,'#2f2016',1);cell(3,fmt(sn),b,9.5,'#2f2016',1);cell(4,fmt(sp),b,9.5,'#5b7088',1);cell(5,fmt(tot),b,9.5,'#e8680f',1);cell(7,'100%',b,9.5,'#2f2016',1);
  pages.push(c);
  // armar el archivo PDF
  const objs=[],add=s=>{objs.push(s);return objs.length};
  add('<< /Type /Catalog /Pages 2 0 R >>');add('');add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  const im=logo?add('<< /Type /XObject /Subtype /Image /Width '+logo.w+' /Height '+logo.h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+logo.b.length+' >>\nstream\n'+logo.b+'\nendstream'):0;
  const kids=pages.map((pc0,k)=>{const ft='q 0.918 0.875 0.827 RG 0.6 w '+M+' 40 m '+(W-M)+' 40 l S Q\nBT /F1 7.5 Tf 0.6 0.53 0.47 rg '+M+' 28 Td ('+enc('VMA Construction  ·  Producción de driles  ·  Semana '+isoW(wk))+') Tj ET\nBT /F1 7.5 Tf 0.6 0.53 0.47 rg '+(W-M-40)+' 28 Td (P\xe1gina '+(k+1)+' de '+pages.length+') Tj ET\n',s=pc0+ft;
    const co=add('<< /Length '+s.length+' >>\nstream\n'+s+'endstream');
    return add('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+W+' '+H+'] /Resources << /Font << /F1 3 0 R /F2 4 0 R >>'+(im?' /XObject << /Im1 '+im+' 0 R >>':'')+' >> /Contents '+co+' 0 R >>')+' 0 R'});
  objs[1]='<< /Type /Pages /Count '+kids.length+' /Kids ['+kids.join(' ')+'] >>';
  let out='%PDF-1.4\n';const off=[];objs.forEach((ob,k)=>{off.push(out.length);out+=(k+1)+' 0 obj\n'+ob+'\nendobj\n'});const xr=out.length;
  out+='xref\n0 '+(objs.length+1)+'\n0000000000 65535 f \n'+off.map(q=>String(q).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+(objs.length+1)+' /Root 1 0 R >>\nstartxref\n'+xr+'\n%%EOF';
  const u=new Uint8Array(out.length);for(let k=0;k<out.length;k++)u[k]=out.charCodeAt(k)&255;
  return{title:'Informe driles · Semana '+isoW(wk),name:'Informe driles Semana '+isoW(wk)+(jf?' '+jf:''),bytes:u}}
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('[data-rpdpdf]');if(!b||!RPS.wk)return;
  if(!cap('repo','i'))return toast('Tu categoría no puede ver el informe');b.disabled=true;
  try{const o=await drlPdf(RPS.wk,RPS.jf);if(!o)toast('Esta semana no tiene pies reportados');else dlVer('','',o)}catch(x){toast('No se pudo crear el PDF: '+emsg(x))}
  b.disabled=false});

/* ===== Jalar hacia abajo y mantener (estando arriba del todo) = actualizar la app ===== */
;(()=>{const st=document.createElement('style');st.textContent=`html,body{overscroll-behavior-y:contain}
#ptr{position:fixed;left:50%;top:calc(env(safe-area-inset-top) + 6px);z-index:60;width:34px;height:34px;margin-left:-17px;border-radius:50%;background:var(--card,#fff);color:var(--acc,#c2570f);border:1px solid var(--acc,#c2570f);display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,.25);opacity:0;pointer-events:none;transform:translateY(-50px);will-change:transform,opacity}
#ptr.rdy{background:var(--acc,#c2570f);color:#fff}#ptr.go svg{animation:ptrs .8s linear infinite}@keyframes ptrs{to{transform:rotate(360deg)}}`;document.head.appendChild(st);
const TH=90;let y0=0,dy=0,on=false,el=null,fired=false;
const mk=()=>{if(el&&el.isConnected)return el;el=document.createElement('div');el.id='ptr';el.innerHTML="<svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M21 12a9 9 0 1 1-3-6.7'/><path d='M21 4v5h-5'/></svg>";document.body.appendChild(el);return el};
const blocked=t=>{try{if(view==='mapa'||fired)return true;if(!t||!t.closest)return false;if(t.closest('#mwrap,#pdfe,#pdfed,#drw,#dlview,.sheet,[role=dialog],input,textarea,select,canvas'))return true;if(document.body.style.overflow==='hidden')return true;if(typeof RPS!=='undefined'&&RPS.open)return true;if(typeof RF!=='undefined'&&RF.open)return true;if(typeof sel!=='undefined'&&sel)return true;if(typeof adding!=='undefined'&&adding)return true}catch(e){}return false};
const reset=()=>{on=false;dy=0;if(el){el.style.transition='transform .2s,opacity .2s';el.style.opacity='0';el.style.transform='translateY(-50px)';el.classList.remove('rdy')}};
document.addEventListener('touchstart',e=>{on=false;if(e.touches.length!==1||window.scrollY>0||blocked(e.target))return;y0=e.touches[0].clientY;dy=0;on=true},{passive:true});
document.addEventListener('touchmove',e=>{if(!on)return;if(window.scrollY>0||e.touches.length!==1){reset();return}
  dy=e.touches[0].clientY-y0;if(dy<=8){if(el)el.style.opacity='0';return}
  const d=Math.min(dy,TH*1.6),p=Math.min(1,d/TH),b=mk();b.style.transition='none';b.style.opacity=String(p);b.style.transform='translateY('+(d*.55-34)+'px) rotate('+Math.round(d*3)+'deg)';b.classList.toggle('rdy',dy>=TH)},{passive:true});
const fin=()=>{if(!on)return;const ok=dy>=TH;if(!ok){reset();return}
  on=false;fired=true;const b=mk();b.style.transition='transform .2s';b.style.transform='translateY(10px)';b.classList.add('rdy','go');
  setTimeout(()=>{const r=document.getElementById('vma-rl');if(r)r.click();else{try{window.top.location.reload()}catch(e){location.reload()}}},250);
  setTimeout(()=>{fired=false;reset();if(el)el.classList.remove('go')},2500)};
document.addEventListener('touchend',fin,{passive:true});document.addEventListener('touchcancel',reset,{passive:true})})();

window.__p=(window.__p||[]).concat('Pa6');