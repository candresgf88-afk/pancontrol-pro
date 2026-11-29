/* Usuarios · RF-17 */
const datos = cargarDatos();
const mensaje = document.getElementById('mensaje');

function pintar() {
  document.getElementById('tabla-usuarios').innerHTML = datos.usuarios.map(u => {
    const activo = u.estado === 'Activo';
    const esYo = u.usuario === sesion.usuario;
    return `<tr>
      <td>${escapar(u.nombre)}</td>
      <td>${escapar(u.usuario)}</td>
      <td>${NOMBRES_ROL[u.rol]}</td>
      <td>${etiqueta(u.estado, activo ? 'estado--ok' : 'estado--inactivo')}</td>
      <td>${esYo ? '<span class="campo__ayuda">Sesión actual</span>'
        : `<button type="button" class="btn ${activo ? 'btn--peligro' : 'btn--secundario'} btn--pequeno" data-id="${u.id}">${activo ? 'Desactivar' : 'Activar'}</button>`}</td>
    </tr>`;
  }).join('');
}

// Activar o desactivar (un usuario no puede desactivarse a sí mismo)
document.getElementById('tabla-usuarios').addEventListener('click', evento => {
  const boton = evento.target.closest('button[data-id]');
  if (!boton) return;
  const u = datos.usuarios.find(x => x.id === Number(boton.dataset.id));
  u.estado = u.estado === 'Activo' ? 'Inactivo' : 'Activo';
  guardarDatos(datos);
  mostrarMensaje(mensaje, `El usuario ${u.usuario} ahora está ${u.estado.toLowerCase()}.`, 'exito');
  pintar();
});

if (new URLSearchParams(location.search).has('guardado')) {
  mostrarMensaje(mensaje, 'Usuario creado correctamente.', 'exito');
}
pintar();
