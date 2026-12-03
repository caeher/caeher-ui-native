import {
  Blockquote,
  H1,
  H2,
  H3,
  H4,
  InlineCode,
  Lead,
  List,
  Muted,
  P,
  Small,
} from "@caeher/ui-native";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function TypographyScreen() {
  return (
    <SafeAreaView className="flex-1 bg-background" edges={["bottom", "left", "right"]}>
      <ScrollView
        className="flex-1"
        contentContainerClassName="gap-6 px-4 pb-10 pt-4"
      >
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            Typography
          </Text>
          <Text className="text-sm text-text-soft">
            Escala tipográfica y componentes de caeher/typography.
          </Text>
        </View>

        <View className="gap-3">
          <H1>Heading one</H1>
          <H2>Heading two</H2>
          <H3>Heading three</H3>
          <H4>Heading four</H4>
          <Lead>Lead paragraph for intros and emphasis.</Lead>
          <P>Body paragraph using muted foreground for comfortable reading.</P>
          <Muted>Muted supporting copy at a smaller size.</Muted>
          <Small>Small caption or metadata text.</Small>
          <Blockquote>
            A quoted passage with a ring-colored left border.
          </Blockquote>
          <P>
            Inline code in a sentence:{" "}
            <InlineCode>npm run typecheck</InlineCode>
          </P>
          <List>
            <Text className="text-muted-foreground">First list item</Text>
            <Text className="text-muted-foreground">Second list item</Text>
            <Text className="text-muted-foreground">Third list item</Text>
          </List>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}