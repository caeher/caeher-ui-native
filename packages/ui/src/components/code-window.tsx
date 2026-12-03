import { useEffect, type ComponentProps, type ReactNode } from "react";
import {
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

import { cn } from "../lib/utils";
import { hitSlopToMinTouch } from "../lib/touch-target";
import { useControllableState } from "../lib/use-controllable-state";
import { useReduceMotion } from "../lib/use-reduce-motion";

const KEYWORD =
  /(\/\/.*$|"[^"]*"|\b(?:const|export|default|import|from|return|let)\b)/g;

const LINE_NUMBER_WIDTH = 26;

function highlightSegments(line: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let k = 0;
  for (const m of line.matchAll(KEYWORD)) {
    const index = m.index ?? 0;
    if (index > last) {
      out.push(line.slice(last, index));
    }
    const t = m[0];
    const colorClass = t.startsWith("//")
      ? "text-[#6f6f64]"
      : t.startsWith('"')
        ? "text-[#9fc9a2]"
        : "text-ring";
    out.push(
      <Text key={k++} className={colorClass}>
        {t}
      </Text>,
    );
    last = index + t.length;
  }
  if (last < line.length) {
    out.push(line.slice(last));
  }
  return out;
}

function CodeLine({
  line,
  index,
  showCaret,
}: {
  line: string;
  index: number;
  showCaret: boolean;
}) {
  return (
    <View className="flex-row">
      <Text
        className="font-mono text-xs text-[#5f5f56]"
        style={{ width: LINE_NUMBER_WIDTH }}
      >
        {String(index + 1).padStart(2, "0")}
      </Text>
      <View className="min-w-0 flex-1 flex-row flex-wrap items-center">
        <Text className="font-mono text-xs leading-[20px] text-[#a6b6b6]">
          {highlightSegments(line)}
        </Text>
        {showCaret ? <Caret /> : null}
      </View>
    </View>
  );
}

function Caret() {
  const reduceMotion = useReduceMotion();
  const opacity = useSharedValue(1);

  useEffect(() => {
    if (reduceMotion) {
      cancelAnimation(opacity);
      opacity.value = 1;
      return;
    }

    opacity.value = withRepeat(
      withSequence(
        withTiming(0, { duration: 550, easing: Easing.steps(1) }),
        withTiming(1, { duration: 550, easing: Easing.steps(1) }),
      ),
      -1,
      false,
    );

    return () => {
      cancelAnimation(opacity);
    };
  }, [opacity, reduceMotion]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      className="ml-px h-[14px] w-[7px] bg-ring"
      style={animatedStyle}
    />
  );
}

type CodeWindowProps = Omit<ComponentProps<typeof View>, "children"> & {
  title?: string;
  files?: string[];
  activeFile?: string;
  defaultFile?: string;
  onFileChange?: (file: string) => void;
  lines: string[];
  caret?: boolean;
  statusLeft?: string;
  statusRight?: string;
  aside?: ReactNode;
  className?: string;
};

function CodeWindow({
  title = "cristian / workspace",
  files = [],
  activeFile,
  defaultFile,
  onFileChange,
  lines,
  caret = false,
  statusLeft = "TypeScript",
  statusRight = "UTF-8  ·  portfolio",
  aside,
  className,
  ...props
}: CodeWindowProps) {
  const [current, setCurrent] = useControllableState({
    prop: activeFile,
    defaultProp: defaultFile ?? files[0] ?? "",
    onChange: onFileChange,
  });

  const displayFile = current || files[0] || "";

  return (
    <View className={cn("gap-0", className)} {...props}>
      <View
        data-slot="code-window"
        className="overflow-hidden rounded-xl border border-[#302f2a] bg-surface-editor"
      >
        <View className="flex-row items-center border-b border-[#302f2a] bg-[#191917] px-4 py-3">
          <View
            className="w-20 flex-row gap-[7px]"
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          >
            <View className="size-[9px] rounded-full bg-[#3a3a34]" />
            <View className="size-[9px] rounded-full bg-[#3a3a34]" />
            <View className="size-[9px] rounded-full bg-[#3a3a34]" />
          </View>
          <Text
            className="flex-1 text-center font-mono text-[11px] text-text-dim"
            numberOfLines={1}
          >
            {title}
          </Text>
          <Text
            className="w-20 text-right font-mono text-[11px] text-text-dim"
            numberOfLines={1}
          >
            {displayFile}
          </Text>
        </View>

        {files.length > 0 ? (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="border-b border-[#302f2a] bg-[#191917]"
            contentContainerClassName="flex-row"
          >
            {files.map((file) => {
              const selected = file === current;
              return (
                <Pressable
                  key={file}
                  onPress={() => setCurrent(file)}
                  accessibilityRole="tab"
                  accessibilityState={{ selected }}
                  className={cn(
                    "min-h-[44] justify-center border-b-2 px-4 py-2",
                    selected ? "border-ring" : "border-transparent",
                  )}
                  hitSlop={hitSlopToMinTouch(0, 32)}
                >
                  <Text
                    className={cn(
                      "font-mono text-[11px]",
                      selected ? "text-[#d7d5c7]" : "text-text-soft",
                    )}
                  >
                    {file}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        ) : null}

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator
          className="bg-surface-editor"
          contentContainerClassName="min-w-full px-6 py-5"
        >
          <View className="gap-0">
            {lines.map((ln, i) => (
              <CodeLine
                key={i}
                line={ln}
                index={i}
                showCaret={caret && i === lines.length - 1}
              />
            ))}
          </View>
        </ScrollView>

        <View className="flex-row items-center justify-between border-t border-[#302f2a] bg-[#191917] px-4 py-1.5">
          <Text className="font-mono text-[10px] text-text-dim">{statusLeft}</Text>
          <Text className="font-mono text-[10px] text-text-dim">{statusRight}</Text>
        </View>
      </View>

      {aside ? (
        <View className="border-t border-[#302f2a] bg-[#1a1a17] p-6">{aside}</View>
      ) : null}
    </View>
  );
}

export { CodeWindow, type CodeWindowProps };