import type { ComponentProps } from "react";
import { Pressable } from "react-native";

import { Slot, composeAsChild } from "../lib/compose";
import { cn } from "../lib/utils";
import { cva, type VariantProps } from "../lib/variants";

const TOUCH_TARGET = 44;
const XS_VISUAL = 24;

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 border border-transparent text-sm font-medium whitespace-nowrap transition-[color,background-color,border-color,box-shadow,transform] duration-150 outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 active:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground active:bg-white",
        /** Alias de `default` (nombre usado en la documentación del sistema). */
        primary: "bg-primary text-primary-foreground active:bg-white",
        secondary: "bg-tag text-secondary-foreground active:bg-accent",
        outline:
          "border-input bg-transparent text-foreground active:bg-secondary",
        ghost:
          "text-muted-foreground active:bg-secondary active:text-foreground",
        destructive:
          "bg-destructive text-white active:brightness-110 focus-visible:ring-destructive/30",
        link: "h-auto rounded-none p-0 text-foreground underline-offset-4 active:underline",
      },
      size: {
        default: "h-9 px-4 has-[>svg]:px-3.5",
        md: "h-9 px-4 has-[>svg]:px-3.5",
        xs: "h-6 gap-1 px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 px-3 has-[>svg]:px-2.5",
        lg: "h-11 px-[22px] has-[>svg]:px-5",
        icon: "size-9",
        "icon-xs": "size-6 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-11",
      },
      shape: {
        pill: "rounded-full",
        rounded: "rounded-[4.4px]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      shape: "pill",
    },
  },
);

function hitSlopForSize(
  size: VariantProps<typeof buttonVariants>["size"],
): ComponentProps<typeof Pressable>["hitSlop"] | undefined {
  if (size === "xs" || size === "icon-xs") {
    const inset = (TOUCH_TARGET - XS_VISUAL) / 2;
    return { top: inset, bottom: inset, left: inset, right: inset };
  }
  return undefined;
}

type PressableProps = ComponentProps<typeof Pressable>;

type ButtonProps = Omit<PressableProps, "className" | "accessibilityRole"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    className?:
      | string
      | ((state: { pressed: boolean }) => string | undefined);
    "aria-invalid"?: boolean;
  };

function Button({
  className,
  variant = "default",
  size = "default",
  shape = "pill",
  asChild = false,
  disabled,
  hitSlop,
  accessibilityState,
  ...props
}: ButtonProps) {
  const resolvedHitSlop = hitSlop ?? hitSlopForSize(size);
  const pressableClassName = ({ pressed }: { pressed: boolean }) =>
    cn(
      buttonVariants({ variant, size, shape }),
      typeof className === "function" ? className({ pressed }) : className,
    );

  const sharedProps = {
    accessibilityRole: "button" as const,
    accessibilityState: {
      ...accessibilityState,
      disabled: !!disabled,
    },
    "data-slot": "button",
    "data-variant": variant,
    "data-size": size,
    ...props,
  };

  const nativeClassName = pressableClassName as unknown as PressableProps["className"];

  if (composeAsChild(asChild, Pressable) === Slot) {
    return <Slot {...sharedProps} className={nativeClassName} />;
  }

  return (
    <Pressable
      {...sharedProps}
      className={nativeClassName}
      disabled={disabled}
      hitSlop={resolvedHitSlop}
    />
  );
}

export { Button, buttonVariants };
export type { ButtonProps };