import type { ComponentProps, ReactNode } from "react";
import { View } from "react-native";

import { cn } from "../lib/utils";

type AspectRatioProps = Omit<ComponentProps<typeof View>, "children"> & {
  ratio?: number;
  children?: ReactNode;
};

function AspectRatio({
  className,
  ratio = 1,
  children,
  style,
  ...props
}: AspectRatioProps) {
  return (
    <View
      data-slot="aspect-ratio"
      className={cn("relative w-full overflow-hidden", className)}
      style={[{ aspectRatio: ratio }, style]}
      {...props}
    >
      <View className="absolute inset-0">{children}</View>
    </View>
  );
}

export { AspectRatio };