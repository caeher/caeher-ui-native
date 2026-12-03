import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@caeher/ui-native";
import { ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const PORTFOLIO_ROWS = [
  { name: "Sitio corporativo", status: "En producción", year: "2024" },
  { name: "App móvil", status: "En desarrollo", year: "2025" },
  { name: "Dashboard analítico", status: "Mantenimiento", year: "2023" },
  { name: "Landing campaña", status: "Archivado", year: "2022" },
] as const;

export function TableScreen() {
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, 12);

  return (
    <View className="flex-1 bg-background">
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-8 px-4 pt-4"
        contentContainerStyle={{ paddingBottom: bottomPadding }}
      >
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            Table
          </Text>
          <Text className="text-sm text-text-soft">
            Tabla semántica con filas y celdas estilizadas; desliza horizontal
            si el contenido es más ancho que la pantalla.
          </Text>
        </View>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Proyecto</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Año</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {PORTFOLIO_ROWS.map((row) => (
              <TableRow key={row.name}>
                <TableCell>{row.name}</TableCell>
                <TableCell>{row.status}</TableCell>
                <TableCell>{row.year}</TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell>Total</TableCell>
              <TableCell>—</TableCell>
              <TableCell>{PORTFOLIO_ROWS.length} proyectos</TableCell>
            </TableRow>
          </TableFooter>
          <TableCaption>
            Muestra de proyectos del portafolio; sin ordenar, filtrar ni paginar.
          </TableCaption>
        </Table>
      </ScrollView>
    </View>
  );
}