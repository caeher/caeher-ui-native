import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
  type AvatarSize,
} from "@caeher/ui-native";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SIZES: AvatarSize[] = ["sm", "default", "lg"];

const AVATAR_URI = "https://i.pravatar.cc/150?img=12";
const BROKEN_URI = "https://i.pravatar.cc/invalid-image-path";

export function AvatarScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background" edges={["bottom", "left", "right"]}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-8 px-4 pb-10 pt-4"
      >
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            Avatar
          </Text>
          <Text className="text-sm text-text-soft">
            Imagen de perfil, iniciales de respaldo, insignia y grupos.
          </Text>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Imagen</Text>
          <Avatar accessibilityLabel="Usuario de demostración">
            <AvatarImage source={{ uri: AVATAR_URI }} />
            <AvatarFallback>UD</AvatarFallback>
          </Avatar>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">
            Fallback (URI inválida)
          </Text>
          <Avatar accessibilityLabel="María López">
            <AvatarImage source={{ uri: BROKEN_URI }} />
            <AvatarFallback>ML</AvatarFallback>
          </Avatar>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Tamaños</Text>
          <View className="flex-row items-center gap-4">
            {SIZES.map((size) => (
              <Avatar key={size} size={size} accessibilityLabel={`Avatar ${size}`}>
                <AvatarImage source={{ uri: `${AVATAR_URI}&s=${size}` }} />
                <AvatarFallback>{size.slice(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
            ))}
          </View>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Grupo</Text>
          <AvatarGroup>
            <Avatar accessibilityLabel="Miembro 1">
              <AvatarImage source={{ uri: "https://i.pravatar.cc/150?img=1" }} />
              <AvatarFallback>M1</AvatarFallback>
            </Avatar>
            <Avatar accessibilityLabel="Miembro 2">
              <AvatarImage source={{ uri: "https://i.pravatar.cc/150?img=2" }} />
              <AvatarFallback>M2</AvatarFallback>
            </Avatar>
            <Avatar accessibilityLabel="Miembro 3">
              <AvatarImage source={{ uri: "https://i.pravatar.cc/150?img=3" }} />
              <AvatarFallback>M3</AvatarFallback>
            </Avatar>
            <AvatarGroupCount>+2</AvatarGroupCount>
          </AvatarGroup>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Insignia</Text>
          <Avatar accessibilityLabel="Usuario en línea">
            <AvatarImage source={{ uri: AVATAR_URI }} />
            <AvatarFallback>UD</AvatarFallback>
            <AvatarBadge />
          </Avatar>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}