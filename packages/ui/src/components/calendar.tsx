import { useMemo, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { ChevronLeft, ChevronRight } from "lucide-react-native";

import { hitSlopToMinTouch } from "../lib/touch-target";
import { cn } from "../lib/utils";
import { Icon } from "./icon";

type DateRangeValue = {
  from?: Date;
  to?: Date;
};

type CalendarSingleProps = {
  mode: "single";
  selected?: Date;
  onSelect?: (date: Date | undefined) => void;
  className?: string;
};

type CalendarRangeProps = {
  mode: "range";
  selected?: DateRangeValue;
  onSelect?: (range: DateRangeValue | undefined) => void;
  className?: string;
};

type CalendarProps = CalendarSingleProps | CalendarRangeProps;

const WEEKDAY_LABELS = ["lun", "mar", "mié", "jue", "vie", "sáb", "dom"] as const;

const monthYearFormatter = new Intl.DateTimeFormat("es", {
  month: "long",
  year: "numeric",
});

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function compareDay(a: Date, b: Date): number {
  return startOfDay(a).getTime() - startOfDay(b).getTime();
}

function isSameMonth(d: Date, month: Date): boolean {
  return d.getFullYear() === month.getFullYear() && d.getMonth() === month.getMonth();
}

function isToday(d: Date): boolean {
  return isSameDay(d, new Date());
}

function monthStart(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}

function addMonths(month: Date, delta: number): Date {
  return new Date(month.getFullYear(), month.getMonth() + delta, 1);
}

function buildMonthGrid(visibleMonth: Date): Date[] {
  const year = visibleMonth.getFullYear();
  const month = visibleMonth.getMonth();
  const first = new Date(year, month, 1);
  const mondayOffset = (first.getDay() + 6) % 7;
  const start = new Date(year, month, 1 - mondayOffset);
  return Array.from({ length: 42 }, (_, i) => {
    const cell = new Date(start);
    cell.setDate(start.getDate() + i);
    return cell;
  });
}

function initialVisibleMonth(props: CalendarProps): Date {
  if (props.mode === "single" && props.selected) {
    return monthStart(props.selected);
  }
  if (props.mode === "range") {
    const from = props.selected?.from;
    if (from) return monthStart(from);
    const to = props.selected?.to;
    if (to) return monthStart(to);
  }
  return monthStart(new Date());
}

function isRangeEnd(d: Date, from?: Date, to?: Date): boolean {
  if (!from) return false;
  if (!to) return isSameDay(d, from);
  return isSameDay(d, from) || isSameDay(d, to);
}

function isRangeMiddle(d: Date, from?: Date, to?: Date): boolean {
  if (!from || !to) return false;
  const t = compareDay(d, from);
  const u = compareDay(d, to);
  return t > 0 && u < 0;
}

function Calendar(props: CalendarProps) {
  const { className } = props;
  const [visibleMonth, setVisibleMonth] = useState(() => initialVisibleMonth(props));

  const days = useMemo(() => buildMonthGrid(visibleMonth), [visibleMonth]);
  const weeks = useMemo(() => {
    const rows: Date[][] = [];
    for (let i = 0; i < days.length; i += 7) {
      rows.push(days.slice(i, i + 7));
    }
    return rows;
  }, [days]);

  const caption = monthYearFormatter.format(visibleMonth);

  const goPrev = () => setVisibleMonth((m) => addMonths(m, -1));
  const goNext = () => setVisibleMonth((m) => addMonths(m, 1));

  const onDayPress = (day: Date) => {
    if (!isSameMonth(day, visibleMonth)) {
      setVisibleMonth(monthStart(day));
    }

    if (props.mode === "single") {
      props.onSelect?.(day);
      return;
    }

    const current = props.selected ?? {};
    const { from, to } = current;

    if (!from || (from && to)) {
      props.onSelect?.({ from: day, to: undefined });
      return;
    }

    if (compareDay(day, from) < 0) {
      props.onSelect?.({ from: day, to: from });
    } else {
      props.onSelect?.({ from, to: day });
    }
  };

  return (
    <View className={cn("bg-transparent p-3", className)}>
      <View className="mb-2 flex-row items-center justify-between">
        <Pressable
          onPress={goPrev}
          accessibilityRole="button"
          accessibilityLabel="Mes anterior"
          hitSlop={hitSlopToMinTouch(20, 20)}
          className="min-h-11 min-w-11 items-center justify-center rounded-md"
        >
          <Icon icon={ChevronLeft} className="text-foreground" />
        </Pressable>
        <Text className="text-sm font-medium capitalize text-foreground">
          {caption}
        </Text>
        <Pressable
          onPress={goNext}
          accessibilityRole="button"
          accessibilityLabel="Mes siguiente"
          hitSlop={hitSlopToMinTouch(20, 20)}
          className="min-h-11 min-w-11 items-center justify-center rounded-md"
        >
          <Icon icon={ChevronRight} className="text-foreground" />
        </Pressable>
      </View>

      <View className="mb-2 flex-row">
        {WEEKDAY_LABELS.map((label) => (
          <View key={label} className="flex-1 items-center py-1">
            <Text className="text-xs text-text-dim">{label}</Text>
          </View>
        ))}
      </View>

      <View className="gap-2">
        {weeks.map((week, wi) => (
          <View key={wi} className="flex-row">
            {week.map((day) => {
              const outside = !isSameMonth(day, visibleMonth);
              const today = isToday(day);

              let selectedSingle = false;
              let rangeMiddle = false;

              if (props.mode === "single") {
                selectedSingle = !!props.selected && isSameDay(day, props.selected);
              } else {
                const { from, to } = props.selected ?? {};
                rangeMiddle = isRangeMiddle(day, from, to);
              }

              const endpoint = props.mode === "range" && isRangeEnd(day, props.selected?.from, props.selected?.to);

              return (
                <View key={day.toISOString()} className="aspect-square flex-1 p-0.5">
                  <Pressable
                    onPress={() => onDayPress(day)}
                    accessibilityRole="button"
                    className={cn(
                      "aspect-square min-h-11 w-full items-center justify-center rounded-md",
                      selectedSingle && "bg-primary",
                      endpoint && "bg-primary",
                      rangeMiddle && "bg-primary/15",
                      today && !selectedSingle && !endpoint && "border border-ring",
                    )}
                  >
                    <Text
                      className={cn(
                        "text-sm text-foreground",
                        outside && "text-text-dim",
                        (selectedSingle || endpoint) && "text-primary-foreground",
                      )}
                    >
                      {day.getDate()}
                    </Text>
                  </Pressable>
                </View>
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
}

export { Calendar };
export type { CalendarProps, CalendarSingleProps, CalendarRangeProps, DateRangeValue };