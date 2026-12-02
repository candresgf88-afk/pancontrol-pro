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

prueba('datos: los datos de ejemplo son coherentes entre sí', () => {
  const d = datosIniciales();
  const unicos = (lista, campo) => new Set(lista.map(x => x[campo])).size === lista.length;
  assert.ok(unicos(d.usuarios, 'usuario'), 'usuarios repetidos');
  assert.ok(unicos(d.insumos, 'codigo'), 'códigos de insumo repetidos');
  assert.ok(unicos(d.proveedores, 'codigo'), 'códigos de proveedor repetidos');
  assert.ok(unicos(d.productos, 'codigo'), 'códigos de producto repetidos');
  assert.ok(unicos(d.movimientos, 'id'), 'ids de movimiento repetidos');
  const roles = ['administrador', 'jefe', 'almacenista', 'contador', 'lectura'];
  for (const u of d.usuarios) assert.ok(roles.includes(u.rol), `rol inválido: ${u.rol}`);
  const insumos = new Set(d.insumos.map(i => i.codigo));
  const proveedores = new Set(d.proveedores.map(p => p.codigo));
  for (const i of d.insumos) {
    assert.ok(proveedores.has(i.proveedor), `${i.codigo}: proveedor inexistente`);
    assert.ok(i.stock >= 0 && i.minimo >= 0 && i.maximo > i.minimo, `${i.codigo}: cantidades inválidas`);
    assert.ok(i.precio > 0, `${i.codigo}: precio inválido`);
  }
  for (const p of d.productos) for (const c of p.insumos) assert.ok(insumos.has(c), `${p.codigo}: insumo ${c} inexistente`);
  for (const m of d.movimientos) {
    assert.ok(insumos.has(m.insumo), `movimiento ${m.id}: insumo inexistente`);
    assert.ok(['Entrada', 'Salida'].includes(m.tipo) && m.cantidad > 0, `movimiento ${m.id}: inválido`);
    assert.match(m.fecha, /^\d{4}-\d{2}-\d{2}$/);
    if (m.tipo === 'Entrada') assert.ok(proveedores.has(m.proveedor), `movimiento ${m.id}: proveedor inexistente`);
  }
  // Solo datos ficticios
  for (const p of d.proveedores) assert.match(p.correo, /\.test$/);
  for (const u of d.usuarios) assert.match(u.nombre, /\(ficticio\)/);
});

prueba('datos: cargarDatos guarda los datos iniciales y la sesión no guarda la clave', () => {
  const api = cargarDatosJs();
  const d = api.cargarDatos();
  assert.strictEqual(d.usuarios.length, 5);
  assert.deepStrictEqual(api.cargarDatos(), d, 'la segunda carga lee lo guardado');
  assert.strictEqual(api.leerSesion(), null);
  api.guardarSesion({ usuario: 'admin', nombre: 'Ana', rol: 'administrador' });
  assert.strictEqual(api.leerSesion().rol, 'administrador');
  api.borrarSesion();
  assert.strictEqual(api.leerSesion(), null);
});

prueba('accesibilidad: cada pantalla tiene enlace para saltar y avisos de error con role="alert"', () => {
  const carpeta = path.join(__dirname, '..', 'app');
  const pantallas = fs.readdirSync(carpeta).filter(f => f.endsWith('.html'));
  for (const f of pantallas) {
    const html = fs.readFileSync(path.join(carpeta, f), 'utf8');
    assert.match(html, /<a class="saltar" href="#contenido">Saltar al contenido<\/a>/, `${f}: falta el enlace para saltar`);
    assert.match(html, /<main[^>]*id="contenido"[^>]*tabindex="-1"/, `${f}: el main no recibe el foco`);
    for (const p of html.match(/<p class="campo__error"[^>]*>/g) || []) {
      assert.match(p, /role="alert"/, `${f}: aviso de error sin role="alert"`);
    }
  }
});

