import { useEffect, useState, type ReactNode } from "react";
import { View, type LayoutChangeEvent } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import { useReduceMotion } from "./use-reduce-motion";
import { cn } from "./utils";

const DISCLOSURE_DURATION_MS = 200;

type AnimatedDisclosureContentProps = {
  open: boolean;
  children: ReactNode;
  className?: string;
  innerClassName?: string;
};

function AnimatedDisclosureContent({
  open,
  children,
  className,
  innerClassName,
}: AnimatedDisclosureContentProps) {
  const reduceMotion = useReduceMotion();
  const animatedHeight = useSharedValue(0);
  const [measuredHeight, setMeasuredHeight] = useState(0);

  useEffect(() => {
    const target = open ? measuredHeight : 0;
    if (reduceMotion) {
      animatedHeight.value = target;
      return;
    }
    animatedHeight.value = withTiming(target, { duration: DISCLOSURE_DURATION_MS });
  }, [animatedHeight, measuredHeight, open, reduceMotion]);

  const onContentLayout = (event: LayoutChangeEvent) => {
    const nextHeight = event.nativeEvent.layout.height;
    if (nextHeight !== measuredHeight) {
      setMeasuredHeight(nextHeight);
    }
  };

  const containerStyle = useAnimatedStyle(() => ({
    height: animatedHeight.value,
    overflow: "hidden" as const,
  }));

  return (
    <Animated.View style={containerStyle} className={cn("overflow-hidden", className)}>
      <View onLayout={onContentLayout} className={innerClassName}>
        {children}
      </View>
    </Animated.View>
  );
}

export { AnimatedDisclosureContent, DISCLOSURE_DURATION_MS };