import {
  useId,
  useMemo,
  type ComponentProps,
  type ReactNode,
  isValidElement,
} from "react";
import { Text, View } from "react-native";

import { cn } from "../lib/utils";
import { cva, type VariantProps } from "../lib/variants";
import { Label } from "./label";
import { Separator } from "./separator";

type FieldOrientation = "col" | "row";
/** Mensaje de error: texto, nodo, lista de textos, o `true` para marcar inválido sin mensaje. */
type FieldMessage = ReactNode | string[];

/** Props comunes a todos los campos (`*Field`). */
type FieldBaseProps = {
  /** `id` del control. Se genera uno si no se pasa. */
  id?: string;
  /** Etiqueta. No se renderiza si es vacía. */
  label?: ReactNode;
  /** Texto de ayuda. No se renderiza si es vacío; se oculta mientras hay error. */
  hint?: ReactNode;
  /** Error. No se renderiza si es vacío. `true` marca el campo inválido sin mensaje. */
  error?: FieldMessage | boolean;
  required?: boolean;
  disabled?: boolean;
  /** `col` (etiqueta arriba, por defecto) o `row` (etiqueta a la izquierda). */
  orientation?: FieldOrientation;
  /** Ancho de la etiqueta en `row`. Por defecto `11rem` (~176). */
  labelWidth?: number;
  /** Clases del contenedor del campo. `className` del control va aparte. */
  fieldClassName?: string;
};

const BASE_KEYS: (keyof FieldBaseProps)[] = [
  "id",
  "label",
  "hint",
  "error",
  "required",
  "disabled",
  "orientation",
  "labelWidth",
  "fieldClassName",
];

function hasContent(v: unknown): boolean {
  if (v === null || v === undefined || typeof v === "boolean") return false;
  if (typeof v === "string") return v.trim().length > 0;
  if (Array.isArray(v)) return v.some(hasContent);
  return true;
}

function splitField<T extends FieldBaseProps>(
  props: T,
): [FieldBaseProps, Omit<T, keyof FieldBaseProps>] {
  const base: Record<string, unknown> = {};
  const rest: Record<string, unknown> = {};
  for (const k of Object.keys(props) as (keyof T)[]) {
    const key = k as string;
    if (BASE_KEYS.includes(key as keyof FieldBaseProps)) {
      base[key] = props[k];
    } else {
      rest[key] = props[k];
    }
  }
  return [base as FieldBaseProps, rest as Omit<T, keyof FieldBaseProps>];
}

type FieldControlProps = {
  nativeID: string;
  labelledBy?: string;
  accessibilityHint?: string;
  "aria-invalid"?: boolean;
};

function useFieldControl(props: FieldBaseProps) {
  const auto = useId();
  const id = props.id ?? auto;
  const invalid = props.error === true || hasContent(props.error);
  const showError = hasContent(props.error);
  const showHint = !showError && hasContent(props.hint);
  const hintText =
    showHint && typeof props.hint === "string" ? props.hint : undefined;

  const control: FieldControlProps = {
    nativeID: id,
    labelledBy: hasContent(props.label) ? `${id}-label` : undefined,
    accessibilityHint: hintText,
    "aria-invalid": invalid ? true : undefined,
  };

  return {
    id,
    labelId: `${id}-label`,
    control,
    frame: { ...props, id } as FieldBaseProps & { id: string },
  };
}

function renderMessage(m: FieldMessage): ReactNode {
  if (!Array.isArray(m)) return m;
  const items = m.filter((x) => typeof x === "string" && hasContent(x)) as string[];
  if (items.length === 0) return null;
  if (items.length === 1) return items[0];
  return (
    <View className="gap-0.5">
      {items.map((x, i) => (
        <View key={i} className="flex-row gap-2">
          <Text className="text-[13px] leading-snug text-destructive">•</Text>
          <Text className="flex-1 text-[13px] leading-snug font-medium text-destructive">
            {x}
          </Text>
        </View>
      ))}
    </View>
  );
}

type FrameProps = FieldBaseProps & {
  id: string;
  inline?: boolean;
  children?: ReactNode;
};

const DEFAULT_LABEL_WIDTH = 176;

function FieldFrame({
  id,
  label,
  hint,
  error,
  required,
  disabled,
  orientation = "col",
  labelWidth = DEFAULT_LABEL_WIDTH,
  fieldClassName,
  inline,
  children,
}: FrameProps) {
  const showLabel = hasContent(label);
  const showError = hasContent(error);
  const showHint = !showError && hasContent(hint);
  const invalid = error === true || showError;

  const labelEl = showLabel ? (
    <Label
      nativeID={`${id}-label`}
      disabled={disabled}
      className={cn(invalid && "text-destructive")}
    >
      {label}
      {required ? (
        <Text
          accessible={false}
          importantForAccessibility="no-hide-descendants"
          className="text-destructive"
        >
          *
        </Text>
      ) : null}
    </Label>
  ) : null;

  const hintEl = showHint ? (
    <Text
      nativeID={`${id}-hint`}
      className="text-[13px] leading-snug text-text-soft"
    >
      {hint}
    </Text>
  ) : null;

  const errorEl = showError ? (
    <Text
      nativeID={`${id}-error`}
      accessibilityRole="alert"
      className="text-[13px] leading-snug font-medium text-destructive"
    >
      {renderMessage(error as FieldMessage)}
    </Text>
  ) : null;

  const messages =
    hintEl || errorEl ? (
      <View className="gap-0.5">
        {errorEl}
        {hintEl}
      </View>
    ) : null;

  if (inline) {
    const text =
      labelEl || messages ? (
        <View className="min-w-0 gap-1">
          {labelEl}
          {messages}
        </View>
      ) : null;
    return orientation === "row" ? (
      <View
        className={cn(
          "flex-row items-start justify-between gap-4",
          fieldClassName,
        )}
      >
        {text}
        <View className="shrink-0">{children}</View>
      </View>
    ) : (
      <View className={cn("flex-row items-start gap-3", fieldClassName)}>
        <View className="shrink-0 pt-px">{children}</View>
        {text}
      </View>
    );
  }

  if (orientation === "row") {
    return (
      <View className={cn("flex-row items-start gap-4", fieldClassName)}>
        {labelEl ? (
          <View style={{ width: labelWidth }} className="shrink-0">
            {labelEl}
          </View>
        ) : null}
        <View className="min-w-0 flex-1 gap-1.5">
          {children}
          {messages}
        </View>
      </View>
    );
  }

  return (
    <View className={cn("min-w-0 gap-1.5", fieldClassName)}>
      {labelEl}
      {children}
      {messages}
    </View>
  );
}

