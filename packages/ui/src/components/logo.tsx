import { useEffect } from "react";
import { Pressable, Text, View, type ViewProps } from "react-native";
import Svg, { Path, Rect } from "react-native-svg";
import Animated, {
  Easing,
  useAnimatedProps,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import { cn } from "../lib/utils";
import { useReduceMotion } from "../lib/use-reduce-motion";

const DEFAULT_INK = "#f0efe9";
const DEFAULT_ACCENT = "#cba879";

const AnimatedRect = Animated.createAnimatedComponent(Rect);

type LogoProps = ViewProps & {
  variant?: "mark" | "lockup" | "mono";
  size?: number;
  ink?: string;
  accent?: string;
  animated?: boolean;
  className?: string;
};

function LogoMark({
  size,
  ink,
  gold,
  animated,
  reduceMotion,
}: {
  size: number;
  ink: string;
  gold: string;
  animated: boolean;
  reduceMotion: boolean;
}) {
  const scaleX = useSharedValue(animated && !reduceMotion ? 0 : 1);

  useEffect(() => {
    if (animated && !reduceMotion) {
      scaleX.value = withTiming(1, {
        duration: 500,
        easing: Easing.out(Easing.cubic),
      });
    }
  }, [animated, reduceMotion, scaleX]);

  const animatedRectProps = useAnimatedProps(() => ({
    transform: `translate(14, 32) scale(${scaleX.value}, 1) translate(-14, -32)`,
  }));

  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      accessibilityLabel="Caeher"
      accessibilityRole="image"
    >
      <Path
        d="M48 32A18 18 0 1 0 43.8 43.6"
        stroke={ink}
        strokeWidth={6}
        strokeLinecap="round"
        fill="none"
      />
      {animated && !reduceMotion ? (
        <AnimatedRect
          x={14}
          y={29}
          width={34}
          height={6}
          rx={1.5}
          fill={gold}
          animatedProps={animatedRectProps}
        />
      ) : (
        <Rect x={14} y={29} width={34} height={6} rx={1.5} fill={gold} />
      )}
    </Svg>
  );
}

function Logo({
  variant = "mark",
  size = 32,
  ink = DEFAULT_INK,
  accent = DEFAULT_ACCENT,
  animated = false,
  className,
  ...props
}: LogoProps) {
  const reduceMotion = useReduceMotion();
  const gold = variant === "mono" ? ink : accent;

  const mark = (
    <LogoMark
      size={size}
      ink={ink}
      gold={gold}
      animated={animated}
      reduceMotion={reduceMotion}
    />
  );

  if (variant !== "lockup") {
    return (
      <View
        data-slot="logo"
        className={cn("flex-row items-center leading-none", className)}
        {...props}
      >
        {mark}
      </View>
    );
  }

  const lockupSize = Math.round(size * 0.62);
  const gap = Math.round(size * 0.3);

  return (
    <View
      data-slot="logo"
      className={cn("flex-row items-center leading-none", className)}
      style={{ gap }}
      {...props}
    >
      {mark}
      <Text
        className="font-mono font-bold"
        style={{
          fontSize: lockupSize,
          letterSpacing: lockupSize * -0.06,
          color: ink,
        }}
      >
        caeher
        <Text style={{ color: gold }}>_</Text>
      </Text>
    </View>
  );
}

type WordmarkProps = ViewProps & {
  name?: string | false;
  logo?: boolean;
  onPress?: () => void;
  className?: string;
};

function Wordmark({
  name = "Cristian Escalante",
  logo = false,
  onPress,
  className,
  ...props
}: WordmarkProps) {
  const content = (
    <>
      {logo ? (
        <Logo size={28} />
      ) : (
        <Text className="font-mono text-2xl font-bold tracking-tight text-[#d7d5c7]">
          ce_
        </Text>
      )}
      {name !== false ? (
        <Text className="text-[15px] font-semibold text-foreground">{name}</Text>
      ) : null}
    </>
  );

  const rootClassName = cn(
    "flex-row items-center gap-2.5",
    className,
  );

  if (onPress) {
    return (
      <Pressable
        data-slot="wordmark"
        accessibilityRole="button"
        onPress={onPress}
        className={cn(rootClassName, "active:opacity-80")}
        {...props}
      >
        {content}
      </Pressable>
    );
  }

  return (
    <View data-slot="wordmark" className={rootClassName} {...props}>
      {content}
    </View>
  );
}

export { Logo, Wordmark };
export type { LogoProps, WordmarkProps };