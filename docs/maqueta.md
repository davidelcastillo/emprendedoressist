# Maqueta visual — Pantallas, roles y flujos

Especificación para quien programe la maqueta. Es **solo visual**: navegación real entre páginas, interacciones simuladas con JS mínimo, datos ficticios. Lo marcado **[supuesto]** depende de `docs/preguntas-abiertas.md`.

## 1. Objetivo

Que un potencial cliente recorra en 5 minutos los tres puntos de vista del sistema (emprendedor, caja, administración) y entienda el valor: cada emprendedor controla su stock, la caja vende rápido varias marcas en un ticket, y el local liquida a fin de mes sin planillas.

**Sin marca:** el nombre del local sale de un único archivo de datos (`marca`: nombre "Tu Local", inicial para el isotipo). En los textos de esta spec, `[Local]` significa ese valor; nunca se escribe a mano.

**Fuera de alcance:** E-commerce (Fase 2), login real, guardado de datos, impresión de tickets, notificaciones reales.

## 2. Roles

| Rol | Quién | Dispositivo principal | Ve |
| --- | --- | --- | --- |
| **Emprendedor** | Dueño de una marca que vende en el local | Celular | Solo sus productos, movimientos y ventas |
| **Vendedor (Caja)** | Personal del local en el mostrador | Celular/tablet Android | Caja y su turno |
| **Administración** | Dueña/encargada del local | Desktop y celular | Todo: emprendedores, ventas, turnos, auditoría, liquidaciones |

## 3. Mapa de pantallas

```
/                         Portada demo: selector de rol (3 tarjetas)
/ingresar                 Login único (visual; el botón entra según el rol elegido)

/emprendedor              Mi panel
/emprendedor/productos    Mis productos (tabla desktop / tarjetas mobile)
/emprendedor/productos/nuevo   Alta / edición de producto
/emprendedor/movimientos  Historial de stock (auditoría propia)
/emprendedor/ventas       Mis ventas y liquidación del mes   [supuesto: el emprendedor ve su liquidación]
/emprendedor/avisos       Preferencias de alertas (email / WhatsApp)

/caja                     Abrir turno
/caja/venta               Venta guiada (stepper + ticket)
/caja/cobrado             Venta registrada (resumen)
/caja/turno               Mi turno: ventas del turno + cerrar turno

/admin                    Panel general
/admin/emprendedores      Listado + alta de emprendedor (modal)
/admin/emprendedores/[id] Ficha: productos, stock, movimientos, ventas (1 ejemplo estático)
/admin/ventas             Historial de tickets con filtros
/admin/turnos             Sesiones por vendedor
/admin/auditoria          Movimientos de stock de todos
/admin/liquidaciones      Liquidación mensual por emprendedor
```

Navegación por rol (sidebar desktop / tabbar mobile):

| Emprendedor | Caja | Administración |
| --- | --- | --- |
| Panel · Productos · Movimientos · Ventas · (Avisos en menú de usuario) | Sin tabbar en venta; header con Turno y "Mi turno" | Panel · Emprendedores · Ventas · Auditoría · Liquidaciones · (Turnos solo en sidebar y, en mobile, desde el acceso del header) |

FAB mobile: Emprendedor → "Nuevo producto". Administración → ninguno (o "Nuevo emprendedor" en su listado).

En toda vista, un link discreto "Cambiar de rol (demo)" vuelve a `/`.

## 4. Pantallas

### 4.0 Portada demo `/`
Marca genérica del local grande, una línea: "Un solo local, muchas marcas, cero planillas." Tres tarjetas de rol (STYLE §5.2). Pie: chip "Maqueta · datos de ejemplo".

### 4.1 Login `/ingresar`
Centrado sobre crema: marca, email, contraseña, "Ingresar" (`.btn-primary.btn-block`), "¿Olvidaste tu contraseña?". No valida nada.

### 4.2 Emprendedor

**Mi panel** — Saludo "Hola, [Nombre] ♡" + nombre del emprendimiento. KPIs: Productos activos · Stock bajo (rojo si >0) · Vendidos este mes · A cobrar este mes [supuesto]. Paneles: "Necesitan reposición" (lista con nivel de stock y botón "Sumar stock"), "Últimas ventas en el local" (producto, cant, fecha).

