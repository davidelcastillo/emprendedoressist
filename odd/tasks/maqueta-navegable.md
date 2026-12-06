# Maqueta navegable (Astro, white label)

Maqueta visual estática del ERP multimarca: 3 roles, ~20 pantallas, datos de ejemplo, sin backend.
Especificación: `docs/maqueta.md`. Sistema visual: `STYLE.md`.

## Specs

Fuente: `AGENTS.md`, `docs/maqueta.md`, `STYLE.md`. Se citan textuales; no se agregan requisitos.

- **S1** Stack: "Astro (fijar la versión estable vigente en `package.json` al inicializar), HTML + CSS propio (sin framework de UI), JavaScript vanilla mínimo para simular interacciones. Sin dependencias extra salvo necesidad justificada."
- **S2** "Este repositorio NO es el ERP. Es una maqueta visual navegable, solo frontend y sin marca (white label)".
- **S3** "La maqueta simula; nunca implementa lógica real de stock, dinero, sesiones ni permisos. Nada de llamadas a APIs, Supabase, `localStorage` como "base" ni formularios que envíen datos."
- **S4** "ninguna pantalla nombra a un local real. El nombre del local es un dato de ejemplo único ("Tu Local") definido en un solo archivo de datos, junto al isotipo genérico".
- **S5** "No hardcodear el nombre del local en páginas ni componentes: siempre leerlo del archivo de datos de marca."
- **S6** "Todo dato visible es ficticio y se marca con el chip **"Datos de ejemplo"**".
- **S7** "No copiar la marca del ejemplo (Polkalina's: nombre, logo de frutilla, textos, el elemento decorativo "piano"). Se copia el lenguaje visual: paleta, tipografía, componentes, espaciado."
- **S8** Tokens: copiar tal cual el bloque de `STYLE.md` §1 a un `tokens.css` global ("Copiar tal cual a un `tokens.css` global (los nombres en español vienen del ejemplo y se conservan)").
- **S9** "Breakpoint único: 900 px."
- **S10** Portada `/`: "Marca genérica del local grande, una línea: "Un solo local, muchas marcas, cero planillas." Tres tarjetas de rol (STYLE §5.2). Pie: chip "Maqueta · datos de ejemplo"."
- **S11** "En toda vista, un link discreto "Cambiar de rol (demo)" vuelve a `/`."
- **S12** Voz: "Español rioplatense con voseo: "Cargá tu producto", "Elegí el emprendimiento"."
- **S13** Accesibilidad: "Targets táctiles ≥ 44 px (52 px en la caja)." · "Foco visible: `outline:3px solid var(--frutilla); outline-offset:2px`." · "Estados nunca solo por color: siempre texto."
- **S14** Verificación: "`npm run build` sin errores" + "Revisión visual en navegador a **360 px** (Android chico), **768 px** y **1280 px**." + "Sin errores en consola; todos los links internos navegan."
- **S15** "**No reescribir archivos enteros.** Editá solo lo necesario salvo que el archivo sea nuevo."
- **S16** Verificación funcional: "Es una maqueta: no hay lógica de negocio que testear, así que **no hay RED/GREEN** (justificación N/A permanente salvo que se agregue lógica JS no trivial, que lleva su self-check)."

## Tasks

| ID | Specs | Alcance | Ruta | Estado | Commit |
| --- | --- | --- | --- | --- | --- |
| T1 | S1 | Proyecto Astro: `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore` | raíz | hecho | — |
| T2 | S7, S8 | Estilos: `tokens.css` desde `STYLE.md` §1; `base.css` + `components.css` portados de `html ejemplo estilo/sistema/*.html` y `web/*.html` | `src/styles/` | hecho | — |
| T3 | S4, S5 | Archivo de datos de marca (nombre, inicial, subtítulos de rol) | `src/data/marca.ts` | hecho | — |
| T4 | S2, S9, S11 | Layout `PlainLayout` (portada/login) | `src/layouts/PlainLayout.astro` | hecho | `9501b62` |
| T4b | S2, S9, S11 | Layout `AppLayout` (sidebar + mob-head + tabbar + FAB) + `Icono`, `navegacion`, `sesion` | `src/layouts/AppLayout.astro` | hecho | `457c160` |
| T5 | S10, S12, S13 | Portada `/` con las 3 tarjetas de rol y chip de ejemplo | `src/pages/index.astro` | hecho | — |
| T6 | S2, S12 | Login `/ingresar` (visual, sin validación) | `src/pages/ingresar.astro` | hecho | `9501b62` |
| T7 | S9, S16 | Caja como layout propio: `CajaLayout` (header de turno, sin tabbar) | `src/layouts/CajaLayout.astro` | hecho | `457c160` |
| T8 | S2, S16 | Datos de ejemplo: 6 emprendedores, 48 productos, 2 vendedores, 1 admin, 20 tickets, 30 movimientos, 4 turnos, liquidación cerrada, consultas y formateo | `src/data/datos.ts` | hecho | `457c160` |
| T8b | S7, S13 | CSS de componentes de dominio (`.sku`, `.mov`, `.stepper`, `.ticket`, `.caja-barra`, `.sheet`, `.velo`/`.modal`, `.toast`, `.vacio`, `.toggle`) | `src/styles/components.css` | hecho | `457c160` |
| T9 | S12, S13 | Emprendedor: productos, alta/edición, movimientos, ventas, avisos + modal "Ajustar stock" | `src/pages/emprendedor/` | hecho | `8759f75` |
| T10 | S12, S13 | Caja: venta guiada (stepper + ticket + medios de pago), cobrado, mi turno | `src/pages/caja/` | hecho | `a4320b4` |
| T11 | S12, S13 | Administración: emprendedores (lista + ficha), ventas, turnos, auditoría, liquidaciones | `src/pages/admin/` | hecho | `3ab26f0` |
| T12 | S1, S16 | JS vanilla mínimo: inline en la página que lo necesita (stepper, bottom sheet, medio de pago, modal de ajuste, cierre de turno, modales de admin) con self-check `console.assert` bajo `import.meta.env.DEV` en la venta, el turno y el ajuste de stock | `src/pages/**` | hecho | `8759f75`, `a4320b4`, `3ab26f0` |
| T13 | S14 | Verificación: build verde (24 páginas), 19 rutas × 360/768/1280 sin overflow ni errores de consola/red, links internos 200, targets ≥44 px salvo los checkbox de 22 px dentro de un `<label>` de 44 px | todo | hecho | `376eec5` |

