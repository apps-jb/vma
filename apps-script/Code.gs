/* ============ TICKETS 811 — Google Apps Script ============
   1) Abre tu Hoja de cálculo > Extensiones > Apps Script. Pega este archivo.
   2) Crea 4 archivos HTML llamados Index, Js1, Js2 y Js3 y pega en cada uno su contenido.
   3) Ejecuta la función "preparar" una vez y acepta los permisos.
   4) Implementar > Nueva implementación > Aplicación web.
      Ejecutar como: Yo. Quién tiene acceso: "Cualquier usuario con cuenta de Google"
      (o solo las personas que tú elijas). Copia la URL /exec: ahí abres la app.            */

const SHEET_ID = '';   // Déjalo vacío si abriste Apps Script desde tu hoja (Extensiones > Apps Script).
                       // Si creaste el script en script.google.com, pega aquí el ID de la hoja (lo que hay entre /d/ y /edit en su dirección).
const TOKEN = 'CAMBIA-ESTA-CLAVE';   // solo se usa si abres la app desde otro sitio web
const SCHEMA = {
  Trabajos: ['id','nombre','estado','creado','no_updates','ult_work','ult_update','ult_exp','plano_id','plano_alto','calles','categoria','ft','pdf_id','pdf_nombre','compania','anot_id','anot_por','anot_cuando','tel_miembros','precio_ft'],
  Usuarios: ['correo','nombre','rol','clave','trabajos','pestanas','ve','permisos','trabajador'],
  Trabajadores: ['nombre','activo','pago','hist','ocupacion'],
  Reportes: ['id','fecha','supervisores','compania','trabajo','responsable','grupos','obs_final','modificado','mod_por','creado','creado_por','visto','cambios','procesado','del_pide'],
  Avisos: ['id','fecha','hora','titulo','texto','creado'],
  Companias: ['nombre'],
  Contratistas: ['nombre'],
  Oficios: ['nombre'],
  Roles: ['rol','ve','permisos','nombre','custom'],
  Asistencia: ['id','fecha','hora','tipo','trabajador','reporta','obs','lat','lng','correo','creado','reporte','modificado','mod_por','visto','cambios','procesado','del_pide'],
  Driles:   ['id','fecha','drill','descripcion','monto','invoice','inv_id','comentarios','responsable','creado','creado_por'],
  Drills:   ['id','nombre','hist'],
  Tickets:  ['id','trabajo_id','estado','numero_original','update1','update2','update3','estatus','work','update','expiracion','descripcion','nota','tramo','respuestas','historial','actualizado','marcas']
};

var LIBRO_ = null;
function libro_() {
  if (LIBRO_) return LIBRO_;
  var ss = SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActive();
  if (!ss) throw new Error('El script no está unido a una hoja. Ábrelo desde Extensiones > Apps Script de tu hoja, o escribe el ID de la hoja en SHEET_ID.');
  LIBRO_ = ss;
  return ss;
}

function pestana_(ss, n) {            // busca la pestaña; si no existe, la crea
  var sh = ss.getSheetByName(n);
  if (sh) return sh;
  try { return ss.insertSheet(n); }
  catch (e) {
    throw new Error('No pude crear la pestaña "' + n + '" (' + e.message + '). Créala tú a mano: toca el + de abajo a la izquierda y ponle exactamente el nombre ' + n + '. Después ejecuta "preparar" otra vez.');
  }
}

function preparar() {
  const ss = libro_();
  Object.keys(SCHEMA).forEach(function (n) {
    const sh = pestana_(ss, n), c = SCHEMA[n];
    sh.getRange(1, 1, sh.getMaxRows(), c.length).setNumberFormat('@');   // todo como texto
    sh.getRange(1, 1, 1, c.length).setValues([c]).setFontWeight('bold');
    sh.setFrozenRows(1);
  });
  carpeta_();
  Logger.log('Listo: las pestañas Trabajos y Tickets tienen sus columnas.');
}

function diagnostico() {              // ejecútala y copia lo que sale en "Registro de ejecución"
  try {
    var ss = libro_();
    Logger.log('Hoja: ' + ss.getName());
    Logger.log('Dirección: ' + ss.getUrl());
    Logger.log('Pestañas: ' + ss.getSheets().map(function (s) { return s.getName(); }).join(' | '));
  } catch (e) { Logger.log('ERROR: ' + e.message); }
}

function include(nombre) {           // pega aquí dentro los archivos Js1, Js2 y Js3
  try { return HtmlService.createHtmlOutputFromFile(nombre).getContent(); }
  catch (e) {
    throw new Error('No pude leer el archivo "' + nombre + '" (' + e.message.substring(0, 80) + '). Revisa que se llame exactamente ' + nombre + ' y que su primera línea sea <script> y la última </script>.');
  }
}

