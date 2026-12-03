import { useState, type ComponentProps } from "react";
import { TextInput, View } from "react-native";

import { cn } from "../lib/utils";

const PLACEHOLDER_COLOR = "#acaca3";
const VERTICAL_HIT_SLOP = 4;

type TextareaProps = Omit<
  ComponentProps<typeof TextInput>,
  "editable" | "multiline"
> & {
  className?: string;
  disabled?: boolean;
  "aria-invalid"?: boolean;
  /** nativeID of the associated Label for accessibilityLabelledBy */
  labelledBy?: string;
};

function Textarea({
  className,
  disabled,
  "aria-invalid": ariaInvalid,
  labelledBy,
  onFocus,
  onBlur,
  accessibilityState,
  placeholderTextColor = PLACEHOLDER_COLOR,
  ...props
}: TextareaProps) {
  const [focused, setFocused] = useState(false);
  const invalid = !!ariaInvalid;
  const showRing = focused || invalid;

  return (
    <View
      className={cn(
        "w-full rounded-md",
        showRing && "p-[3px]",
        invalid && "bg-destructive/40",
        !invalid && focused && "bg-ring/50",
      )}
    >
      <TextInput
        data-slot="textarea"
        multiline
        textAlignVertical="top"
        className={cn(
          "min-h-16 w-full rounded-md border bg-input/30 px-3 py-2 text-base text-foreground",
          invalid
            ? "border-destructive"
            : focused
              ? "border-ring"
              : "border-input",
          disabled && "opacity-50",
          className,
        )}
        editable={!disabled}
        accessibilityState={{
          ...accessibilityState,
          disabled: !!disabled,
        }}
        accessibilityLabelledBy={labelledBy}
        placeholderTextColor={placeholderTextColor}
        onFocus={(event) => {
          setFocused(true);
          onFocus?.(event);
        }}
        onBlur={(event) => {
          setFocused(false);
          onBlur?.(event);
        }}
        hitSlop={{
          top: VERTICAL_HIT_SLOP,
          bottom: VERTICAL_HIT_SLOP,
        }}
        {...props}
      />
    </View>
  );
}

export { Textarea };
export type { TextareaProps };