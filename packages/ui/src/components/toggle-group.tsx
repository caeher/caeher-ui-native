import {
  createContext,
  useContext,
  type ComponentProps,
  type ReactNode,
} from "react";
import { View } from "react-native";

import { useControllableState } from "../lib/use-controllable-state";
import { cn } from "../lib/utils";
import { type VariantProps } from "../lib/variants";
import { Toggle, toggleVariants } from "./toggle";

type ToggleGroupType = "single" | "multiple";

type ToggleGroupContextValue = VariantProps<typeof toggleVariants> & {
  spacing: number;
  type: ToggleGroupType;
  valueSingle?: string;
  valueMultiple?: string[];
  toggleSingle: (value: string) => void;
  toggleMultiple: (value: string) => void;
};

const ToggleGroupContext = createContext<ToggleGroupContextValue | null>(null);

type ToggleGroupProps = Omit<ComponentProps<typeof View>, "children"> &
  VariantProps<typeof toggleVariants> & {
    children?: ReactNode;
    className?: string;
    type: ToggleGroupType;
    spacing?: number;
    value?: string | string[];
    defaultValue?: string | string[];
    onValueChange?: (value: string | string[] | undefined) => void;
    disabled?: boolean;
  };

function ToggleGroup({
  className,
  variant,
  size,
  spacing = 0,
  type,
  value,
  defaultValue,
  onValueChange,
  children,
  ...props
}: ToggleGroupProps) {
  const [singleValue, setSingleValue] = useControllableState<string | undefined>({
    prop: type === "single" ? (value as string | undefined) : undefined,
    defaultProp:
      type === "single" ? (defaultValue as string | undefined) : undefined,
    onChange: (next) => {
      if (type === "single") {
        onValueChange?.(next);
      }
    },
  });

  const [multipleValue, setMultipleValue] = useControllableState<string[]>({
    prop: type === "multiple" ? (value as string[] | undefined) : undefined,
    defaultProp:
      type === "multiple" ? (defaultValue as string[] | undefined) ?? [] : undefined,
    onChange: (next) => {
      if (type === "multiple") {
        onValueChange?.(next);
      }
    },
  });

  const toggleSingle = (itemValue: string) => {
    const next = singleValue === itemValue ? undefined : itemValue;
    setSingleValue(next);
  };

  const toggleMultiple = (itemValue: string) => {
    const current = multipleValue ?? [];
    const next = current.includes(itemValue)
      ? current.filter((v) => v !== itemValue)
      : [...current, itemValue];
    setMultipleValue(next);
  };

  return (
    <ToggleGroupContext.Provider
      value={{
        variant,
        size,
        spacing,
        type,
        valueSingle: singleValue,
        valueMultiple: multipleValue,
        toggleSingle,
        toggleMultiple,
      }}
    >
      <View
        data-slot="toggle-group"
        data-variant={variant}
        data-size={size}
        data-spacing={spacing}
        className={cn(
          "flex w-fit flex-row items-center",
          spacing === 0 && "gap-0",
          spacing === 0 && variant === "outline" && "rounded-md",
          className,
        )}
        style={spacing > 0 ? { gap: spacing } : undefined}
        {...props}
      >
        {children}
      </View>
    </ToggleGroupContext.Provider>
  );
}

type ToggleGroupItemProps = Omit<
  ComponentProps<typeof Toggle>,
  "pressed" | "defaultPressed" | "onPressedChange"
> & {
  value: string;
};

function ToggleGroupItem({
  className,
  value: itemValue,
  variant,
  size,
  children,
  disabled,
  ...props
}: ToggleGroupItemProps) {
  const context = useContext(ToggleGroupContext);
  if (!context) {
    throw new Error("ToggleGroupItem must be used within ToggleGroup");
  }

  const resolvedVariant = context.variant ?? variant;
  const resolvedSize = context.size ?? size;
  const spacing = context.spacing;
  const pressed =
    context.type === "single"
      ? context.valueSingle === itemValue
      : (context.valueMultiple ?? []).includes(itemValue);

  const spacingZeroClasses =
    spacing === 0
      ? cn(
          "rounded-none",
          resolvedVariant === "outline" && "border-l-0",
          "first:rounded-l-md last:rounded-r-md",
          resolvedVariant === "outline" && "first:border-l",
        )
      : "rounded-md";

  return (
    <Toggle
      data-slot="toggle-group-item"
      variant={resolvedVariant}
      size={resolvedSize}
      pressed={pressed}
      disabled={disabled}
      className={cn("w-auto min-w-0 shrink-0 px-3", spacingZeroClasses, className)}
      onPressedChange={() => {
        if (context.type === "single") {
          context.toggleSingle(itemValue);
        } else {
          context.toggleMultiple(itemValue);
        }
      }}
      {...props}
    >
      {children}
    </Toggle>
  );
}

export { ToggleGroup, ToggleGroupItem };
export type { ToggleGroupProps, ToggleGroupItemProps, ToggleGroupType };