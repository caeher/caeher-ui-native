import {
  Button,
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
  Icon,
  type ButtonProps,
} from "@caeher/ui-native";
import { Plus } from "lucide-react-native";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const VARIANTS: NonNullable<ButtonProps["variant"]>[] = [
  "default",
  "primary",
  "secondary",
  "outline",
  "ghost",
  "destructive",
  "link",
];

const SIZES: NonNullable<ButtonProps["size"]>[] = [
  "xs",
  "sm",
  "default",
  "md",
  "lg",
];

function ButtonLabel({ children }: { children: string }) {
  return <Text className="text-inherit text-sm font-medium">{children}</Text>;
}

export function ButtonScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background" edges={["bottom", "left", "right"]}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-8 px-4 pb-10 pt-4"
      >
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            Button
          </Text>
          <Text className="text-sm text-text-soft">
            Variantes, tamaños y formas alineados con caeher/button.
          </Text>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Variantes</Text>
          <View className="flex-row flex-wrap gap-3">
            {VARIANTS.map((variant) => (
              <Button key={variant} variant={variant}>
                <ButtonLabel>{variant}</ButtonLabel>
              </Button>
            ))}
          </View>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Tamaños</Text>
          <View className="flex-row flex-wrap items-center gap-3">
            {SIZES.map((size) => (
              <Button key={size} size={size} variant="secondary">
                <ButtonLabel>{size}</ButtonLabel>
              </Button>
            ))}
          </View>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Iconos</Text>
          <View className="flex-row flex-wrap items-center gap-3">
            <Button size="icon-xs" variant="outline" accessibilityLabel="Añadir">
              <Icon icon={Plus} size="xs" />
            </Button>
            <Button size="icon-sm" variant="outline" accessibilityLabel="Añadir">
              <Icon icon={Plus} size="sm" />
            </Button>
            <Button size="icon" variant="outline" accessibilityLabel="Añadir">
              <Icon icon={Plus} size="sm" />
            </Button>
            <Button size="icon-lg" variant="outline" accessibilityLabel="Añadir">
              <Icon icon={Plus} size="lg" />
            </Button>
          </View>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Formas</Text>
          <View className="flex-row flex-wrap gap-3">
            <Button shape="pill" variant="outline">
              <ButtonLabel>pill</ButtonLabel>
            </Button>
            <Button shape="rounded" variant="outline">
              <ButtonLabel>rounded</ButtonLabel>
            </Button>
          </View>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Estados</Text>
          <View className="flex-row flex-wrap gap-3">
            <Button disabled variant="default">
              <ButtonLabel>disabled</ButtonLabel>
            </Button>
            <Button aria-invalid variant="outline">
              <ButtonLabel>invalid</ButtonLabel>
            </Button>
          </View>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">
            ButtonGroup (horizontal)
          </Text>
          <ButtonGroup>
            <Button variant="outline">
              <ButtonLabel>Uno</ButtonLabel>
            </Button>
            <Button variant="outline">
              <ButtonLabel>Dos</ButtonLabel>
            </Button>
            <ButtonGroupSeparator />
            <Button variant="outline">
              <ButtonLabel>Tres</ButtonLabel>
            </Button>
          </ButtonGroup>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">
            ButtonGroupText
          </Text>
          <ButtonGroup>
            <ButtonGroupText>
              <Text className="text-inherit text-sm font-medium text-foreground">
                12 resultados
              </Text>
            </ButtonGroupText>
            <Button variant="outline">
              <ButtonLabel>Filtrar</ButtonLabel>
            </Button>
          </ButtonGroup>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}