const TS={job:'',a:null};
const JD={sin:'#e6b800',proc:'#1f9d55',fin:'#d62f27'};
const SX={on:false,s:new Set(),job:'',ids:[],live:false,upm:false};
const PDFI="<svg viewBox='0 0 32 32' width='34' height='34' fill='none' aria-hidden='true'><path d='M8 2h11l7 7v19a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z' fill='#fff'/><path d='M19 2v5a2 2 0 0 0 2 2h5' fill='#ffd9d4'/><rect x='2.5' y='15' width='27' height='11' rx='2.5' fill='#8f1610'/><text x='16' y='23.6' text-anchor='middle' font-family='Arial,Helvetica,sans-serif' font-size='9.5' font-weight='900' letter-spacing='.3' fill='#fff'>PDF</text></svg>";
const SXI="<svg viewBox='0 0 24 24' width='16' height='16' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round' style='vertical-align:-3px'><rect x='3' y='3' width='18' height='18' rx='4'/><path d='m8 12 3 3 5-6'/></svg>";
const UPI="<svg viewBox='0 0 24 24' width='17' height='17' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round' style='vertical-align:-3px'><path d='M9 4H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h4'/><rect x='9' y='2' width='6' height='4' rx='1.5'/><path d='M15 4h2a2 2 0 0 1 2 2v3'/><path d='M13 21l1-3.5 6-6a1.8 1.8 0 0 1 2.5 2.5l-6 6z'/></svg>";
const CAI="<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round' style='width:17px;height:17px;flex:none'><rect x='3' y='5' width='18' height='16' rx='3'/><path d='M3 10h18M8 3v4M16 3v4'/></svg>";
const TRI="<svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round' style='width:17px;height:17px;flex:none;vertical-align:-3px'><path d='M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3'/></svg>";
const CPI="<svg viewBox='0 0 24 24' width='16' height='16' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round' style='width:16px;height:16px;flex:none;vertical-align:-3px'><rect x='9' y='9' width='12' height='12' rx='3'/><path d='M5 15V6a2 2 0 0 1 2-2h9'/></svg>";
const TKI={ok:`<svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4 10-10'/></svg>`,pdf:`<svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z'/><path d='M14 3v5h5M9 13h6M9 17h4'/></svg>`};
function pdfBtn(j){return `<button id='t_pdf' class='tkb br' data-pj='${esc(j.id)}' title='Ver los tickets en PDF' aria-label='Ver los tickets de ${esc(j.name)} en PDF'>${TKI.pdf}PDF</button>`}
function selBar(L,jid){
  if(SX.job!==jid){SX.job=jid;SX.on=false;SX.upm=false;SX.s.clear()}
  SX.live=true;SX.ids=L.map(t=>t.id);
  if(!L.length)return `<div class='row' style='margin:2px 0 8px;justify-content:flex-start'><button id='tadd' style='padding:10px 14px;font-size:14px;font-weight:800;border:0;color:#fff;background:linear-gradient(135deg,var(--acc2),var(--acc))'>+ Tickets</button></div>`;
  const n=L.filter(t=>SX.s.has(t.id)).length;
  if(SX.upm)return `<div style='position:sticky;top:60px;z-index:6;display:flex;gap:8px;align-items:center;padding:8px 10px;margin:4px 0;border-radius:12px;background:linear-gradient(135deg,#e8903a,#c9702a);color:#fff'><span style='flex:1;font-weight:700;font-size:14px'>${UPI} Toca el ticket que vas a actualizar</span><button id='upm_off' style='padding:8px 12px;font-size:13px'>Listo</button></div>`;
  if(!SX.on)return `<div class='row' style='margin:2px 0 8px;justify-content:flex-start;gap:8px;flex-wrap:nowrap'><button id='sx_upd' aria-label='Hacer update' title='Hacer update' style='padding:10px 14px;font-size:14px;font-weight:800;border:0;color:#fff;background:linear-gradient(135deg,#e8903a,#c9702a);box-shadow:0 5px 12px -5px rgba(201,112,42,.95)'>${UPI} Update</button><button id='tadd' style='padding:10px 14px;font-size:14px;font-weight:800;border:0;color:#fff;background:linear-gradient(135deg,var(--acc2),var(--acc))'>+ Tickets</button><button id='sx_on' style='padding:10px 12px;font-size:14px;margin-left:auto'>${SXI} Seleccionar</button></div>`;
  const B='white-space:nowrap;flex:none;display:inline-flex;align-items:center;justify-content:center;gap:4px;padding:9px 8px;font-size:12.5px;';
  return `<div style='position:sticky;top:60px;z-index:6;display:flex;gap:6px;align-items:center;padding:8px 0;background:var(--bg)'><button id='sx_all' style='${B}'>${n===L.length?'Nada':'Todos'}</button><button id='sx_copy' class='p' style='${B}flex:1;min-width:0;${n?'':'opacity:.5'}'>${CPI} Copiar${n?' ('+n+')':''}</button><button id='sx_upd' aria-label='Hacer update' title='Hacer update' style='${B}font-weight:800;border:0;color:#fff;background:linear-gradient(135deg,#e8903a,#c9702a)'>${UPI} Update</button><button id='sx_dt' aria-label='Editar fechas en grupo' title='Editar fechas' style='${B}padding:9px 10px;${n?'':'opacity:.5'}'>${CAI}</button><button id='sx_del' aria-label='Eliminar seleccionados' title='Eliminar' style='${B}padding:9px 10px;color:var(--bad);border-color:color-mix(in srgb,var(--bad) 45%,var(--line));${n?'':'opacity:.5'}'>${TRI}</button><button id='sx_off' aria-label='Cancelar selección' title='Cancelar' style='${B}padding:9px 11px'><svg viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.6' stroke-linecap='round' style='width:15px;height:15px'><path d='M6 6l12 12M18 6L6 18'/></svg></button></div>`}
function sxFechasOpen(L){if(!(cap('tickets','e')||cap('alltk','e')))return toast('No tienes permiso para editar tickets');const old=document.getElementById('sxf');if(old)old.remove();const v=document.createElement('div');v.id='sxf';v.className='sheet';v.style.zIndex=75;document.body.appendChild(v);const n=L.length,D=updDates();
  v.innerHTML=`<div><div class='row'><b style='font-size:20px'>${CAI} Fechas de ${n} ticket${n===1?'':'s'}</b><button id='sxf_x'>Cerrar</button></div><p class='mut' style='margin:6px 0'>Pon solo las fechas que quieres cambiar; las que dejes vacías no se tocan.</p><div class='card'><div class='lbl'><span style='color:var(--ok);font-weight:700'>Work date</span><input type='date' id='sxf_w' value='${esc(D.w||'')}'></div><div class='lbl'><span style='color:#e8680f;font-weight:700'>Update</span><input type='date' id='sxf_u' value='${esc(D.u||'')}'></div><div class='lbl'><span style='color:var(--bad);font-weight:700'>Expiración</span><input type='date' id='sxf_e' value='${esc(D.e||'')}'></div></div><p class='mut' id='sxf_m' style='margin:8px 2px;min-height:18px'></p><button id='sxf_ok' class='big p'>Aplicar a ${n} ticket${n===1?'':'s'}</button></div>`;
  v.querySelector('#sxf_x').onclick=()=>{if(!v.dataset.busy)v.remove()};const ok=v.querySelector('#sxf_ok');ok.addEventListener('pointerdown',e=>e.preventDefault());
  ok.onclick=async()=>{if(v.dataset.busy)return;const w=v.querySelector('#sxf_w').value,u=v.querySelector('#sxf_u').value,x=v.querySelector('#sxf_e').value,m=t=>{v.querySelector('#sxf_m').textContent=t};
    if(!w&&!u&&!x)return m('Pon al menos una fecha.');if(typeof noEdit==='function'&&noEdit())return toast(OFFMSG);
    v.dataset.busy='1';ok.disabled=true;ok.textContent='Guardando '+n+' ticket'+(n===1?'':'s')+'...';const patch={};if(w)patch.work=w;if(u)patch.upd=u;if(x)patch.exp=x;setLD({w,u,e:x});const ids=new Set(L.map(t=>t.id)),bak=T.filter(t=>ids.has(t.id)).map(t=>({...t})),now=new Date().toISOString(),lg='Fechas en grupo';
    T=T.map(t=>ids.has(t.id)?{...t,...patch,log:[...(t.log||[]),{t:now,s:'fechas',n:lg}].slice(-30)}:t);
    try{if(db)await db.setMany('tickets',T.filter(t=>ids.has(t.id)).map(t=>{const o={...t};delete o.id;return [t.id,o]}))}
    catch(e){const bm=new Map(bak.map(t=>[t.id,t]));T=T.map(t=>bm.get(t.id)||t);delete v.dataset.busy;ok.disabled=false;ok.textContent='Aplicar a '+n+' ticket'+(n===1?'':'s');render();return m('No se pudo guardar. Intenta de nuevo.')}
    v.remove();SX.s.clear();SX.on=false;render();toast('Fechas actualizadas en '+n+' ticket'+(n===1?'':'s'))}}
