import "./global.css";

import { PACKAGE_NAME } from "@caeher/ui-native";
import { StatusBar } from "expo-status-bar";
import { Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  return (
    <GestureHandlerRootView className="flex-1">
      <SafeAreaProvider>
        <SafeAreaView className="flex-1 items-center justify-center bg-zinc-950">
          <View className="gap-2 px-6">
            <Text className="text-center text-xl font-semibold text-zinc-50">
              Caeher UI Native
            </Text>
            <Text className="text-center text-sm text-zinc-400">
              Catálogo en dispositivo — scaffold listo
            </Text>
            <Text className="text-center font-mono text-xs text-zinc-500">
              {PACKAGE_NAME}
            </Text>
          </View>
          <StatusBar style="light" />
        </SafeAreaView>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}