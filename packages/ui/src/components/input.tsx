import { useState, type ComponentProps } from "react";
import { TextInput, View } from "react-native";

import { cn } from "../lib/utils";

const PLACEHOLDER_COLOR = "#acaca3";
const VERTICAL_HIT_SLOP = 4;

type InputType = "text" | "email" | "password" | "number" | "tel" | "url";

type InputProps = Omit<ComponentProps<typeof TextInput>, "editable"> & {
  className?: string;
  disabled?: boolean;
  "aria-invalid"?: boolean;
  type?: InputType;
  /** nativeID of the associated Label for accessibilityLabelledBy */
  labelledBy?: string;
};

function keyboardPropsForType(type: InputType): Pick<
  ComponentProps<typeof TextInput>,
  "keyboardType" | "secureTextEntry" | "autoCapitalize" | "autoCorrect"
> {
  switch (type) {
    case "email":
      return {
        keyboardType: "email-address",
        secureTextEntry: false,
        autoCapitalize: "none",
        autoCorrect: false,
      };
    case "password":
      return {
        keyboardType: "default",
        secureTextEntry: true,
        autoCapitalize: "none",
        autoCorrect: false,
      };
    case "number":
      return {
        keyboardType: "numeric",
        secureTextEntry: false,
        autoCapitalize: "none",
        autoCorrect: false,
      };
    case "tel":
      return {
        keyboardType: "phone-pad",
        secureTextEntry: false,
        autoCapitalize: "none",
        autoCorrect: false,
      };
    case "url":
      return {
        keyboardType: "url",
        secureTextEntry: false,
        autoCapitalize: "none",
        autoCorrect: false,
      };
    case "text":
      return {
        keyboardType: "default",
        secureTextEntry: false,
        autoCapitalize: "sentences",
        autoCorrect: true,
      };
    default: {
      const _exhaustive: never = type;
      return _exhaustive;
    }
  }
}

function Input({
  className,
  disabled,
  "aria-invalid": ariaInvalid,
  type = "text",
  labelledBy,
  onFocus,
  onBlur,
  accessibilityState,
  placeholderTextColor = PLACEHOLDER_COLOR,
  ...props
}: InputProps) {
  const [focused, setFocused] = useState(false);
  const invalid = !!ariaInvalid;
  const showRing = focused || invalid;
  const typeProps = keyboardPropsForType(type);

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
        data-slot="input"
        className={cn(
          "h-9 w-full rounded-md border bg-input/30 px-3 text-base text-foreground",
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
        {...typeProps}
        {...props}
      />
    </View>
  );
}

export { Input };
export type { InputProps, InputType };