function FieldSet({ className, ...props }: ComponentProps<typeof View>) {
  return <View className={cn("flex-col gap-6", className)} {...props} />;
}

type FieldLegendProps = ComponentProps<typeof Text> & {
  variant?: "legend" | "label";
};

function FieldLegend({
  className,
  variant = "legend",
  ...props
}: FieldLegendProps) {
  return (
    <Text
      className={cn(
        "mb-3 font-medium text-foreground",
        variant === "legend" ? "text-base" : "text-sm",
        className,
      )}
      {...props}
    />
  );
}

function FieldGroup({ className, ...props }: ComponentProps<typeof View>) {
  return (
    <View className={cn("w-full flex-col gap-7", className)} {...props} />
  );
}

const fieldVariants = cva("w-full gap-3", {
  variants: {
    orientation: {
      vertical: "flex-col",
      horizontal: "flex-row items-center",
    },
  },
  defaultVariants: {
    orientation: "vertical",
  },
});

type FieldProps = ComponentProps<typeof View> &
  VariantProps<typeof fieldVariants>;

function Field({
  className,
  orientation = "vertical",
  ...props
}: FieldProps) {
  return (
    <View
      className={cn(fieldVariants({ orientation }), className)}
      {...props}
    />
  );
}

function FieldContent({ className, ...props }: ComponentProps<typeof View>) {
  return (
    <View className={cn("flex-1 flex-col gap-1.5", className)} {...props} />
  );
}

type FieldLabelProps = ComponentProps<typeof Label> & {
  disabled?: boolean;
};

function FieldLabel({ className, disabled, ...props }: FieldLabelProps) {
  return (
    <Label
      className={cn(
        "text-sm font-medium",
        disabled && "opacity-50",
        className,
      )}
      disabled={disabled}
      {...props}
    />
  );
}

function FieldTitle({ className, ...props }: ComponentProps<typeof Text>) {
  return (
    <Text
      className={cn(
        "text-sm font-medium leading-snug text-foreground",
        className,
      )}
      {...props}
    />
  );
}

type FieldDescriptionProps = ComponentProps<typeof Text> & {
  nativeID?: string;
};

function FieldDescription({
  className,
  nativeID,
  ...props
}: FieldDescriptionProps) {
  return (
    <Text
      nativeID={nativeID}
      className={cn(
        "text-sm font-normal leading-normal text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

type FieldErrorProps = ComponentProps<typeof View> & {
  children?: ReactNode;
  errors?: Array<{ message?: string } | undefined>;
};

function FieldError({
  className,
  children,
  errors,
  ...props
}: FieldErrorProps) {
  const content = useMemo(() => {
    if (children) {
      return children;
    }

    if (!errors?.length) {
      return null;
    }

    const uniqueErrors = [
      ...new Map(errors.map((error) => [error?.message, error])).values(),
    ];

    const messages = uniqueErrors
      .map((error) => error?.message)
      .filter((message): message is string => hasContent(message));

    if (messages.length === 0) {
      return null;
    }

    if (messages.length === 1) {
      return messages[0];
    }

    return (
      <View className="gap-1">
        {messages.map((message, index) => (
          <View key={index} className="flex-row gap-2">
            <Text className="text-sm text-destructive">•</Text>
            <Text className="flex-1 text-sm text-destructive">{message}</Text>
          </View>
        ))}
      </View>
    );
  }, [children, errors]);

  if (!content) {
    return null;
  }

  const messageIsText =
    typeof content === "string" || typeof content === "number";

  return (
    <View
      accessibilityRole="alert"
      className={cn("text-sm font-normal text-destructive", className)}
      {...props}
    >
      {messageIsText ? (
        <Text className="text-sm text-destructive">{content}</Text>
      ) : isValidElement(content) ? (
        content
      ) : (
        <Text className="text-sm text-destructive">{String(content)}</Text>
      )}
    </View>
  );
}

type FieldSeparatorProps = ComponentProps<typeof View> & {
  children?: ReactNode;
};

function FieldSeparator({
  children,
  className,
  ...props
}: FieldSeparatorProps) {
  return (
    <View
      className={cn("relative -my-2 h-5 justify-center", className)}
      {...props}
    >
      <Separator className="absolute inset-x-0 top-1/2" />
      {children ? (
        <View className="self-center bg-background px-2">
          <Text className="text-sm text-muted-foreground">{children}</Text>
        </View>
      ) : null}
    </View>
  );
}

export {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldContent,
  FieldTitle,
  FieldFrame,
  useFieldControl,
  splitField,
  hasContent,
  fieldVariants,
};
export type {
  FieldBaseProps,
  FieldOrientation,
  FieldMessage,
  FieldProps,
  FieldLabelProps,
  FieldDescriptionProps,
  FieldErrorProps,
  FieldLegendProps,
  FieldSeparatorProps,
  FieldControlProps,
};