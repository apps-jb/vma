const TS={job:'',a:null};
const JD={sin:'#e6b800',proc:'#1f9d55',fin:'#d62f27'};
const MAPI="<svg viewBox='0 0 24 24' width='16' height='16' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' style='vertical-align:-3px'><path d='M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14'/></svg>";
function vAll(){
  const td=today();
  const A=J.map(j=>{const L=T.filter(t=>t.job===j.id&&cls(t)!=='exp');const e=L.filter(t=>t.exp===td).length,u=j.nou?0:L.filter(t=>t.upd===td).length,w=L.filter(t=>t.work===td).length;return{j,e,u,w,s:e?3:u?2:w?1:0}}).filter(a=>a.s).sort((a,b)=>b.s-a.s||a.j.name.localeCompare(b.j.name));
  const tag=(n,l,c)=>n?`<span class='chip' style='background:${c};padding:3px 9px;font-size:12px'>${l} (${n})</span>`:'';
  const qq=TF.q.trim(),cnt=f=>T.filter(t=>inF(t,f)).length;
  let body='';
  if(qq){const R=T.filter(t=>nums(t).some(n=>String(n).includes(qq)));
    body=`<div class='card'>${R.length?R.map(t=>`<div class='mut' style='font-size:12px;margin-top:8px'>${esc((J.find(x=>x.id===t.job)||{}).name||'Sin trabajo')} \u00b7 coincide: ${esc(nums(t).filter(n=>String(n).includes(qq)).join(', '))}</div>${row(t)}`).join(''):'<p class="mut">Sin resultados.</p>'}</div>`}
  else{
    const jt=j=>T.filter(t=>t.job===j.id);
    const jobs=J.filter(j=>TF.f==='nou'?!!j.nou:TF.f==='exp'?jt(j).some(t=>cls(t)==='exp'):(!jt(j).length||jt(j).some(t=>cls(t)!=='exp'))).sort((a,b)=>a.name.localeCompare(b.name));
    const cj=jobs.find(x=>x.id===TS.job),L=cj?T.filter(t=>t.job===cj.id&&inF(t,TF.f)).sort((a,b)=>(a.exp||'9').localeCompare(b.exp||'9')):[];
    body=`<div class='row' style='margin:12px 0'><select id='t_job' style='flex:1'><option value=''>Elige un trabajo</option>${jobs.map(j=>`<option value='${esc(j.id)}' ${j.id===TS.job?'selected':''}>${esc(j.name)} (${esc(j.state)})</option>`).join('')}</select><button id='tadd' class='p'>+ Tickets</button></div>
<a id='t_rev' target='_blank' rel='noopener' href='https://claude.ai/new?q=${encodeURIComponent(cj?('Usa el skill actualizar-tickets-811 en modo autom\u00e1tico para el trabajo '+cj.name+' (solo tickets incompletos).'):'Usa el skill actualizar-tickets-811 en modo autom\u00e1tico para todos mis trabajos (solo tickets incompletos).')}' style='display:block;text-align:center;text-decoration:none;margin-bottom:10px;padding:11px;border-radius:12px;background:var(--acc);color:#fff;font-weight:700'>Revisar Marcas</a>
${cj?`<button id='tnou' style='width:100%;margin-bottom:10px'>${cj.nou?'Quitar No Updates':'No Updates'}</button>`:''}
${cj?`<div class='card'>${L.length?L.map(row).join(''):'<p class="mut">Este trabajo no tiene tickets en este filtro.</p>'}</div>`:'<p class="mut">Elige un trabajo para ver sus tickets.</p>'}`}
  return `<h1>Tickets</h1>
<div class='card att'><b>Necesitan atenci\u00f3n${A.length?' ('+A.length+')':''}</b>${A.length?A.map(a=>`<div class='tk' data-tj='${esc(a.j.id)}'><div class='num' style='font-size:17px'>${esc(a.j.name)}</div><div class='mut'>${esc(a.j.state)}</div><div style='display:flex;gap:6px;flex-wrap:wrap;margin-top:6px'>${tag(a.e,'Hoy vence','#d62f27')}${tag(a.u,'Hoy Update','#e8680f')}${tag(a.w,'Hoy Work','#1f9d55')}</div></div>`).join(''):'<p class="mut">Hoy ning\u00fan trabajo vence ni tiene Update o Work.</p>'}</div>
<input id='t_q' inputmode='search' placeholder='Buscar ticket (n\u00famero completo o parte)' value='${esc(TF.q)}' style='width:100%;margin:12px 0 8px'>
<div style='display:grid;grid-template-columns:repeat(3,1fr);gap:6px'>${[['act','Activos'],['nou','No Updates'],['exp','Expirados']].map(([k,l])=>`<button data-tf='${k}' class='${TF.f===k&&!qq?'p':''}' style='padding:8px 2px;font-size:13px'>${l} (${cnt(k)})</button>`).join('')}</div>
${body}`}
function vAvisos(){return view==='alltk'?vAll():vAvisosOld()}
const dh=(l,c,v)=>`<div><div style='font-size:11px;font-weight:700;letter-spacing:.4px;color:${c}'>${l}</div><div style='font-size:14px'>${fd(v)}</div></div>`;
function row(t){return `<div class='tk' data-open='${esc(t.id)}'><div class='row'><span class='num' style='font-size:18px'>${esc(curN(t))}</span><span class='chip s-${t.status}' style='padding:4px 10px;font-size:12px'>${ST[t.status]}</span></div><div style='display:flex;gap:18px;margin-top:6px'>${dh('Work','var(--ok)',t.work)}${dh('Update','#e8680f',t.upd)}${dh('Exp','var(--bad)',t.exp)}</div></div>`}
const curN=t=>(t&&(t.u3||t.u2||t.u1||t.num))||'';
const nums=t=>[t.num,t.u1,t.u2,t.u3].filter(Boolean);
const TF={f:'act',q:''};
const inF=(t,f)=>f==='act'?cls(t)!=='exp':cls(t)===f;
const jc=j=>j.cat||'sin';
const cls=t=>{const d=dleft(t.exp);if(d!==null&&d<0)return 'exp';const j=J.find(x=>x.id===t.job);return j&&j.nou?'nou':'act'};
const sd=v=>v?v.slice(5,7)+'/'+v.slice(8,10):'\u2014';
async function saveJob(j,patch){const nj={...j,...patch};delete nj.id;const i=J.findIndex(x=>x.id===j.id);if(i>=0)J[i]={...nj,id:j.id};else J.push({...nj,id:j.id});render();if(db){try{await db.doc('jobs/'+j.id).set(nj)}catch{toast('No se pudo guardar el trabajo')}}}
function vTickets(){
  const note=db?'':' \u00b7 Sin conexi\u00f3n con la Base de Datos: los cambios no se guardan.';
  if(jsel){const j=J.find(x=>x.id===jsel);if(j){
    const L=T.filter(t=>t.job===j.id).sort((a,b)=>(a.exp||'9').localeCompare(b.exp||'9'));
    return `<button id='jback'>\u2190 Trabajos</button><h1>${esc(j.name)}</h1><p class='mut'>${esc(j.state)} \u00b7 ${L.length} ticket(s)${note}</p>
<button class='big p' id='add'>+ Agregar tickets</button>
<div class='card'><div class='row'><b>Plano del trabajo</b>${j.bg?`<span class='chip' style='background:var(--ok);padding:4px 10px;font-size:12px'>${MAPI} Cargado</span>`:`<span class='chip' style='background:var(--mut);padding:4px 10px;font-size:12px'>Sin plano</span>`}</div>${j.bg&&planSrc(j.bg)?`<img src='${planSrc(j.bg)}' alt='Plano' style='width:100%;max-height:150px;object-fit:cover;border-radius:12px;margin-top:10px;border:1px solid var(--line)'>`:''}<label class='lblbtn'>${j.bg?'Cambiar plano':'Subir plano'}<input type='file' id='m_file' data-pj='${esc(j.id)}' accept='image/*' hidden></label><p class='mut' style='margin:8px 0 0'>Todo se guarda solo en la Base de Datos (mira "Guardado" arriba).</p></div>
<div class='card'><b>Estado del trabajo</b><label class='chk'><input type='checkbox' id='c_proc' ${j.cat==='proc'?'checked':''}><span>En proceso</span></label><label class='chk'><input type='checkbox' id='c_fin' ${j.cat==='fin'?'checked':''}><span>Terminado</span></label><p class='mut' style='margin:6px 0 0'>Sin marcar = Sin empezar.</p></div>
<div class='card'>${L.length?L.map(row).join(''):'<p class="mut">A\u00fan no hay tickets en este trabajo.</p>'}</div>
<button id='jdel' style='width:100%;color:var(--bad)'>${delJ?'Toca otra vez para eliminar el trabajo':'Eliminar trabajo'}</button>`}}
  const att=[],orph=T.filter(t=>!J.some(j=>j.id===t.job));
  return `<h1>Trabajos</h1><p class='mut'>Toca un trabajo para ver sus tickets.${note}</p>
${att.length?`<div class='card att'><b>Necesitan atenci\u00f3n (${att.length})</b>${att.map(row).join('')}</div>`:''}
<button class='big p' id='njob'>+ Nuevo trabajo</button>
<div class='g2'><button data-jst='NC' class='${JF.st==='NC'?'p':''}'>Carolina del Norte</button><button data-jst='SC' class='${JF.st==='SC'?'p':''}'>Carolina del Sur</button></div>
<div style='display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:10px 0'>${[['todos','Todos'],['sin','Sin empezar'],['proc','En proceso'],['fin','Terminados']].map(([k,l])=>`<button data-jfs='${k}' class='${JF.s===k?'p':''}' style='padding:8px 2px;font-size:13px'>${l}</button>`).join('')}</div>
<div class='mut' style='display:flex;gap:14px;flex-wrap:wrap;font-size:12px;margin:-2px 0 6px'><span><span class='dot' style='background:#e6b800;display:inline-block;width:9px;height:9px'></span> Sin empezar</span><span><span class='dot' style='background:#1f9d55;display:inline-block;width:9px;height:9px'></span> En proceso</span><span><span class='dot' style='background:#d62f27;display:inline-block;width:9px;height:9px'></span> Terminado</span><span>${MAPI} Con plano</span></div>
<div class='card'>${J.filter(j=>j.state===JF.st&&(JF.s==='todos'||jc(j)===JF.s)).length?J.filter(j=>j.state===JF.st&&(JF.s==='todos'||jc(j)===JF.s)).map(j=>`<div class='tk' data-job='${esc(j.id)}'><div class='row'><div><div class='num'><span class='dot' style='background:${JD[jc(j)]};display:inline-block;margin-right:8px'></span>${esc(j.name)}${j.bg?` <span style='color:var(--acc2)' title='Tiene plano'>${MAPI}</span>`:''}</div><div class='mut'>${esc(j.state)} \u00b7 ${T.filter(t=>t.job===j.id).length} ticket(s)</div></div><span class='mut'>\u203a</span></div></div>`).join(''):(loaded||!db?'<p class="mut">A\u00fan no hay trabajos. Toca \u201c+ Nuevo trabajo\u201d.</p>':'<p class="mut">Cargando\u2026</p>')}</div>
${orph.length?`<div class='card'><b>Tickets sin trabajo (${orph.length})</b>${orph.map(row).join('')}</div>`:''}`}
const STC={sin_revisar:'#7b8794',esperando:'#e6a800',marcado:'#22a55b','3hour':'#e53935',problema:'#7c4dff'};
const MS={st:'NC',draw:false,pts:[],tid:'',bg:'',dark:true,cur:'',nm:false,nmv:'',rot:'0'};
const dpath=p=>p.map((q,i)=>(i?'L':'M')+q[0]+' '+q[1]).join(' ');
const P=t=>(t.pts||'').split(';').filter(Boolean).map(s=>s.split(',').map(Number));
window.__p=(window.__p||[]).concat('Pa3');