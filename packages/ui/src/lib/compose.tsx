import { Slot } from "@rn-primitives/slot";
import type { ElementType } from "react";

/**
 * Composición tipo asChild (web: radix `Slot` en button.tsx): con `asChild`, fusiona
 * props/className en el hijo único vía `@rn-primitives/slot`; si no, usa el
 * componente por defecto del primitivo (`Pressable`, `View`, etc.).
 */
export function composeAsChild<T extends ElementType>(
  asChild: boolean | undefined,
  defaultComponent: T,
): T | typeof Slot {
  return asChild ? Slot : defaultComponent;
}

export { Slot };