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
import { X } from "lucide-react-native";

import { Slot, composeAsChild } from "../lib/compose";
import { hitSlopToMinTouch } from "../lib/touch-target";
import { useControllableState } from "../lib/use-controllable-state";
import { useReduceMotion } from "../lib/use-reduce-motion";
import { cn } from "../lib/utils";
import { Icon } from "./icon";

type DialogContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const DialogContext = createContext<DialogContextValue | null>(null);

function useDialogContext(component: string): DialogContextValue {
  const context = useContext(DialogContext);
  if (!context) {
    throw new Error(`${component} must be used within Dialog`);
  }
  return context;
}

type DialogProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  className?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

function Dialog({
  className,
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  ...props
}: DialogProps) {
  const [isOpen, setIsOpen] = useControllableState({
    prop: open,
    defaultProp: defaultOpen,
    onChange: onOpenChange,
  });

  return (
    <DialogContext.Provider value={{ open: !!isOpen, setOpen: setIsOpen }}>
      <View data-slot="dialog" className={cn(className)} {...props}>
        {children}
      </View>
    </DialogContext.Provider>
  );
}

type DialogTriggerProps = Omit<ComponentProps<typeof Pressable>, "children"> & {
  children?: ReactNode;
  className?: string;
  asChild?: boolean;
};

function DialogTrigger({
  className,
  children,
  asChild = false,
  disabled,
  onPress,
  ...props
}: DialogTriggerProps) {
  const { setOpen } = useDialogContext("DialogTrigger");
  const Component = composeAsChild(asChild, Pressable);

  const sharedProps = {
    "data-slot": "dialog-trigger",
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

type DialogCloseProps = Omit<ComponentProps<typeof Pressable>, "children"> & {
  children?: ReactNode;
  className?: string;
  asChild?: boolean;
};

function DialogClose({
  className,
  children,
  asChild = false,
  disabled,
  onPress,
  ...props
}: DialogCloseProps) {
  const { setOpen } = useDialogContext("DialogClose");
  const Component = composeAsChild(asChild, Pressable);

  const sharedProps = {
    "data-slot": "dialog-close",
    accessibilityRole: "button" as const,
    disabled,
    onPress: (event: GestureResponderEvent) => {
      onPress?.(event);
      if (!disabled) {
        setOpen(false);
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

type DialogContentProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  className?: string;
  showCloseButton?: boolean;
};

function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: DialogContentProps) {
  const { open, setOpen } = useDialogContext("DialogContent");
  const reduceMotion = useReduceMotion();

  const close = () => setOpen(false);

  return (
    <Modal
      visible={open}
      transparent
      animationType={reduceMotion ? "none" : "fade"}
      onRequestClose={close}
      accessibilityViewIsModal
    >
      <View className="flex-1 items-center justify-center">
        <Pressable
          className="absolute inset-0 bg-black/50"
          onPress={close}
          accessibilityRole="button"
          accessibilityLabel="Cerrar"
        />
        <View
          data-slot="dialog-content"
          className={cn(
            "relative mx-4 w-full max-w-[480px] gap-4 rounded-lg border border-border bg-background p-6",
            className,
          )}
          {...props}
        >
          {children}
          {showCloseButton ? (
            <Pressable
              data-slot="dialog-close"
              onPress={close}
              accessibilityRole="button"
              accessibilityLabel="Cerrar"
              hitSlop={hitSlopToMinTouch(16, 16)}
              className="absolute right-4 top-4 items-center justify-center rounded-xs p-1 opacity-70"
            >
              <Icon icon={X} size="sm" className="text-muted-foreground" />
            </Pressable>
          ) : null}
        </View>
      </View>
    </Modal>
  );
}

type DialogHeaderProps = ComponentProps<typeof View>;

function DialogHeader({ className, children, ...props }: DialogHeaderProps) {
  return (
    <View
      data-slot="dialog-header"
      className={cn("flex flex-col gap-1.5", className)}
      {...props}
    >
      {children}
    </View>
  );
}

type DialogFooterProps = ComponentProps<typeof View>;

function DialogFooter({ className, children, ...props }: DialogFooterProps) {
  return (
    <View
      data-slot="dialog-footer"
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

type DialogTitleProps = ComponentProps<typeof View>;

function DialogTitle({ className, children, ...props }: DialogTitleProps) {
  const textClassName = cn("text-lg font-semibold text-foreground", className);

  if (typeof children === "string" || typeof children === "number") {
    return (
      <View data-slot="dialog-title" {...props}>
        <Text className={textClassName} accessibilityRole="header">
          {children}
        </Text>
      </View>
    );
  }

  return (
    <View data-slot="dialog-title" {...props}>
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

type DialogDescriptionProps = ComponentProps<typeof View>;

function DialogDescription({
  className,
  children,
  ...props
}: DialogDescriptionProps) {
  const textClassName = cn("text-sm text-muted-foreground", className);
  return (
    <View data-slot="dialog-description" {...props}>
      {renderDescriptionChildren(textClassName, children)}
    </View>
  );
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
};