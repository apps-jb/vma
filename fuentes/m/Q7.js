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
  return `<a target='_blank' rel='noopener' href='https://www.google.com/maps?q=${encodeURIComponent(lat+','+lng)}' title='Abrir en el mapa' style='display:block;flex:none;position:relative;width:${sz}px;height:${sz}px;border-radius:14px;overflow:hidden;background:#d9d4cc;border:1px solid var(--line)'>${im}<span style='position:absolute;left:${h-7}px;top:${h-20}px;width:14px;height:14px;border-radius:50% 50% 50% 0;background:#d62f27;transform:rotate(-45deg);border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.4)'></span><i style='position:absolute;right:2px;bottom:0;font-size:8px;font-style:normal;color:#333;background:rgba(255,255,255,.7);padding:0 2px'>\u00a9 OSM</i></a>`}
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
const wrs=m=>{const a=pdt(m),b=pdt(addD(m,6));return a.getUTCDate()+(a.getUTCMonth()===b.getUTCMonth()?'':' '+MES[a.getUTCMonth()].slice(0,3))+'\u2013'+b.getUTCDate()+' '+MES[b.getUTCMonth()].slice(0,3)};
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
function attSet(r){AT.wk=(r.workers||[]).map(x=>({id:x.nombre,name:x.nombre,on:!/^(no|n|0|false|inactivo)$/i.test((x.activo||'').trim()),pago:x.pago||'',ocup:x.ocupacion||'',hist:(()=>{try{return JSON.parse(x.hist||'{}')||{}}catch(e){return{}}})()}));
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
const aTag=g=>aP(g)?(aMod(g)?`<span class='rp-new mod${rnBl()}'>Modificaci\u00f3n</span>`:`<span class='rp-new${rnBl()}'>Nuevo</span>`):'';
const chgBox=(raw,mod)=>{if(!mod)return '';let c=null;try{c=JSON.parse(raw||'')}catch(e){}if(!c)return '';const l=c.l||[];
  return `<div class='chg'><div class='chg-h'><b>\u270e Qu\u00e9 se modific\u00f3</b><i>${esc(c.por||'')}${c.cuando?' \u00b7 '+esc(rpStamp(c.cuando)):''}</i></div>${l.length?l.map(x=>`<div class='chg-r'><span>${esc(x.k)}</span><u>${esc(x.a)}</u><em>\u2192</em><b>${esc(x.d)}</b></div>`).join(''):`<div class='chg-r'><span>Se guard\u00f3 sin cambiar datos</span></div>`}</div>`};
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
    const sec=(t,l,ic)=>`<div class='rp-sec'>${ic} ${t} <i>${l.length} reporte${l.length===1?'':'s'}</i></div>`+(l.length?l.map(card).join(''):`<div class='card as-empty'>Sin reportes de ${t.toLowerCase().slice(0,-1)||''}</div>`);
    return `<button data-rday='' style='padding:8px 14px;margin-bottom:6px'>‹ Semana</button><h1 style='margin:4px 0 0'>${esc(cap1(fdlong(d)))}</h1>${d===hoy?`<p class='mut' style='margin:2px 0'>Hoy</p>`:''}${newBtn}<div class='rp-tiles' style='grid-template-columns:repeat(3,1fr)'><div class='rp-tl'><b style='color:#1f9d55'>${en.length}</b><span>Entradas</span></div><div class='rp-tl'><b style='color:var(--bad)'>${sa.length}</b><span>Salidas</span></div><div class='rp-tl'><b>${new Set(en.flatMap(g=>g.names)).size}</b><span>Trabajadores</span></div></div>${sec('Entradas',en,IC_IN)}${sec('Salidas',sa,IC_OUT)}`}
  if(!R.length)return hdrNew(head,nb)+`<div class='card as-empty'>Aún no hay reportes.</div>`;
  if(!RS.wk||!R.some(g=>monOf(g.fecha)===RS.wk)){RS.wk='';return hdrNew(head,nb)+`<p class='mut' style='margin-top:6px'>Toca una semana para ver sus reportes.</p>`+wkCards(R,'data-wkc',aP)}
  const days=[...new Set(R.map(g=>g.fecha))].filter(d=>monOf(d)===RS.wk).sort().reverse();
  return hdrNew(head,nb)+wkHead(RS.wk,'data-wkb')+days.map(d=>{const dr=R.filter(g=>g.fecha===d),ne=dr.filter(g=>g.tipo==='entrada').length,ns=dr.length-ne;
    const dt=pdt(d);return `<div class='rp-day' data-rday='${d}'><div class='rp-dt'><b>${dt.getUTCDate()}</b><span>${MESL[dt.getUTCMonth()].slice(0,3)}</span></div><div class='rp-dm'><b>${esc(cap1(DNL[(dt.getUTCDay()+6)%7]))}${d===hoy?' \u00b7 Hoy':''}</b><div>Semana ${isoW(d)}</div>${dr.some(g=>aP(g)&&!aMod(g))?"<span class='rp-new'>Nuevo</span>":''}${dr.some(g=>aP(g)&&aMod(g))?"<span class='rp-new mod'>Modificaci\u00f3n</span>":''}<div class='rp-pills'><span class='rp-pl g'>${IC_IN} ${ne} entrada${ne===1?'':'s'}</span><span class='rp-pl rd'>${IC_OUT} ${ns} salida${ns===1?'':'s'}</span></div></div></div>`}).join('')+(AT.cached?`<p class='mut'>Datos guardados el ${esc(fmtWhen(AT.when))}</p>`:'')}
