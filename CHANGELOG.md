# Registro de cambios

Todos los cambios importantes de PanControl Pro se anotan en este archivo.
El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/).

## [Unreleased]

## [1.1.0] - 2026-12-02

### Agregado
- Validación de fecha en entradas y salidas: «Seleccione la fecha» si está vacía y «La fecha no puede ser futura» si es posterior a hoy.
- Pruebas automáticas de las validaciones de los formularios de entradas, salidas, insumo, producto y proveedor.
- Pruebas automáticas con Node.js (`node tests/ejecutar.js`): ingreso de los 4 usuarios de ejemplo, permisos por rol (RF-20) e integridad de los datos de ejemplo.
- Sección «Pruebas» en el `README.md`.
- Enlace «Saltar al contenido» (`.saltar`) al inicio de cada pantalla de `app/`, con `<main id="contenido" tabindex="-1">`.
- Prueba automática que verifica el enlace para saltar y el `role="alert"` en todas las pantallas.
- Componente `.saltar` documentado en `app/componentes.html` y `docs/componentes.md`.

### Cambiado
- Los formularios de insumo, producto y proveedor distinguen un campo vacío de un valor inválido (negativo o cero) con mensajes claros junto a cada campo.
- Los avisos de error de los formularios (`.campo__error`) ahora tienen `role="alert"` para que los lectores de pantalla los anuncien.
- El menú móvil se cierra con la tecla Escape y devuelve el foco al botón «Menú» (`aria-expanded` se mantiene actualizado).

### Verificado
- Sin desborde horizontal a 375 px en las 17 pantallas revisadas.
- Contraste de texto de al menos 4.5:1 en las pantallas, sin cambios de color necesarios.
