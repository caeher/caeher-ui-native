import type { PressableProps } from "react-native";

const TOUCH_TARGET = 44;

function hitSlopToMinTouch(
  visualWidth: number,
  visualHeight: number,
): NonNullable<PressableProps["hitSlop"]> {
  return {
    top: Math.max(0, (TOUCH_TARGET - visualHeight) / 2),
    bottom: Math.max(0, (TOUCH_TARGET - visualHeight) / 2),
    left: Math.max(0, (TOUCH_TARGET - visualWidth) / 2),
    right: Math.max(0, (TOUCH_TARGET - visualWidth) / 2),
  };
}

export { TOUCH_TARGET, hitSlopToMinTouch };