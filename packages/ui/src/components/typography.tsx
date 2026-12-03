import type { ComponentProps, ReactElement } from "react";
import { Children, isValidElement } from "react";
import { Text, View } from "react-native";

import { cn } from "../lib/utils";

type TextProps = ComponentProps<typeof Text>;
type ViewProps = ComponentProps<typeof View>;

function H1({ className, ...props }: TextProps) {
  return (
    <Text
      accessibilityRole="header"
      className={cn(
        "text-[44px]/[1.08] font-normal tracking-display text-foreground",
        className,
      )}
      {...props}
    />
  );
}

function H2({ className, ...props }: TextProps) {
  return (
    <Text
      accessibilityRole="header"
      className={cn(
        "text-[32px]/[37px] font-normal tracking-[-1.6px] text-foreground",
        className,
      )}
      {...props}
    />
  );
}

function H3({ className, ...props }: TextProps) {
  return (
    <Text
      accessibilityRole="header"
      className={cn(
        "text-[23px]/[34.5px] font-normal tracking-[-0.6px] text-foreground",
        className,
      )}
      {...props}
    />
  );
}

function H4({ className, ...props }: TextProps) {
  return (
    <Text
      accessibilityRole="header"
      className={cn(
        "text-xl/[30px] font-normal tracking-[-0.4px] text-foreground",
        className,
      )}
      {...props}
    />
  );
}

function Lead({ className, ...props }: TextProps) {
  return (
    <Text
      className={cn(
        "text-[25px]/[35px] tracking-[-0.6px] text-foreground",
        className,
      )}
      {...props}
    />
  );
}

function P({ className, ...props }: TextProps) {
  return (
    <Text
      className={cn("text-base/[25.6px] text-muted-foreground", className)}
      {...props}
    />
  );
}

function Muted({ className, ...props }: TextProps) {
  return (
    <Text
      className={cn("text-sm/[22.4px] text-text-soft", className)}
      {...props}
    />
  );
}

function Small({ className, ...props }: TextProps) {
  return (
    <Text
      className={cn("text-[13px] leading-5 text-text-dim", className)}
      {...props}
    />
  );
}

function Blockquote({ className, children, ...props }: TextProps) {
  return (
    <View className={cn("border-l-2 border-ring pl-6", className)}>
      <Text className="italic text-muted-foreground" {...props}>
        {children}
      </Text>
    </View>
  );
}

function InlineCode({ className, ...props }: TextProps) {
  return (
    <Text
      className={cn(
        "rounded-sm bg-tag px-1.5 py-0.5 font-mono text-[13px] text-tag-foreground",
        className,
      )}
      {...props}
    />
  );
}

type ListProps = Omit<ViewProps, "children"> & {
  children: ReactElement | ReactElement[];
};

function List({ className, children, ...props }: ListProps) {
  const rows = Children.toArray(children).filter(isValidElement);

  return (
    <View className={cn("my-4 ml-6 gap-2", className)} {...props}>
      {rows.map((child, index) => (
        <View key={index} className="flex-row gap-2">
          <Text className="text-muted-foreground">{"\u2022"}</Text>
          <View className="min-w-0 flex-1">{child}</View>
        </View>
      ))}
    </View>
  );
}

export {
  H1,
  H2,
  H3,
  H4,
  Lead,
  P,
  Muted,
  Small,
  Blockquote,
  InlineCode,
  List,
};