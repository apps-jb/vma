function pdfBuild(title,nums){
  const W=612,H=792,M=54,cols=3,cw=(W-2*M)/cols,rh=22;
  const enc=s=>String(s).replace(/[^\x20-\xff]/g,'?').replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)');
  const sw=(s,z)=>s.length*z*.56;
  const lines=[];let cur='';title.split(' ').forEach(w=>{const t=cur?cur+' '+w:w;if(cur&&sw(t,22)>W-2*M){lines.push(cur);cur=w}else cur=t});if(cur)lines.push(cur);
  const y1=H-M-26*lines.length-14-30;
  const r1=Math.max(1,Math.floor((y1-70)/rh)),r2=Math.floor((H-M-70)/rh);
  const pg=[];let i=0;
  const cnt=nums.length;
  const first=nums.slice(0,r1*cols);pg.push({y:y1,rows:r1,items:first});i=first.length;
  while(i<cnt){const it=nums.slice(i,i+r2*cols);pg.push({y:H-M-6,rows:r2,items:it});i+=it.length}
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
      c+='0.93 0.87 0.82 RG 1 w '+M+' '+(y-16)+' m '+(W-M)+' '+(y-16)+' l S\n';
    }
    p.items.forEach((n,q)=>{const col=Math.floor(q/p.rows),row=q%p.rows;c+='BT /F1 14 Tf 0.17 0.11 0.07 rg '+(M+col*cw)+' '+(p.y-row*rh)+' Td ('+enc(n)+') Tj ET\n'});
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
const fs=require('fs');
const nums=Array.from({length:100},(_,i)=>String(2632404000+i*7));
fs.writeFileSync('/tmp/test1.pdf',Buffer.from(pdfBuild('Tickets del trabajo FARMWOOD DR \u00f1 (prueba con nombre largo para envolver)',nums)));
fs.writeFileSync('/tmp/test2.pdf',Buffer.from(pdfBuild('Tickets del trabajo ASHVILLE',['2630105443'])));