function sxDelOpen(L){if(!(cap('tickets','b')||cap('alltk','b')))return toast('No tienes permiso para borrar tickets');const old=document.getElementById('sxd');if(old)old.remove();const v=document.createElement('div');v.id='sxd';v.className='sheet';v.style.zIndex=75;v.style.alignItems='center';document.body.appendChild(v);const n=L.length;
  v.innerHTML=`<div style='max-width:420px;border-radius:22px;max-height:88%'><div class='row'><b style='font-size:19px;color:var(--bad)'>${TRI} Eliminar ${n} ticket${n===1?'':'s'}</b></div><p style='margin:10px 0 6px'>Se borran de la base de datos y <b>no se pueden recuperar</b>:</p><div class='card' style='max-height:170px;overflow:auto;margin:6px 0 12px'>${L.map(t=>`<div style='padding:3px 0;font-weight:700'>${esc(curN(t))}</div>`).join('')}</div><div style='display:flex;gap:8px'><button id='sxd_c' style='flex:1;padding:12px'>Cancelar</button><button id='sxd_ok' style='flex:1;padding:12px;font-weight:800;border:0;color:#fff;background:linear-gradient(135deg,#e0443a,#b3261e);display:inline-flex;align-items:center;justify-content:center;gap:6px'>${TRI} Eliminar</button></div></div>`;
  v.querySelector('#sxd_c').onclick=()=>{if(!v.dataset.busy)v.remove()};
  v.querySelector('#sxd_ok').onclick=async()=>{if(v.dataset.busy)return;if(typeof noEdit==='function'&&noEdit())return toast(OFFMSG);v.dataset.busy='1';const b=v.querySelector('#sxd_ok');b.disabled=true;v.querySelector('#sxd_c').disabled=true;let k=0,bad=0;
    b.innerHTML=`Eliminando ${n} ticket${n===1?'':'s'}...`;try{if(db)await db.delMany('tickets',L.map(t=>t.id));const ids=new Set(L.map(t=>t.id));T=T.filter(x=>!ids.has(x.id));k=n}catch(e){bad=n}
    v.remove();SX.s.clear();SX.on=false;render();toast(bad?`Eliminados ${k}; ${bad} no se pudieron borrar`:`${k} ticket${k===1?'':'s'} eliminado${k===1?'':'s'}`)}}
function selTickets(){return SX.ids.map(id=>T.find(t=>t.id===id)).filter(t=>t&&SX.s.has(t.id))}
function copyTxt(txt){
  const fb=()=>new Promise((ok,no)=>{try{const a=document.createElement('textarea');a.value=txt;a.setAttribute('readonly','');a.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(a);a.select();a.setSelectionRange(0,99999);const r=document.execCommand('copy');a.remove();r?ok():no()}catch(e){no(e)}});
  try{if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(txt).catch(fb)}catch(e){}
  return fb()}
function pdfRows(L){return L.map(t=>({n:curN(t),st:ST[t.status]||'',sc:t.status,w:t.work,u:t.upd,x:t.exp})).filter(r=>r.n)}
function pdfBuild(title,rows){
  const W=612,H=792,M=54,rh=26,TW=W-2*M;
  const cx=[0,390,150,230,310];
  const enc=s=>String(s).replace(/[^\x20-\xff]/g,'-').replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)');
  const sw=(s,z)=>s.length*z*.56;
  const pf=v=>v?v.slice(5,7)+'/'+v.slice(8,10)+'/'+v.slice(2,4):'-';
  const col={marcado:'0.07 0.52 0.27',esperando:'0.78 0.5 0.02',problema:'0.84 0.18 0.15','3hour':'0.9 0.4 0.05',sin_revisar:'0.45 0.4 0.36'};
  const lines=[];let cur='';title.split(' ').forEach(w=>{const t=cur?cur+' '+w:w;if(cur&&sw(t,22)>TW){lines.push(cur);cur=w}else cur=t});if(cur)lines.push(cur);
  const y1=H-M-26*lines.length-14-34;
  const r1=Math.max(1,Math.floor((y1-60)/rh)-1),r2=Math.floor((H-M-60)/rh)-1;
  const pg=[];let i=0;const cnt=rows.length;
  const first=rows.slice(0,r1);pg.push({y:y1,items:first});i=first.length;
  while(i<cnt){const it=rows.slice(i,i+r2);pg.push({y:H-M-6,items:it});i+=it.length}
  const N=pg.length,objs=[];
  const add=s=>{objs.push(s);return objs.length};
  add('<< /Type /Catalog /Pages 2 0 R >>');add('');add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  const kids=[];
  pg.forEach((p,k)=>{
    let c='';
    if(k===0){
      c+='0.91 0.41 0.06 rg 0 '+(H-8)+' '+W+' 8 re f\n';
      let y=H-M-14;
      lines.forEach(l=>{c+='BT /F2 22 Tf 0.17 0.11 0.07 rg '+M+' '+y+' Td ('+enc(l)+') Tj ET\n';y-=26});
      c+='BT /F1 12 Tf 0.49 0.42 0.36 rg '+M+' '+(y-2)+' Td ('+enc(cnt+(cnt===1?' ticket':' tickets'))+') Tj ET\n';
    }
    c+='0.263 0.165 0.106 rg '+M+' '+(p.y-7)+' '+TW+' '+rh+' re f\n';
    [['Ticket',0],['Estado',1],['Work',2],['Update',3],['Exp',4]].forEach(h=>{c+='BT /F2 10 Tf 1 1 1 rg '+(M+cx[h[1]]+8)+' '+(p.y+1)+' Td ('+h[0]+') Tj ET\n'});
    p.items.forEach((r,q)=>{
      const y=p.y-(q+1)*rh;
      if(q%2===0)c+='0.985 0.955 0.93 rg '+M+' '+(y-7)+' '+TW+' '+rh+' re f\n';
      c+='0.93 0.87 0.82 RG 0.5 w '+M+' '+(y-7)+' m '+(M+TW)+' '+(y-7)+' l S\n';
      c+='BT /F2 16 Tf 0.17 0.11 0.07 rg '+(M+8)+' '+(y)+' Td ('+enc(r.n)+') Tj ET\n';
      c+='BT /F2 11 Tf '+(col[r.sc]||col.sin_revisar)+' rg '+(M+cx[1]+8)+' '+y+' Td ('+enc(r.st)+') Tj ET\n';
      [[2,r.w],[3,r.u],[4,r.x]].forEach(d=>{c+='BT /F1 11 Tf 0.17 0.11 0.07 rg '+(M+cx[d[0]]+8)+' '+y+' Td ('+enc(pf(d[1]))+') Tj ET\n'});
    });
    c+='BT /F1 9 Tf 0.6 0.55 0.5 rg '+(W/2-34)+' 30 Td ('+enc('P\xe1gina '+(k+1)+' de '+N)+') Tj ET\n';
    const co=add('<< /Length '+c.length+' >>\nstream\n'+c+'endstream');
    kids.push(add('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+W+' '+H+'] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents '+co+' 0 R >>')+' 0 R');
  });
  objs[1]='<< /Type /Pages /Count '+N+' /Kids ['+kids.join(' ')+'] >>';
  let out='%PDF-1.4\n';const off=[];
  objs.forEach((o,k)=>{off.push(out.length);out+=(k+1)+' 0 obj\n'+o+'\nendobj\n'});
  const xr=out.length;
  out+='xref\n0 '+(objs.length+1)+'\n0000000000 65535 f \n'+off.map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+(objs.length+1)+' /Root 1 0 R >>\nstartxref\n'+xr+'\n%%EOF';
  const u=new Uint8Array(out.length);for(let k=0;k<out.length;k++)u[k]=out.charCodeAt(k)&255;
  return u}
const WAI="<svg viewBox='0 0 32 32' width='38' height='38' fill='#fff'><path d='M16 3.2A12.7 12.7 0 0 0 5 22.3L3.3 28.8l6.7-1.7A12.7 12.7 0 1 0 16 3.2zm0 2.3a10.4 10.4 0 1 1-5.4 19.3l-.4-.2-4 1 1.1-3.9-.3-.4A10.4 10.4 0 0 1 16 5.5zm-4.3 5.2c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.4 3.6 1.5 3.8c.2.3 2.7 4.2 6.600 5.700 3.200 1.200 3.900 1 4.600.9.700-.1 2.300-.9 2.600-1.800.3-.9.3-1.600.2-1.800-.1-.2-.4-.3-.8-.5s-2.300-1.100-2.600-1.300c-.4-.1-.6-.2-.9.200-.3.400-1 1.300-1.200 1.500-.2.300-.4.300-.8.100-.4-.2-1.600-.6-3.100-1.900-1.100-1-1.900-2.300-2.100-2.700-.2-.4 0-.6.200-.8l.6-.7c.2-.2.200-.4.400-.6.100-.3.100-.5 0-.7l-1.200-2.900c-.3-.7-.6-.6-.9-.6z'/></svg>";
const MLI="<svg viewBox='0 0 24 24' width='34' height='34' fill='none' stroke='#fff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><rect x='3' y='5' width='18' height='14' rx='3'/><path d='m4 8 8 6 8-6'/></svg>";
const DLI="<svg viewBox='0 0 24 24' width='34' height='34' fill='none' stroke='#fff' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 4v11m-5-4 5 5 5-5M5 20h14'/></svg>";
const SHQ=new Map();let shid=0;
window.addEventListener('message',e=>{const d=e.data;if(!d||(d.v811!=='share_r'&&d.v811!=='share_ack')||(typeof W!=='undefined'&&W&&e.origin!==W))return;const q=SHQ.get(d.id);if(!q)return;if(d.v811==='share_ack'){clearTimeout(q.t);q.t=setTimeout(()=>{if(SHQ.delete(d.id))q.res('fail')},180000);return}clearTimeout(q.t);SHQ.delete(d.id);q.res(d.ok?'ok':d.cancel?'cancel':'fail')});
async function shareFile(blob,fname){
  try{const f=new File([blob],fname,{type:'application/pdf'});
    if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return 'ok'}catch(e){if(e&&e.name==='AbortError')return 'cancel'}}
  }catch(e){}
  if(typeof W!=='undefined'&&W&&!(typeof REPLAY!=='undefined'&&REPLAY)){
    const buf=await blob.arrayBuffer();
    return new Promise(res=>{const id=++shid,e={res,t:setTimeout(()=>{if(SHQ.delete(id))res('fail')},2500)};SHQ.set(id,e);try{window.top.postMessage({v811:'share',id,name:fname,buf},W)}catch(x){clearTimeout(e.t);SHQ.delete(id);res('fail')}})}
  return 'fail'}
