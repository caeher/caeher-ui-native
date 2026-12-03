import { AlertScreen } from "../screens/alert-screen";
import { AspectRatioScreen } from "../screens/aspect-ratio-screen";
import { EmptyScreen } from "../screens/empty-screen";
import { ItemScreen } from "../screens/item-screen";
import { AvatarScreen } from "../screens/avatar-screen";
import { BadgeScreen } from "../screens/badge-screen";
import { ButtonScreen } from "../screens/button-screen";
import { CardScreen } from "../screens/card-screen";
import { FeedbackScreen } from "../screens/feedback-screen";
import { IconScreen } from "../screens/icon-screen";
import { ChoiceControlsScreen } from "../screens/choice-controls-screen";
import { TextControlsScreen } from "../screens/text-controls-screen";
import { SliderScreen } from "../screens/slider-screen";
import { FieldScreen } from "../screens/field-screen";
import { CompoundFieldsScreen } from "../screens/compound-fields-screen";
import { CalendarScreen } from "../screens/calendar-screen";
import { SpecialFieldsScreen } from "../screens/special-fields-screen";
import { SelectScreen } from "../screens/select-screen";
import { DisclosureScreen } from "../screens/disclosure-screen";
import { DialogScreen } from "../screens/dialog-screen";
import { DropdownMenuScreen } from "../screens/dropdown-menu-screen";
import { CarouselScreen } from "../screens/carousel-screen";
import { TableScreen } from "../screens/table-screen";
import { CommandScreen } from "../screens/command-screen";
import { ToastScreen } from "../screens/toast-screen";
import { PopoverScreen } from "../screens/popover-screen";
import { NavBarScreen } from "../screens/nav-bar-screen";
import { LogoScreen } from "../screens/logo-screen";
import { ProjectCardScreen } from "../screens/project-card-screen";
import { CodeWindowScreen } from "../screens/code-window-screen";
import { PresenceScreen } from "../screens/presence-screen";
import { MarqueeScreen } from "../screens/marquee-screen";
import { ChartScreen } from "../screens/chart-screen";
import { AiConversationScreen } from "../screens/ai-conversation-screen";
import { AiBlocksScreen } from "../screens/ai-blocks-screen";
import { AiMetaScreen } from "../screens/ai-meta-screen";
import { AiCodeBlockScreen } from "../screens/ai-code-block-screen";
import { SheetScreen } from "../screens/sheet-screen";
import { ThemeScreen } from "../screens/theme-screen";
import { TypographyScreen } from "../screens/typography-screen";
import type { CatalogCategory, CatalogEntry } from "./types";
import { CATALOG_CATEGORIES } from "./types";

export { CATALOG_CATEGORIES };
export type { CatalogCategory, CatalogEntry };
export type { CatalogStatus } from "./types";

