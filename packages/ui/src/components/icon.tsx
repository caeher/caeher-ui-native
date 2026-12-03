import type { LucideIcon, LucideProps } from "lucide-react-native";

import { cn } from "../lib/utils";

export const iconSizes = {
  xs: 12,
  sm: 16,
  md: 18,
  lg: 20,
} as const;

export type IconSize = keyof typeof iconSizes;

export type IconProps = {
  icon: LucideIcon;
  size?: IconSize;
  className?: string;
} & Omit<LucideProps, "size" | "width" | "height" | "className">;

export function Icon({
  icon: Lucide,
  size = "sm",
  className,
  color,
  strokeWidth,
  ...rest
}: IconProps) {
  return (
    <Lucide
      size={iconSizes[size]}
      className={cn("text-foreground", className)}
      color={color}
      strokeWidth={strokeWidth}
      {...rest}
    />
  );
}