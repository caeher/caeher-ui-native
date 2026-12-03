import {
  Button,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@caeher/ui-native";
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function DropdownMenuScreen() {
  const [notifications, setNotifications] = useState(true);
  const [theme, setTheme] = useState("oscuro");

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["bottom", "left", "right"]}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-6 px-4 pb-10 pt-4"
      >
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            DropdownMenu
          </Text>
          <Text className="text-sm text-text-soft">
            Menú de acciones anclado al botón que lo abre. Toca fuera para
            cerrar.
          </Text>
        </View>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">Acciones</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Elemento</DropdownMenuLabel>
            <DropdownMenuItem onPress={() => undefined}>Editar</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem destructive onPress={() => undefined}>
              Eliminar
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem
              checked={notifications}
              onCheckedChange={setNotifications}
            >
              Notificaciones
            </DropdownMenuCheckboxItem>
            <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
              <DropdownMenuRadioItem value="claro">Tema claro</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="oscuro">Tema oscuro</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </ScrollView>
    </SafeAreaView>
  );
}