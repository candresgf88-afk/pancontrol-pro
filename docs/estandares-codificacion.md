# EV02 · Estándares de codificación

Reglas del repositorio de PanControl Pro. Se aplican desde el primer commit.

| Elemento | Regla del proyecto | Ejemplo en este repositorio |
|---|---|---|
| Ramas | `tipo/descripcion-corta` en minúsculas, sin tildes ni espacios. `main` es la rama estable. | `feature/empaquetado-un-archivo` |
| Commits | Conventional Commits: `tipo: descripción` en imperativo y en español. Un cambio por commit. | `feat: agrega pantallas de inventario y movimientos` |
| Archivos y carpetas | Minúsculas separadas por guion; sin espacios, sin "final" ni "copia". | `app/js/insumo-form.js`, `docs/plan-de-trabajo.md` |
| Exclusiones | `.gitignore` con dependencias, credenciales, archivos generados y del sistema. | `node_modules/`, `.env`, `PanControlPro_app_completa.html` |
| Documentación | `README.md` con descripción, autor, tecnologías, ejecución, estructura y enlace. | `README.md` en la raíz |
| Formato | `.editorconfig`: UTF-8, espacios, indentación de 2 y fin de línea LF. | `indent_style = space`, `indent_size = 2`, `end_of_line = lf` |

## Tipos de commit permitidos
| Tipo | Uso |
|---|---|
| `feat` | Nueva funcionalidad |
| `fix` | Corrección de un error |
| `docs` | Cambios en documentación |
| `style` | Formato, sin cambiar la lógica |
| `refactor` | Reorganiza el código sin cambiar su comportamiento |
| `test` | Pruebas agregadas o ajustadas |
| `chore` | Tareas de mantenimiento y configuración |

## Reglas del código (HTML, CSS y JavaScript)
- HTML semántico (`header`, `nav`, `main`, `section`, `footer`) y `<label for>` en cada campo.
- Un único `styles.css` con la paleta en variables `:root`; sin `style="..."` ni `<style>` en las pantallas.
- Clases CSS en español con estilo BEM sencillo: `.tarjeta`, `.tarjeta__valor`, `.btn--principal`.
- JavaScript en `app/js/`, un archivo por pantalla con el mismo nombre (`salidas.html` → `js/salidas.js`); sin `onclick` en línea.
- Nombres de variables y funciones en español y `camelCase`: `cargarDatos`, `estadoInsumo`.

## Seguridad
- Nunca se versionan contraseñas reales, tokens ni archivos `.env`.
- Los usuarios y datos del repositorio son ficticios y solo sirven para probar la interfaz.
- Si un secreto llegara al repositorio, se cambia de inmediato: borrar el archivo no lo elimina del historial.
