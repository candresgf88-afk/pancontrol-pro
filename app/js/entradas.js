/* Registrar entrada de compra · RF-08 */
const datos = cargarDatos();
const form = document.getElementById('form-entrada');
const insumo = document.getElementById('insumo');
const cantidad = document.getElementById('cantidad');
const precio = document.getElementById('precio');
const proveedor = document.getElementById('proveedor');
const fecha = document.getElementById('fecha');
const factura = document.getElementById('factura');
const ayudaTotal = document.getElementById('ayuda-total');
const mensaje = document.getElementById('mensaje');

insumo.innerHTML += datos.insumos.map(i => `<option value="${i.codigo}">${escapar(i.codigo)} · ${escapar(i.nombre)} (${i.unidad})</option>`).join('');
proveedor.innerHTML += datos.proveedores.map(p => `<option value="${p.codigo}">${escapar(p.empresa)}</option>`).join('');
fecha.value = hoy();
fecha.max = hoy();

// Viene desde Alertas: entradas.html?insumo=INS-004
const sugerido = new URLSearchParams(location.search).get('insumo');
if (sugerido && buscarInsumo(datos, sugerido)) {
  insumo.value = sugerido;
  completarDesdeInsumo();
}

// Al elegir el insumo se proponen su precio y su proveedor habituales
function completarDesdeInsumo() {
  const i = buscarInsumo(datos, insumo.value);
  if (!i) return;
  precio.value = i.precio;
  proveedor.value = i.proveedor;
  actualizarTotal();
}

function actualizarTotal() {
  const total = Number(cantidad.value) * Number(precio.value);
  ayudaTotal.textContent = total > 0 ? `Total de la compra: ${pesos(total)}` : '';
}

insumo.addEventListener('change', completarDesdeInsumo);
cantidad.addEventListener('input', actualizarTotal);
precio.addEventListener('input', actualizarTotal);
form.addEventListener('reset', () => { setTimeout(() => { fecha.value = hoy(); ayudaTotal.textContent = ''; }, 0); });

function pintarTabla() {
  const entradas = datos.movimientos.filter(m => m.tipo === 'Entrada').sort((a, b) => b.id - a.id).slice(0, 8);
  document.getElementById('tabla-entradas').innerHTML = entradas.length ? entradas.map(m => {
    const i = buscarInsumo(datos, m.insumo);
    const p = buscarProveedor(datos, m.proveedor);
    return `<tr><td>${m.fecha}</td><td>${escapar(i ? i.nombre : m.insumo)}</td><td class="numero">${numero(m.cantidad)} ${i ? i.unidad : ''}</td><td>${escapar(p ? p.empresa : '—')}</td><td>${escapar(m.detalle.replace('Factura ', ''))}</td><td class="numero">${pesos(m.cantidad * (m.precio || 0))}</td></tr>`;
  }).join('') : filaVacia(6, 'Aún no hay entradas.');
}

form.addEventListener('submit', evento => {
  evento.preventDefault();
  const ok = validar([
    [insumo, !insumo.value ? 'Seleccione el insumo' : ''],
    [cantidad, !(Number(cantidad.value) > 0) ? 'La cantidad debe ser mayor que 0' : ''],
    [precio, !(Number(precio.value) > 0) ? 'Escriba el precio unitario' : ''],
    [proveedor, !proveedor.value ? 'Seleccione el proveedor' : ''],
    [fecha, !fecha.value ? 'Seleccione la fecha' : fecha.value > new Date().toISOString().slice(0, 10) ? 'La fecha no puede ser futura' : ''],
    [factura, factura.value.trim().length < 3 ? 'Escriba el número de factura' : ''],
  ]);
  if (!ok) return;

  const i = buscarInsumo(datos, insumo.value);
  const cant = Number(cantidad.value);
  i.stock = Math.round((i.stock + cant) * 100) / 100; // suma al stock
  datos.movimientos.push({
    id: Math.max(0, ...datos.movimientos.map(m => m.id)) + 1,
    fecha: fecha.value, tipo: 'Entrada', insumo: i.codigo, cantidad: cant,
    detalle: `Factura ${factura.value.trim()}`, proveedor: proveedor.value, precio: Number(precio.value), usuario: sesion.usuario,
  });
  guardarDatos(datos);
  mostrarMensaje(mensaje, `Entrada registrada: +${numero(cant)} ${i.unidad} de ${i.nombre}. Nuevo stock: ${numero(i.stock)} ${i.unidad}.`, 'exito');
  form.reset();
  pintarTabla();
});

pintarTabla();
