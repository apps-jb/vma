function pdfRows(L){return L.map(t=>({n:curN(t),st:ST[t.status]||'',sc:t.status,w:t.work,u:t.upd,x:t.exp})).filter(r=>r.n)}
function pdfBuild(title,rows){
  const W=612,H=792,M=54,rh=26,TW=W-2*M;
  const cx=[0,150,270,350,430];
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
      c+='0.84 0.18 0.15 rg 0 '+(H-8)+' '+W+' 8 re f\n';
      let y=H-M-14;
      lines.forEach(l=>{c+='BT /F2 22 Tf 0.17 0.11 0.07 rg '+M+' '+y+' Td ('+enc(l)+') Tj ET\n';y-=26});
      c+='BT /F1 12 Tf 0.49 0.42 0.36 rg '+M+' '+(y-2)+' Td ('+enc(cnt+(cnt===1?' ticket':' tickets'))+') Tj ET\n';
    }
    c+='0.84 0.18 0.15 rg '+M+' '+(p.y-7)+' '+TW+' '+rh+' re f\n';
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
function pdfView(j){
  const L=T.filter(t=>t.job===j.id).sort((a,b)=>(a.exp||'9').localeCompare(b.exp||'9'));
  const rows=pdfRows(L);
  if(!rows.length)return toast('Este trabajo no tiene tickets');
  const title='Tickets del trabajo '+j.name;
  const blob=new Blob([pdfBuild(title,rows)],{type:'application/pdf'});
  const url=URL.createObjectURL(blob);
  const msg=title+'\n\n'+rows.map(r=>r.n+' - '+r.st+(r.x?' (Exp '+fd(r.x)+')':'')).join('\n');
  const em=encodeURIComponent(msg),es=encodeURIComponent(title);
  const ua=navigator.userAgent||'',and=/Android/i.test(ua),ios=/iPhone|iPad|iPod/i.test(ua);
  const wa=and?'intent://send?text='+em+'#Intent;scheme=whatsapp;package=com.whatsapp;end':'https://wa.me/?text='+em;
  const wb=and?'intent://send?text='+em+'#Intent;scheme=whatsapp;package=com.whatsapp.w4b;end':ios?'whatsapp-business://send?text='+em:'https://wa.me/?text='+em;
  const mail='mailto:?subject='+es+'&body='+em;
  const old=document.getElementById('pdfv');if(old)old.remove();
  const v=document.createElement('div');v.id='pdfv';
  v.style.cssText='position:fixed;inset:0;z-index:40;background:rgba(10,5,2,.72);backdrop-filter:blur(3px);display:flex;flex-direction:column;animation:fin .2s ease';
  const stc={marcado:'#12853f',esperando:'#c27f05',problema:'#d62f27','3hour':'#e6670d',sin_revisar:'#7d6b5b'};
  const tdp='padding:9px 8px;border-bottom:1px solid #f0e6dc';
  const bs='display:flex;align-items:center;gap:12px;width:100%;padding:14px 16px;border-radius:14px;font-size:16px;font-weight:700;text-decoration:none;color:#fff;border:0;text-align:left';
  v.innerHTML=`<div style='display:flex;gap:8px;align-items:center;padding:12px 14px;padding-top:calc(12px + env(safe-area-inset-top,0px))'><button id='pv_x' style='padding:10px 14px'>✕ Cerrar</button><span style='flex:1'></span><a id='pv_open' target='_blank' rel='noopener' href='${url}' style='color:#fff;font-size:13px;text-decoration:underline;opacity:.85'>Abrir PDF</a><button id='pv_sh' class='p' style='padding:10px 16px'>Compartir</button></div>
<div style='flex:1;overflow:auto;padding:4px 14px calc(24px + env(safe-area-inset-bottom,0px))'><div style='max-width:560px;margin:0 auto;background:#fff;color:#2b1d12;border-radius:6px;box-shadow:0 10px 40px rgba(0,0,0,.45);overflow:hidden'><div style='height:8px;background:linear-gradient(90deg,#d62f27,#ee4b3f)'></div><div style='padding:22px 16px 26px'><div style='font-size:24px;font-weight:800;line-height:1.2;letter-spacing:-.3px;padding:0 6px'>${esc(title)}</div><div style='color:#7d6b5b;font-size:14px;margin:6px 6px 14px'>${rows.length} ticket${rows.length===1?'':'s'}</div><table style='width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums'><thead><tr style='background:#d62f27;color:#fff;font-size:12px;text-align:left'><th style='padding:9px 8px'>Ticket</th><th style='padding:9px 8px'>Estado</th><th style='padding:9px 8px'>Work</th><th style='padding:9px 8px'>Update</th><th style='padding:9px 8px'>Exp</th></tr></thead><tbody>${rows.map((r,q)=>`<tr style='${q%2?'':'background:#fcf6f1'}'><td style='${tdp};font-size:18px;font-weight:800;white-space:nowrap'>${esc(r.n)}</td><td style='${tdp};font-size:13px;font-weight:700;color:${stc[r.sc]||stc.sin_revisar}'>${esc(r.st)}</td><td style='${tdp};font-size:13px'>${fd(r.w)}</td><td style='${tdp};font-size:13px'>${fd(r.u)}</td><td style='${tdp};font-size:13px'>${fd(r.x)}</td></tr>`).join('')}</tbody></table></div></div></div>
<div id='pv_menu' style='display:none;position:absolute;inset:0;background:rgba(10,5,2,.55);align-items:flex-end;justify-content:center'><div style='width:100%;max-width:520px;background:#fff;border-radius:22px 22px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;gap:10px;color:#2b1d12'><div style='font-size:18px;font-weight:800;margin:0 2px 4px'>Compartir por</div>
<a href='${wa}' target='_top' rel='noopener' style='${bs};background:#1faa59'>WhatsApp</a>
<a href='${wb}' target='_top' rel='noopener' style='${bs};background:#0d7a4a'>WhatsApp Business</a>
<a href='${mail}' target='_top' rel='noopener' style='${bs};background:#3b6fd4'>Correo</a>
<button id='pv_sys' style='${bs};background:#d62f27'>Enviar el PDF (otras apps)</button>
<button id='pv_cp' style='${bs};background:#efe5db;color:#2b1d12'>Copiar la lista</button>
<button id='pv_mx' style='padding:12px;font-size:15px'>Cancelar</button></div></div>`;
  document.body.appendChild(v);
  const close=()=>{v.remove();setTimeout(()=>URL.revokeObjectURL(url),500)};
  const mn=v.querySelector('#pv_menu');
  v.querySelector('#pv_x').onclick=close;
  v.querySelector('#pv_sh').onclick=()=>{mn.style.display='flex'};
  v.querySelector('#pv_mx').onclick=()=>{mn.style.display='none'};
  mn.addEventListener('click',e=>{if(e.target===mn)mn.style.display='none';else if(e.target.closest&&e.target.closest('a'))setTimeout(()=>{mn.style.display='none'},300)});
  v.querySelector('#pv_cp').onclick=()=>{copyTxt(msg).then(()=>{toast('Lista copiada');mn.style.display='none'},()=>toast('No se pudo copiar'))};
  v.querySelector('#pv_sys').onclick=async()=>{
    try{const f=new File([blob],title.replace(/[\\/:*?"<>|]/g,'')+'.pdf',{type:'application/pdf'});
      if(navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f],title});
      else if(navigator.share)await navigator.share({title,text:msg});
      else toast('Tu celular no deja enviar el PDF aquí. Usa WhatsApp o Correo.')
    }catch(e){if(!e||e.name!=='AbortError')toast('No se pudo. Usa WhatsApp o Correo.')}}
}
