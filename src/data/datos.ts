// Datos de ejemplo de la maqueta (docs/maqueta.md §5). Todos ficticios.
// Centralizados acá: ninguna página inventa datos propios.

export type EstadoEmprendedor = 'activo' | 'inactivo';
export type MedioPago = 'Efectivo' | 'Transferencia' | 'Débito' | 'Crédito' | 'QR';
export type TipoMovimiento = 'Alta' | 'Ajuste +' | 'Ajuste −' | 'Venta' | 'Baja';

export interface Emprendedor {
  id: string; // slug del email: prefijo del SKU
  nombre: string;
  rubro: string;
  prefijo: string;
  responsable: string;
  email: string;
  whatsapp: string;
  estado: EstadoEmprendedor;
  alquiler: number;
  alquilerEstado: 'Pagado' | 'Pendiente';
}

export interface Producto {
  id: string;
  emprendedorId: string;
  nombre: string;
  codigo: string; // lo que tipea el emprendedor
  sku: string; // código interno: "<slug>-<PREFIJO><codigo>"
  precio: number;
  stock: number;
  minimo: number;
}

export interface Movimiento {
  id: string;
  productoId: string;
  tipo: TipoMovimiento;
  cantidad: number;
  motivo: string;
  usuario: string;
  fecha: string; // ISO local
}

export interface LineaTicket {
  productoId: string;
  cantidad: number;
  precio: number;
}

export interface Ticket {
  id: string;
  numero: string;
  fecha: string;
  vendedor: string;
  medio: MedioPago;
  lineas: LineaTicket[];
}

export const mesActual = '2026-12';
export const mesAnterior = '2026-11';
export const meses = [
  { id: mesActual, nombre: 'Diciembre 2026', abierto: true },
  { id: mesAnterior, nombre: 'Noviembre 2026', abierto: false },
];

// [id, nombre, rubro, prefijo, responsable, email, whatsapp, estado, alquiler, alquilerEstado]
const filasEmprendedores: [string, string, string, string, string, string, string, EstadoEmprendedor, number, 'Pagado' | 'Pendiente'][] = [
  ['telardelnorte', 'Telar del Norte', 'Tejidos', 'TDN', 'Malena Quiroga', 'malena@telardelnorte.com', '11 5555 0101', 'activo', 45000, 'Pagado'],
  ['ceramicayuyo', 'Cerámica Yuyo', 'Cerámica', 'CYU', 'Ana Belén Cáceres', 'ana@ceramicayuyo.com', '11 5555 0102', 'activo', 42000, 'Pagado'],
  ['dulcealgarrobo', 'Dulce Algarrobo', 'Alfajores y dulces', 'DAL', 'Julián Puca', 'julian@dulcealgarrobo.com', '11 5555 0103', 'activo', 38000, 'Pendiente'],
  ['aromascafayate', 'Aromas de Cafayate', 'Velas y sahumerios', 'ADC', 'Rocío Tolaba', 'rocio@aromascafayate.com', '11 5555 0104', 'activo', 35000, 'Pagado'],
  ['hilorojo', 'Hilo Rojo Accesorios', 'Bijouterie', 'HRA', 'Sofía Villagra', 'sofia@hilorojo.com', '11 5555 0105', 'activo', 40000, 'Pagado'],
  ['cuerocalchaqui', 'Cuero Calchaquí', 'Marroquinería', 'CCA', 'Diego Sumbay', 'diego@cuerocalchaqui.com', '11 5555 0106', 'inactivo', 50000, 'Pagado'],
];

export const emprendedores: Emprendedor[] = filasEmprendedores.map(
  ([id, nombre, rubro, prefijo, responsable, email, whatsapp, estado, alquiler, alquilerEstado]) => ({
    id, nombre, rubro, prefijo, responsable, email, whatsapp, estado, alquiler, alquilerEstado,
  }),
);

