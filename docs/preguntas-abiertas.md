# Preguntas abiertas y supuestos

Dudas de negocio/diseño detectadas al leer la propuesta. Mientras no haya respuesta, la maqueta usa el **supuesto** indicado. Al responder: anotar la decisión, fecha, y actualizar `docs/maqueta.md`.

| # | Pregunta | Por qué importa | Supuesto vigente | Estado |
| --- | --- | --- | --- | --- |
| P1 | ¿La maqueta es para un local puntual o genérica para varios locales? | Define logo, nombre y textos en todas las pantallas | — | **Resuelta (2026-12-05):** sin marca, para mostrar en varios locales. Nombre de ejemplo "Tu Local" en un solo archivo de datos. |
| P2 | ¿Cada local podrá ver la demo con sus propios colores, o alcanza con cambiar nombre/logo? | Si cambian colores, hay que diseñar un tema intercambiable | Paleta fija del ejemplo; solo cambian nombre e isotipo | Abierta |
| P3 | ¿Quién define el **precio** de venta? La propuesta lista Nombre, Código, Descripción y Cantidad, pero no precio; y en caja dice "asignación de precios". | Alta de producto, caja y liquidación | El emprendedor carga el precio; la caja lo ve precargado y puede modificarlo con aviso | Abierta |
| P4 | ¿Cómo gana el local? ¿Comisión % por venta, % distinto por emprendedor, alquiler fijo, mixto? | Sin esto no hay pantalla de liquidación creíble | — | **Resuelta (2026-12-05):** por alquiler, no por porcentaje de venta. |
| P4b | ¿El alquiler se descuenta de lo vendido al liquidar, o se cobra aparte y se le entrega el 100% de las ventas? | Define qué muestra la liquidación | — | **Resuelta (2026-12-05):** se cobra aparte; la liquidación entrega el 100% de lo vendido. Supuesto derivado: el sistema solo muestra el estado del alquiler (Pagado/Pendiente), sin registrar pagos. |
| P4c | ¿El alquiler es igual para todos o depende del emprendedor (espacio, góndola, antigüedad)? | Campo en el alta de emprendedor | Monto fijo mensual propio de cada emprendedor | Abierta |
| P5 | ¿Qué es un **Combo**? ¿Varios productos de un mismo emprendedor, o de varios? ¿Precio fijo? ¿Cómo se reparte entre marcas? | Paso 2 de la venta y liquidación | Combo = productos de **un** emprendimiento con precio promocional total | Abierta |
| P6 | ¿Qué medios de pago se aceptan? ¿Cambia la liquidación según el medio (recargos, comisiones de tarjeta)? | Cobro y cierre de turno | Efectivo, Transferencia, Débito, Crédito, QR; sin recargos | Abierta |
| P7 | ¿Los productos llevan **foto**? | Tablas, tarjetas y búsqueda en caja | Sí, una foto opcional | Abierta |
| P8 | ¿El emprendedor ve sus ventas y su liquidación, o solo stock? | Pantalla "Mis ventas" | Sí, ve ventas y liquidación (refuerza la transparencia de la propuesta) | Abierta |
| P9 | ¿Hay devoluciones/cambios? | Afecta stock, caja y liquidación | Fuera de la maqueta | Abierta |
| P10 | Turno: ¿se registra caja inicial y arqueo al cerrar? | Pantallas de turno | No; solo apertura/cierre y resumen | Abierta |
| P11 | ¿Quién da de alta a los emprendedores: la administración, o se autoregistran? | Flujo de alta | Los da de alta la administración; el emprendedor recibe un email | Abierta |
| P12 | ¿Mostramos un adelanto del E-commerce (Fase 2) en la demo? Hay HTMLs de tienda en `html ejemplo estilo/web/`. | Puede ayudar a vender la visión | No se incluye | Abierta |
| P13 | ¿Una sola sucursal? (la propuesta menciona futuras sucursales) | Filtros y selector de sucursal | Una sola sucursal, sin selector | Abierta |
