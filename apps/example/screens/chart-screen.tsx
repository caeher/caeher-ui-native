import {
  AreaChart,
  BarChart,
  CHART_COLORS,
  ChartContainer,
} from "@caeher/ui-native";
import { ScrollView, Text, View } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

const MONTHLY_VIEWS = [
  { label: "Ene", value: 420 },
  { label: "Feb", value: 380 },
  { label: "Mar", value: 510 },
  { label: "Abr", value: 470 },
  { label: "May", value: 620 },
  { label: "Jun", value: 580 },
];

const PORTFOLIO_PIECES = [
  { label: "Landing", value: 12 },
  { label: "App móvil", value: 28 },
  { label: "Design system", value: 9 },
  { label: "Motion", value: 15 },
  { label: "Branding", value: 7 },
];

const chartConfig = {
  views: { label: "Visitas", color: CHART_COLORS["chart-1"] },
  pieces: { label: "Piezas", color: CHART_COLORS["chart-2"] },
} as const;

export function ChartScreen() {
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, 12);

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["left", "right"]}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-8 px-4 pt-4"
        contentContainerStyle={{ paddingBottom: bottomPadding }}
      >
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            Chart
          </Text>
          <Text className="text-sm leading-relaxed text-text-soft">
            Gráficas de área y barras dibujadas con SVG nativo. Toca una barra o
            una zona del área para ver el valor bajo la gráfica.
          </Text>
        </View>

        <View className="gap-2">
          <Text className="text-sm font-medium text-foreground">
            Visitas del portafolio (área)
          </Text>
          <ChartContainer config={chartConfig} className="rounded-lg border border-border bg-card p-3">
            <AreaChart data={MONTHLY_VIEWS} />
          </ChartContainer>
        </View>

        <View className="gap-2">
          <Text className="text-sm font-medium text-foreground">
            Piezas entregadas (barras)
          </Text>
          <ChartContainer config={chartConfig} className="rounded-lg border border-border bg-card p-3">
            <BarChart data={PORTFOLIO_PIECES} />
          </ChartContainer>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}