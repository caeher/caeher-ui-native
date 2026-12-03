// Submenus (DropdownMenuSub*) are omitted: touch UIs have no hover to open nested flyouts.

import { Check, Circle } from "lucide-react-native";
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
import { TOUCH_TARGET } from "../lib/touch-target";
import { useControllableState } from "../lib/use-controllable-state";
import { cn } from "../lib/utils";
import { Separator } from "./separator";

const SIDE_OFFSET = 4;
const MENU_MIN_WIDTH = 180;

type MenuSide = "top" | "bottom";

type TriggerLayout = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type DropdownMenuContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  triggerRef: React.RefObject<ComponentRef<typeof View> | null>;
  layout: TriggerLayout | null;
  setLayout: (layout: TriggerLayout | null) => void;
  side: MenuSide;
  setSide: (side: MenuSide) => void;
  contentHeight: number;
  setContentHeight: (height: number) => void;
  contentWidth: number;
  setContentWidth: (width: number) => void;
  close: () => void;
};

const DropdownMenuContext = createContext<DropdownMenuContextValue | null>(null);

function useDropdownMenuContext(component: string): DropdownMenuContextValue {
  const context = useContext(DropdownMenuContext);
  if (!context) {
    throw new Error(`${component} must be used within DropdownMenu`);
  }
  return context;
}

type DropdownMenuRadioContextValue = {
  value?: string;
  onSelect: (value: string) => void;
  disabled?: boolean;
};

const DropdownMenuRadioContext =
  createContext<DropdownMenuRadioContextValue | null>(null);

function measureTrigger(
  triggerRef: React.RefObject<ComponentRef<typeof View> | null>,
  onMeasured: (layout: TriggerLayout) => void,
) {
  triggerRef.current?.measureInWindow((x, y, width, height) => {
    onMeasured({ x, y, width, height });
  });
}

function renderMenuChildren(
  textClassName: string,
  children: ReactNode,
) {
  return Children.map(children, (child, index) => {
    if (typeof child === "string" || typeof child === "number") {
      return (
        <Text key={index} className={textClassName}>
          {child}
        </Text>
      );
    }
    return child;
  });
}

type DropdownMenuProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  className?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

function DropdownMenu({
  className,
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  ...props
}: DropdownMenuProps) {
  const [isOpen, setIsOpen] = useControllableState({
    prop: open,
    defaultProp: defaultOpen,
    onChange: onOpenChange,
  });
  const triggerRef = useRef<ComponentRef<typeof View> | null>(null);
  const [layout, setLayout] = useState<TriggerLayout | null>(null);
  const [side, setSide] = useState<MenuSide>("bottom");
  const [contentHeight, setContentHeight] = useState(0);
  const [contentWidth, setContentWidth] = useState(MENU_MIN_WIDTH);

  const close = useCallback(() => setIsOpen(false), [setIsOpen]);

  return (
    <DropdownMenuContext.Provider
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
        contentWidth,
        setContentWidth,
        close,
      }}
    >
      <View data-slot="dropdown-menu" className={cn(className)} {...props}>
        {children}
      </View>
    </DropdownMenuContext.Provider>
  );
}

type DropdownMenuTriggerProps = Omit<ComponentProps<typeof Pressable>, "children"> & {
  children?: ReactNode;
  className?: string;
  asChild?: boolean;
};

function DropdownMenuTrigger({
  className,
  children,
  asChild = false,
  disabled,
  onPress,
  ...props
}: DropdownMenuTriggerProps) {
  const { open, setOpen, triggerRef, setLayout } =
    useDropdownMenuContext("DropdownMenuTrigger");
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
    "data-slot": "dropdown-menu-trigger",
    accessibilityRole: "button" as const,
    disabled,
    onPress: handlePress,
    ...props,
  };

  const trigger =
    Component === Slot ? (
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

type DropdownMenuContentProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  className?: string;
};