function doGet(e) {                  // si el link trae ?u=correo&k=clave, la app entra sola
  var p = (e && e.parameter) || {};
  var t = HtmlService.createTemplateFromFile('Index');
  t.uk = JSON.stringify({ u: String(p.u || ''), k: String(p.k || ''), w: String(p.w || '') }).replace(/</g, '\\u003c');
  return t.evaluate().setTitle('Tickets 811')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function doPost(e) {                 // acceso desde otro sitio web (requiere TOKEN)
  var out;
  try {
    var q = JSON.parse(e.postData.contents);
    out = q.token === TOKEN ? api(e.postData.contents) : JSON.stringify({ ok: false, error: 'token' });
  } catch (err) { out = JSON.stringify({ ok: false, error: String(err) }); }
  return ContentService.createTextOutput(out).setMimeType(ContentService.MimeType.JSON);
}

function api(json) {                 // lo llama la app (google.script.run) y doPost
  var q0 = null; try { q0 = JSON.parse(json); } catch (e) {}
  // los archivos (PDF) no tocan la hoja: no usan el candado, asi no se bloquean entre si ni bloquean al resto
  if (q0 && /^(plan_get|plan_chk|plan_init|plan_up|pay_sheet|rpt_photo_up)$/.test(String(q0.action))) {   // rpt_photo_up solo crea archivos de foto en Drive: no toca la hoja
    try { return JSON.stringify(manejar_(q0)); } catch (err) { return JSON.stringify({ ok: false, error: String(err) }); }
  }
  // las lecturas no escriben en la hoja: sin candado, asi nunca hacen cola detras de un guardado
  if (q0 && /^(list|att_list|rpt_list|rpt_photo|rpt_sum|roles_get|pres_list|anot_get|ntfy_info|whoami|drl_list)$/.test(String(q0.action))) {
    try { return JSON.stringify(manejar_(q0)); } catch (err) { return JSON.stringify({ ok: false, error: String(err) }); }
  }
  // el aviso de "quien esta conectado" se salta si el servidor esta ocupado (no es importante)
  if (q0 && String(q0.action) === 'ping') {
    var lp = LockService.getScriptLock();
    if (!lp.tryLock(1500)) return JSON.stringify({ ok: true });
    try { return JSON.stringify(manejar_(q0)); } catch (err) { return JSON.stringify({ ok: false, error: String(err) }); } finally { lp.releaseLock(); }
  }
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try { return JSON.stringify(manejar_(q0 || JSON.parse(json))); }
  catch (err) { return JSON.stringify({ ok: false, error: String(err) }); }
  finally { lock.releaseLock(); correPendientes_(); }
}
// tareas lentas que no necesitan el candado (avisos al celular o por correo): se anotan dentro del guardado y corren cuando ya se solto
var PENDIENTES_ = [];
function pendiente_(fn) { PENDIENTES_.push(fn); }
function correPendientes_() {
  var l = PENDIENTES_; PENDIENTES_ = [];
  l.forEach(function (fn) { try { fn(); } catch (e) { /* un aviso que falla no debe afectar lo ya guardado */ } });
}

var TABS_ = ['tickets', 'mapa', 'alltk', 'rep', 'asis', 'repo', 'drl', 'wk', 'ofi'];   // ofi = botón Oficina (solo Ve); sin él no entra a Driles ni Panel Admin
var TZ_ = 'America/Bogota';
// un trabajador sin ningun registro de asistencia no debe conservar pagos/cierres de semanas viejas (si no, salen con palomita al volver a tener registros)
function limpiaHist_() {
  try {
    var con = {}; leer_('Asistencia').forEach(function (r) { con[r.trabajador] = 1; });
    leer_('Trabajadores').forEach(function (w) { if (!con[w.nombre] && String(w.hist || '').replace(/[\s{}]/g, '')) guardar_('Trabajadores', { nombre: w.nombre, activo: w.activo, pago: w.pago, hist: '', ocupacion: w.ocupacion }); });
  } catch (e) {}
}
function ridDe_(r) { return r.reporte || ('L' + r.fecha + '|' + r.tipo + '|' + r.hora + '|' + r.reporta); }
function ver_() {
  var n = PropertiesService.getScriptProperties().getProperty('NV') || '0', d = '';
  try { d = String(DriveApp.getFileById(libro_().getId()).getLastUpdated().getTime()); } catch (e) {}
  return n + ':' + d;
}
function ofis_() {                    // lista de oficios; la primera vez se llena con los de siempre y los que ya tienen los trabajadores
  var l = leer_('Oficios').map(function (x) { return x.nombre; });
  if (!l.length) {
    var s = ['Supervisor', 'Operador', 'Ayudante', 'Chofer'];
    leer_('Trabajadores').forEach(function (w) { String(w.ocupacion || '').split(',').forEach(function (o) { if (o && s.indexOf(o) < 0) s.push(o); }); });
    hoja_('Oficios').getRange(2, 1, s.length, 1).setNumberFormat('@').setValues(s.map(function (o) { return [o]; }));
    l = s;
  }
  if (!l.some(function (x) { return x.toLowerCase() === 'supervisor'; })) { guardar_('Oficios', { nombre: 'Supervisor' }); l.unshift('Supervisor'); }
  return l;
}
function bump_() { try { var p = PropertiesService.getScriptProperties(); p.setProperty('NV', String(+(p.getProperty('NV') || 0) + 1)); } catch (e) {} }
function hoy_() { return Utilities.formatDate(new Date(), TZ_, 'yyyy-MM-dd'); }
var ROLES_ = ['admin', 'editor', 'master', 'supervisor', 'cuadrilla', 'ver'];   // editor = Oficina, cuadrilla = Colaboradores, ver = Solo Ver
var ROLDEF_ = {                      // permisos de fábrica de cada categoría (el Admin los cambia en la app)
  editor:     { ve: 'tickets,alltk,mapa,asis,rep,repo', permisos: 'tickets:ecb;alltk:ecb;mapa:ecb;asis:ecbp;rep:ecb;repo:ecb' },
  master:     { ve: 'tickets,alltk,mapa,asis,rep,repo', permisos: 'tickets:ec;alltk:ec;mapa:ec;asis:ec;rep:ec;repo:ec' },
  supervisor: { ve: 'tickets,mapa,rep,repo',       permisos: 'tickets:e;rep:c;repo:c' },
  cuadrilla:  { ve: 'tickets,mapa',                permisos: 'tickets:e' },
  ver:        { ve: 'tickets,alltk,mapa',          permisos: '' }
};
function rolOk_(k) { return ROLES_.indexOf(k) >= 0 || !!(roles_()[k] && roles_()[k].custom); }
function rolNombres_() { var o = {}, R = roles_(); Object.keys(R).forEach(function (k) { if (R[k].custom) o[k] = R[k].nombre; }); return o; }
function roles_() {                  // categorías: lo guardado en la pestaña Roles encima de lo de fábrica (copia de 60 s)
  var cc = CacheService.getScriptCache(), t = cc.get('ROL');
  if (t) { try { return JSON.parse(t); } catch (e) {} }
  var out = {};
  Object.keys(ROLDEF_).forEach(function (k) { out[k] = { ve: ROLDEF_[k].ve, permisos: ROLDEF_[k].permisos }; });
  try { leer_('Roles').forEach(function (r) { if (out[r.rol]) out[r.rol] = { ve: String(r.ve), permisos: String(r.permisos), nombre: out[r.rol].nombre }; else if (String(r.custom) === '1' && r.rol) out[r.rol] = { ve: String(r.ve), permisos: String(r.permisos), nombre: String(r.nombre || r.rol), custom: true }; }); } catch (e) {}
  Object.keys(out).forEach(function (k) {   // Trabajadores (wk) antes dependía de Panel Admin: si la categoría aún no lo tiene guardado, toma lo de Panel Admin
    var o = out[k]; if (/(^|;)wk:/.test(o.permisos)) return;
    var a = ((/(^|;)asis:([a-z]*)/.exec(o.permisos) || [])[2] || '').replace(/[^ec]/g, ''); if (/e/.test(a)) a += 'b';   // antes "Quitar" iba con Editar
    o.permisos = (o.permisos ? o.permisos + ';' : '') + 'wk:' + a;
    if (/[ec]/.test(a)) o.ve = (o.ve && o.ve !== '-' ? o.ve + ',' : '') + 'wk';
  });
  Object.keys(out).forEach(function (k) {   // Oficina: si la categoría aún no lo tiene guardado, lo ve si ve Driles o Panel Admin
    var o = out[k]; if (/(^|;)ofi:/.test(o.permisos)) return;
    o.permisos = (o.permisos ? o.permisos + ';' : '') + 'ofi:';
    if (/(^|,)(drl|asis)(,|$)/.test(o.ve)) o.ve = (o.ve && o.ve !== '-' ? o.ve + ',' : '') + 'ofi';
  });
  try { cc.put('ROL', JSON.stringify(out), 60); } catch (e) {}
  return out;
}
function permisos_(r, u) {           // qué pestañas ve y qué puede hacer en cada una (e=editar, c=crear, b=borrar, f=cambiar fecha en rep)
  var ve = TABS_.slice(), perm = {};
  TABS_.forEach(function (t) { perm[t] = ''; });
  if (r === 'admin') { TABS_.forEach(function (t) { perm[t] = t === 'rep' ? 'ecbf' : (t === 'asis' ? 'ecbp' : (t === 'tickets' ? 'ecbav' : (t === 'repo' ? 'ecbi' : 'ecb'))); }); return { ve: ve, perm: perm }; }
  var cfg = roles_()[r] || ROLDEF_.ver;
  ve = cfg.ve === '-' ? [] : String(cfg.ve || '').split(',').filter(function (x) { return TABS_.indexOf(x) >= 0; });
  if (ve.indexOf('ofi') < 0) ve = ve.filter(function (x) { return x !== 'drl' && x !== 'asis'; });   // Driles y Panel Admin están dentro de Oficina
  if (r !== 'ver') String(cfg.permisos || '').split(';').forEach(function (p) { var kv = p.split(':'); if (TABS_.indexOf(kv[0]) >= 0) perm[kv[0]] = String(kv[1] || '').replace(/[^ecb]/g, '') + (kv[0] === 'tickets' && /a/.test(kv[1] || '') ? 'a' : '') + (kv[0] === 'tickets' && /v/.test(kv[1] || '') ? 'v' : '') + (kv[0] === 'rep' && /f/.test(kv[1] || '') ? 'f' : '') + (kv[0] === 'rep' && /o/.test(kv[1] || '') ? 'o' : '') + (kv[0] === 'asis' && /p/.test(kv[1] || '') ? 'p' : '') + (kv[0] === 'repo' && /i/.test(kv[1] || '') ? 'i' : ''); });
  return { ve: ve, perm: perm };
}
function suTrab_(yo) { return yo.rol !== 'admin' && yo.trabajador ? yo.trabajador : ''; }   // usuario unido a un trabajador: en Asistencia solo ve y registra a esa persona
function soloMio_(yo) { return yo.rol !== 'admin' && (yo.perm.rep || '').indexOf('o') >= 0; }   // permiso "Solo los suyos" en Asistencia
function puede_(yo, tabs, l) {       // ¿tiene la letra l en alguna de esas pestañas?
  if (yo.rol === 'admin') return true;
  return tabs.some(function (t) { return (yo.perm[t] || '').indexOf(l) >= 0; });
}

function usu_() {                    // lista de usuarios con copia de 60 s (se borra al guardar un usuario)
  var cc = CacheService.getScriptCache(), t = cc.get('USU');
  if (t) { try { return JSON.parse(t); } catch (e) {} }
  var us = leer_('Usuarios');
  try { cc.put('USU', JSON.stringify(us), 60); } catch (e) {}
  return us;
}
function quien_(q) {                 // quién está pidiendo: por correo + clave de la pestaña Usuarios
  var us = usu_();
  if (!us.length) return { rol: 'admin', correo: '', nombre: '', abierto: true, trabajos: [], ve: TABS_.slice(), perm: { tickets: 'ecb', mapa: 'ecb', alltk: 'ecb', rep: 'ecb', asis: 'ecb', repo: 'ecbi', drl: 'ecb', wk: 'ecb', ofi: 'ecb' } };   // aún no hay usuarios: modo abierto
  var c = String((q.u && q.u.c) || '').trim().toLowerCase(), k = String((q.u && q.u.k) || '').trim();
  if (!c || !k) return null;
  for (var i = 0; i < us.length; i++) {
    var u = us[i];
    if (u.correo.toLowerCase() === c && u.clave !== '' && u.clave === k) {
      var r = rolOk_(u.rol) ? u.rol : 'ver';
      var pm = permisos_(r, u);
      return { rol: r, correo: u.correo, nombre: u.nombre, abierto: false, ve: pm.ve, perm: pm.perm, trabajador: String(u.trabajador || '').trim(),
               trabajos: u.trabajos ? u.trabajos.split(',').map(function (x) { return x.trim(); }).filter(Boolean) : [] };
    }
  }
  return null;
}

function permisoSet_(yo, n, row) {   // devuelve '' si puede guardar, o el motivo si no
  var ex = leer_(n).filter(function (r) { return r.id === String(row.id); })[0];
  var TK = ['tickets', 'alltk'];
  var ch = [], cols = SCHEMA[n];
  var norm = function (c, v) { v = v == null ? '' : String(v); if (c === 'respuestas' || c === 'historial') { try { return JSON.stringify(JSON.parse(v || '[]')); } catch (e) { return v; } } return v; };
  if (!ex) ch = ['*nuevo'];
  else cols.forEach(function (c) { if (c !== 'actualizado' && norm(c, row[c]) !== norm(c, ex[c])) ch.push(c); });
  if (!ch.length) return '';
  var solo = function (arr) { return ch.every(function (c) { return arr.indexOf(c) >= 0; }); };
  if (n === 'Tickets') {
    if (!ex) return puede_(yo, TK, 'c') ? '' : 'No tienes permiso para crear tickets';
    if (ch.indexOf('tramo') >= 0 && solo(['tramo', 'historial'])) {
      var nuevo = String(row.tramo || ''), viejo = ex.tramo;
      var l = !nuevo ? 'b' : !viejo ? 'c' : 'e';
      return (puede_(yo, ['mapa'], l) || (l === 'c' && puede_(yo, ['mapa'], 'e'))) ? '' : 'No tienes permiso para esto en el Mapa';
    }
    return puede_(yo, TK, 'e') ? '' : 'No tienes permiso para editar tickets';
  }
  if (!ex) return puede_(yo, ['tickets'], 'c') ? '' : 'No tienes permiso para crear trabajos';
  if (solo(['ult_work', 'ult_update', 'ult_exp', 'no_updates'])) return (puede_(yo, TK, 'e') || puede_(yo, TK, 'c')) ? '' : 'No tienes permiso para editar tickets';
  return puede_(yo, ['tickets'], 'e') ? '' : 'No tienes permiso para editar trabajos';
}

// ---- Aviso por correo a Admin y Oficina cuando se envia un reporte nuevo ----
var WRAP_URL_ = 'https://apps-jb.github.io/vma/';
function ascii_(t) { return String(t || '').normalize('NFD').replace(/[^\x20-\x7e]/g, ''); }
function ntfyTopic_(crear) {
  var P = PropertiesService.getScriptProperties(), t = P.getProperty('NTFY');
  if (!t && crear) { t = 'vma-' + Utilities.getUuid().replace(/-/g, '').slice(0, 14); P.setProperty('NTFY', t); }
  return t || '';
}
function ntfyEnviar_(titulo, texto) {
  var t = ntfyTopic_(false); if (!t) return false;
  UrlFetchApp.fetch('https://ntfy.sh/' + t, { method: 'post', payload: texto, muteHttpExceptions: true,
    headers: { Title: ascii_(titulo), Click: WRAP_URL_, Tags: 'construction', Priority: '4' } });
  return true;
}
function avisoReporte_(row, gr, yo) {
  try {
    var no0 = 0, pi0 = 0, n0 = function (v) { var n = parseFloat(String(v == null ? '' : v).replace(',', '.')); return isFinite(n) ? n : 0; };
    gr.forEach(function (g) { no0 += n0(g.ff) + n0(g.fp); pi0 += n0(g.ffp) + n0(g.fpp); });
    // 1) aviso al celular (ntfy) si el admin ya lo activo; en ese caso no se manda correo
    if (ntfyEnviar_('Reporte: ' + row.trabajo, row.compania + ' - ' + row.fecha + '\nNormal ' + no0 + ' | Piedra ' + pi0 + ' | Total ' + (no0 + pi0) + ' ft\nPor: ' + (yo.nombre || yo.correo || '-'))) return;
    var para = {};
    usu_().forEach(function (u) { if ((u.rol === 'admin' || u.rol === 'editor') && /@/.test(u.correo || '')) para[String(u.correo).toLowerCase()] = 1; });
    var lista = Object.keys(para);
    if (!lista.length) return;
    var nm = function (v) { var n = parseFloat(String(v == null ? '' : v).replace(',', '.')); return isFinite(n) ? n : 0; };
    var no = 0, pi = 0;
    gr.forEach(function (g) { no += nm(g.ff) + nm(g.fp); pi += nm(g.ffp) + nm(g.fpp); });
    var cuerpo = 'Nuevo reporte diario\n\n' +
      'Trabajo: ' + row.trabajo + '\nCompania: ' + row.compania + '\nFecha: ' + row.fecha + '\n' +
      'Supervisores: ' + (row.supervisores || '-') + '\nEnviado por: ' + (yo.nombre || yo.correo || '-') + '\n\n' +
      'Pies Normal: ' + no + '\nPies Piedra: ' + pi + '\nTotal: ' + (no + pi) + ' ft\n' +
      (row.obs_final ? '\nObservaciones: ' + row.obs_final + '\n' : '') +
      '\nAbre la app VMA, pestana Reportes, para ver todo el detalle y las fotos.';
    MailApp.sendEmail({ to: lista.join(','), subject: 'VMA - Reporte: ' + row.trabajo + ' (' + row.fecha + ')', body: cuerpo, name: 'VMA App' });
  } catch (e) { /* si el correo falla, el reporte igual queda guardado */ }
}
// Ejecuta esta funcion UNA vez desde el editor (boton Ejecutar) para dar permiso de enviar correos.
function autorizarCorreo() { MailApp.getRemainingDailyQuota(); try { UrlFetchApp.fetch('https://ntfy.sh/'); } catch (e) {} }

// ---- Quien esta conectado ----
function presGet_() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('PRES') || '{}'); } catch (e) { return {}; } }

