/* Catálogo de insumos · RF-04 y RF-05 */
const datos = cargarDatos();
const buscar = document.getElementById('buscar');
const filtroCategoria = document.getElementById('filtro-categoria');
const filtroEstado = document.getElementById('filtro-estado');
const cuerpo = document.getElementById('tabla-insumos');
const conteo = document.getElementById('conteo');
const puedeEditar = puede(sesion.rol, 'insumo-form');

function pintar() {
  const texto = buscar.value.trim().toLowerCase();
  const lista = datos.insumos.filter(i =>
    (!texto || i.nombre.toLowerCase().includes(texto) || i.codigo.toLowerCase().includes(texto)) &&
    (!filtroCategoria.value || i.categoria === filtroCategoria.value) &&
    (!filtroEstado.value || estadoInsumo(i).texto === filtroEstado.value));

  conteo.textContent = `${lista.length} de ${datos.insumos.length} insumos`;
  cuerpo.innerHTML = lista.length ? lista.map(i => {
    const est = estadoInsumo(i);
    const prov = buscarProveedor(datos, i.proveedor);
    const codigo = encodeURIComponent(i.codigo);
    return `<tr>
      <td>${escapar(i.codigo)}</td>
      <td>${escapar(i.nombre)}</td>
      <td>${escapar(i.categoria)}</td>
      <td class="numero">${numero(i.stock)} ${i.unidad}</td>
      <td class="numero">${numero(i.minimo)}</td>
      <td>${etiqueta(est.texto, est.clase)}</td>
      <td>${escapar(prov ? prov.empresa : '—')}</td>
      <td class="tabla__acciones">
        <a class="btn btn--secundario btn--pequeno" href="insumo-detalle.html?codigo=${codigo}">Ver</a>
        ${puedeEditar ? `<a class="btn btn--secundario btn--pequeno" href="insumo-form.html?codigo=${codigo}">Editar</a>` : ''}
      </td>
    </tr>`;
  }).join('') : filaVacia(8, 'Ningún insumo coincide con la búsqueda.');
}

buscar.addEventListener('input', pintar);
filtroCategoria.addEventListener('change', pintar);
filtroEstado.addEventListener('change', pintar);
document.getElementById('filtros').addEventListener('submit', e => e.preventDefault());
pintar();
