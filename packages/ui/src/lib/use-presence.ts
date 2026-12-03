import { useEffect, useState } from "react";

/**
 * Mantiene montado un elemento hasta que termina su animación de salida.
 * Devuelve `true` mientras deba seguir en el árbol.
 */
export function usePresence(present: boolean, exitMs = 200): boolean {
  const [mounted, setMounted] = useState(present);

  useEffect(() => {
    if (present) {
      // Mantén montado tras una nueva entrada para permitir salida animada.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMounted(true);
      return;
    }
    if (exitMs === 0) {
      setMounted(false);
      return;
    }
    const t = setTimeout(() => setMounted(false), exitMs);
    return () => clearTimeout(t);
  }, [present, exitMs]);

  return present || mounted;
}