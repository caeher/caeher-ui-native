import type { ComponentProps } from "react";
import { Text } from "react-native";

import { cn } from "../lib/utils";

type LabelProps = ComponentProps<typeof Text> & {
  disabled?: boolean;
  nativeID?: string;
};

function Label({
  className,
  disabled,
  nativeID,
  children,
  ...props
}: LabelProps) {
  return (
    <Text
      nativeID={nativeID}
      className={cn(
        "text-sm font-medium text-foreground",
        disabled && "opacity-50",
        className,
      )}
      {...props}
    >
      {children}
    </Text>
  );
}

export { Label };
export type { LabelProps };