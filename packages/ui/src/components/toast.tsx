import {
  CircleCheck,
  Info,
  OctagonX,
  TriangleAlert,
  X,
} from "lucide-react-native";
import {
  type ReactNode,
  useCallback,
  useEffect,
  useSyncExternalStore,
} from "react";
import { Pressable, Text, View } from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { hitSlopToMinTouch } from "../lib/touch-target";
import { useReduceMotion } from "../lib/use-reduce-motion";
import { cn } from "../lib/utils";
import { Icon } from "./icon";
import { Spinner } from "./spinner";

const MAX_VISIBLE = 3;
const AUTO_DISMISS_MS = 4_000;

type ToastVariant =
  | "default"
  | "success"
  | "error"
  | "info"
  | "warning"
  | "loading";

type ToastRecord = {
  id: string;
  title: string;
  description?: string;
  variant: ToastVariant;
};

type ToastOptions = {
  description?: string;
};

type ToastPromiseMessages = {
  loading: string;
  success: string;
  error: string;
};

let toastQueue: ToastRecord[] = [];
let idCounter = 0;
const storeListeners = new Set<() => void>();
const dismissTimers = new Map<string, ReturnType<typeof setTimeout>>();

function emitStore() {
  storeListeners.forEach((listener) => listener());
}

function subscribeStore(listener: () => void) {
  storeListeners.add(listener);
  return () => {
    storeListeners.delete(listener);
  };
}

function getToastSnapshot() {
  return toastQueue;
}

function nextToastId() {
  idCounter += 1;
  return String(idCounter);
}

function clearDismissTimer(id: string) {
  const timer = dismissTimers.get(id);
  if (timer !== undefined) {
    clearTimeout(timer);
    dismissTimers.delete(id);
  }
}

function scheduleAutoDismiss(id: string) {
  clearDismissTimer(id);
  const timer = setTimeout(() => {
    dismissToast(id);
  }, AUTO_DISMISS_MS);
  dismissTimers.set(id, timer);
}

function removeFromQueue(ids: string[]) {
  for (const removedId of ids) {
    clearDismissTimer(removedId);
  }
}

function pushToast(record: Omit<ToastRecord, "id"> & { id?: string }): string {
  const id = record.id ?? nextToastId();
  const entry: ToastRecord = {
    id,
    title: record.title,
    description: record.description,
    variant: record.variant,
  };

  const next = [...toastQueue, entry];
  if (next.length > MAX_VISIBLE) {
    const overflow = next.length - MAX_VISIBLE;
    const removedIds = next.slice(0, overflow).map((t) => t.id);
    removeFromQueue(removedIds);
    toastQueue = next.slice(overflow);
  } else {
    toastQueue = next;
  }

  emitStore();
  return id;
}

function updateToast(
  id: string,
  patch: Partial<Pick<ToastRecord, "title" | "description" | "variant">>,
) {
  toastQueue = toastQueue.map((item) =>
    item.id === id ? { ...item, ...patch } : item,
  );
  emitStore();
}

function dismissToast(id?: string) {
  if (id === undefined) {
    for (const item of toastQueue) {
      clearDismissTimer(item.id);
    }
    toastQueue = [];
  } else {
    clearDismissTimer(id);
    toastQueue = toastQueue.filter((item) => item.id !== id);
  }
  emitStore();
}

function showToast(
  title: string,
  variant: ToastVariant,
  options?: ToastOptions,
): string {
  const id = pushToast({
    title,
    description: options?.description,
    variant,
  });
  if (variant !== "loading") {
    scheduleAutoDismiss(id);
  }
  return id;
}

function toastFn(title: string, options?: ToastOptions) {
  return showToast(title, "default", options);
}

toastFn.success = (title: string, options?: ToastOptions) =>
  showToast(title, "success", options);

toastFn.error = (title: string, options?: ToastOptions) =>
  showToast(title, "error", options);

toastFn.info = (title: string, options?: ToastOptions) =>
  showToast(title, "info", options);

toastFn.warning = (title: string, options?: ToastOptions) =>
  showToast(title, "warning", options);

toastFn.dismiss = dismissToast;

