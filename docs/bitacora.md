# Bitácora del proceso con el agente · PanControl Pro

Agente usado: Claude Code (agente de codificación que trabaja dentro de la carpeta del proyecto).
Cada entrada: etapa · prompt · resultado (captura en `docs/capturas/`) · problema detectado · corrección y por qué.

## Entradas por etapa

| # | Etapa | Prompt usado (resumen) | Resultado | Revisión |
|---|---|---|---|---|
| 0 | Configuración | "Crea AGENTS.md con las reglas: solo HTML/CSS/JS, todo en español, label en campos, un solo styles.css…" | `AGENTS.md` | Se agregaron reglas propias: sin `onclick` en línea y RF bajo cada título. |
| 1 | Historias | "Lee caso.md. Redacta las historias de usuario Como… quiero… para…, con criterios y MoSCoW. Guarda docs/historias.md." | 12 HU | Se descartó una HU de alertas por WhatsApp: la ficha la menciona pero el caso la deja fuera de alcance (requisito inventado). |
| 2 | Requisitos | "A partir de docs/historias.md genera los RF con código, descripción, HU de origen y prioridad." | 20 RF | Se agregó la columna de pantalla final para cerrar la trazabilidad y la matriz de permisos (RF-20). |
| 3 | Herramienta | "Compara Penpot, Figma y un prototipo HTML de baja fidelidad para PanControl Pro." | `docs/herramientas.md` | Elegido el prototipo HTML. |
| 4 | Navegación y mockups | "Según docs/requisitos.md propone el mapa en Mermaid y crea en prototipo/ una pantalla en grises por nodo, enlazadas." | 16 mockups | Se revisó que ninguna pantalla quedara sin salida (todas tienen menú y los formularios vuelven al listado). |
| 5 | Componentes | "Lista los componentes que se repiten en el prototipo: elemento, clase y pantallas." | `docs/componentes.md` | 15 componentes. |
| 6 | Plantilla y estilos | "Con docs/componentes.md crea styles.css, plantilla.html y componentes.html. No crees pantallas todavía." | `app/styles.css`, `plantilla.html`, `componentes.html` | Revisado contra la regla de variables en `:root`. |
| 7 | Pantallas | "Busca el RF en docs/requisitos.md. Copia plantilla.html y construye la pantalla; escribe el RF bajo el título; usa solo clases de styles.css; valida con JavaScript." | 16 interfaces | Probadas en el navegador (ver correcciones). |

## Correcciones (problemas reales detectados al probar en el navegador)

### Corrección 1 · El menú y el cierre de sesión no funcionaban en ninguna pantalla
- **Etapa:** 7 · Pantallas.
- **Problema detectado:** la consola mostraba `TypeError: Cannot read properties of null (reading 'dataset')` en `js/app.js`. El script se cargaba en el `<head>` y leía `document.body` antes de que existiera, así que el resto del archivo no se ejecutaba: no se marcaba la opción activa, no se ocultaban opciones por rol y "Cerrar sesión" no borraba la sesión. El agente había dado la pantalla por terminada sin abrirla.
- **Corrección y por qué:** se cargó `app.js` con `defer` en la plantilla y en las 15 pantallas internas. Con `defer` el script corre cuando el HTML ya está leído y se respeta el orden (primero `app.js`, después el script de la pantalla).

### Corrección 2 · La pantalla de Reportes salía vacía
- **Etapa:** 7 · Pantallas (RF-19).
- **Problema detectado:** `SyntaxError: Identifier 'top' has already been declared`. El agente llamó `top` a la lista de los 5 insumos de mayor rotación, pero `top` ya existe en el navegador (`window.top`), así que el archivo completo fallaba.
- **Corrección y por qué:** se renombró la variable a `masUsados` y se dejó un comentario explicando el motivo.

### Corrección 3 · En el celular la página se desbordaba hacia los lados
- **Etapa:** 7 · Vista móvil.
- **Problema detectado:** a 375 px de ancho, Insumos medía 767 px, Historial 788 px y Alertas 779 px: las tablas estiraban la columna de la cuadrícula. En Salidas, el `select` con textos largos también empujaba el ancho (408 px).
- **Corrección y por qué:** en `styles.css` se agregó `min-width: 0` a `.contenido` y a los hijos de `.columnas` (una celda de grid no se encoge por debajo de su contenido si no se le dice), y `width: 100%; min-width: 0` a los controles de formulario. Ahora las tablas se desplazan dentro de su contenedor y todas las pantallas miden 375 px.

