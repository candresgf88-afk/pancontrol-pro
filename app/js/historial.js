/* Historial de movimientos · RF-10 y exportar CSV · RF-11 */
const datos = cargarDatos();
const tipo = document.getElementById('filtro-tipo');
const desde = document.getElementById('desde');
const hasta = document.getElementById('hasta');
const conteo = document.getElementById('conteo');

function filtrados() {
  return datos.movimientos
    .filter(m => (!tipo.value || m.tipo === tipo.value) &&
      (!desde.value || m.fecha >= desde.value) &&
      (!hasta.value || m.fecha <= hasta.value))
    .sort((a, b) => b.id - a.id);
}

function pintar() {
  // Rango invertido: se avisa en el campo "Hasta"
  const rangoMal = desde.value && hasta.value && desde.value > hasta.value;
  marcarError(hasta, rangoMal ? 'Debe ser igual o posterior a "Desde"' : '');
  const lista = rangoMal ? [] : filtrados();
  conteo.textContent = `${lista.length} movimiento(s)`;
  document.getElementById('tabla-historial').innerHTML = lista.length ? lista.map(m => {
    const i = buscarInsumo(datos, m.insumo);
    return `<tr><td class="numero">${m.id}</td><td>${m.fecha}</td><td>${etiqueta(m.tipo, m.tipo === 'Entrada' ? 'estado--entrada' : 'estado--salida')}</td><td>${escapar(m.insumo)}</td><td>${escapar(i ? i.nombre : '—')}</td><td class="numero">${numero(m.cantidad)}</td><td>${i ? i.unidad : ''}</td><td>${escapar(m.detalle)}</td><td>${escapar(m.usuario)}</td></tr>`;
  }).join('') : filaVacia(9, 'No hay movimientos con esos filtros.');
}

// RF-11: descarga lo que está filtrado en pantalla
function exportarCSV() {
  const celda = valor => `"${String(valor).replace(/"/g, '""')}"`;
  const filas = [['N.º', 'Fecha', 'Tipo', 'Código', 'Insumo', 'Cantidad', 'Unidad', 'Detalle', 'Usuario']];
  filtrados().forEach(m => {
    const i = buscarInsumo(datos, m.insumo);
    filas.push([m.id, m.fecha, m.tipo, m.insumo, i ? i.nombre : '', m.cantidad, i ? i.unidad : '', m.detalle, m.usuario]);
  });
  // ";" como separador y BOM para que Excel en español abra bien las tildes
  const contenido = '﻿' + filas.map(f => f.map(celda).join(';')).join('\r\n');
  const enlace = document.createElement('a');
  enlace.href = URL.createObjectURL(new Blob([contenido], { type: 'text/csv;charset=utf-8' }));
  enlace.download = `historial-pancontrol-${hoy()}.csv`;
  enlace.click();
  URL.revokeObjectURL(enlace.href);
}

[tipo, desde, hasta].forEach(c => c.addEventListener('change', pintar));
document.getElementById('btn-limpiar').addEventListener('click', () => {
  tipo.value = ''; desde.value = ''; hasta.value = '';
  pintar();
});
document.getElementById('btn-csv').addEventListener('click', exportarCSV);
pintar();
