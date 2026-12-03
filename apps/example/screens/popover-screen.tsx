import {
  Button,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@caeher/ui-native";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function PopoverScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background" edges={["bottom", "left", "right"]}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-10 px-4 pb-10 pt-4"
      >
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            Popover y Tooltip
          </Text>
          <Text className="text-sm text-text-soft">
            Contenido flotante anclado al disparador y ayuda contextual con
            pulsación larga.
          </Text>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Popover</Text>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">Abrir popover</Button>
            </PopoverTrigger>
            <PopoverContent>
              <PopoverHeader>
                <PopoverTitle>Dimensiones</PopoverTitle>
                <PopoverDescription>
                  Ajusta el ancho y la altura del área de trabajo antes de exportar.
                </PopoverDescription>
              </PopoverHeader>
            </PopoverContent>
          </Popover>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Tooltip</Text>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="secondary">Mantén pulsado</Button>
              </TooltipTrigger>
              <TooltipContent>Guardado en el dispositivo</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}