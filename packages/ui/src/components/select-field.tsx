import { useState, type ReactNode } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Check, ChevronsUpDown, X } from "lucide-react-native";

import { useControllableState } from "../lib/use-controllable-state";
import { hitSlopToMinTouch } from "../lib/touch-target";
import { cn } from "../lib/utils";
import {
  FieldFrame,
  splitField,
  useFieldControl,
  type FieldBaseProps,
} from "./field";
import { Icon } from "./icon";
import { Input } from "./input";

type SelectOption = {
  value: string;
  label: ReactNode;
  disabled?: boolean;
};
type SelectOptionGroup = { label: string; options: SelectOption[] };

type SelectFieldProps = FieldBaseProps & {
  options: Array<SelectOption | SelectOptionGroup>;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  name?: string;
  className?: string;
};

type ComboboxOption = { value: string; label: string; disabled?: boolean };

type ComboboxFieldProps = FieldBaseProps & {
  options: ComboboxOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  clearable?: boolean;
  name?: string;
  className?: string;
};

type MultiSelectFieldProps = Omit<
  ComboboxFieldProps,
  "value" | "defaultValue" | "onValueChange" | "clearable"
> & {
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  maxBadges?: number;
};

function isSelectGroup(
  o: SelectOption | SelectOptionGroup,
): o is SelectOptionGroup {
  return "options" in o;
}

function findSelectOption(
  options: Array<SelectOption | SelectOptionGroup>,
  value: string,
): SelectOption | undefined {
  for (const o of options) {
    if (isSelectGroup(o)) {
      const hit = o.options.find((x) => x.value === value);
      if (hit) return hit;
    } else if (o.value === value) {
      return o;
    }
  }
  return undefined;
}

function sheetTitle(label: ReactNode | undefined): string {
  if (typeof label === "string" && label.trim()) return label;
  return "Selecciona";
}

type ChoiceSheetProps = {
  visible: boolean;
  onClose: () => void;
  title: string;
  search?: {
    value: string;
    onChange: (text: string) => void;
    placeholder: string;
  };
  children: ReactNode;
};

function ChoiceSheet({
  visible,
  onClose,
  title,
  search,
  children,
}: ChoiceSheetProps) {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const maxHeight = Math.round(height * 0.7);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
      accessibilityViewIsModal
    >
      <View className="flex-1 justify-end">
        <Pressable
          className="absolute inset-0 bg-black/50"
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Cerrar"
        />
        <View
          className="rounded-t-lg bg-popover"
          style={{ maxHeight, paddingBottom: Math.max(insets.bottom, 12) }}
        >
          <View className="flex-row items-center justify-between border-b border-border px-4 py-3">
            <Text className="text-base font-semibold text-foreground">
              {title}
            </Text>
            <Pressable
              onPress={onClose}
              accessibilityRole="button"
              accessibilityLabel="Cerrar"
              hitSlop={hitSlopToMinTouch(20, 20)}
              className="items-center justify-center p-1"
            >
              <Icon icon={X} size="sm" className="text-muted-foreground" />
            </Pressable>
          </View>
          {search ? (
            <View className="border-b border-border px-4 py-2">
              <Input
                value={search.value}
                onChangeText={search.onChange}
                placeholder={search.placeholder}
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>
          ) : null}
          {children}
        </View>
      </View>
    </Modal>
  );
}

type ChoiceTriggerProps = {
  disabled?: boolean;
  invalid?: boolean;
  expanded: boolean;
  onPress: () => void;
  nativeID: string;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
};

function ChoiceTrigger({
  disabled,
  invalid,
  expanded,
  onPress,
  nativeID,
  labelledBy,
  className,
  children,
}: ChoiceTriggerProps) {
  return (
    <Pressable
      nativeID={nativeID}
      accessibilityLabelledBy={labelledBy}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!disabled, expanded }}
      disabled={disabled}
      onPress={onPress}
      className={cn(
        "min-h-11 w-full flex-row items-center justify-between gap-2 rounded-md border border-input bg-input/30 px-3",
        invalid && "border-destructive",
        disabled && "opacity-50",
        className,
      )}
    >
      <View className="min-w-0 flex-1">{children}</View>
      <Icon icon={ChevronsUpDown} className="shrink-0 opacity-50" />
    </Pressable>
  );
}

