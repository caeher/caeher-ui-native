import { Text, View } from "react-native";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@caeher/ui-native";

export function DisclosureScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background" edges={["bottom", "left", "right"]}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-10 px-4 pb-10 pt-4"
      >
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            Tabs, acordeón y colapsable
          </Text>
          <Text className="text-sm text-text-soft">
            Patrones de revelado progresivo con accesibilidad y animación
            respetando «reducir movimiento».
          </Text>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Tabs (default)</Text>
          <Tabs defaultValue="cuenta">
            <TabsList>
              <TabsTrigger value="cuenta">Cuenta</TabsTrigger>
              <TabsTrigger value="seguridad">Seguridad</TabsTrigger>
              <TabsTrigger value="facturacion">Facturación</TabsTrigger>
            </TabsList>
            <TabsContent value="cuenta">
              <Text className="text-sm text-foreground">
                Datos de perfil, correo y preferencias de la cuenta.
              </Text>
            </TabsContent>
            <TabsContent value="seguridad">
              <Text className="text-sm text-foreground">
                Contraseña, autenticación en dos pasos y sesiones activas.
              </Text>
            </TabsContent>
            <TabsContent value="facturacion">
              <Text className="text-sm text-foreground">
                Plan actual, método de pago y historial de facturas.
              </Text>
            </TabsContent>
          </Tabs>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Tabs (line)</Text>
          <Tabs defaultValue="resumen">
            <TabsList variant="line">
              <TabsTrigger value="resumen">Resumen</TabsTrigger>
              <TabsTrigger value="actividad">Actividad</TabsTrigger>
            </TabsList>
            <TabsContent value="resumen">
              <Text className="text-sm text-foreground">
                Vista general con métricas clave del periodo.
              </Text>
            </TabsContent>
            <TabsContent value="actividad">
              <Text className="text-sm text-foreground">
                Registro cronológico de eventos recientes.
              </Text>
            </TabsContent>
          </Tabs>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Accordion (single)</Text>
          <Accordion type="single" defaultValue="envio" collapsible>
            <AccordionItem value="envio">
              <AccordionTrigger>¿Cuándo llega mi pedido?</AccordionTrigger>
              <AccordionContent>
                Los envíos estándar tardan de 3 a 5 días hábiles dentro del país.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="devoluciones">
              <AccordionTrigger>¿Puedo devolver un artículo?</AccordionTrigger>
              <AccordionContent>
                Tienes 30 días desde la entrega para solicitar una devolución sin costo.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Collapsible</Text>
          <Collapsible>
            <CollapsibleTrigger asChild>
              <Button variant="outline">Mostrar detalles técnicos</Button>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <Text>
                API REST con autenticación por token, límites por tenant y webhooks para
                eventos de sincronización.
              </Text>
            </CollapsibleContent>
          </Collapsible>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}