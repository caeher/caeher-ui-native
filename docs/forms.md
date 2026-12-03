# Formularios: Field y FieldFrame

## Field (primitivas)

`Field`, `FieldLabel`, `FieldDescription`, `FieldError`, `FieldGroup` y relacionados son bloques de layout para componer formularios a mano: eliges cada pieza y enlazas el control con `nativeID` / `labelledBy` en el `Input`.

## FieldFrame (marco compuesto)

`FieldFrame` envuelve `children` (por ejemplo un `Input`) y renderiza etiqueta, hint y error según las props comunes **`FieldBaseProps`**:

| Prop | Rol |
|------|-----|
| `id` | Identificador del control; si falta, `useFieldControl` genera uno. |
| `label` | Etiqueta visible; vacía → no se muestra. |
| `hint` | Ayuda; se oculta cuando hay error. |
| `error` | Mensaje o `true` (inválido sin texto). |
| `required` | Asterisco decorativo en la etiqueta. |
| `disabled` | Estilo atenuado en la etiqueta. |
| `orientation` | `col` (arriba) o `row` (etiqueta ~176px a la izquierda). |
| `fieldClassName` | Clases del contenedor del marco. |

`useFieldControl` devuelve `control` con `nativeID`, `labelledBy`, `accessibilityHint` (solo hint, no sustituye al error visible) y `aria-invalid`.

## Ejemplo (~15 líneas)

```tsx
const { control, frame } = useFieldControl({
  label: "Correo",
  error: hasError ? "Correo inválido" : undefined,
});

return (
  <FieldFrame {...frame}>
  <Input
    {...control}
    labelledBy={control.labelledBy}
    aria-invalid={control["aria-invalid"]}
    placeholder="tu@ejemplo.com"
  />
</FieldFrame>
);
```