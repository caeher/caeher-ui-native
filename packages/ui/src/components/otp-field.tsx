import { useEffect, useRef, type ComponentRef } from "react";
import { TextInput, View } from "react-native";

import { useControllableState } from "../lib/use-controllable-state";
import { cn } from "../lib/utils";
import {
  FieldFrame,
  splitField,
  useFieldControl,
  type FieldBaseProps,
} from "./field";

type OTPFieldProps = FieldBaseProps & {
  length?: number;
  groups?: number[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  pattern?: string;
  name?: string;
};

const DEFAULT_PATTERN = "^[0-9]*$";

function isAllowedChar(char: string, pattern: string) {
  if (pattern === DEFAULT_PATTERN || pattern === "^[0-9]$") {
    return /^[0-9]$/.test(char);
  }
  try {
    return new RegExp(pattern.replace("*", "")).test(char);
  } catch {
    return /^[0-9]$/.test(char);
  }
}

function OTPField(props: OTPFieldProps) {
  const [
    base,
    {
      length = 6,
      groups,
      value,
      defaultValue = "",
      onValueChange,
      onComplete,
      pattern = DEFAULT_PATTERN,
    },
  ] = splitField(props);
  const f = useFieldControl(base);
  const invalid = !!f.control["aria-invalid"];
  const sizes = groups?.length ? groups : [length];
  const total = sizes.reduce((a, b) => a + b, 0);
  const segments = sizes.map((groupSize, gi) => ({
    gi,
    start: sizes.slice(0, gi).reduce((sum, n) => sum + n, 0),
    groupSize,
  }));

  const [code, setCode] = useControllableState({
    prop: value,
    defaultProp: defaultValue,
    onChange: onValueChange,
  });

  const refs = useRef<(ComponentRef<typeof TextInput> | null)[]>([]);

  useEffect(() => {
    if (code.length === total && total > 0) {
      onComplete?.(code);
    }
  }, [code, total, onComplete]);

  const focusAt = (index: number) => {
    refs.current[index]?.focus();
  };

  const writeAt = (start: number, chunk: string) => {
    const digits = chunk.split("").filter((c) => isAllowedChar(c, pattern));
    if (digits.length === 0) return;
    const chars = code.padEnd(total, " ").split("");
    let i = start;
    for (const d of digits) {
      if (i >= total) break;
      chars[i] = d;
      i += 1;
    }
    const next = chars.join("").slice(0, total).replace(/ /g, "");
    setCode(next);
    if (i < total) focusAt(i);
    else refs.current[total - 1]?.blur();
  };

  const slotChange = (index: number, text: string) => {
    if (text.length > 1) {
      writeAt(index, text);
      return;
    }
    const ch = text.slice(-1);
    if (ch === "") {
      const chars = code.split("");
      chars[index] = "";
      setCode(chars.join("").slice(0, total));
      return;
    }
    if (!isAllowedChar(ch, pattern)) return;
    const chars = code.padEnd(total, " ").split("");
    chars[index] = ch;
    setCode(chars.join("").slice(0, total).replace(/ /g, ""));
    if (index < total - 1) focusAt(index + 1);
  };

  const slotKeyPress = (index: number, key: string) => {
    if (key !== "Backspace") return;
    const current = code[index] ?? "";
    if (current === "") {
      if (index > 0) {
        const chars = code.split("");
        chars[index - 1] = "";
        setCode(chars.join(""));
        focusAt(index - 1);
      }
    }
  };

  return (
    <FieldFrame {...f.frame}>
      <View className="flex-row flex-wrap items-center gap-2">
        {segments.map(({ gi, start, groupSize }) => (
            <View key={gi} className="flex-row items-center gap-2">
              {gi > 0 ? <View className="w-2" /> : null}
              <View className="flex-row gap-2">
                {Array.from({ length: groupSize }, (_, i) => {
                  const index = start + i;
                  return (
                    <TextInput
                      key={index}
                      ref={(el) => {
                        refs.current[index] = el;
                      }}
                      value={code[index] ?? ""}
                      maxLength={total}
                      editable={!base.disabled}
                      keyboardType="number-pad"
                      autoComplete="one-time-code"
                      textContentType="oneTimeCode"
                      accessibilityLabel={`Dígito ${index + 1}`}
                      accessibilityLabelledBy={f.control.labelledBy}
                      accessibilityState={{
                        disabled: !!base.disabled,
                      }}
                      className={cn(
                        "h-11 w-10 rounded-md border bg-input/30 text-center font-mono text-base text-foreground",
                        invalid ? "border-destructive" : "border-input",
                        base.disabled && "opacity-50",
                      )}
                      onChangeText={(t) => slotChange(index, t)}
                      onKeyPress={({ nativeEvent }) =>
                        slotKeyPress(index, nativeEvent.key)
                      }
                    />
                  );
                })}
              </View>
            </View>
        ))}
      </View>
    </FieldFrame>
  );
}

export { OTPField };
export type { OTPFieldProps };