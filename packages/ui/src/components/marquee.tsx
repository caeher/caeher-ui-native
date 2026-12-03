import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import {
  Pressable,
  ScrollView,
  Text,
  View,
  type LayoutChangeEvent,
} from "react-native";
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

import { useReduceMotion } from "../lib/use-reduce-motion";
import { cn } from "../lib/utils";

type MarqueeProps = Omit<ComponentProps<typeof View>, "children"> & {
  items: ReactNode[];
  /** Segundos por vuelta. */
  speed?: number;
  /** Separación en px entre ítems. */
  gap?: number;
};

const ITEM_TEXT_CLASS =
  "shrink-0 font-mono text-sm text-text-soft";

function MarqueeItem({ item, gapKey }: { item: ReactNode; gapKey: number }) {
  if (typeof item === "string") {
    return (
      <Text key={gapKey} className={ITEM_TEXT_CLASS}>
        {item}
      </Text>
    );
  }
  return <View key={gapKey}>{item}</View>;
}

function MarqueeCopy({
  items,
  gap,
  onLayout,
  hiddenFromA11y,
  style,
}: {
  items: ReactNode[];
  gap: number;
  onLayout?: (event: LayoutChangeEvent) => void;
  hiddenFromA11y?: boolean;
  style?: ComponentProps<typeof View>["style"];
}) {
  return (
    <View
      className="shrink-0 flex-row"
      style={[style, { gap }]}
      onLayout={onLayout}
      accessible={hiddenFromA11y ? false : undefined}
      accessibilityElementsHidden={hiddenFromA11y ? true : undefined}
      importantForAccessibility={hiddenFromA11y ? "no-hide-descendants" : undefined}
    >
      {items.map((item, index) => (
        <MarqueeItem key={index} item={item} gapKey={index} />
      ))}
    </View>
  );
}

function wrapOffset(offset: number, period: number): number {
  if (period <= 0) return 0;
  let x = offset % period;
  if (x > 0) x -= period;
  return x;
}

function Marquee({
  items,
  speed = 30,
  gap = 40,
  className,
  ...props
}: MarqueeProps) {
  const reduceMotion = useReduceMotion();
  const [copyWidth, setCopyWidth] = useState(0);
  const translateX = useSharedValue(0);
  const pausedRef = useRef(false);

  const accessibilityLabel = useMemo(
    () =>
      items
        .filter((item): item is string => typeof item === "string")
        .join(", "),
    [items],
  );

  function runMarquee(fromOffset?: number) {
    if (copyWidth <= 0) return;
    const base =
      fromOffset === undefined ? 0 : wrapOffset(fromOffset, copyWidth);
    translateX.value = base;
    translateX.value = withRepeat(
      withTiming(-copyWidth, {
        duration: speed * 1000,
        easing: Easing.linear,
      }),
      -1,
      false,
    );
  }

  useEffect(() => {
    if (reduceMotion || copyWidth <= 0 || pausedRef.current) {
      cancelAnimation(translateX);
      return;
    }
    runMarquee(0);
    return () => {
      cancelAnimation(translateX);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- shared value timing reacts to copyWidth and speed only
  }, [reduceMotion, copyWidth, speed]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  function handleCopyLayout(event: LayoutChangeEvent) {
    setCopyWidth(event.nativeEvent.layout.width);
  }

  function handlePressIn() {
    pausedRef.current = true;
    cancelAnimation(translateX);
  }

  function handlePressOut() {
    pausedRef.current = false;
    runMarquee(translateX.value);
  }

  if (reduceMotion) {
    return (
      <View
        data-slot="marquee"
        accessibilityLabel={accessibilityLabel || undefined}
        className={cn("overflow-hidden", className)}
        {...props}
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator
          className="overflow-visible"
        >
          <MarqueeCopy items={items} gap={gap} />
        </ScrollView>
      </View>
    );
  }

  return (
    <View
      data-slot="marquee"
      accessibilityLabel={accessibilityLabel || undefined}
      className={cn("overflow-hidden", className)}
      {...props}
    >
      <Pressable
        accessible={false}
        importantForAccessibility="no-hide-descendants"
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
      >
        <Animated.View className="flex-row" style={animatedStyle}>
          <MarqueeCopy items={items} gap={gap} onLayout={handleCopyLayout} />
          <MarqueeCopy
            items={items}
            gap={gap}
            hiddenFromA11y
            style={{ marginLeft: gap }}
          />
        </Animated.View>
      </Pressable>
    </View>
  );
}

export { Marquee };
export type { MarqueeProps };