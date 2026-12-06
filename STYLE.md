# STYLE.md — Sistema visual de la maqueta (white label)

Fuente: `html ejemplo estilo/sistema/*.html` (sistema interno) y `html ejemplo estilo/web/*.html` (tienda). Se copia **el lenguaje visual**, no la marca: nada de "Polkalina's", su logo de frutilla ni el adorno "piano".

Personalidad: **cálida, artesanal y prolija**. Crema de fondo, cacao para texto y estructura, rosa como acento amable, frutilla solo para lo que pide atención o acción principal.

---

## 1. Tokens

Copiar tal cual a un `tokens.css` global (los nombres en español vienen del ejemplo y se conservan).

```css
:root{
  /* Base */
  --crema:#FFF6F0;   /* fondo de la app */
  --blanco:#FFFFFF;  /* superficies: paneles, tarjetas, inputs */
  --cacao:#4A2C2A;   /* texto principal, sidebar, botón primario */
  --suave:#76574F;   /* texto secundario, labels, metadatos */
  --rosa:#F2C4CC;    /* acento: ítem activo del menú, avatar, selección */
  --frutilla:#C8323C;/* acción destacada, alertas, números que piden atención */
  --gris:#D8D2D0;    /* placeholders de imagen */
  --borde:#EADAD6;   /* divisores y bordes decorativos */
  --borde-campo:#9C7E77; /* NUEVO: borde de inputs/selects (contraste ≥3:1, ver §7) */

  /* Estados */
  --ok-bg:#E3EFE3;   --ok:#2F5B33;
  --warn-bg:#FBE7C8; --warn:#7A4A06;
  --bad-bg:#F6D5D7;  --bad:#8E1F28;
  /* neutro: fondo #ECE6E4, texto #5E4E4B */

  /* Superficies de hover sobre cacao */
  /* sidebar hover / tarjeta de usuario: #5B3A37 */

  --serif:'Fraunces',serif;
  --sans:'Work Sans',sans-serif;
}
```

**Regla de uso del color:** un solo elemento frutilla "fuerte" por vista (FAB, botón Cobrar, KPI en alerta). Si todo es rojo, nada es urgente.

## 2. Tipografía

Google Fonts (mismo link del ejemplo):

```
Fraunces: ital, opsz 9..144, wght 400/600 (normal e itálica)
Work Sans: 400/500/600
```

| Uso | Fuente | Tamaño desktop / mobile |
| --- | --- | --- |
| Nombre del local (sidebar, header mobile, login) | Fraunces itálica 400 | 22–30 px / 20 px |
| Título de pantalla (h1) | Fraunces 400 | 34 px / 26 px |
| Título de panel (h2) | Work Sans 600 | 17 px |
| Cuerpo | Work Sans 400 | 16 px, line-height 1.5 |
| Celdas, listas | Work Sans 400 | 14–15 px |
| Labels, metadatos | Work Sans 400–600 | 12–13 px |
| Encabezado de tabla | Work Sans 600, MAYÚSCULAS, tracking .08em | 12 px |
| Números KPI | Work Sans 600 | 30 px / 24 px |
| Total del ticket (POS) | Work Sans 600 | 32 px / 28 px |

Fraunces itálica es el "toque artesanal": usarla en marca, títulos y algún acento puntual (nombre del emprendimiento en el ticket). Nunca en párrafos ni en números.

## 3. Forma y espaciado

| Elemento | Radio |
| --- | --- |
| Botones, chips, tabs, pills, buscador, estados | 999px (pastilla) |
| Paneles | 18px |
| Tarjetas | 16px |
| Inputs, selects, ítems del menú | 12px |
| Miniaturas | 8–10px |

* Escala de espacio: 4 · 8 · 12 · 16 · 20 · 22 · 32 px. Gap entre paneles: 20 px desktop, 12–14 px mobile.
* Sombras: casi ninguna. Solo FAB (`0 6px 16px rgba(74,44,42,.25)`), segmento activo y hojas inferiores (bottom sheet).
* Bordes: 1 px `--borde` en paneles; 1.5–2 px en controles.

## 4. Layout

**Breakpoint único: 900 px.**

* **Desktop (>900 px):** grilla `248px | 1fr`. Sidebar cacao fija (marca arriba, navegación, tarjeta de usuario abajo con "Cerrar sesión"). Contenido con padding `26px 32px`. Encabezado con h1 + subtítulo a la izquierda y acciones (buscador, avisos, botón primario) a la derecha.
* **Mobile (≤900 px):** header cacao pegajoso (marca/título de sección + rol, íconos buscar/avisos), contenido con padding 16 px, **tabbar inferior** blanca con 4–5 destinos (ícono + texto 11 px, activo en frutilla) y **FAB** frutilla para la acción principal.
* Tablas en desktop → **tarjetas** en mobile (mismo contenido, jerarquía vertical).
* KPIs: 4 columnas → 2 columnas. Grillas `.dos` → 1 columna.

