import { useState, type ComponentProps, type ReactNode } from "react";
import { Pressable, Text, View } from "react-native";
import { Menu } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { cn } from "../lib/utils";
import { hitSlopToMinTouch } from "../lib/touch-target";
import { Button } from "./button";
import { Icon } from "./icon";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "./sheet";

type NavBarLink = {
  label: string;
  onPress?: () => void;
};

type NavBarCta = {
  label: string;
  onPress?: () => void;
};

type NavBarProps = Omit<ComponentProps<typeof View>, "children"> & {
  links?: NavBarLink[];
  cta?: NavBarCta;
  brand?: ReactNode;
  name?: string | false;
  onBrandPress?: () => void;
  actions?: ReactNode;
  className?: string;
};

function DefaultBrand({
  name = "Cristian Escalante",
  onBrandPress,
}: {
  name?: string | false;
  onBrandPress?: () => void;
}) {
  const content = (
    <View className="flex-row items-center gap-2.5">
      <Text className="font-mono text-2xl font-bold tracking-tight text-[#d7d5c7]">
        ce_
      </Text>
      {name !== false ? (
        <Text className="text-[15px] font-semibold text-foreground">{name}</Text>
      ) : null}
    </View>
  );

  if (onBrandPress) {
    return (
      <Pressable
        accessibilityRole="button"
        onPress={onBrandPress}
        className="active:opacity-80"
      >
        {content}
      </Pressable>
    );
  }

  return content;
}

function NavBar({
  links = [],
  cta,
  brand,
  name,
  onBrandPress,
  actions,
  className,
  ...props
}: NavBarProps) {
  const insets = useSafeAreaInsets();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkPress = (link: NavBarLink) => {
    setMenuOpen(false);
    link.onPress?.();
  };

  return (
    <View
      data-slot="nav-bar"
      className={cn("border-b border-[#2a2a26] bg-background", className)}
      style={{ paddingTop: insets.top }}
      {...props}
    >
      <View className="min-h-[64] flex-row items-center justify-between px-5">
        {brand ?? (
          <DefaultBrand name={name} onBrandPress={onBrandPress} />
        )}
        <View data-slot="nav-bar-actions" className="flex-row items-center gap-1">
          {actions}
          {cta ? (
            <Button size="sm" onPress={cta.onPress}>
              <Text className="text-inherit text-sm font-medium">{cta.label}</Text>
            </Button>
          ) : null}
          {links.length > 0 ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Abrir menú"
              className="min-h-11 min-w-11 items-center justify-center active:opacity-80"
              hitSlop={hitSlopToMinTouch(20, 20)}
              onPress={() => setMenuOpen(true)}
            >
              <Icon icon={Menu} size="md" className="text-foreground" />
            </Pressable>
          ) : null}
        </View>
      </View>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left">
          <SheetHeader>
            <SheetTitle>Menú</SheetTitle>
          </SheetHeader>
          <View className="gap-0 px-0 pb-4">
            {links.map((link) => (
              <Pressable
                key={link.label}
                accessibilityRole="button"
                className="min-h-11 justify-center px-4 active:bg-secondary"
                onPress={() => handleLinkPress(link)}
              >
                {({ pressed }) => (
                  <Text
                    className={cn(
                      "text-sm",
                      pressed ? "text-foreground" : "text-[#bdbdb3]",
                    )}
                  >
                    {link.label}
                  </Text>
                )}
              </Pressable>
            ))}
          </View>
        </SheetContent>
      </Sheet>
    </View>
  );
}

export { NavBar };
export type { NavBarProps, NavBarLink, NavBarCta };