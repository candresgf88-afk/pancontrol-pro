/* Registrar usuario · RF-18 */
const datos = cargarDatos();
const form = document.getElementById('form-usuario');
const c = id => document.getElementById(id);

const NOMBRES_PANTALLA = {
  inicio: 'Inicio', insumos: 'Insumos', 'insumo-detalle': 'Detalle de insumo', 'insumo-form': 'Crear/editar insumos',
  entradas: 'Entradas', salidas: 'Salidas', historial: 'Historial', alertas: 'Alertas', proveedores: 'Proveedores',
  'proveedor-form': 'Crear proveedores', productos: 'Productos', 'producto-form': 'Crear productos',
  usuarios: 'Usuarios', 'usuario-form': 'Crear usuarios', reportes: 'Reportes', componentes: 'Guía de componentes',
};

// Muestra los permisos del rol elegido (HU-11)
c('rol').addEventListener('change', () => {
  const lista = PERMISOS[c('rol').value];
  c('permisos-rol').innerHTML = lista
    ? lista.map(p => `<span class="estado estado--entrada">${NOMBRES_PANTALLA[p]}</span>`).join(' ')
    : 'Elija un rol para ver sus permisos.';
});

form.addEventListener('submit', evento => {
  evento.preventDefault();
  const v = id => c(id).value.trim();
  const ok = validar([
    [c('nombre'), v('nombre').split(' ').filter(Boolean).length < 2 ? 'Escriba nombre y apellido' : ''],
    [c('usuario'), !/^[a-z0-9._]{4,20}$/.test(v('usuario')) ? 'De 4 a 20 caracteres: minúsculas, números, punto o guion bajo'
      : datos.usuarios.some(u => u.usuario === v('usuario')) ? 'Ese usuario ya existe' : ''],
    [c('clave'), c('clave').value.length < 6 ? 'Mínimo 6 caracteres' : ''],
    [c('confirmar'), c('confirmar').value !== c('clave').value ? 'Las contraseñas no coinciden' : ''],
    [c('rol'), !v('rol') ? 'Seleccione un rol' : ''],
  ]);
  if (!ok) return;

  datos.usuarios.push({
    id: Math.max(0, ...datos.usuarios.map(u => u.id)) + 1,
    nombre: v('nombre'), usuario: v('usuario'), clave: c('clave').value, rol: v('rol'), estado: v('estado'),
  });
  guardarDatos(datos);
  window.location.href = 'usuarios.html?guardado=1';
});
