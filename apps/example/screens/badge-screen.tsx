import { Badge, type BadgeProps } from "@caeher/ui-native";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const VARIANTS: NonNullable<BadgeProps["variant"]>[] = [
  "default",
  "secondary",
  "outline",
  "solid",
  "gold",
  "pill",
  "mono",
  "destructive",
  "ghost",
  "link",
];

export function BadgeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background" edges={["bottom", "left", "right"]}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-8 px-4 pb-10 pt-4"
      >
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            Badge
          </Text>
          <Text className="text-sm text-text-soft">
            Etiquetas compactas con variantes alineadas a caeher/badge.
          </Text>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Variantes</Text>
          <View className="flex-row flex-wrap gap-3">
            {VARIANTS.map((variant) => (
              <Badge key={variant} variant={variant}>
                {variant}
              </Badge>
            ))}
          </View>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Destacados</Text>
          <View className="flex-row flex-wrap gap-3">
            <Badge variant="pill">@caeher/ui-native</Badge>
            <Badge variant="gold">gold</Badge>
          </View>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Estados</Text>
          <View className="flex-row flex-wrap gap-3">
            <Badge aria-invalid variant="outline">
              invalid
            </Badge>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}