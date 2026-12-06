// Isotipo genérico de la maqueta (círculo rosa con aro cacao, STYLE §5.2) como favicon,
// para que el navegador no registre un 404 al pedir /favicon.ico.
import type { APIRoute } from 'astro';

const LADO = 16;
const ROSA = [242, 196, 204];
const CACAO = [74, 44, 42];
const CREMA = [255, 246, 240];

const pixeles = Buffer.alloc(LADO * LADO * 4);
for (let y = 0; y < LADO; y++) {
  for (let x = 0; x < LADO; x++) {
    const dx = x - (LADO - 1) / 2;
    const dy = y - (LADO - 1) / 2;
    const d = Math.sqrt(dx * dx + dy * dy);
    const [r, g, b] = d > 7.2 ? CREMA : d > 6.2 ? CACAO : ROSA;
    // El BMP del .ico va de abajo hacia arriba y en BGRA.
    const i = ((LADO - 1 - y) * LADO + x) * 4;
    pixeles[i] = b;
    pixeles[i + 1] = g;
    pixeles[i + 2] = r;
    pixeles[i + 3] = 255;
  }
}

const cabecera = Buffer.alloc(6 + 16);
cabecera.writeUInt16LE(0, 0); // reservado
cabecera.writeUInt16LE(1, 2); // tipo: ícono
cabecera.writeUInt16LE(1, 4); // cantidad de imágenes
cabecera.writeUInt8(LADO, 6); // ancho
cabecera.writeUInt8(LADO, 7); // alto
cabecera.writeUInt16LE(1, 10); // planos
cabecera.writeUInt16LE(32, 12); // bits por píxel
cabecera.writeUInt32LE(40 + pixeles.length + LADO * 4, 14); // tamaño de la imagen
cabecera.writeUInt32LE(cabecera.length, 18); // offset de la imagen

const bitmap = Buffer.alloc(40 + pixeles.length + LADO * 4); // + máscara AND vacía
bitmap.writeUInt32LE(40, 0); // tamaño del BITMAPINFOHEADER
bitmap.writeInt32LE(LADO, 4);
bitmap.writeInt32LE(LADO * 2, 8); // alto duplicado: píxeles + máscara
bitmap.writeUInt16LE(1, 12);
bitmap.writeUInt16LE(32, 14);
pixeles.copy(bitmap, 40);

const icono = Buffer.concat([cabecera, bitmap]);

export const GET: APIRoute = () =>
  new Response(new Uint8Array(icono), { headers: { 'Content-Type': 'image/x-icon' } });
