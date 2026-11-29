/* Alertas de stock · RF-12 */
const datos = cargarDatos();
const puedeRegistrar = puede(sesion.rol, 'entradas');

// Primero los agotados, luego los de menor porcentaje frente al mínimo
const alertas = datos.insumos
  .filter(i => i.stock <= i.minimo)
  .sort((a, b) => (a.stock / a.minimo) - (b.stock / b.minimo));

const sugerido = i => Math.max(i.maximo - i.stock, 0);

document.getElementById('ind-bajo').textContent = alertas.filter(i => i.stock > 0).length;
document.getElementById('ind-agotado').textContent = alertas.filter(i => i.stock <= 0).length;
document.getElementById('ind-costo').textContent = pesos(alertas.reduce((t, i) => t + sugerido(i) * i.precio, 0));

document.getElementById('tabla-alertas').innerHTML = alertas.length ? alertas.map(i => {
  const est = estadoInsumo(i);
  const prov = buscarProveedor(datos, i.proveedor);
  const accion = puedeRegistrar
    ? `<a class="btn btn--principal btn--pequeno" href="entradas.html?insumo=${encodeURIComponent(i.codigo)}">Registrar entrada</a>`
    : `<a class="btn btn--secundario btn--pequeno" href="insumo-detalle.html?codigo=${encodeURIComponent(i.codigo)}">Ver detalle</a>`;
  return `<tr>
    <td>${escapar(i.nombre)}</td>
    <td class="numero">${numero(i.stock)} ${i.unidad}</td>
    <td class="numero">${numero(i.minimo)}</td>
    <td>${etiqueta(est.texto, est.clase)}</td>
    <td>${escapar(prov ? prov.empresa : '—')}</td>
    <td>${escapar(prov ? prov.telefono : '—')}</td>
    <td class="numero">${numero(sugerido(i))} ${i.unidad}</td>
    <td>${accion}</td>
  </tr>`;
}).join('') : filaVacia(8, 'No hay insumos en alerta. ¡Todo en orden!');
