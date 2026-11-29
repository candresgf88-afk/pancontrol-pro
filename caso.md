# Caso de estudio: PanControl Pro

Fuente: ficha técnica `FichaTecnica_PanControlPro.html` y prototipo previo `PanControlPro_v3_final.html`.

## Contexto
Una panadería y pastelería necesita controlar con rigor sus insumos (harinas, azúcares, grasas, lácteos,
levaduras, huevos, rellenos, empaques y aseo), sus productos terminados y sus proveedores. Hoy lleva el
inventario en cuadernos y hojas de cálculo: se agotan insumos sin aviso, no se sabe qué se consumió en
producción ni cuánto vale lo que hay en bodega.

## Roles
- **Administrador**: gestiona usuarios, proveedores y consulta todo.
- **Jefe de producción**: registra salidas a producción, consulta alertas y productos.
- **Almacenista**: registra insumos y entradas de compra, consulta existencias.
- **Contador**: consulta historial de movimientos y reportes de valor del inventario.
- **Solo lectura**: consulta sin modificar.

## Información que maneja
- Insumos: código, nombre, categoría, unidad, stock actual, mínimo, máximo, proveedor y precio unitario.
- Movimientos: fecha, tipo (entrada o salida), insumo, cantidad, motivo o factura, proveedor y usuario.
- Proveedores: empresa, contacto, teléfono, correo, dirección y productos que suministra.
- Productos terminados: código, nombre, categoría, costo, precio de venta e insumos que consume.
- Usuarios: nombre, usuario, contraseña, rol y estado.

## Necesidades
1. Ingresar con usuario y contraseña; cada rol ve solo lo que le corresponde.
2. Ver al iniciar un resumen del día: insumos, alertas, entradas y salidas.
3. Mantener el catálogo de insumos con código, categoría, unidad, stock mínimo y máximo, proveedor y precio.
4. Registrar entradas (compras con proveedor, factura y fecha) que aumentan el stock.
5. Registrar salidas con motivo (producción, merma, vencimiento, transferencia, devolución) que descuentan stock sin dejarlo negativo.
6. Recibir alertas de insumos en stock mínimo o agotados.
7. Consultar el historial de movimientos y exportarlo a CSV para contabilidad.
8. Gestionar proveedores y el catálogo de productos terminados.
9. Consultar reportes: valor estimado del inventario y consumo por categoría.

## Restricciones
- Solo HTML, CSS y JavaScript puro, sin frameworks; en esta etapa no hay base de datos ni servidor.
- La interfaz debe estar en español y verse bien en computador y en celular.
- Los datos de ejemplo son ficticios.

## Fuera de alcance
Facturación electrónica, pagos en línea, integraciones (Siigo, DIAN, WhatsApp), app móvil nativa, multi-sede.
