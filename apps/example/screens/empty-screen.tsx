import {
  Button,
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  Icon,
} from "@caeher/ui-native";
import { Inbox } from "lucide-react-native";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function EmptyScreen() {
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
            Empty
          </Text>
          <Text className="text-sm text-text-soft">
            Estado vacío con icono, título, descripción y acción.
          </Text>
        </View>

        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <Icon icon={Inbox} size="md" className="size-6" />
            </EmptyMedia>
            <EmptyTitle>Sin resultados</EmptyTitle>
            <EmptyDescription>
              No hay elementos que mostrar todavía. Crea uno nuevo para
              empezar.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button size="sm">Crear elemento</Button>
          </EmptyContent>
        </Empty>
      </ScrollView>
    </SafeAreaView>
  );
}