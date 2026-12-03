import {
  createContext,
  useContext,
  type ComponentProps,
  type ReactNode,
} from "react";
import { Pressable, View, type GestureResponderEvent } from "react-native";

import { AnimatedDisclosureContent } from "../lib/animated-disclosure-content";
import { Slot, composeAsChild } from "../lib/compose";
import { useControllableState } from "../lib/use-controllable-state";
import { cn } from "../lib/utils";

type CollapsibleContextValue = {
  open: boolean;
  toggle: () => void;
};

const CollapsibleContext = createContext<CollapsibleContextValue | null>(null);

type CollapsibleProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  className?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

function Collapsible({
  className,
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  ...props
}: CollapsibleProps) {
  const [isOpen, setIsOpen] = useControllableState({
    prop: open,
    defaultProp: defaultOpen,
    onChange: onOpenChange,
  });

  return (
    <CollapsibleContext.Provider
      value={{
        open: !!isOpen,
        toggle: () => setIsOpen(!isOpen),
      }}
    >
      <View data-slot="collapsible" className={cn("w-full", className)} {...props}>
        {children}
      </View>
    </CollapsibleContext.Provider>
  );
}

type CollapsibleTriggerProps = Omit<ComponentProps<typeof Pressable>, "children"> & {
  children?: ReactNode;
  className?: string;
  asChild?: boolean;
  disabled?: boolean;
};

function CollapsibleTrigger({
  className,
  children,
  asChild = false,
  disabled,
  accessibilityState,
  onPress,
  ...props
}: CollapsibleTriggerProps) {
  const context = useContext(CollapsibleContext);
  if (!context) {
    throw new Error("CollapsibleTrigger must be used within Collapsible");
  }

  const Component = composeAsChild(asChild, Pressable);

  const sharedProps = {
    "data-slot": "collapsible-trigger",
    accessibilityRole: "button" as const,
    accessibilityState: {
      ...accessibilityState,
      expanded: context.open,
      disabled: !!disabled,
    },
    disabled,
    onPress: (event: GestureResponderEvent) => {
      onPress?.(event);
      if (!disabled) {
        context.toggle();
      }
    },
    ...props,
  };

  if (Component === Slot) {
    return (
      <Slot {...sharedProps} className={className}>
        {children}
      </Slot>
    );
  }

  return (
    <Pressable {...sharedProps} className={className}>
      {children}
    </Pressable>
  );
}

type CollapsibleContentProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  className?: string;
};

function CollapsibleContent({ className, children, ...props }: CollapsibleContentProps) {
  const context = useContext(CollapsibleContext);
  if (!context) {
    throw new Error("CollapsibleContent must be used within Collapsible");
  }

  return (
    <View data-slot="collapsible-content" {...props}>
      <AnimatedDisclosureContent
        open={context.open}
        innerClassName={cn("pb-4 text-sm text-muted-foreground", className)}
      >
        {children}
      </AnimatedDisclosureContent>
    </View>
  );
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent };
export type { CollapsibleProps, CollapsibleTriggerProps, CollapsibleContentProps };