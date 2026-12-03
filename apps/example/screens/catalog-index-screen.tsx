import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  catalogEntriesByCategory,
  type CatalogEntry,
} from "../catalog/registry";
import type { RootStackParamList } from "../navigation/types";

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "CatalogIndex"
>;

function CatalogRow({ entry }: { entry: CatalogEntry }) {
  const navigation = useNavigation<NavigationProp>();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={entry.title}
      className="border-b border-border px-4 py-3.5 active:opacity-60"
      onPress={() =>
        navigation.navigate("CatalogDetail", { slug: entry.slug })
      }
    >
      <View className="flex-row items-center justify-between gap-2">
        <Text className="flex-1 text-base text-foreground">{entry.title}</Text>
        {entry.status === "ready" ? (
          <Text className="text-xs text-success">Listo</Text>
        ) : (
          <Text className="text-xs text-text-dim">Pendiente</Text>
        )}
      </View>
      <Text className="mt-1 text-sm text-text-soft">{entry.description}</Text>
    </Pressable>
  );
}

export function CatalogIndexScreen() {
  const groups = catalogEntriesByCategory();

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["bottom", "left", "right"]}>
      <ScrollView className="flex-1">
        <View className="gap-1 border-b border-border px-4 pb-4 pt-2">
          <Text className="text-sm text-text-soft">
            Componentes nativos Caeher UI — equivalente al índice de la
            documentación web.
          </Text>
        </View>

        {groups.map(({ category, entries }) => (
          <View key={category} className="pt-4">
            <Text className="px-4 pb-2 text-xs font-medium uppercase tracking-wide text-text-soft">
              {category}
            </Text>
            {entries.map((entry) => (
              <CatalogRow key={entry.slug} entry={entry} />
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}