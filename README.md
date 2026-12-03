# @caeher/ui-native

Librería de componentes **React Native / Expo** del design system [Caeher](https://caeher.github.io/caeher-ui/), alineada visual y en API con [@caeher/ui](https://www.npmjs.com/package/@caeher/ui) (web).

- **Stack:** Expo, NativeWind (Tailwind), `class-variance-authority`, `@rn-primitives`, `lucide-react-native`, Reanimated.
- **Tema:** solo oscuro; tokens equivalentes a `theme.css` de `@caeher/ui`.
- **Monorepo:** `packages/ui` (librería) y `apps/example` (catálogo en dispositivo).

## Desarrollo local

Requisitos: **Node.js 20+**, npm 10+.

```bash
# Desde la raíz del repo
npm install
npm run typecheck
npm run lint
node scripts/check-catalog-coverage.mjs
```

### Checks antes de merge

En **pull requests** (y en cada push a `main`) corre el workflow de GitHub Actions **[CI](.github/workflows/ci.yml)**. Todos los jobs deben estar en verde antes de fusionar:

| Job | Qué valida |
| --- | --- |
| **typecheck** | `npm run typecheck` en la raíz (workspaces `packages/ui` y `apps/example`) |
| **lint** | `npm run lint` (ESLint sobre `packages/ui` y `apps/example`) |
| **example export** | `npx expo export --platform android` y `npx expo export --platform ios` en `apps/example` (sin dispositivo ni secretos) |

App de ejemplo (catálogo en dispositivo):

```bash
npm run example
# o: npm run start -w @caeher/example
```

Abre **Expo Go** (SDK 58) o un emulador con `a` / `i` en la terminal de Metro. La app usa tema oscuro, **NativeWind v5** (RC) y consume el paquete `@caeher/ui-native` vía workspaces.

Validar bundles sin dispositivo (desde `apps/example`):

```bash
npx expo export --platform android
npx expo export --platform ios
```

## Estado

Monorepo **Expo SDK 58** con librería en `packages/ui` y catálogo en `apps/example`. Los milestones **[M0–M5](https://github.com/caeher/caeher-ui-native/issues)** están implementados en el repo. **[M6 Release](https://github.com/caeher/caeher-ui-native/milestone/7)** sigue abierto: [#37](https://github.com/caeher/caeher-ui-native/issues/37) (pantallas del catálogo), [#38](https://github.com/caeher/caeher-ui-native/issues/38) (publicación npm) y [#39](https://github.com/caeher/caeher-ui-native/issues/39) (alcance fuera de v1). El paquete **aún no** está publicado en npm.

| Milestone | Enfoque |
| --- | --- |
| [M0 Fundaciones](https://github.com/caeher/caeher-ui-native/milestone/1) | Monorepo, tokens, tipografía, catálogo, a11y, CI |
| [M1 Átomos](https://github.com/caeher/caeher-ui-native/milestone/2) | Button, Badge, Card, feedback |
| [M2 Formularios](https://github.com/caeher/caeher-ui-native/milestone/3) | Controles y campos compuestos |
| [M3 Capas](https://github.com/caeher/caeher-ui-native/milestone/4) | Overlays, toast, command |
| [M4 Caeher](https://github.com/caeher/caeher-ui-native/milestone/5) | Portafolio, motion, charts |
| [M5 IA](https://github.com/caeher/caeher-ui-native/milestone/6) | UI de chat (sin SDK) |
| [M6 Release](https://github.com/caeher/caeher-ui-native/milestone/7) | Paridad, catálogo, npm |

Definición de issues en [`scripts/backlog-issues.json`](scripts/backlog-issues.json). Para reproducir en un repo vacío: `scripts/create-backlog-issues.ps1`.

### Matriz de paridad con @caeher/ui

Comparación con el [registro web](https://github.com/caeher/caeher-ui/blob/main/docs-app/src/lib/registry.ts). **Portado**: mismo rol y API cercana. **Adaptado**: gesto, contenedor o librería distintos. **Excluido**: fuera del alcance v1.

| Componente | Estado | Issue | Nota |
| --- | --- | --- | --- |
| Accordion | Portado | [#16](https://github.com/caeher/caeher-ui-native/issues/16) | Secciones plegables con animación y reduced motion. |
| Alert | Portado | [#45](https://github.com/caeher/caeher-ui-native/issues/45) | Variantes semánticas alineadas al tema oscuro. |
| AlertDialog | Portado | [#17](https://github.com/caeher/caeher-ui-native/issues/17) | Modal de confirmación con acciones cancelar y confirmar. |
| AspectRatio | Portado | [#46](https://github.com/caeher/caeher-ui-native/issues/46) | Contenedor que fija proporción en vistas RN. |
| Avatar | Portado | [#44](https://github.com/caeher/caeher-ui-native/issues/44) | Imagen, iniciales, insignia y grupos exportados. |
| Badge | Portado | [#41](https://github.com/caeher/caeher-ui-native/issues/41) | Variantes y tamaños del distintivo web. |
| Breadcrumb | Excluido | sin issue de v1 | Navegación jerárquica de escritorio no prevista en v1. |
| Button | Portado | [#40](https://github.com/caeher/caeher-ui-native/issues/40) | Variantes, tamaños y formas del botón web. |
| ButtonGroup | Portado | [#40](https://github.com/caeher/caeher-ui-native/issues/40) | Agrupa botones con separadores y texto intermedio. |
| Card | Portado | [#42](https://github.com/caeher/caeher-ui-native/issues/42) | Cabecera, contenido y pie con borde del tema. |
| Carousel | Adaptado | [#23](https://github.com/caeher/caeher-ui-native/issues/23) | Desplazamiento horizontal nativo, sin Embla. |
| Collapsible | Portado | [#16](https://github.com/caeher/caeher-ui-native/issues/16) | Bloque expandible con disparador personalizable. |
| Command | Adaptado | [#22](https://github.com/caeher/caeher-ui-native/issues/22) | Hoja inferior con búsqueda; no hay paleta Ctrl+K. |
| ContextMenu | Adaptado | [#18](https://github.com/caeher/caeher-ui-native/issues/18) | Sustituido por action sheet desde el borde inferior. |
| DataTable | Excluido | [#39](https://github.com/caeher/caeher-ui-native/issues/39) | Tabla TanStack con sort y paginación fuera de v1. |
| Dialog | Portado | [#17](https://github.com/caeher/caeher-ui-native/issues/17) | Modal centrado con backdrop y pie de acciones. |
| Drawer | Adaptado | [#18](https://github.com/caeher/caeher-ui-native/issues/18) | Panel inferior con agarre; no panel lateral de escritorio. |
| DropdownMenu | Adaptado | [#20](https://github.com/caeher/caeher-ui-native/issues/20) | Menú de acciones sin submenús anidados. |
| Empty | Portado | [#46](https://github.com/caeher/caeher-ui-native/issues/46) | Estado vacío con icono, texto y acciones. |
| HoverCard | Excluido | [#39](https://github.com/caeher/caeher-ui-native/issues/39) | Vista previa al hover no aplica en táctil. |
| Item | Portado | [#46](https://github.com/caeher/caeher-ui-native/issues/46) | Fila con medios, contenido y acciones laterales. |
| Kbd | Excluido | [#39](https://github.com/caeher/caeher-ui-native/issues/39) | Teclas físicas y atajos de escritorio fuera de v1. |
| Menubar | Excluido | [#39](https://github.com/caeher/caeher-ui-native/issues/39) | Barra de menús persistente de escritorio excluida. |
| NavigationMenu | Excluido | sin issue de v1 | Navegación con paneles flotantes no portada en v1. |
| Pagination | Excluido | sin issue de v1 | Paginación de resultados de escritorio sin equivalente. |
| Popover | Portado | [#19](https://github.com/caeher/caeher-ui-native/issues/19) | Contenido flotante anclado al disparador. |
| Progress | Portado | [#43](https://github.com/caeher/caeher-ui-native/issues/43) | Barra de progreso determinada con tokens del tema. |
| Resizable | Excluido | [#39](https://github.com/caeher/caeher-ui-native/issues/39) | Paneles redimensionables con ratón no entrarán en v1. |
| ScrollArea | Excluido | sin issue de v1 | Scroll con barras personalizadas de escritorio sin portar. |
| Separator | Portado | [#43](https://github.com/caeher/caeher-ui-native/issues/43) | Divisor horizontal o vertical del sistema. |
| Sheet | Portado | [#18](https://github.com/caeher/caeher-ui-native/issues/18) | Panel lateral modal con gestos de cierre. |
| Sidebar | Excluido | [#39](https://github.com/caeher/caeher-ui-native/issues/39) | Barra lateral de escritorio; en móvil usar Drawer. |
| Skeleton | Portado | [#43](https://github.com/caeher/caeher-ui-native/issues/43) | Placeholder con shimmer del tema. |
| Spinner | Portado | [#43](https://github.com/caeher/caeher-ui-native/issues/43) | Indicador de carga indeterminado. |
| Table | Adaptado | [#24](https://github.com/caeher/caeher-ui-native/issues/24) | Tabla como vistas RN, no marcado HTML semántico. |
| Tabs | Portado | [#16](https://github.com/caeher/caeher-ui-native/issues/16) | Pestañas para alternar vistas relacionadas. |
| Toast | Adaptado | [#21](https://github.com/caeher/caeher-ui-native/issues/21) | Notificaciones con store propio, sin sonner. |
| Toggle | Portado | [#9](https://github.com/caeher/caeher-ui-native/issues/9) | Botón de dos estados con variantes del tema. |
| ToggleGroup | Portado | [#9](https://github.com/caeher/caeher-ui-native/issues/9) | Grupo de toggles con selección única o múltiple. |
| Tooltip | Adaptado | [#19](https://github.com/caeher/caeher-ui-native/issues/19) | Ayuda contextual con pulsación larga, sin hover. |
| Calendar | Adaptado | [#14](https://github.com/caeher/caeher-ui-native/issues/14) | Un mes con `Intl`; sin react-day-picker. |
| Checkbox | Portado | [#9](https://github.com/caeher/caeher-ui-native/issues/9) | Casilla con estados checked y disabled. |
| Combobox | Adaptado | [#13](https://github.com/caeher/caeher-ui-native/issues/13) | Lista filtrable en hoja inferior táctil. |
| DatePicker | Excluido | sin issue de v1 | Botón con popover de calendario; usar DateField nativo. |
| Field | Portado | [#11](https://github.com/caeher/caeher-ui-native/issues/11) | Marco de etiqueta, descripción, error y grupos. |
| Input | Portado | [#8](https://github.com/caeher/caeher-ui-native/issues/8) | Campo de una línea con focus ring dorado. |
| InputGroup | Excluido | sin issue de v1 | Fila de addons adosados al input no exportada en v1. |
| InputOTP | Adaptado | [#12](https://github.com/caeher/caeher-ui-native/issues/12) | Casillas propias sin el primitivo InputOTP web. |
| Label | Portado | [#8](https://github.com/caeher/caeher-ui-native/issues/8) | Etiqueta accesible asociada al control. |
| RadioGroup | Portado | [#9](https://github.com/caeher/caeher-ui-native/issues/9) | Opciones exclusivas con área táctil amplia. |
| Select | Adaptado | [#13](https://github.com/caeher/caeher-ui-native/issues/13) | Opciones en hoja inferior en lugar de menú flotante. |
| Slider | Adaptado | [#10](https://github.com/caeher/caeher-ui-native/issues/10) | Solo orientación horizontal en v1. |
| Switch | Portado | [#9](https://github.com/caeher/caeher-ui-native/issues/9) | Interruptor on/off con tamaños del tema. |
| Textarea | Portado | [#8](https://github.com/caeher/caeher-ui-native/issues/8) | Área multilínea con bordes alineados al input. |
| TextField | Adaptado | [#12](https://github.com/caeher/caeher-ui-native/issues/12) | Variantes tipadas sin el mismo primitivo web. |
| NumberField | Adaptado | [#12](https://github.com/caeher/caeher-ui-native/issues/12) | Stepper y límites sin API idéntica a escritorio. |
| TextareaField | Adaptado | [#12](https://github.com/caeher/caeher-ui-native/issues/12) | Contador de caracteres integrado en el campo. |
| SelectField | Adaptado | [#13](https://github.com/caeher/caeher-ui-native/issues/13) | Select compuesto que abre hoja inferior. |
| ComboboxField | Adaptado | [#13](https://github.com/caeher/caeher-ui-native/issues/13) | Búsqueda y selección en hoja inferior. |
| MultiSelectField | Adaptado | [#13](https://github.com/caeher/caeher-ui-native/issues/13) | Chips y búsqueda en hoja inferior. |
| TagsField | Adaptado | [#13](https://github.com/caeher/caeher-ui-native/issues/13) | Etiquetas libres con entrada en hoja inferior. |
| CheckboxField | Excluido | sin issue de v1 | Wrapper Field+Checkbox no exportado; componer a mano. |
| SwitchField | Excluido | sin issue de v1 | Wrapper Field+Switch no exportado en v1. |
| CheckboxGroupField | Excluido | sin issue de v1 | Grupo de casillas con Field no portado como componente. |
| RadioGroupField | Excluido | sin issue de v1 | Grupo de radios con Field no exportado en v1. |
| ToggleGroupField | Excluido | sin issue de v1 | Campo con ToggleGroup no incluido en exports v1. |
| SliderField | Excluido | sin issue de v1 | Lectura del valor con Field no exportada en v1. |
| RatingField | Portado | [#15](https://github.com/caeher/caeher-ui-native/issues/15) | Valoración por estrellas con opción de borrar. |
| DateField | Adaptado | [#14](https://github.com/caeher/caeher-ui-native/issues/14) | Fecha o rango vía hoja con calendario de un mes. |
| ColorField | Portado | [#15](https://github.com/caeher/caeher-ui-native/issues/15) | Muestra de color y valor hexadecimal editable. |
| OTPField | Adaptado | [#12](https://github.com/caeher/caeher-ui-native/issues/12) | Casillas agrupadas sin InputOTP de la web. |
| FileField | Adaptado | [#15](https://github.com/caeher/caeher-ui-native/issues/15) | Document picker nativo; sin zona drag-and-drop. |
| AiConversation | Portado | [#32](https://github.com/caeher/caeher-ui-native/issues/32) | Contenedor de chat con scroll y entrada fija. |
| AiMessage | Portado | [#32](https://github.com/caeher/caeher-ui-native/issues/32) | Mensajes user, assistant, system y error. |
| AiPromptInput | Portado | [#32](https://github.com/caeher/caeher-ui-native/issues/32) | Caja de prompt con envío, parada y adjuntos. |
| AiModelSelector | Portado | [#34](https://github.com/caeher/caeher-ui-native/issues/34) | Selector de modelo integrado al flujo de chat. |
| AiContext | Portado | [#34](https://github.com/caeher/caeher-ui-native/issues/34) | Indicador de uso de ventana de contexto en tokens. |
| AiSuggestions | Portado | [#32](https://github.com/caeher/caeher-ui-native/issues/32) | Chips de sugerencias de prompt. |
| AiActions | Portado | [#34](https://github.com/caeher/caeher-ui-native/issues/34) | Copiar, valorar, regenerar y compartir respuesta. |
| AiBranch | Portado | [#34](https://github.com/caeher/caeher-ui-native/issues/34) | Navegación entre versiones de una respuesta. |
| AiAttachment | Portado | [#34](https://github.com/caeher/caeher-ui-native/issues/34) | Ficha de adjunto con progreso y error. |
| AiLoader | Portado | [#32](https://github.com/caeher/caeher-ui-native/issues/32) | Indicadores de pensando y carga del tema. |
| AiReasoning | Portado | [#33](https://github.com/caeher/caeher-ui-native/issues/33) | Panel plegable de razonamiento del modelo. |
| AiTool | Portado | [#33](https://github.com/caeher/caeher-ui-native/issues/33) | Llamada a herramienta con entrada y salida. |
| AiCodeBlock | Adaptado | [#35](https://github.com/caeher/caeher-ui-native/issues/35) | Resaltado por regex; sin motor Shiki. |
| AiSources | Portado | [#34](https://github.com/caeher/caeher-ui-native/issues/34) | Fuentes y citas numeradas en la respuesta. |
| AiPlan | Portado | [#33](https://github.com/caeher/caeher-ui-native/issues/33) | Plan de pasos con estado de progreso. |
| AiConfirmation | Portado | [#33](https://github.com/caeher/caeher-ui-native/issues/33) | Aprobación antes de ejecutar una acción. |
| Logo | Portado | [#26](https://github.com/caeher/caeher-ui-native/issues/26) | Isotipo, lockup y wordmark de Caeher. |
| Typography | Portado | [#4](https://github.com/caeher/caeher-ui-native/issues/4) | Escala H1–H4 y textos de apoyo del sistema. |
| Eyebrow | Portado | [#26](https://github.com/caeher/caeher-ui-native/issues/26) | Antetítulo mono con punto dorado opcional. |
| SectionHeading | Portado | [#26](https://github.com/caeher/caeher-ui-native/issues/26) | Encabezado de sección con eyebrow y nota. |
| ProjectCard | Portado | [#27](https://github.com/caeher/caeher-ui-native/issues/27) | Tarjeta de proyecto con número, tipo y tags. |
| PrincipleCard | Portado | [#27](https://github.com/caeher/caeher-ui-native/issues/27) | Tarjeta numerada para principios o valores. |
| SkillGroup | Portado | [#27](https://github.com/caeher/caeher-ui-native/issues/27) | Lista de habilidades bajo una etiqueta. |
| NavBar | Adaptado | [#25](https://github.com/caeher/caeher-ui-native/issues/25) | Enlaces principales en Sheet lateral. |
| CodeWindow | Adaptado | [#28](https://github.com/caeher/caeher-ui-native/issues/28) | Pestañas horizontales; sin panel explorer. |
| Reveal | Portado | [#29](https://github.com/caeher/caeher-ui-native/issues/29) | Entrada animada al montar o aparecer en pantalla. |
| Stagger | Portado | [#29](https://github.com/caeher/caeher-ui-native/issues/29) | Aparición escalonada de hijos con Reanimated. |
| Presence | Adaptado | [#29](https://github.com/caeher/caeher-ui-native/issues/29) | `onView` dispara en el primer `onLayout`. |
| Marquee | Adaptado | [#30](https://github.com/caeher/caeher-ui-native/issues/30) | Cinta continua con pausa al mantener pulsado. |
| Chart | Adaptado | [#31](https://github.com/caeher/caeher-ui-native/issues/31) | Gráficas area y bar en SVG; sin Recharts. |

## Fuera de v1

Decisiones de alcance documentadas en [#39](https://github.com/caeher/caeher-ui-native/issues/39). Sustitutos móviles cuando existen:

- **Menubar.** Excluida la barra de menús de escritorio. En móvil la navegación es [NavBar](https://github.com/caeher/caeher-ui-native/issues/25); las acciones sueltas van en [DropdownMenu](https://github.com/caeher/caeher-ui-native/issues/20) o en el action sheet ([#18](https://github.com/caeher/caeher-ui-native/issues/18)). Issue: [#39](https://github.com/caeher/caeher-ui-native/issues/39).
- **Resizable.** Excluidos los paneles que se redimensionan arrastrando con puntero. En teléfono el contenido va en columna; no hay sustituto de arrastre. Issue: [#39](https://github.com/caeher/caeher-ui-native/issues/39).
- **HoverCard.** Excluido: en táctil no hay hover. La ayuda breve es el [Tooltip](https://github.com/caeher/caeher-ui-native/issues/19) con pulsación larga; el contenido anclado es [Popover](https://github.com/caeher/caeher-ui-native/issues/19) ([#19](https://github.com/caeher/caeher-ui-native/issues/19)). Issue: [#39](https://github.com/caeher/caeher-ui-native/issues/39).
- **Kbd.** Excluido: no se dibujan atajos de teclado. Sin sustituto en v1. Issue: [#39](https://github.com/caeher/caeher-ui-native/issues/39).
- **Sidebar de escritorio.** Excluida la barra lateral fija de escritorio. El panel lateral o inferior es [Sheet](https://github.com/caeher/caeher-ui-native/issues/18) o [Drawer](https://github.com/caeher/caeher-ui-native/issues/18) ([#18](https://github.com/caeher/caeher-ui-native/issues/18)). Issue: [#39](https://github.com/caeher/caeher-ui-native/issues/39).
- **DataTable (TanStack).** Excluida: sin orden, filtro ni paginación. La tabla visual es [Table](https://github.com/caeher/caeher-ui-native/issues/24) ([#24](https://github.com/caeher/caeher-ui-native/issues/24)). Issue: [#39](https://github.com/caeher/caeher-ui-native/issues/39).
- **Drag-and-drop.** Excluido reordenar arrastrando elementos. Sin sustituto en v1. Issue: [#39](https://github.com/caeher/caeher-ui-native/issues/39).
- **Tema claro.** Excluido: solo existe el tema oscuro de los tokens ([#2](https://github.com/caeher/caeher-ui-native/issues/2)). Issue: [#39](https://github.com/caeher/caeher-ui-native/issues/39).

## Referencia web

Documentación y catálogo de paridad: [caeher-ui](https://github.com/caeher/caeher-ui) · [docs](https://caeher.github.io/caeher-ui/)

## Licencia

MIT — ver [LICENSE](LICENSE).