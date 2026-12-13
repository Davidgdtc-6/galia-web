/**
 * Bloqueo de scroll compartido.
 * Varias ventanas pueden estar abiertas a la vez (por ejemplo, la carta
 * completa y el detalle de un producto). El contador evita que cerrar la
 * ventana interna reactive el scroll de la página.
 */

let openLocks = 0;
let previousOverflow = "";

export function lockBodyScroll() {
  if (openLocks === 0) {
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }

  openLocks += 1;
  let released = false;

  return () => {
    if (released) return;
    released = true;
    openLocks = Math.max(0, openLocks - 1);

    if (openLocks === 0) {
      document.body.style.overflow = previousOverflow;
    }
  };
}
