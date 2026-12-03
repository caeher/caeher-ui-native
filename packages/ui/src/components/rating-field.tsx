import { Pressable, View } from "react-native";
import { Star } from "lucide-react-native";

import { useControllableState } from "../lib/use-controllable-state";
import { hitSlopToMinTouch } from "../lib/touch-target";
import { cn } from "../lib/utils";
import {
  FieldFrame,
  splitField,
  useFieldControl,
  type FieldBaseProps,
} from "./field";
import { Icon } from "./icon";

type RatingFieldProps = FieldBaseProps & {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  max?: number;
  clearable?: boolean;
  name?: string;
  className?: string;
};

function RatingField(props: RatingFieldProps) {
  const [
    base,
    { value, defaultValue = 0, onValueChange, max = 5, clearable = true, className },
  ] = splitField(props);
  const f = useFieldControl(base);
  const [rating, setRating] = useControllableState({
    prop: value,
    defaultProp: defaultValue,
    onChange: onValueChange,
  });

  return (
    <FieldFrame {...f.frame}>
      <View
        accessibilityRole="radiogroup"
        className={cn("flex-row gap-0.5", base.disabled && "opacity-50", className)}
      >
        {Array.from({ length: max }, (_, i) => i + 1).map((n) => {
          const selected = n <= rating;
          return (
            <Pressable
              key={n}
              disabled={base.disabled}
              accessibilityRole="radio"
              accessibilityState={{ selected: rating === n, disabled: !!base.disabled }}
              accessibilityLabel={`${n} de ${max}`}
              hitSlop={hitSlopToMinTouch(20, 20)}
              onPress={() =>
                setRating(clearable && rating === n ? 0 : n)
              }
              className="size-7 items-center justify-center"
            >
              <Icon
                icon={Star}
                size="lg"
                className={cn(selected ? "text-ring" : "text-text-dim")}
                fill={selected ? "currentColor" : "transparent"}
              />
            </Pressable>
          );
        })}
      </View>
    </FieldFrame>
  );
}

export { RatingField };
export type { RatingFieldProps };