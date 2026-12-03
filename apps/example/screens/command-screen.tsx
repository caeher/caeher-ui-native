import {
  Button,
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@caeher/ui-native";
import { useState } from "react";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function CommandScreen() {
  const [open, setOpen] = useState(false);
  const [lastChoice, setLastChoice] = useState<string | null>(null);

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["bottom", "left", "right"]}>
      <View className="flex-1 gap-6 px-4 pb-10 pt-4">
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            Command
          </Text>
          <Text className="text-sm text-text-soft">
            Hoja inferior con lista filtrable al escribir. Equivalente móvil de
            la paleta de comandos.
          </Text>
        </View>

        <Button variant="outline" onPress={() => setOpen(true)}>
          Buscar
        </Button>

        {lastChoice ? (
          <Text className="text-sm text-foreground">
            Última opción:{" "}
            <Text className="font-medium text-foreground">{lastChoice}</Text>
          </Text>
        ) : (
          <Text className="text-sm text-muted-foreground">
            Elige un comando para ver el resultado aquí.
          </Text>
        )}

        <CommandDialog open={open} onOpenChange={setOpen}>
          <Command>
            <CommandInput />
            <CommandList>
              <CommandEmpty>No se encontraron resultados.</CommandEmpty>
              <CommandGroup heading="Navegación">
                <CommandItem
                  value="inicio"
                  onSelect={() => setLastChoice("Inicio")}
                >
                  Inicio
                </CommandItem>
                <CommandItem
                  value="ajustes"
                  onSelect={() => setLastChoice("Ajustes")}
                >
                  Ajustes
                </CommandItem>
              </CommandGroup>
              <CommandSeparator />
              <CommandGroup heading="Acciones">
                <CommandItem
                  value="copiar"
                  onSelect={() => setLastChoice("Copiar")}
                >
                  Copiar
                </CommandItem>
                <CommandItem
                  value="salir"
                  onSelect={() => setLastChoice("Salir")}
                >
                  Salir
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialog>
      </View>
    </SafeAreaView>
  );
}