function manejar_(q) {
  var r = manejar0_(q);
  if (!/^(list|att_list|whoami|plan_get|us_list|roles_get|rpt_list|rpt_photo|rpt_sum|ping|pres_list|ntfy_info|anot_get|plan_chk|plan_init|plan_up|pay_sheet|rpt_photo_up|drl_list)$/.test(String(q.action))) bump_();
  return r;
}
function manejar0_(q) {
  var yo = quien_(q);
  if (q.action === 'pay_sheet') {      // exporta el payroll a una hoja de Google nueva (en el Drive del dueno del script)
    if (!puede_(yo, ['asis'], 'p')) return NO;
    var rws = q.rows; if (!Array.isArray(rws) || !rws.length || rws.length > 600) return { ok: false, error: 'Sin datos para exportar' };
    var mw = 0; rws.forEach(function (r) { if (Array.isArray(r) && r.length > mw) mw = r.length; });
    if (!mw || mw > 14) return { ok: false, error: 'Datos no validos' };
    var mat = rws.map(function (r) { var o = []; for (var i = 0; i < mw; i++) { var v = Array.isArray(r) ? r[i] : ''; o.push(typeof v === 'number' ? v : String(v == null ? '' : v).slice(0, 300)); } return o; });
    var ss2 = SpreadsheetApp.create(String(q.title || 'Payroll').replace(/[\r\n]/g, ' ').slice(0, 90)), sh2 = ss2.getSheets()[0];
    sh2.getRange(1, 1, mat.length, mw).setValues(mat);
    (q.hdr || []).forEach(function (n) { n = +n; if (n >= 1 && n <= mat.length) sh2.getRange(n, 1, 1, mw).setFontWeight('bold').setBackground('#432a1b').setFontColor('#ffffff'); });
    (q.tot || []).forEach(function (n) { n = +n; if (n >= 1 && n <= mat.length) sh2.getRange(n, 1, 1, mw).setFontWeight('bold').setBackground('#f6ece2'); });
    (q.ttl || []).forEach(function (n) { n = +n; if (n >= 1 && n <= mat.length) sh2.getRange(n, 1).setFontWeight('bold').setFontSize(13); });
    try { sh2.autoResizeColumns(1, mw); } catch (e6) {}
    var comp = '';
    try {                                   // hoja temporal: se abre con el enlace desde cualquier cuenta y se borra sola al dia siguiente
      var fl2 = DriveApp.getFileById(ss2.getId()), fo2, fit = DriveApp.getFoldersByName('VMA exportaciones temporales');
      fo2 = fit.hasNext() ? fit.next() : DriveApp.createFolder('VMA exportaciones temporales');
      fl2.moveTo(fo2);
      try { fl2.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e8) { comp = 'Tu organizacion no permite enlaces publicos: solo abre con la cuenta dueña.'; }
      var old2 = fo2.getFiles(), lim = new Date().getTime() - 24 * 3600 * 1000;
      while (old2.hasNext()) { var of2 = old2.next(); if (of2.getDateCreated().getTime() < lim) of2.setTrashed(true); }
    } catch (e7) { comp = 'No pude dejarla como enlace publico.'; }
    return { ok: true, url: ss2.getUrl(), msg: comp };
  }
  if (q.action === 'whoami') {
    if (!yo) return { ok: false, error: 'login' };
    var nm = {};
    if (yo.rol === 'admin' || yo.rol === 'editor') leer_('Usuarios').forEach(function (u) { if (u.correo && u.nombre) nm[String(u.correo).trim().toLowerCase()] = String(u.nombre).trim(); });
    return { ok: true, rn: rolNombres_(), rol: yo.rol, correo: yo.correo, nombre: yo.nombre, abierto: yo.abierto, ve: yo.ve, perm: yo.perm, nm: nm, trabajador: suTrab_(yo) };
  }
  if (!yo) return { ok: false, error: 'login' };
  var rol = yo.rol, NO = { ok: false, error: 'Tu rol (' + rol + ') no permite hacer esto' };
  if (q.action === 'list') {
    var v0 = ver_();
    if (q.v && v0 && q.v === v0) return { ok: true, same: true, v: v0 };
    var jobs = leer_('Trabajos'), tk = leer_('Tickets'), m3 = tk.filter(limpia3h_);
    if (m3.length) guardarMuchos_('Tickets', m3);
    if (!puede_(yo, ['tickets'], 'v')) jobs.forEach(function (j) { j.precio_ft = ''; });   // el precio por FT solo lo ve Admin y quien tenga el permiso "Ver precio por FT"
    return { ok: true, hoja: libro_().getName(), jobs: jobs, tickets: tk, rol: rol, v: v0 };
  }
  if (q.action === 'att_list') {
    if (yo.ve.indexOf('rep') < 0 && yo.ve.indexOf('asis') < 0 && yo.ve.indexOf('wk') < 0 && rol !== 'admin') return NO;
    var vp = puede_(yo, ['asis'], 'p');   // el pago de cada trabajador solo lo ven Admin y quien tenga el permiso "Ver pagos"
    var mio = soloMio_(yo), st = suTrab_(yo), v1 = ver_() + (vp ? 'p' : '') + (mio ? 'o' : '') + (st ? 't' + st : '');
    if (q.v && v1 && q.v === v1) return { ok: true, same: true, v: v1 };
    limpiaHist_();
    var wl = leer_('Trabajadores').filter(function (w) { return !st || w.nombre === st; }).map(function (w) { return vp ? w : { nombre: w.nombre, activo: w.activo, pago: '', hist: '', ocupacion: w.ocupacion }; });
    return { ok: true, hoy: hoy_(), workers: wl, oficios: ofis_(), rows: leer_('Asistencia').filter(function (r) { return st ? r.trabajador === st : !mio || String(r.correo).toLowerCase() === String(yo.correo).toLowerCase(); }), v: v1, pagos: vp };
  }
  if (q.action === 'att_add') {
    if (!puede_(yo, ['rep'], 'c')) return NO;
    var lock = LockService.getScriptLock(); lock.waitLock(20000);
    try {
      var tipo = q.tipo === 'salida' ? 'salida' : (q.tipo === 'entrada' ? 'entrada' : '');
      if (!tipo) return { ok: false, error: 'Tipo inválido' };
      if (!/^\d{1,2}:\d{2}$/.test(String(q.hora || ''))) return { ok: false, error: 'Hora inválida' };
      var hh = String(q.hora).split(':'); if (+hh[0] > 23 || +hh[1] > 59) return { ok: false, error: 'Hora inválida' };
      var hora = ('0' + hh[0]).slice(-2) + ':' + hh[1], hoy = hoy_(), fecha = hoy;
      if (q.fecha && (yo.perm.rep || '').indexOf('f') >= 0 && /^\d{4}-\d{2}-\d{2}$/.test(q.fecha) && q.fecha <= hoy) fecha = q.fecha;
      var ws = leer_('Trabajadores').filter(function (w) { return !/^(no|n|0|false|inactivo)$/i.test(String(w.activo).trim()); }).map(function (w) { return w.nombre; });
      var ex = leer_('Asistencia').filter(function (r) { return r.fecha === fecha; });
      var tiene = function (n, t) { return ex.some(function (r) { return r.trabajador === n && r.tipo === t; }); };
      var la = parseFloat(q.lat), lo = parseFloat(q.lng);
      if (!isFinite(la) || !isFinite(lo) || Math.abs(la) > 90 || Math.abs(lo) > 180) return { ok: false, error: 'La ubicación es obligatoria. Activa la ubicación y vuelve a intentar.' };
      var rep = Utilities.getUuid().slice(0, 8), sh = hoja_('Asistencia'), ahora = new Date().toISOString(), filas = [], omit = [], n = 0;
      (suTrab_(yo) ? [suTrab_(yo)] : (q.workers || [])).forEach(function (w, i) {
        w = String(w);
        if (ws.indexOf(w) < 0) return;
        if (tiene(w, tipo) || (tipo === 'salida' && !tiene(w, 'entrada'))) { omit.push(w); return; }
        filas.push([Utilities.getUuid().slice(0, 8), fecha, hora, tipo, w, yo.nombre || yo.correo || '', String(q.obs || '').slice(0, 500), q.lat === '' || q.lat == null ? '' : String(q.lat), q.lng === '' || q.lng == null ? '' : String(q.lng), yo.correo, ahora, rep, '', '', rol === 'admin' ? 'A' : '', '', '', '']);
      });
      if (filas.length) { var r0 = Math.max(sh.getLastRow(), 1) + 1; sh.getRange(r0, 1, filas.length, 18).setNumberFormat('@').setValues(filas); }
      return { ok: true, n: filas.length, omitidos: omit, fecha: fecha, reporte: rep, rows: filas.map(function (f) { return { id: f[0], fecha: f[1], hora: f[2], tipo: f[3], trabajador: f[4], reporta: f[5], obs: f[6], lat: f[7], lng: f[8], correo: f[9], creado: f[10], reporte: f[11] }; }) };
    } finally { lock.releaseLock(); }
  }
  if (q.action === 'wk_add') {
    if (suTrab_(yo)) return NO;
    if (!puede_(yo, ['wk'], 'c')) return NO;
    var lw = LockService.getScriptLock(); lw.waitLock(20000);
    try {
      var ex = leer_('Trabajadores'), shw = hoja_('Trabajadores'), nuevos = [], rep = 0, vistos = {};
      (q.names || []).forEach(function (n) {
        n = String(n).replace(/\s+/g, ' ').trim().slice(0, 80); if (!n || vistos[n.toLowerCase()]) return; vistos[n.toLowerCase()] = 1;
        var e = ex.filter(function (w) { return w.nombre.toLowerCase() === n.toLowerCase(); })[0];
        if (e) { rep++; if (/^(no|n|0|false|inactivo)$/i.test(String(e.activo).trim())) guardar_('Trabajadores', { nombre: e.nombre, activo: '', pago: e.pago, hist: e.hist, ocupacion: e.ocupacion }); return; }
        nuevos.push([n, '']);
      });
      if (nuevos.length) shw.getRange(Math.max(shw.getLastRow(), 1) + 1, 1, nuevos.length, 2).setNumberFormat('@').setValues(nuevos);
      return { ok: true, n: nuevos.length, rep: rep };
    } finally { lw.releaseLock(); }
  }
  if (q.action === 'ofi_add' || q.action === 'ofi_del') {
    if (!puede_(yo, ['wk'], 'e')) return NO;
    var of = String(q.nombre || '').replace(/[,|]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 30);
    if (!of) return { ok: false, error: 'Escribe el oficio' };
    var lo5 = LockService.getScriptLock(); lo5.waitLock(20000);
    try {
      var lst = ofis_(), ex5 = lst.filter(function (x) { return x.toLowerCase() === of.toLowerCase(); })[0];
      if (q.action === 'ofi_add') { if (!ex5) guardar_('Oficios', { nombre: of }); }
      else {
        if (of.toLowerCase() === 'supervisor') return { ok: false, error: 'Supervisor no se puede quitar' };
        if (ex5) {
          borrar_('Oficios', ex5);
          leer_('Trabajadores').forEach(function (w) {   // se lo quita tambien a los trabajadores que lo tenian
            var a = String(w.ocupacion || '').split(',').filter(Boolean), b = a.filter(function (x) { return x !== ex5; });
            if (b.length !== a.length) guardar_('Trabajadores', { nombre: w.nombre, activo: w.activo, pago: w.pago, hist: w.hist, ocupacion: b.join(',') });
          });
        }
      }
      return { ok: true, oficios: ofis_() };
    } finally { lo5.releaseLock(); }
  }
  if (q.action === 'wk_set') {
    if (suTrab_(yo)) return NO;   // un usuario unido a un trabajador no puede cambiar nombres ni datos de trabajadores
    if (q.pago != null ? !puede_(yo, ['asis'], 'p') : !puede_(yo, ['wk'], q.activo === 'no' || q.activo === 'si' ? 'b' : 'e')) return NO;   // Quitar/Reactivar = permiso Borrar de Trabajadores
    var l4 = LockService.getScriptLock(); l4.waitLock(20000);
    try {
      var ws4 = leer_('Trabajadores'), cur = ws4.filter(function (w) { return w.nombre === q.nombre; })[0];
      if (!cur) return { ok: false, error: 'No encontré a ese trabajador' };
      if (q.nuevo != null) {
        var nn = String(q.nuevo).replace(/\s+/g, ' ').trim().slice(0, 80);
        if (!nn) return { ok: false, error: 'Escribe el nombre' };
        if (ws4.some(function (w) { return w.nombre !== cur.nombre && w.nombre.toLowerCase() === nn.toLowerCase(); })) return { ok: false, error: 'Ya existe un trabajador con ese nombre' };
        var sh4 = hoja_('Trabajadores'), v4 = sh4.getRange(2, 1, Math.max(sh4.getLastRow() - 1, 1), 1).getValues();
        for (var i = 0; i < v4.length; i++) if (String(v4[i][0]) === cur.nombre) { sh4.getRange(i + 2, 1).setNumberFormat('@').setValue(nn); break; }
        var sa = hoja_('Asistencia'), la = sa.getLastRow();
        if (la > 1) {
          var rg = sa.getRange(2, 5, la - 1, 1), va = rg.getValues(), ch = false;
          va.forEach(function (r) { if (String(r[0]) === cur.nombre) { r[0] = nn; ch = true; } });
          if (ch) rg.setValues(va);
        }
      } else if (q.activo === 'no' || q.activo === 'si') {
        guardar_('Trabajadores', { nombre: cur.nombre, activo: q.activo === 'no' ? 'no' : '', pago: cur.pago, hist: cur.hist, ocupacion: cur.ocupacion });
      } else if (q.ocup != null) {
        var oc = String(q.ocup).split(',').map(function (x) { return x.replace(/[,|]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 30); }).filter(function (x, i, a) { return x && a.indexOf(x) === i; }).slice(0, 8).join(',');
        guardar_('Trabajadores', { nombre: cur.nombre, activo: cur.activo, pago: cur.pago, hist: cur.hist, ocupacion: oc });
      } else if (q.pago != null) {
        var pg = String(q.pago).replace(',', '.').replace(/[^0-9.]/g, '').slice(0, 10), hs = {};
        try { hs = JSON.parse(cur.hist || '{}') || {}; } catch (e5) { hs = {}; }
        var base = cur.pago;
        if (q.fz && typeof q.fz === 'object') for (var fk in q.fz) { if (/^\d{4}-\d{2}-\d{2}$/.test(fk) && !hs[fk]) { var fv = String(q.fz[fk]).replace(',', '.').replace(/[^0-9.]/g, '').slice(0, 10); if (fv) hs[fk] = fv; } }   // congela las semanas que ya tenian pago implicito
        if (/^\d{4}-\d{2}-\d{2}$/.test(String(q.sem || ''))) {      // el valor rige desde esa semana en adelante; las anteriores no cambian
          if (pg === '') { delete hs[q.sem]; delete hs['c' + q.sem]; } else { hs[q.sem] = pg; hs['c' + q.sem] = '1'; }   // 'c'+semana = liquidada (palomita); solo se pone al guardar en la calculadora
          if (!base && pg !== '') base = pg;
        } else { base = pg; }
        guardar_('Trabajadores', { nombre: cur.nombre, activo: cur.activo, pago: base, hist: JSON.stringify(hs), ocupacion: cur.ocupacion });
      }
      return { ok: true };
    } finally { l4.releaseLock(); }
  }
  if (q.action === 'att_edit') {
    if (!puede_(yo, ['rep'], 'e')) return NO;
    var lk = LockService.getScriptLock(); lk.waitLock(20000);
    try {
      var todas = leer_('Asistencia'), mine = todas.filter(function (r) { return ridDe_(r) === q.reporte; });
      if (!mine.length) return { ok: false, error: 'No encontré ese reporte (quizá lo borraron). Actualiza la pantalla.' };
      if (suTrab_(yo) && (q.workers || []).some(function (w) { return String(w) !== suTrab_(yo); })) return NO;
      if (soloMio_(yo) || suTrab_(yo)) {
        if (mine.some(function (r) { return String(r.correo).toLowerCase() !== String(yo.correo).toLowerCase(); })) return NO;
        if (mine.some(function (r) { return r.procesado; })) return { ok: false, error: 'Este reporte ya fue procesado por la oficina; no se puede editar.' };
      }
      var tp0 = mine[0].tipo, fe0 = mine[0].fecha;
      var tp = q.tipo === 'salida' ? 'salida' : (q.tipo === 'entrada' ? 'entrada' : tp0), fe = fe0;
      if (q.fecha && q.fecha !== fe0) {
        if ((yo.perm.rep || '').indexOf('f') < 0) return { ok: false, error: 'No tienes permiso para cambiar la fecha' };
        var qf = String(q.fecha).trim(), mm = /^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/.exec(qf);
        if (mm) qf = mm[3] + '-' + ('0' + mm[2]).slice(-2) + '-' + ('0' + mm[1]).slice(-2);
        qf = qf.slice(0, 10);
        if (!/^\d{4}-\d{2}-\d{2}$/.test(qf)) return { ok: false, error: 'No entendí la fecha (' + String(q.fecha).slice(0, 20) + ')' };
        if (qf > hoy_()) return { ok: false, error: 'No se puede poner una fecha futura (' + qf + '). Hoy es ' + hoy_() + '.' };
        fe = qf;
      }
      if (!/^\d{1,2}:\d{2}$/.test(String(q.hora || ''))) return { ok: false, error: 'Hora inválida' };
      var h2 = String(q.hora).split(':'); if (+h2[0] > 23 || +h2[1] > 59) return { ok: false, error: 'Hora inválida' };
      var hr = ('0' + h2[0]).slice(-2) + ':' + h2[1];
      if (suTrab_(yo)) hr = mine[0].hora;   // usuario unido a un trabajador no cambia la hora
      var nuevos = (q.workers || []).map(String).filter(function (v, i, a2) { return a2.indexOf(v) === i; });
      if (!nuevos.length) return { ok: false, error: 'Un reporte necesita al menos un trabajador. Si ya no sirve, bórralo.' };
      var otros = todas.filter(function (r) { return r.fecha === fe && ridDe_(r) !== q.reporte; });
      var otrosViejo = todas.filter(function (r) { return r.fecha === fe0 && ridDe_(r) !== q.reporte; });
      var tiene2 = function (n, t) { return otros.some(function (r) { return r.trabajador === n && r.tipo === t; }); };
      var activos = leer_('Trabajadores').filter(function (w) { return !/^(no|n|0|false|inactivo)$/i.test(String(w.activo).trim()); }).map(function (w) { return w.nombre; });
      var antes = mine.map(function (r) { return r.trabajador; }), rid2 = mine[0].reporte || Utilities.getUuid().slice(0, 8);
      var movido = (tp !== tp0 || fe !== fe0);
      for (var i = 0; i < nuevos.length; i++) {
        var w = nuevos[i];
        if (antes.indexOf(w) < 0 || movido) {
          if (antes.indexOf(w) < 0 && activos.indexOf(w) < 0) return { ok: false, error: w + ' no está en la lista de trabajadores' };
          if (tiene2(w, tp)) return { ok: false, error: w + ' ya tiene ' + tp + ' el ' + fe };
        }
        if (tp === 'salida' && !tiene2(w, 'entrada')) return { ok: false, error: w + ' no tiene entrada el ' + fe };
      }
      if (tp0 === 'entrada') for (var j = 0; j < antes.length; j++) if ((movido || nuevos.indexOf(antes[j]) < 0) && otrosViejo.some(function (r) { return r.trabajador === antes[j] && r.tipo === 'salida'; })) return { ok: false, error: antes[j] + ' ya tiene salida el ' + fe0 + '. Cambia primero ese reporte de salida.' };
      var ob = String(q.obs || '').slice(0, 500), base = mine[0];
      var ahoraE = new Date().toISOString(), quienE = yo.nombre || yo.correo || '', ofE = (rol === 'admin' || rol === 'editor');
      var lc = [], ac = function (x) { if (x) lc.push(x); };
      ac(cambio_('Fecha', fe0, fe)); ac(cambio_('Hora', base.hora, hr)); ac(cambio_('Tipo', tp0, tp)); ac(cambio_('Observación', base.obs, ob));
      var ag = nuevos.filter(function (w) { return antes.indexOf(w) < 0; }), qt = antes.filter(function (w) { return nuevos.indexOf(w) < 0; });
      if (ag.length) lc.push({ k: 'Trabajadores agregados', a: '—', d: ag.join(', ').slice(0, 160) });
      if (qt.length) lc.push({ k: 'Trabajadores quitados', a: qt.join(', ').slice(0, 160), d: '—' });
      var cj = JSON.stringify({ por: quienE, cuando: ahoraE, l: lc }), vE = rol === 'admin' ? 'A' : '';
      mine.forEach(function (r) {
        if (nuevos.indexOf(r.trabajador) < 0) borrar_('Asistencia', r.id);
        else { r.hora = hr; r.obs = ob; r.tipo = tp; r.fecha = fe; r.reporte = rid2; r.modificado = ahoraE; r.mod_por = quienE; r.visto = vE; r.cambios = cj; guardar_('Asistencia', r); }
      });
      var sh2 = hoja_('Asistencia'), add = [];
      nuevos.forEach(function (w) { if (antes.indexOf(w) < 0) add.push([Utilities.getUuid().slice(0, 8), fe, hr, tp, w, base.reporta, ob, base.lat, base.lng, base.correo, base.creado, rid2, ahoraE, quienE, vE, cj, base.procesado || '', base.del_pide || '']); });
      if (add.length) sh2.getRange(Math.max(sh2.getLastRow(), 1) + 1, 1, add.length, 18).setNumberFormat('@').setValues(add);
      return { ok: true, fecha: fe, reporte: rid2, mod: ahoraE };
    } finally { lk.releaseLock(); }
  }
  if (q.action === 'att_del') {
    if (!puede_(yo, ['rep'], 'b')) return NO;
    var l3 = LockService.getScriptLock(); l3.waitLock(20000);
    try {
      var t3 = leer_('Asistencia'), m3 = t3.filter(function (r) { return ridDe_(r) === q.reporte; });
      if (!m3.length) return { ok: true };
      if ((soloMio_(yo) || suTrab_(yo)) && m3.some(function (r) { return String(r.correo).toLowerCase() !== String(yo.correo).toLowerCase(); })) return NO;
      if (rol !== 'admin' && rol !== 'editor' && m3.some(function (r) { return r.procesado; })) {
        var pd = JSON.stringify({ por: yo.nombre || yo.correo || '', cuando: new Date().toISOString() });
        m3.forEach(function (r) { r.del_pide = pd; guardar_('Asistencia', r); });
        return { ok: false, bloqueado: true, error: 'Este reporte ya fue procesado por la oficina. Se envió un aviso a la oficina para pedir permiso.' };
      }
      if (m3[0].tipo === 'entrada') {
        var con = m3.filter(function (r) { return t3.some(function (x) { return x.fecha === r.fecha && x.trabajador === r.trabajador && x.tipo === 'salida'; }); });
        if (con.length) return { ok: false, error: 'Hay salidas de ' + con.map(function (r) { return r.trabajador; }).join(', ') + ' ese día. Borra o edita primero el reporte de salida.' };
      }
      m3.forEach(function (r) { borrar_('Asistencia', r.id); });
      limpiaHist_();
      return { ok: true };
    } finally { l3.releaseLock(); }
  }
  if (q.action === 'set') {
    if (rol === 'ver') return NO;
    if (q.table !== 'Trabajos' && q.table !== 'Tickets') return { ok: false, error: 'tabla invalida' };
    if (rol !== 'admin') { var mo = permisoSet_(yo, q.table, q.row); if (mo) return { ok: false, error: mo }; }
    if (q.table === 'Trabajos') {   // las marcas del PDF solo las cambia anot_save; si cambian el PDF, las marcas viejas se borran
      var ex0 = leer_('Trabajos').filter(function (x) { return x.id === String(q.row.id); })[0] || {};
      var mismo = String(ex0.pdf_id || '') === String(q.row.pdf_id || '');
      q.row.anot_id = mismo ? (ex0.anot_id || '') : ''; q.row.anot_por = mismo ? (ex0.anot_por || '') : ''; q.row.anot_cuando = mismo ? (ex0.anot_cuando || '') : '';
      if (!puede_(yo, ['tickets'], 'v')) q.row.precio_ft = ex0.precio_ft || '';   // quien no lo ve no lo puede borrar al guardar
    }
    if (q.table === 'Tickets') limpia3h_(q.row);
    guardar_(q.table, q.row);
    if (q.table === 'Trabajos') {   // la compania de un trabajo tambien queda en la lista de companias (la usan los Reportes)
      var cn = String((q.row && q.row.compania) || '').replace(/\s+/g, ' ').trim().slice(0, 80);
      if (cn && !leer_('Companias').some(function (x) { return String(x.nombre).toLowerCase() === cn.toLowerCase(); })) guardar_('Companias', { nombre: cn });
    }
    return { ok: true };
  }
  if (q.action === 'set_many') {   // guarda muchos tickets de una sola vez (1 lectura + 1 escritura)
    if (rol === 'ver') return NO;
    var rws = (q.rows || []).filter(function (x) { return x && x.id; });
    if (rol !== 'admin') { for (var k = 0; k < rws.length; k++) { var mo2 = permisoSet_(yo, 'Tickets', rws[k]); if (mo2) return { ok: false, error: mo2 }; } }
    guardarMuchos_('Tickets', rws); return { ok: true, n: rws.length };
  }
  if (q.action === 'delete_many') {   // borra muchos tickets de una sola vez
    if (rol !== 'admin' && (rol === 'ver' || !puede_(yo, ['tickets', 'alltk'], 'b'))) return NO;
    borrarMuchos_('Tickets', q.ids || []); return { ok: true, n: (q.ids || []).length };
  }
  if (q.action === 'delete') {
    if (q.table !== 'Trabajos' && q.table !== 'Tickets') return { ok: false, error: 'tabla invalida' };
    if (q.table === 'Trabajos' && rol !== 'admin') return { ok: false, error: 'Solo el administrador puede eliminar trabajos' };
    if (rol !== 'admin') {
      if (rol === 'ver' || !puede_(yo, q.table === 'Trabajos' ? ['tickets'] : ['tickets', 'alltk'], 'b')) return NO;
    }
    borrar_(q.table, q.id); return { ok: true };
  }
  if (q.action === 'plan_init') {   // abre una subida directa a Drive (el celular sube el archivo sin pasar por aqui)
    if (!puede_(yo, ['tickets'], 'e') && !puede_(yo, ['tickets'], 'c')) return NO;
    var hd = { Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), 'X-Upload-Content-Type': String(q.mime || 'application/pdf') };
    if (q.origin) hd.Origin = String(q.origin);
    var rs = UrlFetchApp.fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id', { method: 'post', contentType: 'application/json; charset=UTF-8', headers: hd, muteHttpExceptions: true,
      payload: JSON.stringify({ name: String(q.name || 'plano.pdf'), mimeType: String(q.mime || 'application/pdf'), parents: [carpeta_().getId()] }) });
    var hh = rs.getAllHeaders(), loc = hh.Location || hh.location;
    if (rs.getResponseCode() >= 300 || !loc) return { ok: false, error: 'Drive no abrio la subida (' + rs.getResponseCode() + ')' };
    return { ok: true, url: loc };
  }
  if (q.action === 'plan_chk') {   // revisa un enlace de Drive pegado por el usuario
    if (!puede_(yo, ['tickets'], 'e') && !puede_(yo, ['tickets'], 'c')) return NO;
    try { var fc = DriveApp.getFileById(String(q.id)); return { ok: true, name: fc.getName(), mime: fc.getMimeType() }; }
    catch (e) { return { ok: false, error: 'No pude abrir ese archivo. En Drive: Compartir > Acceso general > "Cualquier persona con el enlace" (Lector) y pega el enlace otra vez.' }; }
  }
  if (q.action === 'plan_up') {
    if (!puede_(yo, ['tickets', 'drl'], 'e') && !puede_(yo, ['tickets', 'drl'], 'c')) return NO;   // drl: archivo del invoice
    var f = carpeta_().createFile(Utilities.newBlob(Utilities.base64Decode(q.data), q.mime, q.name));
    return { ok: true, id: f.getId() };
  }
  if (q.action === 'anot_save') {   // guarda las marcas sobre el PDF (solo quien tenga el permiso "Editar PDF del plano")
    if (!puede_(yo, ['tickets'], 'a')) return { ok: false, error: 'Tu categoría no puede editar el PDF del plano' };
    var js = leer_('Trabajos').filter(function (x) { return x.id === String(q.job); })[0];
    if (!js) return { ok: false, error: 'Trabajo no encontrado' };
    var txt = String(q.data || ''); if (txt.length > 4000000) return { ok: false, error: 'Hay demasiadas marcas' };
    try { JSON.parse(txt); } catch (e) { return { ok: false, error: 'Datos inválidos' }; }
    var ahoraN = new Date().toISOString(), quienN = yo.nombre || yo.correo || '';
    if (js.anot_id) { try { DriveApp.getFileById(js.anot_id).setContent(txt); } catch (e) { js.anot_id = ''; } }
    if (!js.anot_id) js.anot_id = carpeta_().createFile('anot_' + js.id + '.json', txt, 'application/json').getId();
    js.anot_por = quienN; js.anot_cuando = ahoraN; guardar_('Trabajos', js);
    return { ok: true, por: quienN, cuando: ahoraN, id: js.anot_id };
  }
  if (q.action === 'anot_get') {
    var jg = leer_('Trabajos').filter(function (x) { return x.id === String(q.job); })[0];
    if (!jg || !jg.anot_id) return { ok: true, data: '', por: '', cuando: '' };
    var tg = ''; try { tg = DriveApp.getFileById(jg.anot_id).getBlob().getDataAsString(); } catch (e) {}
    return { ok: true, data: tg, por: jg.anot_por || '', cuando: jg.anot_cuando || '' };
  }
  if (q.action === 'plan_get') {
    var b = DriveApp.getFileById(q.id).getBlob();
    if (q.len) { var by = b.getBytes(), of = Number(q.off) || 0;   // por pedazos (para bajar varios a la vez, mas rapido)
      return { ok: true, mime: b.getContentType(), size: by.length, data: Utilities.base64Encode(by.slice(of, of + Number(q.len))) }; }
    return { ok: true, mime: b.getContentType(), data: Utilities.base64Encode(b.getBytes()) };
  }

  if (q.action === 'rpt_list') {
    if (yo.ve.indexOf('repo') < 0 && rol !== 'admin') return NO;
    var vr = ver_();
    if (q.v && vr && q.v === vr) return { ok: true, same: true, v: vr };
    var wr = leer_('Trabajadores').map(function (w) { return { nombre: w.nombre, activo: w.activo, ocupacion: w.ocupacion }; });
    return { ok: true, hoy: hoy_(), rows: leer_('Reportes'), workers: wr, comps: leer_('Companias').map(function (x) { return x.nombre; }), grupos: leer_('Contratistas').map(function (x) { return x.nombre; }), v: vr, yo: yo.nombre || yo.correo || '' };
  }
  if (q.action === 'proc_set') {   // oficina/admin: marcar o quitar "procesado" (t = 'rep' | 'as')
    if (rol !== 'editor') return NO;
    var pv = q.on ? new Date().toISOString() : '', pid = String(q.id || '');
    if (q.t === 'as') leer_('Asistencia').forEach(function (r) { if (ridDe_(r) === pid && (r.procesado || '') !== pv) { r.procesado = pv; if (!pv) r.del_pide = ''; guardar_('Asistencia', r); } });
    else leer_('Reportes').forEach(function (r) { if (String(r.id) === pid && (r.procesado || '') !== pv) { r.procesado = pv; if (!pv) r.del_pide = ''; guardar_('Reportes', r); } });
    return { ok: true, procesado: pv };
  }
  if (q.action === 'del_ok') {   // oficina/admin permite borrar un reporte procesado
    if (rol !== 'admin' && rol !== 'editor') return NO;
    var did = String(q.id || '');
    if (q.t === 'as') {
      var ld = LockService.getScriptLock(); ld.waitLock(20000);
      try {
        var ta = leer_('Asistencia'), ma = ta.filter(function (r) { return ridDe_(r) === did; });
        if (ma.length && ma[0].tipo === 'entrada') {
          var cn = ma.filter(function (r) { return ta.some(function (x) { return x.fecha === r.fecha && x.trabajador === r.trabajador && x.tipo === 'salida'; }); });
          if (cn.length) return { ok: false, error: 'Hay salidas de ' + cn.map(function (r) { return r.trabajador; }).join(', ') + ' ese día. Borra o edita primero el reporte de salida.' };
        }
        ma.forEach(function (r) { borrar_('Asistencia', r.id); });
      } finally { ld.releaseLock(); }
    } else {
      var dr = leer_('Reportes').filter(function (r) { return String(r.id) === did; })[0];
      if (dr) {
        var fd = []; try { JSON.parse(dr.grupos || '[]').forEach(function (g) { (g.f || []).forEach(function (f) { String(f).split('.').forEach(function (i) { if (i) fd.push(i); }); }); }); } catch (x) {}
        borrar_('Reportes', dr.id); fotosPend_(fd);
      }
    }
    return { ok: true };
  }
  if (q.action === 'del_no') {   // oficina/admin rechaza el pedido
    if (rol !== 'admin' && rol !== 'editor') return NO;
    var nid = String(q.id || '');
    if (q.t === 'as') leer_('Asistencia').forEach(function (r) { if (ridDe_(r) === nid && r.del_pide) { r.del_pide = ''; guardar_('Asistencia', r); } });
    else leer_('Reportes').forEach(function (r) { if (String(r.id) === nid && r.del_pide) { r.del_pide = ''; guardar_('Reportes', r); } });
    return { ok: true };
  }
  if (q.action === 'mk_list') {   // avisos de "Actualización de marcas": los escribe el skill de revisar marcas en la pestaña Avisos
    if (yo.ve.indexOf('alltk') < 0 && rol !== 'admin') return { ok: true, rows: [] };   // solo quien puede ver la pestaña Tickets
    var lim = new Date(Date.now() - 60 * 86400000).toISOString().slice(0, 10);
    var av = leer_('Avisos').filter(function (r) { return String(r.fecha) >= lim; });
    av.sort(function (a, b) { return String(b.fecha + (b.hora || '')).localeCompare(String(a.fecha + (a.hora || ''))); });
    return { ok: true, rows: av.slice(0, 200) };
  }
  if (q.action === 'att_seen') {   // oficina/admin abrio el reporte de asistencia
    if (rol !== 'admin' && rol !== 'editor') return { ok: true };
    var ia = (q.ids || []).map(String), ahoraA = new Date().toISOString();
    leer_('Asistencia').forEach(function (r) { if (ia.indexOf(ridDe_(r)) >= 0 && !r.visto) { r.visto = ahoraA; guardar_('Asistencia', r); } });
    return { ok: true };
  }
  if (q.action === 'rpt_seen') {   // oficina/admin abrio el reporte: deja de ser "Nuevo" para todos
    if (rol !== 'admin' && rol !== 'editor') return { ok: true };
    var ids = (q.ids || []).map(String), ahoraV = new Date().toISOString();
    leer_('Reportes').forEach(function (r) { if (ids.indexOf(String(r.id)) >= 0 && !r.visto) { r.visto = ahoraV; guardar_('Reportes', r); } });
    return { ok: true };
  }
  if (q.action === 'ping') {
    if (!yo.correo) return { ok: true };
    var lp = LockService.getScriptLock();
    if (lp.tryLock(3000)) {
      try {
        var pr = presGet_();
        pr[yo.correo.toLowerCase()] = { t: Date.now(), v: String(q.v || '').slice(0, 12) };
        PropertiesService.getScriptProperties().setProperty('PRES', JSON.stringify(pr));
        fotosLimpiar_();
      } finally { lp.releaseLock(); }
    }
    return { ok: true };
  }
  if (q.action === 'ntfy_info') {
    if (rol !== 'admin') return NO;
    var tp = ntfyTopic_(true), env = false;
    if (q.test) { try { env = ntfyEnviar_('Prueba VMA', 'Si ves esto, los avisos funcionan.'); } catch (e) { return { ok: false, error: 'No pude enviar: ' + e }; } }
    return { ok: true, topic: tp, url: 'https://ntfy.sh/' + tp, enviado: env };
  }
  if (q.action === 'pres_list') {
    if (rol !== 'admin') return NO;
    var pg = presGet_();
    return { ok: true, now: Date.now(), users: usu_().map(function (u) { var x = pg[String(u.correo).toLowerCase()] || {}; return { correo: u.correo, nombre: u.nombre || u.correo, rol: u.rol, t: x.t || 0, v: x.v || '' }; }) };
  }
  if (q.action === 'rpt_sum') {
    // Totales de pies (Normal / Piedra) por trabajo, para las barras de avance en Trabajos. Lo puede pedir cualquier usuario con acceso.
    var vs = ver_();
    var nk = function (x) { return String(x || '').replace(/\s+/g, ' ').trim().toLowerCase(); };
    var nm = function (v) { var n = parseFloat(String(v == null ? '' : v).replace(',', '.')); return isFinite(n) ? n : 0; };
    var sums = {};
    leer_('Reportes').forEach(function (r) {
      var gs = []; try { gs = JSON.parse(r.grupos || '[]') || []; } catch (e) {}
      var k = nk(r.trabajo), o = sums[k] || (sums[k] = { n: 0, p: 0 });
      gs.forEach(function (g) { o.n += nm(g.ff) + nm(g.fp); o.p += nm(g.ffp) + nm(g.fpp); });
    });
    return { ok: true, sums: sums, v: vs, comps: leer_('Companias').map(function (x) { return x.nombre; }) };
  }
  if (q.action === 'rpt_photo_up') {
    if (!puede_(yo, ['repo'], 'c') && !puede_(yo, ['repo'], 'e')) return NO;
    var fd = fotos_(), a1 = fd.createFile(Utilities.newBlob(Utilities.base64Decode(q.data), 'image/jpeg', 'f_' + Date.now() + '.jpg'));
    var b1 = fd.createFile(Utilities.newBlob(Utilities.base64Decode(q.thumb), 'image/jpeg', 't_' + Date.now() + '.jpg'));
    return { ok: true, id: a1.getId() + '.' + b1.getId() };
  }
  if (q.action === 'rpt_photo') {
    var pid = String(q.id || '').split('.')[q.thumb ? 1 : 0] || String(q.id || '').split('.')[0];
    var pb = DriveApp.getFileById(pid).getBlob();
    return { ok: true, data: Utilities.base64Encode(pb.getBytes()) };
  }
  if (q.action === 'rpt_save') {
    var nuevo = !q.id;
    if (nuevo ? !puede_(yo, ['repo'], 'c') : !puede_(yo, ['repo'], 'e')) return NO;
    var lr = LockService.getScriptLock(); lr.waitLock(20000);
    try {
      var fch = String(q.fecha || '');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(fch)) return { ok: false, error: 'Fecha inválida' };
      var limpio = function (x, n) { return String(x == null ? '' : x).replace(/\s+/g, ' ').trim().slice(0, n || 80); };
      var comp = limpio(q.compania), trab = limpio(q.trabajo, 120);
      if (!comp) return { ok: false, error: 'Escoge la compañía' };
      if (!trab) return { ok: false, error: 'Escoge el trabajo' };
      var sup = (q.supervisores || []).map(function (x) { return limpio(x); }).filter(Boolean).slice(0, 10);
      var gr = (q.grupos || []).slice(0, 6).map(function (g) {
        var n = function (v) { return String(v == null ? '' : v).replace(',', '.').replace(/[^0-9.]/g, '').slice(0, 9); };
        return { c: limpio(g.c), w: String(g.w || '').replace(/\s+/g, ' ').trim().slice(0, 400), t: g.t === 'piedra' ? 'piedra' : 'normal', ff: n(g.ff), fp: n(g.fp), ffp: g.t === 'piedra' ? n(g.ffp) : '', fpp: g.t === 'piedra' ? n(g.fpp) : '', o: String(g.o || '').trim().slice(0, 1500), f: (g.f || []).map(function (x) { return String(x).replace(/[^A-Za-z0-9_\-.]/g, ''); }).filter(Boolean).slice(0, 4) };
      }).filter(function (g) { return g.c || g.w || g.ff || g.fp || g.ffp || g.fpp || g.o || g.f.length; });
      var ahora = new Date().toISOString(), quien = yo.nombre || yo.correo || '', cur = null;
      if (!nuevo) { cur = leer_('Reportes').filter(function (r) { return r.id === q.id; })[0]; if (!cur) return { ok: false, error: 'No encontré ese reporte' }; }
      var row = { id: nuevo ? Utilities.getUuid().slice(0, 8) : cur.id, fecha: fch, supervisores: sup.join(','), compania: comp, trabajo: trab, responsable: nuevo ? quien : cur.responsable, grupos: JSON.stringify(gr), obs_final: String(q.obs_final || '').trim().slice(0, 2000), modificado: ahora, mod_por: quien, creado: nuevo ? ahora : cur.creado, creado_por: nuevo ? yo.correo : cur.creado_por, visto: rol === 'admin' ? 'A' : '', procesado: nuevo ? '' : (cur.procesado || ''), del_pide: nuevo ? '' : (cur.del_pide || ''), cambios: nuevo ? '' : JSON.stringify({ por: quien, cuando: ahora, l: difRep_(cur, { fecha: fch, supervisores: sup.join(','), compania: comp, trabajo: trab, obs_final: String(q.obs_final || '').trim().slice(0, 2000) }, gr) }) };
      if (JSON.stringify(row).length > 45000) return { ok: false, error: 'El reporte es demasiado largo' };
      guardar_('Reportes', row);
      if (nuevo) pendiente_(function () { avisoReporte_(row, gr, yo); });   // el aviso sale cuando ya se solto el candado
      var agrega = function (tabla, nom) {
        if (!nom) return;
        var ya = leer_(tabla).some(function (x) { return x.nombre.toLowerCase() === nom.toLowerCase(); });
        if (!ya) guardar_(tabla, { nombre: nom });
      };
      agrega('Companias', comp);
      gr.forEach(function (g) { agrega('Contratistas', g.c); });
      return { ok: true, row: row };
    } finally { lr.releaseLock(); }
  }
  if (q.action === 'rpt_del') {
    if (!puede_(yo, ['repo'], 'b')) return NO;
    var dl = leer_('Reportes').filter(function (r) { return r.id === q.id; })[0];
    if (dl && dl.procesado && rol !== 'admin' && rol !== 'editor') {
      dl.del_pide = JSON.stringify({ por: yo.nombre || yo.correo || '', cuando: new Date().toISOString() }); guardar_('Reportes', dl);
      return { ok: false, bloqueado: true, error: 'Este reporte ya fue procesado por la oficina. Se envió un aviso a la oficina para pedir permiso.' };
    }
    if (dl) {
      var fids = []; try { JSON.parse(dl.grupos || '[]').forEach(function (g) { (g.f || []).forEach(function (f) { String(f).split('.').forEach(function (i) { if (i) fids.push(i); }); }); }); } catch (x) {}
      borrar_('Reportes', q.id);
      fotosPend_(fids);   // las fotos se borran despues, en segundo plano, para que borrar el reporte sea instantaneo
    }
    return { ok: true };
  }
  if (/^drl_/.test(String(q.action))) return driles_(q, yo);
  if (q.action === 'us_list') {
    if (rol !== 'admin') return NO;
    var url = ''; try { url = ScriptApp.getService().getUrl(); } catch (x) {}
    return { ok: true, rn: rolNombres_(), users: leer_('Usuarios'), wks: leer_('Trabajadores').filter(function (w) { return !/^(no|n|0|false|inactivo)$/i.test(String(w.activo).trim()); }).map(function (w) { return w.nombre; }), abierto: yo.abierto, url: url, base: PropertiesService.getScriptProperties().getProperty('BASE') || 'https://apps-jb.github.io/vma/' };
  }
  if (q.action === 'base_set') {
    if (rol !== 'admin') return NO;
    var bs = String(q.base || '').trim();
    if (bs && !/^https:\/\//i.test(bs)) return { ok: false, error: 'La dirección debe empezar con https://' };
    PropertiesService.getScriptProperties().setProperty('BASE', bs);
    return { ok: true };
  }
  if (q.action === 'us_set') {
    if (rol !== 'admin') return NO;
    var u = q.row || {}, correo = String(u.correo || '').trim().toLowerCase();
    if (correo.indexOf('@') < 1) return { ok: false, error: 'Escribe un correo válido' };
    if (!rolOk_(u.rol)) return { ok: false, error: 'Categoría inválida' };
    if (String(u.clave || '').trim().length < 4) return { ok: false, error: 'La clave debe tener al menos 4 caracteres' };
    var us = leer_('Usuarios');
    if (yo.abierto && u.rol !== 'admin') return { ok: false, error: 'El primer usuario debe ser Admin' };
    var otros = us.filter(function (x) { return x.rol === 'admin' && x.correo.toLowerCase() !== correo; });
    if (u.rol !== 'admin' && !yo.abierto && !otros.length) return { ok: false, error: 'Debe quedar al menos un Admin' };
    guardar_('Usuarios', { correo: correo, nombre: String(u.nombre || '').trim(), rol: u.rol, clave: String(u.clave).trim(), trabajos: u.rol === 'cuadrilla' ? String(u.trabajos || '') : '', pestanas: '', ve: '', permisos: '', trabajador: u.rol === 'admin' ? '' : String(u.trabajador || '').trim() });
    return { ok: true };
  }
  if (q.action === 'roles_get') {
    if (rol !== 'admin') return NO;
    return { ok: true, roles: roles_(), rn: rolNombres_() };
  }
  if (q.action === 'roles_new') {
    if (rol !== 'admin') return NO;
    var nn = String(q.nombre || '').trim().slice(0, 40);
    if (nn.length < 2) return { ok: false, error: 'Escribe el nombre de la categoría' };
    var ya = roles_(); for (var kk in ya) { if (String(ya[kk].nombre || '').toLowerCase() === nn.toLowerCase() || kk === nn.toLowerCase()) return { ok: false, error: 'Ya existe una categoría con ese nombre' }; }
    var key = 'c_' + Date.now().toString(36);
    guardar_('Roles', { rol: key, ve: 'tickets,mapa', permisos: 'tickets:e;alltk:;mapa:;asis:;rep:;repo:', nombre: nn, custom: '1' });
    CacheService.getScriptCache().remove('ROL');
    return { ok: true, roles: roles_(), rn: rolNombres_(), key: key };
  }
  if (q.action === 'roles_del') {
    if (rol !== 'admin') return NO;
    var dk = String(q.rol || ''), rd0 = roles_()[dk];
    if (!rd0 || !rd0.custom) return { ok: false, error: 'Solo se pueden borrar las categorías que tú creaste' };
    var en = leer_('Usuarios').filter(function (x) { return x.rol === dk; });
    if (en.length) return { ok: false, error: 'Hay ' + en.length + ' usuario(s) con esta categoría. Cámbiales la categoría primero.' };
    borrar_('Roles', dk); CacheService.getScriptCache().remove('ROL');
    return { ok: true, roles: roles_(), rn: rolNombres_() };
  }
  if (q.action === 'roles_set') {
    if (rol !== 'admin') return NO;
    var rr = String(q.rol || '');
    if (!ROLDEF_[rr] && !(roles_()[rr] && roles_()[rr].custom)) return { ok: false, error: 'Categoría inválida' };
    var vv = String(q.ve || '').split(',').filter(function (x) { return TABS_.indexOf(x) >= 0; }).join(',') || '-';
    var pp = TABS_.map(function (t) { var m = new RegExp(t + ':([ecbfpaovi]*)').exec(String(q.permisos || '')); var l = m ? m[1].replace(/[^ecbfpaovi]/g, '') : ''; if (t !== 'repo') l = l.replace('i', ''); if (t !== 'tickets') l = l.replace('a', '').replace('v', ''); if (t !== 'rep') l = l.replace('f', '').replace('o', ''); if (t !== 'asis') l = l.replace('p', ''); if (rr === 'ver') l = ''; return t + ':' + l; }).join(';');
    var rcur = roles_()[rr] || {}; guardar_('Roles', { rol: rr, ve: vv, permisos: pp, nombre: rcur.custom ? rcur.nombre : '', custom: rcur.custom ? '1' : '' });
    CacheService.getScriptCache().remove('ROL');
    return { ok: true, roles: roles_() };
  }
  if (q.action === 'us_del') {
    if (rol !== 'admin') return NO;
    var c2 = String(q.correo || '').trim().toLowerCase();
    var resto = leer_('Usuarios').filter(function (x) { return x.correo.toLowerCase() !== c2 && x.rol === 'admin'; });
    if (!resto.length) return { ok: false, error: 'Debe quedar al menos un Admin' };
    borrar_('Usuarios', c2); return { ok: true };
  }
  return { ok: false, error: 'accion desconocida' };
}

