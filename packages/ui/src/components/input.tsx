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
  /** Sin borde ni anillo; para filas con addons que comparten un solo marco. */
  grouped?: boolean;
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
  grouped = false,
  onFocus,
  onBlur,
  accessibilityState,
  placeholderTextColor = PLACEHOLDER_COLOR,
  ...props
}: InputProps) {
  const [focused, setFocused] = useState(false);
  const invalid = !!ariaInvalid;
  const showRing = !grouped && (focused || invalid);
  const typeProps = keyboardPropsForType(type);

  const textInput = (
    <TextInput
      data-slot="input"
      className={cn(
        grouped
          ? "h-9 min-w-0 flex-1 border-0 bg-transparent px-3 text-base text-foreground"
          : "h-9 w-full rounded-md border bg-input/30 px-3 text-base text-foreground",
        !grouped &&
          (invalid
            ? "border-destructive"
            : focused
              ? "border-ring"
              : "border-input"),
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
  );

  if (grouped) {
    return <View className="min-w-0 flex-1">{textInput}</View>;
  }

  return (
    <View
      className={cn(
        "w-full rounded-md",
        showRing && "p-[3px]",
        invalid && "bg-destructive/40",
        !invalid && focused && "bg-ring/50",
      )}
    >
      {textInput}
    </View>
  );
}

export { Input };
export type { InputProps, InputType };