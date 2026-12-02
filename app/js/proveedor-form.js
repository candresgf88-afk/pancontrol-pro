/* Registrar proveedor · RF-14 */
const datos = cargarDatos();
const form = document.getElementById('form-proveedor');
const c = id => document.getElementById(id);

form.addEventListener('submit', evento => {
  evento.preventDefault();
  const v = id => c(id).value.trim();
  const repetido = datos.proveedores.some(p => p.empresa.toLowerCase() === v('empresa').toLowerCase());

  const ok = validar([
    [c('empresa'), v('empresa').length < 3 ? 'Escriba el nombre de la empresa' : repetido ? 'Esa empresa ya está registrada' : ''],
    [c('contacto'), v('contacto').length < 3 ? 'Escriba la persona de contacto' : ''],
    [c('telefono'), !v('telefono') ? 'Escriba el teléfono' : !/^\d{10}$/.test(v('telefono')) ? 'El teléfono debe tener 10 dígitos' : ''],
    [c('correo'), !v('correo') ? 'Escriba el correo electrónico' : !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('correo')) ? 'Escriba un correo válido (nombre@empresa.com)' : ''],
    [c('direccion'), v('direccion').length < 5 ? 'Escriba la dirección' : ''],
    [c('productos'), v('productos').length < 3 ? 'Indique qué productos suministra' : ''],
  ]);
  if (!ok) return;

  const siguiente = Math.max(0, ...datos.proveedores.map(p => Number(p.codigo.slice(4)))) + 1;
  datos.proveedores.push({
    codigo: `PRV-${String(siguiente).padStart(2, '0')}`,
    empresa: v('empresa'), contacto: v('contacto'), telefono: v('telefono'),
    correo: v('correo'), direccion: v('direccion'), productos: v('productos'),
  });
  guardarDatos(datos);
  window.location.href = 'proveedores.html?guardado=1';
});
