import type { RolId } from './roles';

// Usuario ficticio que "entra" en cada rol de la demo (docs/maqueta.md §5).
export const sesion: Record<RolId, { nombre: string; detalle: string }> = {
  emprendedor: { nombre: 'Malena Quiroga', detalle: 'Telar del Norte' },
  caja: { nombre: 'Lucía Sosa', detalle: 'Turno desde 09:12' },
  admin: { nombre: 'Carla Mamaní', detalle: 'Administración' },
};

export const inicial = (nombre: string) => nombre.charAt(0).toUpperCase();
