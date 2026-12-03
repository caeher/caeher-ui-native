import {
  AlertTriangle,
  Brain,
  Check,
  ChevronDown,
  Shield,
  Wrench,
  X,
} from "lucide-react-native";
import {
  useEffect,
  useRef,
  type ComponentProps,
  type ReactNode,
} from "react";
import { Text, View } from "react-native";
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

import { DISCLOSURE_DURATION_MS } from "../lib/animated-disclosure-content";
import { hitSlopToMinTouch, TOUCH_TARGET } from "../lib/touch-target";
import { useControllableState } from "../lib/use-controllable-state";
import { useReduceMotion } from "../lib/use-reduce-motion";
import { cn } from "../lib/utils";
import { Button } from "./button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./collapsible";
import { Icon } from "./icon";
import { Spinner } from "./spinner";

const TRIGGER_MIN_HEIGHT = TOUCH_TARGET;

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

function PlanCurrentDot() {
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
        withTiming(0, { duration: 600, easing: Easing.steps(1) }),
        withTiming(1, { duration: 600, easing: Easing.steps(1) }),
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
      className="size-2 rounded-full bg-ring"
      style={animatedStyle}
    />
  );
}

type AiReasoningProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  streaming?: boolean;
  duration?: number;
  defaultOpen?: boolean;
};

function AiReasoning({
  children,
  streaming = false,
  duration,
  defaultOpen,
  className,
  ...props
}: AiReasoningProps) {
  const [open, setOpen] = useControllableState({
    defaultProp: defaultOpen ?? streaming,
  });
  const wasStreaming = useRef(streaming);

  useEffect(() => {
    if (streaming) {
      setOpen(true);
    } else if (wasStreaming.current) {
      setOpen(false);
    }
    wasStreaming.current = streaming;
  }, [streaming, setOpen]);

  const headerLabel = streaming
    ? "Pensando…"
    : duration
      ? `Razonó durante ${duration} s`
      : "Razonamiento";

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      data-slot="ai-reasoning"
      className={className}
      {...props}
    >
      <CollapsibleTrigger
        className="min-h-11 flex-row items-center gap-2 py-0.5"
        style={{ minHeight: TRIGGER_MIN_HEIGHT }}
        hitSlop={hitSlopToMinTouch(280, TRIGGER_MIN_HEIGHT)}
      >
        <Brain size={15} className="text-muted-foreground" />
        <Text className="text-sm text-muted-foreground">{headerLabel}</Text>
        <View className="flex-1" />
        <DisclosureChevron open={!!open} />
      </CollapsibleTrigger>
      <CollapsibleContent className="pb-0">
        <View className="mb-0.5 ml-[7px] border-l border-border py-0.5 pl-4">
          {typeof children === "string" ? (
            <Text className="text-sm text-text-soft">{children}</Text>
          ) : (
            children
          )}
        </View>
      </CollapsibleContent>
    </Collapsible>
  );
}

type ToolStatus = "pending" | "running" | "done" | "error" | "approval";

const TOOL_STATE: Record<
  ToolStatus,
  { label: string; badgeClass: string; dotClass?: string }
> = {
  pending: {
    label: "Pendiente",
    badgeClass: "bg-secondary text-secondary-foreground",
    dotClass: "size-1.5 rounded-full border-[1.5px] border-current bg-transparent",
  },
  running: {
    label: "Ejecutando",
    badgeClass: "bg-secondary text-secondary-foreground",
  },
  done: {
    label: "Completado",
    badgeClass: "bg-[rgba(0,150,137,0.16)] text-[#5fd1c4]",
    dotClass: "size-1.5 rounded-full bg-current",
  },
  error: {
    label: "Error",
    badgeClass: "bg-destructive/15 text-[#ff8a80]",
    dotClass: "size-1.5 rounded-full bg-current",
  },
  approval: {
    label: "Espera aprobación",
    badgeClass: "bg-ring/15 text-ring",
    dotClass: "size-1.5 rounded-full bg-current",
  },
};

const stringify = (value: unknown) =>
  typeof value === "string" ? value : JSON.stringify(value, null, 2);

function toolStatusMeta(status: ToolStatus) {
  switch (status) {
    case "pending":
    case "running":
    case "done":
    case "error":
    case "approval":
      return TOOL_STATE[status];
    default: {
      const _exhaustive: never = status;
      return _exhaustive;
    }
  }
}

type AiToolProps = Omit<ComponentProps<typeof View>, "children"> & {
  name: string;
  status?: ToolStatus;
  input?: unknown;
  output?: unknown;
  error?: string;
  defaultOpen?: boolean;
  children?: ReactNode;
};

function AiTool({
  name,
  status = "done",
  input,
  output,
  error,
  defaultOpen,
  className,
  children,
  ...props
}: AiToolProps) {
  const [open, setOpen] = useControllableState({
    defaultProp: defaultOpen ?? (status !== "running" && status !== "pending"),
  });
  const meta = toolStatusMeta(status);
  const jsonBlockClass =
    "overflow-hidden rounded-md border border-border bg-background px-3 py-2.5";
  const jsonTextClass =
    "font-mono text-[13px] leading-[22px] text-secondary-foreground";
  const sectionLabelClass =
    "mt-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-text-dim";

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      data-slot="ai-tool"
      className={cn(
        "overflow-hidden rounded-[10px] border border-border-card bg-card",
        className,
      )}
      {...props}
    >
      <CollapsibleTrigger
        className="flex-row items-center gap-2.5 px-3.5 py-2.5"
        style={{ minHeight: TRIGGER_MIN_HEIGHT }}
        hitSlop={hitSlopToMinTouch(320, 40)}
      >
        <Wrench size={15} className="text-text-soft" />
        <Text className="font-mono text-[13px] font-medium text-foreground">
          {name}
        </Text>
        <View className="flex-1" />
        <View
          className={cn(
            "h-[22px] flex-row items-center gap-1.5 rounded-full px-2",
            meta.badgeClass,
          )}
        >
          {status === "running" ? (
            <Spinner size={11} className="text-secondary-foreground" />
          ) : meta.dotClass ? (
            <View className={meta.dotClass} />
          ) : null}
          <Text className="text-xs font-medium">{meta.label}</Text>
        </View>
        <DisclosureChevron open={!!open} />
      </CollapsibleTrigger>
      <CollapsibleContent className="pb-0">
        <View className="gap-1.5 px-3.5 pb-3.5">
          {input !== undefined ? (
            <View>
              <Text className={sectionLabelClass}>Parámetros</Text>
              <View className={jsonBlockClass}>
                <Text className={jsonTextClass}>{stringify(input)}</Text>
              </View>
            </View>
          ) : null}
          {output !== undefined ? (
            <View>
              <Text className={sectionLabelClass}>Resultado</Text>
              <View className={jsonBlockClass}>
                <Text className={jsonTextClass}>{stringify(output)}</Text>
              </View>
            </View>
          ) : null}
          {error ? (
            <View className="mt-1 flex-row items-center gap-2">
              <Icon
                icon={AlertTriangle}
                size="sm"
                className="text-[#ff8a80]"
              />
              <Text className="text-sm text-[#ff8a80]">{error}</Text>
            </View>
          ) : null}
          {children}
        </View>
      </CollapsibleContent>
    </Collapsible>
  );
}

type AiPlanStep = {
  title: string;
  description?: string;
  status?: "pending" | "current" | "done";
};

type AiPlanProps = Omit<ComponentProps<typeof View>, "children"> & {
  title?: string;
  steps: AiPlanStep[];
};

function planStepA11y(status: "pending" | "current" | "done") {
  switch (status) {
    case "done":
      return "hecho";
    case "current":
      return "en curso";
    case "pending":
      return "pendiente";
    default: {
      const _exhaustive: never = status;
      return _exhaustive;
    }
  }
}

function PlanStepIndicator({
  status,
}: {
  status: "pending" | "current" | "done";
}) {
  switch (status) {
    case "done":
      return (
        <View className="size-5 items-center justify-center rounded-full border-[1.5px] border-foreground bg-foreground">
          <Check size={12} strokeWidth={2.4} className="text-primary-foreground" />
        </View>
      );
    case "current":
      return (
        <View className="size-5 items-center justify-center rounded-full border-[1.5px] border-ring">
          <PlanCurrentDot />
        </View>
      );
    case "pending":
      return (
        <View className="size-5 rounded-full border-[1.5px] border-input" />
      );
    default: {
      const _exhaustive: never = status;
      return _exhaustive;
    }
  }
}

