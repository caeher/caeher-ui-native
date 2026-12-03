import { useState, type ComponentProps } from "react";
import { Pressable } from "react-native";

import { hitSlopToMinTouch } from "../lib/touch-target";
import { useControllableState } from "../lib/use-controllable-state";
import { cn } from "../lib/utils";
import { cva, type VariantProps } from "../lib/variants";

const TOGGLE_HEIGHT: Record<NonNullable<VariantProps<typeof toggleVariants>["size"]>, number> = {
  default: 36,
  sm: 32,
  lg: 40,
};

const toggleVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-transparent text-sm font-medium whitespace-nowrap transition-[color,background-color,border-color] outline-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: "border-input bg-transparent",
      },
      size: {
        default: "h-9 min-w-9 px-2",
        sm: "h-8 min-w-8 px-1.5",
        lg: "h-10 min-w-10 px-2.5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type ToggleProps = Omit<ComponentProps<typeof Pressable>, "children" | "className"> &
  VariantProps<typeof toggleVariants> & {
    className?: string;
    pressed?: boolean;
    defaultPressed?: boolean;
    onPressedChange?: (pressed: boolean) => void;
    disabled?: boolean;
    "aria-invalid"?: boolean;
    children?: ComponentProps<typeof Pressable>["children"];
  };

function Toggle({
  className,
  variant = "default",
  size = "default",
  pressed,
  defaultPressed = false,
  onPressedChange,
  disabled,
  "aria-invalid": ariaInvalid,
  accessibilityState,
  onFocus,
  onBlur,
  onPressIn,
  onPressOut,
  onPress,
  children,
  ...props
}: ToggleProps) {
  const [focused, setFocused] = useState(false);
  const [isPressed, setIsPressed] = useControllableState({
    prop: pressed,
    defaultProp: defaultPressed,
    onChange: onPressedChange,
  });
  const [touchPressed, setTouchPressed] = useState(false);

  const resolvedSize = size ?? "default";
  const minVisual = TOGGLE_HEIGHT[resolvedSize];
  const needsHitSlop = resolvedSize === "default" || resolvedSize === "sm";

  return (
    <Pressable
      data-slot="toggle"
      accessibilityRole="button"
      accessibilityState={{
        ...accessibilityState,
        selected: !!isPressed,
        disabled: !!disabled,
      }}
      disabled={disabled}
      hitSlop={
        needsHitSlop ? hitSlopToMinTouch(minVisual, minVisual) : undefined
      }
      className={cn(
        toggleVariants({ variant, size }),
        ariaInvalid && "border-destructive",
        isPressed && "bg-accent text-accent-foreground",
        touchPressed && !isPressed && "bg-muted",
        focused && "border-ring",
        className,
      )}
      onFocus={(event) => {
        setFocused(true);
        onFocus?.(event);
      }}
      onBlur={(event) => {
        setFocused(false);
        onBlur?.(event);
      }}
      onPressIn={(event) => {
        setTouchPressed(true);
        onPressIn?.(event);
      }}
      onPressOut={(event) => {
        setTouchPressed(false);
        onPressOut?.(event);
      }}
      onPress={(event) => {
        if (disabled) return;
        setIsPressed(!isPressed);
        onPress?.(event);
      }}
      {...props}
    >
      {children}
    </Pressable>
  );
}

export { Toggle, toggleVariants };
export type { ToggleProps };