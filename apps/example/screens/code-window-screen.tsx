import { CodeWindow, P, Small } from "@caeher/ui-native";
import { useMemo, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

const FILES = ["portfolio.tsx", "theme.ts", "nav-bar.tsx"] as const;

const LINES_BY_FILE: Record<(typeof FILES)[number], string[]> = {
  "portfolio.tsx": [
    '// Fragmento del hero del portafolio',
    'import { CodeWindow } from "@caeher/ui"',
    "",
    'const title = "cristian / workspace"',
    "export default function Hero() {",
    "  return <CodeWindow lines={snippet} caret />",
    "}",
  ],
  "theme.ts": [
    "// Tokens de color del tema oscuro",
    'const palette = { ring: "#cba879" }',
    "",
    "export const theme = {",
    '  surface: "surface-editor",',
    "  foreground: palette.ring,",
    "};",
  ],
  "nav-bar.tsx": [
    "// Barra superior responsive",
    'import { NavBar } from "./nav-bar"',
    "",
    "let menuOpen = false",
    "export function Layout() {",
    '  return <NavBar links={[]} cta={{ label: "Escribir" }} />',
    "}",
  ],
};

export function CodeWindowScreen() {
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, 12);
  const [activeFile, setActiveFile] = useState<string>(FILES[0]);

  const lines = useMemo(() => {
    if (activeFile in LINES_BY_FILE) {
      return LINES_BY_FILE[activeFile as (typeof FILES)[number]];
    }
    return LINES_BY_FILE[FILES[0]];
  }, [activeFile]);

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["left", "right"]}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-6 px-4 pt-4"
        contentContainerStyle={{ paddingBottom: bottomPadding }}
      >
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            CodeWindow
          </Text>
          <Text className="text-sm leading-relaxed text-text-soft">
            Ventana de editor decorativa del hero: pestañas de archivo en una fila
            con desplazamiento horizontal, números de línea y resaltado ligero por
            regex (comentarios, cadenas y palabras reservadas). En móvil no hay
            explorador lateral; el panel opcional va debajo del editor.
          </Text>
        </View>

        <CodeWindow
          files={[...FILES]}
          activeFile={activeFile}
          onFileChange={setActiveFile}
          lines={lines}
          caret
          aside={
            <View className="gap-2">
              <Small className="font-mono text-text-dim">NOTAS</Small>
              <P className="text-sm text-text-soft">
                El archivo activo es{" "}
                <Text className="font-mono text-foreground">{activeFile}</Text>.
                Cambia de pestaña para ver otro fragmento; el cursor parpadea salvo
                con movimiento reducido activado en el sistema.
              </P>
            </View>
          }
        />
      </ScrollView>
    </SafeAreaView>
  );
}