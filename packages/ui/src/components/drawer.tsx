import {
  Children,
  createContext,
  useCallback,
  useContext,
  useEffect,
  type ComponentProps,
  type ReactNode,
} from "react";
import {
  Modal,
  Pressable,
  Text,
  useWindowDimensions,
  View,
  type GestureResponderEvent,
} from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Slot, composeAsChild } from "../lib/compose";
import { useControllableState } from "../lib/use-controllable-state";
import { useReduceMotion } from "../lib/use-reduce-motion";
import { cn } from "../lib/utils";

const CLOSE_DRAG_THRESHOLD = 80;
const DRAWER_ENTER_MS = 500;

type DrawerContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const DrawerContext = createContext<DrawerContextValue | null>(null);

function useDrawerContext(component: string): DrawerContextValue {
  const context = useContext(DrawerContext);
  if (!context) {
    throw new Error(`${component} must be used within Drawer`);
  }
  return context;
}

type DrawerProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  className?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

function Drawer({
  className,
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  ...props
}: DrawerProps) {
  const [isOpen, setIsOpen] = useControllableState({
    prop: open,
    defaultProp: defaultOpen,
    onChange: onOpenChange,
  });

  return (
    <DrawerContext.Provider value={{ open: !!isOpen, setOpen: setIsOpen }}>
      <View data-slot="drawer" className={cn(className)} {...props}>
        {children}
      </View>
    </DrawerContext.Provider>
  );
}

type DrawerTriggerProps = Omit<ComponentProps<typeof Pressable>, "children"> & {
  children?: ReactNode;
  className?: string;
  asChild?: boolean;
};

function DrawerTrigger({
  className,
  children,
  asChild = false,
  disabled,
  onPress,
  ...props
}: DrawerTriggerProps) {
  const { setOpen } = useDrawerContext("DrawerTrigger");
  const Component = composeAsChild(asChild, Pressable);

  const sharedProps = {
    "data-slot": "drawer-trigger",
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

type DrawerCloseProps = Omit<ComponentProps<typeof Pressable>, "children"> & {
  children?: ReactNode;
  className?: string;
  asChild?: boolean;
};

function DrawerClose({
  className,
  children,
  asChild = false,
  disabled,
  onPress,
  ...props
}: DrawerCloseProps) {
  const { setOpen } = useDrawerContext("DrawerClose");
  const Component = composeAsChild(asChild, Pressable);

  const sharedProps = {
    "data-slot": "drawer-close",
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

type DrawerContentProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  className?: string;
};

function DrawerContent({ className, children, ...props }: DrawerContentProps) {
  const { open, setOpen } = useDrawerContext("DrawerContent");
  const reduceMotion = useReduceMotion();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const maxPanelHeight = Math.round(height * 0.7);

  const translateY = useSharedValue(0);
  const dragY = useSharedValue(0);

  const close = useCallback(() => setOpen(false), [setOpen]);

  /* eslint-disable react-hooks/immutability -- Reanimated shared values in enter + pan gestures */
  useEffect(() => {
    if (!open) {
      dragY.value = 0;
      return;
    }
    if (reduceMotion) {
      translateY.value = 0;
      return;
    }
    translateY.value = height * 0.35;
    translateY.value = withTiming(0, { duration: DRAWER_ENTER_MS });
  }, [height, open, reduceMotion, translateY]);

  const resetDrag = useCallback(() => {
    dragY.value = withSpring(0);
  }, [dragY]);

  const pan = Gesture.Pan()
    .onUpdate((event) => {
      dragY.value = Math.max(0, event.translationY);
    })
    .onEnd((event) => {
      if (event.translationY >= CLOSE_DRAG_THRESHOLD) {
        runOnJS(close)();
        return;
      }
      runOnJS(resetDrag)();
    });
  /* eslint-enable react-hooks/immutability */

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value + dragY.value }],
  }));

  return (
    <Modal
      visible={open}
      transparent
      animationType={reduceMotion ? "none" : "fade"}
      onRequestClose={close}
      accessibilityViewIsModal
    >
      <View className="flex-1 justify-end">
        <Pressable
          className="absolute inset-0 bg-black/50"
          onPress={close}
          accessibilityRole="button"
          accessibilityLabel="Cerrar"
        />
        <GestureDetector gesture={pan}>
          <Animated.View
            data-slot="drawer-content"
            style={[
              animatedStyle,
              { maxHeight: maxPanelHeight, paddingBottom: Math.max(insets.bottom, 12) },
            ]}
            className={cn(
              "w-full flex-col gap-4 rounded-t-lg border-t border-border bg-background",
              className,
            )}
            {...props}
          >
            <View className="items-center pt-3">
              <View className="h-1 w-9 rounded-full bg-muted" />
            </View>
            {children}
          </Animated.View>
        </GestureDetector>
      </View>
    </Modal>
  );
}

type DrawerHeaderProps = ComponentProps<typeof View>;

function DrawerHeader({ className, children, ...props }: DrawerHeaderProps) {
  return (
    <View
      data-slot="drawer-header"
      className={cn("flex flex-col gap-0.5 px-4 pb-2", className)}
      {...props}
    >
      {children}
    </View>
  );
}

type DrawerFooterProps = ComponentProps<typeof View>;

function DrawerFooter({ className, children, ...props }: DrawerFooterProps) {
  return (
    <View
      data-slot="drawer-footer"
      className={cn("mt-auto flex flex-col gap-2 p-4", className)}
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

type DrawerTitleProps = ComponentProps<typeof View>;

function DrawerTitle({ className, children, ...props }: DrawerTitleProps) {
  const textClassName = cn("font-semibold text-foreground", className);

  if (typeof children === "string" || typeof children === "number") {
    return (
      <View data-slot="drawer-title" {...props}>
        <Text className={textClassName} accessibilityRole="header">
          {children}
        </Text>
      </View>
    );
  }

  return (
    <View data-slot="drawer-title" {...props}>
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

type DrawerDescriptionProps = ComponentProps<typeof View>;

function DrawerDescription({ className, children, ...props }: DrawerDescriptionProps) {
  const textClassName = cn("text-sm text-muted-foreground", className);
  return (
    <View data-slot="drawer-description" {...props}>
      {renderDescriptionChildren(textClassName, children)}
    </View>
  );
}

export {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
};