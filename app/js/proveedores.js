/* Proveedores · RF-13 */
const datos = cargarDatos();
const buscar = document.getElementById('buscar');

function pintar() {
  const texto = buscar.value.trim().toLowerCase();
  const lista = datos.proveedores.filter(p => !texto || p.empresa.toLowerCase().includes(texto) || p.contacto.toLowerCase().includes(texto));
  document.getElementById('tabla-proveedores').innerHTML = lista.length ? lista.map(p => {
    const cuantos = datos.insumos.filter(i => i.proveedor === p.codigo).length;
    return `<tr><td>${escapar(p.codigo)}</td><td>${escapar(p.empresa)}</td><td>${escapar(p.contacto)}</td><td>${escapar(p.telefono)}</td><td><a href="mailto:${escapar(p.correo)}">${escapar(p.correo)}</a></td><td>${escapar(p.productos)}</td><td class="numero">${cuantos}</td></tr>`;
  }).join('') : filaVacia(7, 'Ningún proveedor coincide con la búsqueda.');
}

if (new URLSearchParams(location.search).has('guardado')) {
  mostrarMensaje(document.getElementById('mensaje'), 'Proveedor registrado correctamente.', 'exito');
}
buscar.addEventListener('input', pintar);
document.getElementById('filtros').addEventListener('submit', e => e.preventDefault());
pintar();