// ---- Driles (por ahora solo el admin): gastos de cada drill y produccion $ = FT de Reportes x precio por FT del trabajo ----
function driles_(q, yo) {
  if (yo.rol !== 'admin' && yo.ve.indexOf('drl') < 0) return { ok: false, error: 'Tu categoría no puede ver Driles' };
  var NOD = { ok: false, error: 'Tu categoría no permite hacer esto en Driles' };
  var t = function (x, n) { return String(x == null ? '' : x).replace(/\s+/g, ' ').trim().slice(0, n || 80); };
  var dinero = function (x) { var v = String(x == null ? '' : x).replace(/[^0-9.\-]/g, ''); return isFinite(parseFloat(v)) ? String(Math.round(parseFloat(v) * 100) / 100) : ''; };
  var fechaOk = function (x) { return /^\d{4}-\d{2}-\d{2}$/.test(String(x || '')); };
  var histOk = function (h) { var a = []; try { a = JSON.parse(h || '[]') || []; } catch (e) {} return JSON.stringify(a.filter(function (x) { return x && fechaOk(x.d); }).map(function (x) { return { d: x.d, r: t(x.r) }; }).sort(function (a, b) { return a.d < b.d ? -1 : 1; }).slice(-60)); };
  if (q.action === 'drl_list') {
    var rep = leer_('Reportes').map(function (r) {
      var gs = []; try { gs = JSON.parse(r.grupos || '[]') || []; } catch (e) {}
      var n = function (v) { var x = parseFloat(String(v == null ? '' : v).replace(',', '.')); return isFinite(x) ? x : 0; };
      return { f: r.fecha, t: String(r.trabajo || '').toUpperCase(), g: gs.map(function (g) { return [String(g.c || ''), n(g.ff) + n(g.fp) + n(g.ffp) + n(g.fpp)]; }) };
    });
    var pr = {}; leer_('Trabajos').forEach(function (j) { pr[String(j.nombre || '').replace(/\s+/g, ' ').trim().toUpperCase()] = parseFloat(j.precio_ft) || 0; });
    var dl = leer_('Trabajadores').filter(function (w) { return /(^|,)\s*dril/i.test(String(w.ocupacion || '')); }).map(function (w) { return w.nombre; });
    return { ok: true, hoy: hoy_(), gastos: invEnlazar_(leer_('Driles')), drills: leer_('Drills'), drileros: dl, rep: rep, precio: pr };
  }
  var lk = LockService.getScriptLock(); lk.waitLock(20000);
  try {
    if (q.action === 'drl_gasto') {
      var g = q.row || {}, ex = g.id ? leer_('Driles').filter(function (r) { return r.id === String(g.id); })[0] : null;
      if (!puede_(yo, ['drl'], g.id ? 'e' : 'c')) return NOD;
      if (g.id && !ex) return { ok: false, error: 'No encontré ese gasto (quizá lo borraron)' };
      if (!fechaOk(g.fecha)) return { ok: false, error: 'Fecha inválida' };
      if (!leer_('Drills').some(function (d) { return d.id === String(g.drill); })) return { ok: false, error: 'Escoge el drill' };
      if (!dinero(g.monto)) return { ok: false, error: 'Escribe el monto' };
      var row = { id: ex ? ex.id : Utilities.getUuid().slice(0, 8), fecha: g.fecha, drill: String(g.drill), descripcion: t(g.descripcion, 1000), monto: dinero(g.monto), invoice: t(g.invoice, 60), inv_id: String(g.inv_id || '').replace(/[^A-Za-z0-9_\-]/g, '') || invMapa_()[invClave_(g.invoice)] || '', comentarios: t(g.comentarios, 1000), responsable: t(g.responsable), creado: ex ? ex.creado : new Date().toISOString(), creado_por: ex ? ex.creado_por : (yo.correo || '') };
      guardar_('Driles', row); return { ok: true, row: row };
    }
    if (q.action === 'drl_gasto_del') { if (!puede_(yo, ['drl'], 'b')) return NOD; borrar_('Driles', String(q.id || '')); return { ok: true }; }
    if (q.action === 'drl_maq') { if (!puede_(yo, ['drl'], 'e')) return NOD;
      var m = q.row || {}, nm = t(m.nombre);
      if (!nm) return { ok: false, error: 'Escribe el nombre del drill' };
      var ds = leer_('Drills');
      if (ds.some(function (d) { return d.id !== String(m.id || '') && d.nombre.toLowerCase() === nm.toLowerCase(); })) return { ok: false, error: 'Ya hay un drill con ese nombre' };
      var mr = { id: m.id && ds.some(function (d) { return d.id === String(m.id); }) ? String(m.id) : Utilities.getUuid().slice(0, 8), nombre: nm, hist: histOk(m.hist) };
      guardar_('Drills', mr); return { ok: true, row: mr };
    }
    if (q.action === 'drl_imp') { if (!puede_(yo, ['drl'], 'e')) return NOD;   // importa la hoja vieja: una pestaña por drill (la que tiene "VIN" arriba y encabezados DATE / DESCRIPTION OF PART / AMOUNT / INVOICE #)
      var id = (String(q.url || '').match(/\/d\/([A-Za-z0-9_-]{20,})/) || [])[1] || String(q.url || '').trim();
      var ss; try { ss = SpreadsheetApp.openById(id); } catch (e) { return { ok: false, error: 'No pude abrir esa hoja. Revisa el link y que tu cuenta de Google tenga acceso a ella.' }; }
      var ds2 = leer_('Drills'), gs2 = leer_('Driles'), nuevos = 0, maqs = 0, ahora = new Date().toISOString();
      var ya = {}; gs2.forEach(function (r) { ya[r.drill + '|' + r.fecha + '|' + r.invoice + '|' + r.monto] = 1; });
      ss.getSheets().forEach(function (sh) {
        var v = sh.getDataRange().getDisplayValues(), hr = -1, vin = '';
        for (var i = 0; i < Math.min(v.length, 15) && hr < 0; i++) v[i].forEach(function (c) { if (/VIN/i.test(c) && !vin) vin = c.replace(/\s+/g, ' ').trim(); if (String(c).trim().toUpperCase() === 'DATE') hr = i; });
        if (hr < 0 || !vin) return;
        var H = v[hr].map(function (c) { return String(c).trim().toUpperCase(); }), col = function (re) { for (var k = 0; k < H.length; k++) if (re.test(H[k])) return k; return -1; };
        var cF = col(/^DATE$/), cD = col(/DESCRIPTION/), cM = col(/AMOUNT/), cI = col(/INVOICE/), cR = col(/CREW|RESPONSABLE/), cC = [col(/COMMENT/), col(/PAYMENT/)].filter(function (k) { return k >= 0; });
        var mo = vin.match(/D\d+\s*x\s*\d+/i), vn = vin.replace(/\s/g, '').match(/VIN#?([A-Z0-9]+)/i);
        var nombre = mo && vn ? 'Vermeer ' + mo[0].replace(/\s/g, '') + ' ·' + vn[1].slice(-4) : vin.slice(0, 60);
        var d = ds2.filter(function (x) { return x.nombre === nombre; })[0];
        if (!d) { d = { id: Utilities.getUuid().slice(0, 8), nombre: nombre, hist: '[]' }; ds2.push(d); maqs++; }
        var hist = []; try { hist = JSON.parse(d.hist || '[]'); } catch (e) {}
        var filas = [];
        v.slice(hr + 1).forEach(function (r) {
          var m2 = String(r[cF] || '').trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/), monto = dinero(r[cM]);
          if (!m2 || !monto) return;   // filas sin fecha (como la de TOTAL) no son gastos
          var fe = m2[3] + '-' + ('0' + m2[1]).slice(-2) + '-' + ('0' + m2[2]).slice(-2), inv = t(r[cI], 60), resp = cR >= 0 ? t(r[cR]) : '';
          if (/\d/.test(resp) || resp.length > 40) resp = '';   // a veces en esa columna escribieron como se pago
          if (resp && (!hist.length || hist[hist.length - 1].r !== resp) && !hist.some(function (x) { return x.d === fe && x.r === resp; })) hist.push({ d: fe, r: resp });
          var k = d.id + '|' + fe + '|' + inv + '|' + monto; if (ya[k]) return; ya[k] = 1;
          filas.push({ id: Utilities.getUuid().slice(0, 8), fecha: fe, drill: d.id, descripcion: t(r[cD], 1000), monto: monto, invoice: inv, inv_id: '', comentarios: cC.map(function (k2) { return t(r[k2], 500); }).filter(Boolean).join(' · '), responsable: resp, creado: ahora, creado_por: yo.correo || '' });
        });
        d.hist = histOk(JSON.stringify(hist)); guardar_('Drills', d);
        if (filas.length) { guardarMuchos_('Driles', filas); nuevos += filas.length; }
      });
      return { ok: true, n: nuevos, maqs: maqs };
    }
  } finally { lk.releaseLock(); }
  return { ok: false, error: 'accion desconocida' };
}

