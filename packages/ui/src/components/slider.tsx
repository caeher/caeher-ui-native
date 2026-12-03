import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
} from "react";
import { Pressable, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { runOnJS } from "react-native-reanimated";

import { TOUCH_TARGET, hitSlopToMinTouch } from "../lib/touch-target";
import { useControllableState } from "../lib/use-controllable-state";
import { cn } from "../lib/utils";

const THUMB_VISUAL_SIZE = 16;

function quantizeValue(raw: number, min: number, max: number, step: number): number {
  const clamped = Math.min(max, Math.max(min, raw));
  if (step <= 0) return clamped;
  const stepped = min + Math.round((clamped - min) / step) * step;
  return Math.min(max, Math.max(min, stepped));
}

function getThumbCount(value?: number[], defaultValue?: number[]): number {
  if (value !== undefined) {
    return Math.min(2, Math.max(1, value.length));
  }
  if (defaultValue !== undefined) {
    return Math.min(2, Math.max(1, defaultValue.length));
  }
  return 2;
}

function getDefaultProp(
  thumbCount: number,
  min: number,
  max: number,
  defaultValue?: number[],
): number[] {
  if (defaultValue !== undefined) {
    return defaultValue.slice(0, thumbCount);
  }
  if (thumbCount === 1) {
    return [min];
  }
  return [min, max];
}

function clampThumbAtIndex(
  values: number[],
  index: number,
  raw: number,
  min: number,
  max: number,
  step: number,
): number[] {
  let next = quantizeValue(raw, min, max, step);
  if (values.length === 2) {
    if (index === 0) {
      next = Math.min(next, values[1]);
    } else {
      next = Math.max(next, values[0]);
    }
  }
  const result = [...values];
  result[index] = next;
  return result;
}

function valueToOffset(value: number, min: number, max: number, trackWidth: number): number {
  if (trackWidth <= 0 || max === min) return 0;
  const ratio = (value - min) / (max - min);
  return ratio * trackWidth;
}

type SliderProps = Omit<ComponentProps<typeof View>, "children"> & {
  className?: string;
  value?: number[];
  defaultValue?: number[];
  onValueChange?: (value: number[]) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
};

type SliderThumbProps = {
  index: number;
  thumbValue: number;
  min: number;
  max: number;
  step: number;
  disabled?: boolean;
  trackWidth: number;
  onDrag: (index: number, raw: number) => void;
  accessibilityLabel: string;
};

function SliderThumb({
  index,
  thumbValue,
  min,
  max,
  step,
  disabled,
  trackWidth,
  onDrag,
  accessibilityLabel,
}: SliderThumbProps) {
  const [pressed, setPressed] = useState(false);
  const dragStartRef = useRef(thumbValue);

  const offset = valueToOffset(thumbValue, min, max, trackWidth);

  const beginDrag = useCallback(() => {
    dragStartRef.current = thumbValue;
    setPressed(true);
  }, [thumbValue]);

  const applyDragDelta = useCallback(
    (delta: number) => {
      onDrag(index, dragStartRef.current + delta);
    },
    [index, onDrag],
  );

  const endDrag = useCallback(() => {
    setPressed(false);
  }, []);

  /* eslint-disable react-hooks/refs -- RNGH worklets invoke runOnJS handlers that use drag origin ref */
  const pan = Gesture.Pan()
    .enabled(!disabled)
    .onBegin(() => {
      "worklet";
      runOnJS(beginDrag)();
    })
    .onFinalize(() => {
      "worklet";
      runOnJS(endDrag)();
    })
    .onUpdate((event) => {
      "worklet";
      if (trackWidth <= 0) return;
      const span = max - min;
      const delta = (event.translationX / trackWidth) * span;
      runOnJS(applyDragDelta)(delta);
    });
  /* eslint-enable react-hooks/refs */

  const adjustByStep = useCallback(
    (direction: 1 | -1) => {
      if (disabled) return;
      const next = thumbValue + direction * step;
      onDrag(index, next);
    },
    [disabled, index, onDrag, step, thumbValue],
  );

  const thumbHitSlop = hitSlopToMinTouch(THUMB_VISUAL_SIZE, THUMB_VISUAL_SIZE);

  return (
    <GestureDetector gesture={pan}>
      <Pressable
        className="absolute z-10 items-center justify-center"
        disabled={disabled}
        hitSlop={thumbHitSlop}
        style={{
          width: THUMB_VISUAL_SIZE,
          height: THUMB_VISUAL_SIZE,
          left: offset - THUMB_VISUAL_SIZE / 2,
          top: (TOUCH_TARGET - THUMB_VISUAL_SIZE) / 2,
        }}
      >
        <View
          data-slot="slider-thumb"
          accessibilityRole="adjustable"
          accessibilityLabel={accessibilityLabel}
          accessibilityState={{ disabled: !!disabled }}
          accessibilityValue={{
            min,
            max,
            now: thumbValue,
          }}
          accessibilityActions={[
            { name: "increment", label: "Incrementar" },
            { name: "decrement", label: "Disminuir" },
          ]}
          onAccessibilityAction={(event) => {
            if (disabled) return;
            if (event.nativeEvent.actionName === "increment") {
              adjustByStep(1);
            } else if (event.nativeEvent.actionName === "decrement") {
              adjustByStep(-1);
            }
          }}
          className={cn(
            "size-4 shrink-0 rounded-full border border-primary bg-white shadow-sm",
            pressed && "border-2 border-ring",
            disabled && "opacity-50",
          )}
        />
      </Pressable>
    </GestureDetector>
  );
}

// Vertical orientation exists on web but is not implemented here.
function Slider({
  className,
  value,
  defaultValue,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  disabled,
  ...props
}: SliderProps) {
  const thumbCount = getThumbCount(value, defaultValue);
  const defaultProp = useMemo(
    () => getDefaultProp(thumbCount, min, max, defaultValue),
    [thumbCount, min, max, defaultValue],
  );

  const [values, setValues] = useControllableState<number[]>({
    prop: value,
    defaultProp,
    onChange: onValueChange,
  });

  const resolvedValues = useMemo(() => {
    const base = values.slice(0, thumbCount);
    while (base.length < thumbCount) {
      base.push(base.length === 0 ? min : max);
    }
    return base;
  }, [max, min, thumbCount, values]);

  const [trackWidth, setTrackWidth] = useState(0);
  const valuesRef = useRef(resolvedValues);
  useEffect(() => {
    valuesRef.current = resolvedValues;
  }, [resolvedValues]);

  const rangeMin = Math.min(...resolvedValues);
  const rangeMax = Math.max(...resolvedValues);
  const span = max - min;
  const rangeLeft = span > 0 ? ((rangeMin - min) / span) * 100 : 0;
  const rangeWidth = span > 0 ? ((rangeMax - rangeMin) / span) * 100 : 0;

  const handleDrag = useCallback(
    (index: number, raw: number) => {
      if (disabled) return;
      setValues(
        clampThumbAtIndex(
          valuesRef.current,
          index,
          raw,
          min,
          max,
          step,
        ),
      );
    },
    [disabled, max, min, setValues, step],
  );

  const handleTrackPress = useCallback(
    (locationX: number) => {
      if (disabled || trackWidth <= 0) return;
      const tapped = quantizeValue(
        min + (locationX / trackWidth) * (max - min),
        min,
        max,
        step,
      );
      const nearestIndex =
        resolvedValues.length === 1
          ? 0
          : Math.abs(tapped - resolvedValues[0]) <=
              Math.abs(tapped - resolvedValues[1])
            ? 0
            : 1;
      setValues(
        clampThumbAtIndex(
          resolvedValues,
          nearestIndex,
          tapped,
          min,
          max,
          step,
        ),
      );
    },
    [disabled, max, min, resolvedValues, setValues, step, trackWidth],
  );

  const thumbLabels =
    thumbCount === 2
      ? ["Mínimo", "Máximo"]
      : ["Valor"];

  return (
    <View
      data-slot="slider"
      className={cn(
        "relative w-full",
        disabled && "opacity-50",
        className,
      )}
      style={{ height: TOUCH_TARGET }}
      {...props}
    >
      <Pressable
        accessibilityRole="none"
        disabled={disabled}
        className="absolute inset-0 justify-center"
        onPress={(event) => {
          handleTrackPress(event.nativeEvent.locationX);
        }}
      >
        <View
          data-slot="slider-track"
          onLayout={(event) => {
            setTrackWidth(event.nativeEvent.layout.width);
          }}
          className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
        >
          <View
            data-slot="slider-range"
            className="absolute h-full bg-primary"
            style={{
              left: `${rangeLeft}%`,
              width: `${rangeWidth}%`,
            }}
          />
        </View>
      </Pressable>

      {resolvedValues.map((thumbValue, index) => (
        <SliderThumb
          key={index}
          index={index}
          thumbValue={thumbValue}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          trackWidth={trackWidth}
          onDrag={handleDrag}
          accessibilityLabel={thumbLabels[index] ?? "Valor"}
        />
      ))}

    </View>
  );
}

export { Slider };
export type { SliderProps };