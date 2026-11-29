/* Reportes · RF-19 */
const datos = cargarDatos();
const salidas = datos.movimientos.filter(m => m.tipo === 'Salida');
const entradas = datos.movimientos.filter(m => m.tipo === 'Entrada');

const valorTotal = datos.insumos.reduce((t, i) => t + i.stock * i.precio, 0);
document.getElementById('rep-valor').textContent = pesos(valorTotal);
document.getElementById('rep-entradas').textContent = pesos(entradas.reduce((t, m) => t + m.cantidad * (m.precio || 0), 0));
document.getElementById('rep-salidas').textContent = salidas.length;

// Consumo por categoría: número de salidas registradas en cada categoría
const porCategoria = {};
salidas.forEach(m => {
  const i = buscarInsumo(datos, m.insumo);
  if (i) porCategoria[i.categoria] = (porCategoria[i.categoria] || 0) + 1;
});
const categorias = Object.entries(porCategoria).sort((a, b) => b[1] - a[1]);
const mayor = categorias.length ? categorias[0][1] : 1;
const contenedor = document.getElementById('consumo-categorias');
contenedor.innerHTML = categorias.length ? categorias.map(([cat, n]) =>
  `<div class="barra-fila"><span>${escapar(cat)}</span><div class="barra" role="img" aria-label="${escapar(cat)}: ${n} salidas"><div class="barra__relleno" data-ancho="${Math.round((n / mayor) * 100)}"></div></div><span class="numero">${n} salida(s)</span></div>`).join('')
  : '<p class="campo__ayuda">Aún no hay salidas.</p>';
contenedor.querySelectorAll('[data-ancho]').forEach(b => { b.style.width = `${b.dataset.ancho}%`; });

// Top 5 por cantidad total que salió
const porInsumo = {};
salidas.forEach(m => { porInsumo[m.insumo] = (porInsumo[m.insumo] || 0) + m.cantidad; });
// (no se llama "top": ese nombre ya existe en el navegador como window.top)
const masUsados = Object.entries(porInsumo).sort((a, b) => b[1] - a[1]).slice(0, 5);
document.getElementById('tabla-top').innerHTML = masUsados.length ? masUsados.map(([cod, cant], n) => {
  const i = buscarInsumo(datos, cod);
  return `<tr><td class="numero">${n + 1}</td><td>${escapar(i ? i.nombre : cod)}</td><td class="numero">${numero(cant)}</td><td>${i ? i.unidad : ''}</td></tr>`;
}).join('') : filaVacia(4, 'Aún no hay salidas.');

document.getElementById('tabla-valor').innerHTML = [...datos.insumos]
  .sort((a, b) => b.stock * b.precio - a.stock * a.precio)
  .map(i => `<tr><td>${escapar(i.codigo)}</td><td>${escapar(i.nombre)}</td><td class="numero">${numero(i.stock)} ${i.unidad}</td><td class="numero">${pesos(i.precio)}</td><td class="numero">${pesos(i.stock * i.precio)}</td></tr>`)
  .join('') + `<tr><td colspan="4"><strong>Total</strong></td><td class="numero"><strong>${pesos(valorTotal)}</strong></td></tr>`;
