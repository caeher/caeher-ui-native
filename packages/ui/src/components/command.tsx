import { Search } from "lucide-react-native";
import {
  Children,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useReducer,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { TOUCH_TARGET } from "../lib/touch-target";
import { useControllableState } from "../lib/use-controllable-state";
import { useReduceMotion } from "../lib/use-reduce-motion";
import { cn } from "../lib/utils";
import { Icon } from "./icon";
import { Input } from "./input";
import { Separator } from "./separator";

function commandItemMatches(search: string, value: string): boolean {
  const query = search.trim().toLowerCase();
  if (!query) {
    return true;
  }
  return value.toLowerCase().includes(query);
}

function renderCommandChildren(textClassName: string, children: ReactNode) {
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

function commandItemAccessibilityLabel(children: ReactNode, value: string): string {
  if (typeof children === "string" || typeof children === "number") {
    return String(children);
  }
  return value;
}

type CommandContextValue = {
  search: string;
  setSearch: (value: string) => void;
};

const CommandContext = createContext<CommandContextValue | null>(null);

function useCommandContext(component: string): CommandContextValue {
  const context = useContext(CommandContext);
  if (!context) {
    throw new Error(`${component} must be used within Command`);
  }
  return context;
}

type CommandDialogContextValue = {
  open: boolean;
  close: () => void;
};

const CommandDialogContext = createContext<CommandDialogContextValue | null>(
  null,
);

function useCommandDialogContext(): CommandDialogContextValue | null {
  return useContext(CommandDialogContext);
}

type VisibilityState = Record<string, boolean>;

type VisibilityAction =
  | { type: "set"; id: string; visible: boolean }
  | { type: "remove"; id: string };

function visibilityReducer(
  state: VisibilityState,
  action: VisibilityAction,
): VisibilityState {
  switch (action.type) {
    case "set": {
      if (state[action.id] === action.visible) {
        return state;
      }
      return { ...state, [action.id]: action.visible };
    }
    case "remove": {
      if (!(action.id in state)) {
        return state;
      }
      const next = { ...state };
      delete next[action.id];
      return next;
    }
    default: {
      const _exhaustive: never = action;
      return _exhaustive;
    }
  }
}

type CommandListContextValue = {
  reportVisible: (id: string, visible: boolean) => void;
  visibility: VisibilityState;
};

const CommandListContext = createContext<CommandListContextValue | null>(null);

function useCommandListContext(component: string): CommandListContextValue {
  const context = useContext(CommandListContext);
  if (!context) {
    throw new Error(`${component} must be used within CommandList`);
  }
  return context;
}

type CommandGroupContextValue = {
  reportItemVisible: (id: string, visible: boolean) => void;
  itemVisibility: VisibilityState;
};

const CommandGroupContext = createContext<CommandGroupContextValue | null>(
  null,
);

function useCommandGroupContext(): CommandGroupContextValue | null {
  return useContext(CommandGroupContext);
}

type CommandProps = Omit<ComponentProps<typeof View>, "children"> & {
  children?: ReactNode;
  className?: string;
};

function Command({ className, children, ...props }: CommandProps) {
  const [search, setSearch] = useState("");

  return (
    <CommandContext.Provider value={{ search, setSearch }}>
      <View
        data-slot="command"
        className={cn(
          "flex-1 flex-col overflow-hidden bg-popover text-popover-foreground",
          className,
        )}
        {...props}
      >
        {children}
      </View>
    </CommandContext.Provider>
  );
}

type CommandInputProps = Omit<ComponentProps<typeof Input>, "value" | "onChangeText"> & {
  className?: string;
};

function CommandInput({ className, ...props }: CommandInputProps) {
  const { search, setSearch } = useCommandContext("CommandInput");
  const dialogCtx = useCommandDialogContext();
  const autoFocus = dialogCtx ? dialogCtx.open : false;

  return (
    <View
      data-slot="command-input-wrapper"
      className="flex-row items-center gap-2 border-b border-border px-3"
    >
      <Icon icon={Search} size="sm" className="shrink-0 text-text-soft opacity-50" />
      <Input
        data-slot="command-input"
        grouped
        value={search}
        onChangeText={setSearch}
        placeholder="Buscar…"
        autoFocus={autoFocus}
        autoCapitalize="none"
        autoCorrect={false}
        className={cn("h-12 border-0 bg-transparent text-sm", className)}
        {...props}
      />
    </View>
  );
}

type CommandListProps = Omit<ComponentProps<typeof ScrollView>, "children"> & {
  children?: ReactNode;
  className?: string;
};

function CommandList({ className, children, ...props }: CommandListProps) {
  const [visibility, dispatch] = useReducer(visibilityReducer, {});

  const reportVisible = useCallback((id: string, visible: boolean) => {
    dispatch({ type: "set", id, visible });
  }, []);

  return (
    <CommandListContext.Provider value={{ reportVisible, visibility }}>
      <ScrollView
        data-slot="command-list"
        keyboardShouldPersistTaps="handled"
        className={cn("flex-1", className)}
        contentContainerClassName="py-1"
        {...props}
      >
        {children}
      </ScrollView>
    </CommandListContext.Provider>
  );
}

type CommandEmptyProps = ComponentProps<typeof View> & {
  children?: ReactNode;
  className?: string;
};

function CommandEmpty({ className, children, ...props }: CommandEmptyProps) {
  const { visibility } = useCommandListContext("CommandEmpty");
  const registered = Object.keys(visibility).length;
  const visibleCount = Object.values(visibility).filter(Boolean).length;

  if (registered === 0 || visibleCount > 0) {
    return null;
  }

  return (
    <View
      data-slot="command-empty"
      className={cn("items-center py-6", className)}
      {...props}
    >
      {typeof children === "string" || typeof children === "number" ? (
        <Text className="text-sm text-muted-foreground">{children}</Text>
      ) : (
        children ?? (
          <Text className="text-sm text-muted-foreground">Sin resultados.</Text>
        )
      )}
    </View>
  );
}

type CommandGroupProps = ComponentProps<typeof View> & {
  children?: ReactNode;
  className?: string;
  heading?: ReactNode;
};

function CommandGroup({
  className,
  children,
  heading,
  ...props
}: CommandGroupProps) {
  const [itemVisibility, dispatch] = useReducer(visibilityReducer, {});

  const reportItemVisible = useCallback((id: string, visible: boolean) => {
    dispatch({ type: "set", id, visible });
  }, []);

  const registered = Object.keys(itemVisibility).length;
  const visibleCount = Object.values(itemVisibility).filter(Boolean).length;
  const hideGroup = registered > 0 && visibleCount === 0;

  if (hideGroup) {
    return null;
  }

  return (
    <CommandGroupContext.Provider
      value={{ reportItemVisible, itemVisibility }}
    >
      <View
        data-slot="command-group"
        className={cn("overflow-hidden px-2 py-1", className)}
        {...props}
      >
        {heading != null ? (
          <View className="px-2 py-1.5">
            {typeof heading === "string" || typeof heading === "number" ? (
              <Text className="text-xs text-text-soft">{heading}</Text>
            ) : (
              heading
            )}
          </View>
        ) : null}
        {children}
      </View>
    </CommandGroupContext.Provider>
  );
}

type CommandItemProps = Omit<ComponentProps<typeof Pressable>, "children"> & {
  children?: ReactNode;
  className?: string;
  value: string;
  onSelect?: () => void;
};

function CommandItem({
  className,
  children,
  value,
  disabled,
  onSelect,
  ...props
}: CommandItemProps) {
  const { search } = useCommandContext("CommandItem");
  const { reportVisible } = useCommandListContext("CommandItem");
  const groupCtx = useCommandGroupContext();
  const dialogCtx = useCommandDialogContext();
  const visible = commandItemMatches(search, value);
  const reactId = useId();
  const itemId = `${reactId}:${value}`;

  useEffect(() => {
    reportVisible(itemId, visible);
    groupCtx?.reportItemVisible(itemId, visible);
    return () => {
      reportVisible(itemId, false);
      groupCtx?.reportItemVisible(itemId, false);
    };
  }, [groupCtx, itemId, reportVisible, visible]);

  if (!visible) {
    return null;
  }

  const textClassName = "text-sm text-popover-foreground";
  const a11yLabel = commandItemAccessibilityLabel(children, value);

  return (
    <Pressable
      data-slot="command-item"
      accessibilityRole="button"
      accessibilityLabel={a11yLabel}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={() => {
        if (disabled) {
          return;
        }
        onSelect?.();
        dialogCtx?.close();
      }}
      className={cn(
        "min-h-[44px] flex-row items-center rounded-sm px-2 py-3 active:bg-accent",
        disabled && "opacity-50",
        className,
      )}
      style={{ minHeight: TOUCH_TARGET }}
      {...props}
    >
      {renderCommandChildren(textClassName, children)}
    </Pressable>
  );
}

type CommandSeparatorProps = ComponentProps<typeof Separator>;

function CommandSeparator({ className, ...props }: CommandSeparatorProps) {
  return (
    <Separator
      data-slot="command-separator"
      orientation="horizontal"
      className={cn("-mx-1", className)}
      {...props}
    />
  );
}

type CommandDialogProps = {
  children?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

function CommandDialog({
  children,
  open,
  defaultOpen = false,
  onOpenChange,
}: CommandDialogProps) {
  const [isOpen, setIsOpen] = useControllableState({
    prop: open,
    defaultProp: defaultOpen,
    onChange: onOpenChange,
  });
  const reduceMotion = useReduceMotion();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const panelHeight = Math.round(height * 0.7);

  const close = useCallback(() => setIsOpen(false), [setIsOpen]);

  return (
    <CommandDialogContext.Provider value={{ close, open: !!isOpen }}>
      <Modal
        visible={!!isOpen}
        transparent
        animationType={reduceMotion ? "none" : "fade"}
        onRequestClose={close}
        accessibilityViewIsModal
      >
        <View className="flex-1 justify-end">
          <Pressable
            className="absolute inset-0 bg-black/50"
            onPress={close}
            accessibilityRole="button"
            accessibilityLabel="Cerrar"
          />
          <View
            data-slot="command-dialog"
            style={{
              height: panelHeight,
              paddingBottom: Math.max(insets.bottom, 12),
            }}
            className="w-full overflow-hidden rounded-t-lg bg-popover"
          >
            {isOpen ? children : null}
          </View>
        </View>
      </Modal>
    </CommandDialogContext.Provider>
  );
}

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
};