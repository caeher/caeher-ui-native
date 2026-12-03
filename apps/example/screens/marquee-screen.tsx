import { Marquee } from "@caeher/ui-native";
import { ScrollView, Text, View } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

const PORTFOLIO_TAGS = [
  "Diseño de producto",
  "React Native",
  "Design systems",
  "Motion UI",
  "Accesibilidad",
  "Portafolio 2025",
];

export function MarqueeScreen() {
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
            Marquee
          </Text>
          <Text className="text-sm leading-relaxed text-text-soft">
            Cinta continua de etiquetas del portafolio. Mantén pulsado sobre la
            cinta para detener el desplazamiento; al soltar continúa. Con
            movimiento reducido del sistema la cinta queda fija y puedes
            desplazarla horizontalmente.
          </Text>
        </View>

        <Marquee items={PORTFOLIO_TAGS} speed={30} gap={40} />
      </ScrollView>
    </SafeAreaView>
  );
}