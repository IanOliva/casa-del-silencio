import { useSyncExternalStore } from "react";

const CONSULTA = "(prefers-reduced-motion: reduce)";

const suscribirse = (avisar) => {
  const media = globalThis.matchMedia?.(CONSULTA);
  media?.addEventListener("change", avisar);
  return () => media?.removeEventListener("change", avisar);
};

const leer = () => globalThis.matchMedia?.(CONSULTA).matches ?? false;

// Indica si la persona pidio menos animaciones en su sistema operativo.
export function usePrefersReducedMotion() {
  return useSyncExternalStore(suscribirse, leer, () => false);
}