// [prefijo, nombre, código, precio, stock, stock mínimo]
const filasProductos: [string, string, string, number, number, number][] = [
  ['TDN', 'Ruanita de lana de oveja', '001', 32000, 6, 2],
  ['TDN', 'Manta de telar 1 plaza', '002', 48000, 2, 2],
  ['TDN', 'Bufanda de alpaca', '003', 18500, 0, 3],
  ['TDN', 'Camino de mesa rústico', '004', 12000, 9, 2],
  ['TDN', 'Gorro de lana merino', '005', 9500, 1, 2],
  ['TDN', 'Bolso de fique tejido', '006', 26000, 4, 1],
  ['TDN', 'Poncho andino corto', '007', 52000, 3, 1],
  ['TDN', 'Almohadón de telar', '008', 14500, 7, 2],

  ['CYU', 'Taza de gres esmaltada', '001', 9500, 12, 4],
  ['CYU', 'Jarra de cerámica blanca', '002', 16000, 3, 2],
  ['CYU', 'Plato playo artesanal', '003', 11000, 8, 3],
  ['CYU', 'Cuatro de gres para café', '004', 22000, 0, 2],
  ['CYU', 'Bowl de barro chico', '005', 8500, 1, 2],
  ['CYU', 'Set de dos tazas rústicas', '006', 17500, 5, 2],
  ['CYU', 'Florero de gres', '007', 24000, 2, 1],
  ['CYU', 'Azucarera con tapa', '008', 13500, 6, 2],

  ['DAL', 'Alfajores de dulce de leche x6', '001', 7800, 15, 5],
  ['DAL', 'Alfajores de algarroba x6', '002', 8200, 10, 5],
  ['DAL', 'Dulce de algarroba 350 g', '003', 5400, 4, 6],
  ['DAL', 'Pan de algarroba artesanal', '004', 4200, 0, 4],
  ['DAL', 'Bombones de miel x9', '005', 6800, 7, 3],
  ['DAL', 'Tableta de chocolate andino', '006', 3900, 20, 6],
  ['DAL', 'Alfajor gigante de maicena', '007', 3200, 1, 3],
  ['DAL', 'Caja regalo dulce', '008', 15500, 3, 2],

  ['ADC', 'Vela de soja lavanda', '001', 6500, 18, 5],
  ['ADC', 'Vela de soja cítrica', '002', 6500, 12, 5],
  ['ADC', 'Sahumerio de ruda x10', '003', 3200, 25, 8],
  ['ADC', 'Difusor de aromas cedro', '004', 9800, 4, 3],
  ['ADC', 'Vela de tres mechas', '005', 11500, 0, 2],
  ['ADC', 'Jabón artesanal de avena', '006', 3800, 9, 4],
  ['ADC', 'Set de velas mini', '007', 10500, 1, 2],
  ['ADC', 'Aceite esencial de menta', '008', 7200, 6, 3],

  ['HRA', 'Aros de plata con piedra', '001', 14500, 5, 2],
  ['HRA', 'Collar de hilo encerado', '002', 6800, 11, 4],
  ['HRA', 'Anillo de alpaca martillado', '003', 9200, 3, 2],
  ['HRA', 'Pulsera de chaquiras', '004', 5400, 14, 5],
  ['HRA', 'Dije de cuarzo', '005', 12500, 0, 2],
  ['HRA', 'Set de tres anillos', '006', 16800, 2, 2],
  ['HRA', 'Aros largos tejidos', '007', 8600, 6, 3],
  ['HRA', 'Tocado artesanal', '008', 19500, 1, 1],

  ['CCA', 'Billetera de cuero vacuno', '001', 22000, 7, 3],
  ['CCA', 'Cinturón trenzado', '002', 26500, 4, 2],
  ['CCA', 'Mochila de cuero', '003', 68000, 1, 2],
  ['CCA', 'Funda de anteojo', '004', 12500, 9, 3],
  ['CCA', 'Riñonera de cuero', '005', 34000, 0, 2],
  ['CCA', 'Cubre cama de retazos', '006', 41000, 3, 1],
  ['CCA', 'Morral chico', '007', 29500, 5, 2],
  ['CCA', 'Llavero de cuero', '008', 4500, 22, 8],
];

const porPrefijo = new Map(emprendedores.map((e) => [e.prefijo, e]));

export const productos: Producto[] = filasProductos.map(([prefijo, nombre, codigo, precio, stock, minimo]) => {
  const emp = porPrefijo.get(prefijo)!;
  return {
    id: `${prefijo}${codigo}`,
    emprendedorId: emp.id,
    nombre,
    codigo,
    sku: `${emp.id}-${prefijo}${codigo}`,
    precio,
    stock,
    minimo,
  };
});

const productoPorId = new Map(productos.map((p) => [p.id, p]));

/** Busca un producto por el código que tipea la caja ("TDN003") o por SKU completo. */
export const buscarProducto = (codigo: string) => {
  const limpio = codigo.trim().toUpperCase().replace(/\s/g, '');
  return productos.find((p) => p.id === limpio || p.sku.toUpperCase() === limpio);
};