function AiPlan({ title = "Plan", steps, className, ...props }: AiPlanProps) {
  const done = steps.filter((step) => step.status === "done").length;

  return (
    <View
      data-slot="ai-plan"
      className={cn(
        "rounded-[10px] border border-border-card bg-card px-4 py-3.5",
        className,
      )}
      {...props}
    >
      <View className="mb-2.5 flex-row items-baseline justify-between">
        <Text className="text-sm text-foreground">{title}</Text>
        <Text className="font-mono text-xs text-text-dim">
          {done} de {steps.length}
        </Text>
      </View>
      <View className="gap-0">
        {steps.map((step, index) => {
          const status = step.status ?? "pending";
          const a11y = planStepA11y(status);
          const isLast = index === steps.length - 1;

          return (
            <View key={`${step.title}-${index}`} className="flex-row gap-3 py-1.5">
              <View className="w-5 items-center">
                <PlanStepIndicator status={status} />
                {!isLast ? (
                  <View className="my-0.5 w-px flex-1 bg-border" />
                ) : null}
              </View>
              <View
                className="min-w-0 flex-1 gap-0.5"
                accessibilityState={{ disabled: status === "pending" }}
                accessibilityLabel={`${step.title}, ${a11y}`}
              >
                <Text
                  className={cn(
                    "text-sm leading-5 text-text-soft",
                    status === "current" && "font-semibold text-foreground",
                    status === "done" && "text-muted-foreground",
                  )}
                >
                  {step.title}
                </Text>
                {step.description ? (
                  <Text className="text-[13px] leading-[18px] text-text-dim">
                    {step.description}
                  </Text>
                ) : null}
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

type ConfirmationStatus = "pending" | "approved" | "rejected";

type AiConfirmationProps = Omit<ComponentProps<typeof View>, "children" | "title"> & {
  title: string;
  description?: ReactNode;
  status?: ConfirmationStatus;
  defaultStatus?: ConfirmationStatus;
  onStatusChange?: (status: ConfirmationStatus) => void;
  onApprove?: () => void;
  onReject?: () => void;
  approveLabel?: string;
  rejectLabel?: string;
  approvedText?: string;
  rejectedText?: string;
  destructive?: boolean;
  children?: ReactNode;
};

function AiConfirmation({
  title,
  description,
  status,
  defaultStatus = "pending",
  onStatusChange,
  onApprove,
  onReject,
  approveLabel = "Aprobar",
  rejectLabel = "Rechazar",
  approvedText = "Aprobado",
  rejectedText = "Rechazado",
  destructive = false,
  className,
  children,
  ...props
}: AiConfirmationProps) {
  const [currentStatus, setCurrentStatus] = useControllableState({
    prop: status,
    defaultProp: defaultStatus,
    onChange: onStatusChange,
  });

  if (currentStatus !== "pending") {
    const approved = currentStatus === "approved";
    return (
      <View
        accessibilityLiveRegion="polite"
        accessibilityLabel={`${approved ? approvedText : rejectedText}, ${title}`}
        className={cn(
          "flex-row items-center gap-2",
          approved ? "text-[#5fd1c4]" : "text-muted-foreground",
          className,
        )}
        {...props}
      >
        {approved ? (
          <Check size={14} className="text-[#5fd1c4]" />
        ) : (
          <X size={14} className="text-muted-foreground" />
        )}
        <Text
          className={cn(
            "text-[13px] font-medium leading-5",
            approved ? "text-[#5fd1c4]" : "text-muted-foreground",
          )}
        >
          {approved ? approvedText : rejectedText}
        </Text>
        <Text className="text-[13px] text-text-dim">· {title}</Text>
      </View>
    );
  }

  return (
    <View
      data-slot="ai-confirmation"
      accessibilityLabel={title}
      className={cn(
        "gap-3 rounded-[10px] border bg-card px-4 py-3.5",
        destructive ? "border-destructive/50" : "border-input",
        className,
      )}
      {...props}
    >
      <View className="flex-row gap-3">
        <View
          className={cn(
            "size-[30px] items-center justify-center rounded-lg",
            destructive
              ? "bg-destructive/12 text-[#ff8a80]"
              : "bg-ring/15 text-ring",
          )}
        >
          <Shield size={16} className={destructive ? "text-[#ff8a80]" : "text-ring"} />
        </View>
        <View className="min-w-0 flex-1">
          <Text className="text-sm font-semibold leading-5 text-foreground">
            {title}
          </Text>
          {description ? (
            typeof description === "string" ? (
              <Text className="mt-0.5 text-sm leading-[21px] text-muted-foreground">
                {description}
              </Text>
            ) : (
              description
            )
          ) : null}
        </View>
      </View>
      {children}
      <View className="flex-row justify-end gap-2">
        <Button
          variant="outline"
          size="sm"
          onPress={() => {
            setCurrentStatus("rejected");
            onReject?.();
          }}
          accessibilityLabel={`${rejectLabel}, ${title}`}
        >
          {rejectLabel}
        </Button>
        <Button
          variant={destructive ? "destructive" : "default"}
          size="sm"
          onPress={() => {
            setCurrentStatus("approved");
            onApprove?.();
          }}
          accessibilityLabel={`${approveLabel}, ${title}`}
        >
          {approveLabel}
        </Button>
      </View>
    </View>
  );
}

export { AiReasoning, AiTool, AiPlan, AiConfirmation };
export type {
  AiReasoningProps,
  AiToolProps,
  ToolStatus,
  AiPlanProps,
  AiPlanStep,
  AiConfirmationProps,
};