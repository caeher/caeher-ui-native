import * as Clipboard from "expo-clipboard";
import {
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  File,
  Image as ImageIcon,
  Link,
  RefreshCw,
  Share2,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  TriangleAlert,
  X,
} from "lucide-react-native";
import { useCallback, useEffect, useState, type ComponentProps, type ReactNode } from "react";
import {
  Image,
  Linking,
  Pressable,
  Text,
  View,
} from "react-native";
import Svg, { Circle } from "react-native-svg";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import { DISCLOSURE_DURATION_MS } from "../lib/animated-disclosure-content";
import { hitSlopToMinTouch, TOUCH_TARGET } from "../lib/touch-target";
import { useControllableState } from "../lib/use-controllable-state";
import { useReduceMotion } from "../lib/use-reduce-motion";
import { cn } from "../lib/utils";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./collapsible";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";

const TRIGGER_MIN_HEIGHT = TOUCH_TARGET;
const RING_RADIUS = 9;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;
const RING_TRACK = "#282825";
const RING_PROGRESS = "#f0efe9";
const RING_WARN = "#cba879";
const COPY_FEEDBACK_MS = 2000;

const fmtK = (n: number) =>
  n >= 1000
    ? `${(Math.round(n / 100) / 10).toString().replace(".", ",")} k`
    : String(n);

function hostname(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

function isHttpUrl(url: string) {
  try {
    const protocol = new URL(url).protocol;
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}

function DisclosureChevron({ open }: { open: boolean }) {
  const reduceMotion = useReduceMotion();
  const rotation = useSharedValue(open ? 180 : 0);

  useEffect(() => {
    const target = open ? 180 : 0;
    if (reduceMotion) {
      rotation.value = target;
      return;
    }
    rotation.value = withTiming(target, { duration: DISCLOSURE_DURATION_MS });
  }, [open, reduceMotion, rotation]);

  const chevronStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <Animated.View style={chevronStyle}>
      <ChevronDown size={13} className="text-muted-foreground" />
    </Animated.View>
  );
}

type ActionIconProps = Omit<ComponentProps<typeof Pressable>, "children"> & {
  label: string;
  selected?: boolean;
  children: ReactNode;
};

function ActionIcon({
  label,
  selected,
  children,
  className,
  accessibilityState,
  ...props
}: ActionIconProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{
        ...accessibilityState,
        selected: selected ?? accessibilityState?.selected,
      }}
      hitSlop={hitSlopToMinTouch(28, 28)}
      className={cn(
        "min-h-11 min-w-11 items-center justify-center rounded-md active:bg-accent",
        selected && "bg-accent",
        className,
      )}
      {...props}
    >
      {children}
    </Pressable>
  );
}

type AiCitationProps = ComponentProps<typeof Pressable> & {
  n: number;
  title?: string;
};

function AiCitation({ n, title, className, onPress, ...props }: AiCitationProps) {
  const label = `Fuente ${n}${title ? `: ${title}` : ""}`;

  return (
    <Pressable
      data-slot="ai-citation"
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={hitSlopToMinTouch(18, 18)}
      onPress={onPress}
      className={cn(
        "h-[18px] min-w-[18px] items-center justify-center rounded-full bg-ring/15 px-[5px]",
        className,
      )}
      {...props}
    >
      <Text className="font-mono text-[11px] font-semibold text-ring">{n}</Text>
    </Pressable>
  );
}

type AiSource = { title: string; url: string; domain?: string };

type AiSourcesProps = Omit<ComponentProps<typeof View>, "children"> & {
  sources: AiSource[];
  defaultOpen?: boolean;
};

