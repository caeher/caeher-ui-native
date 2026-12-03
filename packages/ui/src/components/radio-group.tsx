import {
  createContext,
  useContext,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import { Pressable, View } from "react-native";

import { hitSlopToMinTouch } from "../lib/touch-target";
import { useControllableState } from "../lib/use-controllable-state";
import { cn } from "../lib/utils";

const VISUAL_SIZE = 16;

type RadioGroupContextValue = {
  value?: string;
  onSelect: (value: string) => void;
  disabled?: boolean;
};

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

type RadioGroupProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  className?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
};

function RadioGroup({
  className,
  children,
  value,
  defaultValue,
  onValueChange,
  disabled,
  ...props
}: RadioGroupProps) {
  const [groupValue, setGroupValue] = useControllableState({
    prop: value,
    defaultProp: defaultValue,
    onChange: onValueChange,
  });

  return (
    <RadioGroupContext.Provider
      value={{
        value: groupValue,
        onSelect: setGroupValue,
        disabled,
      }}
    >
      <View
        data-slot="radio-group"
        accessibilityRole="radiogroup"
        className={cn("flex flex-col gap-3", className)}
        {...props}
      >
        {children}
      </View>
    </RadioGroupContext.Provider>
  );
}

type RadioGroupItemProps = Omit<
  ComponentProps<typeof Pressable>,
  "children" | "className"
> & {
  className?: string;
  value: string;
  disabled?: boolean;
  "aria-invalid"?: boolean;
};

function RadioGroupItem({
  className,
  value: itemValue,
  disabled: itemDisabled,
  "aria-invalid": ariaInvalid,
  accessibilityState,
  onFocus,
  onBlur,
  onPress,
  ...props
}: RadioGroupItemProps) {
  const context = useContext(RadioGroupContext);
  if (!context) {
    throw new Error("RadioGroupItem must be used within RadioGroup");
  }

  const [focused, setFocused] = useState(false);
  const disabled = itemDisabled ?? context.disabled;
  const selected = context.value === itemValue;

  return (
    <Pressable
      data-slot="radio-group-item"
      accessibilityRole="radio"
      accessibilityState={{
        ...accessibilityState,
        selected,
        disabled: !!disabled,
      }}
      disabled={disabled}
      hitSlop={hitSlopToMinTouch(VISUAL_SIZE, VISUAL_SIZE)}
      className={cn(
        "size-4 shrink-0 items-center justify-center rounded-full border bg-input/30",
        ariaInvalid ? "border-destructive" : "border-input",
        focused && !ariaInvalid && "border-ring",
        disabled && "opacity-50",
        className,
      )}
      onFocus={(event) => {
        setFocused(true);
        onFocus?.(event);
      }}
      onBlur={(event) => {
        setFocused(false);
        onBlur?.(event);
      }}
      onPress={(event) => {
        if (disabled) return;
        context.onSelect(itemValue);
        onPress?.(event);
      }}
      {...props}
    >
      {selected ? (
        <View className="size-2 rounded-full bg-primary" />
      ) : null}
    </Pressable>
  );
}

export { RadioGroup, RadioGroupItem };
export type { RadioGroupProps, RadioGroupItemProps };