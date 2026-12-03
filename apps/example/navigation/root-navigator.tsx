import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { CatalogDetailScreen } from "../screens/catalog-detail-screen";
import { CatalogIndexScreen } from "../screens/catalog-index-screen";
import type { RootStackParamList } from "./types";

const Stack = createNativeStackNavigator<RootStackParamList>();

const headerOptions = {
  headerStyle: { backgroundColor: "#1b1b19" },
  headerTintColor: "#f0efe9",
  headerTitleStyle: { color: "#f0efe9" },
  headerShadowVisible: false,
  contentStyle: { backgroundColor: "#141413" },
};

export function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={headerOptions}>
      <Stack.Screen
        name="CatalogIndex"
        component={CatalogIndexScreen}
        options={{ title: "Catálogo" }}
      />
      <Stack.Screen
        name="CatalogDetail"
        component={CatalogDetailScreen}
        options={({ route }) => ({
          title: route.params.slug,
        })}
      />
    </Stack.Navigator>
  );
}