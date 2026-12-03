import {
  ColorField,
  FileField,
  RatingField,
} from "@caeher/ui-native";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function SpecialFieldsScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background" edges={["bottom", "left", "right"]}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-10 px-4 pb-10 pt-4"
      >
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            Valoración, color y archivos
          </Text>
          <Text className="text-sm text-text-soft">
            Campos especiales con controles adaptados a React Native.
          </Text>
        </View>

        <View className="gap-5">
          <Text className="font-mono text-sm text-foreground">RatingField</Text>
          <RatingField
            label="Valoración"
            hint="Pulsa una estrella; otra vez en la misma la borra."
            defaultValue={3}
          />
          <RatingField label="Solo lectura" defaultValue={4} disabled />
        </View>

        <View className="gap-5">
          <Text className="font-mono text-sm text-foreground">ColorField</Text>
          <ColorField
            label="Color de acento"
            hint="Escribe un hex válido (#RRGGBB) o usa el valor por defecto."
          />
          <ColorField
            label="Inválido"
            defaultValue="#zzz"
            error="Introduce un color hexadecimal válido."
          />
        </View>

        <View className="gap-5">
          <Text className="font-mono text-sm text-foreground">FileField</Text>
          <FileField
            label="Un archivo"
            hint="Abre el selector del sistema; cancelar no vacía la lista."
          />
          <FileField
            label="Varios archivos"
            multiple
            hint="Cada elección suma otro archivo a la lista."
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}