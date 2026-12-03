import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Slider } from "@caeher/ui-native";

export function SliderScreen() {
  const [single, setSingle] = useState([40]);
  const [range, setRange] = useState([20, 70]);

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["bottom", "left", "right"]}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-8 px-4 pb-10 pt-4"
      >
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            Slider
          </Text>
          <Text className="text-sm text-text-soft">
            Selección de un valor o rango arrastrando los controles o tocando la
            pista.
          </Text>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Valor único</Text>
          <Slider
            value={single}
            onValueChange={setSingle}
            min={0}
            max={100}
            step={1}
          />
          <Text className="text-sm text-muted-foreground">
            Valor: {single[0]}
          </Text>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Rango</Text>
          <Slider
            value={range}
            onValueChange={setRange}
            min={0}
            max={100}
            step={5}
          />
          <Text className="text-sm text-muted-foreground">
            Mínimo: {range[0]} — Máximo: {range[1]}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}