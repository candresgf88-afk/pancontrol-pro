# EV03 · Herramientas de versionamiento

Git es el programa que registra los cambios en el computador; GitHub es el servicio web donde se publica ese
registro para compartirlo y respaldarlo.

## Herramientas locales (sistemas de control de versiones)
| Criterio | Git | Mercurial | Subversion (SVN) |
|---|---|---|---|
| Modelo | Distribuido: cada copia tiene el historial completo | Distribuido | Centralizado: el historial vive en un servidor |
| Trabajo sin internet | Completo (commits, ramas, historial) | Completo | Limitado: el commit necesita el servidor |
| Ramas | Ligeras y rápidas; base del flujo con pull requests | Disponibles, menos usadas | Copias de carpetas en el servidor |
| Curva de aprendizaje | Media; muchos comandos, mucha documentación | Media-baja | Baja para lo básico |
| Comunidad y documentación | La más amplia; libro oficial en español | Pequeña y en descenso | Estable, sobre todo en proyectos antiguos |
| Licencia | Libre (GPLv2) | Libre (GPLv2+) | Libre (Apache 2.0) |

## Herramientas web (alojamiento de repositorios)
| Criterio | GitHub | GitLab | Bitbucket | Azure DevOps |
|---|---|---|---|---|
| Sistema que aloja | Git | Git | Git | Git (y TFVC) |
| Repositorios públicos gratuitos | Sí | Sí | Sí | Sí |
| Revisión de cambios | Pull requests | Merge requests | Pull requests | Pull requests |
| Integración continua | GitHub Actions | GitLab CI integrado | Bitbucket Pipelines | Azure Pipelines |
| Publicar un sitio estático | GitHub Pages | GitLab Pages | No incluido | No incluido |
| Instalación propia | No (solo en la nube, salvo plan empresarial) | Sí (autoalojado) | Data Center (de pago) | Azure DevOps Server |

## Justificación de Git y GitHub
1. **Modelo distribuido:** Git guarda el historial completo en el equipo; se puede seguir haciendo commits
   sin internet y sincronizar después con `git push`.
2. **Comunidad y documentación:** Git y GitHub tienen la comunidad más grande y documentación oficial en
   español (libro Pro Git y docs.github.com/es), lo que reduce el tiempo para resolver errores.
3. **Integración del flujo completo:** GitHub reúne en un solo lugar lo que pide la evidencia: repositorio
   público, pull requests, issues, etiquetas y releases, y GitHub Pages para publicar la interfaz estática.

## Alternativas descartadas
- **Subversion:** su modelo centralizado exige conexión al servidor para cada commit y sus ramas son copias
  de carpetas, lo que dificulta trabajar por funcionalidades.
- **GitLab:** ofrece funciones equivalentes y CI integrado, pero el proyecto no necesita autoalojamiento y
  GitHub Pages sirve directamente para publicar esta app hecha solo con HTML, CSS y JavaScript.
