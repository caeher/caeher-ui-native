import {
  Children,
  createContext,
  useContext,
  type ComponentProps,
  type ReactNode,
} from "react";
import {
  Modal,
  Pressable,
  Text,
  View,
  type GestureResponderEvent,
} from "react-native";

import { Slot, composeAsChild } from "../lib/compose";
import { useControllableState } from "../lib/use-controllable-state";
import { useReduceMotion } from "../lib/use-reduce-motion";
import { cn } from "../lib/utils";
import { Button, type ButtonProps } from "./button";

type AlertDialogContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const AlertDialogContext = createContext<AlertDialogContextValue | null>(null);

function useAlertDialogContext(component: string): AlertDialogContextValue {
  const context = useContext(AlertDialogContext);
  if (!context) {
    throw new Error(`${component} must be used within AlertDialog`);
  }
  return context;
}

type AlertDialogProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  className?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

function AlertDialog({
  className,
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  ...props
}: AlertDialogProps) {
  const [isOpen, setIsOpen] = useControllableState({
    prop: open,
    defaultProp: defaultOpen,
    onChange: onOpenChange,
  });

  return (
    <AlertDialogContext.Provider value={{ open: !!isOpen, setOpen: setIsOpen }}>
      <View data-slot="alert-dialog" className={cn(className)} {...props}>
        {children}
      </View>
    </AlertDialogContext.Provider>
  );
}

type AlertDialogTriggerProps = Omit<ComponentProps<typeof Pressable>, "children"> & {
  children?: ReactNode;
  className?: string;
  asChild?: boolean;
};

function AlertDialogTrigger({
  className,
  children,
  asChild = false,
  disabled,
  onPress,
  ...props
}: AlertDialogTriggerProps) {
  const { setOpen } = useAlertDialogContext("AlertDialogTrigger");
  const Component = composeAsChild(asChild, Pressable);

  const sharedProps = {
    "data-slot": "alert-dialog-trigger",
    accessibilityRole: "button" as const,
    disabled,
    onPress: (event: GestureResponderEvent) => {
      onPress?.(event);
      if (!disabled) {
        setOpen(true);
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

type AlertDialogContentProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  className?: string;
};

function AlertDialogContent({ className, children, ...props }: AlertDialogContentProps) {
  const { open } = useAlertDialogContext("AlertDialogContent");
  const reduceMotion = useReduceMotion();

  return (
    <Modal
      visible={open}
      transparent
      animationType={reduceMotion ? "none" : "fade"}
      onRequestClose={() => {}}
      accessibilityViewIsModal
    >
      <View className="flex-1 items-center justify-center">
        <View
          className="absolute inset-0 bg-black/50"
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        />
        <View
          data-slot="alert-dialog-content"
          className={cn(
            "relative mx-4 w-full max-w-[480px] gap-4 rounded-lg border border-border bg-background p-6",
            className,
          )}
          {...props}
        >
          {children}
        </View>
      </View>
    </Modal>
  );
}

type AlertDialogHeaderProps = ComponentProps<typeof View>;

function AlertDialogHeader({ className, children, ...props }: AlertDialogHeaderProps) {
  return (
    <View
      data-slot="alert-dialog-header"
      className={cn("flex flex-col gap-1.5", className)}
      {...props}
    >
      {children}
    </View>
  );
}

type AlertDialogFooterProps = ComponentProps<typeof View>;

function AlertDialogFooter({ className, children, ...props }: AlertDialogFooterProps) {
  return (
    <View
      data-slot="alert-dialog-footer"
      className={cn("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
      {...props}
    >
      {children}
    </View>
  );
}

function renderTitleChildren(className: string, children: ReactNode) {
  return Children.map(children, (child, index) => {
    if (typeof child === "string" || typeof child === "number") {
      return (
        <Text key={index} className={className} accessibilityRole="header">
          {child}
        </Text>
      );
    }
    return child;
  });
}

type AlertDialogTitleProps = ComponentProps<typeof View>;

function AlertDialogTitle({ className, children, ...props }: AlertDialogTitleProps) {
  const textClassName = cn("text-lg font-semibold text-foreground", className);

  if (typeof children === "string" || typeof children === "number") {
    return (
      <View data-slot="alert-dialog-title" {...props}>
        <Text className={textClassName} accessibilityRole="header">
          {children}
        </Text>
      </View>
    );
  }

  return (
    <View data-slot="alert-dialog-title" {...props}>
      {renderTitleChildren(textClassName, children)}
    </View>
  );
}

function renderDescriptionChildren(className: string, children: ReactNode) {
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

type AlertDialogDescriptionProps = ComponentProps<typeof View>;

function AlertDialogDescription({
  className,
  children,
  ...props
}: AlertDialogDescriptionProps) {
  const textClassName = cn("text-sm text-muted-foreground", className);
  return (
    <View data-slot="alert-dialog-description" {...props}>
      {renderDescriptionChildren(textClassName, children)}
    </View>
  );
}

type AlertDialogCancelProps = Omit<ButtonProps, "variant"> & {
  variant?: ButtonProps["variant"];
};

function AlertDialogCancel({
  className,
  variant = "outline",
  onPress,
  ...props
}: AlertDialogCancelProps) {
  const { setOpen } = useAlertDialogContext("AlertDialogCancel");

  return (
    <Button
      data-slot="alert-dialog-cancel"
      variant={variant}
      className={className}
      onPress={(event) => {
        onPress?.(event);
        setOpen(false);
      }}
      {...props}
    />
  );
}

type AlertDialogActionProps = Omit<ButtonProps, "variant"> & {
  variant?: ButtonProps["variant"];
};

function AlertDialogAction({
  className,
  variant = "default",
  onPress,
  ...props
}: AlertDialogActionProps) {
  const { setOpen } = useAlertDialogContext("AlertDialogAction");

  return (
    <Button
      data-slot="alert-dialog-action"
      variant={variant}
      className={className}
      onPress={(event) => {
        onPress?.(event);
        setOpen(false);
      }}
      {...props}
    />
  );
}

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
};