/* Detalle del insumo · RF-07 */
const datos = cargarDatos();
const parametros = new URLSearchParams(location.search);
const insumo = buscarInsumo(datos, parametros.get('codigo')) || datos.insumos[0];
const prov = buscarProveedor(datos, insumo.proveedor);
const est = estadoInsumo(insumo);

document.getElementById('titulo').textContent = insumo.nombre;
document.title = `${insumo.nombre} · PanControl Pro`;
document.getElementById('subtitulo').innerHTML = `${escapar(insumo.codigo)} · ${escapar(insumo.categoria)} · ${etiqueta(est.texto, est.clase)}${parametros.has('guardado') ? ' · <strong>Cambios guardados.</strong>' : ''}`;
document.getElementById('det-stock').textContent = `${numero(insumo.stock)} ${insumo.unidad}`;
document.getElementById('det-minimo').textContent = `${numero(insumo.minimo)} / ${numero(insumo.maximo)}`;
document.getElementById('det-valor').textContent = pesos(insumo.stock * insumo.precio);

// Barra: porcentaje del stock respecto al máximo
const porcentaje = Math.min(100, Math.round((insumo.stock / insumo.maximo) * 100));
const barra = document.getElementById('det-barra');
barra.style.width = `${porcentaje}%`;
barra.classList.toggle('barra__relleno--alerta', insumo.stock <= insumo.minimo);
document.getElementById('det-barra-texto').setAttribute('aria-label', `Stock al ${porcentaje} % del máximo`);
document.getElementById('det-estado').textContent = 'Nivel';
document.getElementById('det-porcentaje').textContent = `${porcentaje} % del máx.`;

document.getElementById('det-datos').innerHTML = `
  <dt>Unidad</dt><dd>${escapar(insumo.unidad)}</dd>
  <dt>Precio unitario</dt><dd>${pesos(insumo.precio)}</dd>
  <dt>Proveedor</dt><dd>${escapar(prov ? prov.empresa : '—')}</dd>
  <dt>Teléfono proveedor</dt><dd>${escapar(prov ? prov.telefono : '—')}</dd>`;

document.getElementById('btn-editar').href = `insumo-form.html?codigo=${encodeURIComponent(insumo.codigo)}`;

const movimientos = datos.movimientos.filter(m => m.insumo === insumo.codigo).sort((a, b) => b.id - a.id);
document.getElementById('tabla-movimientos').innerHTML = movimientos.length
  ? movimientos.map(m => `<tr><td>${m.fecha}</td><td>${etiqueta(m.tipo, m.tipo === 'Entrada' ? 'estado--entrada' : 'estado--salida')}</td><td class="numero">${m.tipo === 'Entrada' ? '+' : '−'}${numero(m.cantidad)}</td><td>${escapar(m.detalle)}</td><td>${escapar(m.usuario)}</td></tr>`).join('')
  : filaVacia(5, 'Este insumo aún no tiene movimientos.');