toastFn.promise = <T,>(
  promise: Promise<T>,
  messages: ToastPromiseMessages,
): Promise<T> => {
  const id = pushToast({ title: messages.loading, variant: "loading" });
  return promise
    .then((value) => {
      updateToast(id, { title: messages.success, variant: "success" });
      scheduleAutoDismiss(id);
      return value;
    })
    .catch((error: unknown) => {
      updateToast(id, { title: messages.error, variant: "error" });
      scheduleAutoDismiss(id);
      throw error;
    });
};

const toast = toastFn;

type ToastIconConfig = {
  icon?: typeof CircleCheck;
  iconClassName?: string;
  node?: ReactNode;
};

function toastIconForVariant(variant: ToastVariant): ToastIconConfig {
  switch (variant) {
    case "default":
      return {};
    case "success":
      return { icon: CircleCheck, iconClassName: "text-success" };
    case "error":
      return { icon: OctagonX, iconClassName: "text-[#ff6b6b]" };
    case "info":
      return { icon: Info, iconClassName: "text-info" };
    case "warning":
      return { icon: TriangleAlert, iconClassName: "text-warning" };
    case "loading":
      return { node: <Spinner size={16} className="text-foreground" /> };
    default: {
      const exhaustive: never = variant;
      return exhaustive;
    }
  }
}

type ToastItemProps = {
  item: ToastRecord;
  onDismiss: (id: string) => void;
};

function ToastItem({ item, onDismiss }: ToastItemProps) {
  const reduceMotion = useReduceMotion();
  const translateY = useSharedValue(reduceMotion ? 0 : 12);
  const opacity = useSharedValue(reduceMotion ? 1 : 0);

  useEffect(() => {
    if (reduceMotion) {
      return;
    }
    translateY.value = withTiming(0, {
      duration: 200,
      easing: Easing.out(Easing.cubic),
    });
    opacity.value = withTiming(1, { duration: 200 });
  }, [opacity, reduceMotion, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  const iconConfig = toastIconForVariant(item.variant);
  const isError = item.variant === "error";

  return (
    <Animated.View style={animatedStyle}>
      <View
        accessibilityLiveRegion={isError ? "assertive" : "polite"}
        accessibilityRole={isError ? "alert" : undefined}
        className="flex-row items-start gap-3 rounded-lg border border-border bg-popover px-4 py-3"
      >
        {iconConfig.node ? (
          <View className="pt-0.5">{iconConfig.node}</View>
        ) : iconConfig.icon ? (
          <View className="pt-0.5">
            <Icon
              icon={iconConfig.icon}
              size="sm"
              className={iconConfig.iconClassName}
            />
          </View>
        ) : null}

        <View className="min-w-0 flex-1 gap-0.5 pr-6">
          <Text className="text-sm font-medium text-popover-foreground">
            {item.title}
          </Text>
          {item.description ? (
            <Text className="text-xs text-text-soft">{item.description}</Text>
          ) : null}
        </View>

        <Pressable
          onPress={() => onDismiss(item.id)}
          accessibilityRole="button"
          accessibilityLabel="Cerrar"
          hitSlop={hitSlopToMinTouch(16, 16)}
          className="absolute right-3 top-3 rounded-xs p-0.5 opacity-70"
        >
          <Icon icon={X} size="sm" className="text-muted-foreground" />
        </Pressable>
      </View>
    </Animated.View>
  );
}

function Toaster({ className }: { className?: string }) {
  const insets = useSafeAreaInsets();
  const items = useSyncExternalStore(
    subscribeStore,
    getToastSnapshot,
    getToastSnapshot,
  );
  const handleDismiss = useCallback((id: string) => {
    dismissToast(id);
  }, []);

  if (items.length === 0) {
    return null;
  }

  return (
    <View
      pointerEvents="box-none"
      className={cn("absolute inset-x-0 bottom-0 px-4", className)}
      style={{ paddingBottom: Math.max(insets.bottom, 12) }}
    >
      <View pointerEvents="box-none" className="gap-2">
        {items.map((item) => (
          <ToastItem key={item.id} item={item} onDismiss={handleDismiss} />
        ))}
      </View>
    </View>
  );
}

export { Toaster, toast };