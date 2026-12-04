const CFG={url:'',token:''}; 
const HAS_GS=!!(window.google&&google.script&&google.script.run);
const SHT={jobs:'Trabajos',tickets:'Tickets'},PL={};
let pend=0,lastW=0;
function rpc(action,pl){const body=JSON.stringify({action,token:CFG.token,u:CR,...pl});
  return new Promise((ok,no)=>{if(HAS_GS)google.script.run.withSuccessHandler(r=>{try{ok(JSON.parse(r))}catch(e){no(e)}}).withFailureHandler(no).api(body);
    else fetch(CFG.url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body}).then(r=>r.json()).then(ok,no)})}
function rowOf(c,id,o){
  if(c==='jobs'){const l=o.last||{};return{id,nombre:o.name||'',estado:o.state||'',creado:o.created||'',no_updates:o.nou?'TRUE':'FALSE',categoria:o.cat||'',ult_work:l.work||'',ult_update:l.upd||'',ult_exp:l.exp||'',plano_id:o.bg||'',plano_alto:o.mh||'',calles:o.streets||''}}
  return{id,trabajo_id:o.job||'',estado:o.state||'',numero_original:o.num||id,update1:o.u1||'',update2:o.u2||'',update3:o.u3||'',estatus:o.status||'sin_revisar',work:o.work||'',update:o.upd||'',expiracion:o.exp||'',descripcion:o.addr||'',nota:o.note||'',tramo:o.pts||'',respuestas:JSON.stringify(o.resp||[]),historial:JSON.stringify(o.log||[])}}
function objOf(c,r){const js=(v,d)=>{try{return v?JSON.parse(v):d}catch{return d}};
  if(c==='jobs')return{id:r.id,name:r.nombre,state:r.estado,created:r.creado,nou:r.no_updates==='TRUE',cat:r.categoria||'',last:{work:r.ult_work,upd:r.ult_update,exp:r.ult_exp},bg:r.plano_id,mh:Number(r.plano_alto)||0,streets:r.calles};
  return{id:r.id,num:r.numero_original||r.id,job:r.trabajo_id,state:r.estado,u1:r.update1,u2:r.update2,u3:r.update3,status:r.estatus||'sin_revisar',work:r.work,upd:r.update,exp:r.expiracion,addr:r.descripcion,note:r.nota,pts:r.tramo,resp:js(r.respuestas,[]),log:js(r.historial,[])}}
function planSrc(id){if(!id)return '';if(PL[id])return PL[id];if(PL[id]===undefined){PL[id]=null;rpc('plan_get',{id}).then(r=>{if(r.ok){PL[id]='data:'+r.mime+';base64,'+r.data;if(view==='mapa')render()}else PL[id]=undefined}).catch(()=>{PL[id]=undefined})}return ''}
let ctm=null,CERR=false;
function showConn(msg,ok){const c=$('#conn');if(!c)return;clearTimeout(ctm);c.style.display='block';c.style.background=ok?'#e3f6ea':'var(--bad2)';c.style.color=ok?'#14532d':'var(--bad)';c.innerHTML=esc(msg)+(ok?'':" <button id='rtry' style='margin-top:6px;padding:6px 12px;font-size:14px'>Reintentar</button>");if(ok)ctm=setTimeout(()=>{c.style.display='none'},4000)}
const emsg=e=>String((e&&e.message)||e||'error desconocido');
function mkdb(){return{collection(){return{onSnapshot(){return()=>{}}}},doc(p){const [c,id]=p.split('/');return{
  async set(o){pend++;try{const r=await rpc('set',{table:SHT[c],row:rowOf(c,id,o)});if(!r.ok)throw new Error(r.error)}catch(e){CERR=true;showConn('No se pudo guardar en la hoja: '+emsg(e),false);throw e}finally{pend--;lastW=Date.now()}},
  async delete(){pend++;try{const r=await rpc('delete',{table:SHT[c],id});if(!r.ok)throw new Error(r.error)}catch(e){CERR=true;showConn('No se pudo borrar en la hoja: '+emsg(e),false);throw e}finally{pend--;lastW=Date.now()}},
  onSnapshot(){return()=>{}}}}}}
