# PanControl Pro

Sistema web de entrada y salida de insumos y control de inventario para una panadería.
Permite al personal registrar compras y consumos, recibir alertas de stock mínimo y consultar
el historial y el valor del inventario, reemplazando el cuaderno y las hojas de cálculo.

## Autor
Andres Gaona Florez · Ficha 3389056 · Tecnología en Análisis y Desarrollo de Software

## Tecnologías
- HTML5, CSS3 y JavaScript puro (sin frameworks ni librerías)
- Almacenamiento en el navegador (`localStorage` / `sessionStorage`)
- Git y GitHub para el control de versiones

## Funcionalidades
- Ingreso con usuarios y permisos por rol.
- Registro de entradas (compras) y salidas de insumos con actualización del stock.
- Validación de formularios con mensajes junto a cada campo, sin perder lo escrito: fecha obligatoria y no futura en entradas y salidas, cantidad mayor que 0 y stock suficiente en salidas, y campos obligatorios y números positivos en insumos, productos y proveedores.
- Alertas de stock mínimo, historial de movimientos y reportes.

## Cómo ejecutar
1. Clonar el repositorio:
   `git clone https://github.com/candresgf88-afk/pancontrol-pro.git`
2. Abrir `app/index.html` con doble clic en Chrome o Edge (no necesita servidor ni instalación).
3. Ingresar con un usuario de prueba (datos ficticios):

   | Usuario | Contraseña | Rol |
   |---|---|---|
   | admin | admin123 | Administrador |
   | jefe | jefe123 | Jefe de producción |
   | almacen | almacen123 | Almacenista |
   | contador | conta123 | Contador |

4. Si un usuario aparece inactivo, abrir "Usuarios de prueba" en la pantalla de ingreso y pulsar
   "Restablecer datos de ejemplo".

### Versión en un solo archivo
Para compartir la app sin carpetas, se puede generar un único HTML con Node.js:

```bash
node empaquetar.js
```

Crea `PanControlPro_app_completa.html` (no se versiona; se adjunta en cada release).

## Pruebas
Las pruebas automáticas usan solo Node.js (módulo `node:assert`), sin instalar nada:

```bash
node tests/ejecutar.js
```

Cargan el código real de `app/js/` con un `localStorage`/`sessionStorage` simulado y comprueban:
- el ingreso de los 4 usuarios de ejemplo (aunque se escriban en mayúsculas) y el rechazo de claves falsas,
- los permisos por rol (RF-20),
- la integridad de los datos de ejemplo,
- la accesibilidad básica: enlace «Saltar al contenido» y `role="alert"` en los avisos de error de cada pantalla,
- las validaciones de formularios: fecha vacía o futura en entradas y salidas, y números positivos y campos obligatorios en insumo, producto y proveedor.

Cada prueba aprobada muestra `✔`; si alguna falla, el comando termina con código 1.

## Estructura
- `app/` interfaces finales: 16 pantallas, `styles.css`, `plantilla.html`, `componentes.html` y `js/`.
- `prototipo/` mockups navegables en escala de grises.
- `docs/` análisis (historias, requisitos), plan de trabajo, estándares, herramientas, bitácora y capturas.
- `AGENTS.md` reglas del proyecto · `caso.md` caso de estudio.

## Documentación de control de versiones
- [Plan de trabajo](docs/plan-de-trabajo.md)
- [Estándares de codificación](docs/estandares-codificacion.md)
- [Herramientas de versionamiento](docs/herramientas-versionamiento.md)

## Enlace del repositorio
https://github.com/candresgf88-afk/pancontrol-pro
