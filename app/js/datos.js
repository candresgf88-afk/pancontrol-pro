/* PanControl Pro · datos.js
   Datos ficticios de ejemplo y funciones para guardarlos en localStorage.
   No hay servidor: todo vive en el navegador (prototipo funcional). */

const CLAVE_DATOS = 'pancontrol-datos-v1';

// Fecha local en formato aaaa-mm-dd, desplazada n días hacia atrás
function fechaHace(dias) {
  const d = new Date();
  d.setDate(d.getDate() - dias);
  const mes = String(d.getMonth() + 1).padStart(2, '0');
  const dia = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mes}-${dia}`;
}

function datosIniciales() {
  return {
    usuarios: [
      { id: 1, nombre: 'Ana Rojas (ficticio)', usuario: 'admin', clave: 'admin123', rol: 'administrador', estado: 'Activo' },
      { id: 2, nombre: 'Luis Prieto (ficticio)', usuario: 'jefe', clave: 'jefe123', rol: 'jefe', estado: 'Activo' },
      { id: 3, nombre: 'Marta Gil (ficticio)', usuario: 'almacen', clave: 'almacen123', rol: 'almacenista', estado: 'Activo' },
      { id: 4, nombre: 'Jorge Peña (ficticio)', usuario: 'contador', clave: 'conta123', rol: 'contador', estado: 'Activo' },
      { id: 5, nombre: 'Sofía León (ficticio)', usuario: 'lectura', clave: 'lectura123', rol: 'lectura', estado: 'Inactivo' },
    ],
    proveedores: [
      { codigo: 'PRV-01', empresa: 'Molinos del Valle', contacto: 'Carlos Ruiz', telefono: '3001234567', correo: 'ventas@molinosvalle.test', direccion: 'Calle 10 # 5-20', productos: 'Harinas' },
      { codigo: 'PRV-02', empresa: 'Lácteos La Pradera', contacto: 'Diana Mora', telefono: '3109876543', correo: 'pedidos@lapradera.test', direccion: 'Carrera 45 # 12-08', productos: 'Lácteos, mantequilla' },
      { codigo: 'PRV-03', empresa: 'Dulces y Más', contacto: 'Pablo Ortiz', telefono: '3205551234', correo: 'contacto@dulcesymas.test', direccion: 'Avenida 3 # 80-15', productos: 'Azúcares, rellenos' },
      { codigo: 'PRV-04', empresa: 'Empaques Andinos', contacto: 'Laura Vega', telefono: '3157778899', correo: 'info@empaquesandinos.test', direccion: 'Zona industrial bodega 7', productos: 'Bolsas, cajas' },
    ],
    insumos: [
      { codigo: 'INS-001', nombre: 'Harina de trigo', categoria: 'Harinas', unidad: 'Kg', stock: 180, minimo: 50, maximo: 400, proveedor: 'PRV-01', precio: 3200 },
      { codigo: 'INS-002', nombre: 'Harina integral', categoria: 'Harinas', unidad: 'Kg', stock: 18, minimo: 20, maximo: 100, proveedor: 'PRV-01', precio: 4100 },
      { codigo: 'INS-003', nombre: 'Azúcar blanca', categoria: 'Azúcares', unidad: 'Kg', stock: 95, minimo: 30, maximo: 200, proveedor: 'PRV-03', precio: 3900 },
      { codigo: 'INS-004', nombre: 'Panela', categoria: 'Azúcares', unidad: 'Kg', stock: 0, minimo: 10, maximo: 60, proveedor: 'PRV-03', precio: 4500 },
      { codigo: 'INS-005', nombre: 'Mantequilla', categoria: 'Grasas', unidad: 'Kg', stock: 24, minimo: 15, maximo: 80, proveedor: 'PRV-02', precio: 21000 },
      { codigo: 'INS-006', nombre: 'Margarina', categoria: 'Grasas', unidad: 'Kg', stock: 40, minimo: 15, maximo: 80, proveedor: 'PRV-02', precio: 9800 },
      { codigo: 'INS-007', nombre: 'Leche entera', categoria: 'Lácteos', unidad: 'L', stock: 12, minimo: 20, maximo: 120, proveedor: 'PRV-02', precio: 3800 },
      { codigo: 'INS-008', nombre: 'Levadura seca', categoria: 'Levaduras', unidad: 'Kg', stock: 6, minimo: 4, maximo: 20, proveedor: 'PRV-01', precio: 28000 },
      { codigo: 'INS-009', nombre: 'Huevos', categoria: 'Huevos', unidad: 'Unid', stock: 360, minimo: 180, maximo: 900, proveedor: 'PRV-02', precio: 550 },
      { codigo: 'INS-010', nombre: 'Bocadillo', categoria: 'Rellenos', unidad: 'Kg', stock: 14, minimo: 5, maximo: 40, proveedor: 'PRV-03', precio: 12500 },
      { codigo: 'INS-011', nombre: 'Bolsa de papel kraft', categoria: 'Empaques', unidad: 'Unid', stock: 0, minimo: 500, maximo: 3000, proveedor: 'PRV-04', precio: 120 },
      { codigo: 'INS-012', nombre: 'Caja para torta', categoria: 'Empaques', unidad: 'Unid', stock: 85, minimo: 40, maximo: 300, proveedor: 'PRV-04', precio: 1600 },
    ],
    productos: [
      { codigo: 'PRD-01', nombre: 'Pan francés', categoria: 'Pan', icono: '🥖', costo: 350, precio: 800, insumos: ['INS-001', 'INS-008'] },
      { codigo: 'PRD-02', nombre: 'Pan integral', categoria: 'Pan', icono: '🍞', costo: 900, precio: 2200, insumos: ['INS-002', 'INS-008'] },
      { codigo: 'PRD-03', nombre: 'Croissant', categoria: 'Bollería', icono: '🥐', costo: 1300, precio: 3500, insumos: ['INS-001', 'INS-005', 'INS-009'] },
      { codigo: 'PRD-04', nombre: 'Torta de vainilla', categoria: 'Pastelería', icono: '🎂', costo: 18000, precio: 42000, insumos: ['INS-001', 'INS-003', 'INS-009', 'INS-012'] },
      { codigo: 'PRD-05', nombre: 'Galleta de mantequilla', categoria: 'Galletas', icono: '🍪', costo: 300, precio: 900, insumos: ['INS-001', 'INS-005', 'INS-003'] },
      { codigo: 'PRD-06', nombre: 'Roscón de bocadillo', categoria: 'Bollería', icono: '🥯', costo: 1100, precio: 3000, insumos: ['INS-001', 'INS-010'] },
    ],
    movimientos: [
      { id: 1, fecha: fechaHace(6), tipo: 'Entrada', insumo: 'INS-001', cantidad: 200, detalle: 'Factura F-2201', proveedor: 'PRV-01', precio: 3200, usuario: 'almacen' },
      { id: 2, fecha: fechaHace(6), tipo: 'Entrada', insumo: 'INS-009', cantidad: 600, detalle: 'Factura L-0931', proveedor: 'PRV-02', precio: 550, usuario: 'almacen' },
      { id: 3, fecha: fechaHace(5), tipo: 'Salida', insumo: 'INS-001', cantidad: 60, detalle: 'Producción', usuario: 'jefe' },
      { id: 4, fecha: fechaHace(5), tipo: 'Salida', insumo: 'INS-004', cantidad: 12, detalle: 'Producción', usuario: 'jefe' },
      { id: 5, fecha: fechaHace(4), tipo: 'Entrada', insumo: 'INS-003', cantidad: 100, detalle: 'Factura D-552', proveedor: 'PRV-03', precio: 3900, usuario: 'almacen' },
      { id: 6, fecha: fechaHace(4), tipo: 'Salida', insumo: 'INS-009', cantidad: 240, detalle: 'Producción', usuario: 'jefe' },
      { id: 7, fecha: fechaHace(3), tipo: 'Salida', insumo: 'INS-011', cantidad: 450, detalle: 'Transferencia', usuario: 'jefe' },
      { id: 8, fecha: fechaHace(3), tipo: 'Salida', insumo: 'INS-007', cantidad: 8, detalle: 'Vencimiento', usuario: 'almacen' },
      { id: 9, fecha: fechaHace(2), tipo: 'Salida', insumo: 'INS-005', cantidad: 16, detalle: 'Producción', usuario: 'jefe' },
      { id: 10, fecha: fechaHace(2), tipo: 'Entrada', insumo: 'INS-012', cantidad: 50, detalle: 'Factura E-118', proveedor: 'PRV-04', precio: 1600, usuario: 'almacen' },
      { id: 11, fecha: fechaHace(1), tipo: 'Salida', insumo: 'INS-001', cantidad: 45, detalle: 'Producción', usuario: 'jefe' },
      { id: 12, fecha: fechaHace(1), tipo: 'Salida', insumo: 'INS-003', cantidad: 20, detalle: 'Producción', usuario: 'jefe' },
      { id: 13, fecha: fechaHace(0), tipo: 'Entrada', insumo: 'INS-006', cantidad: 20, detalle: 'Factura L-0950', proveedor: 'PRV-02', precio: 9800, usuario: 'almacen' },
      { id: 14, fecha: fechaHace(0), tipo: 'Salida', insumo: 'INS-002', cantidad: 7, detalle: 'Producción', usuario: 'jefe' },
      { id: 15, fecha: fechaHace(0), tipo: 'Salida', insumo: 'INS-010', cantidad: 3, detalle: 'Merma', usuario: 'jefe' },
    ],
  };
}

function cargarDatos() {
  try {
    const guardado = localStorage.getItem(CLAVE_DATOS);
    if (guardado) return JSON.parse(guardado);
  } catch (e) { /* almacenamiento no disponible: se usan los datos iniciales */ }
  const datos = datosIniciales();
  guardarDatos(datos);
  return datos;
}

function guardarDatos(datos) {
  try { localStorage.setItem(CLAVE_DATOS, JSON.stringify(datos)); } catch (e) { /* sin almacenamiento */ }
}

/* ---------- Sesión ----------
   Se guarda en sessionStorage. Si el navegador bloquea el almacenamiento (privacidad estricta,
   algunos visores de archivos), se usa window.name, que se conserva al pasar de una página a otra
   en la misma pestaña. Nunca se guarda la contraseña. */
const CLAVE_SESION = 'pancontrol-sesion';

function guardarSesion(sesion) {
  const texto = JSON.stringify(sesion);
  try { sessionStorage.setItem(CLAVE_SESION, texto); } catch (e) { /* almacenamiento bloqueado */ }
  window.name = `${CLAVE_SESION}:${texto}`;
}

function leerSesion() {
  try {
    const guardada = sessionStorage.getItem(CLAVE_SESION);
    if (guardada) return JSON.parse(guardada);
  } catch (e) { /* almacenamiento bloqueado: se intenta con window.name */ }
  try {
    if (window.name.startsWith(`${CLAVE_SESION}:`)) return JSON.parse(window.name.slice(CLAVE_SESION.length + 1));
  } catch (e) { /* valor dañado */ }
  return null;
}

function borrarSesion() {
  try { sessionStorage.removeItem(CLAVE_SESION); } catch (e) { /* almacenamiento bloqueado */ }
  window.name = '';
}

function restablecerDatos() {
  try { localStorage.removeItem(CLAVE_DATOS); } catch (e) { /* sin almacenamiento */ }
}
