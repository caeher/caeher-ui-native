import type { ReactNode } from "react";
import { Text, View, type TextProps, type ViewProps } from "react-native";

import { cn } from "../lib/utils";

type EyebrowProps = TextProps & {
  dot?: boolean;
  className?: string;
};

function Eyebrow({
  dot = false,
  className,
  children,
  ...props
}: EyebrowProps) {
  return (
    <View
      data-slot="eyebrow"
      className={cn("flex-row items-center gap-2.5", className)}
    >
      {dot ? (
        <View
          className="size-1.5 bg-ring"
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        />
      ) : null}
      <Text
        className="font-mono text-xs uppercase text-text-soft"
        style={{ letterSpacing: 0.7 }}
        {...props}
      >
        {children}
      </Text>
    </View>
  );
}

type SectionHeadingProps = ViewProps & {
  eyebrow?: ReactNode;
  title: ReactNode;
  aside?: ReactNode;
  className?: string;
};

function SectionHeading({
  eyebrow,
  title,
  aside,
  className,
  ...props
}: SectionHeadingProps) {
  return (
    <View
      data-slot="section-heading"
      className={cn("gap-6", className)}
      {...props}
    >
      <View className="gap-5">
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <Text
          className="text-[32px] font-normal text-foreground"
          style={{ lineHeight: 32 * 1.16, letterSpacing: 32 * -0.05 }}
        >
          {title}
        </Text>
      </View>
      {aside ? (
        <Text
          className="text-[15px] text-[#a4a498]"
          style={{ lineHeight: 24 }}
        >
          {aside}
        </Text>
      ) : null}
    </View>
  );
}

export { Eyebrow, SectionHeading };
export type { EyebrowProps, SectionHeadingProps };