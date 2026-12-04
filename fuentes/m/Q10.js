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
b.onclick=async()=>{if(b.dataset.bz)return;b.dataset.bz='1';b.classList.add('spin');const t0=Date.now();try{await soft()}catch(e){}if(!W&&!REPLAY&&navigator.onLine!==false){try{window.top.location.reload()}catch(e){location.reload()}return}const w=Math.max(0,900-(Date.now()-t0));await new Promise(r=>setTimeout(r,w));b.classList.remove('spin');delete b.dataset.bz;let off=false;try{off=navigator.onLine===false||FC||CERR}catch(e){}try{toast(off?'Sin conexi\u00f3n con la base de datos. Se intentar\u00e1 de nuevo solo.':'\u2713 Todo actualizado')}catch(e){}};th.parentNode.insertBefore(b,th);return true};if(!add()){let n=0;const t=setInterval(()=>{if(add()||++n>40)clearInterval(t)},250)}})();

;(()=>{let d=0;document.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('#rp_save'))d=Date.now()},true);
document.addEventListener('pointerup',e=>{if(!d||!(e.target.closest&&e.target.closest('#rp_save')))return;const t=d;d=0;setTimeout(()=>{if((window.__rps||0)<t){window.__rps=Date.now();try{rpSave()}catch(x){}}},350)},true)})();
;(()=>{const css=document.createElement('style');css.textContent="#vma-rl{position:relative}#vma-dot{position:absolute;right:5px;top:5px;width:10px;height:10px;border-radius:50%;border:2px solid #2f2016;background:#1fcf6a;transition:background .3s}#vma-dot.y{background:#f2b705}#vma-dot.r{background:#e5392f}";document.head.appendChild(css);
setInterval(()=>{const b=document.getElementById('vma-rl');if(!b)return;let d=document.getElementById('vma-dot');if(!d){d=document.createElement('span');d.id='vma-dot';b.appendChild(d)}
let c='';try{if(navigator.onLine===false)c='r';else if(FC||CERR)c='y'}catch(e){}d.className=c;b.title=c==='r'?'Sin internet':c==='y'?'Sin conexi\u00f3n con la base de datos':'Conectado'},1000)})();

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
const busy=()=>{try{return !!((typeof sel!=='undefined'&&sel)||(typeof adding!=='undefined'&&adding)||(typeof RPS!=='undefined'&&RPS.open)||(typeof RF!=='undefined'&&RF.open)||document.querySelector('#pdfed,#u_ok,#jpick:not([hidden])'))}catch(e){return false}};
const reopen=()=>{if(typeof vmaSoft!=='function')return;vmaSoft();
  if(!busy()&&!(typeof W!=='undefined'&&W)){setTimeout(()=>{try{window.top.location.reload()}catch(e){location.reload()}},1200)}};
document.addEventListener('visibilitychange',()=>{if(document.hidden){h=Date.now();return}
  const t=h;h=0;if(!t||Date.now()-t<120000||!ME||navigator.onLine===false)return;
  if(busy()){try{FC=false;CERR=false;FORCE=1;LV='';lastW=0;pull(true)}catch(e){}try{AT.when=0;attLoad(true)}catch(e){}try{RP.when=0;RP.force=true;rpLoad(true)}catch(e){}return}
  reopen()})})();
