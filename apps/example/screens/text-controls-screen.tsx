import { Input, Label, Textarea } from "@caeher/ui-native";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const EMAIL_LABEL_ID = "demo-email-label";
const NOTES_LABEL_ID = "demo-notes-label";

export function TextControlsScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background" edges={["bottom", "left", "right"]}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-8 px-4 pb-10 pt-4"
      >
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            Input, Textarea y Label
          </Text>
          <Text className="text-sm text-text-soft">
            Campos de texto con foco, error, deshabilitado y etiquetas
            accesibles.
          </Text>
        </View>

        <View className="gap-2">
          <Text className="font-mono text-sm text-foreground">
            Label + Input (normal)
          </Text>
          <Label nativeID={EMAIL_LABEL_ID}>Correo electrónico</Label>
          <Input
            labelledBy={EMAIL_LABEL_ID}
            type="email"
            placeholder="tu@ejemplo.com"
          />
        </View>

        <View className="gap-2">
          <Text className="font-mono text-sm text-foreground">Input con error</Text>
          <Input
            aria-invalid
            placeholder="Valor no válido"
            defaultValue="abc"
          />
        </View>

        <View className="gap-2">
          <Text className="font-mono text-sm text-foreground">Input deshabilitado</Text>
          <Input disabled placeholder="No editable" defaultValue="Solo lectura" />
        </View>

        <View className="gap-2">
          <Text className="font-mono text-sm text-foreground">
            Label + Textarea
          </Text>
          <Label nativeID={NOTES_LABEL_ID}>Notas</Label>
          <Textarea
            labelledBy={NOTES_LABEL_ID}
            placeholder="Escribe tus comentarios aquí…"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}