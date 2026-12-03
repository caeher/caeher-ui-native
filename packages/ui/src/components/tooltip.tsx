import {
  Children,
  Fragment,
  createContext,
  isValidElement,
  useCallback,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type ComponentRef,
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
import { cn } from "../lib/utils";

const LONG_PRESS_DELAY = 400;
const SIDE_OFFSET = 4;

type TooltipLayout = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type TooltipContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerRef: React.RefObject<ComponentRef<typeof View> | null>;
  layout: TooltipLayout | null;
  setLayout: (layout: TooltipLayout | null) => void;
  hint: string | undefined;
  setHint: (hint: string | undefined) => void;
};

const TooltipContext = createContext<TooltipContextValue | null>(null);

function useTooltipContext(component: string): TooltipContextValue {
  const context = useContext(TooltipContext);
  if (!context) {
    throw new Error(`${component} must be used within Tooltip`);
  }
  return context;
}

function textFromChildren(children: ReactNode): string {
  if (typeof children === "string" || typeof children === "number") {
    return String(children);
  }
  if (Array.isArray(children)) {
    return children.map(textFromChildren).join("");
  }
  if (isValidElement<{ children?: ReactNode }>(children) && children.props.children != null) {
    return textFromChildren(children.props.children);
  }
  return "";
}

function measureTrigger(
  triggerRef: React.RefObject<ComponentRef<typeof View> | null>,
  onMeasured: (layout: TooltipLayout) => void,
) {
  triggerRef.current?.measureInWindow((x: number, y: number, width: number, height: number) => {
    onMeasured({ x, y, width, height });
  });
}

type TooltipProviderProps = {
  children?: ReactNode;
};

function TooltipProvider({ children }: TooltipProviderProps) {
  return <Fragment>{children}</Fragment>;
}

type TooltipProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  className?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

function Tooltip({
  className,
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  ...props
}: TooltipProps) {
  const [isOpen, setIsOpen] = useControllableState({
    prop: open,
    defaultProp: defaultOpen,
    onChange: onOpenChange,
  });
  const triggerRef = useRef<ComponentRef<typeof View> | null>(null);
  const [layout, setLayout] = useState<TooltipLayout | null>(null);
  const [hint, setHint] = useState<string | undefined>(undefined);

  return (
    <TooltipContext.Provider
      value={{
        open: !!isOpen,
        setOpen: setIsOpen,
        triggerRef,
        layout,
        setLayout,
        hint,
        setHint,
      }}
    >
      <View data-slot="tooltip" className={cn(className)} {...props}>
        {children}
      </View>
    </TooltipContext.Provider>
  );
}

type TooltipTriggerProps = Omit<ComponentProps<typeof Pressable>, "children"> & {
  children?: ReactNode;
  className?: string;
  asChild?: boolean;
};

function TooltipTrigger({
  className,
  children,
  asChild = false,
  disabled,
  onPress,
  onLongPress,
  onPressOut,
  delayLongPress = LONG_PRESS_DELAY,
  accessibilityHint,
  ...props
}: TooltipTriggerProps) {
  const { setOpen, triggerRef, hint, setLayout } =
    useTooltipContext("TooltipTrigger");
  const Component = composeAsChild(asChild, Pressable);

  const handleLongPress = (event: GestureResponderEvent) => {
    onLongPress?.(event);
    if (disabled) {
      return;
    }
    measureTrigger(triggerRef, setLayout);
    setOpen(true);
  };

  const handlePressOut = (event: GestureResponderEvent) => {
    onPressOut?.(event);
    if (!disabled) {
      setOpen(false);
    }
  };

  const sharedProps = {
    "data-slot": "tooltip-trigger",
    disabled,
    delayLongPress,
    onPress,
    onLongPress: handleLongPress,
    onPressOut: handlePressOut,
    accessibilityHint: accessibilityHint ?? hint,
    ...props,
  };

  const trigger =
    Component === Slot ? (
      <Slot {...sharedProps} className={className}>
        {children}
      </Slot>
    ) : (
      <Pressable
        {...sharedProps}
        className={className}
        accessibilityRole="button"
      >
        {children}
      </Pressable>
    );

  return (
    <View ref={triggerRef} collapsable={false}>
      {trigger}
    </View>
  );
}

type TooltipContentProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  className?: string;
};

function TooltipContent({ className, children, ...props }: TooltipContentProps) {
  const { open, setOpen, layout, setHint } = useTooltipContext("TooltipContent");

  const hintText = textFromChildren(children);

  useLayoutEffect(() => {
    setHint(hintText || undefined);
    return () => setHint(undefined);
  }, [hintText, setHint]);

  const close = useCallback(() => setOpen(false), [setOpen]);

  const [contentWidth, setContentWidth] = useState(0);
  const [contentHeight, setContentHeight] = useState(0);
  const bubbleHeight = contentHeight > 0 ? contentHeight : undefined;

  const left =
    layout != null
      ? layout.x + layout.width / 2 - (contentWidth > 0 ? contentWidth / 2 : 0)
      : 0;
  const top =
    layout != null && bubbleHeight != null
      ? layout.y - SIDE_OFFSET - bubbleHeight
      : layout != null
        ? layout.y - SIDE_OFFSET - 28
        : 0;

  return (
    <Modal
      visible={open}
      transparent
      animationType="none"
      onRequestClose={close}
      accessibilityViewIsModal
    >
      <View className="flex-1">
        <Pressable
          className="absolute inset-0"
          onPress={close}
          accessibilityRole="button"
          accessibilityLabel="Cerrar"
        />
        <View
          pointerEvents="none"
          onLayout={(event) => {
            const { width, height } = event.nativeEvent.layout;
            setContentWidth(width);
            setContentHeight(height);
          }}
          style={{
            position: "absolute",
            left: Math.max(8, left),
            top,
            maxWidth: 240,
          }}
          className={cn(
            "items-center rounded-md bg-foreground px-3 py-1.5",
            className,
          )}
          {...props}
        >
          {typeof children === "string" || typeof children === "number" ? (
            <Text className="text-center text-xs text-background">{children}</Text>
          ) : (
            Children.map(children, (child, index) => {
              if (typeof child === "string" || typeof child === "number") {
                return (
                  <Text key={index} className="text-center text-xs text-background">
                    {child}
                  </Text>
                );
              }
              return child;
            })
          )}
        </View>
      </View>
    </Modal>
  );
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger };