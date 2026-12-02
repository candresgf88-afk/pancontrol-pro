/* Registrar producto terminado · RF-16 */
const datos = cargarDatos();
const form = document.getElementById('form-producto');
const c = id => document.getElementById(id);
const casillas = c('casillas-insumos');
const errorInsumos = c('insumos-error');

casillas.innerHTML = datos.insumos.map(i =>
  `<label><input type="checkbox" name="insumos" value="${i.codigo}"> ${escapar(i.nombre)}</label>`).join('');

function actualizarMargen() {
  const costo = Number(c('costo').value);
  const precio = Number(c('precio').value);
  c('ayuda-margen').textContent = costo > 0 && precio > 0
    ? `Margen de ganancia: ${Math.round(((precio - costo) / precio) * 100)} %` : '';
}
c('costo').addEventListener('input', actualizarMargen);
c('precio').addEventListener('input', actualizarMargen);

form.addEventListener('submit', evento => {
  evento.preventDefault();
  const v = id => c(id).value.trim();
  const codigo = v('codigo').toUpperCase();
  const elegidos = [...casillas.querySelectorAll('input:checked')].map(x => x.value);

  const ok = validar([
    [c('codigo'), !codigo ? 'Escriba el código' : !/^PRD-\d{2,3}$/.test(codigo) ? 'Use el formato PRD-00' : datos.productos.some(p => p.codigo === codigo) ? 'Ya existe ese código' : ''],
    [c('nombre'), v('nombre').length < 3 ? 'Escriba el nombre del producto' : ''],
    [c('categoria'), !v('categoria') ? 'Seleccione una categoría' : ''],
    [c('costo'), v('costo') === '' ? 'Escriba el costo' : !(Number(v('costo')) > 0) ? 'El costo debe ser mayor que 0' : ''],
    [c('precio'), v('precio') === '' ? 'Escriba el precio de venta' : !(Number(v('precio')) > 0) ? 'El precio de venta debe ser mayor que 0' : Number(v('precio')) <= Number(v('costo')) ? 'El precio debe ser mayor que el costo' : ''],
  ]);
  errorInsumos.textContent = elegidos.length ? '' : 'Elija al menos un insumo';
  if (!ok || !elegidos.length) return;

  datos.productos.push({
    codigo, nombre: v('nombre'), categoria: v('categoria'), icono: v('icono'),
    costo: Number(v('costo')), precio: Number(v('precio')), insumos: elegidos,
  });
  guardarDatos(datos);
  window.location.href = 'productos.html?guardado=1';
});
