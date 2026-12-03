import {
  EmailField,
  NumberField,
  OTPField,
  PasswordField,
  SearchField,
  TextField,
  TextareaField,
  UrlField,
} from "@caeher/ui-native";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function CompoundFieldsScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background" edges={["bottom", "left", "right"]}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-10 px-4 pb-10 pt-4"
      >
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            Campos compuestos
          </Text>
          <Text className="text-sm text-text-soft">
            Texto, número, área de texto y OTP con marco de campo.
          </Text>
        </View>

        <View className="gap-5">
          <Text className="font-mono text-sm text-foreground">TextField</Text>
          <TextField label="Nombre" placeholder="Tu nombre" hint="Como figura en tu documento." />
          <EmailField label="Correo" placeholder="tu@ejemplo.com" />
          <SearchField label="Buscar" placeholder="Buscar…" />
          <UrlField label="Sitio web" placeholder="https://ejemplo.com" />
          <PasswordField label="Contraseña" placeholder="••••••••" />
          <EmailField
            label="Correo"
            placeholder="tu@ejemplo.com"
            defaultValue="no-valido"
            error="Introduce un correo válido."
          />
        </View>

        <View className="gap-5">
          <Text className="font-mono text-sm text-foreground">NumberField</Text>
          <NumberField
            label="Cantidad"
            hint="Usa los botones o escribe un valor."
            min={0}
            max={10}
            defaultValue={3}
            prefix={
              <Text className="font-mono text-sm text-text-soft">$</Text>
            }
          />
        </View>

        <View className="gap-5">
          <Text className="font-mono text-sm text-foreground">TextareaField</Text>
          <TextareaField
            label="Descripción"
            placeholder="Cuéntanos más…"
            showCount
            maxLength={120}
          />
        </View>

        <View className="gap-5">
          <Text className="font-mono text-sm text-foreground">OTPField</Text>
          <OTPField
            label="Código de verificación"
            hint="Te enviamos un código de 6 dígitos."
            groups={[3, 3]}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}