// [código, tipo, cantidad, motivo, usuario, fecha]
const filasMovimientos: [string, TipoMovimiento, number, string, string, string][] = [
  ['TDN001', 'Alta', 8, 'Carga inicial', 'Malena Quiroga', '2026-11-18T10:05'],
  ['TDN001', 'Venta', 2, 'Ticket #1024', 'Lucía Sosa', '2026-12-01T11:20'],
  ['TDN002', 'Ajuste −', 1, 'Rotura', 'Malena Quiroga', '2026-12-02T09:40'],
  ['TDN003', 'Venta', 4, 'Tickets del mes', 'Martín Ávalos', '2026-12-02T17:15'],
  ['TDN005', 'Ajuste −', 2, 'Retiro', 'Malena Quiroga', '2026-12-03T12:30'],
  ['TDN008', 'Alta', 10, 'Carga inicial', 'Malena Quiroga', '2026-11-20T09:00'],
  ['CYU001', 'Alta', 15, 'Carga inicial', 'Ana Belén Cáceres', '2026-11-19T16:10'],
  ['CYU001', 'Venta', 3, 'Tickets del mes', 'Lucía Sosa', '2026-12-01T12:05'],
  ['CYU004', 'Venta', 2, 'Tickets del mes', 'Lucía Sosa', '2026-12-02T10:55'],
  ['CYU005', 'Ajuste −', 1, 'Rotura', 'Ana Belén Cáceres', '2026-12-03T15:25'],
  ['CYU007', 'Alta', 3, 'Reposición', 'Ana Belén Cáceres', '2026-12-04T09:15'],
  ['DAL001', 'Alta', 20, 'Carga inicial', 'Julián Puca', '2026-11-17T11:30'],
  ['DAL001', 'Venta', 5, 'Tickets del mes', 'Martín Ávalos', '2026-12-01T18:40'],
  ['DAL003', 'Ajuste −', 2, 'Corrección de conteo', 'Julián Puca', '2026-12-02T08:50'],
  ['DAL004', 'Venta', 4, 'Tickets del mes', 'Lucía Sosa', '2026-12-03T13:10'],
  ['DAL007', 'Baja', 2, 'Vencido', 'Julián Puca', '2026-12-04T10:20'],
  ['ADC001', 'Alta', 20, 'Carga inicial', 'Rocío Tolaba', '2026-11-21T10:00'],
  ['ADC001', 'Venta', 2, 'Tickets del mes', 'Lucía Sosa', '2026-12-02T16:05'],
  ['ADC003', 'Venta', 5, 'Tickets del mes', 'Martín Ávalos', '2026-12-03T11:45'],
  ['ADC005', 'Venta', 3, 'Tickets del mes', 'Lucía Sosa', '2026-12-04T12:35'],
  ['ADC007', 'Ajuste −', 1, 'Rotura', 'Rocío Tolaba', '2026-12-05T09:05'],
  ['HRA002', 'Alta', 15, 'Carga inicial', 'Sofía Villagra', '2026-11-20T15:20'],
  ['HRA002', 'Venta', 4, 'Tickets del mes', 'Lucía Sosa', '2026-12-01T17:30'],
  ['HRA005', 'Venta', 2, 'Tickets del mes', 'Martín Ávalos', '2026-12-02T14:15'],
  ['HRA006', 'Ajuste −', 1, 'Retiro', 'Sofía Villagra', '2026-12-04T09:55'],
  ['CCA001', 'Alta', 8, 'Carga inicial', 'Diego Sumbay', '2026-11-16T10:45'],
  ['CCA001', 'Venta', 1, 'Ticket #1021', 'Martín Ávalos', '2026-12-01T10:10'],
  ['CCA003', 'Ajuste −', 1, 'Rotura', 'Diego Sumbay', '2026-12-03T17:00'],
  ['CCA005', 'Venta', 3, 'Tickets del mes', 'Lucía Sosa', '2026-12-04T16:25'],
  ['CCA008', 'Ajuste +', 10, 'Reposición', 'Diego Sumbay', '2026-12-05T11:15'],
];

export const movimientos: Movimiento[] = filasMovimientos.map(([codigo, tipo, cantidad, motivo, usuario, fecha], i) => ({
  id: `mov-${i + 1}`,
  productoId: codigo,
  tipo,
  cantidad,
  motivo,
  usuario,
  fecha,
}));