La caja (POS) tiene layout propio, ver §5.3.

## 5. Componentes

### 5.1 Del ejemplo (reutilizar tal cual, clases en `sistema/panel.html` líneas 25–181)

| Componente | Clase | Notas |
| --- | --- | --- |
| Botón | `.btn` + `.btn-primary` (cacao) / `.btn-rojo` (frutilla) / borde (default) · `.btn-sm` · `.btn-block` | min-height 44 px |
| Botón ícono | `.icon-btn` (`.bordered`) + `.badge` para contador | 44×44 |
| Chip / filtro | `.chip` (`.activo`) | |
| Estado | `.estado.ok/.warn/.bad/.neutro` | Siempre con texto, nunca solo color |
| Panel | `.panel` + `.panel-head` | |
| KPI | `.panel.kpi` (label, número, nota) | `strong.rojo` solo si pide acción |
| Lista | `.lista-item` (mini, txt, acción) | |
| Tabla | `.tabla-wrap > table`, `.num` alineado a la derecha | |
| Tarjeta | `.tarjeta` (mini, txt, `.fila-t`) | versión mobile de la tabla |
| Buscador | `.buscador` | input `type=search` con label oculto |
| Tabs | `.tab[aria-pressed]` | |
| Pills (selección) | `.pill[aria-pressed]` | grupo con `data-grupo="uno"` = selección única |
| Segmentos | `.segmentos button[aria-selected]` | conmutador en mobile |
| Filtros | `.filtros-sis` | select con label arriba |
| Formulario | `.form-layout`, `.form-side`, `.form-main`, `.campos`, `.campo-s`, `.acciones-form` | inputs con `--borde-campo` |
| Barra de progreso | `.barra` + `.pista > i` | distribución por emprendimiento |
| Gráfico simple | `.grafico` (barras CSS) | barra destacada en frutilla |
| Aviso positivo | `.ganancia` | reutilizar para "SKU generado", "Venta registrada" |
| Paso numerado | `.paso-n` (de `web/index.html`) | círculo frutilla con número en Fraunces |
| Chip de ejemplo | `.ejemplo` | **obligatorio** en toda vista con datos |
| Sidebar / header mobile / tabbar / FAB | `.sidebar`, `.mob-head`, `.tabbar`, `.fab` | |

Íconos: SVG inline, `viewBox 0 0 24 24`, `stroke="currentColor"`, `stroke-width 2`, extremos redondeados (estilo Feather/Lucide). Siempre `aria-hidden="true"` y texto o `aria-label` al lado.

### 5.2 Nuevos para este dominio (no existen en el ejemplo)

Construirlos **solo con los tokens de §1**.