function hoja_(n) {                  // si falta la hoja o su encabezado, los crea
  var c = SCHEMA[n];
  if (!c) throw new Error('tabla invalida');
  var ss = libro_(), cc = CacheService.getScriptCache(), hk = 'H:' + n + ':' + c.length, sh = ss.getSheetByName(n);
  if (sh && cc.get(hk)) return sh;
  sh = pestana_(ss, n);
  if (String(sh.getRange(1, 1, 1, 1).getValues()[0][0]) !== c[0]) {
    sh.getRange(1, 1, sh.getMaxRows(), c.length).setNumberFormat('@');
    sh.getRange(1, 1, 1, c.length).setValues([c]).setFontWeight('bold');
    sh.setFrozenRows(1);
  } else if (String(sh.getRange(1, c.length, 1, 1).getValues()[0][0]) !== c[c.length - 1]) {
    sh.getRange(1, 1, 1, c.length).setValues([c]).setFontWeight('bold');   // agrega columnas nuevas
  }
  cc.put(hk, '1', 21600);
  return sh;
}

function leer_(n) {
  var sh = hoja_(n), v = sh.getDataRange().getValues(), h = SCHEMA[n];
  return v.slice(1).filter(function (r) { return r[0] !== ''; }).map(function (r) {
    var o = {}; h.forEach(function (k, i) { o[k] = String(r[i]); }); return o;
  });
}

