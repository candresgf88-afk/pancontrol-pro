# AA3-EV02 · Mapa de navegación

```mermaid
flowchart TD
    A[Ingreso<br/>RF-01] --> B[Inicio · panel<br/>RF-03]
    B --> C[Insumos<br/>RF-04 RF-05]
    B --> E[Entradas<br/>RF-08]
    B --> F[Salidas<br/>RF-09]
    B --> G[Historial<br/>RF-10 RF-11]
    B --> H[Alertas<br/>RF-12]
    B --> I[Proveedores<br/>RF-13]
    B --> K[Productos<br/>RF-15]
    B --> M[Usuarios<br/>RF-17]
    B --> O[Reportes<br/>RF-19]
    C --> C1[Nuevo / editar insumo<br/>RF-06]
    C --> C2[Detalle de insumo<br/>RF-07]
    H --> E
    I --> I1[Nuevo proveedor<br/>RF-14]
    K --> K1[Nuevo producto<br/>RF-16]
    M --> M1[Nuevo usuario<br/>RF-18]
    C1 --> C
    C2 --> C
    I1 --> I
    K1 --> K
    M1 --> M
```

- Todas las pantallas internas tienen el menú lateral (vuelven a cualquier sección) y "Cerrar sesión" (RF-02).
- Los formularios regresan a su listado al guardar o cancelar: no hay pantallas sin salida.
- 16 pantallas = 1 ingreso + 10 secciones del menú + 5 formularios/detalles.
