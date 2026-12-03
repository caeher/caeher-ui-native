import {
  Children,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type ComponentRef,
  type ReactNode,
} from "react";
import {
  Dimensions,
  Modal,
  Pressable,
  Text,
  View,
  type GestureResponderEvent,
} from "react-native";

import { Slot, composeAsChild } from "../lib/compose";
import { useControllableState } from "../lib/use-controllable-state";
import { cn } from "../lib/utils";

const SIDE_OFFSET = 4;
const POPOVER_WIDTH = 288;

type PopoverSide = "top" | "bottom";

type PopoverLayout = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type PopoverContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerRef: React.RefObject<ComponentRef<typeof View> | null>;
  layout: PopoverLayout | null;
  setLayout: (layout: PopoverLayout | null) => void;
  side: PopoverSide;
  setSide: (side: PopoverSide) => void;
  contentHeight: number;
  setContentHeight: (height: number) => void;
};

const PopoverContext = createContext<PopoverContextValue | null>(null);

function usePopoverContext(component: string): PopoverContextValue {
  const context = useContext(PopoverContext);
  if (!context) {
    throw new Error(`${component} must be used within Popover`);
  }
  return context;
}

function measureTrigger(
  triggerRef: React.RefObject<ComponentRef<typeof View> | null>,
  onMeasured: (layout: PopoverLayout) => void,
) {
  triggerRef.current?.measureInWindow((x: number, y: number, width: number, height: number) => {
    onMeasured({ x, y, width, height });
  });
}

type PopoverProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  className?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

function Popover({
  className,
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  ...props
}: PopoverProps) {
  const [isOpen, setIsOpen] = useControllableState({
    prop: open,
    defaultProp: defaultOpen,
    onChange: onOpenChange,
  });
  const triggerRef = useRef<ComponentRef<typeof View> | null>(null);
  const [layout, setLayout] = useState<PopoverLayout | null>(null);
  const [side, setSide] = useState<PopoverSide>("bottom");
  const [contentHeight, setContentHeight] = useState(0);

  return (
    <PopoverContext.Provider
      value={{
        open: !!isOpen,
        setOpen: setIsOpen,
        triggerRef,
        layout,
        setLayout,
        side,
        setSide,
        contentHeight,
        setContentHeight,
      }}
    >
      <View data-slot="popover" className={cn(className)} {...props}>
        {children}
      </View>
    </PopoverContext.Provider>
  );
}

type PopoverTriggerProps = Omit<ComponentProps<typeof Pressable>, "children"> & {
  children?: ReactNode;
  className?: string;
  asChild?: boolean;
};

function PopoverTrigger({
  className,
  children,
  asChild = false,
  disabled,
  onPress,
  ...props
}: PopoverTriggerProps) {
  const { open, setOpen, triggerRef, setLayout } =
    usePopoverContext("PopoverTrigger");
  const Component = composeAsChild(asChild, Pressable);

  const handlePress = (event: GestureResponderEvent) => {
    onPress?.(event);
    if (disabled) {
      return;
    }
    const next = !open;
    setOpen(next);
    if (next) {
      measureTrigger(triggerRef, setLayout);
    }
  };

  const sharedProps = {
    "data-slot": "popover-trigger",
    accessibilityRole: "button" as const,
    disabled,
    onPress: handlePress,
    ...props,
  };

  const trigger = Component === Slot ? (
    <Slot {...sharedProps} className={className}>
      {children}
    </Slot>
  ) : (
    <Pressable {...sharedProps} className={className}>
      {children}
    </Pressable>
  );

  return (
    <View ref={triggerRef} collapsable={false}>
      {trigger}
    </View>
  );
}

type PopoverContentProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  className?: string;
};

function PopoverContent({ className, children, ...props }: PopoverContentProps) {
  const {
    open,
    setOpen,
    triggerRef,
    layout,
    setLayout,
    side,
    setSide,
    contentHeight,
    setContentHeight,
  } = usePopoverContext("PopoverContent");

  const close = useCallback(() => setOpen(false), [setOpen]);

  useEffect(() => {
    if (!open) {
      return;
    }
    measureTrigger(triggerRef, setLayout);
  }, [open, triggerRef, setLayout]);

  useEffect(() => {
    if (!open || !layout) {
      return;
    }
    const { height: windowHeight } = Dimensions.get("window");
    const spaceBelow =
      windowHeight - (layout.y + layout.height + SIDE_OFFSET);
    const spaceAbove = layout.y - SIDE_OFFSET;
    const needs = contentHeight > 0 ? contentHeight : 120;
    if (spaceBelow < needs && spaceAbove > spaceBelow) {
      setSide("top");
    } else {
      setSide("bottom");
    }
  }, [open, layout, contentHeight, setSide]);

  const { width: windowWidth } = Dimensions.get("window");
  const left =
    layout != null
      ? Math.max(
          8,
          Math.min(
            layout.x + layout.width / 2 - POPOVER_WIDTH / 2,
            windowWidth - POPOVER_WIDTH - 8,
          ),
        )
      : 0;
  const top =
    layout != null
      ? side === "bottom"
        ? layout.y + layout.height + SIDE_OFFSET
        : layout.y - SIDE_OFFSET - (contentHeight > 0 ? contentHeight : 0)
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
          data-slot="popover-content"
          onLayout={(event) => {
            setContentHeight(event.nativeEvent.layout.height);
          }}
          style={{
            position: "absolute",
            left,
            top,
            width: POPOVER_WIDTH,
          }}
          className={cn(
            "rounded-md border border-border bg-popover p-4",
            className,
          )}
          {...props}
        >
          {typeof children === "string" || typeof children === "number" ? (
            <Text className="text-popover-foreground">{children}</Text>
          ) : (
            children
          )}
        </View>
      </View>
    </Modal>
  );
}

type PopoverHeaderProps = ComponentProps<typeof View>;

function PopoverHeader({ className, children, ...props }: PopoverHeaderProps) {
  return (
    <View
      data-slot="popover-header"
      className={cn("flex flex-col gap-1", className)}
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

type PopoverTitleProps = ComponentProps<typeof View>;

function PopoverTitle({ className, children, ...props }: PopoverTitleProps) {
  const textClassName = cn("text-sm font-medium text-popover-foreground", className);

  if (typeof children === "string" || typeof children === "number") {
    return (
      <View data-slot="popover-title" {...props}>
        <Text className={textClassName} accessibilityRole="header">
          {children}
        </Text>
      </View>
    );
  }

  return (
    <View data-slot="popover-title" {...props}>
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

type PopoverDescriptionProps = ComponentProps<typeof View>;

function PopoverDescription({
  className,
  children,
  ...props
}: PopoverDescriptionProps) {
  const textClassName = cn("text-sm text-muted-foreground", className);
  return (
    <View data-slot="popover-description" {...props}>
      {renderDescriptionChildren(textClassName, children)}
    </View>
  );
}

export {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
};