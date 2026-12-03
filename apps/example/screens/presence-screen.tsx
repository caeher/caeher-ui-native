import {
  Button,
  P,
  Presence,
  Reveal,
  Stagger,
} from "@caeher/ui-native";
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

export function PresenceScreen() {
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, 12);
  const [showPresence, setShowPresence] = useState(true);
  const [demoKey, setDemoKey] = useState(0);

  const replay = () => {
    setDemoKey((k) => k + 1);
    setShowPresence(true);
  };

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["left", "right"]}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-8 px-4 pt-4"
        contentContainerStyle={{ paddingBottom: bottomPadding }}
      >
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            Presence
          </Text>
          <Text className="text-sm leading-relaxed text-text-soft">
            Monta y desmonta con animación, entra una sola vez con Reveal y
            escalona hijos con Stagger. Los valores de opacidad y desplazamiento
            coinciden con los keyframes del tema web.
          </Text>
        </View>

        <View className="gap-3">
          <Button
            variant="secondary"
            onPress={() => setShowPresence((v) => !v)}
          >
            {showPresence ? "Ocultar Presence" : "Mostrar Presence"}
          </Button>
          <Presence show={showPresence} variant="fade">
            <View className="rounded-lg border border-border bg-card px-4 py-3">
              <P className="text-sm text-foreground">
                Bloque con Presence (fade). Al ocultar, la salida dura 200 ms
                antes de desmontar.
              </P>
            </View>
          </Presence>
        </View>

        <View className="gap-3" key={`reveal-${demoKey}`}>
          <Button variant="outline" onPress={replay}>
            Repetir Reveal y Stagger
          </Button>

          <Reveal variant="up">
            <View className="rounded-lg border border-border bg-muted px-4 py-3">
              <P className="text-sm text-foreground">
                Reveal hacia arriba (16 px, 300 ms).
              </P>
            </View>
          </Reveal>

          <Stagger variant="fade" step={70} delay={0}>
            <View className="rounded-md bg-accent px-3 py-2">
              <Text className="text-sm text-foreground">Paso 1</Text>
            </View>
            <View className="rounded-md bg-accent px-3 py-2">
              <Text className="text-sm text-foreground">Paso 2</Text>
            </View>
            <View className="rounded-md bg-accent px-3 py-2">
              <Text className="text-sm text-foreground">Paso 3</Text>
            </View>
          </Stagger>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}