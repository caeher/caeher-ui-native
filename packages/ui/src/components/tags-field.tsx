import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { X } from "lucide-react-native";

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

const PLACEHOLDER_COLOR = "#acaca3";

type TagsFieldProps = FieldBaseProps & {
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (tags: string[]) => void;
  placeholder?: string;
  max?: number;
  allowDuplicates?: boolean;
  validate?: (tag: string) => boolean;
  name?: string;
  className?: string;
};

function TagsField(props: TagsFieldProps) {
  const [
    base,
    {
      value,
      defaultValue = [],
      onValueChange,
      placeholder = "Añadir y pulsar Enter",
      max,
      allowDuplicates = false,
      validate,
      className,
    },
  ] = splitField(props);
  const f = useFieldControl(base);
  const invalid = !!f.control["aria-invalid"];
  const [tags, setTags] = useControllableState<string[]>({
    prop: value,
    defaultProp: defaultValue,
    onChange: onValueChange,
  });
  const [draft, setDraft] = useState("");
  const [focused, setFocused] = useState(false);

  const atMax = max !== undefined && tags.length >= max;

  const add = (raw: string) => {
    const t = raw.trim();
    if (!t || atMax) return false;
    if (!allowDuplicates && tags.includes(t)) return false;
    if (validate && !validate(t)) return false;
    setTags([...tags, t]);
    return true;
  };

  const removeAt = (index: number) => {
    setTags(tags.filter((_, j) => j !== index));
  };

  return (
    <FieldFrame {...f.frame}>
      <View
        className={cn(
          "min-h-9 w-full flex-row flex-wrap items-center gap-1.5 rounded-md border border-input bg-input/30 px-2 py-1.5",
          focused && "border-ring",
          invalid && "border-destructive",
          base.disabled && "opacity-50",
          className,
        )}
      >
        {tags.map((t, i) => (
          <View
            key={`${t}-${i}`}
            className="h-6 flex-row items-center gap-1 rounded-sm bg-tag pl-2 pr-1"
          >
            <Text className="text-xs font-medium text-tag-foreground">{t}</Text>
            <Pressable
              onPress={() => removeAt(i)}
              disabled={base.disabled}
              accessibilityRole="button"
              accessibilityLabel={`Quitar ${t}`}
              hitSlop={hitSlopToMinTouch(12, 12)}
              className="items-center justify-center"
            >
              <Icon icon={X} size="xs" className="text-tag-foreground" />
            </Pressable>
          </View>
        ))}
        <TextInput
          nativeID={f.control.nativeID}
          accessibilityLabelledBy={f.control.labelledBy}
          accessibilityHint={f.control.accessibilityHint}
          accessibilityState={{ disabled: !!base.disabled || atMax }}
          value={draft}
          editable={!base.disabled && !atMax}
          placeholder={tags.length ? undefined : placeholder}
          placeholderTextColor={PLACEHOLDER_COLOR}
          onChangeText={(v) => {
            if (v.endsWith(",")) {
              if (add(v.slice(0, -1))) setDraft("");
              else setDraft(v.slice(0, -1));
            } else {
              setDraft(v);
            }
          }}
          onSubmitEditing={() => {
            if (add(draft)) setDraft("");
          }}
          onKeyPress={({ nativeEvent }) => {
            if (
              nativeEvent.key === "Backspace" &&
              !draft &&
              tags.length
            ) {
              setTags(tags.slice(0, -1));
            }
          }}
          returnKeyType="done"
          blurOnSubmit={false}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            if (add(draft)) setDraft("");
          }}
          className="min-w-24 flex-1 bg-transparent text-base text-foreground"
        />
      </View>
    </FieldFrame>
  );
}

export { TagsField };
export type { TagsFieldProps };