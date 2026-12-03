import { View } from "react-native";

import { useControllableState } from "../lib/use-controllable-state";
import { cn } from "../lib/utils";
import {
  FieldFrame,
  splitField,
  useFieldControl,
  type FieldBaseProps,
} from "./field";
import { Input } from "./input";
import { AddonSlot, FieldInputRow } from "./text-field";

type ColorFieldProps = FieldBaseProps & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  name?: string;
  placeholder?: string;
  className?: string;
};

function ColorField(props: ColorFieldProps) {
  const [
    base,
    {
      value,
      defaultValue = "#cba879",
      onValueChange,
      placeholder = "#000000",
      className,
      ...input
    },
  ] = splitField(props);
  const f = useFieldControl(base);
  const invalid = !!f.control["aria-invalid"];
  const [color, setColor] = useControllableState({
    prop: value,
    defaultProp: defaultValue,
    onChange: onValueChange,
  });
  const valid = /^#[0-9a-f]{6}$/i.test(color);

  return (
    <FieldFrame {...f.frame}>
      <FieldInputRow invalid={invalid} disabled={base.disabled} className={className}>
        <AddonSlot>
          <View
            className={cn(
              "size-11 rounded-sm border border-border",
              valid ? undefined : "bg-muted",
            )}
            style={valid ? { backgroundColor: color } : undefined}
            accessibilityLabel="Muestra del color"
          />
        </AddonSlot>
        <Input
          {...input}
          {...f.control}
          grouped
          disabled={base.disabled}
          className="font-mono uppercase"
          placeholder={placeholder}
          maxLength={7}
          autoCapitalize="characters"
          autoCorrect={false}
          value={color}
          onChangeText={(text) => setColor(text.toUpperCase())}
        />
      </FieldInputRow>
    </FieldFrame>
  );
}

export { ColorField };
export type { ColorFieldProps };