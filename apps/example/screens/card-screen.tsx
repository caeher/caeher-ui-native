import {
  Button,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@caeher/ui-native";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function ButtonLabel({ children }: { children: string }) {
  return <Text className="text-inherit text-sm font-medium">{children}</Text>;
}

export function CardScreen() {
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
            Card
          </Text>
          <Text className="text-sm text-text-soft">
            Contenedor con cabecera, contenido y pie alineados con caeher/card.
          </Text>
        </View>

        <Card>
          <CardHeader>
            <CardTitle>Notificaciones</CardTitle>
            <CardDescription>
              Elige cómo quieres recibir actualizaciones del proyecto.
            </CardDescription>
            <CardAction>
              <Button variant="link" size="default">
                <ButtonLabel>Editar</ButtonLabel>
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <Text className="text-sm text-muted-foreground">
              Recibirás un resumen semanal por correo y alertas en la app cuando
              haya cambios en tus proyectos.
            </Text>
          </CardContent>
          <CardFooter className="gap-3">
            <Button variant="outline">
              <ButtonLabel>Cancelar</ButtonLabel>
            </Button>
            <Button variant="default">
              <ButtonLabel>Guardar</ButtonLabel>
            </Button>
          </CardFooter>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}