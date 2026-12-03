import type { ReactNode } from "react";
import {
  Eyebrow,
  Logo,
  SectionHeading,
  Wordmark,
} from "@caeher/ui-native";
import { ScrollView, Text, View } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

function DemoBlock({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <View className="gap-3">
      <Text className="font-mono text-sm text-foreground">{label}</Text>
      {children}
    </View>
  );
}

export function LogoScreen() {
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, 12);

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["left", "right"]}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-10 px-4 pt-4"
        contentContainerStyle={{ paddingBottom: bottomPadding }}
      >
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            Logo
          </Text>
          <Text className="text-sm text-text-soft">
            Isotipo, lockup, wordmark y encabezados de sección del portafolio.
          </Text>
        </View>

        <DemoBlock label="Isotipo (mark)">
          <Logo variant="mark" size={40} />
        </DemoBlock>

        <DemoBlock label="Lockup">
          <Logo variant="lockup" size={36} />
        </DemoBlock>

        <DemoBlock label="Mono">
          <Logo variant="mono" size={40} ink="#d7d5c7" />
        </DemoBlock>

        <DemoBlock label="Animado (entrada de la barra)">
          <Logo variant="mark" size={48} animated />
        </DemoBlock>

        <DemoBlock label="Wordmark tipográfico">
          <Wordmark />
        </DemoBlock>

        <DemoBlock label="Wordmark con isotipo">
          <Wordmark logo />
        </DemoBlock>

        <DemoBlock label="Wordmark sin nombre">
          <Wordmark name={false} />
        </DemoBlock>

        <DemoBlock label="Eyebrow">
          <Eyebrow>Portafolio</Eyebrow>
        </DemoBlock>

        <DemoBlock label="Eyebrow con punto">
          <Eyebrow dot>01 / Proyectos</Eyebrow>
        </DemoBlock>

        <DemoBlock label="SectionHeading">
          <SectionHeading
            eyebrow="Seleccionado"
            title="Proyectos recientes"
            aside="Una muestra de trabajo en productos digitales, interfaces y sistemas de diseño."
          />
        </DemoBlock>
      </ScrollView>
    </SafeAreaView>
  );
}