import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  CHART_SWATCHES,
  EXTRA_SWATCHES,
  RadiusSamples,
  SEMANTIC_SWATCHES,
  SIDEBAR_SWATCHES,
  SwatchSection,
} from "../components/color-swatch";

export function ThemeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background" edges={["bottom", "left", "right"]}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-8 px-4 pb-10 pt-4"
      >
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            Caeher theme
          </Text>
          <Text className="text-sm text-text-soft">
            Tokens oscuros — NativeWind / Tailwind v4
          </Text>
        </View>

        <RadiusSamples />

        <SwatchSection title="Semánticos" swatches={SEMANTIC_SWATCHES} />
        <SwatchSection title="Charts" swatches={CHART_SWATCHES} />
        <SwatchSection title="Sidebar" swatches={SIDEBAR_SWATCHES} />
        <SwatchSection title="Extras Caeher" swatches={EXTRA_SWATCHES} />
      </ScrollView>
    </SafeAreaView>
  );
}