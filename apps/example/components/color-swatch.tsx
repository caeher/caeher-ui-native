import { Text, View } from "react-native";

export type ColorSwatch = {
  token: string;
  hex: string;
  bgClassName: string;
};

function SwatchRow({ token, hex, bgClassName }: ColorSwatch) {
  return (
    <View className="flex-row items-center gap-3 py-1.5">
      <View
        className={`h-11 w-11 border border-border-card ${bgClassName} rounded-md`}
      />
      <View className="min-w-0 flex-1">
        <Text className="font-mono text-sm text-foreground">{token}</Text>
        <Text className="font-mono text-xs text-text-dim">{hex}</Text>
      </View>
    </View>
  );
}

export function SwatchSection({
  title,
  swatches,
}: {
  title: string;
  swatches: ColorSwatch[];
}) {
  return (
    <View className="gap-1">
      <Text className="mb-2 text-xs font-medium uppercase tracking-wide text-text-soft">
        {title}
      </Text>
      {swatches.map((swatch) => (
        <SwatchRow key={swatch.token} {...swatch} />
      ))}
    </View>
  );
}

export const SEMANTIC_SWATCHES: ColorSwatch[] = [
  { token: "background", hex: "#141413", bgClassName: "bg-background" },
  { token: "foreground", hex: "#f0efe9", bgClassName: "bg-foreground" },
  { token: "card", hex: "#1b1b19", bgClassName: "bg-card" },
  { token: "popover", hex: "#20201e", bgClassName: "bg-popover" },
  { token: "primary", hex: "#f0efe9", bgClassName: "bg-primary" },
  {
    token: "primary-foreground",
    hex: "#171715",
    bgClassName: "bg-primary-foreground",
  },
  { token: "secondary", hex: "#282825", bgClassName: "bg-secondary" },
  {
    token: "secondary-foreground",
    hex: "#e5e4dd",
    bgClassName: "bg-secondary-foreground",
  },
  { token: "muted", hex: "#22221f", bgClassName: "bg-muted" },
  {
    token: "muted-foreground",
    hex: "#acaca3",
    bgClassName: "bg-muted-foreground",
  },
  { token: "accent", hex: "#30302c", bgClassName: "bg-accent" },
  {
    token: "accent-foreground",
    hex: "#f0efe9",
    bgClassName: "bg-accent-foreground",
  },
  { token: "destructive", hex: "#e7000b", bgClassName: "bg-destructive" },
  { token: "border", hex: "#343430", bgClassName: "bg-border" },
  { token: "input", hex: "#41413b", bgClassName: "bg-input" },
  { token: "ring / gold", hex: "#cba879", bgClassName: "bg-ring" },
];

export const CHART_SWATCHES: ColorSwatch[] = [
  { token: "chart-1", hex: "#f54900", bgClassName: "bg-chart-1" },
  { token: "chart-2", hex: "#009689", bgClassName: "bg-chart-2" },
  { token: "chart-3", hex: "#104e64", bgClassName: "bg-chart-3" },
  { token: "chart-4", hex: "#ffb900", bgClassName: "bg-chart-4" },
  { token: "chart-5", hex: "#fe9a00", bgClassName: "bg-chart-5" },
];

export const SIDEBAR_SWATCHES: ColorSwatch[] = [
  { token: "sidebar", hex: "#1b1b19", bgClassName: "bg-sidebar" },
  {
    token: "sidebar-foreground",
    hex: "#f0efe9",
    bgClassName: "bg-sidebar-foreground",
  },
  {
    token: "sidebar-primary",
    hex: "#f0efe9",
    bgClassName: "bg-sidebar-primary",
  },
  {
    token: "sidebar-primary-foreground",
    hex: "#171715",
    bgClassName: "bg-sidebar-primary-foreground",
  },
  {
    token: "sidebar-accent",
    hex: "#30302c",
    bgClassName: "bg-sidebar-accent",
  },
  {
    token: "sidebar-accent-foreground",
    hex: "#f0efe9",
    bgClassName: "bg-sidebar-accent-foreground",
  },
  { token: "sidebar-border", hex: "#343430", bgClassName: "bg-sidebar-border" },
  { token: "sidebar-ring", hex: "#cba879", bgClassName: "bg-sidebar-ring" },
];

export const EXTRA_SWATCHES: ColorSwatch[] = [
  { token: "border-card", hex: "#35352e", bgClassName: "bg-border-card" },
  { token: "text-soft", hex: "#a6a69a", bgClassName: "bg-text-soft" },
  { token: "text-dim", hex: "#8d8d81", bgClassName: "bg-text-dim" },
  { token: "tag", hex: "#2a2a24", bgClassName: "bg-tag" },
  { token: "tag-foreground", hex: "#b6b6a8", bgClassName: "bg-tag-foreground" },
  {
    token: "surface-editor",
    hex: "#1d1d1a",
    bgClassName: "bg-surface-editor",
  },
  { token: "gold", hex: "#cba879", bgClassName: "bg-gold" },
  { token: "success", hex: "#5fd0a0", bgClassName: "bg-success" },
  { token: "warning", hex: "#ffb900", bgClassName: "bg-warning" },
  { token: "info", hex: "#7aa2d6", bgClassName: "bg-info" },
];

const RADIUS_SAMPLES: { label: string; className: string }[] = [
  { label: "rounded-sm (2px)", className: "rounded-sm" },
  { label: "rounded-md (4px)", className: "rounded-md" },
  { label: "rounded-lg (6px)", className: "rounded-lg" },
  { label: "rounded-xl (10px)", className: "rounded-xl" },
  { label: "rounded-pill", className: "rounded-pill" },
];

export function RadiusSamples() {
  return (
    <View className="gap-3">
      <Text className="text-xs font-medium uppercase tracking-wide text-text-soft">
        Border radius
      </Text>
      {RADIUS_SAMPLES.map(({ label, className }) => (
        <View key={label} className="flex-row items-center gap-3">
          <View
            className={`h-10 w-20 border border-border bg-card ${className}`}
          />
          <Text className="flex-1 font-mono text-xs text-text-dim">{label}</Text>
        </View>
      ))}
      <View className="mt-1 flex-row items-center gap-3">
        <View className="h-10 w-28 rounded-pill bg-gold" />
        <Text className="font-mono text-xs text-text-dim">
          bg-gold · rounded-pill
        </Text>
      </View>
    </View>
  );
}