function cambio_(k, a, d) { a = a == null || a === '' ? '—' : String(a).slice(0, 160); d = d == null || d === '' ? '—' : String(d).slice(0, 160); return a === d ? null : { k: k, a: a, d: d }; }
function difRep_(cur, row, gr) {
  var L = [], add = function (x) { if (x) L.push(x); };
  add(cambio_('Fecha', cur.fecha, row.fecha)); add(cambio_('Supervisor', cur.supervisores, row.supervisores));
  add(cambio_('Trabajo', cur.trabajo, row.trabajo)); add(cambio_('Compañía', cur.compania, row.compania));
  var og = []; try { og = JSON.parse(cur.grupos || '[]') || []; } catch (e) { og = []; }
  var etq = { c: 'Grupo', t: 'Tipo', ff: 'Ft Fibra', fp: 'Ft Pipe', ffp: 'Ft Fibra piedra', fpp: 'Ft Pipe piedra', o: 'Observación' };
  for (var i = 0; i < Math.max(og.length, gr.length); i++) {
    var A = og[i], B = gr[i], p = 'Grupo ' + (i + 1) + ' · ';
    if (!A) { add({ k: 'Grupo ' + (i + 1), a: '—', d: 'Agregado' + (B.c ? ': ' + B.c : '') }); continue; }
    if (!B) { add({ k: 'Grupo ' + (i + 1), a: A.c || 'Grupo', d: 'Eliminado' }); continue; }
    for (var f in etq) add(cambio_(p + etq[f], f === 't' ? (A.t === 'piedra' ? 'Piedra' : 'Normal') : A[f], f === 't' ? (B.t === 'piedra' ? 'Piedra' : 'Normal') : B[f]));
    add(cambio_(p + 'Fotos', (A.f || []).length, (B.f || []).length));
  }
  add(cambio_('Observaciones', cur.obs_final, row.obs_final));
  return L.slice(0, 30);
}
function guardar_(n, row) {
  if (n === 'Usuarios') CacheService.getScriptCache().remove('USU');
  var sh = hoja_(n), cols = SCHEMA[n];
  if (n === 'Tickets') row.actualizado = new Date().toISOString();
  var vals = cols.map(function (c) { return row[c] == null ? '' : String(row[c]); });
  var last = sh.getLastRow(), pos = -1;
  if (last > 1) {
    var ids = sh.getRange(2, 1, last - 1, 1).getValues();
    for (var i = 0; i < ids.length; i++) if (String(ids[i][0]) === String(row[cols[0]])) { pos = i + 2; break; }
  }
  if (pos < 0) pos = last + 1;
  sh.getRange(pos, 1, 1, cols.length).setNumberFormat('@').setValues([vals]);
}

