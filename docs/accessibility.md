# Accesibilidad en componentes nativos

Checklist obligatoria al autor o revisar un componente de `@caeher/ui` en React Native. Marca cada ítem antes de abrir el PR.

## Rol

- [ ] El control expone `accessibilityRole` acorde a su semántica (p. ej. `button`, `header`, `switch`, `checkbox`, `tab`, `alert`, `summary`, `image`, `link`, `menu`, `radio`).
- [ ] No se usa `none` ni se omite el rol cuando VoiceOver/TalkBack deben anunciar el tipo de control.
- [ ] Los encabezados de sección usan `header` (o jerarquía coherente si el contenedor ya agrupa el contenido).

## Nombre accesible

- [ ] Hay `accessibilityLabel` cuando el texto visible no describe la acción o el propósito (iconos solos, botones con solo un símbolo, imágenes informativas).
- [ ] No se duplica el nombre: si el hijo ya aporta el nombre accesible (p. ej. `Text` visible), no se repite en el contenedor.
- [ ] Las etiquetas son concisas, en el idioma de la app, y sin redundancia («botón botón Cerrar»).

## Estado

- [ ] Los estados relevantes van en `accessibilityState`: `disabled`, `selected`, `checked`, `expanded`, `busy`, según aplique.
- [ ] El estado visual (opacidad, icono, color) coincide con lo anunciado por el lector de pantalla.
- [ ] Los toggles y casillas actualizan `checked` / `selected` al cambiar.

## Foco

- [ ] El control es alcanzable con navegación por teclado/switch access donde la plataforma lo permita, y con gestos de exploración en lector de pantalla.
- [ ] El orden de foco no depende de un gesto oculto ni de tocar fuera del área visible sin indicación.
- [ ] En modales, hojas o diálogos: el foco no «escapa» al contenido de fondo; al cerrar, el foco vuelve al elemento que abrió el modal (o comportamiento documentado del contenedor).

## Contraste (tema oscuro)

Texto normal debe alcanzar **al menos 4.5:1** sobre el fondo del tema oscuro ya definido. Comprueba los pares que uses; no asumas que un token «muted» sirve para párrafos.

| Uso típico | Token / color |
|------------|----------------|
| Fondo | `background` `#141413` |
| Texto principal | `foreground` `#f0efe9` |
| Texto secundario | `muted-foreground` `#acaca3` |
| Texto suave | `text-soft` `#a6a69a` |
| Texto tenue | `text-dim` `#8d8d81` |
| Acento | `gold` `#cba879` |

- [ ] El cuerpo de texto y controles críticos usan `foreground` (u otro par verificado ≥ 4.5:1 sobre `#141413`).
- [ ] `text-dim`, `text-soft` y tonos similares **no** se usan para párrafos largos ni etiquetas imprescindibles; si aparecen, contrasto comprobado o uso solo decorativo/segundario.
- [ ] Iconos y bordes que transmiten información cumplen contraste suficiente o tienen alternativa textual.

## Área táctil (44 × 44 pt)

- [ ] Cada objetivo táctil interactivo mide al menos **44 × 44 pt** (recomendación Apple/HIG y alineada con WCAG 2.5.5).
- [ ] Si el dibujo visual es más pequeño, se documenta en el PR y se compensa con `hitSlop` hasta 44 pt efectivos.

Ejemplo (icono 24 pt con área táctil ampliada):

```tsx
import { Pressable } from "react-native";

const TOUCH = 44;
const VISUAL = 24;
const inset = (TOUCH - VISUAL) / 2;

<Pressable
  accessibilityRole="button"
  accessibilityLabel="Cerrar"
  hitSlop={{ top: inset, bottom: inset, left: inset, right: inset }}
>
  {/* contenido 24×24 */}
</Pressable>
```

## Movimiento

- [ ] Si el componente anima entrada, salida o transición de estado, se respeta **movimiento reducido**: `AccessibilityInfo.isReduceMotionEnabled()` (o el hook equivalente de Reanimated) para acortar, omitir o sustituir la animación.