## Log

- **L1** (usuario, textual): "Hola carga memoria y sigamos" — retomar desde el handoff: fase de diseño cerrada, empezar a programar la maqueta.
- **L2** (memoria Engram, decisión vigente): maqueta **white label**, nombre del local "Tu Local" en un único archivo de datos; el local gana por **alquiler mensual** cobrado **aparte** (la liquidación paga 100 % de lo vendido).
- **L3** Astro estable vigente en el registro: `7.4.14`; exige Node `>=22.23.4` y el entorno tiene `22.23.2`. Se usa la última `6.x` (engines `^20.19.1 || >=22.12.0`) y se deja anotado para subir cuando el Node se actualice.
- **L4** Repo ya tenía `.git` sin commits: commit base documental y rama de feature antes de programar (AGENTS §7).
- **L5** Astro instalado: `astro@6.4.8` (última `6.x`). `npm run build` OK; 2 páginas generadas.
- **L6** Verificación visual con Chrome headless vía CDP (`Emulation.setDeviceMetricsOverride`, porque `--window-size` por debajo de ~500 px recorta la captura y da un falso overflow). Medido a 360/768/1280: `scrollWidth == innerWidth`, sin overflow horizontal, sin errores de consola, links `/` y `/ingresar` OK. Capturas revisadas en los tres anchos.
- **L7** Decisiones de implementación: el botón "Ingresar" del login es `type="button"` (no navega) porque `docs/maqueta.md` §4.1 dice "No valida nada" y todavía no existen las homes de cada rol; se cablea cuando existan (T9–T11). El pie de la portada se apila en columna por debajo de 900 px. `.link-sutil` tiene alto mínimo 44 px para cumplir objetivos táctiles.
- **L8** Commit `457c160`: `AppLayout` + `CajaLayout` + `Icono`/`iconos` + `navegacion` + `sesion` + `datos.ts` (48 productos, 20 tickets multi-marca, 30 movimientos, 4 turnos, liquidación cerrada) + CSS de dominio + los tres paneles (`/emprendedor`, `/caja`, `/admin`). Verificado con build y capturas vía CDP a 360 y 1280.
- **L9** Desvío a corregir en docs: la tabbar de Administración usa 5 destinos (Panel · Emprendedores · Ventas · Auditoría · Liquidaciones) y **Turnos queda solo en el sidebar**; la spec decía que en mobile Turnos vive en "Más". Se eligió no inventar una pantalla "Más".
- **L10** `/caja` muestra el estado "Abrir turno" con CTA a `/caja/venta`, pero el header del `CajaLayout` dice "Turno de Lucía · desde 09:12" porque STYLE §5.3 lo exige siempre; la spec no define el estado cerrado del header.
- **L11** T9–T11 delegadas a tres writers en paralelo con superficies disjuntas (`src/pages/emprendedor/`, `src/pages/caja/`, `src/pages/admin/`); estilos y datos quedan centralizados y fuera de su alcance.
- **L12** Retorno de los writers: T9 y T10 `partial` solo por no poder borrar sus carpetas de build (las borró el padre) y por no hacer revisión visual; T11 `completed`. Ninguno tocó datos, estilos ni layouts.
- **L13** Auditoría en navegador (CDP) de 19 rutas × 3 anchos, delegada: antes 1 overflow real (`/emprendedor/productos/nuevo`@1280 por heredar `min-height:100vh` de `.portada`), 13 páginas con targets <44 px y 404 de `/favicon.ico`; después 0 hallazgos. Se agregó el modal "Ajustar stock" que faltaba (§4.2) y un `favicon.ico.ts` con el isotipo genérico.
- **L14** Revisión visual propia de las capturas (el worker no podía leerlas): se corrigieron dos cosas a ojo — las tarjetas de producto en mobile ahora ponen las acciones en su propia fila, y los checkbox de avisos volvieron a 22 px porque el `<label class="toggle">` completo (44 px) es el target real.
- **L15** Commits del recorrido completo: `376eec5` (targets/favicon/docs), `8759f75` (emprendedor), `a4320b4` (caja), `3ab26f0` (administración).
- **L16** Criterio de riesgo final: `Risk: none` — maqueta estática, sin datos persistentes, sin auth, sin contratos externos, sin concurrencia ni despliegue.