// Carpeta de Drive "VERMEER INVOICES": los PDF se llaman "Invoice P62690 December 7 2026.PDF" o "Vermeer Invoice #144267 1.8.26.pdf"
var INV_FOLDER_ = '1LCCBZb5iwnJTodITvAiUTbLEU0w42N-o';
function invClave_(x) { return String(x || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
function invMapa_() {
  var c = CacheService.getScriptCache(), s = c.get('INVMAP'); if (s) return JSON.parse(s);
  var m = {};
  try { var it = DriveApp.getFolderById(INV_FOLDER_).getFiles();
    while (it.hasNext()) { var f = it.next(); (f.getName().match(/[A-Z]?\d{5,}/gi) || []).forEach(function (k) { k = invClave_(k); if (!m[k]) m[k] = f.getId(); }); }
  } catch (e) { return m; }
  try { c.put('INVMAP', JSON.stringify(m), 600); } catch (e) {}
  return m;
}
// pone el archivo de Drive a los gastos que tienen invoice # pero no archivo, y lo guarda en la hoja
function invEnlazar_(gs) {
  var falta = gs.filter(function (g) { return g.invoice && !g.inv_id; }); if (!falta.length) return gs;
  var m = invMapa_(), cambia = {};
  falta.forEach(function (g) { var id = m[invClave_(g.invoice)]; if (id) { g.inv_id = id; cambia[g.id] = id; } });
  if (!Object.keys(cambia).length) return gs;
  var lk = LockService.getScriptLock(); if (!lk.tryLock(5000)) return gs;
  try { var sh = hoja_('Driles'), v = sh.getDataRange().getValues(), ci = SCHEMA.Driles.indexOf('inv_id'), col = [];
    for (var i = 1; i < v.length; i++) col.push([cambia[String(v[i][0])] || v[i][ci]]);
    if (col.length) sh.getRange(2, ci + 1, col.length, 1).setNumberFormat('@').setValues(col);
  } finally { lk.releaseLock(); }
  return gs;
}
function fotosPend_(ids) {
  if (!ids || !ids.length) return;
  var p = PropertiesService.getScriptProperties(), cur = p.getProperty('FOTOS_DEL') || '', arr = cur ? cur.split(',') : [];
  arr = arr.concat(ids);
  var keep = arr.slice(0, 450), over = arr.slice(450);
  p.setProperty('FOTOS_DEL', keep.join(','));
  over.forEach(function (i) { try { DriveApp.getFileById(i).setTrashed(true); } catch (x) {} });
}
function fotosLimpiar_() {
  var p = PropertiesService.getScriptProperties(), cur = p.getProperty('FOTOS_DEL'); if (!cur) return;
  var arr = cur.split(','), t0 = Date.now(), n = 0;
  while (arr.length && n < 12 && Date.now() - t0 < 6000) { var i = arr.shift(); n++; try { DriveApp.getFileById(i).setTrashed(true); } catch (x) {} }
  if (arr.length) p.setProperty('FOTOS_DEL', arr.join(',')); else p.deleteProperty('FOTOS_DEL');
}
// 3 Hour se borra solo cuando el ticket pasa a Marcado despues de pedirlo.
// Al marcar 3 Hour la app guarda en el historial "Pedí 3-hour" con "st:<estatus de ese momento>".
// Si se marco cuando ya estaba Marcado (o es de antes de este cambio y ya estaba Marcado), se queda.
var H3_ = 'Pedí 3-hour';
function limpia3h_(r) {
  var mk = String(r.marcas || '').split(',').filter(String);
  if (mk.indexOf('3h') < 0) return false;
  var h = []; try { h = JSON.parse(r.historial || '[]') || []; } catch (e) { return false; }
  var l = h.filter(function (x) { return x && x.s === H3_ && /^st:/.test(String(x.n || '')); }).pop();
  if (!l) {   // 3 Hour de antes de este cambio: se anota el estatus de hoy y se sigue la regla desde ahora
    h.push({ t: new Date().toISOString(), s: H3_, n: 'st:' + (r.estatus || 'sin_revisar') });
    r.historial = JSON.stringify(h.slice(-30)); return true;
  }
  if (r.estatus !== 'marcado' || String(l.n) === 'st:marcado') return false;
  r.marcas = mk.filter(function (x) { return x !== '3h'; }).join(','); return true;
}
function guardarMuchos_(n, rows) {
  if (!rows.length) return;
  var sh = hoja_(n), cols = SCHEMA[n], last = sh.getLastRow(), pos = {}, nuevos = [], ahora = new Date().toISOString();
  if (last > 1) { var ids = sh.getRange(2, 1, last - 1, 1).getValues(); for (var i = 0; i < ids.length; i++) pos[String(ids[i][0])] = i + 2; }
  rows.forEach(function (row) {
    if (n === 'Tickets') row.actualizado = ahora;
    var vals = cols.map(function (c) { return row[c] == null ? '' : String(row[c]); }), p = pos[String(row[cols[0]])];
    if (p) sh.getRange(p, 1, 1, cols.length).setNumberFormat('@').setValues([vals]); else nuevos.push(vals);
  });
  if (nuevos.length) sh.getRange(last < 1 ? 1 : last + 1, 1, nuevos.length, cols.length).setNumberFormat('@').setValues(nuevos);
}
function borrarMuchos_(n, idsDel) {
  var sh = hoja_(n), last = sh.getLastRow(); if (last < 2 || !idsDel.length) return;
  var set = {}; idsDel.forEach(function (x) { set[String(x)] = 1; });
  var ids = sh.getRange(2, 1, last - 1, 1).getValues(), filas = [];
  for (var i = ids.length - 1; i >= 0; i--) if (set[String(ids[i][0])]) filas.push(i + 2);   // de abajo hacia arriba
  var j = 0;
  while (j < filas.length) { var k = j; while (k + 1 < filas.length && filas[k + 1] === filas[k] - 1) k++; sh.deleteRows(filas[k], k - j + 1); j = k + 1; }
}

function borrar_(n, id) {
  if (n === 'Usuarios') CacheService.getScriptCache().remove('USU');
  var sh = hoja_(n), last = sh.getLastRow();
  if (last < 2) return;
  var ids = sh.getRange(2, 1, last - 1, 1).getValues();
  for (var i = ids.length - 1; i >= 0; i--) if (String(ids[i][0]) === String(id)) sh.deleteRow(i + 2);
}

function fotos_() {
  var p = PropertiesService.getScriptProperties(), id = p.getProperty('CARPETA_FOTOS');
  if (id) { try { return DriveApp.getFolderById(id); } catch (e) {} }
  var f = DriveApp.createFolder('Fotos Reportes VMA');
  p.setProperty('CARPETA_FOTOS', f.getId());
  return f;
}

function carpeta_() {
  var p = PropertiesService.getScriptProperties(), id = p.getProperty('CARPETA');
  if (id) { try { return DriveApp.getFolderById(id); } catch (e) {} }
  var f = DriveApp.createFolder('Planos Tickets 811');
  p.setProperty('CARPETA', f.getId());
  return f;
}

/* ============ RESPALDO AUTOMATICO DE LA HOJA ============
   Cada dia hace una copia de la hoja en la carpeta "Respaldos VMA" de tu Drive y guarda las ultimas 14.
   Para activarlo: en Apps Script elige la funcion "instalarRespaldo" y pulsa Ejecutar (una sola vez; acepta los permisos).
   Para probarlo ya mismo: ejecuta "respaldoAhora". Para recuperar datos: abre la copia y copia lo que necesites.        */
var RESPALDOS_GUARDAR_ = 14;

function respaldoCarpeta_() {
  var p = PropertiesService.getScriptProperties(), id = p.getProperty('CARPETA_RESPALDOS');
  if (id) { try { var f0 = DriveApp.getFolderById(id); if (!f0.isTrashed()) return f0; } catch (e) {} }
  var f = DriveApp.createFolder('Respaldos VMA');
  p.setProperty('CARPETA_RESPALDOS', f.getId());
  return f;
}

function respaldoAhora() {           // lo llama el reloj diario; tambien se puede ejecutar a mano
  var ss = libro_(), fo = respaldoCarpeta_();
  var nombre = 'Respaldo ' + ss.getName() + ' ' + Utilities.formatDate(new Date(), TZ_, 'yyyy-MM-dd HH:mm');
  DriveApp.getFileById(ss.getId()).makeCopy(nombre, fo);
  var lista = [], it = fo.getFiles();
  while (it.hasNext()) { var f = it.next(); if (f.getName().indexOf('Respaldo ') === 0) lista.push({ f: f, t: f.getDateCreated().getTime() }); }
  lista.sort(function (a, b) { return b.t - a.t; });   // las mas nuevas primero; se borran solo las que pasan de 14
  lista.slice(RESPALDOS_GUARDAR_).forEach(function (x) { try { x.f.setTrashed(true); } catch (e) {} });
  Logger.log('Respaldo listo: ' + nombre + ' (' + Math.min(lista.length, RESPALDOS_GUARDAR_) + ' guardados)');
}

function instalarRespaldo() {        // se ejecuta una vez: deja un reloj que hace el respaldo cada dia a las 3 de la madrugada
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'respaldoAhora') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('respaldoAhora').timeBased().everyDays(1).atHour(3).inTimezone(TZ_).create();
  respaldoAhora();
  Logger.log('Listo: respaldo diario activado. Mira la carpeta "Respaldos VMA" en tu Drive.');
}
