import { useState, type ReactNode } from "react";
import {
  Modal,
  Pressable,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Calendar as CalendarIcon, X } from "lucide-react-native";

import { useControllableState } from "../lib/use-controllable-state";
import { hitSlopToMinTouch } from "../lib/touch-target";
import { cn } from "../lib/utils";
import { Calendar, type DateRangeValue } from "./calendar";
import {
  FieldFrame,
  splitField,
  useFieldControl,
  type FieldBaseProps,
} from "./field";
import { Icon } from "./icon";

const longDateFormatter = new Intl.DateTimeFormat("es", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

const shortDateFormatter = new Intl.DateTimeFormat("es", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

function formatLongDate(date: Date): string {
  const parts = longDateFormatter.formatToParts(date);
  const day = parts.find((p) => p.type === "day")?.value ?? "";
  const month = parts.find((p) => p.type === "month")?.value ?? "";
  const year = parts.find((p) => p.type === "year")?.value ?? "";
  return `${day} de ${month} de ${year}`;
}

function formatShortDate(date: Date): string {
  return shortDateFormatter.format(date);
}

function sheetTitle(label: ReactNode | undefined): string {
  if (typeof label === "string" && label.trim()) return label;
  return "Elige una fecha";
}

type CalendarSheetProps = {
  visible: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
};

function CalendarSheet({ visible, onClose, title, children }: CalendarSheetProps) {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const maxHeight = Math.round(height * 0.7);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
      accessibilityViewIsModal
    >
      <View className="flex-1 justify-end">
        <Pressable
          className="absolute inset-0 bg-black/50"
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Cerrar"
        />
        <View
          className="rounded-t-lg bg-popover"
          style={{ maxHeight, paddingBottom: Math.max(insets.bottom, 12) }}
        >
          <View className="flex-row items-center justify-between border-b border-border px-4 py-3">
            <Text className="text-base font-semibold text-foreground">{title}</Text>
            <Pressable
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel="Cerrar"
              hitSlop={hitSlopToMinTouch(20, 20)}
              className="items-center justify-center p-1"
            >
              <Icon icon={X} size="sm" className="text-muted-foreground" />
            </Pressable>
          </View>
          {children}
        </View>
      </View>
    </Modal>
  );
}

type DateTriggerProps = {
  disabled?: boolean;
  invalid?: boolean;
  expanded: boolean;
  onPress: () => void;
  nativeID: string;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
};

function DateTrigger({
  disabled,
  invalid,
  expanded,
  onPress,
  nativeID,
  labelledBy,
  className,
  children,
}: DateTriggerProps) {
  return (
    <Pressable
      nativeID={nativeID}
      accessibilityLabelledBy={labelledBy}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled, expanded }}
      disabled={disabled}
      onPress={onPress}
      className={cn(
        "min-h-11 w-full flex-row items-center gap-2 rounded-md border border-input bg-input/30 px-3",
        invalid && "border-destructive",
        disabled && "opacity-50",
        className,
      )}
    >
      <Icon icon={CalendarIcon} className="shrink-0 opacity-70" />
      <View className="min-w-0 flex-1">{children}</View>
    </Pressable>
  );
}

type DateFieldProps = FieldBaseProps & {
  value?: Date;
  defaultValue?: Date;
  onValueChange?: (date: Date | undefined) => void;
  placeholder?: string;
  className?: string;
};

function DateField(props: DateFieldProps) {
  const [
    base,
    {
      value,
      defaultValue,
      onValueChange,
      placeholder = "Elige una fecha",
      className,
    },
  ] = splitField(props);
  const f = useFieldControl(base);
  const invalid = !!f.control["aria-invalid"];
  const [open, setOpen] = useState(false);
  const [date, setDate] = useControllableState<Date | undefined>({
    prop: value,
    defaultProp: defaultValue,
    onChange: onValueChange,
  });
  const title = sheetTitle(base.label);

  const onSelect = (next: Date | undefined) => {
    setDate(next);
    setOpen(false);
  };

  return (
    <FieldFrame {...f.frame}>
      <DateTrigger
        disabled={base.disabled}
        invalid={invalid}
        expanded={open}
        onPress={() => !base.disabled && setOpen(true)}
        nativeID={f.control.nativeID}
        labelledBy={f.control.labelledBy}
        className={className}
      >
        {date ? (
          <Text className="text-base text-foreground" numberOfLines={1}>
            {formatLongDate(date)}
          </Text>
        ) : (
          <Text className="text-base text-muted-foreground" numberOfLines={1}>
            {placeholder}
          </Text>
        )}
      </DateTrigger>
      <CalendarSheet visible={open} onClose={() => setOpen(false)} title={title}>
        <Calendar mode="single" selected={date} onSelect={onSelect} />
      </CalendarSheet>
    </FieldFrame>
  );
}

type DateRangeFieldProps = FieldBaseProps & {
  value?: DateRangeValue;
  defaultValue?: DateRangeValue;
  onValueChange?: (range: DateRangeValue | undefined) => void;
  placeholder?: string;
  numberOfMonths?: number;
  className?: string;
};

function DateRangeField(props: DateRangeFieldProps) {
  const [
    base,
    {
      value,
      defaultValue,
      onValueChange,
      placeholder = "Elige un rango",
      className,
    },
  ] = splitField(props);
  const f = useFieldControl(base);
  const invalid = !!f.control["aria-invalid"];
  const [open, setOpen] = useState(false);
  const [range, setRange] = useControllableState<DateRangeValue | undefined>({
    prop: value,
    defaultProp: defaultValue,
    onChange: onValueChange,
  });
  const title = sheetTitle(base.label);

  const triggerText = (() => {
    if (range?.from) {
      if (range.to) {
        return `${formatShortDate(range.from)} – ${formatShortDate(range.to)}`;
      }
      return formatShortDate(range.from);
    }
    return placeholder;
  })();

  const onSelect = (next: DateRangeValue | undefined) => {
    setRange(next);
    if (next?.from && next?.to) {
      setOpen(false);
    }
  };

  return (
    <FieldFrame {...f.frame}>
      <DateTrigger
        disabled={base.disabled}
        invalid={invalid}
        expanded={open}
        onPress={() => !base.disabled && setOpen(true)}
        nativeID={f.control.nativeID}
        labelledBy={f.control.labelledBy}
        className={className}
      >
        <Text
          className={cn(
            "text-base",
            range?.from ? "text-foreground" : "text-muted-foreground",
          )}
          numberOfLines={1}
        >
          {triggerText}
        </Text>
      </DateTrigger>
      <CalendarSheet visible={open} onClose={() => setOpen(false)} title={title}>
        <Calendar mode="range" selected={range} onSelect={onSelect} />
      </CalendarSheet>
    </FieldFrame>
  );
}

export { DateField, DateRangeField };
export type { DateFieldProps, DateRangeFieldProps };