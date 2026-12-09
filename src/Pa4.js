const stName=x=>({NC:'Carolina del Norte',SC:'Carolina del Sur'})[x]||x;
const stList=()=>{const a=['NC','SC'];J.forEach(j=>{if(j.state&&!a.includes(j.state))a.push(j.state)});return a};
const coList=()=>{const m=new Map();const add=x=>{x=String(x||'').replace(/\s+/g,' ').trim().toUpperCase();if(x&&!m.has(x.toLowerCase()))m.set(x.toLowerCase(),x)};J.forEach(j=>add(j.comp));try{if(typeof RP!=='undefined'){(RP.comps||[]).forEach(add);(RP.rows||[]).forEach(r=>add(r.compania))}if(typeof RSUM!=='undefined')(RSUM.c||[]).forEach(add)}catch(e){}return[...m.values()].sort((a,b)=>a.localeCompare(b,'es'))};
const RC={'Marcado':'#1f9d55','Sin conflicto':'#2f7fd1','Lo localiza su contratista':'#d99a00'};
function vAvisosOld(){
  const a=[];
  T.forEach(t=>{const d=dleft(t.exp);
    if(d!==null&&d<0)a.push([t,'Vencido hace '+(-d)+' día(s)','var(--bad)']);
    else if(d!==null&&d<=2)a.push([t,d===0?'Vence hoy':'Vence en '+d+' día(s)','var(--wait)']);
    if(t.status==='problema')a.push([t,'Marcado como problema','var(--bad)']);
    if(unans(t))a.push([t,unans(t)+' compañía(s) sin responder','var(--bad)']);
    if(!t.exp)a.push([t,'Falta la fecha de expiración','#7b8794'])});
  return `<h1>Avisos</h1><div class="card">${a.length?a.map(([t,m,c])=>`<div class="tk" data-open="${esc(t.id)}"><div class="row"><div><span class="dot" style="background:${c};display:inline-block"></span> <b>${esc(curN(t))}</b><div class="mut">${esc(m)}</div></div></div></div>`).join(''):'<p class="mut">Todo en orden.</p>'}</div>`}
const LATE='#f44336',DIGC='#4caf50';
function mInfo(r,t){const late=r.res==='Sin responder'&&!!t.work&&t.work<today(),c=String(r.code||(r.res==='Sin conflicto'?'10':r.res==='Marcado'?'20':'')),l9=/^999/.test(c)||late;
  return{late:l9,code:l9?'999-Late':c,color:l9?LATE:(r.color||(c==='10'||c==='20'?DIGC:RC[r.res]||'#7b8794'))}}
