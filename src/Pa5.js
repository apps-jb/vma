function render(){
  document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===view));
  const open=document.activeElement&&document.activeElement.id;
  $('#main').innerHTML=view==='tickets'?vTickets():view==='mapa'?vMapa():vAvisos();
  const sh=$('#sheet');if(!sh.firstChild||!(sel||adding||njob))sh.innerHTML=vSheet();
}
document.addEventListener('click',async e=>{
  const g=s=>e.target.closest(s);let el;
  if(el=g('nav button')){view=el.dataset.v;return render()}
  if(Date.now()-LP.t<350)return;
  if(g('#rtry')){pull(true);return}
  if(g('#th')){setTheme(document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark');return render()}
  if(g('#mn_x')){MS.menu='';return render()}
  if(g('#m_save')){const t0=T.find(x=>x.id===MS.tid);if(!t0||MS.pts.length<2)return toast('Marca al menos 2 puntos');const pts0=MS.pts.map(c=>c.join(',')).join(';');MS.draw=false;MS.pts=[];MS.tid='';await save(t0,{pts:pts0},'mapa','tramo dibujado');toast('Tramo guardado');return}
  if(g('#m_slash')){if(MS.draw){MS.draw=false;MS.pts=[];return render()}
    if(!MS.tid)return toast('Primero elige un ticket arriba del mapa');
    MS.draw=true;MS.nm=false;MS.pts=[];return render()}
  if(g('#mn_move')){MS.mv=MS.menu;MS.menu='';return render()}
  if(g('#mn_mx')){MS.mv='';return render()}
  if(g('#mn_open')){sel=MS.menu;MS.menu='';render();$('#sheet').innerHTML=vSheet();return}
  if(g('#mn_del')){const t0=T.find(x=>x.id===MS.menu);MS.menu='';if(t0)await save(t0,{pts:''},'mapa','tramo borrado');else render();return}
  if(el=g('[data-mst]')){MS.st=el.dataset.mst;filt='todos';return render()}
  if(g('#m_draw')){if(!MS.tid)return toast('Elige un ticket');MS.draw=!MS.draw;MS.pts=[];return render()}
  if(g('#m_undo')){MS.pts.pop();return render()}
  if(g('#m_ok')){const t0=T.find(x=>x.id===MS.tid);if(!t0||MS.pts.length<2)return toast('Marca al menos 2 puntos');await save(t0,{pts:MS.pts.map(q=>q.join(',')).join(';')},'mapa','tramo dibujado');MS.draw=false;MS.pts=[];return toast('Tramo guardado')}
  if(g('#m_clr')){const t0=T.find(x=>x.id===MS.tid);if(t0){await save(t0,{pts:''},'mapa','tramo borrado');MS.pts=[]}return}
  if(MS.nm&&g('#msvg')){const s=$('#msvg'),p=s.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(s.getScreenCTM().inverse());const j=J.find(x=>x.id===MS.cur),nm=($('#m_nm').value||'').replace(/[|;]/g,' ').trim();if(!j||!nm){toast('Escribe el nombre de la calle');return}const r=parseInt($('#m_rot').value)||0;MS.nmv=nm;MS.rot=String(r);await saveJob(j,{streets:(j.streets||'')+nm+'|'+Math.round(q.x)+'|'+Math.round(q.y)+'|'+r+';'});return}
  if(MS.draw&&g('#msvg')){const q=spt(e);MS.pts.push([Math.round(q.x),Math.round(q.y)]);render();return}
  if(el=g('[data-open]')){sel=el.dataset.open;delArm=false;$('#sheet').innerHTML=vSheet();return}
  if(g('#add')){TS.a=jsel;adding=true;$('#sheet').innerHTML=vSheet();return}
  if(g('[data-tel]')){TS.tel=TS.tel!==true;$('#sheet').innerHTML=vSheet();return}
  if(g('[data-rsp]')){TS.rs=TS.rs===false;$('#sheet').innerHTML=vSheet();return}
  if(g('#x')){sel=null;adding=false;njob=false;delArm=false;$('#sheet').innerHTML='';return}
  if(g('#m_dk')){MS.dark=!MS.dark;return render()}
  if(g('#m_nmb')){MS.nm=!MS.nm;MS.draw=false;MS.pts=[];return render()}
  if(g('#m_nmu')){const j=J.find(x=>x.id===MS.cur);if(j){const a=(j.streets||'').split(';').filter(Boolean);a.pop();await saveJob(j,{streets:a.length?a.join(';')+';':''})}return}
  if(el=g('[data-tf]')){TF.f=el.dataset.tf;TF.q='';TS.job='';return render()}
  if(g('#tnou')){const j0=J.find(x=>x.id===TS.job);if(!j0)return;const nv=!j0.nou;await saveJob(j0,{nou:nv});TF.f=nv?'nou':'act';return render()}
  if(el=g('[data-tjt]')){TS.job=TS.job===el.dataset.tjt?'':el.dataset.tjt;TF.q='';const j0=J.find(x=>x.id===TS.job);if(j0)TF.f=j0.nou?'nou':'act';return render()}
  if(el=g('[data-mjb]')){MS.cur=el.dataset.mjb;MS.pts=[];MS.draw=false;MS.nm=false;MS.tid='';return render()}
  if(el=g('[data-tj]')){TS.job=el.dataset.tj;TF.q='';const j0=J.find(x=>x.id===TS.job);TF.f=j0&&j0.nou?'nou':'act';return render()}
  if(g('#tnew')){TS.a=TS.job||'-';adding=true;$('#sheet').innerHTML=vSheet();return}
  if(g('#tadd')){if(!TS.job)return toast('Elige un trabajo');TS.a=TS.job;adding=true;$('#sheet').innerHTML=vSheet();return}
  if(el=g('[data-jst]')){JF.st=el.dataset.jst;return render()}
  if(el=g('[data-jfs]')){JF.s=el.dataset.jfs;return render()}
  if(el=g('[data-cmap]')){const j=J.find(x=>x.id===el.dataset.cmap);if(!j||!j.pdf)return;if(offNow())return toast(OFFMSG);if(typeof pdfEd==='function')return pdfEd(j);return pdfOld(j)}
  if(el=g('[data-job]')){if(!canJob())return toast('No tienes permiso para abrir el detalle del trabajo');jsel=el.dataset.job;delJ=false;return render()}
  if(g('#jback')){jsel=null;return render()}
  if(g('#njob')){NP.r=null;njob=true;$('#sheet').innerHTML=vSheet();return}
  if(g('#n_ok')){const nm=$('#n_name').value.trim();if(!nm)return toast('Escribe el nombre del trabajo');let st=$('#n_st').value;if(st==='__new'){st=($('#n_stn').value||'').replace(/[^A-Za-z0-9 ]/g,'').trim().toUpperCase();if(!st)return toast('Escribe el nuevo estado')}const cs0=$('#n_cs')?$('#n_cs').value:'',co=((cs0&&cs0!=='__new'?cs0:($('#n_co').value||''))).replace(/\s+/g,' ').trim().slice(0,80);if(!co)return toast('Escribe o elige la compañía');const ft0=($('#n_ft').value||'').replace(',','.').replace(/[^0-9.]/g,''),id='j'+Date.now().toString(36);njob=false;$('#sheet').innerHTML='';JF.st=st;JF.s='todos';await saveJob({id,name:String(nm).toUpperCase(),state:st,created:new Date().toISOString(),...(co?{comp:co.toUpperCase()}:{}),...(ft0?{ft:ft0}:{}),...(NP.r||{})},{});jsel=id;return render()}
  if(g('#jdel')){if(!delJ){delJ=true;return render()}
    const j0=J.find(x=>x.id===jsel),ids=T.filter(t=>t.job===jsel).map(t=>t.id);J=J.filter(x=>x.id!==jsel);T=T.filter(t=>t.job!==jsel);jsel=null;delJ=false;render();
    if(db&&j0){try{for(const i of ids)await db.doc('tickets/'+i).delete();await db.doc('jobs/'+j0.id).delete()}catch{toast('No se pudo eliminar')}}return}
  if(g('#a_ok')){const j0=J.find(x=>x.id===($('#a_job')?$('#a_job').value:TS.a));if(!j0)return toast('Elige el trabajo');if(!(cap('tickets','c')||cap('alltk','c')))return toast('No tienes permiso para crear tickets');const blk=$('#a_mb')&&$('#a_mb').checked,nums=[...new Set((blk?$('#a_n').value:$('#a_n1').value).match(/\d{6,}/g)||[])];if(!nums.length)return toast('Pega un número de ticket');
    const dts={work:$('#a_w').value,upd:$('#a_u').value,exp:$('#a_e').value},ds=blk?'':($('#a_d').value||'').trim();if(!blk&&!ds)return toast('Escribe la descripción del ticket');if(!dts.work||!dts.upd||!dts.exp)return toast('Pon el Work date, el Update y la Expiración');if(typeof setLD==='function')setLD({w:dts.work,u:dts.upd,e:dts.exp});
    if(!blk&&T.some(t=>t.id===nums[0]))return toast('Ese ticket ya existe');
    const nw=(blk?nums:nums.slice(0,1)).filter(num=>!T.some(t=>t.id===num));if(!nw.length)return toast('Esos tickets ya existen');
    if(noEdit())return toast(OFFMSG);const bt=$('#a_ok');if(bt.dataset.busy)return;bt.dataset.busy='1';bt.disabled=true;bt.classList.add('busy');TS.saving=nw.length;bt.innerHTML='Guardando '+nw.length+' ticket'+(nw.length===1?'':'s')+'...';
    const now=new Date().toISOString(),objs=nw.map(num=>({id:num,num,job:j0.id,state:j0.state,addr:ds,status:'sin_revisar',resp:[],log:[{t:now,s:'creado',n:''}],...dts}));
    objs.forEach(o=>T.push(o));
    try{if(db){await db.setMany('tickets',objs.map(o=>{const x={...o};delete x.id;return [o.id,x]}));await saveJob(j0,{last:dts})}}
    catch(e){const ids=new Set(nw);T=T.filter(t=>!ids.has(t.id));TS.saving=0;const b2=$('#a_ok');if(b2){delete b2.dataset.busy;b2.disabled=false;b2.textContent='Guardar'}render();return toast('No se pudo guardar. Intenta de nuevo')}
    TS.saving=0;adding=false;if(view==='alltk'){TS.job=j0.id;TF.f=j0.nou?'nou':'act';TF.q=''}$('#sheet').innerHTML='';render();return toast(nw.length+' ticket'+(nw.length===1?'':'s')+' agregado'+(nw.length===1?'':'s'))}  if(g('#a_ok_old')){
    const nums=($('#a_n').value.match(/\d{6,}/g)||[]);if(!nums.length)return toast('Pega un número de ticket');
    for(const n of nums){if(T.some(t=>t.id===n))continue;
      await save({id:n,num:n,state:$('#a_s').value,member:$('#a_m').value.trim().toUpperCase(),addr:$('#a_d').value.trim(),status:'sin_revisar',resp:[],log:[]},{},'creado')}
    adding=false;$('#sheet').innerHTML='';return toast(nums.length+' ticket(s) agregado(s)')}
  const t=T.find(x=>x.id===sel);if(!t)return;
  if(el=g('[data-mk]')){const k=el.dataset.mk,a=String(t.mk||'').split(',').filter(Boolean).filter(x=>x!==k),on=mkOn(t,k),mk=(on?a:[...a,k]).join(',');if(k==='3h'&&!on)await save(t,{mk},ST['3hour'],'st:'+t.status);else await save(t,{mk});$('#sheet').innerHTML=vSheet();return}
  if(el=g('[data-st]')){const n=($('#note').value||'').trim().slice(0,300);await save(t,{status:el.dataset.st,note:n},ST[el.dataset.st],n);$('#sheet').innerHTML=vSheet();return}
  if(g('#t_mod')){const b=$('#t_mod');if(b.dataset.busy)return;const d=TD.id===t.id?TD.v:{},v=k=>String(d[k]!==undefined?d[k]:(t[k]||'')).trim();
    const num=v('num'),addr=v('addr'),work=v('work'),exp=v('exp');
    if(!num)return toast('Escribe el ticket original');if(!addr)return toast('Escribe la descripción del ticket');if(!work)return toast('Pon el Work date');if(!exp)return toast('Pon la Expiración');
    if(num!==t.num&&T.some(x=>x.id!==t.id&&x.num===num))return toast('Ese ticket ya existe');
    let u1=v('u1'),u2=v('u2'),u3=v('u3');if(!u1){u2='';u3=''}else if(!u2)u3='';
    const nw={num,u1,u2,u3,addr,work,upd:v('upd'),exp},ch={};Object.keys(nw).forEach(k=>{if(nw[k]!==String(t[k]||''))ch[k]=nw[k]});
    if(!Object.keys(ch).length)return toast('No hay cambios');
    b.dataset.busy='1';b.disabled=true;b.classList.add('busy');b.innerHTML=b.innerHTML.replace(/Modificar$/,'Guardando...');
    await save(t,ch,'modificado','');
    if(ch.work!==undefined||ch.upd!==undefined||ch.exp!==undefined){const jj=J.find(x=>x.id===t.job);if(jj)await saveJob(jj,{last:{...(jj.last||{}),work:nw.work,upd:nw.upd,exp:nw.exp}})}
    TD.id='';TD.v={};sel=null;adding=false;delArm=false;$('#sheet').innerHTML='';render();return toast('Cambios guardados')}
  if(g('#bmapa')){const dr=P(t).length>=2,jid=t.job,id=t.id;sel=null;adding=false;delArm=false;$('#sheet').innerHTML='';const nb=document.querySelector('nav button[data-v=mapa]');if(nb)nb.click();
    setTimeout(()=>{if(view!=='mapa')return;const nj=J.find(x=>x.id===jid);if(nj&&!inCo(nj)){CF.v='';try{localStorage.setItem('vma_cof','')}catch(x){}}MS.cur=jid;MS.q='';MS.hl=dr?new Set([id]):null;MS.qn=dr?'Tramo del ticket en verde':'Este ticket no tiene tramo dibujado';render();window.scrollTo(0,0);if(!dr)toast('Este ticket no tiene tramo dibujado')},200);return}
  if(g('#b811')){try{Promise.resolve(copyTxt(t.num)).catch(()=>{})}catch(e){}window.open('https://diglogix.com/ticketaction','_blank','noopener');toast('Ticket '+t.num+' copiado');return}
  if(g('#cp')){try{await navigator.clipboard.writeText(curN(t));toast('Número copiado')}catch{toast(t.num)}return}
  if(g('#r_add')){const co=$('#r_co').value.trim();if(!co)return toast('Escribe la compañía');
    await save(t,{resp:[...(t.resp||[]),{co,type:$('#r_ty').value.trim(),res:'Sin responder'}]},'compañía',co);$('#sheet').innerHTML=vSheet();return}
  if(g('#del')){if(!delArm){delArm=true;$('#del').textContent='Toca otra vez para eliminar';return}
    T=T.filter(x=>x.id!==t.id);sel=null;delArm=false;$('#sheet').innerHTML='';render();
    if(db){try{await db.doc('tickets/'+t.id).delete()}catch{toast('No se pudo eliminar')}}}
});
document.addEventListener('change',async e=>{
  const el=e.target;
  if(el.id==='c_proc'||el.id==='c_fin'){const j=J.find(x=>x.id===jsel);if(!j)return;await saveJob(j,{cat:el.checked?(el.id==='c_proc'?'proc':'fin'):'sin'});return}
  if(el.id==='filt'){filt=el.value;return render()}
  if(el.id==='m_job'){MS.cur=el.value;MS.pts=[];MS.draw=false;MS.nm=false;MS.tid='';return render()}
  if(el.id==='m_nm'){MS.nmv=el.value;return}
  if(el.id==='m_rot'){MS.rot=el.value;return}
  if(el.id==='m_file'&&el.files[0]){window.__fp=0;const r=await planUp(el.files[0]);const j=J.find(x=>x.id===(el.dataset.pj||MS.cur));if(r&&j){await saveJob(j,r);toast('Plano guardado');try{const L=await rpc('list',{});const jj=(L.jobs||[]).find(x=>x.id===j.id);const ok=!!(jj&&jj.plano_id===r.bg);showConn(ok?'Verificado: el plano ya esta guardado en tu hoja (codigo '+r.bg.slice(0,6)+'...)':'ATENCION: el plano se subio a Drive pero NO quedo anotado en la hoja Trabajos',ok)}catch(e){showConn('No pude verificar el plano: '+emsg(e),false)}}return}
  if(el.id==='n_file'&&el.files[0]){window.__fp=0;const r=await planUp(el.files[0]);if(r){NP.r=r;const m=$('#n_msg');if(m)m.textContent='Plano listo ✓'}return}
  if(el.id==='t_job'){TS.job=el.value;return render()}
  if(el.id==='m_sel'){MS.tid=el.value;MS.pts=[];MS.draw=false;return render()}
  const t=T.find(x=>x.id===sel);if(!t)return;
  if(el.dataset.d){tdSet(t,el);return}
  if(el.dataset.k){if(typeof setLD==='function')setLD({w:el.dataset.k==='work'?el.value:'',u:el.dataset.k==='upd'?el.value:'',e:el.dataset.k==='exp'?el.value:''});const L={work:'Work date',upd:'Update',exp:'Expiración'}[el.dataset.k];await save(t,{[el.dataset.k]:el.value},'fecha',L+': '+fd(el.value));const jj=J.find(x=>x.id===t.job);if(jj)await saveJob(jj,{last:{...(jj.last||{}),[el.dataset.k]:el.value}});$('#sheet').innerHTML=vSheet()}
  else if(el.dataset.ri!==undefined){const r=[...t.resp];r[+el.dataset.ri]={...r[+el.dataset.ri],res:el.value};await save(t,{resp:r},'respuesta',r[+el.dataset.ri].co+': '+el.value);$('#sheet').innerHTML=vSheet()}
  else if(el.id==='d_addr')tdSet(t,el);
});

document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.lblbtn'))window.__fp=Date.now()},true);
document.addEventListener('click',e=>{const o=e.target.closest&&e.target.closest('[data-open]');if(o)window.__sl=[...document.querySelectorAll('[data-open]')].map(x=>x.dataset.open)},true);
(()=>{const st=document.createElement('style');st.textContent='.sheet>div{touch-action:pan-y;overflow-x:hidden;overscroll-behavior-x:none}';document.head.appendChild(st);let sx=0,sy=0,ok=false;
document.addEventListener('touchstart',e=>{const t=e.target;ok=!!(sel&&!adding&&!njob&&t.closest&&t.closest('.sheet')&&!t.closest('input,select,textarea,button,a'));if(ok){sx=e.touches[0].clientX;sy=e.touches[0].clientY}},{passive:true});
document.addEventListener('touchend',e=>{if(!ok)return;ok=false;const c=e.changedTouches[0],dx=c.clientX-sx,dy=c.clientY-sy;if(Math.abs(dx)<70||Math.abs(dy)>Math.abs(dx)*0.6)return;
const L=window.__sl||[],i=L.indexOf(sel),n=i+(dx<0?1:-1);if(i<0||n<0||n>=L.length){if(i>=0)toast(dx<0?'Es el último ticket':'Es el primero');return}
sel=L[n];delArm=false;const s=$('#sheet');s.innerHTML=vSheet();const w=s.firstElementChild,b=w&&w.firstElementChild;if(w)w.style.animation='none';if(b){b.style.animation='none';b.scrollTop=0;b.animate([{transform:'translateX('+(dx<0?36:-36)+'px)',opacity:.15},{transform:'none',opacity:1}],{duration:170,easing:'ease-out'})}},{passive:true});
})();
document.addEventListener('change',e=>{if(e.target&&(e.target.id==='a_mi'||e.target.id==='a_mb')){const b=e.target.id==='a_mb'?e.target.checked:!e.target.checked,mi=document.getElementById('a_mi'),mb=document.getElementById('a_mb');mi.checked=!b;mb.checked=b;document.getElementById('a_ind').style.display=b?'none':'';document.getElementById('a_blk').style.display=b?'':'none'}if(e.target&&e.target.id==='n_cs'){const w=document.getElementById('n_co_w');if(w)w.style.display=e.target.value==='__new'?'flex':'none'}if(e.target&&e.target.id==='n_st'){const w=document.getElementById('n_stn_w');if(w)w.style.display=e.target.value==='__new'?'flex':'none'}});
window.__p=(window.__p||[]).concat('Pa5');