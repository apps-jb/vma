// Prueba la actualizacion automatica (pull) de la app con piezas simuladas:
// una lista que sale ANTES de guardar y llega DESPUES no debe borrar lo que el usuario acaba de guardar (ej. el check de 3 Hour).
const fs = require('fs'), vm = require('vm'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'src', 'Pa6.js'), 'utf8');
const i = src.indexOf('async function pull(first){'), j = src.indexOf('function setTheme');
if (i < 0 || j < i) { console.log('  MAL no encontre la funcion pull en src/Pa6.js'); process.exit(1); }
let mal = 0; const ok = (c, m) => { console.log((c ? '  ok  ' : '  MAL ') + m); if (!c) mal = 1; };

async function escenario(guardaDuranteLista) {
  let alta; const lista = new Promise(r => { alta = r; });
  const ctx = vm.createContext({
    REPLAY: false, pend: 0, lastW: 0, FORCE: 0, FC: false, CERR: false, loaded: true, LV: 'v1', PN: 0, SNAPT: 0, lastSig: '', started: true,
    J: [], T: [{ id: 'a', mk: '' }], ME: { ok: true }, CR: { c: 'x' }, adding: false, njob: false, sel: 'a', MS: {}, GR: {}, ZM: { p: new Set() },
    window: {}, document: { activeElement: null, getElementById: () => null }, navigator: { onLine: true },
    objOf: (c, r) => ({ id: r.id, mk: r.marcas || '' }), cput() {}, offBar() {}, setTimeout() {}, prefetchPlans() {}, $: () => null,
    render() {}, loadSnap: async () => false, showConn() {}, emsg: String, mostrarLogin() {}, console,
    rpc: () => lista,   // la lista que tarda en llegar
  });
  vm.runInContext(src.slice(i, j) + ';this.pull=pull', ctx);
  const p = ctx.pull(false);                       // sale la lista (todavia sin el 3 Hour)
  if (guardaDuranteLista) {                        // mientras viene, el usuario marca 3 Hour y se guarda
    await new Promise(r => setTimeout(r, 5));
    ctx.pend++; ctx.T[0].mk = '3h';
    await new Promise(r => setTimeout(r, 5));
    ctx.pend--; ctx.lastW = Date.now();
  }
  alta({ ok: true, jobs: [], tickets: [{ id: 'a', marcas: '' }], v: 'v2' });   // llega la lista vieja
  await p;
  return ctx;
}
(async () => {
  let c = await escenario(true);
  ok(c.T[0].mk === '3h', 'si el usuario guardo mientras venia la lista, el 3 Hour NO se borra');
  ok(c.LV === 'v1', 'la lista vieja se descarta (la siguiente actualizacion trae todo)');
  c = await escenario(false);
  ok(c.T[0].mk === '' && c.LV === 'v2', 'sin guardados de por medio, la lista se aplica normal');
  process.exit(mal);
})();
