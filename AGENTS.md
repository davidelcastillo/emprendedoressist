# AGENTS.md — Maqueta visual · ERP para locales multimarca

Instrucciones de trabajo para este repositorio.

## 0. Contexto del proyecto

El producto es un ERP multitenant para **locales físicos multimarca**: un local donde muchos emprendedores exhiben y venden sus productos, y el local atiende, cobra y después liquida a cada emprendedor lo vendido. El primer caso real que dio origen a la idea está en `docs/Propuesta ERP - Punto Rosa.md` (usar solo §1–§4 como fuente funcional; cotización y términos comerciales se ignoran).

**Este repositorio NO es el ERP.** Es una **maqueta visual navegable, solo frontend y sin marca (white label)**, para mostrar a distintos locales cómo se verá y se usará el sistema. No hay backend, base de datos, autenticación real ni pagos: todo es estático con datos de ejemplo.

**Sin marca:** ninguna pantalla nombra a un local real. El nombre del local es un dato de ejemplo único ("Tu Local") definido en un solo archivo de datos, junto al isotipo genérico, para poder cambiarlo por el de cada cliente antes de una demo.

**Stack de la maqueta:** Astro (fijar la versión estable vigente en `package.json` al inicializar), HTML + CSS propio (sin framework de UI), JavaScript vanilla mínimo para simular interacciones. Sin dependencias extra salvo necesidad justificada.

**Stack del producto final (solo contexto, no se implementa acá):** Next.js 16 (App Router), PostgreSQL en Supabase, Prisma, Vercel. Las decisiones de la maqueta no deben contradecirlo (ej.: rutas y roles coherentes con lo que después se construirá).

### 0.1 Documentación: orden de lectura

1. Este archivo.
2. `docs/README.md` — índice y resumen del negocio.
3. `docs/maqueta.md` — pantallas, roles, flujos y datos de ejemplo (la especificación).
4. `STYLE.md` — sistema visual. Obligatorio antes de tocar UI/CSS.
5. `docs/preguntas-abiertas.md` — dudas de negocio y supuestos vigentes.
6. Referencia visual: `html ejemplo estilo/` (de ahí sale el estilo; **no** su marca ni su contenido).

Si un documento y el código se contradicen, **no decidas por tu cuenta**: reportá la diferencia y preguntá.

### 0.2 Límites del dominio

