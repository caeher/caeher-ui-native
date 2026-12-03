import {
  Children,
  type ComponentProps,
  type ReactElement,
  type ReactNode,
  isValidElement,
} from "react";
import { Text, View } from "react-native";

import { cn } from "../lib/utils";

type ViewProps = ComponentProps<typeof View>;

const CARD_ACTION_SLOT = "card-action";

function isCardActionElement(child: ReactNode): child is ReactElement {
  return (
    isValidElement(child) &&
    (child.props as { "data-slot"?: string })["data-slot"] === CARD_ACTION_SLOT
  );
}

function partitionHeaderChildren(children: ReactNode): {
  main: ReactNode[];
  action: ReactElement | null;
} {
  const main: ReactNode[] = [];
  let action: ReactElement | null = null;

  Children.forEach(children, (child) => {
    if (isCardActionElement(child)) {
      action = child;
      return;
    }
    main.push(child);
  });

  return { main, action };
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

function Card({ className, ...props }: ViewProps) {
  return (
    <View
      data-slot="card"
      className={cn(
        "flex flex-col gap-6 rounded-lg border border-border-card bg-card py-6 text-card-foreground",
        className,
      )}
      {...props}
    />
  );
}

function CardHeader({ className, children, ...props }: ViewProps) {
  const { main, action } = partitionHeaderChildren(children);

  if (action) {
    return (
      <View
        data-slot="card-header"
        className={cn(
          "flex-row items-start justify-between gap-2 px-6",
          className,
        )}
        {...props}
      >
        <View className="min-w-0 flex-1 flex-col gap-2">{main}</View>
        {action}
      </View>
    );
  }

  return (
    <View
      data-slot="card-header"
      className={cn("flex-col gap-2 px-6", className)}
      {...props}
    >
      {children}
    </View>
  );
}

function CardTitle({ className, children, ...props }: ViewProps) {
  const textClassName = cn(
    "font-semibold leading-none text-card-foreground",
    className,
  );
  return (
    <View data-slot="card-title" {...props}>
      {renderTextChildren(textClassName, children)}
    </View>
  );
}

function CardDescription({ className, children, ...props }: ViewProps) {
  const textClassName = cn("text-sm text-muted-foreground", className);
  return (
    <View data-slot="card-description" {...props}>
      {renderTextChildren(textClassName, children)}
    </View>
  );
}

function CardAction({ className, ...props }: ViewProps) {
  return (
    <View
      data-slot={CARD_ACTION_SLOT}
      className={cn("shrink-0 self-start", className)}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: ViewProps) {
  return (
    <View
      data-slot="card-content"
      className={cn("px-6", className)}
      {...props}
    />
  );
}

function CardFooter({ className, ...props }: ViewProps) {
  return (
    <View
      data-slot="card-footer"
      className={cn("flex-row items-center px-6", className)}
      {...props}
    />
  );
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
};