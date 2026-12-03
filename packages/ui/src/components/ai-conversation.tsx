import {
  Children,
  isValidElement,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type ComponentRef,
  type ReactNode,
} from "react";
import {
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from "react-native";
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Paperclip,
  RefreshCw,
  Square,
} from "lucide-react-native";

import { useControllableState } from "../lib/use-controllable-state";
import { hitSlopToMinTouch } from "../lib/touch-target";
import { useReduceMotion } from "../lib/use-reduce-motion";
import { cn } from "../lib/utils";
import { Button } from "./button";
import { Logo } from "./logo";
import { Presence } from "./presence";
import { Spinner } from "./spinner";

const PLACEHOLDER_DIM = "#8d8d81";
const SKELETON_WIDTHS = ["92%", "78%", "54%"] as const;

type ViewProps = ComponentProps<typeof View>;

function wrapText(children: ReactNode): ReactNode {
  if (children == null || children === false) {
    return null;
  }
  if (typeof children === "string" || typeof children === "number") {
    return <Text>{children}</Text>;
  }
  if (isValidElement(children)) {
    return children;
  }
  const nodes = Children.toArray(children);
  if (nodes.every((c) => typeof c === "string" || typeof c === "number")) {
    return <Text>{nodes}</Text>;
  }
  return children;
}

type AiLoaderVariant = "shimmer" | "caret" | "dots" | "ring" | "skeleton";

type AiLoaderProps = ViewProps & {
  variant?: AiLoaderVariant;
  label?: string;
};

function ShimmerLabel({ label }: { label: string }) {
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
        withTiming(0.45, { duration: 700, easing: Easing.inOut(Easing.ease) }),
        withTiming(1, { duration: 700, easing: Easing.inOut(Easing.ease) }),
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
    <Animated.View style={animatedStyle}>
      <Text className="text-sm text-muted-foreground">{label}</Text>
    </Animated.View>
  );
}

function LoaderCaret({ blink }: { blink: boolean }) {
  const reduceMotion = useReduceMotion();
  const opacity = useSharedValue(1);

  useEffect(() => {
    if (reduceMotion || !blink) {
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
  }, [blink, opacity, reduceMotion]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      className="h-[14px] w-[7px] bg-ring"
      style={animatedStyle}
    />
  );
}

function LoaderDots() {
  const reduceMotion = useReduceMotion();
  const o1 = useSharedValue(1);
  const o2 = useSharedValue(1);
  const o3 = useSharedValue(1);

  useEffect(() => {
    if (reduceMotion) {
      cancelAnimation(o1);
      cancelAnimation(o2);
      cancelAnimation(o3);
      o1.value = 1;
      o2.value = 1;
      o3.value = 1;
      return;
    }
    const pulse = (shared: { value: number }, delay: number) => {
      shared.value = withDelay(
        delay,
        withRepeat(
          withSequence(
            withTiming(0.35, { duration: 400, easing: Easing.inOut(Easing.ease) }),
            withTiming(1, { duration: 400, easing: Easing.inOut(Easing.ease) }),
          ),
          -1,
          false,
        ),
      );
    };
    pulse(o1, 0);
    pulse(o2, 150);
    pulse(o3, 300);
    return () => {
      cancelAnimation(o1);
      cancelAnimation(o2);
      cancelAnimation(o3);
    };
  }, [o1, o2, o3, reduceMotion]);

  const s1 = useAnimatedStyle(() => ({ opacity: o1.value }));
  const s2 = useAnimatedStyle(() => ({ opacity: o2.value }));
  const s3 = useAnimatedStyle(() => ({ opacity: o3.value }));

  return (
    <View className="h-5 flex-row items-center gap-1">
      <Animated.View className="size-1.5 rounded-full bg-text-soft" style={s1} />
      <Animated.View className="size-1.5 rounded-full bg-text-soft" style={s2} />
      <Animated.View className="size-1.5 rounded-full bg-text-soft" style={s3} />
    </View>
  );
}

function LoaderSkeleton() {
  const reduceMotion = useReduceMotion();

  return (
    <View
      className="w-full max-w-[420px] gap-2"
      accessibilityRole="text"
      accessibilityLabel="Cargando"
    >
      {SKELETON_WIDTHS.map((w) => (
        <View
          key={w}
          className="h-2.5 rounded-[5px] bg-muted"
          style={{ width: w }}
        >
          {!reduceMotion ? (
            <View className="h-full w-full overflow-hidden rounded-[5px]">
              <SkeletonBar />
            </View>
          ) : null}
        </View>
      ))}
    </View>
  );
}

function SkeletonBar() {
  const translateX = useSharedValue(0);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (width <= 0) {
      return;
    }
    translateX.value = withRepeat(
      withTiming(width, { duration: 1400, easing: Easing.linear }),
      -1,
      false,
    );
    return () => {
      cancelAnimation(translateX);
    };
  }, [translateX, width]);

  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View
      className="h-full overflow-hidden"
      onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
    >
      {width > 0 ? (
        <Animated.View
          className="absolute inset-y-0 w-[200%] flex-row"
          style={style}
        >
          <View className="flex-1 bg-muted" />
          <View className="flex-1 bg-accent/60" />
          <View className="flex-1 bg-muted" />
        </Animated.View>
      ) : null}
    </View>
  );
}

function AiLoader({
  variant = "shimmer",
  label = "Pensando…",
  className,
  ...props
}: AiLoaderProps) {
  switch (variant) {
    case "shimmer":
      return (
        <View
          accessibilityRole="text"
          accessibilityLabel={label}
          className={cn(className)}
          {...props}
        >
          <ShimmerLabel label={label} />
        </View>
      );
    case "caret":
      return (
        <View
          accessibilityRole="text"
          accessibilityLabel={label}
          className={cn("flex-row items-center", className)}
          {...props}
        >
          <LoaderCaret blink />
        </View>
      );
    case "dots":
      return (
        <View
          accessibilityRole="text"
          accessibilityLabel={label}
          className={cn(className)}
          {...props}
        >
          <LoaderDots />
        </View>
      );
    case "ring":
      return (
        <View
          accessibilityRole="text"
          accessibilityLabel={label}
          accessibilityLiveRegion="polite"
          className={cn("flex-row items-center gap-2", className)}
          {...props}
        >
          <Spinner size={16} />
          <Text className="text-sm text-muted-foreground">{label}</Text>
        </View>
      );
    case "skeleton":
      return (
        <View className={cn(className)} {...props}>
          <LoaderSkeleton />
        </View>
      );
    default: {
      const exhaustive: never = variant;
      return exhaustive;
    }
  }
}

type AiMessageRole = "user" | "assistant" | "system" | "error";

type AiMessageProps = Omit<ViewProps, "role"> & {
  role?: AiMessageRole;
  name?: string;
  avatar?: ReactNode;
  thinking?: boolean | string;
  streaming?: boolean;
  attachments?: ReactNode;
  footer?: ReactNode;
  onRetry?: () => void;
  children?: ReactNode;
  className?: string;
};

function AiMessage({
  role = "assistant",
  name,
  avatar,
  thinking,
  streaming,
  attachments,
  footer,
  onRetry,
  className,
  children,
  ...props
}: AiMessageProps) {
  const reduceMotion = useReduceMotion();

  if (role === "system") {
    return (
      <View className={cn(className)} {...props}>
        <Text className="text-center font-mono text-xs tracking-wide text-text-dim">
          {typeof children === "string" || typeof children === "number"
            ? children
            : wrapText(children)}
        </Text>
      </View>
    );
  }

  if (role === "user") {
    return (
      <View
        className={cn("flex-col items-end gap-2", className)}
        {...props}
      >
        {attachments ? (
          <View className="flex-row flex-wrap gap-2">{attachments}</View>
        ) : null}
        <View className="max-w-[78%] rounded-[14px] rounded-br-[4px] border border-border bg-secondary px-3.5 py-2.5">
          <Text className="text-[15px] leading-6 text-secondary-foreground">
            {wrapText(children)}
          </Text>
        </View>
      </View>
    );
  }

  const error = role === "error";
  const thinkingLabel =
    typeof thinking === "string" ? thinking : "Pensando…";

  return (
    <View className={cn("flex-row items-start gap-3", className)} {...props}>
      <View
        className={cn(
          "size-[30px] items-center justify-center rounded-lg border border-border-card bg-card",
          error && "border-destructive bg-destructive/10",
        )}
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        {error ? (
          <AlertTriangle size={16} className="text-[#ff6b6b]" />
        ) : (
          (avatar ?? <Logo size={22} />)
        )}
      </View>
      <View className="min-w-0 flex-1 gap-2.5 pt-1">
        {name ? (
          <Text className="font-mono text-xs font-medium uppercase tracking-wide text-text-dim">
            {name}
          </Text>
        ) : null}
        {thinking ? (
          <AiLoader variant="shimmer" label={thinkingLabel} />
        ) : (
          <View className="flex-row flex-wrap items-end">
            <Text
              className={cn(
                "text-[15px] leading-[25px] text-secondary-foreground",
                error && "text-[#ff8a80]",
              )}
            >
              {wrapText(children)}
            </Text>
            {streaming ? <LoaderCaret blink={!reduceMotion} /> : null}
          </View>
        )}
        {error && onRetry ? (
          <Button variant="outline" size="sm" onPress={onRetry}>
            <RefreshCw size={16} className="text-foreground" />
            <Text>Reintentar</Text>
          </Button>
        ) : null}
        {footer}
      </View>
    </View>
  );
}

type AiConversationProps = ViewProps & {
  children?: ReactNode;
  input?: ReactNode;
  autoScroll?: boolean;
  label?: string;
  className?: string;
};

function AiConversation({
  children,
  input,
  autoScroll = true,
  label = "Conversación",
  className,
  ...props
}: AiConversationProps) {
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const stick = useRef(true);
  const [away, setAway] = useState(false);

  const scrollToEnd = useCallback((animated: boolean) => {
    scrollRef.current?.scrollToEnd({ animated });
  }, []);

  const onScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const { contentOffset, contentSize, layoutMeasurement } =
        event.nativeEvent;
      const distanceFromEnd =
        contentSize.height - contentOffset.y - layoutMeasurement.height;
      const scrolledAway = distanceFromEnd > 48;
      stick.current = !scrolledAway;
      setAway(scrolledAway);
    },
    [],
  );

  const onContentSizeChange = useCallback(() => {
    if (autoScroll && stick.current) {
      scrollToEnd(false);
    }
  }, [autoScroll, scrollToEnd]);

  useEffect(() => {
    if (autoScroll && stick.current) {
      scrollToEnd(false);
    }
  }, [autoScroll, children, scrollToEnd]);

  return (
    <View
      className={cn("min-h-0 flex-1 bg-background", className)}
      {...props}
    >
      <ScrollView
        ref={scrollRef}
        className="min-h-0 flex-1"
        accessibilityLabel={label}
        onScroll={onScroll}
        scrollEventThrottle={16}
        onContentSizeChange={onContentSizeChange}
        keyboardShouldPersistTaps="handled"
      >
        <View className="gap-6 px-5 py-6">{children}</View>
      </ScrollView>

      <Presence
        show={away && autoScroll}
        variant="slide-up"
        duration={150}
        className="absolute bottom-[140px] left-0 right-0 z-[2] items-center"
        pointerEvents="box-none"
      >
        <Button
          variant="secondary"
          size="sm"
          onPress={() => scrollToEnd(true)}
          className="shadow-lg"
        >
          <ArrowDown size={16} className="text-foreground" />
          <Text>Ir al final</Text>
        </Button>
      </Presence>

      {input ? <View className="flex-none">{input}</View> : null}
    </View>
  );
}

type AiSuggestionItem =
  | string
  | { label: string; prompt?: string; icon?: ReactNode };

type AiSuggestionsProps = Omit<ViewProps, "children"> & {
  items: AiSuggestionItem[];
  onSelect?: (prompt: string) => void;
  scroll?: boolean;
  className?: string;
};

function SuggestionChip({
  item,
  onPress,
}: {
  item: { label: string; prompt?: string; icon?: ReactNode };
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      hitSlop={hitSlopToMinTouch(0, 32)}
      className="min-h-[44px] flex-row items-center gap-1.5 rounded-full border border-input px-3.5 active:bg-secondary"
    >
      {item.icon}
      <Text className="text-[13px] text-muted-foreground">{item.label}</Text>
    </Pressable>
  );
}

function AiSuggestions({
  items,
  onSelect,
  scroll = false,
  className,
}: AiSuggestionsProps) {
  const chips = items.map((s, index) => {
    const item = typeof s === "string" ? { label: s } : s;
    const prompt = item.prompt ?? item.label;
    return (
      <SuggestionChip
        key={`${item.label}-${index}`}
        item={item}
        onPress={() => onSelect?.(prompt)}
      />
    );
  });

  if (scroll) {
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className={cn(className)}
        contentContainerClassName="flex-row gap-2"
      >
        {chips}
      </ScrollView>
    );
  }

  return (
    <View className={cn("flex-row flex-wrap gap-2", className)}>
      {chips}
    </View>
  );
}