**Mis productos** — Buscador + chips de filtro (Todos · En stock · Stock bajo · Agotados). Tabla: miniatura [supuesto: con foto] · Nombre · Tu código · Precio [supuesto] · Stock · Estado · acciones (editar, ajustar stock). Mobile: tarjetas. Estado vacío: "Todavía no cargaste productos" + "Cargar el primero".

**Alta / edición de producto** — `.form-layout`:
- Lado: foto (drop) [supuesto], vista del **Código SKU** (STYLE §5.2) que se completa al tipear.
- Principal: Nombre · Tu código · Descripción · Cantidad · Precio de venta [supuesto] · Avisarme cuando queden (stock mínimo, default 1) [supuesto].
- Simular el estado "código duplicado" si se escribe `TDN001`.
- Acciones: Cancelar · Guardar producto.

**Ajustar stock** (modal / bottom sheet) — Producto, stock actual, `−/+` o número, **motivo obligatorio** (pills: Reposición · Rotura · Retiro · Corrección · Otro + texto). Mensaje: "Este cambio queda registrado en el historial."

**Movimientos** — Filtros: producto, tipo, rango de fechas. Lista de filas de movimiento (STYLE §5.2). Mensaje superior: "Acá ves cada cambio de stock: quién, cuándo y por qué. [Local] ve lo mismo."

**Mis ventas** — Selector de mes. KPIs: Unidades vendidas · Total vendido · A cobrar (= total vendido; el alquiler **no** se descuenta) · Alquiler del mes con estado (`.estado.ok` "Pagado" / `.estado.warn` "Pendiente") [supuesto: el sistema muestra el estado del alquiler]. Tabla por día/ticket (sin datos del cliente final). Botón "Descargar resumen" (visual).

**Avisos** — Toggles: Email / WhatsApp; campos de destino; checks: Stock bajo · Agotado · Resumen mensual. Vista previa de un mensaje de WhatsApp.

### 4.3 Caja

**Abrir turno `/caja`** — "Hola, [Vendedor]". Fecha/hora. Botón grande "Abrir turno" [supuesto: sin monto de caja inicial]. Si hay turno abierto: "Seguir vendiendo". El header del layout muestra siempre "Turno de [Nombre] · desde 09:12" (STYLE §5.3), incluso en este estado inicial.

**Venta guiada `/caja/venta`** (layout STYLE §5.3). Los 4 pasos de la propuesta:
1. **Emprendimiento:** selector con buscador y "últimos usados".
2. **Tipo:** dos tarjetas grandes — "Producto" / "Combo" [supuesto: combo = varios productos a precio promocional; ver preguntas].
3. **Código:** input grande con teclado alfanumérico; al coincidir muestra la tarjeta del producto (nombre, stock disponible). Estado "No encontramos ese código en [Emprendimiento]".
4. **Cantidad y precio:** selector cantidad, precio precargado [supuesto: editable con aviso "Precio modificado"], "Agregar al ticket".
Después de agregar: toast "Agregado" y vuelve al paso 1 (el ticket acumula). El ticket agrupa por emprendimiento. "Cobrar" abre selección de **medio de pago** [supuesto: Efectivo · Transferencia · Débito · Crédito · QR] y confirma.

**Venta registrada `/caja/cobrado`** — Check grande, total, medio de pago, detalle por emprendimiento, "Nueva venta" (primario) y "Ver turno".

**Mi turno `/caja/turno`** — Inicio, cantidad de ventas, total por medio de pago, lista de tickets. "Cerrar turno" → modal de confirmación con resumen.

### 4.4 Administración

**Panel** — "Hola, [Nombre] ♡ · Así viene [Local] este mes". KPIs: Ventas del mes · Tickets · Emprendedores activos · Productos con stock bajo (rojo). Paneles: "Ventas por emprendimiento" (barras `.pista`, top 5), "Turnos de hoy" (vendedor, estado abierto/cerrado), "Ajustes manuales recientes" (filas de movimiento, warn), "Últimos tickets".

