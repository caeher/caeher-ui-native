import { useState, type ComponentProps } from "react";
import { Pressable, View } from "react-native";

import { hitSlopToMinTouch } from "../lib/touch-target";
import { useControllableState } from "../lib/use-controllable-state";
import { cn } from "../lib/utils";

type SwitchSize = "default" | "sm";

const SWITCH_METRICS: Record<
  SwitchSize,
  { trackW: number; trackH: number; thumb: number; thumbTravel: string }
> = {
  default: {
    trackW: 32,
    trackH: 18,
    thumb: 16,
    thumbTravel: "translate-x-[14px]",
  },
  sm: {
    trackW: 24,
    trackH: 14,
    thumb: 12,
    thumbTravel: "translate-x-[10px]",
  },
};

type SwitchProps = Omit<
  ComponentProps<typeof Pressable>,
  "children" | "className"
> & {
  className?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  size?: SwitchSize;
};

function Switch({
  className,
  checked,
  defaultChecked = false,
  onCheckedChange,
  disabled,
  size = "default",
  accessibilityState,
  onFocus,
  onBlur,
  onPress,
  ...props
}: SwitchProps) {
  const [focused, setFocused] = useState(false);
  const [isChecked, setIsChecked] = useControllableState({
    prop: checked,
    defaultProp: defaultChecked,
    onChange: onCheckedChange,
  });
  const metrics = SWITCH_METRICS[size];

  return (
    <Pressable
      data-slot="switch"
      data-size={size}
      accessibilityRole="switch"
      accessibilityState={{
        ...accessibilityState,
        checked: !!isChecked,
        disabled: !!disabled,
      }}
      disabled={disabled}
      hitSlop={hitSlopToMinTouch(metrics.trackW, metrics.trackH)}
      className={cn(
        "justify-center rounded-full border border-transparent p-0.5",
        size === "default" ? "h-[18px] w-8" : "h-3.5 w-6",
        isChecked ? "bg-primary" : "bg-input/80",
        focused && "border-ring",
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
        setIsChecked(!isChecked);
        onPress?.(event);
      }}
      {...props}
    >
      <View
        data-slot="switch-thumb"
        className={cn(
          "rounded-full",
          size === "default" ? "size-4" : "size-3",
          isChecked
            ? cn("bg-primary-foreground", metrics.thumbTravel)
            : "translate-x-0 bg-foreground",
        )}
      />
    </Pressable>
  );
}

export { Switch };
export type { SwitchProps, SwitchSize };