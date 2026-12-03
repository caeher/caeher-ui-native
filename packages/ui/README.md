# @caeher/ui-native

Componentes **React Native / Expo** del design system [Caeher](https://caeher.github.io/caeher-ui/), alineados con [@caeher/ui](https://www.npmjs.com/package/@caeher/ui) (web).

> **Estado de este commit:** el paquete está preparado para publicarse en npm; **no** se ha ejecutado `npm publish` en este cambio.

## Versiones probadas

- **Expo SDK** 58
- **React** 19.3
- **React Native** 0.88

## Instalación

```bash
npm install @caeher/ui-native
```

### Peers (en tu app)

Instala las versiones compatibles con tu proyecto:

```bash
npx expo install react react-native expo
```

Peers declarados: `react` (>=19.3.0), `react-native` (>=0.88.0), `expo` (>=58).

### Dependencias nativas

Varios módulos que usa la librería son **nativos** y deben estar en la app consumidora (no solo como transitive deps). Con Expo, instálalos con `expo install` cuando aplique:

- `react-native-reanimated`
- `react-native-gesture-handler`
- `react-native-svg`
- `react-native-safe-area-context`
- `expo-clipboard`
- `expo-document-picker`
- `lucide-react-native`

También necesitarás **NativeWind** (u otro enfoque de estilos) si quieres las mismas utilidades `className` que en los ejemplos del repo.

## Tema

En el CSS global de la app, importa el tema (como en `apps/example/global.css` del monorepo):

```css
@import "@caeher/ui-native/theme.css";
```

En el **paquete publicado en npm**, ese import resuelve a `dist/theme.css`. Dentro de **este monorepo**, Metro suele resolver el fuente (`src/theme.css`) gracias a la condición `react-native` en `package.json`; en apps que instalan desde npm, el consumo va por `dist`.

## Uso

```tsx
import { Button, Card, CardContent } from "@caeher/ui-native";
```

## Licencia

MIT