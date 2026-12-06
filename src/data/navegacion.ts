import type { IconoNombre } from '../components/iconos';
import type { RolId } from './roles';

export interface ItemNav {
  label: string;
  href: string;
  icono: IconoNombre;
  /** Aparece en la tabbar inferior de mobile. */
  barra?: boolean;
}

// Navegación por rol (docs/maqueta.md §3).
export const navegacion: Record<RolId, { subtitulo: string; items: ItemNav[] }> = {
  emprendedor: {
    subtitulo: 'Portal emprendedor',
    items: [
      { label: 'Panel', href: '/emprendedor', icono: 'panel', barra: true },
      { label: 'Productos', href: '/emprendedor/productos', icono: 'productos', barra: true },
      { label: 'Movimientos', href: '/emprendedor/movimientos', icono: 'movimientos', barra: true },
      { label: 'Ventas', href: '/emprendedor/ventas', icono: 'ventas', barra: true },
      { label: 'Avisos', href: '/emprendedor/avisos', icono: 'avisos' },
    ],
  },
  caja: {
    subtitulo: 'Caja',
    items: [
      { label: 'Caja', href: '/caja', icono: 'caja', barra: true },
      { label: 'Mi turno', href: '/caja/turno', icono: 'turno', barra: true },
    ],
  },
  admin: {
    subtitulo: 'Administración',
    items: [
      { label: 'Panel', href: '/admin', icono: 'panel', barra: true },
      { label: 'Emprendedores', href: '/admin/emprendedores', icono: 'usuarios', barra: true },
      { label: 'Ventas', href: '/admin/ventas', icono: 'ventas', barra: true },
      { label: 'Auditoría', href: '/admin/auditoria', icono: 'auditoria', barra: true },
      { label: 'Liquidaciones', href: '/admin/liquidaciones', icono: 'liquidaciones', barra: true },
      { label: 'Turnos', href: '/admin/turnos', icono: 'turno' },
    ],
  },
};
