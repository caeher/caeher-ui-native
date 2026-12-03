import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import { LayoutChangeEvent, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import Svg, { Line, Path, Rect } from "react-native-svg";

import { cn } from "../lib/utils";
import { useReduceMotion } from "../lib/use-reduce-motion";

export const CHART_COLORS = {
  "chart-1": "#f54900",
  "chart-2": "#009689",
  "chart-3": "#104e64",
  "chart-4": "#ffb900",
  "chart-5": "#fe9a00",
} as const;

const MUTED_FOREGROUND = "#acaca3";
const MIN_CHART_WIDTH = 280;
const CHART_PADDING = 12;
const STROKE_WIDTH = 2;
const BAR_GAP = 8;
const BAR_RX = 4;
const FADE_MS = 300;

export type ChartConfig = Record<
  string,
  {
    label?: string;
    color?: string;
  }
>;

export type ChartPoint = {
  label: string;
  value: number;
};

type ChartLayoutContextValue = {
  width: number;
  height: number;
  config: ChartConfig;
  registerAccessibilityLabel: (label: string) => void;
};

const ChartLayoutContext = createContext<ChartLayoutContextValue | null>(null);

function useChartLayout() {
  const ctx = useContext(ChartLayoutContext);
  if (!ctx) {
    throw new Error("Chart components must be used within <ChartContainer />");
  }
  return ctx;
}

type ChartContainerProps = ComponentProps<typeof View> & {
  config: ChartConfig;
  children: ReactNode;
};

function ChartContainer({
  className,
  config,
  children,
  ...props
}: ChartContainerProps) {
  const [layoutWidth, setLayoutWidth] = useState(0);
  const [accessibilityLabel, setAccessibilityLabel] = useState("");

  const width = layoutWidth > 0 ? layoutWidth : MIN_CHART_WIDTH;
  const height = Math.round((width * 9) / 16);

  const registerAccessibilityLabel = useCallback((label: string) => {
    setAccessibilityLabel(label);
  }, []);

  const onLayout = useCallback((e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (w > 0) {
      setLayoutWidth(w);
    }
  }, []);

  const contextValue = useMemo(
    () => ({
      width,
      height,
      config,
      registerAccessibilityLabel,
    }),
    [width, height, config, registerAccessibilityLabel],
  );

  return (
    <ChartLayoutContext.Provider value={contextValue}>
      <View
        accessibilityLabel={
          accessibilityLabel.length > 0 ? accessibilityLabel : undefined
        }
        className={cn("w-full", className)}
        onLayout={onLayout}
        {...props}
      >
        {children}
      </View>
    </ChartLayoutContext.Provider>
  );
}

function useChartFadeIn() {
  const reduceMotion = useReduceMotion();
  const opacity = useSharedValue(reduceMotion ? 1 : 0);

  useEffect(() => {
    if (reduceMotion) {
      opacity.value = 1;
      return;
    }
    opacity.value = 0;
    opacity.value = withTiming(1, { duration: FADE_MS });
  }, [reduceMotion, opacity]);

  return useAnimatedStyle(() => ({ opacity: opacity.value }));
}

function pickLabelIndices(count: number): number[] {
  if (count <= 6) {
    return Array.from({ length: count }, (_, i) => i);
  }
  const mid = Math.floor((count - 1) / 2);
  return [0, mid, count - 1];
}

function scalePoints(
  data: ChartPoint[],
  plotWidth: number,
  plotHeight: number,
  minValue: number,
  maxValue: number,
) {
  const range = maxValue - minValue || 1;
  const step = data.length > 1 ? plotWidth / (data.length - 1) : plotWidth / 2;

  return data.map((point, i) => {
    const x =
      data.length > 1 ? CHART_PADDING + i * step : CHART_PADDING + plotWidth / 2;
    const norm = (point.value - minValue) / range;
    const y = CHART_PADDING + plotHeight - norm * plotHeight;
    return { ...point, x, y, index: i };
  });
}

function buildAreaPath(
  points: ReturnType<typeof scalePoints>,
  baselineY: number,
): string {
  if (points.length === 0) return "";
  const line = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const last = points[points.length - 1]!;
  const first = points[0]!;
  return `${line} L ${last.x} ${baselineY} L ${first.x} ${baselineY} Z`;
}

function buildBarPath(x: number, y: number, barWidth: number, barHeight: number): string {
  const w = barWidth;
  const h = barHeight;
  const rx = Math.min(BAR_RX, w / 2, h);
  if (rx <= 0 || h < rx) {
    return `M ${x} ${y + h} L ${x} ${y} L ${x + w} ${y} L ${x + w} ${y + h} Z`;
  }
  return [
    `M ${x} ${y + h}`,
    `L ${x} ${y + rx}`,
    `Q ${x} ${y} ${x + rx} ${y}`,
    `L ${x + w - rx} ${y}`,
    `Q ${x + w} ${y} ${x + w} ${y + rx}`,
    `L ${x + w} ${y + h}`,
    "Z",
  ].join(" ");
}

type AreaChartProps = {
  data: ChartPoint[];
  color?: string;
  className?: string;
};

function AreaChart({
  data,
  color = CHART_COLORS["chart-1"],
  className,
}: AreaChartProps) {
  const { width, height, registerAccessibilityLabel } = useChartLayout();
  const fadeStyle = useChartFadeIn();
  const [selected, setSelected] = useState<ChartPoint | null>(null);

  const svgHeight = height;
  const selectionRowHeight = selected ? 22 : 0;

  const plotWidth = width - CHART_PADDING * 2;
  const plotHeight = svgHeight - CHART_PADDING * 2;
  const baselineY = CHART_PADDING + plotHeight;

  const points = useMemo(() => {
    const values = data.map((d) => d.value);
    const min = Math.min(...values, 0);
    const max = Math.max(...values, 1);
    return scalePoints(data, plotWidth, plotHeight, min, max);
  }, [data, plotWidth, plotHeight]);

  const areaPath = useMemo(
    () => buildAreaPath(points, baselineY),
    [points, baselineY],
  );

  const linePath = useMemo(() => {
    if (points.length === 0) return "";
    return points
      .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
      .join(" ");
  }, [points]);

  useEffect(() => {
    registerAccessibilityLabel(
      data.map((p) => `${p.label} ${p.value}`).join(", "),
    );
  }, [data, registerAccessibilityLabel]);

  const labelIndices = pickLabelIndices(data.length);
  const slotWidth = data.length > 0 ? width / data.length : width;

  const fillColor = `${color}40`;

  return (
    <View className={cn("w-full", className)}>
      <Animated.View style={fadeStyle}>
        <Svg width={width} height={svgHeight}>
          <Line
            x1={CHART_PADDING}
            y1={baselineY}
            x2={width - CHART_PADDING}
            y2={baselineY}
            stroke={MUTED_FOREGROUND}
            strokeWidth={1}
            opacity={0.35}
          />
          {areaPath ? (
            <Path d={areaPath} fill={fillColor} stroke="none" />
          ) : null}
          {linePath ? (
            <Path
              d={linePath}
              fill="none"
              stroke={color}
              strokeWidth={STROKE_WIDTH}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ) : null}
          {data.map((point, i) => {
            const left = i * slotWidth;
            return (
              <Rect
                key={point.label}
                x={left}
                y={0}
                width={slotWidth}
                height={svgHeight}
                fill="transparent"
                onPress={() => setSelected(point)}
              />
            );
          })}
        </Svg>
      </Animated.View>

      {selected ? (
        <Text className="text-sm text-foreground" style={{ minHeight: selectionRowHeight }}>
          {selected.label}: {selected.value}
        </Text>
      ) : (
        <View style={{ height: selectionRowHeight }} />
      )}

      <View className="relative h-5 w-full">
        {labelIndices.map((index) => {
          const point = data[index];
          if (!point) return null;
          const center = (index + 0.5) * slotWidth;
          return (
            <Text
              key={`${point.label}-${index}`}
              className="absolute text-xs text-muted-foreground"
              style={{
                color: MUTED_FOREGROUND,
                left: center - 40,
                width: 80,
                textAlign: "center",
              }}
              numberOfLines={1}
            >
              {point.label}
            </Text>
          );
        })}
      </View>
    </View>
  );
}

type BarChartProps = {
  data: ChartPoint[];
  color?: string;
  className?: string;
};

function BarChart({
  data,
  color = CHART_COLORS["chart-2"],
  className,
}: BarChartProps) {
  const { width, height, registerAccessibilityLabel } = useChartLayout();
  const fadeStyle = useChartFadeIn();
  const [selected, setSelected] = useState<ChartPoint | null>(null);

  const svgHeight = height;
  const selectionRowHeight = selected ? 22 : 0;

  const plotWidth = width - CHART_PADDING * 2;
  const plotHeight = svgHeight - CHART_PADDING * 2;
  const baselineY = CHART_PADDING + plotHeight;

  const bars = useMemo(() => {
    const values = data.map((d) => d.value);
    const min = Math.min(...values, 0);
    const max = Math.max(...values, 1);
    const range = max - min || 1;
    const count = data.length;
    const totalGap = BAR_GAP * Math.max(0, count - 1);
    const barWidth = count > 0 ? (plotWidth - totalGap) / count : plotWidth;

    return data.map((point, i) => {
      const norm = (point.value - min) / range;
      const barHeight = norm * plotHeight;
      const x = CHART_PADDING + i * (barWidth + BAR_GAP);
      const y = baselineY - barHeight;
      return {
        point,
        x,
        y,
        barWidth,
        barHeight,
        path: buildBarPath(x, y, barWidth, barHeight),
      };
    });
  }, [data, plotWidth, plotHeight, baselineY]);

  useEffect(() => {
    registerAccessibilityLabel(
      data.map((p) => `${p.label} ${p.value}`).join(", "),
    );
  }, [data, registerAccessibilityLabel]);

  const labelIndices = pickLabelIndices(data.length);
  const slotWidth = data.length > 0 ? width / data.length : width;

  return (
    <View className={cn("w-full", className)}>
      <Animated.View style={fadeStyle}>
        <Svg width={width} height={svgHeight}>
          <Line
            x1={CHART_PADDING}
            y1={baselineY}
            x2={width - CHART_PADDING}
            y2={baselineY}
            stroke={MUTED_FOREGROUND}
            strokeWidth={1}
            opacity={0.35}
          />
          {bars.map((bar) => (
            <Path
              key={bar.point.label}
              d={bar.path}
              fill={color}
              onPress={() => setSelected(bar.point)}
            />
          ))}
        </Svg>
      </Animated.View>

      {selected ? (
        <Text className="text-sm text-foreground" style={{ minHeight: selectionRowHeight }}>
          {selected.label}: {selected.value}
        </Text>
      ) : (
        <View style={{ height: selectionRowHeight }} />
      )}

      <View className="relative h-5 w-full">
        {labelIndices.map((index) => {
          const point = data[index];
          if (!point) return null;
          const center = (index + 0.5) * slotWidth;
          return (
            <Text
              key={`${point.label}-${index}`}
              className="absolute text-xs text-muted-foreground"
              style={{
                color: MUTED_FOREGROUND,
                left: center - 40,
                width: 80,
                textAlign: "center",
              }}
              numberOfLines={1}
            >
              {point.label}
            </Text>
          );
        })}
      </View>
    </View>
  );
}

export { ChartContainer, AreaChart, BarChart };