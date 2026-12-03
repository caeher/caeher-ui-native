import { useState } from "react";
import { Text } from "react-native";

import { cn } from "../lib/utils";
import {
  FieldFrame,
  splitField,
  useFieldControl,
  type FieldBaseProps,
} from "./field";
import { Textarea, type TextareaProps } from "./textarea";

type TextareaFieldProps = TextareaProps &
  FieldBaseProps & {
    showCount?: boolean;
  };

function TextareaField(props: TextareaFieldProps) {
  const [base, { showCount, onChangeText, value, defaultValue, ...area }] =
    splitField(props);
  const f = useFieldControl(base);
  const [len, setLen] = useState(() =>
    String(value ?? defaultValue ?? "").length,
  );
  const shown =
    value !== undefined ? String(value).length : len;

  return (
    <FieldFrame {...f.frame}>
      <Textarea
        {...area}
        {...f.control}
        value={value}
        defaultValue={defaultValue}
        disabled={base.disabled}
        onChangeText={(t) => {
          setLen(t.length);
          onChangeText?.(t);
        }}
      />
      {showCount && area.maxLength !== undefined ? (
        <Text
          importantForAccessibility="no-hide-descendants"
          accessibilityElementsHidden
          className={cn(
            "text-right font-mono text-xs text-text-dim",
            shown >= area.maxLength && "text-destructive",
          )}
        >
          {shown} / {area.maxLength}
        </Text>
      ) : null}
    </FieldFrame>
  );
}

export { TextareaField };
export type { TextareaFieldProps };