export const CATALOG_ENTRIES: CatalogEntry[] = [
  {
    slug: "theme",
    title: "Tema / colores",
    description: "Paleta oscura, tokens semánticos y border radius.",
    category: "Fundaciones",
    status: "ready",
    Demo: ThemeScreen,
  },
  {
    slug: "icon",
    title: "Icon",
    description: "Iconos Lucide con tamaños xs, sm y lg.",
    category: "Fundaciones",
    status: "ready",
    Demo: IconScreen,
  },
  {
    slug: "typography",
    title: "Typography",
    description: "Escala tipográfica y componentes de caeher/typography.",
    category: "Fundaciones",
    status: "ready",
    Demo: TypographyScreen,
  },
  {
    slug: "button",
    title: "Button",
    description: "Botón con variantes, tamaños y formas.",
    category: "Átomos",
    status: "ready",
    Demo: ButtonScreen,
  },
  {
    slug: "badge",
    title: "Badge",
    description: "Etiquetas compactas para estados y metadatos.",
    category: "Átomos",
    status: "ready",
    Demo: BadgeScreen,
  },
  {
    slug: "card",
    title: "Card",
    description: "Contenedor con cabecera, contenido y pie.",
    category: "Átomos",
    status: "ready",
    Demo: CardScreen,
  },
  {
    slug: "separator-skeleton-spinner-progress",
    title: "Separator, Skeleton, Spinner, Progress",
    description:
      "Separador visual, marcadores de carga y barra de progreso determinada.",
    category: "Átomos",
    status: "ready",
    Demo: FeedbackScreen,
  },
  {
    slug: "avatar",
    title: "Avatar",
    description:
      "Imagen de perfil con iniciales de respaldo, insignia y grupos.",
    category: "Átomos",
    status: "ready",
    Demo: AvatarScreen,
  },
  {
    slug: "alert",
    title: "Alert",
    description: "Mensajes destacados de información, éxito, aviso o error.",
    category: "Átomos",
    status: "ready",
    Demo: AlertScreen,
  },
  {
    slug: "empty",
    title: "Empty",
    description: "Estado vacío con icono, texto y acciones.",
    category: "Átomos",
    status: "ready",
    Demo: EmptyScreen,
  },
  {
    slug: "item",
    title: "Item",
    description: "Fila versátil con medios, contenido y acciones.",
    category: "Átomos",
    status: "ready",
    Demo: ItemScreen,
  },
  {
    slug: "aspect-ratio",
    title: "AspectRatio",
    description: "Mantiene una proporción fija para imágenes y vídeos.",
    category: "Átomos",
    status: "ready",
    Demo: AspectRatioScreen,
  },
  {
    slug: "input",
    title: "Input",
    description: "Campo de texto de una línea.",
    category: "Formularios",
    status: "ready",
    Demo: TextControlsScreen,
  },
  {
    slug: "textarea",
    title: "Textarea",
    description: "Campo de texto multilínea.",
    category: "Formularios",
    status: "ready",
    Demo: TextControlsScreen,
  },
  {
    slug: "label",
    title: "Label",
    description: "Etiqueta accesible asociada a un control.",
    category: "Formularios",
    status: "ready",
    Demo: TextControlsScreen,
  },
  {
    slug: "checkbox",
    title: "Checkbox",
    description: "Casilla de verificación.",
    category: "Formularios",
    status: "ready",
    Demo: ChoiceControlsScreen,
  },
  {
    slug: "switch",
    title: "Switch",
    description: "Interruptor de encendido / apagado.",
    category: "Formularios",
    status: "ready",
    Demo: ChoiceControlsScreen,
  },
  {
    slug: "radio-group",
    title: "RadioGroup",
    description:
      "Opciones exclusivas donde solo una puede estar marcada.",
    category: "Formularios",
    status: "ready",
    Demo: ChoiceControlsScreen,
  },
  {
    slug: "toggle",
    title: "Toggle",
    description: "Botón de dos estados (activado / desactivado).",
    category: "Formularios",
    status: "ready",
    Demo: ChoiceControlsScreen,
  },
  {
    slug: "slider",
    title: "Slider",
    description: "Selección de un valor o rango arrastrando.",
    category: "Formularios",
    status: "ready",
    Demo: SliderScreen,
  },
  {
    slug: "field",
    title: "Field",
    description:
      "Primitivas para componer campos: etiqueta, descripción, error y grupos.",
    category: "Formularios",
    status: "ready",
    Demo: FieldScreen,
  },
  {
    slug: "text-field",
    title: "TextField",
    description:
      "Campo de texto con variantes (correo, búsqueda, contraseña) y addons.",
    category: "Formularios",
    status: "ready",
    Demo: CompoundFieldsScreen,
  },
  {
    slug: "number-field",
    title: "NumberField",
    description: "Valor numérico con stepper, límites y prefijos.",
    category: "Formularios",
    status: "ready",
    Demo: CompoundFieldsScreen,
  },
  {
    slug: "textarea-field",
    title: "TextareaField",
    description: "Área de texto con contador de caracteres opcional.",
    category: "Formularios",
    status: "ready",
    Demo: CompoundFieldsScreen,
  },
  {
    slug: "otp-field",
    title: "OTPField",
    description: "Código de un solo uso con casillas y grupos.",
    category: "Formularios",
    status: "ready",
    Demo: CompoundFieldsScreen,
  },
  {
    slug: "select",
    title: "Select",
    description: "Lista desplegable de opciones.",
    category: "Formularios",
    status: "ready",
    Demo: SelectScreen,
  },
  {
    slug: "combobox",
    title: "Combobox",
    description: "Selección única con búsqueda en hoja inferior.",
    category: "Formularios",
    status: "ready",
    Demo: SelectScreen,
  },
  {
    slug: "multi-select",
    title: "MultiSelect",
    description: "Selección múltiple con chips y búsqueda.",
    category: "Formularios",
    status: "ready",
    Demo: SelectScreen,
  },
  {
    slug: "tags",
    title: "Tags",
    description: "Etiquetas libres escritas por el usuario.",
    category: "Formularios",
    status: "ready",
    Demo: SelectScreen,
  },
  {
    slug: "calendar",
    title: "Calendar",
    description: "Calendario para elegir fechas o rangos.",
    category: "Formularios",
    status: "ready",
    Demo: CalendarScreen,
  },
  {
    slug: "date-field",
    title: "DateField",
    description: "Campos de fecha y rango con hoja inferior.",
    category: "Formularios",
    status: "ready",
    Demo: CalendarScreen,
  },
  {
    slug: "rating",
    title: "RatingField",
    description: "Valoración por estrellas con opción de borrar.",
    category: "Formularios",
    status: "ready",
    Demo: SpecialFieldsScreen,
  },
  {
    slug: "color",
    title: "ColorField",
    description: "Muestra de color y valor hexadecimal editable.",
    category: "Formularios",
    status: "ready",
    Demo: SpecialFieldsScreen,
  },
  {
    slug: "file",
    title: "FileField",
    description: "Selector nativo de documentos con lista de archivos.",
    category: "Formularios",
    status: "ready",
    Demo: SpecialFieldsScreen,
  },
  {
    slug: "tabs",
    title: "Tabs",
    description: "Pestañas para alternar entre vistas relacionadas.",
    category: "Capas",
    status: "ready",
    Demo: DisclosureScreen,
  },
  {
    slug: "accordion",
    title: "Accordion",
    description: "Secciones plegables apiladas verticalmente.",
    category: "Capas",
    status: "ready",
    Demo: DisclosureScreen,
  },
  {
    slug: "collapsible",
    title: "Collapsible",
    description: "Bloque expandible con disparador personalizable.",
    category: "Capas",
    status: "ready",
    Demo: DisclosureScreen,
  },
  {
    slug: "dialog",
    title: "Dialog",
    description: "Ventana modal para confirmaciones y formularios.",
    category: "Capas",
    status: "ready",
    Demo: DialogScreen,
  },
  {
    slug: "alert-dialog",
    title: "AlertDialog",
    description: "Confirmación modal que exige cancelar o confirmar.",
    category: "Capas",
    status: "ready",
    Demo: DialogScreen,
  },
  {
    slug: "sheet",
    title: "Sheet",
    description: "Panel lateral modal que complementa la pantalla.",
    category: "Capas",
    status: "ready",
    Demo: SheetScreen,
  },
  {
    slug: "drawer",
    title: "Drawer",
    description: "Panel inferior con agarre, sustituto del sidebar móvil.",
    category: "Capas",
    status: "ready",
    Demo: SheetScreen,
  },
  {
    slug: "action-sheet",
    title: "Action sheet",
    description: "Lista de acciones desde abajo; sustituto del menú contextual.",
    category: "Capas",
    status: "ready",
    Demo: SheetScreen,
  },
  {
    slug: "popover",
    title: "Popover",
    description: "Contenido flotante anclado a un disparador.",
    category: "Capas",
    status: "ready",
    Demo: PopoverScreen,
  },
  {
    slug: "tooltip",
    title: "Tooltip",
    description: "Ayuda contextual al mantener pulsado.",
    category: "Capas",
    status: "ready",
    Demo: PopoverScreen,
  },
  {
    slug: "dropdown-menu",
    title: "DropdownMenu",
    description: "Menú de acciones desplegable desde un botón.",
    category: "Capas",
    status: "ready",
    Demo: DropdownMenuScreen,
  },
  {
    slug: "toast",
    title: "Toast",
    description: "Notificaciones efímeras.",
    category: "Capas",
    status: "ready",
    Demo: ToastScreen,
  },
  {
    slug: "command",
    title: "Command",
    description: "Menú de comandos con búsqueda.",
    category: "Capas",
    status: "ready",
    Demo: CommandScreen,
  },
  {
    slug: "carousel",
    title: "Carousel",
    description: "Carrusel deslizable.",
    category: "Capas",
    status: "ready",
    Demo: CarouselScreen,
  },
  {
    slug: "table",
    title: "Table",
    description: "Tabla semántica con estilos del sistema.",
    category: "Capas",
    status: "ready",
    Demo: TableScreen,
  },
  {
    slug: "nav-bar",
    title: "NavBar",
    description: "Barra de navegación del portafolio.",
    category: "Caeher",
    status: "ready",
    Demo: NavBarScreen,
  },
  {
    slug: "logo",
    title: "Logo",
    description: "Isotipo, lockup y wordmark de Caeher.",
    category: "Caeher",
    status: "ready",
    Demo: LogoScreen,
  },
  {
    slug: "project-card",
    title: "ProjectCard",
    description: "Tarjeta de proyecto con número, tipo y etiquetas.",
    category: "Caeher",
    status: "ready",
    Demo: ProjectCardScreen,
  },
  {
    slug: "code-window",
    title: "CodeWindow",
    description: "Ventana de editor decorativa con pestañas y resaltado.",
    category: "Caeher",
    status: "ready",
    Demo: CodeWindowScreen,
  },
  {
    slug: "presence",
    title: "Presence",
    description: "Anima la entrada y salida de un elemento.",
    category: "Caeher",
    status: "ready",
    Demo: PresenceScreen,
  },
  {
    slug: "marquee",
    title: "Marquee",
    description: "Cinta de elementos en desplazamiento continuo.",
    category: "Caeher",
    status: "ready",
    Demo: MarqueeScreen,
  },
  {
    slug: "chart",
    title: "Chart",
    description: "Contenedor de gráficas con tokens del tema.",
    category: "Caeher",
    status: "ready",
    Demo: ChartScreen,
  },
  {
    slug: "ai-conversation",
    title: "AiConversation",
    description: "Contenedor de chat con scroll automático y entrada fija.",
    category: "IA",
    status: "ready",
    Demo: AiConversationScreen,
  },
  {
    slug: "ai-blocks",
    title: "Bloques de respuesta",
    description: "Razonamiento, herramienta, plan y confirmación.",
    category: "IA",
    status: "ready",
    Demo: AiBlocksScreen,
  },
  {
    slug: "ai-meta",
    title: "Metadatos del mensaje",
    description: "Fuentes, acciones, versiones, adjuntos, modelo y contexto.",
    category: "IA",
    status: "ready",
    Demo: AiMetaScreen,
  },
  {
    slug: "ai-code-block",
    title: "AiCodeBlock",
    description: "Bloque de código con resaltado y copiar.",
    category: "IA",
    status: "ready",
    Demo: AiCodeBlockScreen,
  },
];

const entriesBySlug = new Map(
  CATALOG_ENTRIES.map((entry) => [entry.slug, entry] as const),
);

export function findCatalogEntry(slug: string | undefined): CatalogEntry | undefined {
  if (!slug) return undefined;
  return entriesBySlug.get(slug);
}

export function catalogEntriesByCategory(): {
  category: CatalogCategory;
  entries: CatalogEntry[];
}[] {
  return CATALOG_CATEGORIES.map((category) => ({
    category,
    entries: CATALOG_ENTRIES.filter((entry) => entry.category === category),
  })).filter((group) => group.entries.length > 0);
}