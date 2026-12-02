# AA4-EV02 · Componentes frontend de PanControl Pro

Componentes que se repiten en el prototipo. Se definen una vez en `app/styles.css` y se muestran con sus
estados en `app/componentes.html`.

| Componente | Elemento HTML semántico | Clase CSS | Estados / variantes | Pantallas donde aparece |
|---|---|---|---|---|
| Encabezado | `<header>` | `.encabezado` | — | todas menos ingreso |
| Menú lateral | `<nav>` + `<a>` | `.menu`, `.menu__enlace` | `.activo`, oculto por rol | todas menos ingreso |
| Pie de página | `<footer>` | `.pie` | — | todas |
| Título de página + RF | `<h1>` + `<p>` | `.titulo`, `.rf` | — | todas |
| Tarjeta indicador | `<article>` | `.tarjeta` | `.tarjeta--alerta`, `.tarjeta--ok` | inicio, insumo-detalle, alertas, reportes |
| Panel | `<section>` | `.panel` | — | todas las internas |
| Tabla | `<table>` | `.tabla` | fila vacía `.tabla__vacia` | insumos, entradas, salidas, historial, alertas, proveedores, usuarios, reportes, inicio, insumo-detalle |
| Barra de herramientas | `<div>` | `.herramientas` | — | insumos, historial, proveedores, productos, usuarios |
| Campo de formulario | `<label>` + `<input>/<select>/<textarea>` | `.campo`, `.campo__error` | `.invalido`, `:focus-visible`, deshabilitado; el error usa `role="alert"` | todos los formularios |
| Enlace para saltar | `<a>` | `.saltar` | visible con `:focus`; lleva a `<main id="contenido" tabindex="-1">` | todas |
| Formulario | `<form>` | `.formulario`, `.rejilla` | — | index, insumo-form, entradas, salidas, proveedor-form, producto-form, usuario-form |
| Botón | `<button>` / `<a>` | `.btn` | `.btn--principal`, `.btn--secundario`, `.btn--peligro`, `:disabled` | todas |
| Etiqueta de estado | `<span>` | `.estado` | `--ok`, `--bajo`, `--agotado`, `--entrada`, `--salida`, `--inactivo` | insumos, alertas, historial, usuarios, inicio |
| Mensaje | `<p role="status">` | `.mensaje` | `--exito`, `--error` | formularios |
| Tarjeta de producto | `<article>` | `.producto` | — | productos |
| Barra de progreso | `<div>` | `.barra`, `.barra__relleno` | — | reportes, insumo-detalle |