function vSheet(){
  if(njob)return `<div class='sheet'><div><div class='row'><b style='font-size:20px'>Nuevo trabajo</b><button id='x'>Cerrar</button></div>
<div class='lbl'>Nombre<input id='n_name' placeholder='Nombre del trabajo'></div>
<div class='lbl'>Estado<select id='n_st'>${stList().map(x=>`<option value='${esc(x)}' ${x===JF.st?'selected':''}>${esc(x)}</option>`).join('')}<option value='__new'>+ Agregar estado...</option></select></div>
<div class='lbl' id='n_stn_w' style='display:none'>Nuevo estado<input id='n_stn' maxlength='20' placeholder='Ej: VA' style='width:190px;text-transform:uppercase'></div>
<div class='lbl'>Compañía *<select id='n_cs'><option value=''>Elige la compañía...</option>${coList().map(x=>`<option value='${esc(x)}'>${esc(x)}</option>`).join('')}<option value='__new'>+ Agregar compañía...</option></select></div>
<div class='lbl' id='n_co_w' style='display:none'>Nueva compañía<input id='n_co' maxlength='80' placeholder='Nombre de la compañía' autocomplete='off' style='width:190px'></div>
<div class='lbl'>FT del proyecto (opcional)<input id='n_ft' inputmode='decimal' placeholder='Ej: 5000' style='width:190px'></div>
<div class='lbl'>Plano (opcional)<input type='file' id='n_file' accept='image/*' style='width:190px'></div><p class='mut' id='n_msg'></p>
<button class='big p' id='n_ok'>Crear trabajo</button></div></div>`;
  if(adding&&TS.a){const jb=J.find(x=>x.id===TS.a)||{},l0=jb.last||{},D0=(typeof updDates==='function'?updDates():{}),l={work:D0.w||l0.work||'',upd:D0.u||l0.upd||'',exp:D0.e||l0.exp||''};return `<div class='sheet'><div><div class='row'><b style='font-size:20px'>Agregar tickets</b><button id='x'>Cerrar</button></div>
<div style='display:flex;gap:18px;margin:10px 0 6px'><label style='display:flex;align-items:center;gap:8px;font-weight:700'><input type='checkbox' id='a_mi' checked style='width:20px;height:20px;accent-color:#e8903a'>Individual</label><label style='display:flex;align-items:center;gap:8px;font-weight:700'><input type='checkbox' id='a_mb' style='width:20px;height:20px;accent-color:#e8903a'>En bloque</label></div>
<div class='lbl'>Trabajo *<select id='a_job' style='width:100%'><option value=''>Elige el trabajo</option>${J.slice().sort((a,b)=>a.name.localeCompare(b.name)).map(j=>`<option value='${esc(j.id)}' ${j.id===jb.id?'selected':''}>${esc(j.name)}</option>`).join('')}</select></div>
<div id='a_ind'><div class='lbl'>Número del ticket *<input id='a_n1' inputmode='numeric' placeholder='2628708849'></div>
<div class='lbl'>Descripción del ticket *<textarea id='a_d' style='min-height:110px' placeholder='Descripción del ticket'></textarea></div></div>
<div id='a_blk' style='display:none'><p class='mut'>Pega todos los tickets que quieras, uno por línea. Las fechas valen para todos.</p><textarea id='a_n' style='min-height:140px' placeholder='2628708849'></textarea></div>
<div class='lbl'><span style='color:var(--ok);font-weight:700'>Work date *</span><input type='date' id='a_w' value='${esc(l.work||'')}'></div>
<div class='lbl'><span style='color:#e8680f;font-weight:700'>Update *</span><input type='date' id='a_u' value='${esc(l.upd||'')}'></div>
<div class='lbl'><span style='color:var(--bad);font-weight:700'>Expiración *</span><input type='date' id='a_e' value='${esc(l.exp||'')}'></div>
<button class='big p' id='a_ok' ${TS.saving?'disabled':''}>${TS.saving?'Guardando '+TS.saving+' ticket'+(TS.saving===1?'':'s')+'...':'Guardar'}</button></div></div>`}
  if(adding)return `<div class="sheet"><div><div class="row"><b style="font-size:20px">Agregar tickets</b><button id="x">Cerrar</button></div>
<p class="mut">Pega uno o varios números de ticket.</p><textarea id="a_n" placeholder="2628708849"></textarea>
<div class="lbl">Estado<select id="a_s"><option>NC</option><option>SC</option></select></div>
<div class="lbl">Código de miembro<input id="a_m" placeholder="A05ANH3"></div>
<div class="lbl">Dirección<input id="a_d" placeholder="Calle y ciudad"></div>
<button class="big p" id="a_ok">Guardar</button></div></div>`;
  const t=T.find(x=>x.id===sel);if(!t)return '';
  const rs=(t.resp||[]);
  const TKs=['tickets','alltk'],ro=view==='mapa'?!(capAny(TKs,'e')||capAny(TKs,'c')||capAny(TKs,'b')):!(cap(view,'e')||cap(view,'c')||cap(view,'b'));
  const rsOpen=TS.rs!==false,nun=unans(t);
  const dchip=(lb,v,c)=>v?`<span class="dchip" style="--c:${c}"><i></i>${lb} · ${fd(v)}</span>`:'';
  const nums=ro?`<div class="card"><b>Números del ticket</b><div class="dchips"><span class="dchip" style="--c:#8a6a4c"><i></i>Original · ${esc(t.num)}</span>${[['u1','Update 1'],['u2','Update 2'],['u3','Update 3']].filter(a=>t[a[0]]).map(a=>`<span class="dchip" style="--c:#e8680f"><i></i>${a[1]} · ${esc(t[a[0]])}</span>`).join('')}</div></div>
<div class="card"><b>Descripción del ticket</b><p style="white-space:pre-wrap;margin:8px 0 0;line-height:1.4">${t.addr?esc(t.addr):'<span class="mut">Sin descripción</span>'}</p></div>
<div class="card"><b>Fechas</b><div class="dchips">${dchip('Work date',t.work,'#1f9d55')}${dchip('Update',t.upd,'#e8680f')}${dchip('Expiración',t.exp,'#d62f27')||''}${!(t.work||t.upd||t.exp)?'<span class="mut">Sin fechas</span>':''}</div></div>`
  :(()=>{const dv=k=>TD.id===t.id&&TD.v[k]!==undefined?TD.v[k]:String(t[k]||''),u1=dv('u1'),u2=dv('u2');return `<div class="card"><b>Números del ticket</b><p class="mut">El último número que escribas es el actual: es el que se ve en la lista y en el mapa.</p><div class="lbl">Original *<input inputmode="numeric" data-d="num" value="${esc(dv('num'))}"></div><div class="lbl">Update 1<input inputmode="numeric" data-d="u1" value="${esc(u1)}"></div>${u1?`<div class="lbl">Update 2<input inputmode="numeric" data-d="u2" value="${esc(u2)}"></div>`:''}${u1&&u2?`<div class="lbl">Update 3<input inputmode="numeric" data-d="u3" value="${esc(dv('u3'))}"></div>`:''}</div>
<div class="card"><b>Descripción del ticket *</b><textarea id="d_addr" data-d="addr" rows="5" style="overflow:hidden;min-height:150px;field-sizing:content;line-height:1.35" placeholder="Ej.: Greenville Loop Rd, de Old Military Rd ~970' al NE hasta Old Wellesley Pl">${esc(dv('addr'))}</textarea></div>
<div class="card"><b>Fechas</b><div class="lbl"><span style="color:var(--ok);font-weight:700">Work date *</span><input type="date" data-d="work" value="${esc(dv('work'))}"></div><div class="lbl"><span style="color:#e8680f;font-weight:700">Update</span><input type="date" data-d="upd" value="${esc(dv('upd'))}"></div><div class="lbl"><span style="color:var(--bad);font-weight:700">Expiración *</span><input type="date" data-d="exp" value="${esc(dv('exp'))}"></div></div>`})();
  const resp=rs.map((r,i)=>`<div class="tk"><div class="row"><div><b>${esc(r.co)}</b> <span class="mut">${esc(r.type||'')}</span></div>
${r.res==='Sin responder'?`<div style="text-align:right">${mInfo(r,t).late?`<span class="chip" style="background:${LATE};padding:4px 10px;font-size:12px;margin-bottom:5px;display:inline-block">999-Late</span><br>`:''}${ro?`<span class="chip" style="background:var(--line);color:var(--ink);padding:4px 10px;font-size:12px">Sin responder</span>`:`<select data-ri="${i}">${RES.map(o=>`<option ${o===r.res?'selected':''}>${o}</option>`).join('')}</select>`}</div>`:`<div style="text-align:right"><span class="chip" style="background:${mInfo(r,t).color};padding:4px 10px;font-size:12px">${mInfo(r,t).code?esc(mInfo(r,t).code)+' · ':''}${esc(r.res)}</span>${r.date?`<div class="mut" style="font-size:12px;margin-top:3px">${fd(r.date)}</div>`:''}</div>`}</div>${(r.nota||r.note)?`<div class="red" style="font-size:13px;margin-top:4px;white-space:pre-wrap">${esc(r.nota||r.note)}</div>`:''}</div>`).join('');
  const hist=(t.log||[]).filter(l=>l.s==='creado'||l.s==='número'||l.s===ST['3hour']).slice().reverse().map(l=>`<div class="tk mut">${new Date(l.t).toLocaleDateString('es',{day:'numeric',month:'short',year:'numeric'})} · ${l.s==='creado'?'Ticket creado':l.s==='número'?esc((l.n||'').replace(/^U(\d)/,'Update $1')):'3-hour pedido'}</div>`).join('')||'<p class="mut">Sin registros aún.</p>';
  const IC=p=>`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
  const acts=ro?``
  :`<textarea id="note" placeholder="Nota para los trabajadores (opcional)">${esc(t.note||'')}</textarea>
<div class="st-row"><button class="stb" style="--c:#1f9d55" data-st="marcado">${IC('<path d="M5 12l4 4 10-10"/>')}Marcado</button><button class="stb" style="--c:#e0a800" data-st="esperando">${IC('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>')}Esperando</button><button class="stb" style="--c:#d62f27" data-st="problema">${IC('<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17.5v.01"/>')}Problema</button></div>`;
  return `<div class="sheet"><div><div class="row"><button id="x">Cerrar</button><span style="display:flex;gap:8px"><button id="bmapa" type="button" style="display:inline-flex;align-items:center;gap:6px;padding:6px 13px;border-radius:99px;background:linear-gradient(135deg,#d9640f,#a8480a);color:#fff;border:1px solid #8a3a08;font-size:13px;font-weight:800;letter-spacing:.4px;box-shadow:0 2px 6px rgba(120,50,0,.4);white-space:nowrap">${IC('<path d="M9 3 3 5v16l6-2 6 2 6-2V3l-6 2z"/><path d="M9 3v16M15 5v16"/>')}Mapa</button><button id="b811" type="button" style="display:inline-flex;align-items:center;gap:6px;padding:6px 13px;border-radius:99px;background:linear-gradient(135deg,#1a1a1a,#000);color:#fff;border:1px solid #3a3a3a;font-size:13px;font-weight:800;letter-spacing:.4px;box-shadow:0 2px 6px rgba(0,0,0,.35);white-space:nowrap">${IC('<path d="M7 17 17 7"/><path d="M8 7h9v9"/>')}811NC</button></span></div>
<div class="row" style="margin-top:10px"><span style="display:flex;align-items:center;gap:10px;min-width:0"><b id="shead" style="font-size:26px">${esc(curN(t))}</b><button id="cp" aria-label="Copiar número" title="Copiar número" style="padding:7px 9px;line-height:0;border-radius:10px">${IC('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>')}</button></span><span class="mk-col">${mkTags(t)}<span class="chip s-${t.status}">${ST[t.status]}</span></span></div>
${ro?'':`<div class="mk-row">${Object.keys(MKL).map(k=>`<label><input type="checkbox" data-mk="${k}" ${mkOn(t,k)?'checked':''}>${MKL[k]}</label>`).join('')}</div>`}
<p class="mut">${esc((J.find(x=>x.id===t.job)||{}).name||'Sin trabajo')} · ${esc(t.state)}</p>
${nums}
<div class="rsp-h" data-rsp><span>Respuestas de las compañías (${rs.length})</span>${nun?`<em>${nun} sin responder${rs.some(r=>mInfo(r,t).late&&r.res==='Sin responder')?' · Late':''}</em>`:''}<svg class="cv ${rsOpen?'o':''}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></div>
${rsOpen?`<div class="card rsp-b">${resp||'<p class="mut">Sin respuestas aún.</p>'}</div>`:''}
${(()=>{const jb=J.find(x=>x.id===t.job)||{};let tl=[];try{tl=JSON.parse(jb.tel||'[]')}catch(e){}const op=TS.tel===true;return `<div class="rsp-h" data-tel style="margin-top:10px"><span>Teléfono de los Miembros${tl.length?' ('+tl.length+')':''}</span><svg class="cv ${op?'o':''}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></div>${op?`<div class="card rsp-b">${tl.length?tl.map(m=>`<div class="row" style="padding:7px 0;border-bottom:1px solid var(--line,#0001);align-items:center;gap:10px"><span style="flex:1;min-width:0;font-weight:600">${esc(m.n||'')}</span>${m.t?`<a href="tel:${esc(String(m.t).replace(/[^\d+]/g,''))}" style="font-weight:800;white-space:nowrap;color:var(--acc,#c9702a)">${esc(m.t)}</a>`:'<span class="mut">—</span>'}</div>`).join(''):'<p class="mut">Aún no hay teléfonos de este trabajo.</p>'}</div>`:''}`})()}
${ro&&t.note?`<div class="card"><b>Nota</b><p style="white-space:pre-wrap;margin:6px 0 0">${esc(t.note)}</p></div>`:''}
${acts}
<h3>Historial</h3>${hist}
${ro?'':`<div style="display:flex;gap:10px;margin-top:14px"><button id="t_mod" style="flex:1;display:inline-flex;align-items:center;justify-content:center;gap:7px;font-weight:800;color:#fff;background:linear-gradient(135deg,#f0913a,#e8680f);border:0">${IC('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>')}Modificar</button><button id="del" style="flex:1;color:var(--bad)">${delArm?'Toca otra vez para eliminar':'Eliminar ticket'}</button></div>`}</div></div>`}
window.__p=(window.__p||[]).concat('Pa4');
(function(){const grow=e=>{if(!e||!e.isConnected)return;e.style.height='auto';e.style.height=Math.max(150,e.scrollHeight+4)+'px'};
const fix=()=>{const t=document.getElementById('d_addr');if(t){if(t.scrollHeight>t.clientHeight+1||t.dataset.g!=='1'){t.dataset.g='1';grow(t)}}const n=document.getElementById('note');if(n&&n.dataset.g!=='1'){n.dataset.g='1';grow(n)}};
document.addEventListener('input',e=>{if(e.target&&(e.target.id==='d_addr'||e.target.id==='note'))grow(e.target)});
window.addEventListener('resize',fix);
new MutationObserver(()=>{fix();setTimeout(fix,80);setTimeout(fix,350);setTimeout(fix,900)}).observe(document.body,{childList:true,subtree:true})})();

const TD={id:'',v:{}};
function tdSet(t,el){if(TD.id!==t.id){TD.id=t.id;TD.v={}}let v=el.value;if(/^(num|u\d)$/.test(el.dataset.d)){v=v.replace(/\D/g,'');if(el.value!==v)el.value=v}TD.v[el.dataset.d]=v}
document.addEventListener('input',e=>{const el=e.target;if(el&&el.dataset&&el.dataset.d&&typeof sel!=='undefined'&&sel){const t=T.find(x=>x.id===sel);if(t)tdSet(t,el)}});
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#sheet #x')){TD.id='';TD.v={}}},true);