function AiSources({
  sources,
  defaultOpen = false,
  className,
  ...props
}: AiSourcesProps) {
  const [open, setOpen] = useControllableState({ defaultProp: defaultOpen });
  const countLabel =
    sources.length === 1 ? "Usó 1 fuente" : `Usó ${sources.length} fuentes`;

  return (
    <Collapsible
      data-slot="ai-sources"
      open={open}
      onOpenChange={setOpen}
      className={className}
      {...props}
    >
      <CollapsibleTrigger
        className="min-h-11 flex-row items-center gap-2 py-0.5"
        style={{ minHeight: TRIGGER_MIN_HEIGHT }}
        hitSlop={hitSlopToMinTouch(280, TRIGGER_MIN_HEIGHT)}
      >
        <Link size={14} className="text-muted-foreground" />
        <Text className="text-sm text-muted-foreground">{countLabel}</Text>
        <View className="flex-1" />
        <DisclosureChevron open={!!open} />
      </CollapsibleTrigger>
      <CollapsibleContent className="pb-0">
        <View className="mt-2 gap-2">
          {sources.map((source, index) => {
            const dom = source.domain ?? hostname(source.url);
            const initial = (dom.charAt(0) || "·").toUpperCase();
            return (
              <Pressable
                key={`${source.url}-${index}`}
                accessibilityRole="link"
                accessibilityLabel={`${source.title}, ${dom}`}
                onPress={() => {
                  if (isHttpUrl(source.url)) {
                    void Linking.openURL(source.url);
                  }
                }}
                className="flex-row items-center gap-2.5 rounded-lg border border-border-card bg-card px-3 py-2.5 active:bg-muted"
              >
                <View className="size-6 items-center justify-center rounded-md bg-tag">
                  <Text className="font-mono text-xs font-semibold text-tag-foreground">
                    {initial}
                  </Text>
                </View>
                <View className="min-w-0 flex-1">
                  <Text
                    className="text-[13px] font-semibold text-foreground"
                    numberOfLines={1}
                  >
                    {source.title}
                  </Text>
                  <Text className="font-mono text-xs text-text-dim">
                    {index + 1} · {dom}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </View>
      </CollapsibleContent>
    </Collapsible>
  );
}

type Rating = "up" | "down" | null;

type AiActionsProps = Omit<ComponentProps<typeof View>, "children"> & {
  text?: string;
  rating?: Rating;
  defaultRating?: Rating;
  onRate?: (rating: Rating) => void;
  onCopy?: () => void;
  onRegenerate?: () => void;
  onShare?: () => void;
  children?: ReactNode;
  className?: string;
};

function AiActions({
  text,
  rating,
  defaultRating = null,
  onRate,
  onCopy,
  onRegenerate,
  onShare,
  className,
  children,
  ...props
}: AiActionsProps) {
  const [copied, setCopied] = useState(false);
  const [value, setValue] = useControllableState<Rating>({
    prop: rating,
    defaultProp: defaultRating,
    onChange: onRate,
  });

  const handleCopy = useCallback(async () => {
    if (text === undefined) {
      return;
    }
    try {
      await Clipboard.setStringAsync(text);
      setCopied(true);
      setTimeout(() => setCopied(false), COPY_FEEDBACK_MS);
    } catch {
      /* ignore clipboard errors */
    }
    onCopy?.();
  }, [onCopy, text]);

  return (
    <View
      data-slot="ai-actions"
      accessibilityRole="toolbar"
      accessibilityLabel="Acciones de la respuesta"
      className={cn("flex-row items-center", className)}
      {...props}
    >
      {text !== undefined ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={copied ? "Copiado" : "Copiar"}
          hitSlop={hitSlopToMinTouch(72, 28)}
          onPress={() => void handleCopy()}
          className="min-h-11 flex-row items-center gap-1.5 rounded-md px-2 active:bg-accent"
        >
          {copied ? (
            <Check size={16} className="text-foreground" />
          ) : (
            <Copy size={16} className="text-muted-foreground" />
          )}
          <Text className="text-xs font-medium text-text-soft">
            {copied ? "Copiado" : "Copiar"}
          </Text>
        </Pressable>
      ) : null}
      <ActionIcon
        label="Buena respuesta"
        selected={value === "up"}
        onPress={() => setValue(value === "up" ? null : "up")}
      >
        <ThumbsUp
          size={16}
          className={value === "up" ? "text-foreground" : "text-muted-foreground"}
        />
      </ActionIcon>
      <ActionIcon
        label="Mala respuesta"
        selected={value === "down"}
        onPress={() => setValue(value === "down" ? null : "down")}
      >
        <ThumbsDown
          size={16}
          className={value === "down" ? "text-foreground" : "text-muted-foreground"}
        />
      </ActionIcon>
      {onRegenerate ? (
        <ActionIcon label="Regenerar" onPress={onRegenerate}>
          <RefreshCw size={16} className="text-muted-foreground" />
        </ActionIcon>
      ) : null}
      {onShare ? (
        <ActionIcon label="Compartir" onPress={onShare}>
          <Share2 size={16} className="text-muted-foreground" />
        </ActionIcon>
      ) : null}
      {children}
    </View>
  );
}

type AiBranchProps = Omit<ComponentProps<typeof View>, "children"> & {
  total: number;
  index?: number;
  defaultIndex?: number;
  onChange?: (index: number) => void;
  className?: string;
};

function AiBranch({
  total,
  index,
  defaultIndex = 0,
  onChange,
  className,
  ...props
}: AiBranchProps) {
  const [i, setI] = useControllableState({
    prop: index,
    defaultProp: defaultIndex,
    onChange,
  });

  return (
    <View
      data-slot="ai-branch"
      accessibilityRole="none"
      accessibilityLabel="Versiones de la respuesta"
      className={cn("flex-row items-center gap-0.5", className)}
      {...props}
    >
      <ActionIcon
        label="Versión anterior"
        disabled={i === 0}
        onPress={() => setI(Math.max(0, i - 1))}
      >
        <ChevronLeft
          size={16}
          className={i === 0 ? "text-text-dim" : "text-muted-foreground"}
        />
      </ActionIcon>
      <Text
        accessibilityLiveRegion="polite"
        className="px-1 font-mono text-xs text-text-soft"
      >
        {i + 1} / {total}
      </Text>
      <ActionIcon
        label="Versión siguiente"
        disabled={i >= total - 1}
        onPress={() => setI(Math.min(total - 1, i + 1))}
      >
        <ChevronRight
          size={16}
          className={i >= total - 1 ? "text-text-dim" : "text-muted-foreground"}
        />
      </ActionIcon>
    </View>
  );
}

type AiAttachmentProps = ComponentProps<typeof View> & {
  name?: string;
  type?: "image" | "file";
  src?: string;
  size?: string;
  progress?: number;
  error?: string;
  onRemove?: () => void;
};

function AiAttachment({
  name,
  type = "file",
  src,
  size,
  progress,
  error,
  onRemove,
  className,
  ...props
}: AiAttachmentProps) {
  switch (type) {
    case "image":
      return (
        <View
          data-slot="ai-attachment"
          accessibilityLabel={name}
          className={cn(
            "relative size-16 items-center justify-center overflow-hidden rounded-[10px] border border-border-card bg-card",
            error && "border-destructive",
            className,
          )}
          {...props}
        >
          {src ? (
            <Image
              source={{ uri: src }}
              accessibilityLabel={name}
              style={{ width: 64, height: 64 }}
              resizeMode="cover"
            />
          ) : (
            <ImageIcon size={18} className="text-text-dim" />
          )}
          {onRemove ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Quitar ${name ?? "imagen"}`}
              hitSlop={hitSlopToMinTouch(18, 18)}
              onPress={onRemove}
              className="absolute right-1 top-1 size-[18px] items-center justify-center rounded-full bg-black/70"
            >
              <X size={11} color="#fff" />
            </Pressable>
          ) : null}
        </View>
      );
    case "file": {
      const uploading = progress !== undefined && progress < 100 && !error;
      return (
        <View
          data-slot="ai-attachment"
          className={cn(
            "relative max-w-[260px] min-w-[180px] flex-row items-center gap-2.5 rounded-[10px] border border-border-card bg-card p-2 pr-8",
            error && "border-destructive",
            className,
          )}
          {...props}
        >
          <View className="size-[34px] items-center justify-center rounded-lg bg-tag">
            {error ? (
              <AlertTriangle size={16} className="text-tag-foreground" />
            ) : (
              <File size={16} className="text-tag-foreground" />
            )}
          </View>
          <View className="min-w-0 flex-1 gap-0.5">
            <Text className="text-[13px] font-medium text-foreground" numberOfLines={1}>
              {name}
            </Text>
            <Text
              className={cn("text-xs text-text-dim", error && "text-[#ff8a80]")}
            >
              {error ?? (uploading ? `Subiendo… ${progress} %` : size)}
            </Text>
            {uploading && progress !== undefined ? (
              <View
                accessibilityLabel={`Progreso de subida: ${progress} %`}
                className="mt-1 h-[3px] overflow-hidden rounded-full bg-secondary"
              >
                <View
                  className="h-full bg-foreground"
                  style={{ width: `${progress}%` }}
                />
              </View>
            ) : null}
          </View>
          {onRemove ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Quitar ${name ?? "archivo"}`}
              hitSlop={hitSlopToMinTouch(20, 20)}
              onPress={onRemove}
              className="absolute right-2 top-1/2 -mt-2.5 size-5 items-center justify-center rounded-full"
            >
              <X size={12} className="text-text-soft" />
            </Pressable>
          ) : null}
        </View>
      );
    }
    default: {
      const _exhaustive: never = type;
      return _exhaustive;
    }
  }
}