**Emprendedores** — Buscador, filtros (Activos / Inactivos). Tabla: nombre · rubro · contacto · productos · stock bajo · estado. "Nuevo emprendedor" → modal: nombre del emprendimiento, responsable, email (login), WhatsApp, prefijo de códigos (ej. TDN) [supuesto], alquiler mensual ($) [supuesto: monto fijo propio de cada emprendedor]. Mensaje: "Le llega un email para crear su contraseña."

**Ficha de emprendedor** — Encabezado con datos + estado; tabs: Productos · Movimientos · Ventas.

**Ventas** — Filtros: fecha, vendedor, emprendimiento, medio de pago. Tabla de tickets: número · fecha/hora · vendedor · marcas (chips) · total · medio. Click → detalle (modal) con líneas por emprendimiento.

**Turnos** — Tabla: vendedor · apertura · cierre · tickets · total · estado.

**Auditoría** — Igual que Movimientos del emprendedor, con columna Emprendimiento y filtro por usuario. Resaltar ajustes manuales (warn).

**Liquidaciones** — Selector de mes, estado del período (Abierto / Cerrado). Tabla por emprendimiento: unidades · total vendido = a pagar · estado de la liquidación (Pendiente / Pagado). El alquiler se cobra **aparte** y no se descuenta: se muestra como columna informativa "Alquiler del mes" con su propio estado (Pagado / Pendiente) [supuesto], nunca restado del total. Total general al pie. Acciones visuales: "Exportar" y "Marcar como pagado".

## 5. Datos de ejemplo

Centralizados (ej. `src/data/*.json` o `.ts`). Ficticios, con sabor local (Salta). Montos en ARS.

| Emprendimiento | Rubro | Prefijo | SKU de ejemplo |
| --- | --- | --- | --- |
| Telar del Norte | Tejidos | TDN | `telardelnorte-TDN001` |
| Cerámica Yuyo | Cerámica | CYU | `ceramicayuyo-CYU004` |
| Dulce Algarrobo | Alfajores y dulces | DAL | `dulcealgarrobo-DAL012` |
| Aromas de Cafayate | Velas y sahumerios | ADC | `aromascafayate-ADC007` |
| Hilo Rojo Accesorios | Bijouterie | HRA | `hilorojo-HRA021` |
| Cuero Calchaquí | Marroquinería | CCA | `cuerocalchaqui-CCA003` |

Mínimos: 6 emprendedores, ~8 productos cada uno (incluyendo agotados, stock bajo y piezas únicas), 2 vendedores (Lucía, Martín), 1 administradora (Carla), ~20 tickets del mes (varios multi-marca), ~30 movimientos, 1 liquidación del mes anterior cerrada y la del mes actual abierta. Alquileres de ejemplo entre $ 35.000 y $ 60.000 por mes; incluir al menos 1 emprendedor con el alquiler del mes "Pendiente".

## 6. Estructura sugerida (Astro)

Sugerencia; la decide quien programe.

```
src/
  styles/tokens.css, base.css, components.css   ← portados de html ejemplo estilo/sistema
  layouts/
    AppLayout.astro      ← sidebar + mob-head + tabbar + FAB; props: rol, sección, título
    CajaLayout.astro     ← header de turno, sin tabbar
    PlainLayout.astro    ← portada y login
  components/            ← solo los que se repiten (Kpi, Estado, Ticket, FilaMovimiento, Stepper…)
  data/                  ← datos de ejemplo (marca, roles, sesión, navegación, datos del local)
  pages/                 ← rutas de §3
```

JS mínimo: vive en un bloque `<script>` de la página que lo necesita (stepper de la venta, bottom sheet, modal de ajuste, toasts). No hay carpeta `scripts/` ni estado compartido entre páginas. `src/pages/favicon.ico.ts` genera el isotipo genérico para que el navegador no pida un favicon inexistente.

Rutas dinámicas (`[id]`) se resuelven con 1 ejemplo estático; no hace falta generar todas.

## 7. Recorrido de demo sugerido (para presentar al cliente)

1. Portada → **Emprendedor**: panel con alerta de stock bajo → cargar producto (ver cómo se genera el código) → ajustar stock con motivo → ver que aparece en Movimientos.
2. **Caja**: abrir turno → vender 2 productos de 2 marcas distintas en un ticket → cobrar.
3. **Administración**: ver el ticket en Ventas, el ajuste en Auditoría y la Liquidación del mes.
