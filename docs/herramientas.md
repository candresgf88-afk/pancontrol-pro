# AA3-EV01 · Selección de la herramienta de prototipado

| Criterio | Penpot | Figma | Prototipo HTML de baja fidelidad (con el agente) |
|---|---|---|---|
| Tipo | Editor visual web, código abierto | Editor visual web, propietario | Código HTML en escala de grises |
| Costo | Gratis, sin límite de archivos | Plan gratuito con límites de archivos y editores | Gratis (editor + navegador) |
| Ventajas | Formatos abiertos (SVG/CSS), se puede instalar localmente, inspección de CSS | Comunidad y plantillas enormes, prototipo con clics muy pulido, colaboración en tiempo real | Navegable en minutos, se prueba en el navegador real y en móvil, se convierte en la base del código final |
| Limitaciones | Menos plugins y plantillas; rendimiento menor en archivos grandes | No genera código funcional; requiere cuenta; los datos quedan en la nube del proveedor | Menos libertad visual; hay que revisar que el agente respete los RF y no agregue estilos |
| Cuándo usarlo | Validar el diseño visual con el cliente sin depender de licencias | Equipos de diseño que entregan a desarrollo con muchos componentes | Proyectos pequeños de HTML/CSS/JS donde el prototipo debe evolucionar al producto |

## Decisión
Se elige el **prototipo HTML de baja fidelidad** construido con el agente de codificación.

Justificación:
1. La guía exige que el producto final sea HTML, CSS y JavaScript; el prototipo se reutiliza como estructura
   de cada pantalla, sin redibujar.
2. Se navega en el navegador real: se comprueba en la misma herramienta que cada botón lleva a su pantalla y
   que no hay pantallas sin salida.
3. Cada pantalla del prototipo lleva el código del RF que implementa, lo que mantiene la trazabilidad
   HU → RF → pantalla.
4. No requiere cuentas ni licencias.

## Funciones principales usadas (con ejemplo del proyecto)
- **Hoja de estilo neutra** `prototipo/proto.css`: grises, cajas y bordes; sin colores finales.
- **Enlaces entre pantallas**: el menú lateral y los botones ("+ Nuevo insumo", "Ver detalle") llevan a su mockup.
- **Marcadores de contenido**: tablas con filas de ejemplo y campos de formulario con su `label`.
- **Vista responsive**: la misma pantalla se revisa a 375 px de ancho en el navegador.