function vForm(){
  const E=RF.edit?atReports().find(g=>g.rid===RF.edit):null;
  if(RF.edit&&!E){RF.open=false;RF.edit=null;return vLista()}
  if(E&&RF.eInit!==E.rid){RF.eInit=E.rid;RF.tipo=E.tipo;RF.ty=true;RF.hora=E.hora;RF.tt=true;RF.fecha=E.fecha;RF.obs=E.obs||'';RF.sel=new Set(E.names)}
  if(!E&&!RF.ty)RF.tipo=new Date().getHours()<12?'entrada':'salida';
  if(!E&&!RF.tt)RF.hora=nowHM();
  RF.rep=E?E.rep:(ME.nombre||ME.correo||'');
  const canD=hasF(),hoy=hoyS(),f=(canD&&RF.fecha)?RF.fecha:(E?E.fecha:hoy),tipo=RF.tipo,can=E?cap('rep','e'):cap('rep','c');
  const head=`<button data-rback style='padding:8px 14px;margin-bottom:6px'>‹ Volver</button><h1 style='margin:4px 0'>${E?'Editar reporte':'Nuevo reporte'}</h1><p class='mut' style='margin-top:0'>${E?'Los cambios (hora, fecha, tipo, observación y trabajadores) se aplican a todo el reporte':'Entrada y salida de trabajadores'}</p>`;
  if(!AT.ok)return head+`<div class='card as-empty'>${AT.err?esc(AT.err):'Cargando trabajadores...'}</div>`;
  const inRep=n=>E&&E.names.includes(n);
  const ws=AT.wk.filter(w=>w.on||inRep(w.id)).sort(byName),tr=AT.as.filter(r=>r.fecha===f),has=(id,t)=>tr.find(r=>r.wid===id&&r.tipo===t&&(!E||ridOf(r)!==E.rid));
  const elig=w=>tipo==='entrada'||!!tr.find(r=>r.wid===w.id&&r.tipo==='entrada');
  const q=RF.q.trim().toLowerCase(),vis=ws.filter(w=>elig(w)&&(!q||w.name.toLowerCase().includes(q)));
  [...RF.sel].forEach(id=>{if(!ws.some(w=>w.id===id)||has(id,tipo)||!elig({id}))RF.sel.delete(id)});
  const n=RF.sel.size,dl=cap1(fdlong(f)),pool=ws.filter(elig);
  const chips_unused=vis.map(w=>{const h=has(w.id,tipo),on=RF.sel.has(w.id);return `<button class='as-chip ${on?'on':''} ${h?'dis':''}' data-rw='${esc(w.id)}'>${on?'✓ ':''}${esc(w.name)}${h?`<small>✓ ${esc(h.hora)}</small>`:''}</button>`}).join('');
  const rows=vis.map(w=>{const h=has(w.id,tipo),on=RF.sel.has(w.id);return `<button class='wd-r ${on?'on':''} ${h?'dis':''}' data-rw='${esc(w.id)}'><span class='wd-ck'>${on?'\u2713':''}</span><span class='wd-nm'>${esc(w.name)}</span>${h?`<small>ya tiene ${esc(h.hora)}</small>`:''}</button>`}).join('');
  const selw=ws.filter(w=>RF.sel.has(w.id)).map(w=>`<button class='wd-tag' data-rw='${esc(w.id)}'>${esc(w.name)} <b>\u00d7</b></button>`).join('');
  const segDis='';
  return head+
`<div class='rp-seg'><button ${segDis} data-rt='entrada' class='${tipo==='entrada'?'on':''}'>${IC_IN} Entrada</button><button ${segDis} data-rt='salida' class='${tipo==='salida'?'on':''}'>${IC_OUT} Salida</button></div>
<div class='rp-fc'><div class='g2'><div><div class='rp-lb'>Fecha</div>${canD?`<input id='rp_fecha' type='date' value='${esc(f)}' max='${esc(hoy)}' style='width:100%'>`:`<div class='as-lock'>${IC_LOCK} ${f===hoy?'Hoy · ':''}${esc(dl)}</div>`}</div><div><div class='rp-lb'>Hora</div><input id='rp_hora' type='time' value='${esc(RF.hora)}' style='width:100%'></div></div></div>
<div class='rp-fc'><div class='rp-lb'>${IC_USER}Trabajadores<i>${n} de ${pool.length}</i></div>
${ws.length&&!pool.length?`<p class='mut'>Todav\u00eda nadie tiene entrada ese d\u00eda. Primero registra la entrada.</p>`:ws.length?`<button id='rp_wd' class='wd-bt ${RF.dd?'open':''}'><span>${n?n+' seleccionado'+(n>1?'s':''):'Elegir trabajadores'}</span><svg viewBox='0 0 24 24' width='18' height='18' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M6 9l6 6 6-6'/></svg></button>${RF.dd?`<div class='wd-pn'><input id='rp_q' placeholder='Buscar trabajador' value='${esc(RF.q)}'><div class='wd-ac'><button id='rp_all'>Elegir todos</button><button id='rp_none'>Ninguno</button></div><div class='wd-ls'>${rows||`<span class='mut' style='padding:10px'>Sin resultados</span>`}</div><button id='rp_wdok' class='p wd-ok'>Listo${n?' ('+n+')':''}</button></div>`:''}${selw?`<div class='wd-sel'>${selw}</div>`:''}`:`<p class='mut'>Todav\u00eda no hay trabajadores. Ag\u00e9galos en la Base de Datos, pesta\u00f1a Trabajadores (columna nombre).</p>`}</div>
<div class='rp-fc'><div class='rp-lb'>Quién hace el reporte</div><div class='as-lock'>${IC_LOCK} ${esc(RF.rep||'—')}</div><div class='rp-lb' style='margin-top:12px'>Observaciones</div><textarea id='rp_obs' placeholder='Opcional'>${esc(RF.obs)}</textarea></div>
${RF.geoErr?`<div class='card' style='border-color:var(--bad)'><b style='color:var(--bad)'>Falta la ubicaci\u00f3n</b><p style='margin:6px 0'>${RF.geoErr==='old'?'Esta app no est\u00e1 al d\u00eda para pedir la ubicaci\u00f3n. Pide al administrador que suba a GitHub los archivos index.html y sw.js m\u00e1s nuevos, y vuelve a abrir la app.':RF.geoErr==='unavailable'?'Este aparato no permite obtener la ubicaci\u00f3n.':'Activa la ubicaci\u00f3n y permite que la app VMA la use (en el iPhone: Ajustes \u203a Privacidad \u203a Localizaci\u00f3n). Luego toca Reintentar.'}</p><button id='rp_geo' class='p' style='width:100%'>Reintentar ubicaci\u00f3n</button></div>`:''}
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
  const opts=weeks.map(m=>`<option value='${m}' ${wsel.length===1&&wsel[0]===m?'selected':''}>S${isoW(m)} \u00b7 ${wrs(m)}${m===hm?' \u25cf':''}</option>`).join('')+`<option value='all' ${AV.wk==='all'?'selected':''}>Todas las semanas</option>`;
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
      body+=`<div class='card as-card'><div class='as-hd' data-awk='${esc(key)}'>${IC_USER}<span style='min-width:0'>Semana ${isoW(wm)} · <b class='nm'>${esc(w.name)}</b> · ${dayTxt(dias,hrs)}</span>${canPay()&&(((AT.wk.find(x=>x.id===w.id)||{}).hist)||{})['c'+wm]?`<span class='as-ok' title='Cierre hecho' aria-label='Cierre hecho'><svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'><path d='m5 12.5 4.5 4.5L19 7.5'/></svg></span>`:''}${canPay()?`<button class='as-calc' data-pay='${esc(key)}' aria-label='Calcular pago' title='Calcular pago'>${IC_CALC}</button>`:''}</div><div class='as-strip'>${strip}</div>
${open?mine.map(d=>dayRow(d)).join(''):`<div class='mut' style='text-align:center;padding:6px 0 10px;font-size:13px'>Toca el nombre para ver los días</div>`}</div>`});
    if(wsel.length===1&&!AV.sel.size&&!AV.f){const sin=scope.filter(w=>!people.includes(w)&&w.on);if(sin.length)body+=`<p class='mut'>Sin registros: ${esc(sin.map(w=>w.name).join(', '))}</p>`}});
  const mgr='';
  return `<div class='row' style='align-items:center;gap:10px'><h1 style='margin:0'>Panel Admin</h1><span style='display:flex;gap:8px'>${tb}</span></div>`+`<p class='mut' style='margin-top:6px'>Horas por día, según la entrada y la salida que reportan los supervisores.${AT.cached?` <b>Datos guardados el ${esc(fmtWhen(AT.when))}.</b>`:''}</p>
<div class='as-wk2'><div class='as-wk'><button data-aw-prev aria-label='Semana anterior'>‹</button><select id='as_wk' aria-label='Semana'>${opts}</select><button data-aw-next aria-label='Semana siguiente'>›</button></div>
<button id='as_ws' class='as-sel' aria-label='Elegir trabajador'><span class='lb'>${AV.sel.size?`<i class='av'>${esc(ini((act.find(w=>AV.sel.has(w.id))||{name:'?'}).name))}</i><b>${esc((act.find(w=>AV.sel.has(w.id))||{name:''}).name)}</b>`:`${IC_USER}<b>Todos</b>`}</span><span class='cv'>▾</span></button></div>
<div class='as-kpi'>${AV.sel.size?`<div><b>${dayTxt(dtot,htot)}</b><span>trabajados</span></div><div><b>${sd.length}</b><span>días con registro</span></div>`:''}<div ${cnt.r?`data-kr='1' style='border-color:var(--bad);cursor:pointer${AV.f==='r'?";background:color-mix(in srgb,var(--bad) 12%,var(--card))":''}'`:''}><b ${cnt.r?"style='color:var(--bad)'":''}>${cnt.r||0}</b><span>por revisar${cnt.r?(AV.f==='r'?' \u2715':' \u203a'):''}</span></div></div>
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
  let g=null;if(!ed){g=RF.geo||(await getGeo(30000));if(!g){RF.sending=false;RF.geoErr=GEOWHY||'denied';rr(true);return toast('Falta la ubicaci\u00f3n: no se envi\u00f3 el reporte')}RF.geoErr=''}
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
  if(g('#rp_geo')){const b=g('#rp_geo');b.textContent='Buscando ubicaci\u00f3n...';const gg=await getGeo(25000);if(gg){RF.geo=gg;RF.geoErr='';toast('Ubicaci\u00f3n lista')}else RF.geoErr=GEOWHY||'denied';return rr(true)}
  if(g('#rp_new')){RF.dd=false;RF.open=true;RF.edit=null;RF.eInit='';RF.sel=new Set();RF.ty=false;RF.tt=false;RF.obs='';RF.q='';RF.fecha=RS.day||'';geoWarm();window.scrollTo(0,0);return rr(true)}
  if(g('[data-wkb]')){RS.wk='';window.scrollTo(0,0);return rr(true)}
  if(el=g('[data-wkc]')){RS.wk=el.dataset.wkc;window.scrollTo(0,0);return rr(true)}
  if(el=g('[data-rday]')){if(!el.dataset.rday&&RS.day)RS.wk=monOf(RS.day);RS.day=el.dataset.rday;window.scrollTo(0,0);return rr(true)}
  if(el=g('[data-ra]')){const k=el.dataset.ra;if(!RS.cl.has(k)){RS.cl.add(k);RS.ox.delete(k)}else{RS.cl.delete(k);RS.ox.add(k);rnOpenedA(k)}return rr(true)}
  if(el=g('[data-re]')){RF.dd=false;RF.open=true;RF.edit=el.dataset.re;RF.eInit='';RF.q='';RF.arm=false;window.scrollTo(0,0);return rr(true)}
  if(g('[data-rback]')){RF.open=false;RF.edit=null;RF.eInit='';RF.arm=false;return rr(true)}
  if(g('#rp_del')){if(offNow())return toast(OFFMSG);return confirmDel('Se borrar\u00e1 este reporte de asistencia completo. No se puede deshacer.',()=>atDoDel(RF.edit))}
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
const wkCan=()=>cap('asis','c')||cap('asis','e');
function wkHtml(){const canA=cap('asis','c'),canE=cap('asis','e');
  const all=AT.wk.slice().sort(byName),n=all.filter(w=>w.on).length;
  return `<div><div class='row'><b style='font-size:20px'>Trabajadores</b><button id='wk_x'>Cerrar</button></div><p class='mut' style='margin:4px 0 8px'>${n} activo${n===1?'':'s'}${AT.cached?' · sin conexión':''}</p>
${canA?`<div class='card'><div class='mut' style='margin-bottom:4px'>Agregar: pega los nombres, uno por línea.</div><textarea id='wk_txt' placeholder='Miguel D&#10;Juan P&#10;Luis R'>${esc(WK.txt)}</textarea><button id='wk_add' class='p' style='width:100%;margin-top:8px'>Agregar trabajadores</button></div>`:''}
<div class='card'>${all.map(w=>WK.ren===w.id?`<div class='row' style='padding:6px 0;border-top:1px solid var(--line);gap:6px'><input id='wk_rn' value='${esc(WK.rv)}' style='flex:1;min-width:0'><button data-wksave='${esc(w.id)}' class='p' style='padding:8px 12px'>Guardar</button><button data-wkcan style='padding:8px 12px'>✕</button></div>`:`<div style='border-top:1px solid var(--line);padding:6px 0'><div class='row' style='gap:6px'><span style='flex:1;min-width:0;${w.on?'':'opacity:.5'}'>${esc(w.name)}${w.on?'':' (inactivo)'}</span>${canE?`<button data-wken='${esc(w.id)}' style='padding:6px 12px;font-size:13px'>Editar</button><button data-wko='${esc(w.id)}|${w.on?'no':'si'}' style='padding:6px 12px;font-size:13px'>${w.on?'Quitar':'Reactivar'}</button>`:''}</div>${ocuHtml(w,canE)}</div>`).join('')||`<p class='mut'>Todavía no hay trabajadores.</p>`}</div></div>`}
function wkPaint(){let d=$('#wkmod');if(!d)return;const ae=document.activeElement;if(ae&&d.contains(ae)&&/^(INPUT|TEXTAREA)$/.test(ae.tagName))return;const y=d.scrollTop;d.innerHTML=wkHtml();d.scrollTop=y}
async function wkOpen(){let d=$('#wkmod');if(!d){d=document.createElement('div');d.id='wkmod';d.className='sheet';d.style.zIndex=45;document.body.appendChild(d)}WK.ren='';d.innerHTML=wkHtml();await attLoad(true);wkPaint()}
async function wkRun(opt,call,okMsg){AT.pend++;opt();wkPaint();
  try{const r=await call();if(!r.ok)throw new Error(r.error||'No se pudo');if(okMsg)toast(typeof okMsg==='function'?okMsg(r):okMsg)}
  catch(e){toast(emsg(e));AT.pend--;AT.force=true;AT.v='';await attLoad(true);wkPaint();return}
  AT.pend--;AT.v='';cput('pl:asis',{when:Date.now(),r:{workers:AT.wk.map(w=>({nombre:w.name,activo:w.on?'':'no',pago:w.pago||'',ocupacion:w.ocup||'',hist:JSON.stringify(w.hist||{})})),rows:AT.as.map(x=>({id:x.id,fecha:x.fecha,hora:x.hora,tipo:x.tipo,trabajador:x.name,reporta:x.rep,reporte:x.rid,obs:x.obs,lat:x.lat,lng:x.lng,correo:x.mail,creado:x.at})),hoy:AT.hoy}});
  rr(false)}
document.addEventListener('click',async e=>{const g=s=>e.target.closest&&e.target.closest(s);let el;
  if(g('#drw_wk')){drawer(false);return wkOpen()}
  if(g('#as_wk_btn'))return wkOpen();
  if(g('#wk_x')){const d=$('#wkmod');if(d)d.remove();rr(true);return}
  if(!$('#wkmod'))return;
  if(g('#wk_add')){if(offNow())return toast(OFFMSG);const names=[...new Set(($('#wk_txt').value||'').split(/[\n,;]+/).map(x=>x.replace(/\s+/g,' ').trim()).filter(Boolean))];if(!names.length)return toast('Escribe al menos un nombre');
    const have=new Set(AT.wk.map(w=>w.name.toLowerCase())),nw=names.filter(x=>!have.has(x.toLowerCase()));WK.txt='';const ta=$('#wk_txt');if(ta)ta.value='';
    return wkRun(()=>{nw.forEach(x=>AT.wk.push({id:x,name:x,on:true}));AT.wk.forEach(w=>{if(!w.on&&names.some(x=>x.toLowerCase()===w.name.toLowerCase()))w.on=true})},()=>rpc('wk_add',{names}),r=>r.n+' agregado'+(r.n===1?'':'s')+(r.rep?' ('+r.rep+' ya existía'+(r.rep===1?'':'n')+')':''))}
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
function payWeek(wid,wm){const w=AT.wk.find(x=>x.id===wid)||{id:wid,name:wid,pago:''},V=rateFor(w,wm);
  const days=atDays().filter(d=>d.wid===wid&&monOf(d.fecha)===wm).sort((a,b)=>a.fecha.localeCompare(b.fecha));
  let tot=0,dias=0,hrs=0,rev=0;
  const rows=days.map(d=>{const v=payDay(d,V);tot+=v;if(d.cat==='c'||d.cat==='x')dias++;else if(d.cat==='m')dias+=.5;else if(d.cat==='h')hrs+=d.h;if(d.cat==='r'||d.cat==='o')rev++;return{d,v}});
  return{w,V,rows,tot:cents(tot),dias,hrs,rev}}
const tm=x=>x==null?'-':pad2(Math.floor(x/60))+':'+pad2(x%60);
function payWeeks(){const wm=PY.wm;return 'Semana '+isoW(wm)+' · '+wrange(wm)}
const PYSI="<svg viewBox='0 0 24 24' width='22' height='22' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z'/><path d='M14 3v5h5M8 12h8M8 16h8M12 11v9'/></svg>";
const pyTop=(ti,cl,on)=>`<div class='row' style='gap:8px'><b style='font-size:20px;flex:1;min-width:0'>${ti}</b><button id='py_pdf' class='py-pdf' aria-label='Ver PDF' title='Ver vista previa del PDF' ${on?'':'disabled'}>${typeof PDFI==='string'?PDFI:'PDF'}</button><button id='py_sh' class='py-pdf' aria-label='Exportar a Google Sheets' title='Exportar a Google Sheets' ${on?'':'disabled'}>${PYSI}</button><button id='py_x' style='padding:8px 14px;font-size:14px'>${cl}</button></div>`;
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
<div class='card'><div style='font-size:22px;font-weight:800'>${esc(x.w.name)}</div><div class='mut' style='margin:8px 0 4px;font-weight:700'>Pago por día ($)</div><div class='row' style='gap:8px'><input id='py_in' inputmode='decimal' value='${x.V?esc(String(x.V)):''}' placeholder='Ej. 120' style='flex:1;min-width:0'><button id='py_sv' class='p' style='padding:10px 16px'>Guardar</button></div><div class='mut' style='font-size:12px;margin-top:6px'>Solo cambia esta semana. Las dem\u00e1s semanas con valor no se tocan; las nuevas sin valor heredan el \u00faltimo.</div></div>
<div class='card' style='padding:0;overflow:hidden'><div style='display:grid;grid-template-columns:1.3fr .8fr .8fr 1fr;gap:6px;padding:10px 12px;font-size:12px;font-weight:800;background:var(--acc);color:#fff'><span>Día</span><span>Entrada</span><span>Salida</span><span style='text-align:right'>Valor</span></div>
${x.rows.length?x.rows.map(({d,v},q)=>{const c=CATS[d.cat];return `<div style='display:grid;grid-template-columns:1.3fr .8fr .8fr 1fr;gap:6px;padding:10px 12px;align-items:center;border-top:1px solid var(--line);${q%2?'':'background:color-mix(in srgb,var(--line) 22%,transparent)'}'><span><b>${esc(fdl(d.fecha))}</b><div style='font-size:12px;color:${c.c};font-weight:700'>${esc(c.n)}${d.h?' · '+fh(d.h)+' h':''}</div></span><span>${tm(d.in)}</span><span>${tm(d.out)}</span><b style='text-align:right;font-size:16px'>${d.cat==='r'||d.cat==='o'||!x.V?'—':money(v)}</b></div>`}).join(''):`<div class='as-empty'>Sin registros esta semana.</div>`}
<div style='display:flex;align-items:center;justify-content:space-between;padding:14px 14px;border-top:2px solid var(--acc);background:color-mix(in srgb,var(--acc) 9%,var(--card))'><b style='font-size:16px'>Total a pagar</b><b style='font-size:26px'>${x.V?money(x.tot):'—'}</b></div></div>
${x.rev?`<p style='color:var(--bad);margin:6px 2px'>Hay ${x.rev} día${x.rev===1?'':'s'} por revisar. No se pagan hasta corregir el reporte.</p>`:''}${x.V?'':`<p class='mut' style='color:#c27f05;margin:6px 2px'>Escribe cuánto se le paga por día y toca Guardar para ver el total.</p>`}
</div>`}
function payPaint(){const d=$('#paymod');if(!d)return;const ae=document.activeElement;if(ae&&d.contains(ae)&&ae.tagName==='INPUT')return;const y=d.scrollTop;d.innerHTML=payHtml();d.scrollTop=y}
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
    const gran=cents(all.reduce((s,x)=>s+x.tot,0)),rows=[['Payroll Semana '+isoW(PY.wm)],[wrange(PY.wm)],[],['Trabajador','Pago por d\u00eda','D\u00edas trabajados','Por revisar','Total']];
    all.forEach(x=>rows.push([x.w.name,x.V||'Sin valor',dayTxt(x.dias,x.hrs),x.rev||0,x.V?x.tot:'']));
    rows.push(['Total payroll de la semana','','','',gran]);return{title:'Payroll Semana '+isoW(PY.wm),rows,hdr:[4],tot:[rows.length],ttl:[1]}}
  const x=payWeek(PY.wid,PY.wm),ph=cents(x.V/9),rows=[['Pago Semana '+isoW(PY.wm)+' - '+x.w.name],[wrange(PY.wm)],['Pago por d\u00eda',x.V||'Sin valor'],[],['D\u00eda','Entrada','Salida','Tipo','Horas','Valor','Detalle']];
  x.rows.forEach(({d,v})=>{let det='';if(x.V>0&&d.cat==='h')det=fh(d.h)+' h trabajadas x '+money(ph)+' por hora = '+money(v);if(x.V>0&&d.cat==='x'){const ex=Math.max(0,d.h-9);det='9 h normales = '+money(x.V)+' + '+fh(ex)+' h extras x '+money(ph)+' por hora = '+money(cents(ex*x.V/9))}
    rows.push([fdl(d.fecha),tm(d.in),tm(d.out),CATS[d.cat].n,d.h?d.h:'',d.cat==='r'||d.cat==='o'||!x.V?'':v,det])});
  rows.push(['Total a pagar','','','','',x.tot,'']);return{title:'Pago Semana '+isoW(PY.wm)+' '+x.w.name,rows,hdr:[5],tot:[rows.length],ttl:[1]}}
async function paySheet(){if(offNow())return toast(OFFMSG);const b=$('#py_sh');let o;try{o=payRows()}catch(e){return toast('No se pudo preparar la hoja')}
  if(b){b.disabled=true;b.classList.add('busy')}toast('Creando la hoja de Google...');
  try{const r=await rpc('pay_sheet',{title:o.title,rows:o.rows,hdr:o.hdr,tot:o.tot,ttl:o.ttl});if(!r.ok)throw new Error(r.error||'No se pudo crear');
    const old=$('#pysh');if(old)old.remove();const v=document.createElement('div');v.id='pysh';v.style.cssText='position:fixed;inset:0;z-index:60;background:rgba(10,5,2,.7);display:flex;align-items:center;justify-content:center;padding:20px';
    v.innerHTML=`<div class='card' style='max-width:380px;width:100%;text-align:center'><div style='font-size:34px'>\u2705</div><b style='font-size:18px'>Hoja creada</b><p class='mut' style='margin:8px 0 14px'>${esc(o.title)}${r.msg?'<br>'+esc(r.msg):''}</p><a class='p' target='_blank' rel='noopener' href='${esc(r.url)}' style='display:block;padding:12px;border-radius:12px;text-decoration:none;font-weight:800'>Abrir en Google Sheets</a><button id='pysh_x' style='margin-top:10px;width:100%'>Cerrar</button></div>`;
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
    const v=($('#py_in').value||'').replace(',','.').replace(/[^0-9.]/g,'');const sem=PY.wm;const sb=$('#py_sv');if(sb){sb.disabled=true;sb.textContent='Guardando...'}
    const fz={};atDays().filter(d=>d.wid===w.id).map(d=>monOf(d.fecha)).filter((m,i,a)=>a.indexOf(m)===i&&m!==sem).forEach(m=>{if(!((w.hist||{})[m])){const r0=rateFor(w,m);if(r0>0)fz[m]=String(r0)}});
    await wkRun(()=>{w.hist=Object.assign({},w.hist||{},fz);if(v===''){delete w.hist[sem];delete w.hist['c'+sem]}else{w.hist[sem]=v;w.hist['c'+sem]='1'}},()=>rpc('wk_set',{nombre:w.name,pago:v,sem,fz}),'Pago guardado solo para esta semana');payPaint()}
},true);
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
