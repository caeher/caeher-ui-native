import {
  Button,
  Icon,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@caeher/ui-native";
import { FileText } from "lucide-react-native";
import { Image, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SAMPLE_IMAGE_URI =
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&h=200&fit=crop";

export function ItemScreen() {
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
            Item
          </Text>
          <Text className="text-sm text-text-soft">
            Filas con medios, contenido y acciones.
          </Text>
        </View>

        <ItemGroup className="gap-3">
          <ItemHeader>
            <Text className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Recientes
            </Text>
          </ItemHeader>

          <Item variant="outline">
            <ItemMedia variant="icon">
              <Icon icon={FileText} size="sm" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Borrador del informe</ItemTitle>
              <ItemDescription>
                Última edición hace 2 horas. Pendiente de revisión por el
                equipo.
              </ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button size="sm" variant="outline">
                Abrir
              </Button>
            </ItemActions>
            <ItemFooter>
              <Text className="text-xs text-muted-foreground">
                Modificado hace 2 horas
              </Text>
            </ItemFooter>
          </Item>

          <ItemSeparator />

          <Item variant="outline">
            <ItemMedia variant="image">
              <Image
                source={{ uri: SAMPLE_IMAGE_URI }}
                className="h-full w-full"
                resizeMode="cover"
              />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Portada del proyecto</ItemTitle>
            </ItemContent>
          </Item>
        </ItemGroup>
      </ScrollView>
    </SafeAreaView>
  );
}