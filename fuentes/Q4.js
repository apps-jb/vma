const RC={'Marcado':'#1f9d55','Sin conflicto':'#2f7fd1','Lo localiza su contratista':'#d99a00'};
function vAvisosOld(){
  const a=[];
  T.forEach(t=>{const d=dleft(t.exp);
    if(d!==null&&d<0)a.push([t,'Vencido hace '+(-d)+' d\u00eda(s)','var(--bad)']);
    else if(d!==null&&d<=2)a.push([t,d===0?'Vence hoy':'Vence en '+d+' d\u00eda(s)','var(--wait)']);
    if(t.status==='problema')a.push([t,'Marcado como problema','var(--bad)']);
    if(unans(t))a.push([t,unans(t)+' compa\u00f1\u00eda(s) sin responder','var(--bad)']);
    if(!t.exp)a.push([t,'Falta la fecha de expiraci\u00f3n','#7b8794'])});
  return `<h1>Avisos</h1><div class="card">${a.length?a.map(([t,m,c])=>`<div class="tk" data-open="${esc(t.id)}"><div class="row"><div><span class="dot" style="background:${c};display:inline-block"></span> <b>${esc(curN(t))}</b><div class="mut">${esc(m)}</div></div></div></div>`).join(''):'<p class="mut">Todo en orden.</p>'}</div>`}