// Ejecuta un script de formulario con un DOM mínimo simulado y devuelve los mensajes de validación del envío
function enviarFormulario(archivo, valores) {
  let alEnviar = null;
  let mensajes = null;
  const elemento = id => ({
    id, value: valores[id] ?? '', textContent: '', innerHTML: '', max: '',
    addEventListener: (tipo, fn) => { if (tipo === 'submit') alEnviar = fn; },
    classList: { remove() {} }, reset() {}, focus() {}, querySelectorAll: () => [],
  });
  const cache = {};
  const contexto = {
    document: { getElementById: id => (cache[id] ||= elemento(id)) },
    location: { search: '' }, window: { location: {} }, URLSearchParams,
    cargarDatos: () => datosIniciales(), guardarDatos() {},
    escapar: t => String(t), pesos: v => String(v), numero: v => String(v), filaVacia: () => '',
    hoy: () => new Date().toISOString().slice(0, 10),
    buscarInsumo: (d, c) => d.insumos.find(i => i.codigo === c),
    buscarProveedor: (d, c) => d.proveedores.find(p => p.codigo === c),
    mostrarMensaje() {}, sesion: { usuario: 'admin' },
    validar: reglas => { mensajes = Object.fromEntries(reglas.map(([c, m]) => [c.id, m])); return reglas.every(r => !r[1]); },
  };
  vm.createContext(contexto);
  vm.runInContext(leer(archivo), contexto);
  // El script puede rellenar campos al cargar (p. ej. la fecha de hoy): se escriben los valores de la prueba después
  for (const id of Object.keys(valores)) (cache[id] ||= elemento(id)).value = valores[id];
  alEnviar({ preventDefault() {} });
  return mensajes;
}

const diasDesdeHoy = n => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);

prueba('validaciones: entradas y salidas rechazan fecha vacía y futura', () => {
  const base = { insumo: 'INS-001', cantidad: '1', precio: '100', proveedor: 'PRV-01', factura: 'F-001', motivo: 'Producción' };
  for (const archivo of ['entradas.js', 'salidas.js']) {
    assert.strictEqual(enviarFormulario(archivo, { ...base, fecha: '' }).fecha, 'Seleccione la fecha', `${archivo}: fecha vacía`);
    assert.strictEqual(enviarFormulario(archivo, { ...base, fecha: diasDesdeHoy(2) }).fecha, 'La fecha no puede ser futura', `${archivo}: fecha futura`);
    assert.strictEqual(enviarFormulario(archivo, { ...base, fecha: diasDesdeHoy(0) }).fecha, '', `${archivo}: hoy es válido`);
    assert.strictEqual(enviarFormulario(archivo, { ...base, fecha: diasDesdeHoy(-5) }).fecha, '', `${archivo}: pasado es válido`);
  }
});

prueba('validaciones: formulario de insumo exige números positivos', () => {
  const m = enviarFormulario('insumo-form.js', { codigo: 'INS-900', nombre: 'Sal', categoria: 'Harinas', unidad: 'Kg', stock: '-1', precio: '0', minimo: '', maximo: '0', proveedor: 'PRV-01' });
  assert.strictEqual(m.stock, 'El stock no puede ser negativo');
  assert.strictEqual(m.precio, 'El precio debe ser mayor que 0');
  assert.strictEqual(m.minimo, 'Escriba el stock mínimo');
  assert.strictEqual(m.maximo, 'El stock máximo debe ser mayor que 0');
  const ok = enviarFormulario('insumo-form.js', { codigo: 'INS-900', nombre: 'Sal', categoria: 'Harinas', unidad: 'Kg', stock: '5', precio: '10', minimo: '1', maximo: '9', proveedor: 'PRV-01' });
  assert.ok(Object.values(ok).every(x => !x), 'un insumo correcto no debe tener errores');
});

prueba('validaciones: formularios de producto y proveedor piden los campos obligatorios', () => {
  const p = enviarFormulario('producto-form.js', { codigo: '', nombre: '', categoria: '', costo: '', precio: '-3' });
  assert.strictEqual(p.codigo, 'Escriba el código');
  assert.strictEqual(p.costo, 'Escriba el costo');
  assert.strictEqual(p.precio, 'El precio de venta debe ser mayor que 0');
  const v = enviarFormulario('proveedor-form.js', { empresa: '', contacto: '', telefono: '', correo: 'x', direccion: '', productos: '' });
  assert.strictEqual(v.empresa, 'Escriba el nombre de la empresa');
  assert.strictEqual(v.telefono, 'Escriba el teléfono');
  assert.match(v.correo, /correo válido/);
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
