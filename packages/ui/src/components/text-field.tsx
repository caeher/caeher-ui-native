import { useState, type ReactNode } from "react";
import { Pressable, View } from "react-native";
import { Eye, EyeOff, Search } from "lucide-react-native";

import { hitSlopToMinTouch } from "../lib/touch-target";
import { cn } from "../lib/utils";
import {
  FieldFrame,
  splitField,
  useFieldControl,
  type FieldBaseProps,
} from "./field";
import { Icon } from "./icon";
import { Input, type InputProps } from "./input";

type TextFieldProps = Omit<InputProps, "grouped"> &
  FieldBaseProps & {
    startAddon?: ReactNode;
    endAddon?: ReactNode;
  };

type TypedTextFieldProps = Omit<TextFieldProps, "type">;

function FieldInputRow({
  invalid,
  disabled,
  children,
  className,
}: {
  invalid?: boolean;
  disabled?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <View
      className={cn(
        "w-full flex-row items-center overflow-hidden rounded-md border border-input bg-input/30",
        invalid && "border-destructive",
        disabled && "opacity-50",
        className,
      )}
    >
      {children}
    </View>
  );
}

function AddonSlot({
  children,
  align = "start",
}: {
  children: ReactNode;
  align?: "start" | "end";
}) {
  return (
    <View
      className={cn(
        "shrink-0 justify-center",
        align === "start" ? "pl-3" : "pr-3",
      )}
    >
      {children}
    </View>
  );
}

function TextField(props: TextFieldProps) {
  const [base, { startAddon, endAddon, ...input }] = splitField(props);
  const f = useFieldControl(base);
  const invalid = !!f.control["aria-invalid"];
  const ctl = {
    ...input,
    ...f.control,
    disabled: base.disabled,
  };

  return (
    <FieldFrame {...f.frame}>
      {startAddon || endAddon ? (
        <FieldInputRow invalid={invalid} disabled={base.disabled}>
          {startAddon ? <AddonSlot>{startAddon}</AddonSlot> : null}
          <Input {...ctl} grouped />
          {endAddon ? (
            <AddonSlot align="end">{endAddon}</AddonSlot>
          ) : null}
        </FieldInputRow>
      ) : (
        <Input {...ctl} />
      )}
    </FieldFrame>
  );
}

const EmailField = (p: TypedTextFieldProps) => (
  <TextField type="email" autoComplete="email" textContentType="emailAddress" {...p} />
);

const UrlField = (p: TypedTextFieldProps) => (
  <TextField
    type="url"
    autoCapitalize="none"
    autoCorrect={false}
    textContentType="URL"
    {...p}
  />
);

const SearchField = ({
  startAddon,
  autoCapitalize = "none",
  ...p
}: TypedTextFieldProps) => (
  <TextField
    type="text"
    autoCapitalize={autoCapitalize}
    autoCorrect={false}
    startAddon={startAddon ?? <Icon icon={Search} size="sm" className="text-text-soft" />}
    {...p}
  />
);

function PasswordField({ endAddon, ...props }: TypedTextFieldProps) {
  const [show, setShow] = useState(false);

  return (
    <TextField
      autoComplete="password"
      textContentType="password"
      autoCapitalize="none"
      autoCorrect={false}
      {...props}
      type={show ? "text" : "password"}
      secureTextEntry={!show}
      endAddon={
        <>
          {endAddon}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={
              show ? "Ocultar contraseña" : "Mostrar contraseña"
            }
            accessibilityState={{ selected: show }}
            disabled={props.disabled}
            hitSlop={hitSlopToMinTouch(24, 24)}
            onPress={() => setShow((s) => !s)}
            className="items-center justify-center"
          >
            <Icon
              icon={show ? EyeOff : Eye}
              size="sm"
              className="text-text-soft"
            />
          </Pressable>
        </>
      }
    />
  );
}

export { FieldInputRow, AddonSlot };

export {
  TextField,
  EmailField,
  UrlField,
  SearchField,
  PasswordField,
};
export type { TextFieldProps, TypedTextFieldProps };