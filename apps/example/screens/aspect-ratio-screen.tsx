import { AspectRatio } from "@caeher/ui-native";
import { Image, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SAMPLE_IMAGE_URI =
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=450&fit=crop";

const SQUARE_IMAGE_URI =
  "https://images.unsplash.com/photo-1501785888041-af3efefcd018?w=400&h=400&fit=crop";

export function AspectRatioScreen() {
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
            AspectRatio
          </Text>
          <Text className="text-sm text-text-soft">
            Proporción fija para imágenes y medios.
          </Text>
        </View>

        <View className="gap-6">
          <View className="gap-2">
            <Text className="font-mono text-sm text-foreground">16 / 9</Text>
            <AspectRatio ratio={16 / 9} className="rounded-lg">
              <Image
                source={{ uri: SAMPLE_IMAGE_URI }}
                className="h-full w-full"
                resizeMode="cover"
              />
            </AspectRatio>
          </View>

          <View className="gap-2">
            <Text className="font-mono text-sm text-foreground">1 : 1</Text>
            <AspectRatio ratio={1} className="max-w-xs rounded-lg">
              <Image
                source={{ uri: SQUARE_IMAGE_URI }}
                className="h-full w-full"
                resizeMode="cover"
              />
            </AspectRatio>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}