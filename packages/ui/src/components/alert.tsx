import {
  Children,
  cloneElement,
  type ComponentProps,
  type ReactElement,
  type ReactNode,
  isValidElement,
} from "react";
import { Text, View } from "react-native";

import { cn } from "../lib/utils";
import { cva, type VariantProps } from "../lib/variants";

const ALERT_TITLE_SLOT = "alert-title";
const ALERT_DESCRIPTION_SLOT = "alert-description";

const alertVariants = cva(
  "relative w-full rounded-lg border border-border-card bg-card px-4 py-3.5 text-sm text-card-foreground [&_svg]:size-4 [&_svg]:translate-y-0.5",
  {
    variants: {
      variant: {
        default: "[&_svg]:text-ring",
        info: "[&_svg]:text-info",
        success: "[&_svg]:text-success",
        warning: "[&_svg]:text-warning",
        destructive:
          "border-[#7a2a2a] [&_svg]:text-[#ff6b6b]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

type ViewProps = ComponentProps<typeof View>;

function isAlertContentElement(child: ReactNode): child is ReactElement {
  if (!isValidElement(child)) {
    return false;
  }
  const slot = (child.props as { "data-slot"?: string })["data-slot"];
  return slot === ALERT_TITLE_SLOT || slot === ALERT_DESCRIPTION_SLOT;
}

function partitionAlertChildren(children: ReactNode): {
  leading: ReactNode | null;
  content: ReactNode[];
} {
  const items = Children.toArray(children);
  if (items.length === 0) {
    return { leading: null, content: [] };
  }
  if (isAlertContentElement(items[0])) {
    return { leading: null, content: items };
  }
  return { leading: items[0], content: items.slice(1) };
}

function decorateLeadingChild(leading: ReactNode): ReactNode {
  if (!isValidElement(leading)) {
    return leading;
  }
  const existing = leading.props as {
    accessible?: boolean;
    className?: string;
  };
  return cloneElement(leading, {
    accessible: existing.accessible ?? false,
  } as Partial<typeof existing>);
}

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

type AlertProps = Omit<ViewProps, "accessibilityRole"> &
  VariantProps<typeof alertVariants>;

function Alert({ className, variant, children, ...props }: AlertProps) {
  const { leading, content } = partitionAlertChildren(children);

  return (
    <View
      accessibilityRole="alert"
      data-slot="alert"
      className={cn(alertVariants({ variant }), className)}
      {...props}
    >
      <View className="flex-row items-start gap-3">
        {leading ? (
          <View className="shrink-0">{decorateLeadingChild(leading)}</View>
        ) : null}
        <View className="min-w-0 flex-1 flex-col gap-0.5">{content}</View>
      </View>
    </View>
  );
}

function AlertTitle({ className, children, ...props }: ViewProps) {
  const textClassName = cn(
    "font-medium tracking-tight text-card-foreground",
    className,
  );

  if (typeof children === "string") {
    return (
      <View data-slot={ALERT_TITLE_SLOT} {...props}>
        <Text className={textClassName} numberOfLines={1}>
          {children}
        </Text>
      </View>
    );
  }

  return (
    <View data-slot={ALERT_TITLE_SLOT} {...props}>
      {renderTextChildren(textClassName, children)}
    </View>
  );
}

function AlertDescription({ className, children, ...props }: ViewProps) {
  const textClassName = cn("text-sm text-muted-foreground", className);
  return (
    <View data-slot={ALERT_DESCRIPTION_SLOT} {...props}>
      {renderTextChildren(textClassName, children)}
    </View>
  );
}

export { Alert, AlertTitle, AlertDescription, alertVariants };