# Requisitos funcionales · PanControl Pro

Trazabilidad: Historia de usuario → Requisito funcional → Pantalla del prototipo → Interfaz final.

| Código | Requisito | HU | Prioridad | Prototipo | Interfaz final |
|---|---|---|---|---|---|
| RF-01 | El sistema debe autenticar al personal con usuario y contraseña. | HU-01 | Must | prototipo/index.html | app/index.html |
| RF-02 | El sistema debe permitir cerrar la sesión desde cualquier pantalla. | HU-01 | Must | todas | todas (menú) |
| RF-03 | El sistema debe mostrar un panel con indicadores del día y los últimos movimientos. | HU-02 | Must | prototipo/inicio.html | app/inicio.html |
| RF-04 | El sistema debe listar los insumos con su stock, mínimo y estado. | HU-03 | Must | prototipo/insumos.html | app/insumos.html |
| RF-05 | El sistema debe permitir buscar insumos por nombre o código y filtrarlos por categoría y estado. | HU-03 | Must | prototipo/insumos.html | app/insumos.html |
| RF-06 | El sistema debe registrar y editar insumos validando campos obligatorios, código único y mínimo menor que máximo. | HU-04 | Must | prototipo/insumo-form.html | app/insumo-form.html |
| RF-07 | El sistema debe mostrar el detalle de un insumo con sus movimientos. | HU-03 | Should | prototipo/insumo-detalle.html | app/insumo-detalle.html |
| RF-08 | El sistema debe registrar entradas de compra que aumenten el stock del insumo. | HU-05 | Must | prototipo/entradas.html | app/entradas.html |
| RF-09 | El sistema debe registrar salidas con motivo, impidiendo que el stock quede negativo. | HU-06 | Must | prototipo/salidas.html | app/salidas.html |
| RF-10 | El sistema debe listar el historial de movimientos filtrable por tipo y rango de fechas. | HU-08 | Should | prototipo/historial.html | app/historial.html |
| RF-11 | El sistema debe exportar a CSV el historial filtrado. | HU-08 | Should | prototipo/historial.html | app/historial.html |
| RF-12 | El sistema debe listar los insumos con stock bajo o agotado y la cantidad sugerida a pedir. | HU-07 | Must | prototipo/alertas.html | app/alertas.html |
| RF-13 | El sistema debe listar y buscar proveedores. | HU-09 | Should | prototipo/proveedores.html | app/proveedores.html |
| RF-14 | El sistema debe registrar proveedores validando correo y teléfono. | HU-09 | Should | prototipo/proveedor-form.html | app/proveedor-form.html |
| RF-15 | El sistema debe listar los productos terminados con costo, precio y margen, filtrables por categoría. | HU-10 | Should | prototipo/productos.html | app/productos.html |
| RF-16 | El sistema debe registrar productos terminados con los insumos que consumen. | HU-10 | Could | prototipo/producto-form.html | app/producto-form.html |
| RF-17 | El sistema debe listar los usuarios con su rol y estado. | HU-11 | Must | prototipo/usuarios.html | app/usuarios.html |
| RF-18 | El sistema debe registrar usuarios con rol y contraseña de mínimo 6 caracteres. | HU-11 | Must | prototipo/usuario-form.html | app/usuario-form.html |
| RF-19 | El sistema debe mostrar el valor del inventario, el consumo por categoría y los 5 insumos de mayor rotación. | HU-12 | Could | prototipo/reportes.html | app/reportes.html |
| RF-20 | El sistema debe ocultar las opciones del menú y bloquear las pantallas que el rol no puede usar. | HU-01, HU-11 | Must | — | todas (js/app.js) |

## Permisos por rol (RF-20)

| Pantalla | Administrador | Jefe de producción | Almacenista | Contador | Solo lectura |
|---|---|---|---|---|---|
| Inicio, Insumos, Alertas | ✔ | ✔ | ✔ | ✔ | ✔ |
| Nuevo / editar insumo | ✔ | — | ✔ | — | — |
| Entradas | ✔ | — | ✔ | — | — |
| Salidas | ✔ | ✔ | ✔ | — | — |
| Historial | ✔ | ✔ | ✔ | ✔ | ✔ |
| Productos | ✔ | ✔ | — | ✔ | ✔ |
| Nuevo producto | ✔ | ✔ | — | — | — |
| Proveedores | ✔ | — | ✔ | ✔ | ✔ |
| Nuevo proveedor | ✔ | — | ✔ | — | — |
| Usuarios | ✔ | — | — | — | — |
| Reportes | ✔ | — | — | ✔ | ✔ |
