import {
  AiActions,
  AiAttachment,
  AiBranch,
  AiCitation,
  AiContext,
  AiModelSelector,
  AiSources,
} from "@caeher/ui-native";
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const DEMO_SOURCES = [
  {
    title: "Guía de tokens en React Native",
    url: "https://reactnative.dev/docs/accessibility",
    domain: "reactnative.dev",
  },
  {
    title: "Patrones de UI conversacional",
    url: "https://example.com/conversational-ui",
  },
];

const MODELS = [
  {
    id: "caeher-fast",
    name: "Caeher Fast",
    description: "Respuestas rápidas para tareas simples.",
    badge: "nuevo",
  },
  {
    id: "caeher-pro",
    name: "Caeher Pro",
    description: "Mayor calidad para razonamiento y código.",
  },
];

const RESPONSE_VERSIONS = [
  "Tu pedido está en tránsito y llegará mañana por la tarde.",
  "El envío va en camino; la entrega estimada es mañana entre 14:00 y 18:00.",
  "Actualización: el paquete salió del centro de distribución hace 2 horas.",
];

const COPY_TEXT =
  "Tu pedido #4821 está en tránsito. Entrega estimada: mañana por la tarde.";

const CONTEXT_BREAKDOWN = [
  { label: "Sistema", value: 420 },
  { label: "Historial", value: 2100 },
  { label: "Adjuntos", value: 380 },
];

export function AiMetaScreen() {
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, 12);

  const [statusText, setStatusText] = useState(COPY_TEXT);
  const [branchIndex, setBranchIndex] = useState(0);
  const [modelId, setModelId] = useState(MODELS[0]?.id ?? "");

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="gap-6 px-4 pt-4"
      contentContainerStyle={{ paddingBottom: bottomPadding }}
    >
      <View className="gap-1">
        <Text className="text-2xl font-semibold tracking-display text-foreground">
          Metadatos del mensaje
        </Text>
        <Text className="text-sm text-text-soft">
          Fuentes, acciones, versiones, adjuntos, modelo y contexto en una
          respuesta de IA.
        </Text>
      </View>

      <View className="gap-2">
        <Text className="font-mono text-sm text-foreground">AiCitation</Text>
        <View className="flex-row flex-wrap items-center gap-1">
          <Text className="text-sm text-secondary-foreground">
            Según la documentación oficial
          </Text>
          <AiCitation n={1} title="Accesibilidad en React Native" />
          <Text className="text-sm text-secondary-foreground">y buenas prácticas.</Text>
        </View>
      </View>

      <View className="gap-2">
        <Text className="font-mono text-sm text-foreground">AiSources</Text>
        <AiSources sources={DEMO_SOURCES} defaultOpen />
      </View>

      <View className="gap-2">
        <Text className="font-mono text-sm text-foreground">AiActions</Text>
        <AiActions
          text={statusText}
          onRegenerate={() =>
            setStatusText("Respuesta regenerada: el pedido sigue en tránsito.")
          }
          onShare={() =>
            setStatusText("Compartir solicitado (solo callback en esta demo).")
          }
        />
      </View>

      <View className="gap-2">
        <Text className="font-mono text-sm text-foreground">AiBranch</Text>
        <AiBranch total={3} index={branchIndex} onChange={setBranchIndex} />
        <Text className="text-sm text-secondary-foreground">
          {RESPONSE_VERSIONS[branchIndex]}
        </Text>
      </View>

      <View className="gap-2">
        <Text className="font-mono text-sm text-foreground">AiAttachment</Text>
        <View className="flex-row flex-wrap gap-3">
          <AiAttachment name="informe.pdf" size="240 KB" progress={40} onRemove={() => {}} />
          <AiAttachment
            name="captura.png"
            type="image"
            src="https://picsum.photos/128"
            onRemove={() => {}}
          />
          <AiAttachment
            name="datos.csv"
            error="No se pudo subir el archivo"
            onRemove={() => {}}
          />
        </View>
      </View>

      <View className="gap-2">
        <Text className="font-mono text-sm text-foreground">AiModelSelector</Text>
        <AiModelSelector models={MODELS} value={modelId} onChange={setModelId} />
      </View>

      <View className="gap-2">
        <Text className="font-mono text-sm text-foreground">AiContext</Text>
        <AiContext
          inline
          used={4300}
          max={5000}
          breakdown={CONTEXT_BREAKDOWN}
        />
      </View>
    </ScrollView>
  );
}