# EV01 · Plan de trabajo para la construcción del software

## 1. Identificación
| Dato | Detalle |
|---|---|
| Proyecto | PanControl Pro · sistema de inventario de insumos para panadería |
| Programa | Tecnología en Análisis y Desarrollo de Software |
| Ficha | 3389056 |
| Aprendiz | Andres Gaona Florez |
| Instructor | Mauricio Fernández |
| Repositorio | https://github.com/candresgf88-afk/pancontrol-pro |

## 2. Objetivo
Construir una aplicación web en HTML, CSS y JavaScript que permita al personal de una panadería
registrar entradas y salidas de insumos, recibir alertas de stock mínimo y consultar el historial y el
valor del inventario, versionada en un repositorio público de GitHub.

## 3. Alcance
**Incluye:** ingreso por usuario y rol; panel del día; catálogo de insumos; entradas de compra; salidas con
motivo; alertas de stock; historial con exportación CSV; proveedores; productos terminados; usuarios y roles;
reportes de valor y consumo.

**Queda fuera:** base de datos y servidor (los datos viven en el navegador), facturación electrónica,
pagos en línea, integraciones externas, aplicación móvil nativa y operación en varias sedes.

## 4. Requerimientos priorizados
| ID | Requerimiento | Prioridad |
|---|---|---|
| RF-01 | Autenticar al personal con usuario y contraseña | Alta |
| RF-02 | Cerrar sesión desde cualquier pantalla | Alta |
| RF-03 | Panel con indicadores del día y últimos movimientos | Alta |
| RF-04 | Listar insumos con stock, mínimo y estado | Alta |
| RF-05 | Buscar y filtrar insumos | Alta |
| RF-06 | Registrar y editar insumos con validación | Alta |
| RF-07 | Detalle del insumo con sus movimientos | Media |
| RF-08 | Registrar entradas que aumenten el stock | Alta |
| RF-09 | Registrar salidas con motivo sin stock negativo | Alta |
| RF-10 | Historial filtrable por tipo y fechas | Media |
| RF-11 | Exportar el historial a CSV | Media |
| RF-12 | Alertas de stock bajo o agotado | Alta |
| RF-13 | Listar y buscar proveedores | Media |
| RF-14 | Registrar proveedores validando correo y teléfono | Media |
| RF-15 | Catálogo de productos con costo, precio y margen | Media |
| RF-16 | Registrar productos con los insumos que consumen | Baja |
| RF-17 | Listar usuarios con rol y estado | Alta |
| RF-18 | Registrar usuarios con rol y contraseña segura | Alta |
| RF-19 | Reporte de valor del inventario y consumo | Baja |
| RF-20 | Permisos por rol en menú y pantallas | Alta |
| RNF-01 | Interfaz completa en español | Alta |
| RNF-02 | Diseño adaptable a computador y celular (375 px) | Alta |
| RNF-03 | Campos con `label` y foco visible (accesibilidad) | Media |
| RNF-04 | Funcionar en Chrome y Edge abriendo el archivo, sin instalar nada | Alta |
| RNF-05 | Solo HTML, CSS y JavaScript, sin frameworks | Media |

## 5. Cronograma por semanas
| Semana | Actividad | Entregable verificable |
|---|---|---|
| 1 (9 a 15 nov 2026) | Análisis: caso, historias de usuario, requisitos y prototipo | `docs/historias.md`, `docs/requisitos.md`, carpeta `prototipo/` |
| 2 (16 a 22 nov 2026) | Componentes, hoja de estilos e interfaces | `app/` con 16 pantallas probadas |
| 3 (23 a 29 nov 2026) | Instalación de Git, repositorio, estándares y primer push | Repositorio público con README, `.gitignore` y `.editorconfig` |
| 4 (30 nov a 6 dic 2026) | Funcionalidad en rama, pull request, pruebas y entrega | Pull request fusionado y release `v1.0.0` |

## 6. Riesgos
| Riesgo | Probabilidad | Impacto | Mitigación |
|---|---|---|---|
| Pérdida de avances por daño o borrado del equipo | Media | Alto | Push a GitHub al terminar cada sesión; copia en OneDrive |
| El navegador bloquea el almacenamiento o guarda datos viejos y no deja ingresar | Media | Alto | Respaldo de sesión en `window.name`, botón "Restablecer datos de ejemplo" y pruebas en Chrome y Edge |
| Cambio de requerimientos a mitad del proyecto | Media | Medio | Alcance documentado en este plan y cambios registrados como issues |

## 7. Herramientas
| Herramienta | Uso y justificación |
|---|---|
| HTML5, CSS3, JavaScript | Lenguajes de la interfaz; funcionan en cualquier navegador sin instalación. |
| Navegador (`localStorage`) | Guarda los datos de prueba sin servidor en esta fase. |
| Visual Studio Code | Editor con soporte de `.editorconfig` y Git integrado. |
| Git 2.56 | Control de versiones local y distribuido; funciona sin internet. |
| GitHub | Repositorio remoto público, pull requests, issues y releases. |
| Node.js | Solo para empaquetar la app en un único archivo HTML. |

## 8. Criterios de aceptación
- Las 16 pantallas abren con doble clic en Chrome y Edge y los 4 usuarios de prueba pueden ingresar.
- Cada pantalla muestra el RF que implementa y valida sus campos.
- No hay desborde horizontal a 375 px de ancho.
- El repositorio es público, abre sin iniciar sesión y tiene al menos 8 commits con Conventional Commits.
- Hay al menos una rama fusionada mediante pull request y una etiqueta `v1.0.0` publicada como release.

## 9. Anexos
- Repositorio: https://github.com/candresgf88-afk/pancontrol-pro
- Estándares de codificación (EV02): [estandares-codificacion.md](estandares-codificacion.md)
- Herramientas de versionamiento (EV03): [herramientas-versionamiento.md](herramientas-versionamiento.md)
