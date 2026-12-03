import {
  ComboboxField,
  MultiSelectField,
  SelectField,
  TagsField,
} from "@caeher/ui-native";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const CITIES = [
  { value: "ss", label: "San Salvador" },
  { value: "sa", label: "Santa Ana" },
  { value: "sm", label: "San Miguel" },
  { value: "so", label: "Sonsonate" },
];

const LANGUAGES = [
  { value: "ts", label: "TypeScript" },
  { value: "php", label: "PHP" },
  { value: "py", label: "Python" },
  { value: "go", label: "Go" },
];

export function SelectScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background" edges={["bottom", "left", "right"]}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-10 px-4 pb-10 pt-4"
      >
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            Selección y etiquetas
          </Text>
          <Text className="text-sm text-text-soft">
            Listas desplegables con hoja inferior táctil y campo de etiquetas libre.
          </Text>
        </View>

        <View className="gap-5">
          <Text className="font-mono text-sm text-foreground">SelectField</Text>
          <SelectField
            label="País"
            hint="Opciones agrupadas por región."
            placeholder="Elige un país"
            options={[
              {
                label: "Centroamérica",
                options: [
                  { value: "sv", label: "El Salvador" },
                  { value: "gt", label: "Guatemala" },
                  { value: "hn", label: "Honduras" },
                ],
              },
              {
                label: "Norteamérica",
                options: [
                  { value: "mx", label: "México" },
                  { value: "us", label: "Estados Unidos" },
                ],
              },
            ]}
          />
        </View>

        <View className="gap-5">
          <Text className="font-mono text-sm text-foreground">ComboboxField</Text>
          <ComboboxField
            label="Ciudad"
            options={CITIES}
            placeholder="Busca una ciudad"
          />
          <ComboboxField
            label="Plan"
            error="Elige un plan"
            options={[
              { value: "free", label: "Gratis" },
              { value: "pro", label: "Pro" },
            ]}
          />
        </View>

        <View className="gap-5">
          <Text className="font-mono text-sm text-foreground">MultiSelectField</Text>
          <MultiSelectField
            label="Lenguajes"
            hint="Puedes elegir varios."
            options={LANGUAGES}
            defaultValue={["ts"]}
            maxBadges={3}
          />
        </View>

        <View className="gap-5">
          <Text className="font-mono text-sm text-foreground">TagsField</Text>
          <TagsField
            label="Etiquetas"
            hint="Enter o coma para añadir."
            placeholder="Añadir etiqueta"
            defaultValue={["react-native"]}
            max={5}
            validate={(tag) => tag.length >= 2}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}