import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  Checkbox,
  Label,
  RadioGroup,
  RadioGroupItem,
  Switch,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
} from "@caeher/ui-native";

const CHECKBOX_LABEL_ID = "demo-checkbox-label";
const SWITCH_LABEL_ID = "demo-switch-label";
const RADIO_A_ID = "demo-radio-a";
const RADIO_B_ID = "demo-radio-b";
const RADIO_C_ID = "demo-radio-c";

export function ChoiceControlsScreen() {
  const [toggleSingle, setToggleSingle] = useState<string | undefined>("left");
  const [toggleMultiple, setToggleMultiple] = useState<string[]>(["bold"]);

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["bottom", "left", "right"]}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-8 px-4 pb-10 pt-4"
      >
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            Checkbox, Switch, Radio y Toggle
          </Text>
          <Text className="text-sm text-text-soft">
            Controles de selección con estados controlados, deshabilitado y
            variantes de tamaño.
          </Text>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Checkbox</Text>
          <View className="flex-row items-center gap-3">
            <Checkbox defaultChecked accessibilityLabel="Opción activada" />
            <Label nativeID={CHECKBOX_LABEL_ID}>Activado por defecto</Label>
          </View>
          <View className="flex-row items-center gap-3">
            <Checkbox accessibilityLabel="Opción desactivada" />
            <Label>Desactivado</Label>
          </View>
          <View className="flex-row items-center gap-3">
            <Checkbox disabled defaultChecked accessibilityLabel="Deshabilitado" />
            <Label disabled>Deshabilitado</Label>
          </View>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Switch</Text>
          <View className="flex-row items-center gap-3">
            <Switch defaultChecked accessibilityLabel="Interruptor default" />
            <Label nativeID={SWITCH_LABEL_ID}>Tamaño default</Label>
          </View>
          <View className="flex-row items-center gap-3">
            <Switch size="sm" accessibilityLabel="Interruptor pequeño" />
            <Label>Tamaño sm</Label>
          </View>
          <View className="flex-row items-center gap-3">
            <Switch size="sm" disabled defaultChecked accessibilityLabel="Switch deshabilitado" />
            <Label disabled>Deshabilitado</Label>
          </View>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">RadioGroup</Text>
          <RadioGroup defaultValue="b">
            <View className="flex-row items-center gap-3">
              <RadioGroupItem value="a" accessibilityLabelledBy={RADIO_A_ID} />
              <Label nativeID={RADIO_A_ID}>Opción A</Label>
            </View>
            <View className="flex-row items-center gap-3">
              <RadioGroupItem value="b" accessibilityLabelledBy={RADIO_B_ID} />
              <Label nativeID={RADIO_B_ID}>Opción B (por defecto)</Label>
            </View>
            <View className="flex-row items-center gap-3">
              <RadioGroupItem value="c" accessibilityLabelledBy={RADIO_C_ID} />
              <Label nativeID={RADIO_C_ID}>Opción C</Label>
            </View>
          </RadioGroup>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Toggle outline</Text>
          <View className="flex-row gap-3">
            <Toggle variant="outline" defaultPressed accessibilityLabel="Toggle activado">
              <Text className="text-sm">On</Text>
            </Toggle>
            <Toggle variant="outline" accessibilityLabel="Toggle desactivado">
              <Text className="text-sm">Off</Text>
            </Toggle>
          </View>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">
            ToggleGroup (single)
          </Text>
          <ToggleGroup
            type="single"
            variant="outline"
            value={toggleSingle}
            onValueChange={(v) => setToggleSingle(v as string | undefined)}
          >
            <ToggleGroupItem value="left" accessibilityLabel="Alinear izquierda">
              <Text className="text-sm">Izq.</Text>
            </ToggleGroupItem>
            <ToggleGroupItem value="center" accessibilityLabel="Centrar">
              <Text className="text-sm">Cent.</Text>
            </ToggleGroupItem>
            <ToggleGroupItem value="right" accessibilityLabel="Alinear derecha">
              <Text className="text-sm">Der.</Text>
            </ToggleGroupItem>
          </ToggleGroup>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">
            ToggleGroup (multiple)
          </Text>
          <ToggleGroup
            type="multiple"
            variant="outline"
            value={toggleMultiple}
            onValueChange={(v) => setToggleMultiple((v as string[]) ?? [])}
          >
            <ToggleGroupItem value="bold" accessibilityLabel="Negrita">
              <Text className="text-sm font-bold">B</Text>
            </ToggleGroupItem>
            <ToggleGroupItem value="italic" accessibilityLabel="Cursiva">
              <Text className="text-sm italic">I</Text>
            </ToggleGroupItem>
            <ToggleGroupItem value="underline" accessibilityLabel="Subrayado">
              <Text className="text-sm underline">U</Text>
            </ToggleGroupItem>
          </ToggleGroup>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}