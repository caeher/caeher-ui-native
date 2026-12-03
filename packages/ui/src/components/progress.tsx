import type { ComponentProps } from "react";
import { View } from "react-native";

import { cn } from "../lib/utils";

type ProgressProps = ComponentProps<typeof View> & {
  value?: number;
};

function Progress({ className, value, ...props }: ProgressProps) {
  const now = value ?? 0;
  const clamped = Math.min(100, Math.max(0, now));

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: clamped }}
      className={cn(
        "h-2 w-full overflow-hidden rounded-full bg-primary/20",
        className,
      )}
      {...props}
    >
      <View className="h-full bg-primary" style={{ width: `${clamped}%` }} />
    </View>
  );
}

export { Progress };