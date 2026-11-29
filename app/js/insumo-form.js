/* Registrar o editar insumo · RF-06 */
const datos = cargarDatos();
const form = document.getElementById('form-insumo');
const campos = ['codigo', 'nombre', 'categoria', 'unidad', 'stock', 'precio', 'minimo', 'maximo', 'proveedor']
  .reduce((obj, id) => ({ ...obj, [id]: document.getElementById(id) }), {});

campos.proveedor.innerHTML += datos.proveedores
  .map(p => `<option value="${p.codigo}">${escapar(p.empresa)}</option>`).join('');

// Modo edición: insumo-form.html?codigo=INS-001
const codigoEditar = new URLSearchParams(location.search).get('codigo');
const existente = codigoEditar ? buscarInsumo(datos, codigoEditar) : null;
if (existente) {
  document.getElementById('titulo').textContent = 'Editar insumo';
  document.title = 'Editar insumo · PanControl Pro';
  Object.keys(campos).forEach(k => { campos[k].value = existente[k]; });
  campos.codigo.disabled = true; // el código no cambia
  campos.stock.disabled = true;  // el stock solo cambia con entradas y salidas
}

form.addEventListener('submit', evento => {
  evento.preventDefault();
  const v = k => campos[k].value.trim();
  const codigo = v('codigo').toUpperCase();
  const min = Number(v('minimo'));
  const max = Number(v('maximo'));
  const repetido = !existente && datos.insumos.some(i => i.codigo === codigo);

  const ok = validar([
    [campos.codigo, !codigo ? 'Escriba el código' : !/^[A-Z]{3}-\d{3}$/.test(codigo) ? 'Use el formato INS-000' : repetido ? 'Ya existe un insumo con ese código' : ''],
    [campos.nombre, v('nombre').length < 3 ? 'Escriba el nombre (mínimo 3 letras)' : ''],
    [campos.categoria, !v('categoria') ? 'Seleccione una categoría' : ''],
    [campos.unidad, !v('unidad') ? 'Seleccione la unidad' : ''],
    [campos.stock, v('stock') === '' || Number(v('stock')) < 0 ? 'Escriba un stock de 0 o más' : ''],
    [campos.precio, v('precio') === '' || Number(v('precio')) <= 0 ? 'Escriba un precio mayor que 0' : ''],
    [campos.minimo, v('minimo') === '' || min < 0 ? 'Escriba el stock mínimo' : ''],
    [campos.maximo, v('maximo') === '' ? 'Escriba el stock máximo' : max <= min ? 'El máximo debe ser mayor que el mínimo' : ''],
    [campos.proveedor, !v('proveedor') ? 'Seleccione un proveedor' : ''],
  ]);
  if (!ok) return;

  const registro = {
    codigo: existente ? existente.codigo : codigo,
    nombre: v('nombre'), categoria: v('categoria'), unidad: v('unidad'),
    stock: existente ? existente.stock : Number(v('stock')),
    minimo: min, maximo: max, proveedor: v('proveedor'), precio: Number(v('precio')),
  };
  if (existente) Object.assign(existente, registro); else datos.insumos.push(registro);
  guardarDatos(datos);
  window.location.href = `insumo-detalle.html?codigo=${encodeURIComponent(registro.codigo)}&guardado=1`;
});
