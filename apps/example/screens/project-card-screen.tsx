import {
  Icon,
  PrincipleCard,
  ProjectCard,
  SkillGroup,
} from "@caeher/ui-native";
import { ExternalLink, Gauge, Sparkles } from "lucide-react-native";
import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

export function ProjectCardScreen() {
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, 12);
  const [projectStatus, setProjectStatus] = useState<string | null>(null);

  return (
    <SafeAreaView className="flex-1 bg-background" edges={["left", "right"]}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-8 px-4 pt-4"
        contentContainerStyle={{ paddingBottom: bottomPadding }}
      >
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            ProjectCard
          </Text>
          <Text className="text-sm leading-relaxed text-text-soft">
            Tarjetas del portafolio: proyecto accionable, principios numerados y
            grupos de habilidades. En móvil el toque sustituye al hover y la
            navegación por enlace.
          </Text>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">Proyecto</Text>
          <ProjectCard
            title="Sistema de diseño Caeher"
            num="01"
            kind="Design system"
            description="Biblioteca de componentes, tokens y documentación para productos digitales consistentes."
            tags={["React", "Tailwind"]}
            icon={
              <Icon icon={ExternalLink} size="sm" className="text-[#a6a69a]" />
            }
            onPress={() =>
              setProjectStatus("Abriste la tarjeta del proyecto de diseño.")
            }
          />
          {projectStatus ? (
            <Text className="text-sm font-medium text-foreground">
              {projectStatus}
            </Text>
          ) : (
            <Text className="text-sm text-text-soft">
              Toca la tarjeta para simular la acción del CTA.
            </Text>
          )}
        </View>

        <View className="gap-4">
          <Text className="font-mono text-sm text-foreground">Principios</Text>
          <PrincipleCard
            num="01"
            icon={
              <Icon icon={Sparkles} size="sm" className="text-text-soft" />
            }
            title="Simple primero"
          >
            Cada pieza debe resolver un problema claro sin ruido visual ni APIs
            innecesarias.
          </PrincipleCard>
          <PrincipleCard
            num="02"
            icon={<Icon icon={Gauge} size="sm" className="text-text-soft" />}
            title="Rápido por defecto"
          >
            Rendimiento y accesibilidad no son extras: son parte del diseño desde
            el primer commit.
          </PrincipleCard>
        </View>

        <View className="gap-3">
          <Text className="font-mono text-sm text-foreground">
            Habilidades
          </Text>
          <SkillGroup
            label="Frontend"
            items={["React", "TypeScript", "React Native", "Tailwind CSS"]}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}