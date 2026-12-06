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
| T4 | S2, S9, S11 | Layout `PlainLayout` (portada/login) | `src/layouts/PlainLayout.astro` | hecho | `eb26089` |
| T4b | S2, S9, S11 | Layout `AppLayout` (sidebar + mob-head + tabbar + FAB) | `src/layouts/AppLayout.astro` | pendiente | — |
| T5 | S10, S12, S13 | Portada `/` con las 3 tarjetas de rol y chip de ejemplo | `src/pages/index.astro` | hecho | — |
| T6 | S2, S12 | Login `/ingresar` (visual, sin validación) | `src/pages/ingresar.astro` | hecho | `eb26089` |
| T7 | S9, S16 | Caja como layout propio: `CajaLayout` (header de turno, sin tabbar) | `src/layouts/CajaLayout.astro` | pendiente | — |
| T8 | S2, S16 | Datos de ejemplo: 6 emprendedores, ~8 productos c/u, 2 vendedores, 1 admin, ~20 tickets, ~30 movimientos, liquidaciones | `src/data/` | pendiente | — |
| T9 | S12, S13 | Emprendedor: panel, productos, alta/edición, movimientos, ventas, avisos | `src/pages/emprendedor/` | pendiente | — |
| T10 | S12, S13 | Caja: abrir turno, venta guiada (stepper + ticket), cobrado, mi turno | `src/pages/caja/` | pendiente | — |
| T11 | S12, S13 | Administración: panel, emprendedores, ficha, ventas, turnos, auditoría, liquidaciones | `src/pages/admin/` | pendiente | — |
| T12 | S1, S16 | JS vanilla mínimo: stepper, bottom sheet, toggles, toasts, filtros de maqueta (con self-check) | `src/scripts/` | pendiente | — |
| T13 | S14 | Verificación: build + revisión visual 360/768/1280 + consola limpia; `docs/maqueta.md` y `STYLE.md` actualizados si cambió algo | todo | pendiente | — |

## Log

- **L1** (usuario, textual): "Hola carga memoria y sigamos" — retomar desde el handoff: fase de diseño cerrada, empezar a programar la maqueta.
- **L2** (memoria Engram, decisión vigente): maqueta **white label**, nombre del local "Tu Local" en un único archivo de datos; el local gana por **alquiler mensual** cobrado **aparte** (la liquidación paga 100 % de lo vendido).
- **L3** Astro estable vigente en el registro: `7.4.14`; exige Node `>=22.23.4` y el entorno tiene `22.23.2`. Se usa la última `6.x` (engines `^20.19.1 || >=22.12.0`) y se deja anotado para subir cuando el Node se actualice.
- **L4** Repo ya tenía `.git` sin commits: commit base documental y rama de feature antes de programar (AGENTS §7).
- **L5** Astro instalado: `astro@6.4.8` (última `6.x`). `npm run build` OK; 2 páginas generadas.
- **L6** Verificación visual con Chrome headless vía CDP (`Emulation.setDeviceMetricsOverride`, porque `--window-size` por debajo de ~500 px recorta la captura y da un falso overflow). Medido a 360/768/1280: `scrollWidth == innerWidth`, sin overflow horizontal, sin errores de consola, links `/` y `/ingresar` OK. Capturas revisadas en los tres anchos.
- **L7** Decisiones de implementación: el botón "Ingresar" del login es `type="button"` (no navega) porque `docs/maqueta.md` §4.1 dice "No valida nada" y todavía no existen las homes de cada rol; se cablea cuando existan (T9–T11). El pie de la portada se apila en columna por debajo de 900 px. `.link-sutil` tiene alto mínimo 44 px para cumplir objetivos táctiles.