// [numero, fecha, vendedor, medio, [[código, cantidad], ...]]
const filasTickets: [string, string, string, MedioPago, [string, number][]][] = [
  ['1081', '2026-12-01T10:10', 'Martín Ávalos', 'Efectivo', [['CCA001', 1], ['TDN005', 1]]],
  ['1082', '2026-12-01T11:20', 'Lucía Sosa', 'Transferencia', [['TDN001', 2]]],
  ['1083', '2026-12-01T12:05', 'Lucía Sosa', 'Débito', [['CYU001', 3], ['DAL001', 2]]],
  ['1084', '2026-12-01T17:30', 'Lucía Sosa', 'QR', [['HRA002', 4]]],
  ['1085', '2026-12-01T18:40', 'Martín Ávalos', 'Efectivo', [['DAL001', 3], ['ADC003', 1]]],
  ['1086', '2026-12-02T10:55', 'Lucía Sosa', 'Crédito', [['CYU004', 2], ['CYU001', 1]]],
  ['1087', '2026-12-02T11:35', 'Martín Ávalos', 'Efectivo', [['ADC001', 1], ['TDN004', 1], ['HRA004', 2]]],
  ['1088', '2026-12-02T14:15', 'Martín Ávalos', 'Transferencia', [['HRA005', 2], ['DAL005', 1]]],
  ['1089', '2026-12-02T16:05', 'Lucía Sosa', 'Débito', [['ADC001', 1], ['ADC006', 2]]],
  ['1090', '2026-12-02T17:15', 'Martín Ávalos', 'Efectivo', [['TDN003', 4]]],
  ['1091', '2026-12-03T10:20', 'Lucía Sosa', 'QR', [['CYU002', 1], ['TDN002', 1]]],
  ['1092', '2026-12-03T11:45', 'Martín Ávalos', 'Efectivo', [['ADC003', 5]]],
  ['1093', '2026-12-03T13:10', 'Lucía Sosa', 'Transferencia', [['DAL004', 4], ['DAL006', 2]]],
  ['1094', '2026-12-03T15:50', 'Martín Ávalos', 'Débito', [['HRA001', 1], ['HRA007', 2]]],
  ['1095', '2026-12-03T18:05', 'Lucía Sosa', 'Efectivo', [['TDN006', 1], ['CYU003', 2], ['DAL002', 1]]],
  ['1096', '2026-12-04T09:40', 'Martín Ávalos', 'Efectivo', [['CCA002', 1], ['CCA008', 3]]],
  ['1097', '2026-12-04T12:35', 'Lucía Sosa', 'QR', [['ADC005', 3], ['ADC002', 1]]],
  ['1098', '2026-12-04T16:25', 'Lucía Sosa', 'Crédito', [['CCA005', 3], ['TDN007', 1]]],
  ['1099', '2026-12-04T18:15', 'Martín Ávalos', 'Efectivo', [['DAL008', 1], ['HRA003', 1]]],
  ['1100', '2026-12-05T10:30', 'Lucía Sosa', 'Transferencia', [['CYU006', 2], ['ADC004', 1], ['TDN008', 2]]],
];

export const tickets: Ticket[] = filasTickets.map(([numero, fecha, vendedor, medio, lineas]) => ({
  id: `tk-${numero}`,
  numero,
  fecha,
  vendedor,
  medio,
  lineas: lineas.map(([codigo, cantidad]) => ({
    productoId: codigo,
    cantidad,
    precio: productoPorId.get(codigo)!.precio,
  })),
}));

// ---------- Consultas ----------

export const pesos = (n: number) => `$ ${n.toLocaleString('es-AR')}`;

export const fechaCorta = (iso: string) => {
  const [dia, hora] = iso.split('T');
  const [, mes, d] = dia.split('-');
  return `${Number(d)}/${mes} · ${hora}`;
};

export const producto = (id: string) => productoPorId.get(id)!;
export const emprendedorDe = (p: Producto) => emprendedores.find((e) => e.id === p.emprendedorId)!;
export const productosDe = (emprendedorId: string) => productos.filter((p) => p.emprendedorId === emprendedorId);
export const movimientosDe = (ids: string[]) => movimientos.filter((m) => ids.includes(m.productoId));

export type NivelStock = { clase: 'ok' | 'warn' | 'bad' | 'neutro'; texto: string };

export const nivelStock = (p: Producto): NivelStock => {
  if (p.stock === 0) return { clase: 'bad', texto: 'Agotado' };
  if (p.stock === 1) return { clase: 'neutro', texto: 'Pieza única' };
  if (p.stock <= p.minimo) return { clase: 'warn', texto: 'Stock bajo' };
  return { clase: 'ok', texto: 'En stock' };
};

export const totalTicket = (t: Ticket) => t.lineas.reduce((suma, l) => suma + l.cantidad * l.precio, 0);

export const monedaMes = (iso: string) => iso.slice(0, 7);

