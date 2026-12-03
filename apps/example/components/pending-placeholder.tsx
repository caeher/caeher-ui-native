import { Text, View } from "react-native";

type PendingPlaceholderProps = {
  title: string;
  description: string;
};

export function PendingPlaceholder({
  title,
  description,
}: PendingPlaceholderProps) {
  return (
    <View className="flex-1 items-center justify-center gap-3 px-6">
      <Text className="text-center text-xl font-semibold text-foreground">
        {title}
      </Text>
      <Text className="text-center text-sm text-text-soft">{description}</Text>
      <View className="mt-2 rounded-lg border border-border bg-card px-4 py-3">
        <Text className="text-center text-sm font-medium text-text-dim">
          Pendiente
        </Text>
      </View>
    </View>
  );
}