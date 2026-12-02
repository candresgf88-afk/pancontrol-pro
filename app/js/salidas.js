/* Registrar salida · RF-09 */
const datos = cargarDatos();
const form = document.getElementById('form-salida');
const insumo = document.getElementById('insumo');
const cantidad = document.getElementById('cantidad');
const motivo = document.getElementById('motivo');
const fecha = document.getElementById('fecha');
const observaciones = document.getElementById('observaciones');
const ayudaStock = document.getElementById('ayuda-stock');
const mensaje = document.getElementById('mensaje');

function opcionesInsumo() {
  insumo.innerHTML = '<option value="">Seleccione…</option>' + datos.insumos
    .map(i => `<option value="${i.codigo}">${escapar(i.codigo)} · ${escapar(i.nombre)} (disponible: ${numero(i.stock)} ${i.unidad})</option>`).join('');
}
opcionesInsumo();
fecha.value = hoy();
fecha.max = hoy();

function mostrarDisponible() {
  const i = buscarInsumo(datos, insumo.value);
  if (!i) { ayudaStock.textContent = ''; return; }
  const restante = i.stock - Number(cantidad.value || 0);
  ayudaStock.textContent = `Disponible: ${numero(i.stock)} ${i.unidad} · quedarían ${numero(Math.max(restante, 0))} ${i.unidad}` +
    (restante >= 0 && restante <= i.minimo ? ' (quedará en alerta de stock)' : '');
}
insumo.addEventListener('change', mostrarDisponible);
cantidad.addEventListener('input', mostrarDisponible);
form.addEventListener('reset', () => { setTimeout(() => { fecha.value = hoy(); ayudaStock.textContent = ''; }, 0); });

function pintarTabla() {
  const salidas = datos.movimientos.filter(m => m.tipo === 'Salida').sort((a, b) => b.id - a.id).slice(0, 8);
  document.getElementById('tabla-salidas').innerHTML = salidas.length ? salidas.map(m => {
    const i = buscarInsumo(datos, m.insumo);
    return `<tr><td>${m.fecha}</td><td>${escapar(i ? i.nombre : m.insumo)}</td><td class="numero">${numero(m.cantidad)} ${i ? i.unidad : ''}</td><td>${escapar(m.detalle)}</td><td class="numero">${m.restante !== undefined ? numero(m.restante) : '—'}</td></tr>`;
  }).join('') : filaVacia(5, 'Aún no hay salidas.');
}

form.addEventListener('submit', evento => {
  evento.preventDefault();
  const i = buscarInsumo(datos, insumo.value);
  const cant = Number(cantidad.value);
  const exigeObservacion = ['Merma', 'Vencimiento'].includes(motivo.value);

  const ok = validar([
    [insumo, !i ? 'Seleccione el insumo' : ''],
    [cantidad, !(cant > 0) ? 'La cantidad debe ser mayor que 0' : i && cant > i.stock ? `No hay suficiente: disponible ${numero(i.stock)} ${i.unidad}` : ''],
    [motivo, !motivo.value ? 'Seleccione el motivo' : ''],
    [fecha, !fecha.value ? 'Seleccione la fecha' : fecha.value > new Date().toISOString().slice(0, 10) ? 'La fecha no puede ser futura' : ''],
    [observaciones, exigeObservacion && observaciones.value.trim().length < 5 ? 'Explique la merma o el vencimiento' : ''],
  ]);
  if (!ok) return;

  i.stock = Math.round((i.stock - cant) * 100) / 100; // descuenta, nunca queda negativo
  datos.movimientos.push({
    id: Math.max(0, ...datos.movimientos.map(m => m.id)) + 1,
    fecha: fecha.value, tipo: 'Salida', insumo: i.codigo, cantidad: cant,
    detalle: motivo.value + (observaciones.value.trim() ? ` · ${observaciones.value.trim()}` : ''),
    restante: i.stock, usuario: sesion.usuario,
  });
  guardarDatos(datos);
  const aviso = i.stock <= i.minimo ? ' Atención: el insumo quedó en alerta de stock.' : '';
  mostrarMensaje(mensaje, `Salida registrada: −${numero(cant)} ${i.unidad} de ${i.nombre}. Stock restante: ${numero(i.stock)} ${i.unidad}.${aviso}`, 'exito');
  form.reset();
  opcionesInsumo();
  pintarTabla();
});

pintarTabla();
