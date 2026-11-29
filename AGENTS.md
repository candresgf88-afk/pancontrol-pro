# Proyecto PanControl Pro

Sistema web de entrada y salida de insumos y control de inventario para una panadería.
El caso completo está en `caso.md`.

## Reglas
- Responder siempre en español.
- Solo HTML5, CSS3 y JavaScript puro. No usar frameworks ni librerías (nada de React, Tailwind, Bootstrap, jQuery).
- Toda la interfaz en español (botones, mensajes, títulos y textos de ayuda).
- HTML semántico (`header`, `nav`, `main`, `section`, `footer`, `table`) y `<label for>` en cada campo.
- Un único `styles.css` con la paleta en variables `:root`. Prohibido `style="..."` y `<style>` dentro de las pantallas.
- Las pantallas solo usan clases de `styles.css`. Si falta un componente, se agrega primero a `styles.css` y a `componentes.html`.
- La lógica va en `js/`. Nada de `onclick` en línea.
- Cada pantalla muestra bajo el título el código del RF que implementa (ver `docs/requisitos.md`).
- Datos ficticios solamente (sin nombres, correos ni teléfonos reales).
- No inventar funciones que ninguna historia de usuario pida (sin pagos en línea, sin app móvil nativa).
- Antes de crear archivos, mostrar el plan y esperar confirmación.

## Estructura
- `docs/` análisis, prototipado, componentes y bitácora.
- `prototipo/` mockups navegables en escala de grises (baja fidelidad).
- `app/` interfaces finales: `styles.css`, `plantilla.html`, `componentes.html`, pantallas y `js/`.
