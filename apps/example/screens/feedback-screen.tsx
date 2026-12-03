import {
  Progress,
  Separator,
  Skeleton,
  Spinner,
} from "@caeher/ui-native";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function FeedbackScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background" edges={["bottom", "left", "right"]}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-8 px-4 pb-10 pt-4"
      >
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            Separator, Skeleton, Spinner, Progress
          </Text>
          <Text className="text-sm text-text-soft">
            Feedback visual: separadores, carga y progreso determinado.
          </Text>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Separator</Text>
          <View className="gap-4">
            <Text className="text-sm text-muted-foreground">
              Horizontal: divide bloques de contenido.
            </Text>
            <Separator />
            <View className="flex-row items-stretch gap-3">
              <Text className="text-sm text-foreground">Izquierda</Text>
              <Separator orientation="vertical" className="h-10" />
              <Text className="text-sm text-foreground">Derecha</Text>
            </View>
          </View>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Skeleton</Text>
          <View className="gap-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-24 w-full rounded-md" />
          </View>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Spinner</Text>
          <Spinner />
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Progress</Text>
          <View className="gap-4">
            <Progress value={0} />
            <Progress value={40} />
            <Progress value={100} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}