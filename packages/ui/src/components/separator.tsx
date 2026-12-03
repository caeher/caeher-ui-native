import type { ComponentProps } from "react";
import { View } from "react-native";

import { cn } from "../lib/utils";

type SeparatorProps = ComponentProps<typeof View> & {
  orientation?: "horizontal" | "vertical";
  decorative?: boolean;
};

function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}: SeparatorProps) {
  const decorativeA11y = decorative
    ? ({
        accessible: false,
        accessibilityElementsHidden: true,
        importantForAccessibility: "no-hide-descendants",
      } as const)
    : {};

  return (
    <View
      data-slot="separator"
      {...decorativeA11y}
      className={cn(
        "shrink-0 bg-border",
        orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
        className,
      )}
      {...props}
    />
  );
}

export { Separator };