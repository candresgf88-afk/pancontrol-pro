/* Panel del día · RF-03 */
const datos = cargarDatos();
const fechaHoy = hoy();

const enAlerta = datos.insumos.filter(i => i.stock <= i.minimo);
const deHoy = datos.movimientos.filter(m => m.fecha === fechaHoy);

document.getElementById('ind-insumos').textContent = datos.insumos.length;
document.getElementById('ind-alertas').textContent = enAlerta.length;
document.getElementById('ind-entradas').textContent = deHoy.filter(m => m.tipo === 'Entrada').length;
document.getElementById('ind-salidas').textContent = deHoy.filter(m => m.tipo === 'Salida').length;

// Últimos 6 movimientos, del más reciente al más antiguo
const recientes = [...datos.movimientos].sort((a, b) => b.id - a.id).slice(0, 6);
document.getElementById('tabla-recientes').innerHTML = recientes.length
  ? recientes.map(m => {
    const insumo = buscarInsumo(datos, m.insumo);
    const clase = m.tipo === 'Entrada' ? 'estado--entrada' : 'estado--salida';
    return `<tr><td>${m.fecha}</td><td>${etiqueta(m.tipo, clase)}</td><td>${escapar(insumo ? insumo.nombre : m.insumo)}</td><td class="numero">${numero(m.cantidad)} ${insumo ? insumo.unidad : ''}</td></tr>`;
  }).join('')
  : filaVacia(4, 'Aún no hay movimientos.');

document.getElementById('tabla-atencion').innerHTML = enAlerta.length
  ? enAlerta.slice(0, 6).map(i => {
    const est = estadoInsumo(i);
    return `<tr><td><a href="insumo-detalle.html?codigo=${encodeURIComponent(i.codigo)}">${escapar(i.nombre)}</a></td><td class="numero">${numero(i.stock)} ${i.unidad}</td><td>${etiqueta(est.texto, est.clase)}</td></tr>`;
  }).join('')
  : filaVacia(3, 'Todos los insumos están sobre el mínimo.');

// Aviso cuando se intentó abrir una pantalla sin permiso (RF-20)
if (new URLSearchParams(location.search).has('sinpermiso')) {
  mostrarMensaje(document.getElementById('mensaje'), 'Su rol no tiene permiso para abrir esa pantalla.', 'error');
}