function pdfView(j){
  const L=T.filter(t=>t.job===j.id).sort((a,b)=>(a.exp||'9').localeCompare(b.exp||'9'));
  const rows=pdfRows(L);
  if(!rows.length)return toast('Este trabajo no tiene tickets');
  const title='Tickets Trabajo '+j.name;
  const fname=title.replace(/[\\/:*?"<>|]/g,'')+'.pdf';
  const blob=new Blob([pdfBuild(title,rows)],{type:'application/pdf'});
  const url=URL.createObjectURL(blob);
  const old=document.getElementById('pdfv');if(old)old.remove();
  const v=document.createElement('div');v.id='pdfv';
  v.style.cssText='position:fixed;inset:0;z-index:40;background:rgba(10,5,2,.72);backdrop-filter:blur(3px);display:flex;flex-direction:column;animation:fin .2s ease';
  const stc={marcado:'#12853f',esperando:'#c27f05',problema:'#d62f27','3hour':'#e6670d',sin_revisar:'#7d6b5b'};
  const tdp='padding:9px 3px;border-bottom:1px solid #f0e6dc';
  const ib='width:68px;height:68px;padding:0;border:0;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,.25)';
  v.innerHTML=`<div style='display:flex;gap:8px;align-items:center;padding:12px 14px;padding-top:calc(12px + env(safe-area-inset-top,0px))'><button id='pv_x' style='padding:10px 14px'>✕ Cerrar</button><span style='flex:1'></span><button id='pv_sh' class='p' style='padding:10px 16px'>Compartir</button></div>
<div style='flex:1;overflow:auto;padding:4px 6px calc(24px + env(safe-area-inset-bottom,0px))'><div style='width:100%;max-width:720px;margin:0 auto;background:#fff;color:#2b1d12;border-radius:6px;box-shadow:0 10px 40px rgba(0,0,0,.45);overflow:hidden'><div style='height:8px;background:linear-gradient(90deg,#e8680f,#f0913a)'></div><div style='padding:22px 6px 26px'><div style='font-size:24px;font-weight:800;line-height:1.2;letter-spacing:-.3px;padding:0 6px'>${esc(title)}</div><div style='color:#7d6b5b;font-size:14px;margin:6px 6px 14px'>${rows.length} ticket${rows.length===1?'':'s'}</div><table style='width:100%;table-layout:fixed;border-collapse:collapse;font-variant-numeric:tabular-nums'><thead><tr style='background:#432a1b;color:#fff;font-size:12px;text-align:left'><th style='padding:9px 4px 9px 8px;width:29%'>Ticket</th><th style='padding:9px 3px;width:16%'>Work</th><th style='padding:9px 3px;width:16%'>Update</th><th style='padding:9px 3px;width:16%'>Exp</th><th style='padding:9px 3px;width:23%'>Estado</th></tr></thead><tbody>${rows.map((r,q)=>`<tr style='${q%2?'':'background:#fcf6f1'}'><td style='${tdp};padding-left:8px;font-size:13.5px;font-weight:800;white-space:nowrap'>${esc(r.n)}</td><td style='${tdp};font-size:12px'>${fd(r.w)}</td><td style='${tdp};font-size:12px'>${fd(r.u)}</td><td style='${tdp};font-size:12px'>${fd(r.x)}</td><td style='${tdp};font-size:12px;font-weight:700;color:${stc[r.sc]||stc.sin_revisar}'>${esc(r.st)}</td></tr>`).join('')}</tbody></table></div></div></div>
<div id='pv_menu' style='display:none;position:absolute;inset:0;background:rgba(10,5,2,.55);align-items:flex-end;justify-content:center'><div style='width:100%;max-width:520px;background:#fff;border-radius:22px 22px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom,0px));color:#2b1d12'><div style='font-size:13px;color:#7d6b5b;margin:0 2px 14px;text-align:center'>Se guardará el PDF con su nombre. Adjúntalo en la app:</div><div style='display:flex;gap:22px;justify-content:center;margin-bottom:12px'><button id='pv_wa' aria-label='WhatsApp' style='${ib};background:#1faa59'>${WAI}</button><button id='pv_ml' aria-label='Correo' style='${ib};background:#3b6fd4'>${MLI}</button><button id='pv_dl' aria-label='Descargar PDF' style='${ib};background:#d62f27'>${DLI}</button></div><button id='pv_mx' style='width:100%;padding:12px;font-size:15px'>Cancelar</button></div></div>`;
  document.body.appendChild(v);
  const close=()=>{v.remove();setTimeout(()=>URL.revokeObjectURL(url),500)};
  const mn=v.querySelector('#pv_menu');
  v.querySelector('#pv_x').onclick=close;
  const save=()=>{const a=document.createElement('a');a.href=url;a.download=fname;document.body.appendChild(a);a.click();a.remove()};
  v.querySelector('#pv_sh').onclick=async()=>{const r=await shareFile(blob,fname);if(r==='fail')mn.style.display='flex'};
  v.querySelector('#pv_dl').onclick=()=>{save();mn.style.display='none';toast('PDF guardado: '+fname)};
  v.querySelector('#pv_wa').onclick=()=>{save();mn.style.display='none';toast('PDF guardado. Adjúntalo en WhatsApp');setTimeout(()=>{try{window.open('https://wa.me/?text='+encodeURIComponent(title),'_blank')}catch(e){}},700)};
  v.querySelector('#pv_ml').onclick=()=>{save();mn.style.display='none';toast('PDF guardado. Adjúntalo en el correo');setTimeout(()=>{try{window.open('mailto:?subject='+encodeURIComponent(title),'_top')}catch(e){}},700)};
}
/* mantener presionado un ticket = entrar a seleccionar */
(function(){let tm=null,x0=0,y0=0;window.__sxLp=0;
  document.addEventListener('pointerdown',e=>{const r=e.target.closest&&e.target.closest('.jd-tk .tk[data-open]');if(!r||SX.on||SX.upm||!SX.live)return;x0=e.clientX;y0=e.clientY;clearTimeout(tm);const id=r.dataset.open;
    tm=setTimeout(()=>{tm=null;window.__sxLp=Date.now();SX.on=true;SX.s.add(id);try{navigator.vibrate&&navigator.vibrate(18)}catch(x){}render()},550)},true);
  document.addEventListener('pointermove',e=>{if(tm&&(Math.abs(e.clientX-x0)>10||Math.abs(e.clientY-y0)>10)){clearTimeout(tm);tm=null}},true);
  ['pointerup','pointercancel'].forEach(v=>document.addEventListener(v,()=>{clearTimeout(tm);tm=null},true));
  document.addEventListener('click',e=>{if(Date.now()-window.__sxLp<900){e.preventDefault();e.stopImmediatePropagation()}},true);
  document.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest('.jd-tk .tk'))e.preventDefault()},true)})();
const slotOf=t=>!t.u1?'u1':!t.u2?'u2':!t.u3?'u3':'';
const verOf=t=>t&&(t.u3?'V-4':t.u2?'V-3':t.u1?'V-2':'');
function updRank(t){const u=t.upd||'';return u?[0,u]:[1,'']}
function updSort(a,b){const x=updRank(a),y=updRank(b);return x[0]-y[0]||x[1].localeCompare(y[1])}
function setLD(p){try{const D=updDates();if(p.w)D.w=p.w;if(p.u)D.u=p.u;if(p.e)D.e=p.e;localStorage.setItem('vma_upd_dates',JSON.stringify(D))}catch(e){}}
function updDates(){let D={};try{D=JSON.parse(localStorage.getItem('vma_upd_dates')||'{}')||{}}catch(e){}
  if(!D.w||!D.u||!D.e){let b=null,bt='';for(const t of (typeof T!=='undefined'?T:[])){if(!t.work&&!t.upd&&!t.exp)continue;const lt=(t.log||[]).reduce((m,l)=>l.t&&l.t>m?l.t:m,'');if(!b||lt>bt){b=t;bt=lt}}
    if(b){D={w:D.w||b.work||'',u:D.u||b.upd||'',e:D.e||b.exp||''}}}
  return D}
try{if(typeof save==='function'&&!save.__ld){const _sv=save;save=async function(t,patch){if(patch&&(patch.work||patch.upd||patch.exp))setLD({w:patch.work,u:patch.upd,e:patch.exp});return _sv.apply(this,arguments)};save.__ld=1}}catch(e){}
function sxUpdOpen(t0){if(!(cap('tickets','e')||cap('alltk','e')))return toast('No tienes permiso para editar tickets');const old=document.getElementById('sxu');if(old)old.remove();const v=document.createElement('div');v.id='sxu';v.className='sheet';v.style.zIndex=70;document.body.appendChild(v);
  const tg=t=>{const vn=verOf(t);return vn?`<span class='vtag' style='position:static'>${vn}</span>`:''};
  const form=t0=>{const sl=slotOf(t0),D=updDates();
    v.innerHTML=`<div><div class='row'><b style='font-size:20px'>${UPI} Hacer Update</b><button id='sxu_b'>Cerrar</button></div>
<div style='display:flex;align-items:center;gap:8px;margin:10px 0'><div class='card' style='margin:0;padding:7px 12px;flex:0 1 auto;min-width:0'><div style='display:flex;align-items:center;gap:8px'><b style='font-size:18px'>${esc(curN(t0))}</b>${tg(t0)}</div><div class='mut' style='font-size:12px;margin-top:1px'>Ticket Actual</div></div><button id='sxu_cp' type='button' title='Copiar ticket' aria-label='Copiar ticket' style='display:inline-flex;align-items:center;gap:6px;padding:8px 12px;font-size:13px;font-weight:700;white-space:nowrap;border-radius:12px'>${CPI}Copiar</button></div>
<div class='card'><div class='lbl' style='display:flex;align-items:center;gap:6px'>Update ${sl[1]} <span class='vtag' style='position:static'>V-${+sl[1]+1}</span><span class='mut' style='font-weight:400'>· número nuevo (opcional)</span></div><input id='sxu_n' style='width:100%;box-sizing:border-box;margin-top:4px' inputmode='numeric' placeholder='Número del nuevo ticket'></div>
<div class='card' style='margin-top:10px'><b>Fechas</b><div class='lbl'><span style='color:var(--ok);font-weight:700'>Work date</span><input type='date' id='sxu_w' value='${esc(D.w||'')}'></div><div class='lbl'><span style='color:#e8680f;font-weight:700'>Update</span><input type='date' id='sxu_u' value='${esc(D.u||'')}'></div><div class='lbl'><span style='color:var(--bad);font-weight:700'>Expiración</span><input type='date' id='sxu_e' value='${esc(D.e||'')}'></div><p class='mut' style='margin:6px 0 0;font-size:12px'>Las fechas quedan guardadas para el próximo ticket.</p></div>
<p class='mut' id='sxu_m' style='margin:8px 2px;min-height:18px'></p><button id='sxu_ok' class='big p'>Hacer Update</button></div>`;
    const msg=t=>{v.querySelector('#sxu_m').textContent=t||''},ds=()=>{try{localStorage.setItem('vma_upd_dates',JSON.stringify({w:v.querySelector('#sxu_w').value,u:v.querySelector('#sxu_u').value,e:v.querySelector('#sxu_e').value}))}catch(e){}};
    v.querySelectorAll('input[type=date]').forEach(i=>i.addEventListener('change',ds));
    const cpb=v.querySelector('#sxu_cp');cpb.addEventListener('pointerdown',e=>e.preventDefault());cpb.addEventListener('click',async e=>{e.preventDefault();e.stopPropagation();const h=cpb.innerHTML;try{await copyTxt(String(curN(t0)));cpb.innerHTML=CPI+'Copiado';toast('Ticket copiado')}catch(x){toast('No se pudo copiar')}setTimeout(()=>{cpb.innerHTML=h},1400)});
    v.querySelector('#sxu_b').onclick=()=>{if(!v.dataset.busy)v.remove()};
    const go=()=>{if(v.dataset.busy)return;const w=v.querySelector('#sxu_w').value,u=v.querySelector('#sxu_u').value,x=v.querySelector('#sxu_e').value,n=(v.querySelector('#sxu_n').value||'').replace(/\D/g,'');
      if(!w||!u||!x)return msg('Pon las 3 fechas: Work, Update y Expiración.');
      if(n&&T.some(z=>[z.num,z.u1,z.u2,z.u3].includes(n)))return msg('El número '+n+' ya existe en otro ticket.');
      if(typeof noEdit==='function'&&noEdit())return toast(OFFMSG);
      ds();v.dataset.busy='1';v.remove();
      const cur=T.find(z=>z.id===t0.id)||t0,jj=J.find(z=>z.id===t0.job);
      setLD({w,u,e:x});const p1=n?save(cur,{work:w,upd:u,exp:x,[sl]:n},'número',sl.toUpperCase()+': '+n):save(cur,{work:w,upd:u,exp:x},'fechas','Fechas actualizadas'),p2=jj?saveJob(jj,{last:{...(jj.last||{}),work:w,upd:u,exp:x}}):null;
      toast(n?'Update hecho · '+n:'Fechas actualizadas');Promise.all([p1,p2]).catch(()=>toast('No se pudo guardar'))},ok=v.querySelector('#sxu_ok');
    ok.addEventListener('pointerdown',e=>e.preventDefault());ok.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();go()})};
  form(t0)}
document.addEventListener('click',e=>{
  const g=s=>e.target&&e.target.closest?e.target.closest(s):null;let el;
  if(g('#sx_upd')){e.stopPropagation();SX.on=false;SX.s.clear();SX.upm=true;return render()}
  if(g('#upm_off')){e.stopPropagation();SX.upm=false;return render()}
  if(SX.upm&&SX.live&&(el=g('.tk[data-open]'))){e.stopPropagation();e.preventDefault();const t=T.find(z=>z.id===el.dataset.open);if(!t)return;if(!slotOf(t))return toast('Este ticket ya tiene los 3 updates');return sxUpdOpen(t)}
  if(el=g('.sxr')){e.preventDefault();e.stopPropagation();const id=el.dataset.open;if(SX.s.has(id))SX.s.delete(id);else SX.s.add(id);return render()}
  if(g('#sx_on')){e.stopPropagation();SX.on=true;return render()}
  if(g('#sx_off')){e.stopPropagation();SX.on=false;SX.s.clear();return render()}
  if(g('#sx_all')){e.stopPropagation();const all=SX.ids.every(id=>SX.s.has(id));if(all)SX.s.clear();else SX.ids.forEach(id=>SX.s.add(id));return render()}
  if(g('#t_kb')){e.preventDefault();TF.kb=!TF.kb;const i=document.getElementById('t_q');if(i){i.inputMode=TF.kb?'text':'numeric';g('#t_kb').textContent=TF.kb?'123':'Aa';i.blur();setTimeout(()=>i.focus(),60)}return}
  if(g('#sx_dt')){e.stopPropagation();const L=selTickets();if(!L.length)return toast('Selecciona al menos un ticket');return sxFechasOpen(L)}
  if(g('#sx_del')){e.stopPropagation();const L=selTickets();if(!L.length)return toast('Selecciona al menos un ticket');return sxDelOpen(L)}
  if(g('#sx_copy')){e.stopPropagation();const L=selTickets();if(!L.length)return toast('Selecciona al menos un ticket');const txt=L.map(curN).filter(Boolean).join('\n'),n=L.length;
    copyTxt(txt).then(()=>toast('Copiados '+n+(n===1?' ticket':' tickets')),()=>toast('No se pudo copiar'));return}
  if(el=g('#t_pdf')){e.stopPropagation();const j=J.find(x=>x.id===el.dataset.pj);if(j)pdfView(j);return}
},true);

const MAPI="<svg viewBox='0 0 24 24' width='16' height='16' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' style='vertical-align:-3px'><path d='M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14'/></svg>";
function vAll(){
  SX.live=false;const td=today();
  const A=J.map(j=>{const L=T.filter(t=>t.job===j.id&&cls(t)!=='exp');const e=L.filter(t=>t.exp===td).length,u=j.nou?0:L.filter(t=>t.upd===td).length,w=L.filter(t=>t.work===td).length;return{j,e,u,w,s:e?3:u?2:w?1:0}}).filter(a=>a.s).sort((a,b)=>b.s-a.s||a.j.name.localeCompare(b.j.name));
  const tag=(n,l,c)=>n?`<span class='chip' style='background:${c};padding:3px 9px;font-size:12px'>${l} (${n})</span>`:'';
  const qq=TF.q.trim(),cnt=f=>T.filter(t=>inF(t,f)).length;
  let body='';
  {
    const jt=j=>T.filter(t=>t.job===j.id);
    const jobs=J.filter(inCo).filter(j=>TF.f==='nou'?!!j.nou:TF.f==='3h'?jt(j).some(h3):TF.f==='exp'?jt(j).some(t=>cls(t)==='exp'):(!jt(j).length||jt(j).some(t=>cls(t)!=='exp'))).sort((a,b)=>a.name.localeCompare(b.name));
    const cj=jobs.find(x=>x.id===TS.job),L=cj?T.filter(t=>t.job===cj.id&&inF(t,TF.f)&&(!TF.day||t[TF.day]===td)).sort(updSort):[];
    const allL=jobs.map(j=>({j,L:T.filter(t=>t.job===j.id&&inF(t,TF.f)).sort(updSort)})).filter(x=>x.L.length).sort((p,q)=>updSort(p.L[0],q.L[0])||p.j.name.localeCompare(q.j.name));
    body=`${cj?`<div class='tkbar nt'><a id='t_rev' class='tkb p' target='_blank' rel='noopener' href='https://claude.ai/new?q=${encodeURIComponent('Usa el skill revisar-respuestas-y-telefonos-811 en modo automático para el trabajo '+cj.name+' (solo tickets incompletos). Si este trabajo aún no tiene teléfonos de los miembros, cópialos también (paso 8).')}'>Revisar marcas</a><button id='tnou' class='tkb'>${cj.nou?'Quitar No Updates':'No Updates'}</button>${pdfBtn(cj)}</div>`:''}
${cj&&TF.day?`<div class='mut' style='display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12.5px;margin:6px 0'><span>Solo tickets que hoy ${TF.day==='exp'?'vencen':TF.day==='work'?'tienen Work':'tienen Update'}</span><button type='button' id='t_dayx' style='padding:5px 10px;font-size:12.5px;border-radius:10px'>Ver todos</button></div>`:''}
${cj?'':`<div class='row' style='margin:2px 0 8px;justify-content:flex-start'><button id='tnew' style='padding:10px 14px;font-size:14px;font-weight:800;border:0;color:#fff;background:linear-gradient(135deg,var(--acc2),var(--acc))'>+ Nuevo ticket</button></div>`}${cj?`<div class='card tkc'><div class='tkc-h'><span>${esc(cj.name)}</span><span class='tkc-n'>${L.length}</span></div><div class='tkc-b'>${selBar(L,cj.id)}${L.length?L.map(row).join(''):'<p class="mut">Este trabajo no tiene tickets en este filtro.</p>'}</div></div>`:(allL.length?allL.map(x=>`<div class='jh'><b>${esc(x.j.name)}</b><span>${x.L.length}</span></div><div class='card'>${x.L.map(row).join('')}</div>`).join(''):'<p class="mut">No hay tickets en este filtro.</p>')}`}
  return `${mkHead()}
${mkBanner()}<div class='card att${A.length?'':' att0'}'>${A.length?`<b>Necesitan atención (${A.length})</b>`:`<span class='att0t'>✓ Hoy nada vence ni tiene Update o Work</span>`}${A.length?`<div class='at-wrap'>${[['u','upd','Update hoy','#e8680f'],['w','work','Work hoy','#1f9d55'],['e','exp','Expiración hoy','#d62f27']].map(([f,k,lb,c])=>{const L2=A.filter(a=>a[f]);return L2.length?`<div class='at-row'><span class='at-l' style='color:${c};border-color:${c}'>${lb}</span>${L2.map(a=>`<button type='button' class='at-j' data-att='${esc(a.j.id)}|${k}' title='${esc(a.j.name+' · '+a.j.state+(jco(a.j)?' · '+jco(a.j):''))}'><span class='at-n'>${esc(a.j.name)}</span><b class='at-b' style='background:${c}'>${a[f]}</b></button>`).join('')}</div>`:''}).join('')}</div>`:''}</div>
<div style='position:relative;margin:12px 0 8px'><input id='t_q' inputmode='${TF.kb?'text':'numeric'}' enterkeyhint='search' autocomplete='off' placeholder='Buscar: número, descripción, nota, fecha...' value='${esc(TF.q)}' style='width:100%;box-sizing:border-box;padding-right:98px'><button id='t_paste' type='button' title='Pegar' aria-label='Pegar' style='position:absolute;right:52px;top:50%;transform:translateY(-50%);padding:6px 9px;border-radius:10px;display:flex;align-items:center'><svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><rect x='8' y='3' width='8' height='4' rx='1'/><path d='M16 5h2a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2'/></svg></button><button id='t_kb' type='button' title='Cambiar teclado' aria-label='Cambiar teclado' style='position:absolute;right:6px;top:50%;transform:translateY(-50%);padding:6px 10px;font-size:13px;font-weight:800;border-radius:10px'>${TF.kb?'123':'Aa'}</button></div>
${fbar('tk')}
<div id='tq_norm' style='${qq?'display:none':''}'>${body}</div><div id='tq_res'>${qq?tkResults(qq):''}</div>`}
function tkNorm(x){return String(x==null?'':x).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase()}
const ST2K={sin_revisar:'sin revisar',marcado:'marcado',esperando:'esperando',"3hour":'3-hour 3hour',problema:'problema'};
function tkHit(t,tk){const jn=(J.find(x=>x.id===t.job)||{}).name||'',rs=(t.resp||[]).map(r=>[r.co,r.type,r.res,r.nota,r.code].filter(Boolean).join(' ')).join(' | ');
  const all=[nums(t).join(' '),t.addr,t.note,(ST2K[t.status]||t.status),[t.work,t.upd,t.exp].filter(Boolean).map(d=>d+' '+fd(d)).join(' '),jn,rs,(t.log||[]).map(l=>l.n).join(' ')].map(tkNorm).join(' \n ');
  return tk.every(w=>all.includes(w))}
function tkResults(q){const tk=tkNorm(q).split(/\s+/).filter(Boolean);if(!tk.length)return '';const ST2={sin_revisar:'sin revisar',marcado:'marcado',esperando:'esperando',"3hour":'3-hour 3hour',problema:'problema'},out=[];
  for(const t of T){const jn=(J.find(x=>x.id===t.job)||{}).name||'Sin trabajo',rs=(t.resp||[]).map(r=>[r.co,r.type,r.res,r.nota,r.code].filter(Boolean).join(' ')).join(' | ');
    const F=[['Número',nums(t).join(' ')],['Descripción',t.addr],['Nota',t.note],['Estatus',(ST2[t.status]||t.status)],['Fechas',[t.work,t.upd,t.exp].filter(Boolean).map(d=>d+' '+fd(d)).join(' ')],['Trabajo',jn],['Compañías',rs],['Historial',(t.log||[]).map(l=>l.n).join(' ')]].map(([l,v])=>[l,tkNorm(v)]);
    const all=F.map(f=>f[1]).join(' \n ');if(!tk.every(w=>all.includes(w)))continue;
    const m=F.filter(f=>tk.some(w=>f[1].includes(w))).map(f=>f[0]);out.push([t,jn,m])}
  if(!out.length)return `<div class='card'><p class='mut'>Sin resultados para “${esc(q)}”.</p></div>`;
  const MAX=80;return `<div class='card'><div class='mut' style='font-size:12px;margin-bottom:4px'>${out.length} ticket${out.length===1?'':'s'} encontrado${out.length===1?'':'s'}${out.length>MAX?' (se muestran '+MAX+')':''}</div>${out.slice(0,MAX).map(([t,jn,m])=>`<div class='mut' style='font-size:12px;margin-top:8px'>${esc(jn)} · coincide: ${esc(m.join(', ')||'varios campos')}</div>${row(t)}`).join('')}</div>`}
function vAvisos(){return view==='alltk'?vAll():vAvisosOld()}
const dh=(l,c,v)=>`<div><div style='font-size:12px;font-weight:700;letter-spacing:.4px;color:${c}'>${l}</div><div style='font-size:14px'>${fd(v)}</div></div>`;
const MKL={'3h':'3 Hour',dm:'Destroy marks',rx:'Rxmt'};
const mkOn=(t,k)=>String(t.mk||'').split(',').includes(k);
const h3=t=>mkOn(t,'3h');
const mkTags=t=>{const j=J.find(x=>x.id===t.job),n=j&&j.nou?`<span class='mk-tag nu'>No se hará más updates</span>`:'';return n+(Object.keys(MKL).filter(k=>mkOn(t,k)&&(k==='3h'||t.status!=='marcado')).map(k=>k==='3h'?`<span class='mk-3h' title='3 Hour'>3H</span>`:`<span class='mk-tag ${k}'>${MKL[k]}</span>`).join(''))};
(function(){const s=document.createElement('style');s.textContent='.mk-tag{background:#d62f27;color:#fff;font-size:10.5px;font-weight:800;padding:2px 7px;border-radius:99px;line-height:1.3;white-space:nowrap}.mk-tag.rx{background:linear-gradient(135deg,#d62f27,#111)}.mk-tag.nu{background:#111}.mk-3h{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;flex:none;border-radius:50%;background:#d62f27;color:#fff;font-size:10.5px;font-weight:900;letter-spacing:-.2px;box-shadow:0 1px 3px rgba(0,0,0,.25)}.mk-col{display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:5px;align-self:center}.sheet .mk-col{flex-direction:column;align-items:flex-end;gap:4px;flex:none}.vtag.vin{position:static;white-space:nowrap;flex:none;border-radius:7px;padding:3px 7px;font-size:11px}.mk-row{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 2px}.mk-row label{display:inline-flex;align-items:center;gap:6px;padding:7px 11px;border-radius:11px;border:1.5px solid var(--line,#0003);font-size:14px;font-weight:700}.mk-row input{width:18px;height:18px;margin:0;accent-color:#d62f27}';document.head.appendChild(s)})();
function row(t){const sx=SX.on&&SX.live,ck=sx&&SX.s.has(t.id),due=!!t.upd&&t.upd===today(),vn=verOf(t);return `<div class='tk${sx?' sxr':''}${due?' tk-due':''}' data-open='${esc(t.id)}'${ck?" style='background:color-mix(in srgb,var(--acc) 13%,transparent)'":''}><div class='row'><span style='display:flex;align-items:center;gap:8px'>${sx?`<input type='checkbox' class='sxc' ${ck?'checked':''} tabindex='-1'>`:''}<span class='num' style='font-size:18px'>${esc(curN(t))}</span>${vn?`<span class='vtag vin'>${vn}</span>`:''}</span><span class='mk-col'>${mkTags(t)}<span class='chip s-${t.status}' style='padding:4px 10px;font-size:12px'>${ST[t.status]}</span></span></div><div style='display:flex;gap:18px;margin-top:6px'>${dh('Work','var(--ok)',t.work)}${dh('Update','#e8680f',t.upd)}${dh('Exp','var(--bad)',t.exp)}</div></div>`}
const curN=t=>(t&&(t.u3||t.u2||t.u1||t.num))||'';
const nums=t=>[t.num,t.u1,t.u2,t.u3].filter(Boolean);
const TF={f:'act',q:''};
const inF=(t,f)=>f==='3h'?h3(t):f==='act'?cls(t)!=='exp':cls(t)===f;
const jc=j=>j.cat||'sin';
document.addEventListener('click',e=>{const t=e.target;if(!t||!t.closest)return;const b=t.closest('[data-att]');
  if(b){e.preventDefault();e.stopPropagation();const [id,k]=String(b.dataset.att).split('|'),j0=J.find(x=>x.id===id);if(!j0)return;TS.job=id;TF.q='';TF.f=j0.nou?'nou':'act';TF.day=k;render();setTimeout(()=>{const c=document.querySelector('.tkc');if(c&&c.scrollIntoView)c.scrollIntoView({behavior:'smooth',block:'start'})},120);return}
  if(t.closest('#t_dayx')){e.preventDefault();e.stopPropagation();TF.day='';render();return}
  if(TF.day&&t.closest('[data-tjt],[data-tf],[data-cof]'))TF.day=''},true);
const CF={v:(()=>{try{return localStorage.getItem('vma_cof')||''}catch(e){return ''}})()};
const jco=j=>String((j&&j.comp)||'').replace(/\s+/g,' ').trim();
const inCo=j=>!CF.v||(CF.v==='__none'?!jco(j):jco(j).toLowerCase()===CF.v.toLowerCase());
const stTag=j=>j&&j.state?`<span style='opacity:.65;font-size:12px;font-weight:700;margin-left:5px;letter-spacing:.3px'>${esc(j.state)}</span>`:'';
function coBar(){const m=new Map();let none=false;J.forEach(j=>{const c=jco(j);if(c){if(!m.has(c.toLowerCase()))m.set(c.toLowerCase(),c)}else none=true});
  const L=[['', 'Todas'],...[...m.values()].sort((a,b)=>a.localeCompare(b)).map(c=>[c,c]),...(none&&m.size?[['__none','Sin compañía']]:[])];
  if(CF.v&&!L.some(x=>x[0].toLowerCase()===CF.v.toLowerCase()))CF.v='';
  return `<div class='jchips' style='margin:8px 0 4px'>${L.map(([k,l])=>`<button class='rp-ch sm ${((CF.v||'').toLowerCase()===k.toLowerCase())?'on':''}' data-cof='${esc(k)}'>${esc(l)}</button>`).join('')}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-cof]');if(!b)return;e.preventDefault();e.stopPropagation();CF.v=b.dataset.cof||'';try{localStorage.setItem('vma_cof',CF.v)}catch(x){}render()},true);
const JLB={sin:'Sin empezar',proc:'En proceso',fin:'Terminado'};
const cls=t=>{const d=dleft(t.exp);if(d!==null&&d<0)return 'exp';const j=J.find(x=>x.id===t.job);return j&&j.nou?'nou':'act'};
const sd=v=>v?v.slice(5,7)+'/'+v.slice(8,10):'—';
async function saveJob(j,patch){const nj={...j,...patch};delete nj.id;const i=J.findIndex(x=>x.id===j.id);if(i>=0)J[i]={...nj,id:j.id};else J.push({...nj,id:j.id});render();if(db){try{await db.doc('jobs/'+j.id).set(nj)}catch{toast('No se pudo guardar el trabajo')}}}
const canJob=()=>!ME||cap('tickets','d');
const fmtAc=v=>{try{return new Date(v).toLocaleString('es',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})}catch(e){return ''}};
function jcMap(j){if(!j.pdf)return '';const ed=cap('tickets','a');const th=window.jcThumb?window.jcThumb(j):'';return `<div class='jc-thw' data-thw='${esc(j.id)}' data-cmap='${esc(j.id)}' role='button' aria-label='Abrir mapa'>${th?`<img src='${th}' alt='Mapa' draggable='false'>`:`<span class='jc-thp'>${MAPI} Cargando miniatura…</span>`}</div><div class='jc-mp'><span class='jc-mi'>${j.acu?`✎ Editado por <b>${esc(j.apor||'—')}</b> · ${esc(fmtAc(j.acu))}${j.apg?` · pg ${esc(j.apg)}`:''}`:'Mapa sin ediciones'}</span><button type='button' class='jc-mb' data-cmap='${esc(j.id)}'>${MAPI} ${ed?'Editar mapa':'Ver mapa'}</button></div>`}
function vTickets(){
  SX.live=false;
  if(jsel&&!canJob())jsel=null;
  const note=db?'':' · Sin conexión con la Base de Datos: los cambios no se guardan.';
  if(jsel){const j=J.find(x=>x.id===jsel);if(j){
    const L=T.filter(t=>t.job===j.id).sort(updSort);
    return `<div class='jd'><div class='jd-hero'><div class='jd-top'><button id='jback' class='jd-back'>← Trabajos</button>${pdfBtn(j)}</div><h1 class='jd-name'>${esc(j.name)}</h1><div class='jd-pills'><span class='jd-pl'>${esc(j.state)}</span><span class='jd-pl'><i class='jd-dot' style='background:${JD[jc(j)]}'></i>${JLB[jc(j)]}</span><span class='jd-pl'>${L.length} ticket(s)</span>${j.comp?`<span class='jd-pl co'>${esc(j.comp)}</span>`:`<span class='jd-pl no'>Sin compañía</span>`}</div>${note?`<p class='jd-note'>${note}</p>`:''}<button class='p jd-add' id='add'>+ Agregar tickets</button></div>
<div class='jd-grid'>
<div class='card jd-c jd-av'><b class='jd-t'>Avance del proyecto</b><div class='jd-in'><div class='jd-f'><span class='jd-l'>Compañía</span><div class='cbw'><input id='j_co' data-cb value='${esc(j.comp||'')}' placeholder='Elige o escribe' autocomplete='off'><div class='cbl'></div></div></div><div class='jd-f'><span class='jd-l'>FT del proyecto</span><span class='ftw'><input id='j_ft' inputmode='decimal' value='${esc(j.ft||'')}' placeholder='5000'><span class='mut'>ft</span></span></div>${ME&&cap('tickets','v')?`<div class='jd-f'><span class='jd-l'>Precio por FT</span><span class='ftw'><span class='mut'>$</span><input id='j_pft' inputmode='decimal' value='${esc(j.pft||'')}' placeholder='0.00'></span></div>`:''}</div>${window.rpJobBar?window.rpJobBar(j,1):''}</div>
<div class='card jd-c jd-st'><b class='jd-t'>Estado</b><div class='jd-seg'>${[['sin','Sin empezar'],['proc','En proceso'],['fin','Terminado']].map(([k,l])=>`<button type='button' class='rp-ch ${jc(j)===k?'on':''}' data-jcat='${k}'><span class='dot' style='background:${jc(j)===k?'#fff':JD[k]};display:inline-block;width:9px;height:9px'></span>${l}</button>`).join('')}</div></div>
<div class='card jd-c jd-pl2'><div class='row'><b class='jd-t'>Plano</b>${j.bg?`<span class='chip' style='background:var(--ok);padding:3px 9px;font-size:12px'>${MAPI} Cargado</span>`:`<span class='chip' style='background:var(--mut);padding:3px 9px;font-size:12px'>Sin plano</span>`}</div><div class='jd-plr'>${j.bg&&planSrc(j.bg)?`<img src='${planSrc(j.bg)}' alt='Plano'>`:''}<label class='lblbtn'>${j.bg?'Cambiar plano':'Subir plano'}<input type='file' id='m_file' data-pj='${esc(j.id)}' accept='image/*' hidden></label></div></div>
<div class='card jd-c jd-pdf'><div class='row'><b class='jd-t'>📄 Mapa en PDF</b>${j.pdf?`<span class='chip' style='background:var(--ok);padding:3px 9px;font-size:12px'>Cargado</span>`:`<span class='chip' style='background:var(--mut);padding:3px 9px;font-size:12px'>Sin mapa</span>`}</div>${j.pdf?`<div style='display:flex;align-items:center;gap:8px;margin-top:10px;padding:9px 11px;border-radius:12px;background:var(--bg);border:1px solid var(--line)'><span style='display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:9px;background:#d62f27;color:#fff;font-weight:800;font-size:12px;flex:none'>PDF</span><span style='flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:14px'>${esc(j.pdfn||'plano.pdf')}</span><button type='button' data-jpdf='${esc(j.id)}' style='padding:7px 14px;font-size:13px;white-space:nowrap'>${cap('tickets','a')?'Ver y editar':'Ver'}</button>${(cap('tickets','e')||cap('tickets','c'))?`<button type='button' data-jpdel='${esc(j.id)}' aria-label='Quitar PDF' title='Quitar PDF' style='padding:7px 9px;display:inline-flex;align-items:center;color:#d62f27;background:color-mix(in srgb,#d62f27 8%,transparent);border:1.5px solid color-mix(in srgb,#d62f27 50%,transparent);box-shadow:none'>${typeof ICT!=='undefined'?ICT:'\u{1F5D1}'}</button>`:''}</div><div class='mut' style='font-size:12px;margin-top:7px;display:flex;gap:10px;flex-wrap:wrap;align-items:center'><a target='_blank' rel='noopener' href='https://drive.google.com/file/d/${esc(String(j.pdf).split(',')[0])}/view' style='color:var(--acc2);font-weight:700;text-decoration:none'>Abrir en Drive</a>${j.acu?`<span>✎ Marcas de <b>${esc(j.apor||'')}</b> · ${esc((()=>{try{return new Date(j.acu).toLocaleString('es',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})}catch(e){return ''}})())}</span>`:''}</div>`:''}${(cap('tickets','e')||cap('tickets','c'))?`<div style='margin-top:12px'><div style='font-size:13px;font-weight:700;margin-bottom:6px'>${j.pdf?'Cambiar el mapa: pega aquí el link nuevo':'Pega aquí el link de tu mapa'}</div><div style='display:flex;gap:6px'><input id='j_lnk' type='url' inputmode='url' placeholder='https://drive.google.com/file/d/...' style='flex:1;min-width:0;font-size:13px;padding:8px 10px'><button type='button' id='j_lnk_b' data-pj='${esc(j.id)}' style='padding:7px 14px;font-size:13px'>${j.pdf?'Cambiar':'Usar'}</button></div><div id='j_pdf_e' style='display:none;margin-top:8px;color:#d62f27;font-size:13px;font-weight:600'></div><p class='mut' style='margin:8px 0 0;font-size:12px;line-height:1.45'>En Drive: toca el PDF → Compartir → Acceso general → <b>Cualquier persona con el enlace</b> → Copiar enlace.</p></div>`:(j.pdf?'':`<p class='mut' style='margin:10px 0 0;font-size:13px'>Todavía no han puesto el mapa de este trabajo.</p>`)}</div>
</div>
${selBar(L,j.id)}<div class='card jd-tkc'><div class='jd-h'><b class='jd-t'>Tickets</b><span class='jd-n'>${L.length}</span></div><div class='jd-tk'>${L.length?L.map(row).join(''):'<p class="mut">Aún no hay tickets en este trabajo.</p>'}</div></div>
${ME&&ME.rol==='admin'?`<button id='jdel' style='width:100%;color:var(--bad)'>${delJ?'Toca otra vez para eliminar el trabajo':'Eliminar trabajo'}</button>`:''}</div>`}}  const att=[],orph=T.filter(t=>!J.some(j=>j.id===t.job));
  return `<h1>Trabajos</h1><p class='mut'>${canJob()?'Toca un trabajo para ver sus tickets.':'Puedes ver el avance y el mapa de cada trabajo.'}${note}</p>
${att.length?`<div class='card att'><b>Necesitan atención (${att.length})</b>${att.map(row).join('')}</div>`:''}
<button class='big p' id='njob'>+ Nuevo trabajo</button>
${coBar()}
<div class='rp-jf wr' style='margin:6px 0;gap:5px'>${[['todos','Todos'],['sin','Sin empezar'],['proc','En proceso'],['fin','Terminados']].map(([k,l])=>`<button data-jfs='${k}' class='rp-ch sm ${JF.s===k?'on':''}' style='padding:5px 10px;font-size:12.5px;margin:0'>${l}</button>`).join('')}</div>
<div class='mut' style='display:flex;gap:14px;flex-wrap:wrap;font-size:12px;margin:-2px 0 6px'><span><span class='dot' style='background:#e6b800;display:inline-block;width:9px;height:9px'></span> Sin empezar</span><span><span class='dot' style='background:#1f9d55;display:inline-block;width:9px;height:9px'></span> En proceso</span><span><span class='dot' style='background:#d62f27;display:inline-block;width:9px;height:9px'></span> Terminado</span><span>${MAPI} Con plano</span></div>
<div class='jgrid'>${J.filter(j=>inCo(j)&&(JF.s==='todos'||jc(j)===JF.s)).length?J.filter(j=>inCo(j)&&(JF.s==='todos'||jc(j)===JF.s)).map(j=>`<div class='jc' data-job='${esc(j.id)}'><div class='jc-ic' style='background:linear-gradient(145deg,${JD[jc(j)]},color-mix(in srgb,${JD[jc(j)]} 60%,#2f2016))'><svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'/></svg></div><div class='jc-m'><div class='jc-t'><b>${esc(j.name)}${j.bg?` <span class='jc-map' title='Tiene plano'>${MAPI}</span>`:''}</b><span class='jc-cat' style='--c:${jc(j)==='sin'?'#e0b43c':JD[jc(j)]}'>${JLB[jc(j)]}</span></div><div class='jc-s'>${esc(j.state)} · ${T.filter(t=>t.job===j.id).length} ticket(s)</div>${window.rpJobBar?window.rpJobBar(j,0):''}${jcMap(j)}</div><span class='jc-go'>${canJob()?'›':IC_LOCK}</span></div>`).join(''):(loaded||!db?'<p class="mut">Aún no hay trabajos. Toca “+ Nuevo trabajo”.</p>':'<p class="mut">Cargando…</p>')}</div>
${orph.length?`<div class='card'><b>Tickets sin trabajo (${orph.length})</b>${orph.map(row).join('')}</div>`:''}`}
const STC={sin_revisar:'#7b8794',esperando:'#e6a800',marcado:'#22a55b','3hour':'#e53935',problema:'#7c4dff'};
const stCol=t=>(h3(t)||mkOn(t,'rx'))&&t.status!=='marcado'?'#e53935':(STC[t.status]||STC.sin_revisar);
const MS={st:'NC',draw:false,pts:[],tid:'',bg:'',dark:true,cur:'',nm:false,nmv:'',rot:'0'};
const dpath=p=>p.map((q,i)=>(i?'L':'M')+q[0]+' '+q[1]).join(' ');
const P=t=>(t.pts||'').split(';').filter(Boolean).map(s=>s.split(',').map(Number));
window.__p=(window.__p||[]).concat('Pa3');
;(()=>{if(document.getElementById('vx-css'))return;const st=document.createElement('style');st.id='vx-css';st.textContent=`.tk{position:relative}.vtag{position:absolute;top:0;right:12px;background:#d62f27;color:#fff;font-size:12px;font-weight:800;padding:2px 8px 3px;border-radius:0 0 8px 8px;letter-spacing:.3px;line-height:1.2;z-index:1}.tk>.vtag~.row{padding-top:6px}.jchips{margin-bottom:18px!important}.tkbar.nt{display:grid;grid-template-columns:1.5fr 1fr 1.3fr;gap:6px;overflow:visible;margin:6px 0 14px;padding-top:14px;border-top:1px dashed var(--line)}.tkbar.nt .tkb{padding:10px 6px;font-size:12.5px;width:100%;box-sizing:border-box}.tkc{padding:0!important;overflow:visible}.tkc-h{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:13px 16px;border-radius:16px 16px 0 0;background:linear-gradient(135deg,#2f2016,#573721);color:#f6cfa6;font-weight:800;font-size:17px;letter-spacing:.2px}.tkc-n{flex:none;font-size:12px;font-weight:800;background:rgba(246,207,166,.18);color:#f6cfa6;padding:2px 10px;border-radius:99px}.tkc-b{padding:10px 12px 4px}.tk.tk-due{background:color-mix(in srgb,#c58a52 30%,var(--card))!important;border-radius:12px}`;document.head.appendChild(st)})();

/* ---- filtros en un panel (Tickets y Mapa) ---- */
function fbJobs(kind){if(kind==='map')return J.filter(inCo);const jt=j=>T.filter(t=>t.job===j.id);return J.filter(inCo).filter(j=>TF.f==='nou'?!!j.nou:TF.f==='3h'?jt(j).some(h3):TF.f==='exp'?jt(j).some(t=>cls(t)==='exp'):(!jt(j).length||jt(j).some(t=>cls(t)!=='exp'))).sort((a,b)=>a.name.localeCompare(b.name))}
const FSTL={act:'Activos',nou:'No Updates',exp:'Expirados','3h':'3H'};
function fbar(kind){const tk=kind==='tk';
  const co=CF.v?(CF.v==='__none'?'Sin compañía':(J.map(jco).find(c=>c.toLowerCase()===CF.v.toLowerCase())||CF.v)):'';
  const jid=tk?TS.job:(typeof MS!=='undefined'?MS.cur:''),jb=jid?J.find(x=>x.id===jid):null;
  const n=(tk&&TF.f!=='act'?1:0)+(co?1:0)+(tk&&jb?1:0);
  const chip=(k,l,x)=>`<span class='fb-c'>${esc(l)}${x?`<button type='button' data-fx='${k}' aria-label='Quitar ${esc(l)}'>✕</button>`:''}</span>`;
  const sum=[tk?chip('st',FSTL[TF.f]+' ('+T.filter(t=>inF(t,TF.f)).length+')',TF.f!=='act'):'',co?chip('co',co,true):'',jb?chip('job',jb.name,tk):''].join('');
  return `<div class='fbar'><button type='button' id='fb_open' class='fb-btn'><svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M3 5h18l-7 8v6l-4 2v-8z'/></svg>Filtros${n?`<i>${n}</i>`:''}</button><div class='fb-sum'>${sum}</div></div>`}
let FP=null;
function fpHtml(kind){const tk=kind==='tk',jobs=fbJobs(kind),cur=tk?TS.job:MS.cur;
  return `<div class='fp-bg' data-fpx='1'></div><div class='fp-sh'><div class='fp-h'><b>Filtros</b><button type='button' data-fpx='1' class='fp-ok p'>Listo</button></div>${tk?`<div class='fp-l'>Estado</div><div class='fp-g'>${['act','nou','exp','3h'].map(k=>`<button data-tf='${k}' class='${TF.f===k?'p':''}'>${FSTL[k]} (${T.filter(t=>inF(t,k)).length})</button>`).join('')}</div>`:''}<div class='fp-l'>Compañía</div>${coBar()}<div class='fp-l'>Trabajo</div><div class='jchips'>${jobs.map(j=>`<button class='rp-ch sm ${j.id===cur?'on':''}' ${tk?'data-tjt':'data-mjb'}='${esc(j.id)}'>${esc(j.name)}${stTag(j)}</button>`).join('')||'<span class="mut">Sin trabajos</span>'}</div></div>`}
function fpClose(){const d=document.getElementById('fpanel');if(d)d.remove();FP=null}
function fpOpen(kind){fpClose();FP=kind;const d=document.createElement('div');d.id='fpanel';d.innerHTML=fpHtml(kind);document.body.appendChild(d)}
document.addEventListener('click',e=>{const t=e.target;if(!t||!t.closest)return;
  if(t.closest('#fb_open')){e.preventDefault();e.stopPropagation();return fpOpen(view==='mapa'?'map':'tk')}
  if(t.closest('[data-fpx]')){e.preventDefault();e.stopPropagation();return fpClose()}
  const x=t.closest('[data-fx]');if(x){e.preventDefault();e.stopPropagation();const k=x.dataset.fx;if(k==='st'){TF.f='act';TF.q='';TS.job=''}else if(k==='co'){CF.v='';try{localStorage.setItem('vma_cof','')}catch(z){}}else if(k==='job'){TS.job=''}TF.day='';return render()}
  if(FP&&t.closest('#fpanel')){const jb=t.closest('[data-tjt],[data-mjb]');setTimeout(()=>{if(jb)fpClose();else{const d=document.getElementById('fpanel');if(d)d.innerHTML=fpHtml(FP)}},0)}},true);
;(()=>{const st=document.createElement('style');st.id='fb-css';st.textContent=`.fbar{display:flex;align-items:center;gap:8px;margin:8px 0 6px;flex-wrap:wrap}.fb-btn{display:inline-flex;align-items:center;gap:6px;padding:9px 14px;border-radius:12px;font-size:14px;font-weight:700;min-height:40px}.fb-btn i{font-style:normal;background:var(--acc);color:#fff;border-radius:99px;min-width:18px;height:18px;font-size:12px;display:inline-flex;align-items:center;justify-content:center;padding:0 5px}.fb-sum{display:flex;flex-wrap:wrap;gap:6px;flex:1;min-width:0}.fb-c{display:inline-flex;align-items:center;gap:2px;padding:6px 11px;border-radius:99px;font-size:13px;font-weight:600;background:color-mix(in srgb,var(--acc) 14%,transparent);color:var(--ink);max-width:100%}.fb-c button{padding:0 2px 0 6px;min-height:0;margin:0;font-size:13px;background:none!important;border:0!important;box-shadow:none!important;color:var(--mut)!important}#fpanel{position:fixed;inset:0;z-index:70;display:flex;align-items:flex-end;justify-content:center}.fp-bg{position:absolute;inset:0;background:rgba(20,10,5,.5)}.fp-sh{position:relative;width:100%;max-width:640px;max-height:84vh;overflow:auto;background:var(--card);color:var(--ink);border-radius:22px 22px 0 0;padding:14px 16px calc(22px + env(safe-area-inset-bottom));box-shadow:0 -10px 30px rgba(0,0,0,.25)}.fp-h{display:flex;align-items:center;justify-content:space-between}.fp-h b{font-size:19px}.fp-ok{padding:8px 20px;border-radius:12px;font-weight:800}.fp-l{font-size:12px;font-weight:800;letter-spacing:.6px;text-transform:uppercase;color:var(--mut);margin:14px 0 2px}.fp-g{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:6px}.fp-g button{padding:10px 2px;font-size:13px}#fpanel .jchips{margin:6px 0 2px}.card.att0{padding:9px 14px;margin-bottom:0}.att0t{font-size:13.5px;color:var(--mut);font-weight:600}`;document.head.appendChild(st)})();

/* ===== Avisos de "Actualización de marcas" (campanita) ===== */
const MKA={rows:[],ok:false,sig:''};
const mkCan=()=>!!ME&&(ME.ve||[]).includes('alltk');
let MKS=(()=>{try{return localStorage.getItem('vma_mkseen')||''}catch(e){return ''}})();const mkSeenT=()=>MKS;
const mkKey=r=>String(r.fecha||'')+String(r.hora||'')+String(r.id||'');
const mkNew=()=>{const s=mkSeenT();return MKA.rows.filter(r=>mkKey(r)>s)};
const mkBell=`<svg viewBox='0 0 24 24' width='20' height='20' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9'/><path d='M10.3 21a1.94 1.94 0 0 0 3.4 0'/></svg>`;
function mkHead(){mkPaint();return '<h1>Tickets</h1>'}
function mkPaint(){const b=document.getElementById('mk_bell');if(!b)return;const on=mkCan();b.style.display=on?'inline-flex':'none';if(!on)return;const n=mkNew().length;
  b.innerHTML=mkBell+(n?`<span style='position:absolute;top:-4px;right:-4px;min-width:18px;height:18px;padding:0 4px;box-sizing:border-box;border-radius:9px;background:#d62f27;color:#fff;font-size:11px;font-weight:800;line-height:18px;text-align:center'>${n>9?'9+':n}</span>`:'')}
function mkBanner(){if(!mkCan())return '';const n=mkNew();if(!n.length)return '';
  return `<div class='card' id='mk_ban' style='display:flex;align-items:center;justify-content:space-between;gap:10px;margin:10px 0;border-left:4px solid #d62f27'><span style='display:flex;align-items:center;gap:8px;font-weight:700'>${mkBell}<span>Actualización de marcas${n.length>1?` (${n.length})`:''}</span></span><button type='button' id='mk_see' style='padding:6px 12px;font-size:13px;border-radius:10px'>Ver</button></div>`}
const mkDay=f=>{const d=new Date(f+'T12:00:00');if(isNaN(d))return f;const h=new Date().toISOString().slice(0,10),ay=new Date(Date.now()-864e5).toISOString().slice(0,10);return f===h?'Hoy':f===ay?'Ayer':d.toLocaleDateString('es',{weekday:'long',day:'numeric',month:'long'})};
function mkPanel(){let p=document.getElementById('mk_pan');if(!p){p=document.createElement('div');p.id='mk_pan';p.style.cssText='position:fixed;inset:0;z-index:9000;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center';document.body.appendChild(p)}
  const days=[...new Set(MKA.rows.map(r=>r.fecha))],s=mkSeenT();
  const body=days.length?days.map(d=>`<div style='font-weight:800;margin:14px 0 6px;text-transform:capitalize'>${esc(mkDay(d))}</div>`+MKA.rows.filter(r=>r.fecha===d).map(r=>`<div class='card' style='margin:0 0 8px;${mkKey(r)>s?'border-left:4px solid #d62f27':''}'><div class='mut' style='font-size:12px;margin-bottom:4px'>${esc(r.hora||'')} · ${esc(r.titulo||'Actualización de marcas')}</div><div style='white-space:pre-wrap;line-height:1.45'>${esc(r.texto||'')}</div></div>`).join('')).join(''):`<p class='mut' style='margin:18px 0'>Todavía no hay avisos de marcas.</p>`;
  p.innerHTML=`<div style='background:var(--bg,#fff);color:inherit;width:100%;max-width:560px;max-height:85vh;overflow:auto;border-radius:18px 18px 0 0;padding:16px 16px 26px'><div style='display:flex;align-items:center;justify-content:space-between;gap:10px'><b style='display:flex;align-items:center;gap:8px;font-size:17px'>${mkBell}Avisos de marcas</b><button type='button' id='mk_x' aria-label='Cerrar' style='padding:6px 12px;border-radius:10px'>Cerrar</button></div>${body}</div>`;
  const last=MKA.rows.map(mkKey).sort().pop();if(last){MKS=last;try{localStorage.setItem('vma_mkseen',last)}catch(e){}try{cput('pl:mkseen',last)}catch(e){}}mkPaint()}
function mkClose(){const p=document.getElementById('mk_pan');if(p)p.remove();if(view==='alltk')render()}
async function mkLoad(){if(!mkCan()||typeof offNow==='function'&&offNow())return;
  try{const r=await rpc('mk_list',{});if(!r||!r.ok)return;MKA.rows=r.rows||[];MKA.ok=true;cput('pl:mkav',MKA.rows)}catch(e){return}mkPaint();
  const sg=MKA.rows.length+'|'+(MKA.rows.map(mkKey).sort().pop()||'');if(sg===MKA.sig)return;MKA.sig=sg;
  const q=document.getElementById('t_q');if(view==='alltk'&&!document.getElementById('mk_pan')&&!(q&&document.activeElement===q))render()}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#mk_bell,#mk_see,#mk_x,#mk_pan');if(!t)return;
  if(t.id==='mk_bell'||t.id==='mk_see'){e.preventDefault();e.stopPropagation();mkPanel()}
  else if(t.id==='mk_x'||t.id==='mk_pan'&&e.target===t){mkClose()}},true);
setTimeout(async()=>{try{const c=await cget('pl:mkav');if(Array.isArray(c)&&!MKA.ok)MKA.rows=c;const m=await cget('pl:mkseen');if(typeof m==='string'&&m>MKS)MKS=m}catch(e){}mkLoad()},2500);
setInterval(()=>{if(!document.hidden)mkLoad()},60000);

;(()=>{const st=document.createElement('style');st.textContent=`.at-lg{display:flex;gap:12px;flex-wrap:wrap;font-size:11.5px;color:var(--mut);margin:6px 0 8px}.at-lg i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:5px;vertical-align:-1px}
.at-wrap{display:flex;flex-wrap:wrap;gap:6px}.at-j{display:inline-flex;align-items:center;gap:5px;padding:5px 6px 5px 10px;border-radius:99px;background:color-mix(in srgb,var(--acc) 8%,var(--card));border:1px solid color-mix(in srgb,var(--acc) 24%,var(--line));max-width:100%}
.at-n{padding:0;border:0;background:none;box-shadow:none;font:inherit;font-weight:800;font-size:12.5px;color:var(--tx);min-height:0;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.at-j small{font-size:10.5px;color:var(--mut);font-weight:700}
.at-b{display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:22px;padding:0 6px;border-radius:99px;border:0;color:#fff;font-size:12px;font-weight:800;line-height:1;box-shadow:none;min-height:0}`;document.head.appendChild(st)})();

;(()=>{const st=document.createElement('style');st.textContent=`.at-wrap{display:block;margin-top:8px}.at-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0 0 9px}.at-row:last-child{margin-bottom:0}
.at-l{flex:none;font-size:12px;font-weight:800;padding:3px 9px;border-radius:99px;border:1.5px solid;background:transparent;letter-spacing:.2px}
.at-j{cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:4px 5px 4px 10px;border-radius:99px;background:color-mix(in srgb,var(--acc) 8%,var(--card));border:1px solid color-mix(in srgb,var(--acc) 24%,var(--line));box-shadow:none;min-height:0;max-width:100%}
.at-n{font-weight:800;font-size:12.5px;color:var(--tx);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}`;document.head.appendChild(st)})();
