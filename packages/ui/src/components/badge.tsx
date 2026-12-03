import {
  Children,
  type ComponentProps,
  type ReactNode,
} from "react";
import { Text, View } from "react-native";

import { Slot, composeAsChild } from "../lib/compose";
import { cn } from "../lib/utils";
import { cva, type VariantProps } from "../lib/variants";

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-md border border-transparent px-[7px] py-[3px] text-xs leading-4 whitespace-nowrap transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:size-3",
  {
    variants: {
      variant: {
        default: "bg-tag text-tag-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        outline: "border-input bg-transparent text-muted-foreground",
        solid: "bg-primary font-medium text-primary-foreground",
        gold: "border-ring bg-transparent text-ring",
        pill: "rounded-full border-[#4c4c40] bg-transparent px-2 py-1 font-mono text-[11px] text-tag-foreground",
        mono: "bg-tag font-mono text-[11px] text-tag-foreground",
        destructive: "bg-destructive text-white",
        ghost: "text-muted-foreground",
        link: "text-primary underline-offset-4",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type ViewProps = ComponentProps<typeof View>;

type BadgeVariant = NonNullable<VariantProps<typeof badgeVariants>["variant"]>;

function badgeTextClassName(variant: BadgeVariant): string {
  if (variant === "pill" || variant === "mono") {
    return "text-inherit font-mono text-[11px] leading-4";
  }
  if (variant === "solid") {
    return "text-inherit text-xs font-medium leading-4";
  }
  return "text-inherit text-xs leading-4";
}

function renderBadgeChildren(variant: BadgeVariant, children: ReactNode) {
  return Children.map(children, (child, index) => {
    if (typeof child === "string" || typeof child === "number") {
      return (
        <Text key={index} className={badgeTextClassName(variant)}>
          {child}
        </Text>
      );
    }
    return child;
  });
}

type BadgeProps = Omit<ViewProps, "className"> &
  VariantProps<typeof badgeVariants> & {
    asChild?: boolean;
    className?: string;
    "aria-invalid"?: boolean;
  };

function Badge({
  className,
  variant = "default",
  asChild = false,
  children,
  ...props
}: BadgeProps) {
  const sharedProps = {
    "data-slot": "badge",
    "data-variant": variant,
    className: cn(badgeVariants({ variant }), className),
    ...props,
  };

  if (composeAsChild(asChild, View) === Slot) {
    return <Slot {...sharedProps}>{children}</Slot>;
  }

  return (
    <View {...sharedProps}>
      {renderBadgeChildren(variant ?? "default", children)}
    </View>
  );
}

export { Badge, badgeVariants };
export type { BadgeProps };