### Corrección 4 · El botón "Menú" de móvil aparecía en escritorio
- **Etapa:** 7 · Revisión de capturas.
- **Problema detectado:** `.btn-menu { display: none }` estaba declarado antes que `.btn { display: inline-flex }`; con la misma especificidad gana la regla que va después, así que el botón se veía en pantallas grandes.
- **Corrección y por qué:** se cambió el selector a `.encabezado .btn-menu`, que es más específico, tanto en la regla general como en la de móvil.

### Corrección 5 · Título de grupo vacío en el menú del jefe de producción
- **Etapa:** 7 · Permisos por rol (RF-20).
- **Problema detectado:** al ocultar Proveedores, Usuarios y Reportes, el título "GESTIÓN" quedaba solo, sin opciones debajo.
- **Corrección y por qué:** `app.js` ahora oculta el título de un grupo cuando todas sus opciones están ocultas.

### Corrección 6 · No dejaba entrar con los usuarios de ejemplo en el equipo del usuario
- **Etapa:** 7 · Ingreso (RF-01), detectado al usar el sistema fuera del entorno de pruebas.
- **Problema detectado:** en un navegador limpio el ingreso funcionaba, pero el ingreso dependía de cuatro supuestos frágiles:
  (1) el botón "Restablecer datos de ejemplo" borraba los datos guardados, pero el formulario seguía validando con la copia vieja en memoria (`const datos`), así que un usuario desactivado durante las pruebas seguía sin poder entrar;
  (2) el usuario distinguía mayúsculas y espacios ("Admin" o "admin " fallaban);
  (3) si el navegador bloqueaba el almacenamiento, `sessionStorage.setItem` lanzaba un error y no pasaba nada;
  (4) si los datos guardados en el navegador quedaban viejos o dañados, los usuarios de ejemplo dejaban de existir.
- **Corrección y por qué:** `ingreso.js` recarga los datos al restablecer (`let datos`), compara el usuario en minúsculas y sin espacios, y acepta los usuarios de ejemplo reparando los datos guardados. La sesión pasó a `datos.js` (`guardarSesion`, `leerSesion`, `borrarSesion`) con respaldo en `window.name` cuando el almacenamiento está bloqueado. Se agregó un aviso `<noscript>` por si el archivo se abre en un visor sin JavaScript.
- **Verificación:** prueba automática en Edge abriendo el archivo con doble clic (`file://`): los 4 usuarios entran y cierran sesión; "  Admin " entra; un usuario borrado se repara; un usuario inactivo muestra el aviso y, tras "Restablecer", entra; con el almacenamiento bloqueado también entra y navega. Sin errores en la consola.

## Verificaciones hechas en el navegador
- Ingreso: campos vacíos muestran "Escriba su usuario/contraseña"; clave errada muestra "Usuario o contraseña incorrectos".
- Permisos: el jefe de producción que abre `usuarios.html` o `entradas.html` es devuelto a Inicio con aviso; su menú oculta 4 opciones.
- Entrada de 25 Kg de Panela: total "$ 112.500" y stock pasa de 0 a 25 Kg.
- Salida de 50 Kg de levadura con 6 Kg disponibles: "No hay suficiente: disponible 6 Kg"; merma sin observación: "Explique la merma o el vencimiento".
- Insumo con código repetido y mínimo 50 > máximo 10: ambos errores aparecen.
- Proveedor con teléfono de 3 dígitos y correo inválido: errores de validación.
- Usuario repetido, clave corta y claves distintas: los cuatro errores aparecen; al elegir rol se listan sus permisos.
- Historial: filtro "Entrada" deja 6 movimientos; rango de fechas invertido muestra error.
- Búsqueda de textos en inglés, `style=`, `<style>`, `onclick=` y frameworks en las pantallas: ninguno encontrado.
