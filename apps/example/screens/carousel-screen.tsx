import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@caeher/ui-native";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SLIDES = [
  { number: "1", className: "bg-card" },
  { number: "2", className: "bg-secondary" },
  { number: "3", className: "bg-accent" },
  { number: "4", className: "bg-muted" },
] as const;

export function CarouselScreen() {
  return (
    <SafeAreaView
      className="flex-1 bg-background"
      edges={["bottom", "left", "right"]}
    >
      <View className="flex-1 gap-8 px-4 pb-10 pt-4">
        <View className="gap-1">
          <Text className="text-2xl font-semibold tracking-display text-foreground">
            Carousel
          </Text>
          <Text className="text-sm text-text-soft">
            Desliza horizontalmente entre diapositivas o usa los controles para
            avanzar y retroceder.
          </Text>
        </View>

        <Carousel className="gap-4">
          <CarouselContent>
            {SLIDES.map((slide) => (
              <CarouselItem key={slide.number}>
                <View
                  className={`aspect-[4/3] items-center justify-center rounded-xl ${slide.className}`}
                >
                  <Text className="text-6xl font-semibold text-foreground">
                    {slide.number}
                  </Text>
                </View>
              </CarouselItem>
            ))}
          </CarouselContent>

          <View className="flex-row justify-center gap-3">
            <CarouselPrevious />
            <CarouselNext />
          </View>
        </Carousel>
      </View>
    </SafeAreaView>
  );
}