| Componente | Anatomía | Estados |
| --- | --- | --- |
| **Marca del local (genérica)** | Isotipo neutro: círculo `--rosa` con borde cacao y la inicial del local en Fraunces itálica + nombre del local ("Tu Local", leído del archivo de datos) en Fraunces itálica. Si un cliente trae logo, reemplaza solo el isotipo; el resto del sistema no cambia. Subtítulo 12 px MAYÚSCULAS tracking .14em en rosa ("Caja", "Portal emprendedor", "Administración"). | — |
| **Código SKU** | Bloque blanco, borde punteado `--borde-campo`, radio 12. Arriba "Tu código" (lo que tipea el emprendedor, grande); abajo "Código interno del sistema" en 12 px `--suave` (ej. `telardelnorte-TDN001`). | vacío ("Se genera al escribir tu código"), generado (`.ganancia`), duplicado (`.estado.bad` + texto "Ya usaste este código") |
| **Nivel de stock** | `.estado` según cantidad vs. mínimo: `ok` "En stock", `warn` "Stock bajo", `bad` "Agotado", `neutro` "Pieza única". | |
| **Fila de movimiento (auditoría)** | Ícono por tipo · texto ("Ajuste −2 · Rotura") · usuario y fecha en `--suave` · cantidad del movimiento con signo a la derecha (la maqueta no reconstruye el stock resultante de cada movimiento). Tipos: Alta, Ajuste +, Ajuste −, Venta, Baja. Venta en cacao, ajustes manuales con `.estado.warn`. | |
| **Stepper de venta (POS)** | 4 pasos con `.paso-n` + label: 1 Emprendimiento · 2 Tipo · 3 Código · 4 Cantidad y precio. Paso actual: círculo frutilla; hecho: cacao con check; pendiente: blanco borde `--borde`. En mobile: solo números + label del actual. | |
| **Selector de emprendimiento** | Buscador grande + lista de resultados en tarjetas (nombre en Fraunces itálica, rubro, cantidad de productos). Últimos usados arriba como chips. | sin resultados |
| **Selector cantidad** | `−` [número] `+`, botones `.icon-btn.bordered` 44 px, número 20 px. | mínimo 1, máximo = stock (deshabilitado + texto "Quedan 3") |
| **Ticket / carrito** | Panel blanco: líneas agrupadas **por emprendimiento** (nombre en Fraunces itálica, subtotal); cada línea: producto, código, cant × precio, quitar. Pie: total grande + botón `.btn-rojo.btn-block` "Cobrar". | vacío ("Todavía no agregaste productos") |
| **Medio de pago** | `.pills` selección única. | |
| **Bottom sheet (mobile)** | Hoja blanca desde abajo, radio superior 18, manija 36×4 `--borde`, sombra suave. Uso: ticket en POS, confirmaciones. | |
| **Modal (desktop)** | Panel centrado máx. 480 px sobre velo `rgba(74,44,42,.4)`. Título Fraunces 24 px, acciones a la derecha. | |
| **Toast** | Pastilla cacao con texto crema, abajo al centro (sobre la tabbar en mobile), 3 s. | |
| **Estado vacío** | Ícono 40 px `--suave`, título Fraunces itálica 20 px, una línea de ayuda, acción opcional. | |
| **Selector de rol (demo)** | 3 tarjetas grandes en la portada de la maqueta: ícono, título Fraunces, una línea de quién lo usa, botón. Clases: `.portada` (contenedor centrado), `.roles` (grilla de 3 → 1 columna), `.rol-card`. Login: `.ingreso` + `.ingreso-form` dentro de `.portada`. | |
| **Enlace secundario** | `.link-sutil`: texto subrayado en `--suave` con alto mínimo 44 px. Uso: "¿Olvidaste tu contraseña?", "Cambiar de rol (demo)". | |

### 5.3 Layout de la Caja (POS)

Pensado para **celular o tablet Android en el mostrador**, uso con una mano y apuro.

* **Tablet / desktop:** dos columnas — izquierda el flujo (stepper + paso actual), derecha el ticket fijo (≈360 px).
* **Celular:** el flujo ocupa la pantalla; abajo una **barra fija** cacao con "N productos · $ total" y botón "Ver ticket" que abre el bottom sheet. Sin tabbar en la pantalla de venta (foco total); se sale con "Volver" en el header.
* Botones del flujo más grandes que el resto del sistema: min-height 52 px.
* El header de la caja muestra siempre el turno: "Turno de [Nombre] · desde 09:12".

## 6. Voz y textos (UI)

* Español rioplatense con voseo: "Cargá tu producto", "Elegí el emprendimiento".
* Cálido pero operativo; en la caja, cero adornos: verbos cortos ("Agregar", "Cobrar", "Cerrar turno").
* Dinero: `$ 12.500` (espacio después de `$`, punto de miles, sin decimales salvo que sean necesarios).
* Fechas: `12/03 · 14:35`; relativas cuando ayudan ("hoy", "ayer").
* El "♡" del ejemplo se puede usar solo en el saludo del panel ("Hola, Carla ♡"), nunca en la caja.

## 7. Accesibilidad (no negociable)

Contrastes verificados (WCAG 2.x):

| Par | Ratio | Uso permitido |
| --- | --- | --- |
| cacao / crema | 11.69 | todo |
| suave / crema | 6.07 | todo texto |
| frutilla / crema | 4.95 | texto normal y botones (AA) |
| crema / frutilla | 4.95 | texto de `.btn-rojo` |
| cacao / rosa | 8.04 | ítem activo |
| ok, warn, bad sobre su fondo | 6.18–6.65 | estados |
| borde / blanco | **1.36** | **solo decoración** — por eso inputs usan `--borde-campo` (3.71) |

* Targets táctiles ≥ 44 px (52 px en la caja).
* Foco visible: `outline:3px solid var(--frutilla); outline-offset:2px`.
* Navegación activa con `aria-current="page"`; toggles con `aria-pressed`; segmentos con `aria-selected`.
* Todo input con `<label>` (visible u oculto con `.visually-hidden`).
* Estados nunca solo por color: siempre texto.
* Respetar `prefers-reduced-motion` (sin animaciones si está activo).
