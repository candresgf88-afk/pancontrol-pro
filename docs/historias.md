# Historias de usuario · PanControl Pro

Formato: Como [rol] quiero [acción] para [beneficio]. Prioridad MoSCoW (Must, Should, Could, Won't).

| Código | Historia | Criterios de aceptación | Prioridad |
|---|---|---|---|
| HU-01 | Como **miembro del personal** quiero ingresar con usuario y contraseña para usar solo las funciones de mi rol. | Pide usuario y contraseña obligatorios · muestra error si son incorrectos · el menú oculta lo que el rol no puede usar · permite cerrar sesión. | Must |
| HU-02 | Como **administrador** quiero ver un resumen del día al ingresar para saber de un vistazo cómo está la bodega. | Muestra total de insumos, insumos en alerta, entradas y salidas del día · lista los últimos movimientos. | Must |
| HU-03 | Como **almacenista** quiero consultar el catálogo de insumos para saber cuánto hay de cada uno. | Muestra código, nombre, categoría, stock, mínimo y estado · permite buscar por nombre o código · filtra por categoría y estado · abre el detalle con sus movimientos. | Must |
| HU-04 | Como **almacenista** quiero registrar y editar insumos para mantener el catálogo al día. | Campos: código, nombre, categoría, unidad, stock inicial, mínimo, máximo, proveedor, precio · valida obligatorios y que mínimo < máximo · no admite códigos repetidos. | Must |
| HU-05 | Como **almacenista** quiero registrar las entradas de compra para que el stock aumente con lo recibido. | Pide insumo, cantidad > 0, precio, proveedor, fecha y n.º de factura · suma la cantidad al stock · aparece en el historial. | Must |
| HU-06 | Como **jefe de producción** quiero registrar las salidas con su motivo para saber en qué se consumen los insumos. | Pide insumo, cantidad, motivo y fecha · no permite sacar más de lo que hay · descuenta el stock · muestra el stock restante. | Must |
| HU-07 | Como **jefe de producción** quiero ver los insumos en stock mínimo o agotados para pedirlos a tiempo. | Lista insumos con stock ≤ mínimo · distingue "Stock bajo" de "Agotado" · indica proveedor y cantidad sugerida a pedir. | Must |
| HU-08 | Como **contador** quiero consultar y exportar el historial de movimientos para conciliarlo con contabilidad. | Lista entradas y salidas con fecha, insumo, cantidad y usuario · filtra por tipo y rango de fechas · exporta lo filtrado a CSV. | Should |
| HU-09 | Como **administrador** quiero gestionar los proveedores para saber a quién comprar cada insumo. | Lista con empresa, contacto, teléfono y correo · busca por empresa · registra proveedor validando correo y teléfono. | Should |
| HU-10 | Como **jefe de producción** quiero consultar el catálogo de productos terminados para conocer sus costos y los insumos que consumen. | Lista productos con categoría, costo, precio de venta y margen · registra productos con sus insumos · filtra por categoría. | Should |
| HU-11 | Como **administrador** quiero crear usuarios y asignarles un rol para controlar quién modifica el inventario. | Lista usuarios con rol y estado · registra usuario con contraseña de mínimo 6 caracteres · muestra los permisos del rol elegido. | Must |
| HU-12 | Como **contador** quiero ver el valor del inventario y el consumo por categoría para tomar decisiones de compra. | Muestra valor total y por insumo (stock × precio) · muestra salidas por categoría en barras · muestra los 5 insumos de mayor rotación. | Could |

## Cobertura de las necesidades del caso
Cada necesidad de `caso.md` quedó cubierta por al menos una historia (verificación pedida en el video del instructor, min 11:30).

| Necesidad (caso.md) | Historias |
|---|---|
| 1. Ingresar con usuario y contraseña; cada rol ve lo suyo | HU-01, HU-11 |
| 2. Resumen del día al iniciar | HU-02 |
| 3. Catálogo de insumos | HU-03, HU-04 |
| 4. Registrar entradas de compra | HU-05 |
| 5. Registrar salidas con motivo, sin stock negativo | HU-06 |
| 6. Alertas de stock mínimo o agotado | HU-07 |
| 7. Historial de movimientos y CSV | HU-08 |
| 8. Proveedores y productos terminados | HU-09, HU-10 |
| 9. Reportes de valor y consumo | HU-12 |

## Revisión antes de aceptar
- Rol real en cada historia (personal, administrador, almacenista, jefe de producción, contador). ✔
- El "para…" expresa un beneficio concreto. ✔
- Cada criterio se puede verificar en pantalla. ✔
- Se revisó que no hubiera funciones fuera del caso: se descartó una historia de "notificar por WhatsApp" que
  aparece en la ficha técnica como integración, pero el caso la deja fuera de alcance (ver bitácora).