function vSheet(){
  if(njob)return `<div class='sheet'><div><div class='row'><b style='font-size:20px'>Nuevo trabajo</b><button id='x'>Cerrar</button></div>
<div class='lbl'>Nombre<input id='n_name' placeholder='Nombre del trabajo'></div>
<div class='lbl'>Estado<select id='n_st'><option>NC</option><option>SC</option></select></div>
<div class='lbl'>Plano (opcional)<input type='file' id='n_file' accept='image/*' style='width:190px'></div><p class='mut' id='n_msg'></p>
<button class='big p' id='n_ok'>Crear trabajo</button></div></div>`;
  if(adding&&TS.a){const jb=J.find(x=>x.id===TS.a)||{},l=jb.last||{};return `<div class='sheet'><div><div class='row'><b style='font-size:20px'>Agregar tickets</b><button id='x'>Cerrar</button></div>
<p class='mut'>Pega todos los tickets de una vez, uno por l\u00ednea. Entran en ${esc(jb.name||'')}.</p><textarea id='a_n' style='min-height:140px' placeholder='2628708849'></textarea>
<div class='lbl'><span style='color:var(--ok);font-weight:700'>Work date</span><input type='date' id='a_w' value='${esc(l.work||'')}'></div>
<div class='lbl'><span style='color:#e8680f;font-weight:700'>Update</span><input type='date' id='a_u' value='${esc(l.upd||'')}'></div>
<div class='lbl'><span style='color:var(--bad);font-weight:700'>Expiraci\u00f3n</span><input type='date' id='a_e' value='${esc(l.exp||'')}'></div>
<button class='big p' id='a_ok'>Guardar</button></div></div>`}
  if(adding)return `<div class="sheet"><div><div class="row"><b style="font-size:20px">Agregar tickets</b><button id="x">Cerrar</button></div>
<p class="mut">Pega uno o varios n\u00fameros de ticket.</p><textarea id="a_n" placeholder="2628708849"></textarea>
<div class="lbl">Estado<select id="a_s"><option>NC</option><option>SC</option></select></div>
<div class="lbl">C\u00f3digo de miembro<input id="a_m" placeholder="A05ANH3"></div>
<div class="lbl">Direcci\u00f3n<input id="a_d" placeholder="Calle y ciudad"></div>
<button class="big p" id="a_ok">Guardar</button></div></div>`;
  const t=T.find(x=>x.id===sel);if(!t)return '';
  const rs=(t.resp||[]);
  return `<div class="sheet"><div><div class="row"><button id="x">Cerrar</button></div>
<div class="row" style="margin-top:10px"><b id="shead" style="font-size:26px">${esc(curN(t))}</b><span class="chip s-${t.status}">${ST[t.status]}</span></div>
<p class="mut">${esc((J.find(x=>x.id===t.job)||{}).name||'Sin trabajo')} \u00b7 ${esc(t.state)}</p>
<div class="card"><b>N\u00fameros del ticket</b><p class="mut">El \u00faltimo n\u00famero que escribas es el actual: es el que se ve en la lista y en el mapa.</p><div class="lbl">Original<span>${esc(t.num)}</span></div><div class="lbl">Update 1<input inputmode="numeric" data-u="u1" value="${esc(t.u1||'')}"></div>${t.u1?`<div class="lbl">Update 2<input inputmode="numeric" data-u="u2" value="${esc(t.u2||'')}"></div>`:''}${t.u1&&t.u2?`<div class="lbl">Update 3<input inputmode="numeric" data-u="u3" value="${esc(t.u3||'')}"></div>`:''}</div>
<div class="card"><b>Descripci\u00f3n del ticket</b><textarea id="d_addr" placeholder="Ej.: Greenville Loop Rd, de Old Military Rd ~970' al NE hasta Old Wellesley Pl">${esc(t.addr||'')}</textarea></div>
<div class="card"><b>Fechas</b>
<div class="lbl"><span style="color:var(--ok);font-weight:700">Work date</span><input type="date" data-k="work" value="${esc(t.work||'')}"></div>
<div class="lbl"><span style="color:#e8680f;font-weight:700">Update</span><input type="date" data-k="upd" value="${esc(t.upd||'')}"></div>
<div class="lbl"><span style="color:var(--bad);font-weight:700">Expiraci\u00f3n</span><input type="date" data-k="exp" value="${esc(t.exp||'')}"></div></div>
<div class="card"><b>Respuestas de las compa\u00f1\u00edas (${rs.length})</b>${unans(t)?` \u00b7 <span class="red">${unans(t)} sin responder</span>`:''}
${rs.map((r,i)=>`<div class="tk"><div class="row"><div><b>${esc(r.co)}</b> <span class="mut">${esc(r.type||'')}</span></div>
${r.res==='Sin responder'?`<select data-ri="${i}">${RES.map(o=>`<option ${o===r.res?'selected':''}>${o}</option>`).join('')}</select>`:`<div style="text-align:right"><span class="chip" style="background:${RC[r.res]||'#7b8794'};padding:4px 10px;font-size:12px">${esc(r.res)}</span>${r.date?`<div class="mut" style="font-size:12px;margin-top:3px">${fd(r.date)}</div>`:''}</div>`}</div></div>`).join('')}
</div>
<textarea id="note" placeholder="Nota para los trabajadores (opcional)">${esc(t.note||'')}</textarea>
<button class="big" style="background:var(--ok)" data-st="marcado">Todo marcado</button>
<div class="g2"><button class="big" style="background:var(--wait);color:#1a1200" data-st="esperando">Esperando</button><button class="big" style="background:var(--h3)" data-st="3hour">Ped\u00ed 3-hour</button></div>
<button class="big" style="background:var(--prob)" data-st="problema">Problema</button>
<div class="g2"><button id="cp">Copiar n\u00famero</button><a class="btn" target="_blank" rel="noopener" href="${link(t)}">Ver respuestas</a></div>
${t.state==='NC'?`<a class="btn" style="margin-top:10px" target="_blank" rel="noopener" href="https://nc811.org/?p=1546">Pedir 3-hour en NC811</a>`:''}
<h3>Fechas del ticket</h3>${(t.log||[]).filter(l=>l.s==='creado'||l.s==='n\u00famero'||l.s===ST['3hour']).slice().reverse().map(l=>`<div class="tk mut">${new Date(l.t).toLocaleDateString('es',{day:'numeric',month:'short',year:'numeric'})} \u00b7 ${l.s==='creado'?'Ticket creado':l.s==='n\u00famero'?esc((l.n||'').replace(/^U(\d)/,'Update $1')):'3-hour pedido'}</div>`).join('')||'<p class="mut">Sin registros a\u00fan.</p>'}
<button id="del" style="margin-top:14px;width:100%;color:var(--bad)">${delArm?'Toca otra vez para eliminar':'Eliminar ticket'}</button></div></div>`}
window.__p=(window.__p||[]).concat('Pa4');