import { NavBar } from "@caeher/ui-native";
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function NavBarScreen() {
  const insets = useSafeAreaInsets();
  const [selectedLink, setSelectedLink] = useState<string | null>(null);

  return (
    <View className="flex-1 bg-background">
      <NavBar
        links={[
          { label: "Trabajo", onPress: () => setSelectedLink("Trabajo") },
          { label: "Acerca", onPress: () => setSelectedLink("Acerca") },
          { label: "Contacto", onPress: () => setSelectedLink("Contacto") },
        ]}
        cta={{ label: "Escribir", onPress: () => setSelectedLink("CTA: Escribir") }}
      />
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-4 px-5 pt-6"
        contentContainerStyle={{ paddingBottom: Math.max(insets.bottom, 12) }}
      >
        <Text className="text-2xl font-semibold tracking-display text-foreground">
          NavBar
        </Text>
        <Text className="text-sm leading-relaxed text-text-soft">
          Cabecera del portafolio en móvil: marca a la izquierda, acción principal y
          menú hamburguesa a la derecha. Los enlaces de navegación viven en un panel
          lateral (Sheet), no en la barra, para conservar espacio en pantallas
          estrechas.
        </Text>
        <Text className="text-sm leading-relaxed text-text-soft">
          Abre el menú, elige una sección y comprueba que el panel se cierra antes de
          ver la selección debajo.
        </Text>
        {selectedLink ? (
          <Text className="text-sm font-medium text-foreground">
            Selección: {selectedLink}
          </Text>
        ) : null}
      </ScrollView>
    </View>
  );
}