async function pull(first){
  if(pend>0||Date.now()-lastW<4000)return;
  try{
    const r=await Promise.race([rpc('list',{}),new Promise((_,no)=>setTimeout(()=>no(new Error('La hoja no respondi\u00f3 en 25 segundos')),25000))]);
    if(!r.ok&&r.error==='login'){mostrarLogin();return}if(!r.ok)throw new Error(r.error||'error desconocido');
    J=r.jobs.map(x=>objOf('jobs',x));T=r.tickets.map(x=>objOf('tickets',x));loaded=true;
    if(first||CERR)showConn('Conectado a la hoja: '+(r.hoja||''),true);CERR=false;
    const ae=document.activeElement&&document.activeElement.id;
    if(first||!(adding||njob||sel||MS.menu||MS.draw||MS.nm||GR.id||ZM.p.size||ae==='t_q'||(window.__fp&&Date.now()-window.__fp<90000)))render()}
  catch(e){loaded=true;CERR=true;showConn('No se pudo conectar con Google Sheets: '+emsg(e),false);render()}}
function setTheme(t){document.documentElement.setAttribute('data-theme',t);MS.dark=t==='dark';try{localStorage.setItem('th',t)}catch(e){}const b=$('#th');if(b)b.textContent=t==='dark'?'\u2600':'\u263e'}
setInterval(()=>{const c=$('#sv');if(!c)return;c.textContent=pend>0?'Guardando...':CERR?'Sin guardar':'Guardado';c.className='sv '+(pend>0?'w':CERR?'e':'ok')},400);
let CR=null,ME={rol:'admin',correo:'',nombre:'',abierto:true,ve:['tickets','mapa','alltk'],perm:{tickets:'ecb',mapa:'ecb',alltk:'ecb'}},US=[],uEd=null,uArm=false,started=false;
const credGet=()=>{try{const v=localStorage.getItem('cr');if(v)return JSON.parse(v)}catch(e){}try{const m=document.cookie.match(/(?:^|; )cr=([^;]*)/);if(m)return JSON.parse(decodeURIComponent(m[1]))}catch(e){}return null};
const idb=(f)=>new Promise(ok=>{try{const q=indexedDB.open('v811',1);q.onupgradeneeded=()=>q.result.createObjectStore('k');q.onerror=()=>ok(null);q.onsuccess=()=>{try{const db=q.result,tx=db.transaction('k','readwrite');const r=f(tx.objectStore('k'));tx.oncomplete=()=>ok(r&&r.result!==undefined?r.result:null);tx.onerror=()=>ok(null)}catch(e){ok(null)}}}catch(e){ok(null)}});
function credSave(){if(!CR)return;const j=JSON.stringify(CR);try{localStorage.setItem('cr',j)}catch(e){}try{document.cookie='cr='+encodeURIComponent(j)+';max-age=31536000;path=/;SameSite=None;Secure'}catch(e){}idb(s=>{s.put(CR,'cr')});try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}}
function credClear(){try{localStorage.removeItem('cr')}catch(e){}try{document.cookie='cr=;max-age=0;path=/;SameSite=None;Secure'}catch(e){}return idb(s=>{s.delete('cr')})}
async function credLoad(){if(!CR)CR=credGet();if(!CR){const v=await idb(s=>s.get('cr'));if(v&&v.c)CR=v}}
CR=credGet();try{const U=window.__UK;if(U&&U.u&&U.k)CR={c:String(U.u).toLowerCase(),k:String(U.k)}}catch(e){}
let US_URL='',US_BASE='',urlSet=false;
function uBase(){if(US_BASE)return US_BASE;const w=window.__UK&&window.__UK.w;return(w&&/^https:\/\/[a-z0-9-]+\.github\.io\//i.test(w))?w:US_URL}
function uLink(e){return uBase()+'?u='+encodeURIComponent(e.correo)+'&k='+encodeURIComponent(e.clave)}
function uMsg(e){return 'Hola'+(e.nombre?' '+e.nombre:'')+', este es tu acceso a la app de tickets:\n'+uLink(e)+'\nEn iPhone: abre el link, toca Compartir y luego Agregar a pantalla de inicio.'}
function urlSave(){if(urlSet||!CR)return;urlSet=true;try{google.script.history.replace({},{u:CR.c,k:CR.k})}catch(e){}}
function salir(){CR=null;window.__UK=null;urlSet=false;try{google.script.history.replace({},{})}catch(e){}J=[];T=[];ME={rol:'ver',correo:'',nombre:'',abierto:false,ve:[],perm:{}};return credClear().then(()=>{drawer(false);const u=$('#umod');if(u)u.remove();render();mostrarLogin()})}
const ROLN={admin:'Admin',editor:'Editor',ver:'Solo ver',cuadrilla:'Cuadrilla'};
const ROLD={admin:'Todo: editar, crear, borrar y administrar usuarios.',editor:'Ve todos los trabajos. Eliges qu\u00e9 pesta\u00f1as ve y qu\u00e9 puede editar, crear y borrar en cada una.',ver:'Ve tickets y mapa, sin cambiar nada.',cuadrilla:'Ve solo los trabajos asignados. Eliges qu\u00e9 pesta\u00f1as ve y qu\u00e9 puede editar, crear y borrar en cada una.'};
document.documentElement.lang='es';{const m=document.createElement('meta');m.name='google';m.content='notranslate';document.head.appendChild(m)}
(function(){
  const st=document.createElement('style');
  st.textContent='body.v-nc #tadd,body.v-nc #njob,body.v-nc #add,body.v-nc #m_hacer,body.v-nce #m_slash,body.v-nce #m_save,body.v-nce #m_sel,body.v-ne #tnou,body.v-ne .lblbtn,body.v-ne #mn_move,body.v-nb #jdel,body.v-nb #mn_del,body.s-nb #del,body.r-cu #njob,body.v-nc #a_ok{display:none!important}body.r-nd #t_rev{display:none!important}header>div{flex-shrink:0}#logo{min-width:0;flex-shrink:1;object-fit:contain}body.v-ne #c_proc,body.v-ne #c_fin,body.s-ne #sheet :is(input,select,textarea,button):not(#x){pointer-events:none;opacity:.6}body.v-all #main::before{content:"Solo consulta: en esta pesta\\f1 a no puedes crear, borrar ni cambiar updates.";display:block;margin:10px 16px 0;padding:8px 12px;border-radius:12px;background:var(--card);border:1px solid var(--line);color:var(--mut);font-size:13px}';
  document.head.appendChild(st);
})();
const cap=(t,l)=>ME.rol==='admin'||((ME.perm||{})[t]||'').includes(l);
const capAny=(ts,l)=>ts.some(t=>cap(t,l));
function aplicar(){mkMenu();const b=document.body,v=view,TK=['tickets','alltk'],ce=cap(v,'e'),cc=cap(v,'c'),cb=cap(v,'b');
  const sE=v==='mapa'?capAny(TK,'e'):ce,sB=v==='mapa'?capAny(TK,'b'):cb,mapaDraw=cap('mapa','e')||cap('mapa','c');
  const T=(c,x)=>b.classList.toggle(c,!!x);
  T('v-nc',!cc&&v!=='mapa');T('v-ne',!ce);T('v-nb',!cb);T('v-nce',v==='mapa'&&!mapaDraw);T('s-ne',!sE&&!adding&&!njob);T('s-nb',!sB);T('r-cu',ME.rol==='cuadrilla');
  T('v-all',!ce&&!cc&&!cb);
  if(v==='mapa')T('v-nc',!cap('mapa','c'));
  document.querySelectorAll('nav button').forEach(n=>{n.style.display=(ME.ve||[]).includes(n.dataset.v)?'':'none'});
  if(!!sel&&!sE&&!adding)document.querySelectorAll('#sheet input,#sheet select,#sheet textarea,#sheet button').forEach(e=>{if(e.id!=='x')e.disabled=true});
  if(!ce)document.querySelectorAll('#c_proc,#c_fin').forEach(e=>{e.disabled=true})}
new MutationObserver(aplicar).observe(document.body,{childList:true,subtree:true});
function mkMenu(){if($('#mbtn'))return;const g=document.querySelector('header>div');if(!g)return;const b=document.createElement('button');b.id='mbtn';b.setAttribute('aria-label','Men\u00fa');b.style.cssText='width:42px;height:42px;padding:0;display:flex;align-items:center;justify-content:center';b.innerHTML="<svg width='22' height='22' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round'><path d='M4 7h16M4 12h16M4 17h16'/></svg>";g.appendChild(b)}
function drawer(open){let d=$('#drw');if(d)d.remove();if(!open)return;
  d=document.createElement('div');d.id='drw';d.style.cssText='position:fixed;inset:0;z-index:40;background:rgba(10,5,2,.55);display:flex;justify-content:flex-end';
  d.innerHTML=`<div style='width:min(300px,85%);height:100%;background:var(--bg);border-left:2px solid var(--acc);padding:18px;overflow:auto'><div class='row'><b style='font-size:18px'>Men\u00fa</b><button id='drw_x'>Cerrar</button></div>
<div class='card'><b>${esc(ME.nombre||ME.correo||'Admin')}</b><div class='mut'>${esc(ROLN[ME.rol]||ME.rol)}${ME.correo?' \u00b7 '+esc(ME.correo):''}</div></div>
${ME.rol==='admin'?`<button id='drw_us' style='width:100%;margin:8px 0'>Usuarios</button>`:''}
${ME.abierto?`<p class='mut'>Todav\u00eda no hay usuarios: cualquiera con el link entra como Admin. Crea tu usuario en "Usuarios" para activar los roles.</p>`:`<button id='drw_out' style='width:100%;margin:8px 0'>Cerrar sesi\u00f3n</button>`}</div>`;
  document.body.appendChild(d)}
function mostrarLogin(){let d=$('#lgin');if(d&&d.style.display!=='none')return;if(!d){d=document.createElement('div');d.id='lgin';d.style.cssText='position:fixed;inset:0;z-index:60;background:var(--bg);display:flex;align-items:center;justify-content:center;padding:20px';document.body.appendChild(d)}
  d.innerHTML=`<div class='card' style='width:100%;max-width:380px'><b style='font-size:20px'>Entrar</b><p class='mut'>Escribe tu correo y tu clave. Si no las tienes, p\u00eddeselas al administrador.</p><input id='lg_c' type='text' inputmode='email' autocomplete='username' autocapitalize='off' placeholder='Correo' value='${esc((CR&&CR.c)||'')}' style='width:100%;margin:6px 0'><input id='lg_k' type='password' autocomplete='current-password' placeholder='Clave' style='width:100%;margin:6px 0'><div id='lg_m' class='red' style='min-height:20px;font-size:14px'></div><button id='lg_ok' class='p' style='width:100%'>Entrar</button></div>`;d.style.display='flex'}
async function who(){try{const r=await rpc('whoami',{});if(r.ok){ME=r;if(CR){credSave();urlSave()}if(!(ME.ve||[]).includes(view)&&ME.ve&&ME.ve.length){view=ME.ve[0]}aplicar();mkMenu();render();return true}if(r.error==='login'){mostrarLogin();return false}}catch(e){setTimeout(who,3000)}return true}
async function arrancar(){await credLoad();if(!(await who()))return;await pull(true);if(!started){started=true;setInterval(()=>pull(false),12000)}}
const TABN=[['tickets','Trabajos'],['mapa','Mapa'],['alltk','Tickets']];
function uPerm(u){const all=['tickets','mapa','alltk'];let ve=all.slice(),perm={tickets:'',mapa:'',alltk:''};if(u.rol==='editor'||u.rol==='cuadrilla'||!u.rol){if(u.ve==='-')ve=[];else if(u.ve)ve=u.ve.split(',');if(u.permisos){u.permisos.split(';').forEach(p=>{const kv=p.split(':');if(all.includes(kv[0]))perm[kv[0]]=kv[1]||''})}else{const ed=(u.pestanas===''||u.pestanas===undefined)&&u.rol==='editor'?all:(u.pestanas||'').split(',');all.forEach(t=>{if(ed.includes(t))perm[t]='ec'})}}return{ve,perm}}
const uPaint=()=>{let d=$('#umod');if(!d){d=document.createElement('div');d.id='umod';d.className='sheet';d.style.zIndex=45;document.body.appendChild(d)}
  const e=uEd,jobs=J.slice().sort((a,b)=>a.name.localeCompare(b.name)),sj=e&&e.trabajos?e.trabajos.split(','):[];const pm=uPerm(e||{});
  const list=US.map(u=>`<div class='tk' data-ue='${esc(u.correo)}'><div class='row'><span class='num' style='font-size:16px'>${esc(u.nombre||u.correo)}</span><span class='chip'>${esc(ROLN[u.rol]||u.rol)}</span></div><div class='mut'>${esc(u.correo)}</div></div>`).join('');
  d.innerHTML=`<div><div class='row'><b style='font-size:20px'>Usuarios</b><button id='u_x'>Cerrar</button></div>
${ME.abierto?`<div class='card att'>Crea primero tu usuario Admin. Al guardarlo se activa el acceso con correo y clave.</div>`:''}
${e?`<div class='card'><div class='lbl'>Correo<input id='u_c' type='text' inputmode='email' autocapitalize='off' value='${esc(e.correo||'')}' ${e.correo&&e._old?'readonly':''}></div>
<div class='lbl'>Nombre<input id='u_n' value='${esc(e.nombre||'')}'></div>
<div class='lbl'>Rol<select id='u_r' ${ME.abierto?'disabled':''}>${Object.keys(ROLN).map(k=>`<option value='${k}' ${(e.rol||(ME.abierto?'admin':'ver'))===k?'selected':''}>${ROLN[k]}</option>`).join('')}</select></div>
<p class='mut' id='u_d'>${esc(ROLD[e.rol||(ME.abierto?'admin':'ver')])}</p>
<div class='lbl'>Clave<input id='u_k' value='${esc(e.clave||'')}' placeholder='M\u00ednimo 4'></div><button id='u_gen' style='width:100%;margin-bottom:8px'>Generar clave</button>
<div id='u_tabs' style='display:${(e.rol==='editor'||e.rol==='cuadrilla')?'block':'none'}'><b>Pesta\u00f1as que ve</b>${TABN.map(([k,l])=>`<label class='lbl'><span>${l}</span><input type='checkbox' data-uv='${k}' ${pm.ve.includes(k)?'checked':''} style='width:auto'></label>`).join('')}
<b>Qu\u00e9 puede hacer en cada pesta\u00f1a</b><p class='mut'>Lo que no marques, solo lo podr\u00e1 ver, sin cambiarlo.</p>${TABN.map(([k,l])=>`<div style='margin:6px 0'><div style='font-weight:700'>${l}</div><div style='display:flex;gap:14px;flex-wrap:wrap'>${[['e','Editar'],['c','Crear'],['b','Borrar']].map(([x,n])=>`<label style='display:flex;align-items:center;gap:6px'><input type='checkbox' data-up='${k}:${x}' ${(pm.perm[k]||'').includes(x)?'checked':''} style='width:auto'>${n}</label>`).join('')}</div></div>`).join('')}</div>
${e._old&&US_URL?`<div class='card'><b>Link personal</b><p class='mut'>Env\u00edaselo a esta persona. Al abrirlo entra sola, sin escribir nada. En iPhone: Compartir \u2192 Agregar a pantalla de inicio.</p><input id='u_lnk' readonly value='${esc(uLink(e))}' style='width:100%'><p class='mut' style='margin:10px 0 4px'>Direcci\u00f3n de la p\u00e1gina (puedes editarla)</p><input id='u_base' value='${esc(uBase())}' style='width:100%'><button id='u_copy' style='width:100%;margin-top:8px'>Copiar link</button><a id='u_wa' target='_blank' rel='noopener' href='https://wa.me/?text=${encodeURIComponent(uMsg(e))}' style='display:block;text-align:center;text-decoration:none;margin-top:8px;padding:11px;border-radius:12px;background:#1f9d55;color:#fff;font-weight:700'>Enviar por WhatsApp</a></div>`:''}
<button id='u_ok' class='p' style='width:100%;margin-top:10px'>Guardar</button>${e._old?`<button id='u_del' style='width:100%;margin-top:8px;color:var(--bad)'>${uArm?'Toca otra vez para eliminar':'Eliminar usuario'}</button>`:''}</div>`
:`<button id='u_new' class='p' style='width:100%;margin:10px 0'>+ Nuevo usuario</button><div class='card'>${list||`<p class='mut'>Sin usuarios.</p>`}</div>`}</div>`}
async function uOpen(){const r=await rpc('us_list',{});if(!r.ok)return toast(r.error||'No se pudo');US=r.users;US_URL=r.url||'';US_BASE=r.base||'';uEd=null;uArm=false;uPaint()}
function uForm(){const g=s=>($(s)||{}).value||'';return{correo:g('#u_c').trim(),nombre:g('#u_n').trim(),rol:ME.abierto?'admin':g('#u_r'),clave:g('#u_k').trim(),trabajos:'',ve:[...document.querySelectorAll('[data-uv]:checked')].map(x=>x.dataset.uv).join(','),permisos:TABN.map(([k])=>k+':'+['e','c','b'].filter(x=>{const i=document.querySelector("[data-up='"+k+":"+x+"']");return i&&i.checked}).join('')).join(';')}}
document.addEventListener('change',e=>{if(e.target.id==='u_r'){const v=e.target.value;$('#u_tabs').style.display=(v==='editor'||v==='cuadrilla')?'block':'none';document.querySelectorAll('[data-uv]').forEach(x=>{x.checked=true});document.querySelectorAll('[data-up]').forEach(x=>{x.checked=v==='editor'&&!x.dataset.up.endsWith(':b')});$('#u_d').textContent=ROLD[v]||''}});
document.addEventListener('input',e=>{if(e.target.id==='u_base'){US_BASE=e.target.value.trim();if(uEd){const l=$('#u_lnk');if(l)l.value=uLink(uEd);const a=$('#u_wa');if(a)a.href='https://wa.me/?text='+encodeURIComponent(uMsg(uEd))}}});
document.addEventListener('change',async e=>{if(e.target.id==='u_base'){const r=await rpc('base_set',{base:e.target.value.trim()});toast(r.ok?'Direcci\u00f3n guardada':(r.error||'No se pudo guardar'))}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id&&e.target.id.startsWith('lg_')){const b=$('#lg_ok');if(b)b.click()}});
document.addEventListener('click',async e=>{const g=s=>e.target.closest&&e.target.closest(s);let el;
  if(g('#mbtn'))return drawer(true);
  if(e.target.id==='drw'||g('#drw_x'))return drawer(false);
  if(g('#drw_out'))return salir();
  if(g('#drw_us')){drawer(false);return uOpen()}
  if(g('#u_x')){const d=$('#umod');if(d)d.remove();return}
  if(g('#u_new')){uEd={correo:'',nombre:'',rol:ME.abierto?'admin':'ver',clave:'',trabajos:''};uArm=false;return uPaint()}
  if(el=g('[data-ue]')){const u=US.find(x=>x.correo===el.dataset.ue);uEd=Object.assign({_old:true},u);uArm=false;return uPaint()}
  if(g('#u_gen')){const c='abcdefghjkmnpqrstuvwxyz23456789';let k='';for(let i=0;i<6;i++)k+=c[Math.floor(Math.random()*c.length)];$('#u_k').value=k;return}
  if(g('#u_copy')){const i=$('#u_lnk');i.focus();i.select();let ok=false;try{ok=document.execCommand('copy')}catch(x){}if(!ok&&navigator.clipboard)try{await navigator.clipboard.writeText(i.value);ok=true}catch(x){}return toast(ok?'Link copiado':'Mant\u00e9n presionado el link para copiarlo')}
  if(g('#u_ok')){const row=uForm();if(!row.correo||!row.clave)return toast('Escribe correo y clave');const r=await rpc('us_set',{row});if(!r.ok)return toast(r.error||'No se pudo guardar');
    const mine=ME.abierto||(CR&&CR.c===row.correo.toLowerCase());if(mine){CR={c:row.correo.toLowerCase(),k:row.clave};credSave();await who()}
    toast('Usuario guardado');await uOpen();const sv=US.find(x=>x.correo===row.correo.toLowerCase());if(sv){uEd=Object.assign({_old:true},sv);uArm=false;uPaint()}return}
  if(g('#u_del')){if(!uArm){uArm=true;return uPaint()}const r=await rpc('us_del',{correo:uEd.correo});if(!r.ok){uArm=false;uPaint();return toast(r.error||'No se pudo')}
    if(CR&&CR.c===uEd.correo.toLowerCase())return salir();toast('Usuario eliminado');return uOpen()}
  if(g('#lg_ok')){const c=$('#lg_c').value.trim().toLowerCase(),k=$('#lg_k').value.trim(),m=$('#lg_m');if(!c||!k){m.textContent='Escribe correo y clave';return}
    CR={c,k};m.textContent='Verificando...';try{const r=await rpc('whoami',{});if(r.ok){credSave();$('#lgin').style.display='none';arrancar()}else{CR=null;m.textContent='Correo o clave incorrectos'}}catch(err){m.textContent='No se pudo conectar'}}
});
(async()=>{
  let t=null;try{t=localStorage.getItem('th')}catch(e){}
  setTheme(t||(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
  render();
  db=(HAS_GS||CFG.url)?mkdb():null;
  if(!db){loaded=true;render();return}
  arrancar();
})();

window.__p=(window.__p||[]).concat('Pa6');