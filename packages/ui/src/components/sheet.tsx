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
import { X } from "lucide-react-native";

import { Slot, composeAsChild } from "../lib/compose";
import { useControllableState } from "../lib/use-controllable-state";
import { useReduceMotion } from "../lib/use-reduce-motion";
import { cn } from "../lib/utils";
import { Icon } from "./icon";

const CLOSE_DRAG_THRESHOLD = 80;
const SHEET_ENTER_MS = 500;

type SheetSide = "top" | "right" | "bottom" | "left";

type SheetContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

const SheetContext = createContext<SheetContextValue | null>(null);

function useSheetContext(component: string): SheetContextValue {
  const context = useContext(SheetContext);
  if (!context) {
    throw new Error(`${component} must be used within Sheet`);
  }
  return context;
}

function sheetSidePanelClassName(side: SheetSide): string {
  switch (side) {
    case "right":
      return "absolute inset-y-0 right-0 h-full w-4/5 max-w-[320px] border-l border-border";
    case "left":
      return "absolute inset-y-0 left-0 h-full w-4/5 max-w-[320px] border-r border-border";
    case "bottom":
      return "w-full border-t border-border";
    case "top":
      return "w-full border-b border-border";
    default: {
      const _exhaustive: never = side;
      return _exhaustive;
    }
  }
}

function sheetEnterOffset(side: SheetSide, width: number, height: number): {
  x: number;
  y: number;
} {
  switch (side) {
    case "right":
      return { x: Math.min(width * 0.8, 320), y: 0 };
    case "left":
      return { x: -Math.min(width * 0.8, 320), y: 0 };
    case "bottom":
      return { x: 0, y: height * 0.35 };
    case "top":
      return { x: 0, y: -height * 0.35 };
    default: {
      const _exhaustive: never = side;
      return _exhaustive;
    }
  }
}

function sheetCloseDragMagnitude(side: SheetSide, translationX: number, translationY: number): number {
  switch (side) {
    case "right":
      return Math.max(0, translationX);
    case "left":
      return Math.max(0, -translationX);
    case "bottom":
      return Math.max(0, translationY);
    case "top":
      return Math.max(0, -translationY);
    default: {
      const _exhaustive: never = side;
      return _exhaustive;
    }
  }
}

type SheetProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  className?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

function Sheet({
  className,
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  ...props
}: SheetProps) {
  const [isOpen, setIsOpen] = useControllableState({
    prop: open,
    defaultProp: defaultOpen,
    onChange: onOpenChange,
  });

  return (
    <SheetContext.Provider value={{ open: !!isOpen, setOpen: setIsOpen }}>
      <View data-slot="sheet" className={cn(className)} {...props}>
        {children}
      </View>
    </SheetContext.Provider>
  );
}

type SheetTriggerProps = Omit<ComponentProps<typeof Pressable>, "children"> & {
  children?: ReactNode;
  className?: string;
  asChild?: boolean;
};

