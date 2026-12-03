import { Button, toast, Toaster } from "@caeher/ui-native";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function ToastScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background" edges={["bottom", "left", "right"]}>
      <View className="flex-1">
        <ScrollView
          className="flex-1"
          contentContainerClassName="gap-6 px-4 pb-10 pt-4"
        >
          <View className="gap-1">
            <Text className="text-2xl font-semibold tracking-display text-foreground">
              Toast
            </Text>
            <Text className="text-sm text-text-soft">
              Notificaciones efímeras en la parte inferior. Máximo tres visibles;
              el resto desplaza el más antiguo.
            </Text>
          </View>

          <View className="gap-3">
            <Button
              variant="outline"
              onPress={() =>
                toast("Mensaje simple", {
                  description: "Texto de apoyo opcional.",
                })
              }
            >
              Mensaje simple
            </Button>

            <Button
              variant="secondary"
              onPress={() =>
                toast.success("Guardado", {
                  description: "Los cambios se aplicaron correctamente.",
                })
              }
            >
              Éxito
            </Button>

            <Button
              variant="destructive"
              onPress={() =>
                toast.error("No se pudo completar", {
                  description: "Revisa la conexión e inténtalo de nuevo.",
                })
              }
            >
              Error
            </Button>

            <Button
              onPress={() => {
                const work = new Promise<void>((resolve) => {
                  setTimeout(resolve, 800);
                });
                void toast.promise(work, {
                  loading: "Procesando…",
                  success: "Listo",
                  error: "Algo salió mal",
                });
              }}
            >
              Promesa (800 ms)
            </Button>
          </View>
        </ScrollView>

        <Toaster />
      </View>
    </SafeAreaView>
  );
}