export const ticketsDelMes = (mes: string) => tickets.filter((t) => monedaMes(t.fecha) === mes);

/** Líneas del ticket agrupadas por emprendimiento, como se cobran en el mostrador. */
export const ticketPorEmprendimiento = (t: Ticket) =>
  emprendedores
    .map((emp) => {
      const lineas = t.lineas.filter((l) => producto(l.productoId).emprendedorId === emp.id);
      return { emprendedor: emp, lineas, subtotal: lineas.reduce((s, l) => s + l.cantidad * l.precio, 0) };
    })
    .filter((grupo) => grupo.lineas.length > 0);

export interface MetricasEmprendedor {
  activos: number;
  stockBajo: number;
  unidadesVendidas: number;
  totalVendido: number;
}

export const metricasEmprendedor = (emprendedorId: string, mes = mesActual): MetricasEmprendedor => {
  const propios = productosDe(emprendedorId);
  const ids = propios.map((p) => p.id);
  const ventas = ticketsDelMes(mes).flatMap((t) => t.lineas.filter((l) => ids.includes(l.productoId)));
  return {
    activos: propios.length,
    stockBajo: propios.filter((p) => nivelStock(p).clase !== 'ok' && nivelStock(p).clase !== 'neutro').length,
    unidadesVendidas: ventas.reduce((s, l) => s + l.cantidad, 0),
    totalVendido: ventas.reduce((s, l) => s + l.cantidad * l.precio, 0),
  };
};

export const ventasDelMes = (mes = mesActual) => {
  const lista = ticketsDelMes(mes);
  return {
    total: lista.reduce((s, t) => s + totalTicket(t), 0),
    tickets: lista.length,
    emprendedoresActivos: emprendedores.filter((e) => e.estado === 'activo').length,
    stockBajo: productos.filter((p) => nivelStock(p).clase === 'warn' || nivelStock(p).clase === 'bad').length,
  };
};

/** Ranking de ventas del mes por emprendimiento (barras del panel). */
export const ventasPorEmprendedor = (mes = mesActual) =>
  emprendedores
    .map((emp) => ({ emprendedor: emp, total: metricasEmprendedor(emp.id, mes).totalVendido }))
    .sort((a, b) => b.total - a.total);

/** Liquidación cerrada del mes anterior (dato fijo, no se calcula). */
export const liquidacionCerrada = [
  { emprendedorId: 'telardelnorte', unidades: 34, total: 762000, estado: 'Pagado' },
  { emprendedorId: 'ceramicayuyo', unidades: 41, total: 528500, estado: 'Pagado' },
  { emprendedorId: 'dulcealgarrobo', unidades: 88, total: 496300, estado: 'Pagado' },
  { emprendedorId: 'aromascafayate', unidades: 52, total: 384900, estado: 'Pagado' },
  { emprendedorId: 'hilorojo', unidades: 27, total: 342600, estado: 'Pendiente' },
  { emprendedorId: 'cuerocalchaqui', unidades: 18, total: 611400, estado: 'Pagado' },
] as const;

export interface Turno {
  id: string;
  vendedor: string;
  apertura: string;
  cierre: string;
  tickets: number;
  total: number;
  estado: 'Abierto' | 'Cerrado';
}

export const turnos: Turno[] = [
  { id: 'tu-1', vendedor: 'Lucía Sosa', apertura: '2026-12-05T09:12', cierre: '', tickets: 3, total: 129800, estado: 'Abierto' },
  { id: 'tu-2', vendedor: 'Martín Ávalos', apertura: '2026-12-04T09:05', cierre: '2026-12-04T19:40', tickets: 4, total: 214600, estado: 'Cerrado' },
  { id: 'tu-3', vendedor: 'Lucía Sosa', apertura: '2026-12-03T09:30', cierre: '2026-12-03T19:15', tickets: 5, total: 268400, estado: 'Cerrado' },
  { id: 'tu-4', vendedor: 'Martín Ávalos', apertura: '2026-12-02T09:10', cierre: '2026-12-02T18:50', tickets: 4, total: 192700, estado: 'Cerrado' },
];

/** Últimas ventas del mes que incluyen productos de un emprendimiento. */
export const ultimasVentasDe = (emprendedorId: string, limite = 4) => {
  const ids = productosDe(emprendedorId).map((p) => p.id);
  return [...tickets]
    .reverse()
    .flatMap((t) =>
      t.lineas
        .filter((l) => ids.includes(l.productoId))
        .map((l) => ({ ticket: t, linea: l, producto: producto(l.productoId) })),
    )
    .slice(0, limite);
};