function SheetTrigger({
  className,
  children,
  asChild = false,
  disabled,
  onPress,
  ...props
}: SheetTriggerProps) {
  const { setOpen } = useSheetContext("SheetTrigger");
  const Component = composeAsChild(asChild, Pressable);

  const sharedProps = {
    "data-slot": "sheet-trigger",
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

type SheetCloseProps = Omit<ComponentProps<typeof Pressable>, "children"> & {
  children?: ReactNode;
  className?: string;
  asChild?: boolean;
};

function SheetClose({
  className,
  children,
  asChild = false,
  disabled,
  onPress,
  ...props
}: SheetCloseProps) {
  const { setOpen } = useSheetContext("SheetClose");
  const Component = composeAsChild(asChild, Pressable);

  const sharedProps = {
    "data-slot": "sheet-close",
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

type SheetContentProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  className?: string;
  side?: SheetSide;
  showCloseButton?: boolean;
};

function SheetContent({
  className,
  children,
  side = "right",
  showCloseButton = true,
  ...props
}: SheetContentProps) {
  const { open, setOpen } = useSheetContext("SheetContent");
  const reduceMotion = useReduceMotion();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const maxPanelHeight = Math.round(height * 0.7);

  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const dragX = useSharedValue(0);
  const dragY = useSharedValue(0);

  const close = useCallback(() => setOpen(false), [setOpen]);

  /* eslint-disable react-hooks/immutability -- Reanimated shared values in enter + pan gestures */
  useEffect(() => {
    if (!open) {
      dragX.value = 0;
      dragY.value = 0;
      return;
    }
    const offset = sheetEnterOffset(side, width, height);
    if (reduceMotion) {
      translateX.value = 0;
      translateY.value = 0;
      return;
    }
    translateX.value = offset.x;
    translateY.value = offset.y;
    translateX.value = withTiming(0, { duration: SHEET_ENTER_MS });
    translateY.value = withTiming(0, { duration: SHEET_ENTER_MS });
  }, [height, open, reduceMotion, side, translateX, translateY, width]);

  const resetDrag = useCallback(() => {
    dragX.value = withSpring(0);
    dragY.value = withSpring(0);
  }, [dragX, dragY]);

  const pan = Gesture.Pan()
    .onUpdate((event) => {
      const magnitude = sheetCloseDragMagnitude(side, event.translationX, event.translationY);
      const clamped =
        side === "right" || side === "left"
          ? { x: side === "right" ? Math.max(0, event.translationX) : Math.min(0, event.translationX), y: 0 }
          : {
              x: 0,
              y: side === "bottom" ? Math.max(0, event.translationY) : Math.min(0, event.translationY),
            };
      if (magnitude > 0) {
        dragX.value = clamped.x;
        dragY.value = clamped.y;
      }
    })
    .onEnd((event) => {
      const magnitude = sheetCloseDragMagnitude(side, event.translationX, event.translationY);
      if (magnitude >= CLOSE_DRAG_THRESHOLD) {
        runOnJS(close)();
        return;
      }
      runOnJS(resetDrag)();
    });
  /* eslint-enable react-hooks/immutability */

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value + dragX.value },
      { translateY: translateY.value + dragY.value },
    ],
  }));

  const isVertical = side === "bottom" || side === "top";

  return (
    <Modal
      visible={open}
      transparent
      animationType={reduceMotion ? "none" : "fade"}
      onRequestClose={close}
      accessibilityViewIsModal
    >
      <View
        className={cn(
          "flex-1",
          side === "bottom" && "justify-end",
          side === "top" && "justify-start",
        )}
      >
        <Pressable
          className="absolute inset-0 bg-black/50"
          onPress={close}
          accessibilityRole="button"
          accessibilityLabel="Cerrar"
        />
        <GestureDetector gesture={pan}>
          <Animated.View
            data-slot="sheet-content"
            style={[
              animatedStyle,
              isVertical
                ? { maxHeight: maxPanelHeight, paddingBottom: Math.max(insets.bottom, 12) }
                : undefined,
            ]}
            className={cn(
              "flex flex-col gap-4 bg-background shadow-lg",
              sheetSidePanelClassName(side),
              className,
            )}
            {...props}
          >
            {children}
            {showCloseButton ? (
              <Pressable
                data-slot="sheet-close"
                onPress={close}
                accessibilityRole="button"
                accessibilityLabel="Cerrar"
                hitSlop={44}
                className="absolute right-4 top-4 items-center justify-center rounded-xs p-1 opacity-70"
              >
                <Icon icon={X} size="sm" className="text-muted-foreground" />
              </Pressable>
            ) : null}
          </Animated.View>
        </GestureDetector>
      </View>
    </Modal>
  );
}

type SheetHeaderProps = ComponentProps<typeof View>;

function SheetHeader({ className, children, ...props }: SheetHeaderProps) {
  return (
    <View
      data-slot="sheet-header"
      className={cn("flex flex-col gap-1.5 p-4", className)}
      {...props}
    >
      {children}
    </View>
  );
}

type SheetFooterProps = ComponentProps<typeof View>;

function SheetFooter({ className, children, ...props }: SheetFooterProps) {
  return (
    <View
      data-slot="sheet-footer"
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

type SheetTitleProps = ComponentProps<typeof View>;

function SheetTitle({ className, children, ...props }: SheetTitleProps) {
  const textClassName = cn("font-semibold text-foreground", className);

  if (typeof children === "string" || typeof children === "number") {
    return (
      <View data-slot="sheet-title" {...props}>
        <Text className={textClassName} accessibilityRole="header">
          {children}
        </Text>
      </View>
    );
  }

  return (
    <View data-slot="sheet-title" {...props}>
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

type SheetDescriptionProps = ComponentProps<typeof View>;

function SheetDescription({ className, children, ...props }: SheetDescriptionProps) {
  const textClassName = cn("text-sm text-muted-foreground", className);
  return (
    <View data-slot="sheet-description" {...props}>
      {renderDescriptionChildren(textClassName, children)}
    </View>
  );
}

export {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  type SheetSide,
};