function DropdownMenuContent({
  className,
  children,
  ...props
}: DropdownMenuContentProps) {
  const {
    open,
    triggerRef,
    layout,
    setLayout,
    side,
    setSide,
    contentHeight,
    setContentHeight,
    contentWidth,
    setContentWidth,
    close,
  } = useDropdownMenuContext("DropdownMenuContent");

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
  const panelWidth = Math.max(
    MENU_MIN_WIDTH,
    contentWidth,
    layout?.width ?? 0,
  );
  const left =
    layout != null
      ? Math.max(8, Math.min(layout.x, windowWidth - panelWidth - 8))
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
          data-slot="dropdown-menu-content"
          accessibilityRole="menu"
          onLayout={(event) => {
            const { width, height } = event.nativeEvent.layout;
            setContentHeight(height);
            setContentWidth(width);
          }}
          style={{
            position: "absolute",
            left,
            top,
            minWidth: MENU_MIN_WIDTH,
          }}
          className={cn(
            "rounded-md border border-border bg-popover py-1",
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

type DropdownMenuItemProps = Omit<ComponentProps<typeof Pressable>, "children"> & {
  children?: ReactNode;
  className?: string;
  destructive?: boolean;
};

function DropdownMenuItem({
  className,
  children,
  destructive = false,
  disabled,
  onPress,
  ...props
}: DropdownMenuItemProps) {
  const { close } = useDropdownMenuContext("DropdownMenuItem");
  const textClassName = cn(
    "text-sm text-popover-foreground",
    destructive && "text-destructive",
  );

  return (
    <Pressable
      data-slot="dropdown-menu-item"
      accessibilityRole="menuitem"
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={(event) => {
        if (disabled) {
          return;
        }
        onPress?.(event);
        close();
      }}
      className={cn(
        "min-h-[44px] flex-row items-center px-3",
        disabled && "opacity-50",
        className,
      )}
      style={{ minHeight: TOUCH_TARGET }}
      {...props}
    >
      {renderMenuChildren(textClassName, children)}
    </Pressable>
  );
}

type DropdownMenuLabelProps = ComponentProps<typeof View>;

function DropdownMenuLabel({ className, children, ...props }: DropdownMenuLabelProps) {
  return (
    <View
      data-slot="dropdown-menu-label"
      className={cn("px-3 py-2", className)}
      accessible={false}
      importantForAccessibility="no"
      {...props}
    >
      {typeof children === "string" || typeof children === "number" ? (
        <Text className="text-xs text-text-soft">{children}</Text>
      ) : (
        children
      )}
    </View>
  );
}

type DropdownMenuSeparatorProps = ComponentProps<typeof Separator>;

function DropdownMenuSeparator({ className, ...props }: DropdownMenuSeparatorProps) {
  return (
    <Separator
      data-slot="dropdown-menu-separator"
      orientation="horizontal"
      className={cn("my-1", className)}
      {...props}
    />
  );
}

type DropdownMenuCheckboxItemProps = Omit<
  ComponentProps<typeof Pressable>,
  "children"
> & {
  children?: ReactNode;
  className?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
};

function DropdownMenuCheckboxItem({
  className,
  children,
  checked,
  defaultChecked = false,
  onCheckedChange,
  disabled,
  onPress,
  ...props
}: DropdownMenuCheckboxItemProps) {
  const [isChecked, setIsChecked] = useControllableState({
    prop: checked,
    defaultProp: defaultChecked,
    onChange: onCheckedChange,
  });

  return (
    <Pressable
      data-slot="dropdown-menu-checkbox-item"
      accessibilityRole="checkbox"
      accessibilityState={{
        checked: !!isChecked,
        disabled: !!disabled,
      }}
      disabled={disabled}
      onPress={(event) => {
        if (disabled) {
          return;
        }
        setIsChecked(!isChecked);
        onPress?.(event);
      }}
      className={cn(
        "min-h-[44px] flex-row items-center gap-2 px-3",
        disabled && "opacity-50",
        className,
      )}
      style={{ minHeight: TOUCH_TARGET }}
      {...props}
    >
      <View className="w-6 items-center justify-center">
        {isChecked ? (
          <Check size={16} className="text-popover-foreground" />
        ) : null}
      </View>
      {renderMenuChildren("text-sm text-popover-foreground", children)}
    </Pressable>
  );
}

type DropdownMenuRadioGroupProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  className?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
};

function DropdownMenuRadioGroup({
  className,
  children,
  value,
  defaultValue,
  onValueChange,
  disabled,
  ...props
}: DropdownMenuRadioGroupProps) {
  const [groupValue, setGroupValue] = useControllableState({
    prop: value,
    defaultProp: defaultValue,
    onChange: onValueChange,
  });

  return (
    <DropdownMenuRadioContext.Provider
      value={{
        value: groupValue,
        onSelect: setGroupValue,
        disabled,
      }}
    >
      <View
        data-slot="dropdown-menu-radio-group"
        accessibilityRole="radiogroup"
        className={cn(className)}
        {...props}
      >
        {children}
      </View>
    </DropdownMenuRadioContext.Provider>
  );
}

type DropdownMenuRadioItemProps = Omit<ComponentProps<typeof Pressable>, "children"> & {
  children?: ReactNode;
  className?: string;
  value: string;
};

function DropdownMenuRadioItem({
  className,
  children,
  value: itemValue,
  disabled: itemDisabled,
  onPress,
  ...props
}: DropdownMenuRadioItemProps) {
  const context = useContext(DropdownMenuRadioContext);
  if (!context) {
    throw new Error("DropdownMenuRadioItem must be used within DropdownMenuRadioGroup");
  }

  const disabled = itemDisabled ?? context.disabled;
  const selected = context.value === itemValue;

  return (
    <Pressable
      data-slot="dropdown-menu-radio-item"
      accessibilityRole="radio"
      accessibilityState={{
        selected,
        disabled: !!disabled,
      }}
      disabled={disabled}
      onPress={(event) => {
        if (disabled) {
          return;
        }
        context.onSelect(itemValue);
        onPress?.(event);
      }}
      className={cn(
        "min-h-[44px] flex-row items-center gap-2 px-3",
        disabled && "opacity-50",
        className,
      )}
      style={{ minHeight: TOUCH_TARGET }}
      {...props}
    >
      <View className="w-6 items-center justify-center">
        {selected ? (
          <Circle size={8} className="fill-popover-foreground text-popover-foreground" />
        ) : null}
      </View>
      {renderMenuChildren("text-sm text-popover-foreground", children)}
    </Pressable>
  );
}

export {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
};