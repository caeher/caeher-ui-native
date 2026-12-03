import type { RouteProp } from "@react-navigation/native";
import { useNavigation, useRoute } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useLayoutEffect } from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { findCatalogEntry } from "../catalog/registry";
import { PendingPlaceholder } from "../components/pending-placeholder";
import type { RootStackParamList } from "../navigation/types";

type DetailRouteProp = RouteProp<RootStackParamList, "CatalogDetail">;
type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "CatalogDetail"
>;

export function CatalogDetailScreen() {
  const { params } = useRoute<DetailRouteProp>();
  const navigation = useNavigation<NavigationProp>();
  const entry = findCatalogEntry(params.slug);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: entry?.title ?? params.slug,
    });
  }, [entry?.title, navigation, params.slug]);

  if (!entry) {
    return (
      <SafeAreaView
        className="flex-1 bg-background"
        edges={["bottom", "left", "right"]}
      >
        <View className="flex-1 items-center justify-center px-6">
          <Text className="text-center text-foreground">
            Entrada «{params.slug}» no encontrada en el registro.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const Demo = entry.Demo;

  if (entry.status === "ready" && Demo) {
    return <Demo />;
  }

  return (
    <SafeAreaView
      className="flex-1 bg-background"
      edges={["bottom", "left", "right"]}
    >
      <PendingPlaceholder title={entry.title} description={entry.description} />
    </SafeAreaView>
  );
}