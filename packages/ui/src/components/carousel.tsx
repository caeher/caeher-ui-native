import { ChevronLeft, ChevronRight } from "lucide-react-native";
import {
  Children,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentProps,
  type ComponentRef,
  type ReactNode,
  type RefObject,
} from "react";
import {
  Pressable,
  ScrollView,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from "react-native";

import { Icon } from "./icon";
import { cn } from "../lib/utils";

// Solo orientación horizontal; la variante vertical de la web no aplica en nativo.

type CarouselContextValue = {
  width: number;
  setWidth: (width: number) => void;
  index: number;
  setIndex: (index: number) => void;
  slideCount: number;
  setSlideCount: (count: number) => void;
  scrollRef: RefObject<ComponentRef<typeof ScrollView> | null>;
  scrollToIndex: (nextIndex: number) => void;
};

const CarouselContext = createContext<CarouselContextValue | null>(null);

function useCarousel() {
  const context = useContext(CarouselContext);
  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />");
  }
  return context;
}

type CarouselProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  className?: string;
};

function Carousel({ className, children, onLayout, ...props }: CarouselProps) {
  const [width, setWidth] = useState(0);
  const [index, setIndex] = useState(0);
  const [slideCount, setSlideCount] = useState(0);
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);

  const scrollToIndex = useCallback(
    (nextIndex: number) => {
      if (width <= 0) return;
      const clamped = Math.max(0, Math.min(nextIndex, slideCount - 1));
      scrollRef.current?.scrollTo({ x: clamped * width, animated: true });
      setIndex(clamped);
    },
    [slideCount, width],
  );

  const contextValue = useMemo<CarouselContextValue>(
    () => ({
      width,
      setWidth,
      index,
      setIndex,
      slideCount,
      setSlideCount,
      scrollRef,
      scrollToIndex,
    }),
    [index, scrollToIndex, slideCount, width],
  );

  const accessibilityLabel =
    slideCount > 0
      ? `Diapositiva ${index + 1} de ${slideCount}`
      : undefined;

  return (
    <CarouselContext.Provider value={contextValue}>
      <View
        className={cn("relative", className)}
        data-slot="carousel"
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel={accessibilityLabel}
        accessibilityLiveRegion="polite"
        onLayout={(event) => {
          setWidth(event.nativeEvent.layout.width);
          onLayout?.(event);
        }}
        {...props}
      >
        {children}
      </View>
    </CarouselContext.Provider>
  );
}

type CarouselContentProps = Omit<ComponentProps<typeof ScrollView>, "children"> & {
  children?: ReactNode;
  className?: string;
};

function CarouselContent({
  className,
  children,
  onMomentumScrollEnd,
  ...props
}: CarouselContentProps) {
  const { width, setIndex, setSlideCount, scrollRef } = useCarousel();
  const slideChildren = useMemo(() => Children.toArray(children), [children]);

  useEffect(() => {
    setSlideCount(slideChildren.length);
  }, [setSlideCount, slideChildren.length]);

  const handleScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      if (width > 0) {
        const nextIndex = Math.round(event.nativeEvent.contentOffset.x / width);
        setIndex(nextIndex);
      }
      onMomentumScrollEnd?.(event);
    },
    [onMomentumScrollEnd, setIndex, width],
  );

  return (
    <ScrollView
      ref={scrollRef}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      decelerationRate="fast"
      nestedScrollEnabled
      onMomentumScrollEnd={handleScrollEnd}
      className={cn("overflow-hidden", className)}
      contentContainerClassName="flex-row"
      data-slot="carousel-content"
      {...props}
    >
      {children}
    </ScrollView>
  );
}

type CarouselItemProps = ComponentProps<typeof View>;

function CarouselItem({ className, style, ...props }: CarouselItemProps) {
  const { width } = useCarousel();

  return (
    <View
      data-slot="carousel-item"
      className={cn("shrink-0 grow-0", className)}
      style={[width > 0 ? { width } : undefined, style]}
      {...props}
    />
  );
}

type CarouselNavProps = ComponentProps<typeof Pressable> & {
  className?: string;
};

function CarouselPrevious({
  className,
  disabled: disabledProp,
  onPress,
  ...props
}: CarouselNavProps) {
  const { index, scrollToIndex } = useCarousel();
  const disabled = disabledProp ?? index <= 0;

  return (
    <Pressable
      data-slot="carousel-previous"
      accessibilityRole="button"
      accessibilityLabel="Anterior"
      disabled={disabled}
      onPress={(event) => {
        scrollToIndex(index - 1);
        onPress?.(event);
      }}
      className={cn(
        "min-h-11 min-w-11 items-center justify-center rounded-full border border-input bg-transparent",
        disabled && "opacity-50",
        className,
      )}
      {...props}
    >
      <Icon icon={ChevronLeft} className="text-foreground" />
    </Pressable>
  );
}

function CarouselNext({
  className,
  disabled: disabledProp,
  onPress,
  ...props
}: CarouselNavProps) {
  const { index, slideCount, scrollToIndex } = useCarousel();
  const disabled = disabledProp ?? index >= slideCount - 1;

  return (
    <Pressable
      data-slot="carousel-next"
      accessibilityRole="button"
      accessibilityLabel="Siguiente"
      disabled={disabled}
      onPress={(event) => {
        scrollToIndex(index + 1);
        onPress?.(event);
      }}
      className={cn(
        "min-h-11 min-w-11 items-center justify-center rounded-full border border-input bg-transparent",
        disabled && "opacity-50",
        className,
      )}
      {...props}
    >
      <Icon icon={ChevronRight} className="text-foreground" />
    </Pressable>
  );
}

export {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
};