function OptionLabel({ label }: { label: ReactNode }) {
  if (typeof label === "string" || typeof label === "number") {
    return (
      <Text className="text-base text-foreground" numberOfLines={1}>
        {label}
      </Text>
    );
  }
  return <>{label}</>;
}

type OptionRowProps = {
  label: ReactNode;
  selected: boolean;
  disabled?: boolean;
  onPress: () => void;
};

function OptionRow({ label, selected, disabled, onPress }: OptionRowProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ selected, disabled: !!disabled }}
      className={cn(
        "min-h-11 flex-row items-center justify-between px-4",
        disabled && "opacity-50",
      )}
    >
      <OptionLabel label={label} />
      <Icon
        icon={Check}
        className={cn("text-foreground", selected ? "opacity-100" : "opacity-0")}
      />
    </Pressable>
  );
}

function SelectField(props: SelectFieldProps) {
  const [
    base,
    {
      options,
      value,
      defaultValue,
      onValueChange,
      placeholder = "Selecciona…",
      className,
    },
  ] = splitField(props);
  const f = useFieldControl(base);
  const invalid = !!f.control["aria-invalid"];
  const [open, setOpen] = useState(false);
  const [val, setVal] = useControllableState({
    prop: value,
    defaultProp: defaultValue,
    onChange: onValueChange,
  });
  const selected = val ? findSelectOption(options, val) : undefined;
  const title = sheetTitle(base.label);

  const pick = (next: string) => {
    setVal(next);
    setOpen(false);
  };

  return (
    <FieldFrame {...f.frame}>
      <ChoiceTrigger
        disabled={base.disabled}
        invalid={invalid}
        expanded={open}
        onPress={() => !base.disabled && setOpen(true)}
        nativeID={f.control.nativeID}
        labelledBy={f.control.labelledBy}
        className={className}
      >
        {selected ? (
          <OptionLabel label={selected.label} />
        ) : (
          <Text
            className="text-base text-muted-foreground"
            numberOfLines={1}
          >
            {placeholder}
          </Text>
        )}
      </ChoiceTrigger>
      <ChoiceSheet visible={open} onClose={() => setOpen(false)} title={title}>
        <ScrollView keyboardShouldPersistTaps="handled">
          {options.map((o, i) =>
            isSelectGroup(o) ? (
              <View key={i}>
                <Text className="px-4 pb-1 pt-3 text-xs font-medium uppercase text-text-soft">
                  {o.label}
                </Text>
                {o.options.map((x) => (
                  <OptionRow
                    key={x.value}
                    label={x.label}
                    selected={x.value === val}
                    disabled={x.disabled}
                    onPress={() => !x.disabled && pick(x.value)}
                  />
                ))}
              </View>
            ) : (
              <OptionRow
                key={o.value}
                label={o.label}
                selected={o.value === val}
                disabled={o.disabled}
                onPress={() => !o.disabled && pick(o.value)}
              />
            ),
          )}
        </ScrollView>
      </ChoiceSheet>
    </FieldFrame>
  );
}

function filterByLabel(options: ComboboxOption[], query: string): ComboboxOption[] {
  const q = query.trim().toLowerCase();
  if (!q) return options;
  return options.filter((o) => o.label.toLowerCase().includes(q));
}

function ComboboxField(props: ComboboxFieldProps) {
  const [
    base,
    {
      options,
      value,
      defaultValue = "",
      onValueChange,
      placeholder = "Selecciona…",
      searchPlaceholder = "Buscar…",
      emptyText = "Sin resultados.",
      clearable = true,
      className,
    },
  ] = splitField(props);
  const f = useFieldControl(base);
  const invalid = !!f.control["aria-invalid"];
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [val, setVal] = useControllableState({
    prop: value,
    defaultProp: defaultValue,
    onChange: onValueChange,
  });
  const current = options.find((o) => o.value === val);
  const title = sheetTitle(base.label);

  const filtered = filterByLabel(options, query);

  const closeSheet = () => {
    setQuery("");
    setOpen(false);
  };

  const select = (option: ComboboxOption) => {
    const next = clearable && option.value === val ? "" : option.value;
    setVal(next);
    closeSheet();
  };

  return (
    <FieldFrame {...f.frame}>
      <ChoiceTrigger
        disabled={base.disabled}
        invalid={invalid}
        expanded={open}
        onPress={() => !base.disabled && setOpen(true)}
        nativeID={f.control.nativeID}
        labelledBy={f.control.labelledBy}
        className={className}
      >
        <Text
          className={cn(
            "text-base",
            current ? "text-foreground" : "text-muted-foreground",
          )}
          numberOfLines={1}
        >
          {current?.label ?? placeholder}
        </Text>
      </ChoiceTrigger>
      <ChoiceSheet
        visible={open}
        onClose={closeSheet}
        title={title}
        search={{
          value: query,
          onChange: setQuery,
          placeholder: searchPlaceholder,
        }}
      >
        <ScrollView keyboardShouldPersistTaps="handled">
          {filtered.length === 0 ? (
            <Text className="px-4 py-6 text-center text-sm text-muted-foreground">
              {emptyText}
            </Text>
          ) : (
            filtered.map((o) => (
              <OptionRow
                key={o.value}
                label={o.label}
                selected={o.value === val}
                disabled={o.disabled}
                onPress={() => !o.disabled && select(o)}
              />
            ))
          )}
        </ScrollView>
      </ChoiceSheet>
    </FieldFrame>
  );
}

