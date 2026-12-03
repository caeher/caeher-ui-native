import {
  Alert,
  AlertDescription,
  AlertTitle,
  Icon,
  type VariantProps,
  alertVariants,
} from "@caeher/ui-native";
import {
  CircleAlert,
  CircleCheck,
  Info,
  TriangleAlert,
} from "lucide-react-native";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type AlertVariant = NonNullable<
  VariantProps<typeof alertVariants>["variant"]
>;

const DEMOS: {
  variant: AlertVariant;
  title: string;
  description: string;
  icon: typeof Info;
}[] = [
  {
    variant: "default",
    title: "Actualización disponible",
    description: "Hay una nueva versión del paquete lista para instalar.",
    icon: CircleAlert,
  },
  {
    variant: "info",
    title: "Información",
    description: "Los cambios en el tema se aplican al reiniciar la vista.",
    icon: Info,
  },
  {
    variant: "success",
    title: "Guardado",
    description: "Tus preferencias se guardaron correctamente.",
    icon: CircleCheck,
  },
  {
    variant: "warning",
    title: "Revisa la configuración",
    description: "Falta confirmar el correo antes de publicar.",
    icon: TriangleAlert,
  },
  {
    variant: "destructive",
    title: "No se pudo conectar",
    description: "Comprueba tu red e inténtalo de nuevo en unos minutos.",
    icon: CircleAlert,
  },
];

export function AlertScreen() {
  return (
    <SafeAreaView
      className="flex-1 bg-background"
      edges={["bottom", "left", "right"]}
    >
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-8 px-4 pb-10 pt-4"
      >
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            Alert
          </Text>
          <Text className="text-sm text-text-soft">
            Mensajes destacados con variantes alineadas a caeher/alert.
          </Text>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Variantes</Text>
          <View className="gap-3">
            {DEMOS.map((demo) => (
              <Alert key={demo.variant} variant={demo.variant}>
                <Icon icon={demo.icon} size="sm" />
                <AlertTitle>{demo.title}</AlertTitle>
                <AlertDescription>{demo.description}</AlertDescription>
              </Alert>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}