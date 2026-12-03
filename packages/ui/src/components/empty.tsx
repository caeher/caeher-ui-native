import {
  Children,
  type ComponentProps,
  type ReactNode,
} from "react";
import { Text, View } from "react-native";

import { cn } from "../lib/utils";
import { cva, type VariantProps } from "../lib/variants";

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

function Empty({ className, children, ...props }: ViewProps) {
  return (
    <View
      data-slot="empty"
      className={cn(
        // border-dashed: on some NativeWind/RN builds dashed borders may not render; use solid border-border if needed.
        "flex min-w-0 flex-1 flex-col items-center justify-center gap-6 rounded-lg border border-dashed border-border p-6",
        className,
      )}
      {...props}
    >
      {children}
    </View>
  );
}

function EmptyHeader({ className, children, ...props }: ViewProps) {
  return (
    <View
      data-slot="empty-header"
      className={cn(
        "max-w-sm flex-col items-center gap-2",
        className,
      )}
      {...props}
    >
      {children}
    </View>
  );
}

const emptyMediaVariants = cva(
  "mb-2 shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        icon: "size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground [&_svg:not([class*='size-'])]:size-6",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type EmptyMediaProps = ViewProps & VariantProps<typeof emptyMediaVariants>;

function EmptyMedia({
  className,
  variant = "default",
  children,
  ...props
}: EmptyMediaProps) {
  return (
    <View
      data-slot="empty-icon"
      data-variant={variant}
      className={cn(emptyMediaVariants({ variant }), className)}
      {...props}
    >
      {children}
    </View>
  );
}

function EmptyTitle({ className, children, ...props }: ViewProps) {
  const textClassName = cn(
    "text-lg font-medium tracking-tight text-foreground",
    className,
  );
  return (
    <View data-slot="empty-title" {...props}>
      {renderTextChildren(textClassName, children)}
    </View>
  );
}

function EmptyDescription({ className, children, ...props }: ViewProps) {
  const textClassName = cn("text-sm text-muted-foreground", className);
  return (
    <View data-slot="empty-description" {...props}>
      {renderTextChildren(textClassName, children)}
    </View>
  );
}

function EmptyContent({ className, children, ...props }: ViewProps) {
  return (
    <View
      data-slot="empty-content"
      className={cn(
        "w-full max-w-sm min-w-0 flex-col items-center gap-4 text-sm",
        className,
      )}
      {...props}
    >
      {children}
    </View>
  );
}

export {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
};