import {
  AiConfirmation,
  AiPlan,
  AiReasoning,
  AiTool,
} from "@caeher/ui-native";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const TOOL_INPUT = {
  query: "estado del pedido",
  orderId: "ORD-4821",
};

const TOOL_OUTPUT = {
  status: "shipped",
  eta: "2026-12-05",
};

const PLAN_STEPS = [
  {
    title: "Revisar contexto del usuario",
    description: "Historial y preferencias recientes.",
    status: "done" as const,
  },
  {
    title: "Consultar API de pedidos",
    description: "Obtener estado y ventana de entrega.",
    status: "current" as const,
  },
  {
    title: "Redactar respuesta",
    description: "Resumen claro con próximos pasos.",
    status: "pending" as const,
  },
];

export function AiBlocksScreen() {
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, 12);

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="gap-6 px-4 pt-4"
      contentContainerStyle={{ paddingBottom: bottomPadding }}
    >
      <View className="gap-1">
        <Text className="text-2xl font-semibold tracking-display text-foreground">
          Bloques de respuesta
        </Text>
        <Text className="text-sm text-text-soft">
          Razonamiento, herramienta, plan y confirmación para respuestas de IA.
        </Text>
      </View>

      <View className="gap-2">
        <Text className="font-mono text-sm text-foreground">AiReasoning</Text>
        <AiReasoning duration={4} defaultOpen={false}>
          Primero comparé las fechas de envío con el almacén regional y descarté
          retrasos por inventario.
        </AiReasoning>
      </View>

      <View className="gap-2">
        <Text className="font-mono text-sm text-foreground">AiTool</Text>
        <AiTool
          name="get_order_status"
          status="done"
          input={TOOL_INPUT}
          output={TOOL_OUTPUT}
        />
      </View>

      <View className="gap-2">
        <Text className="font-mono text-sm text-foreground">AiPlan</Text>
        <AiPlan title="Plan" steps={PLAN_STEPS} />
      </View>

      <View className="gap-2">
        <Text className="font-mono text-sm text-foreground">AiConfirmation</Text>
        <AiConfirmation
          title="Eliminar proyecto demo"
          description="Esta acción no se puede deshacer en el entorno de ejemplo."
          destructive
          approveLabel="Aprobar"
          rejectLabel="Rechazar"
        />
      </View>
    </ScrollView>
  );
}