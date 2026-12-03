import { Icon, type IconSize } from "@caeher/ui-native";
import { Check, Plus, Search } from "lucide-react-native";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ICON_PREVIEW: {
  label: string;
  icon: typeof Check;
}[] = [
  { label: "Check", icon: Check },
  { label: "Plus", icon: Plus },
  { label: "Search", icon: Search },
];

const ICON_SIZES: IconSize[] = ["xs", "sm", "lg"];

export function IconScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background" edges={["bottom", "left", "right"]}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-6 px-4 pb-10 pt-4"
      >
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            Icon
          </Text>
          <Text className="text-sm text-text-soft">
            Iconos Lucide con tamaños xs, sm y lg.
          </Text>
        </View>

        <View className="gap-3">
          {ICON_PREVIEW.map(({ label, icon }) => (
            <View key={label} className="gap-2">
              <Text className="font-mono text-sm text-foreground">{label}</Text>
              <View className="flex-row flex-wrap items-end gap-6">
                {ICON_SIZES.map((size) => (
                  <View key={size} className="items-center gap-1.5">
                    <Icon icon={icon} size={size} />
                    <Text className="font-mono text-xs text-text-dim">{size}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}