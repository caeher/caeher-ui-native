import {
  createContext,
  useContext,
  useMemo,
  type ComponentProps,
  type ReactNode,
} from "react";
import { Pressable, View } from "react-native";

import { hitSlopToMinTouch } from "../lib/touch-target";
import { useControllableState } from "../lib/use-controllable-state";
import { cn } from "../lib/utils";
import { cva, type VariantProps } from "../lib/variants";

type TabsOrientation = "horizontal" | "vertical";

type TabsContextValue = {
  value: string | undefined;
  setValue: (value: string) => void;
  orientation: TabsOrientation;
};

type TabsListContextValue = {
  variant: NonNullable<VariantProps<typeof tabsListVariants>["variant"]>;
};

const TabsContext = createContext<TabsContextValue | null>(null);
const TabsListContext = createContext<TabsListContextValue | null>(null);

const TAB_TRIGGER_MIN_HEIGHT = 44;

const tabsListVariants = cva(
  "inline-flex w-fit items-center justify-center rounded-full p-[3px] text-muted-foreground",
  {
    variants: {
      variant: {
        default: "bg-card",
        line: "gap-1 rounded-none bg-transparent",
      },
      orientation: {
        horizontal: "h-10 flex-row",
        vertical: "h-fit flex-col",
      },
    },
    defaultVariants: {
      variant: "default",
      orientation: "horizontal",
    },
  },
);

type TabsProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  className?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: TabsOrientation;
};

function Tabs({
  className,
  children,
  value,
  defaultValue,
  onValueChange,
  orientation = "horizontal",
  ...props
}: TabsProps) {
  const [tabValue, setTabValue] = useControllableState<string | undefined>({
    prop: value,
    defaultProp: defaultValue,
    onChange: (next) => {
      if (next !== undefined) {
        onValueChange?.(next);
      }
    },
  });

  const contextValue = useMemo(
    () => ({
      value: tabValue,
      setValue: (next: string) => setTabValue(next),
      orientation,
    }),
    [orientation, setTabValue, tabValue],
  );

  return (
    <TabsContext.Provider value={contextValue}>
      <View
        data-slot="tabs"
        data-orientation={orientation}
        className={cn(
          "flex gap-2",
          orientation === "horizontal" ? "flex-col" : "flex-row",
          className,
        )}
        {...props}
      >
        {children}
      </View>
    </TabsContext.Provider>
  );
}

type TabsListProps = Omit<ComponentProps<typeof View>, "children"> &
  VariantProps<typeof tabsListVariants> & {
    children?: ReactNode;
    className?: string;
  };

function TabsList({
  className,
  variant = "default",
  children,
  ...props
}: TabsListProps) {
  const tabsContext = useContext(TabsContext);
  if (!tabsContext) {
    throw new Error("TabsList must be used within Tabs");
  }

  const orientation = tabsContext.orientation;

  return (
    <TabsListContext.Provider value={{ variant: variant ?? "default" }}>
      <View
        data-slot="tabs-list"
        data-variant={variant}
        accessibilityRole="tablist"
        className={cn(tabsListVariants({ variant, orientation }), className)}
        {...props}
      >
        {children}
      </View>
    </TabsListContext.Provider>
  );
}

type TabsTriggerProps = Omit<ComponentProps<typeof Pressable>, "children"> & {
  children?: ReactNode;
  className?: string;
  value: string;
  disabled?: boolean;
};

function TabsTrigger({
  className,
  children,
  value: triggerValue,
  disabled,
  accessibilityState,
  ...props
}: TabsTriggerProps) {
  const tabsContext = useContext(TabsContext);
  const listContext = useContext(TabsListContext);
  if (!tabsContext || !listContext) {
    throw new Error("TabsTrigger must be used within TabsList");
  }

  const selected = tabsContext.value === triggerValue;
  const { orientation } = tabsContext;
  const { variant } = listContext;

  const indicatorPosition =
    orientation === "horizontal"
      ? "absolute inset-x-0 -bottom-[5px] h-0.5 bg-foreground"
      : "absolute inset-y-0 -right-1 w-0.5 bg-foreground";

  return (
    <Pressable
      data-slot="tabs-trigger"
      accessibilityRole="tab"
      accessibilityState={{
        ...accessibilityState,
        selected,
        disabled: !!disabled,
      }}
      disabled={disabled}
      hitSlop={hitSlopToMinTouch(80, 32)}
      onPress={() => tabsContext.setValue(triggerValue)}
      className={cn(
        "relative min-h-11 flex-1 flex-row items-center justify-center gap-1.5 rounded-full border border-transparent px-3.5 py-2",
        orientation === "vertical" && "w-full justify-start",
        "text-xs font-medium text-muted-foreground",
        variant === "default" &&
          selected &&
          "border-input bg-[#31312a] text-[#eeeade]",
        variant === "line" && selected && "bg-transparent text-foreground",
        disabled && "opacity-50",
        className,
      )}
      style={{ minHeight: TAB_TRIGGER_MIN_HEIGHT }}
      {...props}
    >
      {children}
      {variant === "line" && selected ? (
        <View className={indicatorPosition} />
      ) : null}
    </Pressable>
  );
}

type TabsContentProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  className?: string;
  value: string;
  forceMount?: boolean;
};

function TabsContent({
  className,
  children,
  value: contentValue,
  forceMount = false,
  ...props
}: TabsContentProps) {
  const tabsContext = useContext(TabsContext);
  if (!tabsContext) {
    throw new Error("TabsContent must be used within Tabs");
  }

  const selected = tabsContext.value === contentValue;
  if (!selected && !forceMount) {
    return null;
  }

  return (
    <View
      data-slot="tabs-content"
      accessibilityRole={undefined}
      importantForAccessibility={selected ? "yes" : "no-hide-descendants"}
      className={cn("flex-1 text-sm text-foreground", !selected && "hidden", className)}
      {...props}
    >
      {children}
    </View>
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants };
export type { TabsProps, TabsListProps, TabsTriggerProps, TabsContentProps, TabsOrientation };