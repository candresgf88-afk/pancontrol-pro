/* Ingreso al sistema · RF-01 */
let datos = cargarDatos(); // "let": se vuelve a cargar al restablecer los datos de ejemplo
const form = document.getElementById('form-ingreso');
const usuario = document.getElementById('usuario');
const clave = document.getElementById('clave');
const mensaje = document.getElementById('mensaje');

function error(control, texto) {
  const campo = control.closest('.campo');
  campo.classList.toggle('invalido', Boolean(texto));
  control.setAttribute('aria-invalid', texto ? 'true' : 'false');
  document.getElementById(`${control.id}-error`).textContent = texto;
}

function aviso(texto, tipo = 'error') {
  mensaje.className = `mensaje mensaje--${tipo}`;
  mensaje.textContent = texto;
}

// Busca el usuario sin distinguir mayúsculas ni espacios al inicio o al final
function buscarUsuario(lista, nombre, contrasena) {
  return lista.find(u => u.usuario.toLowerCase() === nombre && u.clave === contrasena);
}

form.addEventListener('submit', evento => {
  evento.preventDefault();
  mensaje.classList.add('oculto');
  const nombre = usuario.value.trim().toLowerCase();
  const contrasena = clave.value.trim();
  error(usuario, nombre ? '' : 'Escriba su usuario');
  error(clave, contrasena ? '' : 'Escriba su contraseña');
  if (!nombre || !contrasena) return;

  let encontrado = buscarUsuario(datos.usuarios, nombre, contrasena);

  // Si los datos guardados en este navegador quedaron viejos o dañados, se aceptan los usuarios
  // de ejemplo y se reparan en los datos guardados.
  if (!encontrado) {
    const ejemplo = buscarUsuario(datosIniciales().usuarios, nombre, contrasena);
    if (ejemplo) {
      const guardado = datos.usuarios.find(u => u.usuario === ejemplo.usuario);
      if (guardado) Object.assign(guardado, { clave: ejemplo.clave }); else datos.usuarios.push(ejemplo);
      guardarDatos(datos);
      encontrado = guardado || ejemplo;
    }
  }

  if (!encontrado) {
    aviso('Usuario o contraseña incorrectos.');
    clave.value = '';
    clave.focus();
    return;
  }
  if (encontrado.estado !== 'Activo') {
    aviso('Este usuario está inactivo. Use "Restablecer datos de ejemplo" (abajo) o ingrese como admin para activarlo.');
    return;
  }

  // Se guarda la sesión sin la contraseña y se comprueba que quedó guardada antes de seguir
  guardarSesion({ usuario: encontrado.usuario, nombre: encontrado.nombre, rol: encontrado.rol });
  if (!leerSesion()) {
    aviso('El navegador está bloqueando el almacenamiento de la página. Abra el archivo en Chrome o Edge sin modo de privacidad estricta.');
    return;
  }
  window.location.href = 'inicio.html';
});

document.getElementById('btn-restablecer').addEventListener('click', () => {
  restablecerDatos();
  datos = cargarDatos();
  borrarSesion();
  aviso('Se restablecieron los datos de ejemplo. Ya puede ingresar con los usuarios de la tabla.', 'exito');
});
