import { AiCodeBlock } from "@caeher/ui-native";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const TS_SAMPLE = `// Saludo con contador
const limit = 42;
let greeting = "hola";
return limit;`;

const BASH_SAMPLE = `# Instalar dependencias
npm install`;

export function AiCodeBlockScreen() {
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
          Bloque de código
        </Text>
        <Text className="text-sm text-text-soft">
          Resaltado mínimo, números de línea y copiar al portapapeles.
        </Text>
      </View>

      <View className="gap-2">
        <Text className="font-mono text-sm text-foreground">TypeScript</Text>
        <AiCodeBlock
          code={TS_SAMPLE}
          language="ts"
          filename="greet.ts"
          showLineNumbers
        />
      </View>

      <View className="gap-2">
        <Text className="font-mono text-sm text-foreground">Bash</Text>
        <AiCodeBlock code={BASH_SAMPLE} language="bash" />
      </View>
    </ScrollView>
  );
}