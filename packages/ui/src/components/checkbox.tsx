import { Check } from "lucide-react-native";
import { useState, type ComponentProps } from "react";
import { Pressable, View } from "react-native";

import { hitSlopToMinTouch } from "../lib/touch-target";
import { useControllableState } from "../lib/use-controllable-state";
import { cn } from "../lib/utils";

const VISUAL_SIZE = 16;

type CheckboxProps = Omit<
  ComponentProps<typeof Pressable>,
  "children" | "className"
> & {
  className?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  "aria-invalid"?: boolean;
};

function Checkbox({
  className,
  checked,
  defaultChecked = false,
  onCheckedChange,
  disabled,
  "aria-invalid": ariaInvalid,
  accessibilityState,
  onFocus,
  onBlur,
  onPress,
  ...props
}: CheckboxProps) {
  const [focused, setFocused] = useState(false);
  const [isChecked, setIsChecked] = useControllableState({
    prop: checked,
    defaultProp: defaultChecked,
    onChange: onCheckedChange,
  });

  return (
    <Pressable
      data-slot="checkbox"
      accessibilityRole="checkbox"
      accessibilityState={{
        ...accessibilityState,
        checked: !!isChecked,
        disabled: !!disabled,
      }}
      disabled={disabled}
      hitSlop={hitSlopToMinTouch(VISUAL_SIZE, VISUAL_SIZE)}
      className={cn(
        "size-4 shrink-0 items-center justify-center rounded-[4px] border bg-input/30",
        ariaInvalid ? "border-destructive" : "border-input",
        isChecked && "border-primary bg-primary",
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
        setIsChecked(!isChecked);
        onPress?.(event);
      }}
      {...props}
    >
      {isChecked ? (
        <View className="items-center justify-center">
          <Check size={14} className="text-primary-foreground" />
        </View>
      ) : null}
    </Pressable>
  );
}

export { Checkbox };
export type { CheckboxProps };