import type { ComponentProps } from "react";
import { useEffect, useState } from "react";
import type { LayoutChangeEvent } from "react-native";
import { View } from "react-native";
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

type SkeletonProps = ComponentProps<typeof View>;

function Skeleton({ className, onLayout, ...props }: SkeletonProps) {
  const reduceMotion = useReduceMotion();
  const [width, setWidth] = useState(0);
  const translateX = useSharedValue(0);

  useEffect(() => {
    if (reduceMotion || width <= 0) {
      cancelAnimation(translateX);
      translateX.value = 0;
      return;
    }

    translateX.value = width;
    translateX.value = withRepeat(
      withTiming(-width * 2, { duration: 1400, easing: Easing.linear }),
      -1,
      false,
    );

    return () => {
      cancelAnimation(translateX);
    };
  }, [reduceMotion, translateX, width]);

  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  function handleLayout(event: LayoutChangeEvent) {
    setWidth(event.nativeEvent.layout.width);
    onLayout?.(event);
  }

  if (reduceMotion) {
    return (
      <View
        data-slot="skeleton"
        className={cn("rounded-md bg-accent", className)}
        onLayout={onLayout}
        {...props}
      />
    );
  }

  return (
    <View
      data-slot="skeleton"
      className={cn("overflow-hidden rounded-md bg-muted", className)}
      onLayout={handleLayout}
      {...props}
    >
      {width > 0 ? (
        <Animated.View
          className="absolute inset-y-0 flex-row"
          style={[{ width: width * 2 }, shimmerStyle]}
        >
          <View className="flex-1 bg-muted" />
          <View className="flex-1 bg-accent" />
          <View className="flex-1 bg-muted" />
        </Animated.View>
      ) : null}
    </View>
  );
}

export { Skeleton };