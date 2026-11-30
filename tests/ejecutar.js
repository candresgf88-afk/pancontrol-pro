// Ejecutor de pruebas de PanControl Pro. Sin dependencias: solo Node.js y node:assert.
// Uso: node tests/ejecutar.js
// Carga el código real de app/js/ dentro de un entorno simulado (sin navegador).
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const raiz = path.join(__dirname, '..', 'app', 'js');
const leer = nombre => fs.readFileSync(path.join(raiz, nombre), 'utf8');

// Simula localStorage / sessionStorage con un objeto simple
function almacenamientoSimulado() {
  const guardado = {};
  return {
    getItem: k => (k in guardado ? guardado[k] : null),
    setItem: (k, v) => { guardado[k] = String(v); },
    removeItem: k => { delete guardado[k]; },
  };
}

// Ejecuta datos.js en un contexto aislado y devuelve sus funciones
function cargarDatosJs() {
  const contexto = {
    localStorage: almacenamientoSimulado(),
    sessionStorage: almacenamientoSimulado(),
    window: { name: '' },
  };
  vm.createContext(contexto);
  vm.runInContext(`${leer('datos.js')}
    this.api = { datosIniciales, cargarDatos, guardarSesion, leerSesion, borrarSesion };`, contexto);
  return contexto.api;
}

// Toma la función buscarUsuario tal cual está en ingreso.js (misma regla del ingreso real)
function cargarBuscarUsuario() {
  const fuente = leer('ingreso.js').match(/function buscarUsuario[\s\S]*?\n\}/);
  assert.ok(fuente, 'No se encontró buscarUsuario en ingreso.js');
  return vm.runInNewContext(`(${fuente[0].replace('function buscarUsuario', 'function')})`);
}

// Toma PERMISOS y puede() de app.js (la parte anterior al código que usa el DOM)
function cargarPermisos() {
  const fuente = leer('app.js').split('/* ---------- Ayudas de formato')[0];
  const contexto = {};
  vm.createContext(contexto);
  vm.runInContext(`${fuente}\nthis.api = { PERMISOS, puede };`, contexto);
  return contexto.api;
}

const pruebas = [];
const prueba = (mensaje, fn) => pruebas.push({ mensaje, fn });

const { datosIniciales } = cargarDatosJs();
const buscarUsuario = cargarBuscarUsuario();

prueba('login: 4 usuarios validos y credenciales falsas rechazadas', () => {
  const lista = datosIniciales().usuarios;
  const validos = [['admin', 'admin123'], ['jefe', 'jefe123'], ['almacen', 'almacen123'], ['contador', 'conta123']];
  for (const [nombre, clave] of validos) {
    // ingreso.js pasa el usuario en minúscula; se prueba también escrito en mayúsculas
    const escrito = nombre.toUpperCase().trim().toLowerCase();
    const encontrado = buscarUsuario(lista, escrito, clave);
    assert.ok(encontrado, `El usuario ${nombre} debería ingresar`);
    assert.strictEqual(encontrado.usuario, nombre);
  }
  assert.strictEqual(buscarUsuario(lista, 'admin', 'incorrecta'), undefined);
  assert.strictEqual(buscarUsuario(lista, 'admin', 'ADMIN123'), undefined, 'la clave distingue mayúsculas');
  assert.strictEqual(buscarUsuario(lista, 'fantasma', 'admin123'), undefined);
});

prueba('permisos: cada rol solo abre las pantallas que le corresponden (RF-20)', () => {
  const { PERMISOS, puede } = cargarPermisos();
  const roles = ['administrador', 'jefe', 'almacenista', 'contador', 'lectura'];
  assert.deepStrictEqual(Object.keys(PERMISOS), roles);
  for (const rol of roles) assert.ok(puede(rol, 'inicio'), `${rol} debe ver el inicio`);
  assert.ok(puede('administrador', 'usuarios'));
  for (const rol of roles.slice(1)) assert.ok(!puede(rol, 'usuarios'), `${rol} no debe gestionar usuarios`);
  assert.ok(puede('almacenista', 'entradas') && puede('almacenista', 'salidas'));
  assert.ok(puede('jefe', 'salidas') && !puede('jefe', 'entradas'));
  for (const rol of ['contador', 'lectura']) {
    assert.ok(puede(rol, 'reportes'), `${rol} ve reportes`);
    assert.ok(!puede(rol, 'entradas') && !puede(rol, 'salidas'), `${rol} no registra movimientos`);
    assert.ok(!puede(rol, 'insumo-form'), `${rol} no edita insumos`);
  }
  assert.ok(!puede('rol-inexistente', 'inicio'));
});

// ---- Ejecución ----
let fallos = 0;
for (const { mensaje, fn } of pruebas) {
  try {
    fn();
    console.log(`✔ ${mensaje}`);
  } catch (e) {
    fallos++;
    console.log(`✘ ${mensaje}\n  ${e.message}`);
  }
}
console.log(`\n${pruebas.length - fallos} de ${pruebas.length} pruebas aprobadas`);
process.exit(fallos ? 1 : 0);
