/* PanControl Pro · app.js
   Código común a todas las pantallas internas: sesión, permisos por rol (RF-20),
   menú activo, cierre de sesión (RF-02) y funciones de ayuda. */

const NOMBRES_ROL = {
  administrador: 'Administrador',
  jefe: 'Jefe de producción',
  almacenista: 'Almacenista',
  contador: 'Contador',
  lectura: 'Solo lectura',
};

// RF-20: pantallas que puede abrir cada rol
const PERMISOS = {
  administrador: ['inicio', 'insumos', 'insumo-detalle', 'insumo-form', 'entradas', 'salidas', 'historial', 'alertas',
    'proveedores', 'proveedor-form', 'productos', 'producto-form', 'usuarios', 'usuario-form', 'reportes', 'componentes'],
  jefe: ['inicio', 'insumos', 'insumo-detalle', 'salidas', 'historial', 'alertas', 'productos', 'producto-form'],
  almacenista: ['inicio', 'insumos', 'insumo-detalle', 'insumo-form', 'entradas', 'salidas', 'historial', 'alertas',
    'proveedores', 'proveedor-form'],
  contador: ['inicio', 'insumos', 'insumo-detalle', 'historial', 'alertas', 'productos', 'proveedores', 'reportes'],
  lectura: ['inicio', 'insumos', 'insumo-detalle', 'historial', 'alertas', 'productos', 'proveedores', 'reportes'],
};

function puede(rol, pantalla) {
  return (PERMISOS[rol] || []).includes(pantalla);
}

/* ---------- Ayudas de formato ---------- */
const formatoPesos = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });
function pesos(valor) { return formatoPesos.format(valor || 0); }
function numero(valor) { return new Intl.NumberFormat('es-CO').format(valor || 0); }

// Evita que un texto escrito por el usuario se interprete como HTML
function escapar(texto) {
  return String(texto ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function hoy() { return fechaHace(0); }

// Estado de un insumo según su stock y su mínimo
function estadoInsumo(insumo) {
  if (insumo.stock <= 0) return { texto: 'Agotado', clase: 'estado--agotado' };
  if (insumo.stock <= insumo.minimo) return { texto: 'Stock bajo', clase: 'estado--bajo' };
  return { texto: 'Disponible', clase: 'estado--ok' };
}

function etiqueta(texto, clase) {
  return `<span class="estado ${clase}">${escapar(texto)}</span>`;
}

function buscarInsumo(datos, codigo) { return datos.insumos.find(i => i.codigo === codigo); }
function buscarProveedor(datos, codigo) { return datos.proveedores.find(p => p.codigo === codigo); }

function filaVacia(columnas, texto) {
  return `<tr class="tabla__vacia"><td colspan="${columnas}">${texto}</td></tr>`;
}

/* ---------- Validación de formularios ---------- */
// Marca o limpia el error de un campo. El <p class="campo__error"> va justo después del control.
function marcarError(control, mensaje) {
  const campo = control.closest('.campo');
  const error = campo.querySelector('.campo__error');
  campo.classList.toggle('invalido', Boolean(mensaje));
  control.setAttribute('aria-invalid', mensaje ? 'true' : 'false');
  if (error) error.textContent = mensaje || '';
  return !mensaje;
}

// Recibe una lista [control, mensaje o ''] y devuelve true si todo es válido; enfoca el primer error
function validar(reglas) {
  let primero = null;
  reglas.forEach(([control, mensaje]) => {
    const ok = marcarError(control, mensaje);
    if (!ok && !primero) primero = control;
  });
  if (primero) primero.focus();
  return !primero;
}

function mostrarMensaje(contenedor, texto, tipo) {
  contenedor.className = `mensaje mensaje--${tipo}`;
  contenedor.textContent = texto;
  contenedor.classList.remove('oculto');
}

/* ---------- Arranque común de cada pantalla interna ----------
   Este archivo se carga con "defer": así document.body ya existe cuando se lee data-pantalla. */
const sesion = leerSesion();
const pantalla = document.body.dataset.pantalla;

if (!sesion) {
  // Sin sesión no se puede entrar a pantallas internas (RF-01)
  window.location.replace('index.html');
} else if (pantalla && !puede(sesion.rol, pantalla)) {
  // RF-20: el rol no tiene permiso para esta pantalla
  window.location.replace('inicio.html?sinpermiso=1');
}

document.addEventListener('DOMContentLoaded', () => {
  if (!sesion) return;

  // Usuario actual en el encabezado
  const usuarioActual = document.getElementById('usuario-actual');
  if (usuarioActual) {
    usuarioActual.innerHTML = `<strong>${escapar(sesion.nombre)}</strong> · ${NOMBRES_ROL[sesion.rol]}`;
  }

  // Menú: marca la sección activa y oculta lo que el rol no puede abrir (RF-20)
  const seccion = document.body.dataset.seccion || pantalla;
  document.querySelectorAll('[data-pantalla]').forEach(enlace => {
    if (enlace.dataset.pantalla === seccion) {
      enlace.classList.add('activo');
      enlace.setAttribute('aria-current', 'page');
    }
    if (!puede(sesion.rol, enlace.dataset.pantalla)) enlace.closest('li').classList.add('oculto');
  });

  // Oculta el título de un grupo del menú si todas sus opciones quedaron ocultas
  document.querySelectorAll('.menu__grupo').forEach(grupo => {
    let item = grupo.nextElementSibling;
    let visibles = 0;
    while (item && !item.classList.contains('menu__grupo')) {
      if (!item.classList.contains('oculto')) visibles++;
      item = item.nextElementSibling;
    }
    if (!visibles) grupo.classList.add('oculto');
  });

  // Botones o enlaces que requieren permiso para otra pantalla (ej.: "+ Nuevo insumo")
  document.querySelectorAll('[data-requiere]').forEach(el => {
    if (!puede(sesion.rol, el.dataset.requiere)) el.classList.add('oculto');
  });

  // Menú en móvil
  const botonMenu = document.getElementById('btn-menu');
  const menu = document.getElementById('menu');
  if (botonMenu && menu) {
    botonMenu.addEventListener('click', () => {
      const abierto = menu.classList.toggle('abierto');
      botonMenu.setAttribute('aria-expanded', String(abierto));
    });
    // Accesibilidad: Escape cierra el menú abierto y devuelve el foco al botón
    document.addEventListener('keydown', evento => {
      if (evento.key === 'Escape' && menu.classList.contains('abierto')) {
        menu.classList.remove('abierto');
        botonMenu.setAttribute('aria-expanded', 'false');
        botonMenu.focus();
      }
    });
  }

  // RF-02: cerrar sesión
  const salir = document.getElementById('cerrar-sesion');
  if (salir) {
    salir.addEventListener('click', evento => {
      evento.preventDefault();
      borrarSesion();
      window.location.href = 'index.html';
    });
  }
});
