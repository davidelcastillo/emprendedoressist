// Los tres puntos de vista de la maqueta (docs/maqueta.md §2).
export const roles = [
  {
    id: 'emprendedor',
    nombre: 'Emprendedor',
    subtitulo: 'Portal emprendedor',
    descripcion: 'Cargás tus productos y ves lo que vendiste en el local.',
    href: '/ingresar?rol=emprendedor',
  },
  {
    id: 'caja',
    nombre: 'Caja',
    subtitulo: 'Caja',
    descripcion: 'Vendés en el mostrador, con varias marcas en un mismo ticket.',
    href: '/ingresar?rol=caja',
  },
  {
    id: 'admin',
    nombre: 'Administración',
    subtitulo: 'Administración',
    descripcion: 'Seguís las ventas del mes y liquidás a cada emprendedor.',
    href: '/ingresar?rol=admin',
  },
] as const;

export type RolId = (typeof roles)[number]['id'];
