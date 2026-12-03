import {
  createContext,
  useCallback,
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
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Slot, composeAsChild } from "../lib/compose";
import { TOUCH_TARGET } from "../lib/touch-target";
import { useControllableState } from "../lib/use-controllable-state";
import { useReduceMotion } from "../lib/use-reduce-motion";
import { cn } from "../lib/utils";

export type ActionSheetAction = {
  label: string;
  onPress?: () => void;
  destructive?: boolean;
  disabled?: boolean;
};

type ActionSheetContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  actions: ActionSheetAction[];
};

const ActionSheetContext = createContext<ActionSheetContextValue | null>(null);

function useActionSheetContext(component: string): ActionSheetContextValue {
  const context = useContext(ActionSheetContext);
  if (!context) {
    throw new Error(`${component} must be used within ActionSheet`);
  }
  return context;
}

type ActionSheetProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  className?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  actions?: ActionSheetAction[];
};

function ActionSheet({
  className,
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  actions = [],
  ...props
}: ActionSheetProps) {
  const [isOpen, setIsOpen] = useControllableState({
    prop: open,
    defaultProp: defaultOpen,
    onChange: onOpenChange,
  });

  return (
    <ActionSheetContext.Provider
      value={{ open: !!isOpen, setOpen: setIsOpen, actions }}
    >
      <View data-slot="action-sheet" className={cn(className)} {...props}>
        {children}
      </View>
    </ActionSheetContext.Provider>
  );
}

type ActionSheetTriggerProps = Omit<ComponentProps<typeof Pressable>, "children"> & {
  children?: ReactNode;
  className?: string;
  asChild?: boolean;
};

function ActionSheetTrigger({
  className,
  children,
  asChild = false,
  disabled,
  onPress,
  ...props
}: ActionSheetTriggerProps) {
  const { setOpen } = useActionSheetContext("ActionSheetTrigger");
  const Component = composeAsChild(asChild, Pressable);

  const sharedProps = {
    "data-slot": "action-sheet-trigger",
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

type ActionSheetContentProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  className?: string;
  actions?: ActionSheetAction[];
};

function ActionSheetContent({
  className,
  children,
  actions: actionsProp,
  ...props
}: ActionSheetContentProps) {
  const { open, setOpen, actions: contextActions } = useActionSheetContext(
    "ActionSheetContent",
  );
  const actions = actionsProp ?? contextActions;
  const reduceMotion = useReduceMotion();
  const insets = useSafeAreaInsets();

  const close = useCallback(() => setOpen(false), [setOpen]);

  const onActionPress = (action: ActionSheetAction) => {
    if (action.disabled) return;
    close();
    action.onPress?.();
  };

  return (
    <Modal
      visible={open}
      transparent
      animationType={reduceMotion ? "none" : "fade"}
      onRequestClose={close}
      accessibilityViewIsModal
    >
      <View
        className="flex-1 justify-end"
        style={{ paddingBottom: Math.max(insets.bottom, 12) }}
      >
        <Pressable
          className="absolute inset-0 bg-black/50"
          onPress={close}
          accessibilityRole="button"
          accessibilityLabel="Cerrar"
        />
        <View
          data-slot="action-sheet-content"
          className={cn("gap-2 px-4", className)}
          {...props}
        >
          <View className="overflow-hidden rounded-lg bg-background">
            {actions.map((action, index) => (
              <Pressable
                key={`${action.label}-${index}`}
                disabled={action.disabled}
                onPress={() => onActionPress(action)}
                accessibilityRole="button"
                accessibilityState={{ disabled: !!action.disabled }}
                className={cn(
                  "min-h-11 items-center justify-center px-4",
                  index > 0 && "border-t border-border",
                  action.disabled && "opacity-50",
                )}
                style={{ minHeight: TOUCH_TARGET }}
              >
                <Text
                  className={cn(
                    "text-base",
                    action.destructive ? "text-destructive" : "text-foreground",
                  )}
                >
                  {action.label}
                </Text>
              </Pressable>
            ))}
          </View>
          <Pressable
            onPress={close}
            accessibilityRole="button"
            accessibilityLabel="Cancelar"
            className="min-h-11 items-center justify-center rounded-lg bg-background"
            style={{ minHeight: TOUCH_TARGET }}
          >
            <Text className="text-base font-semibold text-foreground">Cancelar</Text>
          </Pressable>
          {children}
        </View>
      </View>
    </Modal>
  );
}

export { ActionSheet, ActionSheetContent, ActionSheetTrigger };