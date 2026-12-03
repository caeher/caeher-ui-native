import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldFrame,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
  Input,
  useFieldControl,
} from "@caeher/ui-native";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function EmailWithFrame() {
  const { control, frame } = useFieldControl({
    id: "demo-frame-email",
    label: "Correo",
    hint: "Usaremos este correo para notificaciones.",
  });

  return (
    <FieldFrame {...frame}>
      <Input placeholder="tu@ejemplo.com" type="email" {...control} />
    </FieldFrame>
  );
}

function EmailWithFrameError() {
  const { control, frame } = useFieldControl({
    id: "demo-frame-email-error",
    label: "Correo",
    error: "Introduce un correo válido.",
  });

  return (
    <FieldFrame {...frame}>
      <Input
        placeholder="tu@ejemplo.com"
        type="email"
        defaultValue="no-es-correo"
        {...control}
      />
    </FieldFrame>
  );
}

export function FieldScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background" edges={["bottom", "left", "right"]}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-8 px-4 pb-10 pt-4"
      >
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            Field
          </Text>
          <Text className="text-sm text-text-soft">
            Primitivas de composición y marco para etiqueta, ayuda y error.
          </Text>
        </View>

        <FieldSet>
          <FieldLegend>Formulario de contacto</FieldLegend>
          <FieldGroup>
          <Field>
            <FieldLabel nativeID="demo-field-email-label">Correo</FieldLabel>
            <Input
              labelledBy="demo-field-email-label"
              placeholder="tu@ejemplo.com"
              type="email"
            />
            <FieldDescription>
              Te enviaremos confirmaciones a esta dirección.
            </FieldDescription>
          </Field>

          <Field>
            <FieldLabel nativeID="demo-field-name-label">Nombre</FieldLabel>
            <Input
              labelledBy="demo-field-name-label"
              aria-invalid
              placeholder="Tu nombre"
              defaultValue="A"
            />
            <FieldError>El nombre debe tener al menos 2 caracteres.</FieldError>
          </Field>

          <EmailWithFrame />
          <EmailWithFrameError />

          <FieldSeparator>o continúa con</FieldSeparator>

          <Field orientation="horizontal">
            <FieldContent>
              <FieldTitle>Boletín mensual</FieldTitle>
              <FieldDescription>
                Resumen breve de novedades, sin correo promocional.
              </FieldDescription>
            </FieldContent>
          </Field>
        </FieldGroup>
        </FieldSet>
      </ScrollView>
    </SafeAreaView>
  );
}