type AiPromptInputStatus = "idle" | "submitted" | "streaming" | "disabled";

type AiPromptInputProps = Omit<ViewProps, "children"> & {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
  status?: AiPromptInputStatus;
  onStop?: () => void;
  onAttach?: () => void;
  placeholder?: string;
  busyPlaceholder?: string;
  attachments?: ReactNode;
  tools?: ReactNode;
  maxHeight?: number;
  label?: string;
  className?: string;
};

function AiPromptInput({
  value,
  defaultValue = "",
  onChange,
  onSubmit,
  status = "idle",
  onStop,
  onAttach,
  placeholder = "Pregunta lo que quieras…",
  busyPlaceholder = "Generando respuesta…",
  attachments,
  tools,
  maxHeight = 200,
  label = "Mensaje",
  className,
  ...props
}: AiPromptInputProps) {
  const [text, setText] = useControllableState({
    prop: value,
    defaultProp: defaultValue,
    onChange,
  });
  const [focused, setFocused] = useState(false);
  const busy = status === "streaming" || status === "submitted";
  const off = status === "disabled";

  const submit = () => {
    const trimmed = text.trim();
    if (busy || off || !trimmed) {
      return;
    }
    onSubmit?.(trimmed);
    if (value === undefined) {
      setText("");
    }
  };

  const showRing = focused && !off;

  return (
    <View className={cn("gap-1.5", className)} {...props}>
      <View
        className={cn(
          "w-full rounded-[14px]",
          showRing && "p-[3px] bg-ring/20",
          off && "opacity-60",
        )}
      >
        <View
          className={cn(
            "gap-1.5 rounded-[14px] border border-input bg-card py-2.5 pl-3.5 pr-2.5",
            showRing && "border-ring",
            !showRing && !off && "border-input",
          )}
        >
          {attachments ? (
            <View className="flex-row flex-wrap gap-2">{attachments}</View>
          ) : null}
          <TextInput
            multiline
            value={text}
            editable={!off}
            accessibilityLabel={label}
            placeholder={busy ? busyPlaceholder : placeholder}
            placeholderTextColor={PLACEHOLDER_DIM}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onChangeText={setText}
            blurOnSubmit={false}
            className="max-w-full py-1 text-[15px] leading-6 text-foreground"
            style={{ maxHeight }}
            textAlignVertical="top"
          />
          <View className="flex-row items-center gap-1">
            {onAttach ? (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Adjuntar archivo"
                disabled={off}
                onPress={onAttach}
                className="size-11 items-center justify-center rounded-full active:bg-secondary"
                hitSlop={hitSlopToMinTouch(20, 20)}
              >
                <Paperclip size={18} className="text-muted-foreground" />
              </Pressable>
            ) : null}
            {tools}
            <View className="min-w-0 flex-1" />
            {busy ? (
              <Button
                variant="outline"
                size="icon-sm"
                accessibilityLabel="Detener"
                onPress={onStop}
              >
                <Square size={14} className="text-foreground" />
              </Button>
            ) : (
              <Button
                size="icon-sm"
                accessibilityLabel="Enviar"
                disabled={off || !text.trim()}
                onPress={submit}
                className="disabled:opacity-35"
              >
                <ArrowUp size={16} strokeWidth={2} className="text-primary-foreground" />
              </Button>
            )}
          </View>
        </View>
      </View>
      <Text
        accessibilityLiveRegion="polite"
        importantForAccessibility={busy ? "yes" : "no-hide-descendants"}
        style={{ position: "absolute", width: 1, height: 1, opacity: 0 }}
      >
        {busy ? "Generando respuesta" : ""}
      </Text>
    </View>
  );
}

export {
  AiConversation,
  AiLoader,
  AiMessage,
  AiPromptInput,
  AiSuggestions,
};
export type {
  AiConversationProps,
  AiLoaderProps,
  AiLoaderVariant,
  AiMessageProps,
  AiMessageRole,
  AiPromptInputProps,
  AiPromptInputStatus,
  AiSuggestionItem,
  AiSuggestionsProps,
};