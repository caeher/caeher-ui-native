import {
  Children,
  isValidElement,
  useEffect,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import { View, type LayoutChangeEvent } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
  type EasingFunction,
  type EasingFunctionFactory,
} from "react-native-reanimated";

import { usePresence } from "../lib/use-presence";
import { useReduceMotion } from "../lib/use-reduce-motion";
import { cn } from "../lib/utils";

const EASE_IN = Easing.bezier(0, 0, 0.2, 1);
const EASE_OUT = Easing.bezier(0.4, 0, 1, 1);

const REVEAL_DURATION_MS = 300;

type PresenceVariant = "fade" | "scale" | "slide-up" | "slide-left" | "slide-right";

type Offset = {
  opacity: number;
  scale: number;
  translateX: number;
  translateY: number;
};

function hiddenOffset(variant: PresenceVariant): Offset {
  switch (variant) {
    case "fade":
      return { opacity: 0, scale: 1, translateX: 0, translateY: 0 };
    case "scale":
      return { opacity: 0, scale: 0.96, translateX: 0, translateY: 0 };
    case "slide-up":
      return { opacity: 0, scale: 1, translateX: 0, translateY: 12 };
    case "slide-left":
      return { opacity: 0, scale: 1, translateX: -16, translateY: 0 };
    case "slide-right":
      return { opacity: 0, scale: 1, translateX: 16, translateY: 0 };
    default: {
      const exhaustive: never = variant;
      return exhaustive;
    }
  }
}

const VISIBLE: Offset = { opacity: 1, scale: 1, translateX: 0, translateY: 0 };

type RevealVariant = "up" | "fade" | "scale" | "left" | "right";

function revealHiddenOffset(variant: RevealVariant): Offset {
  switch (variant) {
    case "up":
      return { opacity: 0, scale: 1, translateX: 0, translateY: 16 };
    case "fade":
      return { opacity: 0, scale: 1, translateX: 0, translateY: 0 };
    case "scale":
      return { opacity: 0, scale: 0.96, translateX: 0, translateY: 0 };
    case "left":
      return { opacity: 0, scale: 1, translateX: -16, translateY: 0 };
    case "right":
      return { opacity: 0, scale: 1, translateX: 16, translateY: 0 };
    default: {
      const exhaustive: never = variant;
      return exhaustive;
    }
  }
}

function applyOffset(
  target: {
    opacity: { value: number };
    scale: { value: number };
    translateX: { value: number };
    translateY: { value: number };
  },
  offset: Offset,
) {
  target.opacity.value = offset.opacity;
  target.scale.value = offset.scale;
  target.translateX.value = offset.translateX;
  target.translateY.value = offset.translateY;
}

function animateOffset(
  values: {
    opacity: { value: number };
    scale: { value: number };
    translateX: { value: number };
    translateY: { value: number };
  },
  offset: Offset,
  duration: number,
  easing: EasingFunction | EasingFunctionFactory,
  delayMs = 0,
) {
  const config = { duration, easing };
  const animate = (shared: { value: number }, to: number) => {
    shared.value =
      delayMs > 0
        ? withDelay(delayMs, withTiming(to, config))
        : withTiming(to, config);
  };
  animate(values.opacity, offset.opacity);
  animate(values.scale, offset.scale);
  animate(values.translateX, offset.translateX);
  animate(values.translateY, offset.translateY);
}

function useMotionValues(initial: Offset) {
  const opacity = useSharedValue(initial.opacity);
  const scale = useSharedValue(initial.scale);
  const translateX = useSharedValue(initial.translateX);
  const translateY = useSharedValue(initial.translateY);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  return { opacity, scale, translateX, translateY, animatedStyle };
}

type PresenceProps = Omit<ComponentProps<typeof View>, "children"> & {
  show: boolean;
  variant?: PresenceVariant;
  duration?: number;
  children?: ReactNode;
  className?: string;
};

function Presence({
  show,
  variant = "fade",
  duration = 200,
  children,
  className,
  ...props
}: PresenceProps) {
  const reduceMotion = useReduceMotion();
  const exitMs = reduceMotion ? 0 : duration;
  const mounted = usePresence(show, exitMs);
  const initial =
    reduceMotion && show ? VISIBLE : hiddenOffset(variant);
  const { opacity, scale, translateX, translateY, animatedStyle } =
    useMotionValues(initial);
  const values = { opacity, scale, translateX, translateY };

  useEffect(() => {
    if (!mounted) {
      return;
    }
    const offset = hiddenOffset(variant);
    if (reduceMotion) {
      applyOffset(values, show ? VISIBLE : offset);
      return;
    }
    if (show) {
      applyOffset(values, offset);
      animateOffset(values, VISIBLE, duration, EASE_IN);
      return;
    }
    animateOffset(values, offset, duration, EASE_OUT);
    // Shared values from useSharedValue are stable references.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [duration, mounted, reduceMotion, show, variant]);

  if (!mounted) {
    return null;
  }

  return (
    <Animated.View
      data-slot="presence"
      className={cn(className)}
      style={animatedStyle}
      {...props}
    >
      {children}
    </Animated.View>
  );
}

type RevealProps = Omit<ComponentProps<typeof View>, "children"> & {
  variant?: RevealVariant;
  delay?: number;
  onView?: boolean;
  children?: ReactNode;
  className?: string;
};

function Reveal({
  variant = "up",
  delay = 0,
  onView = false,
  children,
  className,
  onLayout,
  ...props
}: RevealProps) {
  const reduceMotion = useReduceMotion();
  const [active, setActive] = useState(!onView);
  const initial = reduceMotion ? VISIBLE : revealHiddenOffset(variant);
  const { opacity, scale, translateX, translateY, animatedStyle } =
    useMotionValues(initial);
  const values = { opacity, scale, translateX, translateY };

  useEffect(() => {
    const offset = revealHiddenOffset(variant);
    if (reduceMotion) {
      applyOffset(values, VISIBLE);
      return;
    }
    if (!active) {
      applyOffset(values, offset);
      return;
    }
    applyOffset(values, offset);
    animateOffset(values, VISIBLE, REVEAL_DURATION_MS, EASE_IN, delay);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, delay, reduceMotion, variant]);

  const handleLayout = (event: LayoutChangeEvent) => {
    onLayout?.(event);
    if (reduceMotion || !onView || active) {
      return;
    }
    setActive(true);
  };

  return (
    <Animated.View
      data-slot="reveal"
      className={cn(className)}
      style={animatedStyle}
      onLayout={handleLayout}
      {...props}
    >
      {children}
    </Animated.View>
  );
}

type StaggerProps = Omit<ComponentProps<typeof View>, "children"> & {
  variant?: RevealVariant;
  step?: number;
  delay?: number;
  children?: ReactNode;
  className?: string;
};

function Stagger({
  variant,
  step = 70,
  delay = 0,
  children,
  className,
  ...props
}: StaggerProps) {
  let index = 0;

  return (
    <View data-slot="stagger" className={cn(className)} {...props}>
      {Children.map(children, (child) => {
        if (child === null || child === undefined || child === false) {
          return null;
        }
        const childDelay = delay + step * index++;
        const key =
          isValidElement(child) && child.key != null ? child.key : childDelay;
        return (
          <Reveal key={key} variant={variant} delay={childDelay}>
            {child}
          </Reveal>
        );
      })}
    </View>
  );
}

export { Presence, Reveal, Stagger };
export type { PresenceProps, PresenceVariant, RevealProps, RevealVariant, StaggerProps };