import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  type ComponentProps,
  type ReactNode,
} from "react";
import { Pressable, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { ChevronDown } from "lucide-react-native";

import {
  AnimatedDisclosureContent,
  DISCLOSURE_DURATION_MS,
} from "../lib/animated-disclosure-content";
import { hitSlopToMinTouch } from "../lib/touch-target";
import { useControllableState } from "../lib/use-controllable-state";
import { useReduceMotion } from "../lib/use-reduce-motion";
import { cn } from "../lib/utils";
import { Icon } from "./icon";

const TRIGGER_MIN_HEIGHT = 44;

type AccordionType = "single" | "multiple";

type AccordionContextValue = {
  type: AccordionType;
  openSingle?: string;
  openMultiple: string[];
  toggleItem: (value: string) => void;
  collapsible: boolean;
};

const AccordionContext = createContext<AccordionContextValue | null>(null);

type AccordionSingleProps = {
  type: "single";
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string | undefined) => void;
  collapsible?: boolean;
};

type AccordionMultipleProps = {
  type: "multiple";
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  collapsible?: never;
};

type AccordionProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  className?: string;
} & (AccordionSingleProps | AccordionMultipleProps);

function Accordion({
  className,
  children,
  type,
  value,
  defaultValue,
  onValueChange,
  collapsible = true,
  ...props
}: AccordionProps) {
  const [singleValue, setSingleValue] = useControllableState<string | undefined>({
    prop: type === "single" ? value : undefined,
    defaultProp: type === "single" ? defaultValue : undefined,
    onChange: (next) => {
      if (type === "single") {
        (onValueChange as AccordionSingleProps["onValueChange"])?.(next);
      }
    },
  });

  const [multipleValue, setMultipleValue] = useControllableState<string[]>({
    prop: type === "multiple" ? value : undefined,
    defaultProp: type === "multiple" ? (defaultValue ?? []) : undefined,
    onChange: (next) => {
      if (type === "multiple") {
        (onValueChange as AccordionMultipleProps["onValueChange"])?.(next);
      }
    },
  });

  const toggleItem = useCallback(
    (itemValue: string) => {
      switch (type) {
        case "single": {
          const isOpen = singleValue === itemValue;
          if (isOpen && !collapsible) {
            return;
          }
          setSingleValue(isOpen ? undefined : itemValue);
          return;
        }
        case "multiple": {
          const current = multipleValue ?? [];
          const next = current.includes(itemValue)
            ? current.filter((entry) => entry !== itemValue)
            : [...current, itemValue];
          setMultipleValue(next);
          return;
        }
        default: {
          const _exhaustive: never = type;
          return _exhaustive;
        }
      }
    },
    [collapsible, multipleValue, setMultipleValue, setSingleValue, singleValue, type],
  );

  const contextValue = useMemo(
    (): AccordionContextValue => ({
      type,
      openSingle: singleValue,
      openMultiple: multipleValue ?? [],
      toggleItem,
      collapsible,
    }),
    [collapsible, multipleValue, singleValue, toggleItem, type],
  );

  return (
    <AccordionContext.Provider value={contextValue}>
      <View data-slot="accordion" className={cn("w-full", className)} {...props}>
        {children}
      </View>
    </AccordionContext.Provider>
  );
}

type AccordionItemContextValue = {
  value: string;
  open: boolean;
};

const AccordionItemContext = createContext<AccordionItemContextValue | null>(null);

type AccordionItemProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  className?: string;
  value: string;
};

function AccordionItem({
  className,
  children,
  value: itemValue,
  ...props
}: AccordionItemProps) {
  const accordion = useContext(AccordionContext);
  if (!accordion) {
    throw new Error("AccordionItem must be used within Accordion");
  }

  const open =
    accordion.type === "single"
      ? accordion.openSingle === itemValue
      : accordion.openMultiple.includes(itemValue);

  return (
    <AccordionItemContext.Provider value={{ value: itemValue, open }}>
      <View
        data-slot="accordion-item"
        className={cn("border-b border-border last:border-b-0", className)}
        {...props}
      >
        {children}
      </View>
    </AccordionItemContext.Provider>
  );
}

type AccordionTriggerProps = Omit<ComponentProps<typeof Pressable>, "children"> & {
  children?: ReactNode;
  className?: string;
  disabled?: boolean;
};

function AccordionTrigger({
  className,
  children,
  disabled,
  accessibilityState,
  ...props
}: AccordionTriggerProps) {
  const accordion = useContext(AccordionContext);
  const item = useContext(AccordionItemContext);
  const reduceMotion = useReduceMotion();
  if (!accordion || !item) {
    throw new Error("AccordionTrigger must be used within AccordionItem");
  }

  const rotation = useSharedValue(item.open ? 180 : 0);

  useEffect(() => {
    const target = item.open ? 180 : 0;
    if (reduceMotion) {
      rotation.value = target;
      return;
    }
    rotation.value = withTiming(target, { duration: DISCLOSURE_DURATION_MS });
  }, [item.open, reduceMotion, rotation]);

  const chevronStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <Pressable
      data-slot="accordion-trigger"
      accessibilityRole="button"
      accessibilityState={{
        ...accessibilityState,
        expanded: item.open,
        disabled: !!disabled,
      }}
      disabled={disabled}
      hitSlop={hitSlopToMinTouch(200, TRIGGER_MIN_HEIGHT)}
      onPress={() => accordion.toggleItem(item.value)}
      className={cn(
        "flex min-h-11 flex-1 flex-row items-center justify-between gap-4 rounded-md py-4",
        className,
      )}
      style={{ minHeight: TRIGGER_MIN_HEIGHT }}
      {...props}
    >
      <View className="flex-1 text-sm font-medium text-foreground">{children}</View>
      <Animated.View style={chevronStyle}>
        <Icon icon={ChevronDown} size="sm" className="text-muted-foreground" />
      </Animated.View>
    </Pressable>
  );
}

type AccordionContentProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  className?: string;
};

function AccordionContent({ className, children, ...props }: AccordionContentProps) {
  const item = useContext(AccordionItemContext);
  if (!item) {
    throw new Error("AccordionContent must be used within AccordionItem");
  }

  return (
    <View data-slot="accordion-content" {...props}>
      <AnimatedDisclosureContent
        open={item.open}
        innerClassName={cn("pb-4 text-sm text-muted-foreground", className)}
      >
        {children}
      </AnimatedDisclosureContent>
    </View>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
export type {
  AccordionProps,
  AccordionItemProps,
  AccordionTriggerProps,
  AccordionContentProps,
  AccordionType,
};