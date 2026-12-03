import { useEffect, useState, type ReactNode } from "react";
import { View, type AccessibilityActionEvent } from "react-native";
import { Minus, Plus } from "lucide-react-native";

import { hitSlopToMinTouch } from "../lib/touch-target";
import { cn } from "../lib/utils";
import { Button } from "./button";
import {
  FieldFrame,
  splitField,
  useFieldControl,
  type FieldBaseProps,
} from "./field";
import { Icon } from "./icon";
import { Input, type InputProps } from "./input";
import { AddonSlot, FieldInputRow } from "./text-field";

type NumberFieldProps = Omit<
  InputProps,
  | "type"
  | "value"
  | "defaultValue"
  | "onChangeText"
  | "grouped"
  | "keyboardType"
> &
  FieldBaseProps & {
    value?: number | null;
    defaultValue?: number;
    onValueChange?: (value: number | undefined) => void;
    min?: number;
    max?: number;
    step?: number;
    showStepper?: boolean;
    prefix?: ReactNode;
    suffix?: ReactNode;
  };

const parseNum = (s: string) =>
  s.trim() === "" || Number.isNaN(Number(s)) ? undefined : Number(s);

function NumberField(props: NumberFieldProps) {
  const [
    base,
    {
      value,
      defaultValue,
      onValueChange,
      min,
      max,
      step = 1,
      showStepper = true,
      prefix,
      suffix,
      onBlur,
      onKeyPress,
      className,
      ...input
    },
  ] = splitField(props);
  const f = useFieldControl(base);
  const invalid = !!f.control["aria-invalid"];
  const [text, setText] = useState(() => String(value ?? defaultValue ?? ""));

  useEffect(() => {
    if (value !== undefined && parseNum(text) !== (value ?? undefined)) {
      // Sincroniza valor controlado externo con el texto mostrado.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setText(value === null ? "" : String(value));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const decimals = (String(step).split(".")[1] ?? "").length;
  const clamp = (n: number) =>
    Math.min(max ?? Infinity, Math.max(min ?? -Infinity, Number(n.toFixed(decimals))));
  const commit = (n: number | undefined) => {
    setText(n === undefined ? "" : String(n));
    onValueChange?.(n);
  };
  const bump = (dir: 1 | -1) =>
    commit(
      clamp(
        (parseNum(text) ??
          (dir === 1 ? (min ?? 0) - step : (max ?? 0) + step)) +
          dir * step,
      ),
    );
  const num = parseNum(text);
  const off = base.disabled;
  const atMin = num !== undefined && min !== undefined && num <= min;
  const atMax = num !== undefined && max !== undefined && num >= max;

  const stepperStart = showStepper ? (
    <AddonSlot>
      <Button
        variant="ghost"
        size="icon-xs"
        shape="rounded"
        accessibilityLabel="Disminuir"
        disabled={off || atMin}
        hitSlop={hitSlopToMinTouch(24, 24)}
        onPress={() => bump(-1)}
      >
        <Icon icon={Minus} size="sm" className="text-text-soft" />
      </Button>
    </AddonSlot>
  ) : null;

  const stepperEnd = showStepper ? (
    <AddonSlot align="end">
      <Button
        variant="ghost"
        size="icon-xs"
        shape="rounded"
        accessibilityLabel="Aumentar"
        disabled={off || atMax}
        hitSlop={hitSlopToMinTouch(24, 24)}
        onPress={() => bump(1)}
      >
        <Icon icon={Plus} size="sm" className="text-text-soft" />
      </Button>
    </AddonSlot>
  ) : null;

  return (
    <FieldFrame {...f.frame}>
      <View
        accessibilityRole="adjustable"
        accessibilityLabel={base.label as string | undefined}
        accessibilityValue={{
          min,
          max,
          now: num,
          text: text || undefined,
        }}
        accessibilityActions={[
          { name: "increment", label: "Aumentar" },
          { name: "decrement", label: "Disminuir" },
        ]}
        onAccessibilityAction={(event: AccessibilityActionEvent) => {
          if (event.nativeEvent.actionName === "increment") bump(1);
          if (event.nativeEvent.actionName === "decrement") bump(-1);
        }}
      >
        <FieldInputRow invalid={invalid} disabled={off}>
          {stepperStart}
          {prefix ? <AddonSlot>{prefix}</AddonSlot> : null}
          <Input
            {...input}
            {...f.control}
            grouped
            type="text"
            keyboardType={decimals ? "decimal-pad" : "number-pad"}
            disabled={off}
            value={text}
            className={cn(showStepper && "text-center", className)}
            onChangeText={(t) => {
              if (!/^-?\d*[.,]?\d*$/.test(t)) return;
              setText(t);
              onValueChange?.(parseNum(t.replace(",", ".")));
            }}
            onBlur={(e) => {
              const n = parseNum(text.replace(",", "."));
              if (n !== undefined) commit(clamp(n));
              onBlur?.(e);
            }}
            onKeyPress={(e) => {
              const key = e.nativeEvent.key;
              if (key === "ArrowUp") bump(1);
              if (key === "ArrowDown") bump(-1);
              onKeyPress?.(e);
            }}
          />
          {suffix ? <AddonSlot align="end">{suffix}</AddonSlot> : null}
          {stepperEnd}
        </FieldInputRow>
      </View>
    </FieldFrame>
  );
}

export { NumberField };
export type { NumberFieldProps };