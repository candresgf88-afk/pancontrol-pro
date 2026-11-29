/* Productos terminados · RF-15 */
const datos = cargarDatos();
const filtro = document.getElementById('filtro-categoria');

function pintar() {
  const lista = datos.productos.filter(p => !filtro.value || p.categoria === filtro.value);
  document.getElementById('lista-productos').innerHTML = lista.length ? lista.map(p => {
    const margen = p.precio > 0 ? Math.round(((p.precio - p.costo) / p.precio) * 100) : 0;
    const insumos = p.insumos.map(cod => { const i = buscarInsumo(datos, cod); return i ? i.nombre : cod; }).join(', ');
    return `<article class="producto">
      <span class="producto__icono" aria-hidden="true">${p.icono}</span>
      <h2 class="producto__nombre">${escapar(p.nombre)}</h2>
      <span class="estado estado--entrada">${escapar(p.categoria)}</span>
      <dl class="producto__datos">
        <dt>Código</dt><dd>${escapar(p.codigo)}</dd>
        <dt>Costo</dt><dd>${pesos(p.costo)}</dd>
        <dt>Precio de venta</dt><dd>${pesos(p.precio)}</dd>
        <dt>Margen</dt><dd>${margen} %</dd>
      </dl>
      <p class="campo__ayuda">Insumos: ${escapar(insumos)}</p>
    </article>`;
  }).join('') : '<p class="panel">No hay productos en esta categoría.</p>';
}

if (new URLSearchParams(location.search).has('guardado')) {
  mostrarMensaje(document.getElementById('mensaje'), 'Producto registrado correctamente.', 'exito');
}
filtro.addEventListener('change', pintar);
pintar();
