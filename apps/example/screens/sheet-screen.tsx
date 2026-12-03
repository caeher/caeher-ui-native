import {
  ActionSheet,
  ActionSheetContent,
  ActionSheetTrigger,
  Button,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@caeher/ui-native";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function SheetScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background" edges={["bottom", "left", "right"]}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-10 px-4 pb-10 pt-4"
      >
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            Sheet, Drawer y action sheet
          </Text>
          <Text className="text-sm text-text-soft">
            Panel lateral, menú inferior con agarre y lista de acciones táctiles en
            lugar del menú contextual de escritorio.
          </Text>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Sheet</Text>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline">Abrir panel lateral</Button>
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Ajustes rápidos</SheetTitle>
                <SheetDescription>
                  Este panel entra desde la derecha. Arrástralo hacia la derecha, toca
                  el fondo o la X para cerrar.
                </SheetDescription>
              </SheetHeader>
              <SheetFooter className="flex-row justify-end gap-2">
                <SheetClose asChild>
                  <Button variant="outline">Cerrar</Button>
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Drawer</Text>
          <Drawer>
            <DrawerTrigger asChild>
              <Button variant="outline">Abrir menú de navegación</Button>
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>Navegación</DrawerTitle>
                <DrawerDescription>
                  Accesos rápidos del catálogo de ejemplo.
                </DrawerDescription>
              </DrawerHeader>
              <View className="gap-0 px-2 pb-4">
                <DrawerClose asChild>
                  <Button variant="ghost" className="min-h-11 w-full justify-start">
                    Inicio
                  </Button>
                </DrawerClose>
                <DrawerClose asChild>
                  <Button variant="ghost" className="min-h-11 w-full justify-start">
                    Proyectos
                  </Button>
                </DrawerClose>
                <DrawerClose asChild>
                  <Button variant="ghost" className="min-h-11 w-full justify-start">
                    Contacto
                  </Button>
                </DrawerClose>
              </View>
              <DrawerFooter>
                <DrawerClose asChild>
                  <Button variant="secondary" className="w-full">
                    Cerrar menú
                  </Button>
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Action sheet</Text>
          <ActionSheet
            actions={[
              { label: "Compartir enlace" },
              { label: "Eliminar elemento", destructive: true },
            ]}
          >
            <ActionSheetTrigger asChild>
              <Button variant="outline">Mostrar acciones</Button>
            </ActionSheetTrigger>
            <ActionSheetContent />
          </ActionSheet>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}