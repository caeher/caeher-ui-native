import {
  Children,
  type ComponentProps,
  type ReactNode,
} from "react";
import { Text, View } from "react-native";

import { Slot, composeAsChild } from "../lib/compose";
import { cn } from "../lib/utils";
import { cva, type VariantProps } from "../lib/variants";
import { Separator } from "./separator";

function renderTextChildren(className: string, children: ReactNode) {
  return Children.map(children, (child, index) => {
    if (typeof child === "string" || typeof child === "number") {
      return (
        <Text key={index} className={className}>
          {child}
        </Text>
      );
    }
    return child;
  });
}

type ViewProps = ComponentProps<typeof View>;

type ItemGroupProps = ViewProps;

function ItemGroup({ className, ...props }: ItemGroupProps) {
  return (
    <View
      accessibilityRole="list"
      data-slot="item-group"
      className={cn("flex-col", className)}
      {...props}
    />
  );
}

type ItemSeparatorProps = ComponentProps<typeof Separator>;

function ItemSeparator({ className, ...props }: ItemSeparatorProps) {
  return (
    <Separator
      data-slot="item-separator"
      orientation="horizontal"
      className={cn("my-0", className)}
      {...props}
    />
  );
}

const itemVariants = cva(
  "flex-row flex-wrap items-center rounded-md border border-transparent text-sm",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: "border-border",
        muted: "bg-muted/50",
      },
      size: {
        default: "gap-4 p-4",
        sm: "gap-2.5 px-4 py-3",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

type ItemProps = ViewProps &
  VariantProps<typeof itemVariants> & {
    asChild?: boolean;
  };

function Item({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  children,
  ...props
}: ItemProps) {
  const sharedProps = {
    "data-slot": "item",
    "data-variant": variant,
    "data-size": size,
    className: cn(itemVariants({ variant, size }), className),
    ...props,
  };

  if (composeAsChild(asChild, View) === Slot) {
    return <Slot {...sharedProps}>{children}</Slot>;
  }

  return <View {...sharedProps}>{children}</View>;
}

const itemMediaVariants = cva(
  "shrink-0 items-center justify-center [&_svg]:pointer-events-none",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        icon: "size-8 items-center justify-center rounded-sm border border-border bg-muted [&_svg:not([class*='size-'])]:size-4",
        image: "size-10 overflow-hidden rounded-sm",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type ItemMediaProps = ViewProps & VariantProps<typeof itemMediaVariants>;

function ItemMedia({
  className,
  variant = "default",
  children,
  ...props
}: ItemMediaProps) {
  return (
    <View
      data-slot="item-media"
      data-variant={variant}
      className={cn(itemMediaVariants({ variant }), className)}
      {...props}
    >
      {children}
    </View>
  );
}

function ItemContent({ className, children, ...props }: ViewProps) {
  return (
    <View
      data-slot="item-content"
      className={cn("min-w-0 flex-1 flex-col gap-1", className)}
      {...props}
    >
      {children}
    </View>
  );
}

function ItemTitle({ className, children, ...props }: ViewProps) {
  const textClassName = cn(
    "text-sm font-medium text-foreground",
    className,
  );
  return (
    <View data-slot="item-title" {...props}>
      {renderTextChildren(textClassName, children)}
    </View>
  );
}

function ItemDescription({ className, children, ...props }: ViewProps) {
  const textClassName = cn("text-sm text-muted-foreground", className);

  if (typeof children === "string" || typeof children === "number") {
    return (
      <View data-slot="item-description" {...props}>
        <Text className={textClassName} numberOfLines={2}>
          {children}
        </Text>
      </View>
    );
  }

  return (
    <View data-slot="item-description" {...props}>
      {renderTextChildren(textClassName, children)}
    </View>
  );
}

function ItemActions({ className, children, ...props }: ViewProps) {
  return (
    <View
      data-slot="item-actions"
      className={cn("flex-row items-center gap-2", className)}
      {...props}
    >
      {children}
    </View>
  );
}

function ItemHeader({ className, children, ...props }: ViewProps) {
  return (
    <View
      data-slot="item-header"
      className={cn(
        "w-full flex-row basis-full items-center justify-between gap-2",
        className,
      )}
      {...props}
    >
      {children}
    </View>
  );
}

function ItemFooter({ className, children, ...props }: ViewProps) {
  return (
    <View
      data-slot="item-footer"
      className={cn(
        "w-full flex-row basis-full items-center justify-between gap-2",
        className,
      )}
      {...props}
    >
      {children}
    </View>
  );
}

export {
  Item,
  ItemMedia,
  ItemContent,
  ItemTitle,
  ItemDescription,
  ItemActions,
  ItemHeader,
  ItemFooter,
  ItemGroup,
  ItemSeparator,
  itemVariants,
};