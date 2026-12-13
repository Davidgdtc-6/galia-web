/**
 * Devuelve la ruta pública de un recurso de /public respetando el `base`
 * configurado en Vite. En local sirve `/images/...`; en GitHub Pages,
 * `/galia-web/images/...`.
 */
const base = import.meta.env.BASE_URL || "/";

export function asset(pathname) {
  const clean = pathname.startsWith("/") ? pathname.slice(1) : pathname;
  return `${base}${clean}`;
}