function MultiSelectField(props: MultiSelectFieldProps) {
  const [
    base,
    {
      options,
      value,
      defaultValue = [],
      onValueChange,
      placeholder = "Selecciona…",
      searchPlaceholder = "Buscar…",
      emptyText = "Sin resultados.",
      maxBadges = 3,
      className,
    },
  ] = splitField(props);
  const f = useFieldControl(base);
  const invalid = !!f.control["aria-invalid"];
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [vals, setVals] = useControllableState<string[]>({
    prop: value,
    defaultProp: defaultValue,
    onChange: onValueChange,
  });
  const title = sheetTitle(base.label);

  const filtered = filterByLabel(options, query);

  const closeSheet = () => {
    setQuery("");
    setOpen(false);
  };

  const selected = vals
    .map((v) => options.find((o) => o.value === v))
    .filter((o): o is ComboboxOption => !!o);

  const toggle = (v: string) => {
    setVals(vals.includes(v) ? vals.filter((x) => x !== v) : [...vals, v]);
  };

  const empty = selected.length === 0;

  return (
    <FieldFrame {...f.frame}>
      <ChoiceTrigger
        disabled={base.disabled}
        invalid={invalid}
        expanded={open}
        onPress={() => !base.disabled && setOpen(true)}
        nativeID={f.control.nativeID}
        labelledBy={f.control.labelledBy}
        className={cn("min-h-11 h-auto py-2", className)}
      >
        <View className="flex-row flex-wrap items-center gap-1">
          {empty ? (
            <Text className="text-base text-muted-foreground">{placeholder}</Text>
          ) : (
            <>
              {selected.slice(0, maxBadges).map((o) => (
                <View
                  key={o.value}
                  className="rounded-sm bg-tag px-1.5 py-0.5"
                >
                  <Text className="text-xs font-medium text-tag-foreground">
                    {o.label}
                  </Text>
                </View>
              ))}
              {selected.length > maxBadges ? (
                <View className="rounded-sm bg-tag px-1.5 py-0.5">
                  <Text className="text-xs text-tag-foreground">
                    +{selected.length - maxBadges}
                  </Text>
                </View>
              ) : null}
            </>
          )}
        </View>
      </ChoiceTrigger>
      <ChoiceSheet
        visible={open}
        onClose={closeSheet}
        title={title}
        search={{
          value: query,
          onChange: setQuery,
          placeholder: searchPlaceholder,
        }}
      >
        <ScrollView keyboardShouldPersistTaps="handled">
          {filtered.length === 0 ? (
            <Text className="px-4 py-6 text-center text-sm text-muted-foreground">
              {emptyText}
            </Text>
          ) : (
            filtered.map((o) => (
              <OptionRow
                key={o.value}
                label={o.label}
                selected={vals.includes(o.value)}
                disabled={o.disabled}
                onPress={() => !o.disabled && toggle(o.value)}
              />
            ))
          )}
        </ScrollView>
      </ChoiceSheet>
    </FieldFrame>
  );
}

export {
  SelectField,
  ComboboxField,
  MultiSelectField,
};
export type {
  SelectOption,
  SelectOptionGroup,
  SelectFieldProps,
  ComboboxOption,
  ComboboxFieldProps,
  MultiSelectFieldProps,
};