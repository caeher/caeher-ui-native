import type { LucideProps } from "lucide-react-native";
import { Loader2 } from "lucide-react-native";
import { useEffect } from "react";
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

type SpinnerProps = Omit<LucideProps, "size"> & {
  className?: string;
  size?: number;
};

function Spinner({ className, size = 16, ...props }: SpinnerProps) {
  const reduceMotion = useReduceMotion();
  const rotation = useSharedValue(0);

  useEffect(() => {
    if (reduceMotion) {
      cancelAnimation(rotation);
      rotation.value = 0;
      return;
    }

    rotation.value = withRepeat(
      withTiming(360, { duration: 1000, easing: Easing.linear }),
      -1,
      false,
    );

    return () => {
      cancelAnimation(rotation);
    };
  }, [reduceMotion, rotation]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <Animated.View
      accessibilityRole="progressbar"
      accessibilityLabel="Loading"
      accessibilityState={{ busy: true }}
      style={animatedStyle}
    >
      <Loader2
        size={size}
        className={cn("text-foreground", className)}
        {...props}
      />
    </Animated.View>
  );
}

export { Spinner };