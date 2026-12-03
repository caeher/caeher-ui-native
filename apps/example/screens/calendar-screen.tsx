import { useState } from "react";
import {
  Calendar,
  DateField,
  DateRangeField,
  type DateRangeValue,
} from "@caeher/ui-native";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function CalendarScreen() {
  const [singleDay, setSingleDay] = useState<Date | undefined>();
  const [range, setRange] = useState<DateRangeValue | undefined>();

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["bottom", "left", "right"]}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-10 px-4 pb-10 pt-4"
      >
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            Calendario y fechas
          </Text>
          <Text className="text-sm text-text-soft">
            Elige un día o un rango en una hoja inferior; el calendario empieza la
            semana en lunes.
          </Text>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Calendar (single)</Text>
          <View className="rounded-lg border border-border bg-popover">
            <Calendar
              mode="single"
              selected={singleDay}
              onSelect={setSingleDay}
            />
          </View>
        </View>

        <View className="gap-5">
          <Text className="font-mono text-sm text-foreground">DateField</Text>
          <DateField
            label="Fecha de nacimiento"
            hint="Formato largo en español."
            placeholder="Elige una fecha"
          />
        </View>

        <View className="gap-5">
          <Text className="font-mono text-sm text-foreground">DateRangeField</Text>
          <DateRangeField
            label="Viaje"
            hint="Cierra la hoja al completar el rango."
            placeholder="Elige un rango"
            value={range}
            onValueChange={setRange}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}