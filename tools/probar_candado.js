// Prueba con Google simulado: el candado general no se usa para subir fotos y los avisos salen DESPUES de soltarlo.
const fs = require('fs'), vm = require('vm'), path = require('path');
const ev = [];
const lock = { waitLock() { ev.push('candado:toma'); }, tryLock() { ev.push('candado:toma'); return true; }, releaseLock() { ev.push('candado:suelta'); } };
const ctx = vm.createContext({
  LockService: { getScriptLock: () => lock }, Logger: { log() {} }, console,
  PropertiesService: { getScriptProperties: () => ({ getProperty: () => null, setProperty() {} }) },
  CacheService: { getScriptCache: () => ({ get: () => null, put() {}, remove() {} }) },
  Utilities: { getUuid: () => 'abcdef12-0000', base64Decode: () => [1], newBlob: () => ({}), formatDate: () => 'x' },
  DriveApp: {}, SpreadsheetApp: {}, MailApp: {}, UrlFetchApp: {}, HtmlService: {}, ContentService: {}, ScriptApp: {},
});
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'apps-script', 'Code.gs'), 'utf8'), ctx);
// piezas de la hoja simuladas: solo importa el orden en que pasan las cosas
vm.runInContext(`
  quien_ = function () { return { rol: 'admin', nombre: 'Prueba', ve: [], perm: {}, trabajos: [] }; };
  puede_ = function () { return true; };
  leer_ = function () { return []; };
  guardar_ = function (t) { EV.push('hoja:guarda ' + t); };
  bump_ = function () { EV.push('bump'); };
  fotos_ = function () { return { createFile: function () { EV.push('drive:crea foto'); return { getId: function () { return 'id'; } }; } }; };
  avisoReporte_ = function () { EV.push('aviso:sale'); };
`, Object.assign(ctx, { EV: ev }));
const api = a => JSON.parse(vm.runInContext('api(' + JSON.stringify(JSON.stringify(a)) + ')', ctx));
let mal = 0;
const ok = (c, m) => { console.log((c ? '  ok  ' : '  MAL ') + m); if (!c) mal = 1; };

ev.length = 0;
let r = api({ action: 'rpt_photo_up', data: 'x', thumb: 'y' });
ok(r.ok === true, 'subir foto responde bien');
ok(!ev.some(e => e.startsWith('candado')), 'subir foto NO usa el candado general (no hace esperar a los demas)');

ev.length = 0;
r = api({ action: 'rpt_save', fecha: '2026-01-02', compania: 'C', trabajo: 'T', supervisores: [], grupos: [] });
ok(r.ok === true, 'guardar reporte nuevo responde bien');
const iSuelta = ev.lastIndexOf('candado:suelta'), iAviso = ev.indexOf('aviso:sale'), iHoja = ev.indexOf('hoja:guarda Reportes');
ok(iHoja > ev.indexOf('candado:toma'), 'el reporte se guarda con el candado puesto');
ok(iAviso > iSuelta && iSuelta > iHoja, 'el aviso al celular/correo sale despues de soltar el candado');
ok(ev.filter(e => e === 'aviso:sale').length === 1, 'el aviso sale una sola vez');

ev.length = 0;
vm.runInContext("avisoReporte_ = function () { throw new Error('falla'); }", ctx);
r = api({ action: 'rpt_save', fecha: '2026-01-02', compania: 'C', trabajo: 'T', supervisores: [], grupos: [] });
ok(r.ok === true, 'si el aviso falla, el reporte igual queda guardado y responde bien');

ev.length = 0;
vm.runInContext("leer_ = function (t) { return t === 'Reportes' ? [{ id: 'x', responsable: 'A', creado: 'c', creado_por: 'A', fecha: '2026-01-01', trabajo: 'T', compania: 'C' }] : []; }", ctx);
r = api({ action: 'rpt_save', id: 'x', fecha: '2026-01-02', compania: 'C', trabajo: 'T', supervisores: [], grupos: [] });
ok(r.ok === true && ev.includes('hoja:guarda Reportes'), 'editar un reporte existente lo guarda');
ok(!ev.includes('aviso:sale'), 'editar un reporte viejo no manda aviso');

// ---- Sin correos: el aviso de un reporte nuevo nunca manda correo ----
let correos = 0, ntfy = 0;
ctx.MailApp = { sendEmail() { correos++; }, getRemainingDailyQuota() { return 100; } };
ctx.UrlFetchApp = { fetch() { ntfy++; } };
const aviso = (topic) => {
  ctx.TOPIC = topic; correos = 0; ntfy = 0;
  vm.runInContext(`PropertiesService = { getScriptProperties: function () { return { getProperty: function () { return TOPIC; }, setProperty: function () {} }; } };
    usu_ = function () { return [{ rol: 'admin', correo: 'a@x.com' }, { rol: 'editor', correo: 'b@x.com' }]; };
    avisoReporte_ = ORIG_AVISO;
    avisoReporte_({ trabajo: 'T', compania: 'C', fecha: '2026-01-02' }, [{ ff: '5' }], { nombre: 'P' });`, ctx);
};
ctx.ORIG_AVISO = vm.runInContext('(' + fs.readFileSync(path.join(__dirname, '..', 'apps-script', 'Code.gs'), 'utf8').match(/function avisoReporte_[\s\S]*?\n}\n/)[0].replace('function avisoReporte_', 'function') + ')', ctx);
aviso('');
ok(correos === 0 && ntfy === 0, 'sin avisos al celular activados: no se manda correo ni nada');
aviso('vma-abc');
ok(correos === 0 && ntfy === 1, 'con avisos al celular activados: sale 1 aviso al celular y 0 correos');
process.exit(mal);
