import {
  Children,
  createContext,
  isValidElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  cloneElement,
  type ComponentProps,
  type ReactNode,
} from "react";
import { Image, Text, View } from "react-native";

import { cn } from "../lib/utils";

type AvatarSize = "default" | "sm" | "lg";

const AVATAR_SIZE_CLASS: Record<AvatarSize, string> = {
  sm: "size-6",
  default: "size-8",
  lg: "size-10",
};

const AVATAR_BADGE_SIZE_CLASS: Record<AvatarSize, string> = {
  sm: "size-2",
  default: "size-2.5",
  lg: "size-3",
};

type AvatarImageState = "idle" | "loaded" | "error";

type AvatarContextValue = {
  size: AvatarSize;
  imageState: AvatarImageState;
  setImageState: (state: AvatarImageState) => void;
  hasImageChild: boolean;
  setHasImageChild: (has: boolean) => void;
};

const AvatarContext = createContext<AvatarContextValue | null>(null);
const AvatarGroupSizeContext = createContext<AvatarSize>("default");

function useAvatarContext(component: string): AvatarContextValue {
  const context = useContext(AvatarContext);
  if (!context) {
    throw new Error(`${component} must be used within Avatar`);
  }
  return context;
}

function avatarSizeClass(size: AvatarSize): string {
  return AVATAR_SIZE_CLASS[size];
}

type ViewProps = ComponentProps<typeof View>;

type AvatarProps = Omit<ViewProps, "className"> & {
  className?: string;
  size?: AvatarSize;
};

function Avatar({
  className,
  size = "default",
  children,
  accessibilityLabel,
  ...props
}: AvatarProps) {
  const [imageState, setImageState] = useState<AvatarImageState>("idle");
  const [hasImageChild, setHasImageChild] = useState(false);

  const contextValue = useMemo<AvatarContextValue>(
    () => ({
      size,
      imageState,
      setImageState,
      hasImageChild,
      setHasImageChild,
    }),
    [size, imageState, hasImageChild],
  );

  return (
    <AvatarContext.Provider value={contextValue}>
      <View
        data-slot="avatar"
        className={cn(
          "relative shrink-0 overflow-hidden rounded-full",
          avatarSizeClass(size),
          className,
        )}
        accessibilityLabel={accessibilityLabel}
        {...props}
      >
        {children}
      </View>
    </AvatarContext.Provider>
  );
}

type ImageProps = ComponentProps<typeof Image>;

type AvatarImageProps = Omit<ImageProps, "className"> & {
  className?: string;
};

function AvatarImage({ className, onLoad, onError, source, ...props }: AvatarImageProps) {
  const { setImageState, setHasImageChild, imageState } = useAvatarContext("AvatarImage");

  useEffect(() => {
    setHasImageChild(true);
    setImageState("idle");
  }, [setHasImageChild, setImageState, source]);

  const handleLoad = useCallback(
    (event: Parameters<NonNullable<ImageProps["onLoad"]>>[0]) => {
      setImageState("loaded");
      onLoad?.(event);
    },
    [onLoad, setImageState],
  );

  const handleError = useCallback(
    (event: Parameters<NonNullable<ImageProps["onError"]>>[0]) => {
      setImageState("error");
      onError?.(event);
    },
    [onError, setImageState],
  );

  if (imageState === "error") {
    return null;
  }

  return (
    <Image
      data-slot="avatar-image"
      className={cn("aspect-square size-full", className)}
      onLoad={handleLoad}
      onError={handleError}
      source={source}
      {...props}
    />
  );
}

function renderFallbackChildren(children: ReactNode, textClassName: string) {
  return Children.map(children, (child, index) => {
    if (typeof child === "string" || typeof child === "number") {
      return (
        <Text key={index} className={textClassName}>
          {child}
        </Text>
      );
    }
    return child;
  });
}

type AvatarFallbackProps = Omit<ViewProps, "className"> & {
  className?: string;
};

function AvatarFallback({ className, children, ...props }: AvatarFallbackProps) {
  const { size, imageState, hasImageChild } = useAvatarContext("AvatarFallback");

  if (hasImageChild && imageState === "loaded") {
    return null;
  }

  const textClassName = cn(
    "text-muted-foreground",
    size === "sm" ? "text-xs" : "text-sm",
  );

  return (
    <View
      data-slot="avatar-fallback"
      className={cn(
        "absolute inset-0 flex size-full items-center justify-center rounded-full bg-muted",
        textClassName,
        className,
      )}
      {...props}
    >
      {renderFallbackChildren(children, textClassName)}
    </View>
  );
}

type AvatarBadgeProps = Omit<ViewProps, "className"> & {
  className?: string;
};

function AvatarBadge({ className, children, ...props }: AvatarBadgeProps) {
  const { size } = useAvatarContext("AvatarBadge");

  return (
    <View
      data-slot="avatar-badge"
      accessible={false}
      importantForAccessibility="no-hide-descendants"
      className={cn(
        "absolute bottom-0 right-0 z-10 items-center justify-center rounded-full border-2 border-background bg-primary",
        AVATAR_BADGE_SIZE_CLASS[size],
        size === "sm" && "[&>svg]:hidden",
        size === "default" && "[&>svg]:size-2",
        size === "lg" && "[&>svg]:size-2",
        className,
      )}
      {...props}
    >
      {children}
    </View>
  );
}

type AvatarGroupProps = Omit<ViewProps, "className"> & {
  className?: string;
  size?: AvatarSize;
};

function AvatarGroup({
  className,
  size = "default",
  children,
  ...props
}: AvatarGroupProps) {
  return (
    <AvatarGroupSizeContext.Provider value={size}>
      <View
        data-slot="avatar-group"
        className={cn("flex-row items-center", className)}
        {...props}
      >
        {Children.map(children, (child, index) => {
          if (child == null) {
            return null;
          }

          if (!isValidElement(child)) {
            return child;
          }

          const overlapClass = index === 0 ? undefined : "-ml-2";
          const isAvatar = child.type === Avatar;
          const resolvedSize = isAvatar
            ? ((child.props as AvatarProps).size ?? size)
            : undefined;

          return cloneElement(child, {
            ...(isAvatar ? { size: resolvedSize } : {}),
            className: cn(
              (child.props as { className?: string }).className,
              overlapClass,
              "border-2 border-background",
            ),
          } as AvatarProps & { className?: string });
        })}
      </View>
    </AvatarGroupSizeContext.Provider>
  );
}

const GROUP_COUNT_ICON_CLASS: Record<AvatarSize, string> = {
  sm: "[&>svg]:size-3",
  default: "[&>svg]:size-4",
  lg: "[&>svg]:size-5",
};

type AvatarGroupCountProps = Omit<ViewProps, "className"> & {
  className?: string;
};

function AvatarGroupCount({ className, children, ...props }: AvatarGroupCountProps) {
  const size = useContext(AvatarGroupSizeContext);

  return (
    <View
      data-slot="avatar-group-count"
      className={cn(
        "relative shrink-0 items-center justify-center rounded-full border-2 border-background bg-muted",
        avatarSizeClass(size),
        GROUP_COUNT_ICON_CLASS[size],
        className,
      )}
      {...props}
    >
      {typeof children === "string" || typeof children === "number" ? (
        <Text className="text-sm text-muted-foreground">{children}</Text>
      ) : (
        children
      )}
    </View>
  );
}

export {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarBadge,
  AvatarGroup,
  AvatarGroupCount,
};
export type { AvatarSize, AvatarProps };