type AiModel = { id: string; name: string; description?: string; badge?: string };

type AiModelSelectorProps = {
  models: AiModel[];
  value?: string;
  defaultValue?: string;
  onChange?: (id: string) => void;
  className?: string;
};

function AiModelSelector({
  models,
  value,
  defaultValue,
  onChange,
  className,
}: AiModelSelectorProps) {
  const [id, setId] = useControllableState({
    prop: value,
    defaultProp: defaultValue ?? models[0]?.id ?? "",
    onChange,
  });
  const [open, setOpen] = useState(false);
  const current = models.find((m) => m.id === id);

  const pick = (modelId: string) => {
    setId(modelId);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        accessibilityRole="button"
        accessibilityLabel="Seleccionar modelo"
        className={cn(
          "min-h-11 flex-row items-center gap-1.5 rounded-full px-2.5 active:bg-accent",
          className,
        )}
      >
        <Sparkles size={14} className="text-muted-foreground" />
        <Text className="text-[13px] font-medium text-text-soft">
          {current?.name ?? "Modelo"}
        </Text>
        <ChevronDown size={12} className="text-muted-foreground" />
      </PopoverTrigger>
      <PopoverContent className="gap-0 p-1">
        <View accessibilityRole="list" accessibilityLabel="Modelo">
          {models.map((model) => {
            const selected = model.id === id;
            return (
              <Pressable
                key={model.id}
                accessibilityRole="menuitem"
                accessibilityState={{ selected }}
                accessibilityLabel={model.name}
                onPress={() => pick(model.id)}
                className="min-h-11 flex-row items-start gap-2.5 rounded-md px-2.5 py-2 active:bg-accent"
              >
                <View className="min-w-0 flex-1">
                  <View className="flex-row flex-wrap items-center gap-1.5">
                    <Text className="text-sm font-medium text-foreground">
                      {model.name}
                    </Text>
                    {model.badge ? (
                      <View className="rounded-full bg-tag px-1.5 py-px">
                        <Text className="font-mono text-[10px] font-medium uppercase tracking-wider text-tag-foreground">
                          {model.badge}
                        </Text>
                      </View>
                    ) : null}
                  </View>
                  {model.description ? (
                    <Text className="text-xs text-muted-foreground">
                      {model.description}
                    </Text>
                  ) : null}
                </View>
                {selected ? <Check size={14} className="text-foreground" /> : null}
              </Pressable>
            );
          })}
        </View>
      </PopoverContent>
    </Popover>
  );
}

type AiContextProps = {
  used: number;
  max: number;
  breakdown?: { label: string; value: number }[];
  inline?: boolean;
  className?: string;
};

function ContextRing({ pct, warn }: { pct: number; warn: boolean }) {
  const dash = (RING_CIRCUMFERENCE * pct) / 100;
  const stroke = warn ? RING_WARN : RING_PROGRESS;

  return (
    <Svg width={22} height={22} viewBox="0 0 22 22" accessibilityElementsHidden>
      <Circle
        cx={11}
        cy={11}
        r={RING_RADIUS}
        fill="none"
        stroke={RING_TRACK}
        strokeWidth={3}
      />
      <Circle
        cx={11}
        cy={11}
        r={RING_RADIUS}
        fill="none"
        stroke={stroke}
        strokeWidth={3}
        strokeLinecap="round"
        strokeDasharray={`${dash} ${RING_CIRCUMFERENCE}`}
        transform={`rotate(-90 11 11)`}
      />
    </Svg>
  );
}

function ContextDetail({
  pct,
  warn,
  used,
  max,
  breakdown,
}: {
  pct: number;
  warn: boolean;
  used: number;
  max: number;
  breakdown: { label: string; value: number }[];
}) {
  const fillColor = warn ? RING_WARN : RING_PROGRESS;

  return (
    <View className="gap-2">
      <View className="flex-row items-center justify-between gap-2.5">
        <Text className="text-lg font-semibold text-foreground">{pct} %</Text>
        <Text className="text-[13px] text-secondary-foreground">
          {fmtK(used)} / {fmtK(max)} tokens
        </Text>
      </View>
      <View
        accessibilityRole="progressbar"
        accessibilityValue={{ min: 0, max: 100, now: pct }}
        className="h-2 overflow-hidden rounded-full bg-secondary"
      >
        <View
          className="h-full rounded-full"
          style={{
            width: `${pct}%`,
            backgroundColor: fillColor,
          }}
        />
      </View>
      {breakdown.map((row, index) => (
        <View
          key={`${row.label}-${index}`}
          className="flex-row items-center justify-between gap-2.5"
        >
          <Text className="text-[13px] text-text-dim">{row.label}</Text>
          <Text className="text-[13px] text-text-dim">{fmtK(row.value)}</Text>
        </View>
      ))}
      {warn ? (
        <View className="mt-1 flex-row items-start gap-1.5">
          <TriangleAlert size={13} className="text-ring" />
          <Text className="flex-1 text-xs text-ring">
            Queda poco contexto. Resume o empieza un hilo nuevo.
          </Text>
        </View>
      ) : null}
    </View>
  );
}

function AiContext({
  used,
  max,
  breakdown = [],
  inline = false,
  className,
}: AiContextProps) {
  const pct = Math.min(100, Math.round((used / (max || 1)) * 100));
  const warn = pct >= 80;
  const detail = (
    <ContextDetail
      pct={pct}
      warn={warn}
      used={used}
      max={max}
      breakdown={breakdown}
    />
  );

  if (inline) {
    return (
      <View
        data-slot="ai-context"
        className={cn(
          "w-[260px] gap-2.5 rounded-[10px] border border-border-card bg-card p-3.5",
          className,
        )}
      >
        <View className="flex-row items-center justify-between gap-2.5">
          <View className="flex-row items-center gap-2">
            <ContextRing pct={pct} warn={warn} />
            <Text className="text-[13px] text-secondary-foreground">Contexto</Text>
          </View>
        </View>
        {detail}
      </View>
    );
  }

  return (
    <Popover>
      <PopoverTrigger
        accessibilityLabel={`Contexto usado: ${pct} %`}
        className={cn(
          "min-h-11 flex-row items-center gap-1.5 rounded-full px-2 active:bg-accent",
          className,
        )}
      >
        <ContextRing pct={pct} warn={warn} />
        <Text className="font-mono text-xs font-medium text-text-soft">{pct} %</Text>
      </PopoverTrigger>
      <PopoverContent className="p-3.5">{detail}</PopoverContent>
    </Popover>
  );
}

export {
  AiCitation,
  AiSources,
  AiActions,
  AiBranch,
  AiAttachment,
  AiModelSelector,
  AiContext,
};
export type {
  AiCitationProps,
  AiSource,
  AiSourcesProps,
  AiActionsProps,
  AiBranchProps,
  AiAttachmentProps,
  AiModel,
  AiModelSelectorProps,
  AiContextProps,
};