* La maqueta **simula**; nunca implementa lógica real de stock, dinero, sesiones ni permisos. Nada de llamadas a APIs, Supabase, `localStorage` como "base" ni formularios que envíen datos.
* Todo dato visible es ficticio y se marca con el chip **"Datos de ejemplo"** (ver `STYLE.md`). Nunca usar nombres, marcas, correos o teléfonos reales de emprendedores o clientes.
* **No hardcodear el nombre del local** en páginas ni componentes: siempre leerlo del archivo de datos de marca.
* **No copiar la marca del ejemplo** (Polkalina's: nombre, logo de frutilla, textos, el elemento decorativo "piano"). Se copia el lenguaje visual: paleta, tipografía, componentes, espaciado.
* Lo que esté marcado como **supuesto** en `docs/preguntas-abiertas.md` se maqueta tal cual, pero no se presenta como decisión cerrada. Si una pantalla depende de una pregunta abierta sin supuesto, preguntá antes de inventar.
* El E-commerce es **Fase 2**: no se maqueta salvo indicación explícita.

### 0.3 Idioma

Conversación y documentación en español. UI en español rioplatense (voseo), clara y cálida (ver `STYLE.md` §6). Conventional Commits, sin atribuciones a IA. No traducir identificadores existentes (los tokens CSS del ejemplo están en español y se conservan).

### 0.4 Criterio de riesgo (cuándo parar y avisar)

Requiere aviso explícito y espera de respuesta: agregar dependencias, cambiar el sistema visual (tokens, tipografías, breakpoints), agregar o quitar pantallas o roles respecto de `docs/maqueta.md`, o resolver una pregunta de negocio abierta.

### 0.5 Protocolo ODD

1. **Recibir el pedido.**
2. **Clasificar:** inline, si es chico y está entendido; ODD con documento, si necesita continuidad (ej.: maquetar un módulo completo).
3. **Si falta un dato de producto o de diseño:** preguntar (bloquea esa pantalla, no el resto).
4. **Ver** la pantalla en el navegador antes de concluir que ya está bien.
5. **Implementar** reutilizando componentes y tokens existentes.
6. **Verificar** y **cerrar** con evidencia observada (§3.4), no supuesta.

## 1. Skills disponibles y carga selectiva

Índice local: `.atl/skill-registry.md` (generado por la herramienta; no se versiona). Cargar solo lo relevante.

| Skill | Cuándo usarlo | Ruta |
| ----- | ----- | ----- |
| `ui-ux-pro-max` | Criterio de UI/UX, accesibilidad, layout responsive | resolver en el registro |
| `context7-mcp` | Documentación actual de Astro u otra librería | resolver en el registro |
| `cognitive-doc-design` | Guías, README, docs para clientes | resolver en el registro |
| `work-unit-commits`, `chained-pr` | Unidades de revisión y entrega | resolver en el registro |

Antes de delegar, pasá las rutas exactas de los skills necesarios. Si falta una capacidad, decilo; no simules su ejecución.

## 2. Entorno y memoria

* No hay variables de entorno ni secretos: la maqueta no los necesita. Si alguna tarea parece requerirlos, está fuera de alcance.
* Node: el que exija la versión de Astro instalada (ver `engines` de Astro).
* **Engram:** usar `project: "maquetadoemprendedoressist"`. Para retomar: contexto → búsqueda del topic → observación completa → archivo local → reconciliar.

## 3. Metodología de desarrollo: ODD

### 3.1 Entrada de un pedido

1. Una pantalla o ajuste por vez.
2. Leer la sección correspondiente de `docs/maqueta.md` y preguntar **solo lo que falta**.
3. Confirmar alcance y criterio observable ("en 360 px el ticket queda fijo abajo").

### 3.2 Clasificación

* **Chico y entendido:** inline; sin documento.
* **Con continuidad:** antes de escribir código, crear `odd/tasks/<feature>.md` + espejo en Engram (`topic: odd/<feature>/tasks`). Orden: encabezado → `## Specs` (S# citando textual al usuario) → `## Tasks` (T#, S#, ruta, estado, commit) → `## Log`. Nunca marcar hecho sin evidencia observada.

### 3.3 Implementación

* Explorar antes de escribir. Reutilizar layout y componentes antes de crear nuevos.
* Un componente nuevo primero se documenta en `STYLE.md` (anatomía, estados, tokens) y después se codea.
* Datos de ejemplo centralizados en archivos de datos (ej. `src/data/`), nunca hardcodeados repetidos en cada página.
* Para APIs de Astro, consultar Context7.

### 3.4 Verificación

Es una maqueta: no hay lógica de negocio que testear, así que **no hay RED/GREEN** (justificación N/A permanente salvo que se agregue lógica JS no trivial, que lleva su self-check).

Lo que sí se verifica, por pantalla tocada:

* `npm run build` sin errores (cuando exista `package.json`; no ejecutar comandos que no existan).
* Revisión visual en navegador a **360 px** (Android chico), **768 px** y **1280 px**.
* Sin errores en consola; todos los links internos navegan.
* Targets táctiles ≥ 44 px, foco visible con teclado, contraste según `STYLE.md` §7.
* Registrar qué se miró y en qué ancho; no sustituir la revisión visual por leer el código.

### 3.5 Definition of Done

* Pantalla fiel a `docs/maqueta.md` y a `STYLE.md`.
* Verificación §3.4 observada.
* Chip "Datos de ejemplo" presente donde hay datos.
* Documentación afectada actualizada (si cambió un componente, `STYLE.md`; si cambió una pantalla, `docs/maqueta.md`).
* Sin dependencias ni publicaciones no autorizadas.

### 3.6 Reporte al usuario

1. Qué hice.
2. Dónde (`archivo:línea`).
3. Cómo lo verifiqué (comando/anchos revisados + resultado).
4. Qué queda pendiente.
5. Qué necesito del usuario (si algo).

## 4. Reglas de trabajo

* **No reescribir archivos enteros.** Editá solo lo necesario salvo que el archivo sea nuevo.
* **Respuestas breves** en el chat.
* Cambios mínimos y completos: sin abstracciones ni componentes "para después".
* No borrar archivos de referencia (`html ejemplo estilo/`, `docs/`) sin autorización.
* Respetar cambios locales ajenos; no usar `git add .`, `git clean`, resets ni force push.
* `STYLE.md` rige UI/CSS; preservar accesibilidad, targets táctiles y estados vacíos/error.

## 5. Documentación técnica

| Recurso | Referencia |
| ----- | ----- |
| Stack y comandos reales | `package.json` (cuando exista) |
| Astro | [https://docs.astro.build](https://docs.astro.build) |
| Caso de origen (solo §1–§4) | `docs/Propuesta ERP - Punto Rosa.md` |

## 6. Checklist rápido por tarea

* Pedido entendido y pantalla ubicada en `docs/maqueta.md`.
* Componentes/tokens existentes identificados.
* Documento ODD si requiere continuidad.
* Build + revisión visual 360/768/1280 + consola limpia.
* Docs actualizados; riesgos informados; nada publicado sin autorización.

## 7. Estructura y Git

* Estructura sugerida en `docs/maqueta.md` §6 (la decide quien programe; si cambia, actualizar el doc).
* `docs/`: guías actuales. `html ejemplo estilo/`: referencia visual, no se modifica.
* `odd/tasks/`: trabajo con continuidad.
* El repo todavía no tiene Git: inicializarlo antes de empezar a programar. Trabajo sustancial en rama de feature, commits por unidad (~400 líneas como guía, no tope).
* No publicar, abrir PRs ni fusionar sin pedido explícito.
